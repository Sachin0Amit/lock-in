import type { Lesson } from '../../../src/data/library/types'

/**
 * cell-biology — chapter 1 — lesson 1.3 "The Two Electron Microscopes"
 * (seat cell103 of the cellbio-ch01 authoring swarm; task 3-c).
 *
 * The lesson carries the pinned arithmetic register of the electron-microscope
 * family: the de Broglie wavelength ladder (3.70 pm at 100 kV = 0.0037 nm;
 * 2.51 pm at 200 kV; 1.96 pm at 300 kV; green light 550 nm, ratio
 * 550 / 0.0037 ≈ 148,649 — honestly "over 100,000×"); the bio-TEM working
 * resolution 0.2 nm = 2 Å; the TEM prep chain pinned station by station
 * (glutaraldehyde → osmium tetroxide → graded ethanol → epoxy resin →
 * ultramicrotome with glass or diamond knife → ~3 mm copper grid); SEM
 * secondary electrons and the 10–20 nm gold–palladium sputter coat;
 * cryo-EM vitrification near −190 °C and the 2017 Nobel chemistry
 * (Dubochet, Frank, Henderson) with the apoferritin map at 2.5 Å = 0.25 nm;
 * and the section arithmetic 15 µm ÷ 75 nm = 200 sections per cell.
 *
 * Prefix law: every helper and figure function carries the cell1C prefix.
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c1c = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, specimen slabs
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1c = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1C SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash)                                             */
/* ------------------------------------------------------------------ */
const r1c = (v: number): number => Math.round(v * 100) / 100

const cell1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1c.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1c(x)}" y="${r1c(y)}" font-family="${f1c}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1c.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1c(x1)}" y1="${r1c(y1)}" x2="${r1c(x2)}" y2="${r1c(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1CDot = (x: number, y: number, color = c1c.ink, r = 4): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${color}"/>`

const cell1CPit = (x: number, y: number, r = 4.5): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${c1c.white}" stroke="${c1c.amber}" stroke-width="1.6"/>`

const cell1CRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 1.8): string =>
  `<circle cx="${r1c(x)}" cy="${r1c(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1CEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r1c(cx)}" cy="${r1c(cy)}" rx="${r1c(rx)}" ry="${r1c(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r1c(x)}" y="${r1c(y)}" width="${r1c(w)}" height="${r1c(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1c(x)},${r1c(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1CArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1c.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1CLine(x1, y1, x2, y2, color, w, dash) + cell1CHead(x2, y2, a, color, 8.5)
}

const cell1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* an electromagnetic lens drawn as two facing wedges with a gap */
const cell1CLens = (cx: number, cy: number, half = 40, color = c1c.amber): string => {
  const parts: string[] = []
  parts.push(`<polygon points="${r1c(cx - half)},${r1c(cy - 25)} ${r1c(cx - 8)},${r1c(cy)} ${r1c(cx - half)},${r1c(cy + 25)}" fill="${c1c.panel2}" stroke="${color}" stroke-width="2"/>`)
  parts.push(`<polygon points="${r1c(cx + half)},${r1c(cy - 25)} ${r1c(cx + 8)},${r1c(cy)} ${r1c(cx + half)},${r1c(cy + 25)}" fill="${c1c.panel2}" stroke="${color}" stroke-width="2"/>`)
  return parts.join('')
}

/* a downward beam arrowhead sitting on the column axis */
const cell1CDown = (x: number, y: number, color = c1c.orange): string =>
  `<polygon points="${r1c(x - 6)},${r1c(y - 12)} ${r1c(x + 6)},${r1c(y - 12)} ${r1c(x)},${r1c(y)}" fill="${color}"/>`

/* ------------------------------------------------------------------ */
/* F1 — the TEM column stack                                           */
/* ------------------------------------------------------------------ */
const cell1CFig1 = (o: { aria: string }): string => {
  const W = 720, H = 700
  const p: string[] = []
  const ax = 280 // column axis
  p.push(cell1CTxt(360, 30, 'the TEM column: the stack a beam falls through', 13, c1c.ink, 'middle', '700'))
  // vacuum column outline
  p.push(cell1CRect(200, 66, 160, 584, c1c.panel, c1c.green, 2.5, 16))
  // electron gun: filament V + anode
  p.push(cell1CLine(268, 92, ax, 116, c1c.ink, 2.6))
  p.push(cell1CLine(292, 92, ax, 116, c1c.ink, 2.6))
  p.push(cell1CRect(256, 130, 48, 9, c1c.teal, c1c.tealInk, 2, 2))
  // the beam
  p.push(cell1CLine(ax, 118, ax, 556, c1c.orange, 2.6))
  p.push(cell1CDown(ax, 268))
  p.push(cell1CDown(ax, 416))
  p.push(cell1CDown(ax, 512))
  // condenser lens
  p.push(cell1CLens(ax, 214))
  // specimen grid
  p.push(cell1CRect(236, 298, 88, 13, c1c.sep, c1c.amber, 2.2))
  p.push(cell1CLine(260, 298, 260, 311, c1c.amber, 1.6))
  p.push(cell1CLine(280, 298, 280, 311, c1c.amber, 1.6))
  p.push(cell1CLine(300, 298, 300, 311, c1c.amber, 1.6))
  // objective lens
  p.push(cell1CLens(ax, 366))
  // projector lenses
  p.push(cell1CLens(ax, 462, 36))
  p.push(cell1CLens(ax, 500, 36))
  // fluorescent screen / camera
  p.push(cell1CRect(232, 556, 96, 26, c1c.paper, c1c.ink, 2.4, 4))
  p.push(cell1CEllipse(ax, 569, 18, 8, c1c.sep, c1c.amber, 1.8))
  // labels (right rail)
  p.push(cell1CTxt(392, 98, 'electron gun — the filament boils off electrons', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 136, 'anode — sets the accelerating voltage: 100–300 kV', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 210, 'condenser lens — shapes the illumination', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 298, 'specimen — 50–100 nm sections on a', 12, c1c.ink, 'start', '700'))
  p.push(cell1CTxt(392, 316, '~3 mm copper grid', 12, c1c.ink, 'start', '700'))
  p.push(cell1CTxt(392, 362, 'objective lens — forms the first image', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(392, 474, 'projector lenses — magnify onto the screen', 12, c1c.ink, 'start'))
  p.push(cell1CTxt(360, 608, 'fluorescent screen / digital camera — the image is read here', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(360, 640, 'electromagnetic lenses bend electrons the way glass bends light —', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(360, 658, 'and the whole stack sits under high vacuum, or air scatters the beam away', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F2 — TEM-vs-SEM signal geometry (two panels)                        */
/* ------------------------------------------------------------------ */
const cell1CFig2 = (o: { aria: string }): string => {
  const W = 900, H = 440
  const p: string[] = []
  p.push(cell1CTxt(450, 28, 'two geometries: the beam through, the beam off', 13, c1c.ink, 'middle', '700'))
  // panel A — TEM
  p.push(cell1CRect(30, 56, 400, 334, c1c.panel, c1c.green, 2.4, 12))
  p.push(cell1CTxt(230, 90, 'TEM — THE BEAM THROUGH', 13, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(230, 112, 'transmission: the beam crosses the specimen', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(230, 136, 230, 206, c1c.orange, 2.6))
  p.push(cell1CTxt(244, 178, 'electron beam', 12, c1c.orange, 'start', '700'))
  p.push(cell1CRect(120, 208, 220, 20, c1c.sep, c1c.amber, 2.2))
  p.push(cell1CTxt(230, 252, 'thin section: 50–100 nm', 12, c1c.ink, 'middle', '700'))
  p.push(cell1CArrow(230, 232, 230, 300, c1c.teal, 2.4))
  p.push(cell1CTxt(244, 274, 'transmitted electrons', 12, c1c.tealInk, 'start'))
  p.push(cell1CRect(150, 308, 160, 18, c1c.paper, c1c.ink, 2.2, 3))
  p.push(cell1CTxt(230, 352, 'the 2-D projection image forms beneath', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(230, 378, 'interior detail: the ultrastructure', 12.5, c1c.orange, 'middle', '700'))
  // panel B — SEM
  p.push(cell1CRect(470, 56, 400, 334, c1c.panel2, c1c.amber, 2.4, 12))
  p.push(cell1CTxt(670, 90, 'SEM — THE BEAM OFF', 13, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(670, 112, 'scanning: the beam rasters the surface', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(670, 136, 670, 236, c1c.orange, 2.6))
  p.push(cell1CTxt(684, 186, 'beam, rastered line by line', 12, c1c.orange, 'start', '700'))
  p.push(cell1CRect(560, 240, 220, 92, c1c.sep, c1c.amber, 2.4))
  p.push(cell1CLine(560, 240, 780, 240, c1c.amber, 2.8))
  p.push(cell1CDot(670, 240, c1c.red, 5.5))
  // secondary electrons flying off up-right
  p.push(cell1CArrow(674, 236, 700, 178, c1c.teal, 2))
  p.push(cell1CArrow(676, 234, 726, 158, c1c.teal, 2))
  p.push(cell1CArrow(678, 236, 748, 190, c1c.teal, 2))
  p.push(cell1CArrow(674, 232, 714, 140, c1c.teal, 2))
  p.push(cell1CTxt(586, 150, 'secondary electrons —', 12, c1c.tealInk, 'start', '700'))
  p.push(cell1CTxt(556, 170, 'the standard SEM signal', 12, c1c.tealInk, 'start'))
  p.push(cell1CTxt(670, 352, 'backscattered electrons (dashed): the composition register', 12, c1c.tealInk, 'middle'))
  p.push(cell1CArrow(672, 238, 796, 300, c1c.teal, 2, '6 5'))
  p.push(cell1CTxt(670, 378, 'surface detail: the topograph', 12.5, c1c.orange, 'middle', '700'))
  // global takeaway
  p.push(cell1CTxt(450, 418, 'one gun physics, two questions: TEM asks what is inside; SEM asks what the surface looks like', 12.5, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F3 — the TEM prep pipeline: five stations                           */
/* ------------------------------------------------------------------ */
const cell1CFig3 = (o: { aria: string }): string => {
  const W = 940, H = 320
  const p: string[] = []
  p.push(cell1CTxt(470, 28, 'the TEM prep chain: five stations from living tissue to loaded grid', 13, c1c.ink, 'middle', '700'))
  const bx = [20, 202, 384, 566, 748]
  const titles = ['FIX', 'DEHYDRATE', 'EMBED', 'SECTION', 'MOUNT']
  const lines: string[][] = [
    ['glutaraldehyde fixes', 'proteins; osmium', 'tetroxide fixes lipids'],
    ['graded ethanol,', '50% → 100%:', 'water out, alcohol in'],
    ['epoxy resin infiltrates,', 'then hardens into', 'a plastic block'],
    ['ultramicrotome with a', 'glass or diamond knife:', '50–100 nm slices'],
    ['sections float on water,', 'lift onto a ~3 mm', 'copper grid'],
  ]
  for (let i = 0; i < 5; i++) {
    const x = bx[i]!
    const fill = i % 2 === 0 ? c1c.panel : c1c.panel2
    const stroke = i % 2 === 0 ? c1c.green : c1c.amber
    p.push(cell1CRect(x, 76, 160, 140, fill, stroke, 2.2, 10))
    p.push(cell1CRing(x + 28, 104, 15, c1c.orange, c1c.amber, 2))
    p.push(cell1CTxt(x + 28, 109, String(i + 1), 13, c1c.white, 'middle', '700'))
    p.push(cell1CTxt(x + 80, 108, titles[i]!, 13, c1c.ink, 'middle', '700'))
    for (let k = 0; k < 3; k++) p.push(cell1CTxt(x + 80, 138 + 22 * k, lines[i]![k]!, 11.5, c1c.tealInk, 'middle'))
    if (i < 4) p.push(cell1CArrow(x + 162, 146, x + 180, 146, c1c.orange, 2.6))
  }
  p.push(cell1CTxt(470, 252, 'every station can add an artifact — the cryo-EM route keeps the specimen frozen instead', 12.5, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(470, 278, 'fixed → dehydrated → embedded → cut → mounted: chemically dead, but stable under the vacuum', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F4 — the resolution register (log band chart)                       */
/* ------------------------------------------------------------------ */
const cell1CFig4 = (o: { aria: string }): string => {
  const W = 900, H = 400
  const p: string[] = []
  const gx = (logv: number): number => 90 + (3 - logv) * 180
  p.push(cell1CTxt(450, 28, 'the resolution register: where each craft lands on the log ruler', 13, c1c.ink, 'middle', '700'))
  // axis
  p.push(cell1CLine(90, 250, 830, 250, c1c.ink, 2.6))
  for (const t of [[3, '1000'], [2, '100'], [1, '10'], [0, '1'], [-1, '0.1']] as Array<[number, string]>) {
    p.push(cell1CLine(gx(t[0]), 250, gx(t[0]), 258, c1c.ink, 1.8))
    p.push(cell1CTxt(gx(t[0]), 276, t[1], 12, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(450, 302, 'smallest resolvable size, in nanometres — LOG scale (each step = tenfold)', 12, c1c.tealInk, 'middle'))
  // LM band: 200 nm → 1000 nm
  const lx0 = gx(3), lx1 = gx(Math.log10(200))
  p.push(cell1CRect(lx0, 192, lx1 - lx0, 24, c1c.panel, c1c.green, 1.8))
  p.push(cell1CTxt((lx0 + lx1) / 2, 180, 'LM: the 200 nm wall', 12, c1c.ink, 'middle', '700'))
  // SEM band: 1–10 nm
  const sx0 = gx(1), sx1 = gx(0)
  p.push(cell1CRect(sx0, 192, sx1 - sx0, 24, c1c.panel2, c1c.amber, 1.8))
  p.push(cell1CTxt((sx0 + sx1) / 2, 180, 'SEM: 1–10 nm on coated surfaces', 12, c1c.ink, 'middle', '700'))
  // cryo-EM marker: 0.25 nm
  const cx0 = gx(Math.log10(0.25))
  p.push(cell1CLine(cx0, 168, cx0, 250, c1c.teal, 3))
  p.push(cell1CTxt(cx0, 138, 'cryo-EM map: 0.25 nm', 12, c1c.tealInk, 'middle', '700'))
  p.push(cell1CTxt(cx0, 156, '= 2.5 Å, apoferritin, near-atomic', 11.5, c1c.tealInk, 'middle'))
  // TEM marker: 0.2 nm
  const tx0 = gx(Math.log10(0.2))
  p.push(cell1CLine(tx0, 170, tx0, 250, c1c.green, 3))
  p.push(cell1CLine(tx0, 250, tx0, 316, c1c.green, 2, '6 5'))
  p.push(cell1CTxt(tx0, 336, 'bio TEM: 0.2 nm (= 2 Å)', 12, c1c.green, 'middle', '700'))
  p.push(cell1CTxt(tx0, 354, 'the working resolution of stained sections', 11.5, c1c.tealInk, 'middle'))
  // honesty note
  p.push(cell1CTxt(450, 386, 'the 100-kV electron wave would allow ~0.004 nm — lenses, stain grain and beam damage spend most of that gain', 12.5, c1c.orange, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the wavelength bar ladder                     */
/* ------------------------------------------------------------------ */
const cell1CS1 = (o: { aria: string }): string => {
  const W = 900, H = 300
  const p: string[] = []
  const gx = (v: number): number => 80 + (3 - Math.log10(v)) * 120
  p.push(cell1CTxt(450, 26, 'the wavelength ladder: four waves on one log ruler', 13, c1c.ink, 'middle', '700'))
  // row 1 — green light
  const g1 = gx(550)
  p.push(cell1CRect(80, 56, g1 - 80, 18, c1c.panel, c1c.green, 1.8))
  p.push(cell1CTxt(g1 + 12, 70, 'green light — 550 nm (the light-microscope window)', 12, c1c.ink, 'start'))
  // rows 2–4 — electrons, labels ride inside the long bars
  const rows: Array<[number, string, string]> = [
    [0.0037, '100 kV electron — 3.70 pm = 0.0037 nm', c1c.orange],
    [0.00251, '200 kV electron — 2.51 pm = 0.00251 nm', c1c.amber],
    [0.00196, '300 kV electron — 1.96 pm = 0.00196 nm', c1c.amber],
  ]
  rows.forEach((r, i) => {
    const end = gx(r[0])
    p.push(cell1CRect(80, 104 + 36 * i, end - 80, 18, c1c.panel2, r[2], 1.8))
    p.push(cell1CTxt(400, 117 + 36 * i, r[1], 12, c1c.ink, 'middle', '700'))
  })
  // axis
  p.push(cell1CLine(80, 218, 800, 218, c1c.ink, 2.4))
  const ticks: Array<[number, string]> = [[1000, '1000'], [100, '100'], [10, '10'], [1, '1'], [0.1, '0.1'], [0.01, '0.01'], [0.001, '0.001']]
  for (const t of ticks) {
    p.push(cell1CLine(gx(t[0]), 218, gx(t[0]), 225, c1c.ink, 1.6))
    p.push(cell1CTxt(gx(t[0]), 243, t[1], 11.5, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(440, 265, 'wavelength in nanometres — LOG scale (each step = tenfold)', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(450, 290, 'green ÷ 100-kV electron: 550 ÷ 0.0037 ≈ 148,649 — honestly, over 100,000 times shorter', 12.5, c1c.orange, 'middle', '700'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the section-thickness ladder                  */
/* ------------------------------------------------------------------ */
const cell1CS2 = (o: { aria: string }): string => {
  const W = 880, H = 360
  const p: string[] = []
  p.push(cell1CTxt(440, 26, 'how many 75-nm sections make one 15-µm cell?', 13, c1c.ink, 'middle', '700'))
  // the cell column
  p.push(cell1CRect(80, 58, 90, 240, c1c.panel, c1c.green, 2.2))
  p.push(cell1CTxt(125, 48, 'one cell: 15 µm = 15,000 nm tall', 12, c1c.ink, 'middle', '700'))
  for (let k = 1; k <= 9; k++) p.push(cell1CLine(80, 58 + 24 * k, 170, 58 + 24 * k, c1c.amber, 1.4, '5 4'))
  p.push(cell1CArrow(176, 178, 262, 178, c1c.orange, 2.6))
  p.push(cell1CTxt(219, 164, 'slice at 75 nm', 12, c1c.orange, 'middle', '700'))
  // exploded stack of five slices
  for (let i = 0; i < 5; i++) p.push(cell1CRect(300, 58 + 46 * i, 140, 30, c1c.panel2, c1c.amber, 2))
  p.push(cell1CTxt(370, 78, 'one section: 75 nm', 11.5, c1c.ink, 'middle', '700'))
  p.push(cell1CTxt(370, 290, '· · ·', 16, c1c.amber, 'middle', '700'))
  p.push(cell1CLine(300, 306, 440, 306, c1c.amber, 2, '6 5'))
  p.push(cell1CTxt(370, 328, '…and 195 more slices continue through the cell', 11.5, c1c.tealInk, 'middle'))
  // the count
  p.push(cell1CLine(456, 58, 456, 274, c1c.amber, 2))
  p.push(cell1CLine(448, 58, 456, 58, c1c.amber, 2))
  p.push(cell1CLine(448, 274, 456, 274, c1c.amber, 2))
  p.push(cell1CTxt(600, 130, '15,000 nm ÷ 75 nm', 14, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(600, 158, '= 200 sections', 15, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(600, 182, 'through one cell', 12, c1c.tealInk, 'middle'))
  p.push(cell1CTxt(600, 226, 'thinner slices, more of them:', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(600, 248, 'at 50 nm: 15,000 ÷ 50 = 300', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(600, 270, 'at 100 nm: 15,000 ÷ 100 = 150', 12, c1c.ink, 'middle'))
  p.push(cell1CTxt(440, 350, 'each slice is thin enough for electrons to cross — and deep enough to hold whole organelles', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the freeze-fracture bilayer split             */
/* ------------------------------------------------------------------ */
const cell1CS3 = (o: { aria: string }): string => {
  const W = 900, H = 420
  const p: string[] = []
  p.push(cell1CTxt(450, 26, 'freeze-fracture: the membrane cracks between its two leaflets', 13, c1c.ink, 'middle', '700'))
  // lifted upper half (P-face underside showing particles)
  p.push(cell1CRect(140, 60, 620, 70, c1c.panel, c1c.green, 2.4))
  const pxs = [180, 225, 270, 315, 360, 405, 450, 495, 540, 585, 630, 675, 720]
  for (const x of pxs) p.push(cell1CDot(x, 116, c1c.orange, 4.5))
  p.push(cell1CTxt(450, 50, 'P-face: the inner leaflet\u2019s half — intramembrane particles (integral proteins)', 12, c1c.tealInk, 'middle', '700'))
  // fracture arrows
  p.push(cell1CArrow(300, 236, 300, 148, c1c.orange, 2.6))
  p.push(cell1CArrow(600, 148, 600, 236, c1c.orange, 2.6))
  p.push(cell1CTxt(450, 196, 'the fracture plane', 12.5, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(450, 218, 'runs between the leaflets, through the fat of the bilayer', 12, c1c.tealInk, 'middle'))
  // lower half (E-face showing complementary pits)
  p.push(cell1CRect(140, 260, 620, 70, c1c.panel2, c1c.amber, 2.4))
  for (const x of pxs) p.push(cell1CPit(x, 272, 4.5))
  p.push(cell1CTxt(450, 352, 'E-face: the outer leaflet\u2019s half — pits where particles were torn away', 12, c1c.tealInk, 'middle', '700'))
  p.push(cell1CTxt(450, 396, 'freeze first (vitrify), then crack, then shadow with platinum: the faces are read as a replica', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the Å–nm conversion band                      */
/* ------------------------------------------------------------------ */
const cell1CS4 = (o: { aria: string }): string => {
  const W = 880, H = 280
  const p: string[] = []
  const gx = (nm: number): number => 100 + nm * 1400
  p.push(cell1CTxt(440, 26, 'one Ångström is a tenth of a nanometre', 13, c1c.ink, 'middle', '700'))
  // axis
  p.push(cell1CLine(100, 170, 800, 170, c1c.ink, 2.6))
  const ticks: Array<[number, string]> = [[0.1, '0.1 = 1 Å'], [0.2, '0.2 = 2 Å'], [0.3, '0.3 = 3 Å'], [0.4, '0.4 = 4 Å'], [0.5, '0.5 = 5 Å']]
  for (const t of ticks) {
    p.push(cell1CLine(gx(t[0]), 170, gx(t[0]), 178, c1c.ink, 1.6))
    p.push(cell1CTxt(gx(t[0]), 198, t[1], 12, c1c.ink, 'middle', '600'))
  }
  p.push(cell1CTxt(450, 224, 'nanometres (linear scale)', 12, c1c.tealInk, 'middle'))
  // markers
  p.push(cell1CLine(gx(0.0037), 120, gx(0.0037), 170, c1c.amber, 2, '4 4'))
  p.push(cell1CTxt(gx(0.0037) + 4, 106, 'wave: 0.0037 nm', 12, c1c.amber, 'start', '700'))
  p.push(cell1CLine(gx(0.15), 120, gx(0.15), 170, c1c.teal, 2.6))
  p.push(cell1CTxt(gx(0.15), 106, 'C–C bond ≈ 0.15 nm (1.5 Å)', 12, c1c.tealInk, 'middle'))
  p.push(cell1CLine(gx(0.2), 110, gx(0.2), 170, c1c.green, 2.6))
  p.push(cell1CTxt(gx(0.2) + 40, 84, 'bio TEM: 0.2 nm = 2 Å', 12, c1c.green, 'middle', '700'))
  p.push(cell1CLine(gx(0.25), 104, gx(0.25), 170, c1c.orange, 2.6))
  p.push(cell1CTxt(gx(0.25), 64, 'apoferritin cryo-EM map: 0.25 nm = 2.5 Å', 12, c1c.orange, 'middle', '700'))
  p.push(cell1CTxt(440, 254, 'read the band: the bond sits near 1.5 Å; the TEM sees 2 Å and the cryo map 2.5 Å — atomic neighbourhoods', 12, c1c.tealInk, 'middle'))
  return cell1CSvg(W, H, o.aria, p)
}

/* ================================================================== */
/* LESSON 1.3 — The Two Electron Microscopes                           */
/* ================================================================== */

export const lessonCell103: Lesson = {
  id: 'cell-the-two-electron-microscopes',
  number: '1.3',
  title: 'The Two Electron Microscopes',
  concepts: [
    'de Broglie wavelength of accelerated electrons',
    'transmission electron microscope (TEM)',
    'scanning electron microscope (SEM)',
    'ultramicrotomy and heavy-metal staining',
    'secondary electrons and sputter coating',
    'vitrification and cryo-EM single-particle reconstruction',
    'ultrastructure',
    'the LM/TEM/SEM/cryo-EM complementarity',
  ],
  objectives: [
    'Recompute the electron wavelength ladder (3.70 pm at 100 kV, 2.51 pm at 200 kV, 1.96 pm at 300 kV) and place it honestly against the 550 nm of green light',
    'Walk the TEM preparation chain station by station, and explain why each station — fixation, dehydration, embedding, sectioning, staining — is both necessary and an artifact risk',
    'Distinguish TEM from SEM by signal geometry: the beam through a <100 nm section versus the beam rastering a coated surface, with secondary electrons as the standard SEM signal',
    'State the working resolution of each craft (LM 200 nm, bio-TEM 0.2 nm = 2 Å, SEM 1–10 nm, cryo-EM 0.25 nm = 2.5 Å) and what limits each',
    'Explain vitrification and single-particle reconstruction, and price the 2017 Nobel chemistry and the apoferritin 2.5 Å map',
    'Choose the right microscope for a stated biological question, and name the honest edges no electron beam crosses',
  ],
  prerequisites: ['cell-resolution-against-magnification'],
  sources: ['utah-em-tutorial', 'nanoscience-tem', 'nobel-2017-cryoem'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. why electrons — the wall glass cannot pass                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why electrons: the wall that glass cannot pass' },
    {
      kind: 'para',
      text: 'Lesson 1.2 left the light microscope pressed against a wall. The finest detail a light microscope can honestly resolve — two points told apart rather than smeared into one — is about 200 nanometres, because visible light itself travels in waves roughly 400–700 nm long and a wave cannot flag an object much smaller than its own length. Ribosomes, membranes in cross-section, a single virus, the filaments of the cytoskeleton: all sit below that 200-nm wall, built on a scale the old optics simply cannot report. The wall is not a defect of the lens-maker\u2019s craft; it is the physics of light itself. If you want to see the machinery of the cell, you need a shorter wave.',
    },
    {
      kind: 'para',
      text: 'The escape was proposed in 1924 by Louis de Broglie, and it is one of the boldest sentences in physics: that matter behaves as a wave, with a wavelength set by its momentum. An electron is not only a charged particle to be steered; it is also a wave, and — here is the practical miracle — a very short one if you accelerate it. Fire electrons through a potential difference of tens of thousands of volts and their momentum grows, so their wavelength shrinks, into a regime thousands of times finer than any light wave. The table below is the working ladder this lesson uses; the numbers are the standard accelerator values, already carrying the relativistic corrections for electrons moving at a fair fraction of the speed of light.',
    },
    {
      kind: 'equation',
      latex: '\\lambda = \\dfrac{h}{p}',
      note: 'The de Broglie relation: wavelength equals Planck\u2019s constant divided by momentum. Accelerate the electron and $p$ grows, so \\lambda shrinks — the whole microscope follows from this one line. The working ladder: 3.70 pm at 100 kV, 2.51 pm at 200 kV, 1.96 pm at 300 kV.',
    },
    {
      kind: 'table',
      caption: 'The wavelength ladder: accelerating voltage buys a shorter electron wave. One picometre (pm) is a thousandth of a nanometre.',
      head: ['Accelerating voltage', 'Electron wavelength', 'In nanometres', 'Versus green light (550 nm)'],
      rows: [
        ['100 kV', '3.70 pm', '0.0037 nm', 'over 100,000× shorter'],
        ['200 kV', '2.51 pm', '0.00251 nm', 'over 200,000× shorter'],
        ['300 kV', '1.96 pm', '0.00196 nm', 'over 280,000× shorter'],
        ['green light (comparison)', '550 nm', '550 nm', 'the wall of Lesson 1.2'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Derivation 1 — from picometres to the 100,000-fold claim',
      statement: 'Convert the 100-kV electron wavelength to nanometres and check the honest comparison with green light: how many times shorter is 0.0037 nm than 550 nm?',
      steps: [
        { label: 'Write the ladder value', formula: '\\lambda_{100\\,\\text{kV}} = 3.70\\ \\text{pm}', explanation: 'The standard relativistic wavelength for electrons accelerated through 100,000 volts. Every microscope built for routine biology sits at or near this rung.' },
        { label: 'Convert pm to nm', formula: '1\\ \\text{pm} = 10^{-3}\\ \\text{nm}', explanation: 'The pico- prefix is one thousandth: a picometre is a nanometre cut into a thousand parts. So dividing by 1000 converts picometres to nanometres.' },
        { label: 'Divide by 1000', formula: '3.70 \\div 1000 = 0.0037\\ \\text{nm}', explanation: 'The electron wave, in the same units as light: 0.0037 nm. Hold this conversion — half the arithmetic errors in this topic are unit slips at exactly this step.' },
        { label: 'Take the ratio to green light', formula: '\\dfrac{550}{0.0037} \\approx 148{,}649', explanation: '550 nanometres of green light, divided by 0.0037 nanometres of electron wave: about 148,649. The honest spoken phrase is "over 100,000 times shorter" — precise enough, and impossible to over-claim.' },
        { label: 'Sanity-check the register', formula: '148{,}649 > 100{,}000', explanation: 'The claim "over 100,000×" holds with a wide margin, but "a million times shorter" would be false. The discipline of this lesson: quote the ratio the division actually gives.' },
      ],
      result: 'At 100 kV the electron wavelength is $3.70/1000 = 0.0037$ nm, and $550/0.0037 \\approx 148{,}649$: the electron wave is over 100,000 times shorter than green light.',
    },
    {
      kind: 'example',
      title: 'Example 1 — sizing the smallest thing a bio-TEM can show',
      steps: [
        'A working bio-TEM resolves about 0.2 nm — two details 0.2 nm apart can be told apart. A ribosome is roughly 25 nm across.',
        'Split: how many resolution-elements fit across one ribosome? Take $25 \\div 0.2$.',
        'So $25/0.2 = 125$: the microscope could draw 125 independent features side by side across the ribosome\u2019s width.',
        'Now the honest footnote: that is the ceiling of what the optics could carry. Stain grain, beam damage and lens imperfections spend part of the budget, so real published detail sits coarser than 125 elements — but orders of magnitude finer than the light microscope, which sees a 25-nm ribosome as a single blurred dot at best.',
      ],
      answer: 'a 25-nm ribosome spans 25 ÷ 0.2 = 125 resolution-elements for a 0.2-nm TEM — the light microscope cannot resolve it at all',
    },
    {
      kind: 'para',
      text: 'But wavelength alone builds nothing. You cannot focus electrons with glass: glass interacts with X-rays and visible light, not with electrons, and an electron hitting any matter is scattered or absorbed within a hair\u2019s breadth. Two pieces of engineering follow, and they define the entire machine. First, the beam must travel in VACUUM: air molecules are matter, and matter scatters electrons, so the whole column is pumped to a high vacuum or the beam dies within millimetres. Second, the lenses are ELECTROMAGNETIC: coils carrying current generate magnetic fields that bend electron paths exactly the way a convex glass surface bends light rays, so a microscope can be built from wire and iron instead of ground glass. The geometry of gun, condenser, objective and projector survives the translation; only the physics of the bending changes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Electromagnetic lens',
      text: 'An ELECTROMAGNETIC LENS is a coil-and-iron assembly whose magnetic field deflects passing electrons toward a common focus, playing the role that a curved glass surface plays for light. Its focal length is tuned by the coil current, not by grinding; it requires the beam to be a stream of charged particles; and it is far from perfect — its imperfections (chiefly spherical and chromatic aberration) are one reason the 0.0037-nm wavelength does not deliver 0.0037-nm images.',
    },
    {
      kind: 'para',
      text: 'And now the honesty that will run through this whole lesson like a watermark: the wavelength sets a CEILING, not a promise. If the wave were everything, a 100-kV microscope would resolve 0.0037 nm — thirty or forty times finer than the best biological electron micrographs ever delivered. What actually limits practice is everything around the wave: the aberrations of the electromagnetic lenses, the grain size of the heavy-metal stains that make biological material visible at all, the damage the beam itself does to the specimen, and the prep chain that fixes, dehydrates and embeds the tissue. Practical biological TEM resolution is about 0.2 nm — 2 Å. Enormous, world-changing, a hundred thousand times better than light — and still only a fraction of what the bare physics allows. Keep both numbers in one breath: 0.0037 nm the wave, 0.2 nm the craft.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The honest register: ceiling versus craft',
      text: 'Wavelength decides what the beam COULD distinguish; lenses, stains and damage decide what the image WILL show. The 100,000-fold wavelength gain over light is real, but the resolution actually delivered to biology is about 0.2 nm — roughly a thousand-fold gain over the 200-nm light wall. Every exam answer and every research claim in this topic is judged on whether it quotes the ceiling or the craft, and names which one it is quoting.',
    },
    /* -------------------------------------------------------------- */
    /* 2. TEM — the beam through                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'TEM — the beam through' },
    {
      kind: 'para',
      text: 'The transmission electron microscope keeps the word its name was built on: TRANSMISSION. The beam is fired down the evacuated column from the gun, shaped by the condenser, and then it must PASS THROUGH the specimen — the electrons that emerge on the far side, scattered to degrees that depend on what they crossed, are the ones the objective and projector lenses collect into the image. Nothing opaque can be seen; whatever the beam cannot cross simply does not exist for a TEM. This single geometric fact dictates everything about how biological specimens are prepared, and it is the difference between a light-microscope slide and an electron-microscope block: the specimen must be cut THIN. Not slide-thin — thinner than anything a paraffin microtome dreams of. A section for TEM must be well under 100 nanometres thick; the standard for routine work is 50–100 nm, roughly a hundredth of the thickness of the thin sections light microscopy uses. Electrons at 100 kV cross such a slice and still have enough energy left to be focused into an image.',
    },
    {
      kind: 'para',
      text: 'Getting a cell down to 50–100-nm slices without destroying its architecture is a craft with five stations, and this lesson pins the chain station by station because every examination in the world that prices microscopy prices this chain. The tissue is first FIXED, so that every protein and lipid is chemically cross-linked into permanence before death\u2019s own demolition — autolysis, the cell\u2019s enzymes digesting their neighbours — can begin. Glutaraldehyde does the protein work: its two reactive arms tie neighbouring proteins into a stable mesh. Osmium tetroxide does the lipid work: it fixes and stains the membranes that glutaraldehyde leaves soft. Then the water must go, because water and the embedding plastic are immiscible — the tissue passes through a GRADED ETHANOL series, 50%, 70%, 90%, 100%, each step drawing out more water so the exchange is gentle rather than violent. Then comes EMBEDDING: liquid epoxy resin infiltrates the dehydrated tissue and is cured hard, turning the specimen into a plastic block that can be machined like fine ebony. Then SECTIONING: the ultramicrotome advances the block, with a mechanical sweep finer than a micrometre, past a knife — glass for routine work, diamond for the finest ribbons — and slices peel off at 50–100 nm, so thin they are transparent and must be handled on water, floating on the liquid\u2019s surface tension. Finally MOUNTING: a small copper grid, about 3 mm across, scoops the floating sections out of the water bath, and the grid dries and goes into the column.',
    },
    {
      kind: 'figure',
      caption: 'The TEM prep pipeline as five stations. 1 FIX: glutaraldehyde cross-links proteins, osmium tetroxide fixes and darkens lipids. 2 DEHYDRATE: the graded ethanol ladder 50% → 100% replaces water with alcohol. 3 EMBED: epoxy resin infiltrates and cures to a hard block. 4 SECTION: the ultramicrotome and its glass or diamond knife cut 50–100 nm slices. 5 MOUNT: the slices, floating on water, are lifted onto a ~3 mm copper grid. Every station is also an artifact risk — the chain is why conventional electron micrographs show chemically processed, fully dead matter.',
      svg: cell1CFig3({
        aria: 'A five-station pipeline: fix with glutaraldehyde and osmium tetroxide, dehydrate through graded ethanol from 50 to 100 percent, embed in epoxy resin, section on an ultramicrotome with a glass or diamond knife at 50 to 100 nanometres, and mount the floating sections on a three-millimetre copper grid, with arrows between the stations.',
      }),
    },
    {
      kind: 'table',
      caption: 'The TEM preparation chain, station by station: what each step does, and what it risks. This table is the exam register for "describe the preparation of material for TEM".',
      head: ['Station', 'Agent / instrument', 'What it does', 'What can go wrong'],
      rows: [
        ['1. Fix', 'glutaraldehyde', 'cross-links proteins into a stable mesh', 'slow penetration leaves inner tissue unfixed; chemistry changes cell volume'],
        ['1. Fix (lipids)', 'osmium tetroxide', 'fixes membranes; adds electron-scattering heavy metal', 'lipid extraction if delayed; it is volatile and hazardous'],
        ['2. Dehydrate', 'graded ethanol, 50% → 100%', 'replaces water with alcohol so resin can enter', 'shrinkage and extraction of fats at the high steps'],
        ['3. Embed', 'epoxy resin', 'infiltrates and cures to a machinable block', 'poor infiltration leaves holes; polymerization damage'],
        ['4. Section', 'ultramicrotome + glass or diamond knife', 'cuts 50–100 nm slices thin enough for the beam', 'knife marks, chatter, folds; thicker sections blur the image'],
        ['5. Mount', '~3 mm copper grid', 'carries the floating section into the column', 'sections tear or fold on transfer; grid contamination'],
      ],
    },
    {
      kind: 'para',
      text: 'Now the problem of CONTRAST. A beam of electrons crossing the section is scattered by the atoms it meets, and the scattering grows with atomic number — heavy atoms scatter strongly, light atoms barely at all. But living chemistry is built from the lightest elements in the periodic table: carbon, hydrogen, oxygen, nitrogen, with a scatter of phosphorus and sulfur. Biological matter is, to the electron beam, nearly transparent — all of it scatters almost equally weakly, so a raw unstained section is a uniform fog, an image with no blacks and whites. The answer is to paint the structures selectively with HEAVY-METAL STAINS whose fat atoms scatter hard. Osmium, already met at fixation, blacks out membranes. Uranyl acetate binds nucleic acids and proteins and darkens them. Lead citrate adds contrast to many stained components, sharpening the final greyscale. The stains are not decoration; they do the SEEING. What a TEM micrograph shows is, to a first approximation, a map of where the heavy metals were deposited — which is why the preparation chemistry matters as much as the microscope.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The stain is the image — a misread every examiner watches for',
      text: 'A TEM image is not a photograph of the cell\u2019s own atoms; it is a map of heavy-metal staining deposited around them. Membranes appear dark because osmium sits in them; chromatin appears dark because uranyl binds it. This is why the phrase "the microscope shows the cell" needs an asterisk the size of a prep chain: the fixed, dehydrated, resin-embedded, metal-stained remains of the cell. Misreading stain deposits or prep artifacts as genuine structures is a classic exam trap and a classic research embarrassment alike.',
    },
    {
      kind: 'para',
      text: 'The image that results is a PROJECTION — a two-dimensional shadow of everything the beam crossed on its way through the section. Within one 75-nm slice, all the organelle segments stacked in the beam\u2019s path are superimposed; the micrograph flattens a shallow slab of the cell into a single plane. Reading TEM images fluently means holding this in mind: a dark line may be a membrane cut face-on; a cluster of dots may be a ribosome or a cross-section through a filament; and a structure that seems confusing may simply be a curved sheet sliced obliquely. To reconstruct three-dimensional architecture, microtomists cut SERIAL SECTIONS — a ribbon of consecutive slices — and mentally restack them. The mathematics of how many slices a cell yields is Derivation 2 below, and it is a favourite arithmetic of the topic.',
    },
    {
      kind: 'derivation',
      title: 'Derivation 2 — how many sections make a cell',
      statement: 'A cultured cell is about 15 µm across. Serial-sectioning it for TEM at a standard 75 nm per slice: how many sections does one cell yield?',
      steps: [
        { label: 'Convert the cell to nanometres', formula: '15\\ \\text{µm} = 15{,}000\\ \\text{nm}', explanation: 'One micrometre is a thousand nanometres. Working in one unit is the whole trick: mixing µm with nm is the classic slip.' },
        { label: 'Write the section thickness in nm', formula: '75\\ \\text{nm} = 0.075\\ \\text{µm}', explanation: 'The standard bio-TEM section is 50–100 nm; 75 nm is the textbook middle. Expressed in micrometres it is 0.075 µm — about a two-hundredth of the cell.' },
        { label: 'Divide cell by section', formula: '\\dfrac{15{,}000\\ \\text{nm}}{75\\ \\text{nm}} = 200', explanation: 'Fifteen thousand nanometres divided by 75 nanometres per slice: 200 sections to walk the beam through the whole cell, top to bottom.' },
        { label: 'Cross-check in micrometres', formula: '\\dfrac{15}{0.075} = 200', explanation: 'The same computation in micrometres gives the same 200 — the unit-hopping sanity check that catches conversion errors before an examiner does.' },
        { label: 'Price the labour', formula: '200\\ \\text{slices} \\Rightarrow 200\\ \\text{grids} \\text{ (at worst)}', explanation: 'Two hundred slices, each to be cut, floated, mounted, stained and imaged — serial-section reconstruction is honest, exact, and slow. Holding that cost in mind is the honest way to price what single-particle cryo-EM later achieved: one averaged three-dimensional map from thousands of frozen particles, no microtome at all.' },
      ],
      result: 'A 15 µm cell sectioned at 75 nm yields $15{,}000/75 = 200$ sections — the slice ladder drawn in the solution figures.',
    },
    {
      kind: 'para',
      text: 'What the sliced, stained, projected image finally delivers has its own name: ULTRASTRUCTURE — the fine architecture of the cell beyond what light can resolve. The double membrane of a nuclear envelope and its nuclear pores; the stacked cristae inside a mitochondrion; the trilaminar sandwich of every membrane, two dark leaflets around a light core; ribosomes as 25-nm dots freckling the rough endoplasmic reticulum; the nine-plus-two microtubule core of a cilium cut in cross-section. Every one of these sits far below the 200-nm wall, and every textbook diagram of them traces back to an electron micrograph. The word is the standard answer in examination papers: ultrastructure means the organelle-level detail revealed by the electron microscope and invisible to the light microscope.',
    },
    {
      kind: 'para',
      text: 'The working resolution to quote for all of this is about 0.2 nm — 2 Å, the Ångström being the traditional unit of structural biology at one tenth of a nanometre. Some machines and some specimens do better; many do worse, because the number is a working register that depends on the specimen, the stain, the section and the voltage. But 0.2 nm is the honest bio-TEM headline: two features two Ångströms apart, in a stained section, can be told apart — atom-touching scale, delivered through a beam that crossed a slice thinner than a virus.',
    },
    {
      kind: 'figure',
      caption: 'The TEM column, drawn as the stack the beam falls through. The gun\u2019s filament boils electrons off into the vacuum; the anode sets the accelerating voltage (100–300 kV on this ladder); the condenser lens shapes the illumination; the specimen — 50–100 nm sections on a ~3 mm copper grid — sits in the beam\u2019s path; the objective lens forms the first image; projector lenses magnify it onto the fluorescent screen or digital camera. The entire column is a high-vacuum vessel, and every lens is electromagnetic: nothing in the column is glass.',
      svg: cell1CFig1({
        aria: 'A vertical TEM column: electron gun filament and anode at top, condenser lens, a thin section on a copper grid in the beam path, objective lens, projector lenses, and a fluorescent screen or camera at the bottom, all inside a high-vacuum column outline with the beam drawn as a vertical line with arrowheads.',
      }),
    },
    /* -------------------------------------------------------------- */
    /* 3. SEM — the beam off                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'SEM — the beam off' },
    {
      kind: 'para',
      text: 'The scanning electron microscope answers a different question. A TEM slices the cell open and asks what is INSIDE; an SEM leaves the specimen whole and asks what its SURFACE looks like. The beam never passes through anything — it is scanned across the specimen in a raster, the same line-by-line pattern a television tube once traced, and at every point it lands, it dumps a little energy into the surface and waits for a signal to come back OFF the specimen. The image is built point by point: the microscope records the signal strength at each raster position and assembles the picture on a screen, one dot per raster position. Nothing is transmitted; everything is emitted.',
    },
    {
      kind: 'para',
      text: 'The standard signal is the SECONDARY ELECTRONS: low-energy electrons knocked clean out of the specimen\u2019s own atoms by the incoming beam. They can only escape from the top few nanometres of the surface, which is exactly why the SEM is a surface instrument — a secondary-electron image is a map of how much surface faces the detector at each point, and that is TOPOGRAPHY: hills catch the geometry differently from valleys, bumps shine where hollows sit in shadow. The famous SEM pictures — pollen grains like bristled mines, insect eyes like fields of lenses, red cells as dented discs — are secondary-electron topographs, pseudo-three-dimensional by construction because the raster and the detector geometry encode where the surface rises and falls. The other standard signal, the BACKSCATTERED ELECTRONS, are beam electrons that bounce off the specimen\u2019s nuclei and return; their strength tracks atomic number, so they carry a COMPOSITION register — regions rich in heavy elements shine brighter — and this lesson leaves them at that one line.',
    },
    {
      kind: 'figure',
      caption: 'The two signal geometries side by side. Left, TEM: the beam crosses a thin section (50–100 nm) and the transmitted electrons form a 2-D projection image beneath — the register of interior detail, the ultrastructure. Right, SEM: the beam rasters the surface of a bulky, whole specimen; secondary electrons fly off the surface from the hit point and form the standard topograph; backscattered electrons (dashed) carry the composition register. Same physics in the gun, opposite questions in the chamber.',
      svg: cell1CFig2({
        aria: 'Two panels: on the left a TEM panel where the electron beam passes through a thin 50 to 100 nanometre section and transmitted electrons form a two-dimensional projection image below; on the right an SEM panel where the beam rastering a coated bulky surface knocks secondary electrons flying off the hit point, with a dashed arrow for backscattered electrons.',
      }),
    },
    {
      kind: 'para',
      text: 'Biological surfaces, however, have a fatal property for electron optics: they are insulators, nearly perfect ones. An SEM beam pours charge into the specimen point by point, and an uncoated cell simply stores it — until the accumulated charge repels or distorts the beam itself and the image tears into bright, streaky garbage. The cure is the SPUTTER COAT: the specimen is placed in a chamber where a gold–palladium alloy is vaporized in a glow of argon plasma, and a metallic film 10–20 nm thick condenses over every hill and hollow of the surface. The coat conducts the beam\u2019s charge away to ground, so no charging artefact builds; and it is heavy-metal-dense, so it emits secondary electrons generously. The coat is also an honest cost: a 15-nm layer of metal buries any surface detail finer than itself, which is why the SEM\u2019s beautiful topographs are honest at the scale of bumps and bristles, not at the scale of individual molecules.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Charging, and the coat that buys it away',
      text: 'Without the 10–20 nm gold–palladium sputter coat, an insulating biological specimen CHARGES under the beam: the image streaks, flashes and tears. But the coat that saves the image also caps its fidelity — surface features finer than the 10–20 nm film are plated over and lost. Charging is the standard SEM failure mode in exam questions; the coat is the standard answer; the coat\u2019s own thickness is the standard caveat.',
    },
    {
      kind: 'para',
      text: 'Two more numbers pin the SEM register. Resolution: about 1–10 nm for biological specimens — the beam spread inside the coat and the coat\u2019s own grain set the floor, so the SEM resolves surface bumps and filaments beautifully but cannot touch the atomic neighbourhoods the TEM reaches. Magnification: from tens of times to hundreds of thousands of times — the lowest range of any electron microscope (you can frame the whole organism) and, at the top, overlapping the TEM\u2019s lower range. And the depth of field — the distance along the beam within which everything stays in focus — is enormous compared with light optics, because the SEM\u2019s apertures are tiny: a flea stays in focus nose to tail, which is the geometric reason the topographs look sculptural. Whole specimens, whole surfaces, whole shapes: that is the SEM\u2019s share of the craft.',
    },
    {
      kind: 'table',
      caption: 'TEM versus SEM at a glance — the exam-set distinctions, pinned in one table.',
      head: ['Register', 'TEM', 'SEM'],
      rows: [
        ['Beam geometry', 'the beam passes THROUGH the specimen', 'the beam raster-scans the SURFACE; signal returns'],
        ['Specimen', '50–100 nm sections on a ~3 mm copper grid', 'whole specimen, dried, 10–20 nm gold–palladium coated'],
        ['Standard signal', 'transmitted, scattered electrons', 'secondary electrons (topography); backscattered (composition)'],
        ['What you see', 'interior ultrastructure in 2-D projection', 'surface topograph, pseudo-3-D, huge depth of field'],
        ['Working resolution', '~0.2 nm (2 Å)', '~1–10 nm'],
        ['Magnification span', 'thousands to hundreds of thousands of times', 'tens to hundreds of thousands of times'],
        ['Classic failure', 'prep artifacts; stain misread as structure', 'charging without the coat; coat buries fine detail'],
      ],
    },
    {
      kind: 'example',
      title: 'Example 2 — pricing what the coat buries',
      steps: [
        'A viral surface carries a knob of protein standing about 5 nm proud of the membrane. Standard sputter coating lays down a 10–20 nm gold–palladium film.',
        'Split: compare knob and coat. The coat at 10–20 nm is two to four times THICKER than the 5-nm knob.',
        'So the film plates over the knob entirely: the coat reproduces the coat, not the knob, and the SEM image will show a smooth coated shell.',
        'Now price the honest register: SEM topographs are faithful for features comparable to or larger than the coat — bristles, spines, bumps of tens of nanometres — and silently absent for anything finer. Features at the molecular scale are the TEM\u2019s and cryo-EM\u2019s to show, not the coated SEM\u2019s.',
      ],
      answer: 'a 5-nm surface knob sits under a 10–20 nm coat: plated over, invisible — SEM honesty ends near the coat\u2019s own thickness',
    },
    /* -------------------------------------------------------------- */
    /* 4. cryo-EM and the resolution revolution                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Cryo-EM and the resolution revolution' },
    {
      kind: 'para',
      text: 'Every image in Sections 2 and 3, for all its detail, is an image of dead matter. The TEM\u2019s five stations fix, dehydrate and resin-harden the specimen; the SEM\u2019s drying and metal coating does the same in its own dialect. Each station is a chemical violence — cross-linking, alcohol, plastic, vacuum, beam — and at every one, artifacts are possible: shrinkage, extraction, distortion, deposits. The classical microscopist\u2019s discipline is to recognize this and control it. But a bolder question stood behind the whole craft: could the electron beam ever look at biological molecules in something like their own state — suspended in water, unfixed, unstained, unembedded?',
    },
    {
      kind: 'para',
      text: 'The obstacle is water itself, and the answer is temperature. Cool water slowly and it crystallizes: ice needles grow, puncture membranes, crush molecular architecture — the specimen is destroyed by its own solvent. But cool water FAST enough — millions of degrees per second — and its molecules never find time to arrange into crystal lattice; the water solidifies as a glass. This is VITRIFICATION, and the cryo-EM recipe is beautifully concrete: a thin film of the specimen\u2019s solution, held on a tiny grid, is plunged into liquid ethane chilled by liquid nitrogen near −190 °C. Ethane, not liquid nitrogen directly, because ethane transfers heat faster — the plunge vitrifies the film before crystals can nucleate. Every molecule inside is captured in the shape it held in that instant, embedded not in resin but in its own water, turned to glass. The specimen that enters the microscope is not fixed, not stained, not dried: it is frozen fast enough that chemistry itself stopped.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The 2017 Nobel Prize in Chemistry — the cryo-EM trio',
      text: 'The Nobel Prize in Chemistry 2017 honoured three engineers of this revolution: Jacques Dubochet, who solved vitrification of water-suspended specimens for electron microscopy; Joachim Frank, who built the computational machinery that turns thousands of fuzzy 2-D particle images into a sharp 3-D map; and Richard Henderson, who proved the goal was reachable — obtaining the structure of a membrane protein by electron microscopy, and insisting the method could go atomic. The prize citation\u2019s phrase, "simplifying and improving the imaging of biomolecules", is the resolution revolution\u2019s official name.',
    },
    {
      kind: 'para',
      text: 'Vitrification solves the specimen; arithmetic solves the image. A single frozen molecule deflects so few electrons that one image of one particle is nearly all noise — and unlike a stained section, there is no heavy metal to shout. The remedy is SINGLE-PARTICLE RECONSTRUCTION: image thousands upon thousands of identical molecules, each lying frozen in a random orientation; sort the particle images by which view they happen to show; average the thousands of images within each view so the random noise cancels while the shared signal accumulates; and from the classified views, compute the three-dimensional map. No crystal is grown, no section is cut, no stain is laid — the averaging is the contrast. The method\u2019s engine room is software and statistics, which is why it climbed so fast once its hardware caught up.',
    },
    {
      kind: 'para',
      text: 'The hardware catch was the detector. For decades, electron images were recorded indirectly — electrons converted to light on a scintillator, light to digits on a camera — and every conversion blurred and lost. The DIRECT ELECTRON DETECTORS of the 2010s recorded the electron\u2019s impact itself, frame by frame, fast enough to movie the beam\u2019s own drift and correct it in software. Detectors plus the reconstruction programs together dropped map resolutions in a few years from fuzzy to fine — the RESOLUTION REVOLUTION, by name. The landmark that fixed the ceiling: the small iron-storage protein apoferritin, a favourite test specimen because of its perfect symmetry, resolved at 2.5 Å — 0.25 nm — maps sharp enough to trace the protein backbone and see individual side chains. Near-atomic vision, of molecules floating in their own vitreous water.',
    },
    {
      kind: 'example',
      title: 'Example 3 — reading the apoferritin number honestly',
      steps: [
        'The apoferritin map resolves 2.5 Å. Convert: one Ångström is 0.1 nm, so $2.5 \\times 0.1 = 0.25$ nm.',
        'Compare with the stained-section TEM: 0.2 nm working resolution. Split the two: the cryo map at 0.25 nm is comparable — slightly coarser than the best TEM sections, and achieved with no stain and no section at all.',
        'Compare with the bond scale: a carbon–carbon bond runs about 1.5 Å (0.15 nm). A 2.5 Å map sits in the right register to trace backbones and side chains — near-atomic, atom-group scale, not individual-electron-orbital scale.',
        'So the honest sentence: cryo-EM now delivers, for frozen molecules in vitreous water, resolutions that rival classical TEM of stained sections — which is exactly why the revolution reshaped structural biology.',
      ],
      answer: '2.5 Å = 0.25 nm: the apoferritin map rivals the stained TEM\u2019s 0.2 nm while preserving the molecule in vitreous water — near-atomic, honestly priced',
    },
    /* -------------------------------------------------------------- */
    /* 5. choosing the craft                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Choosing the craft — and the honest edges' },
    {
      kind: 'para',
      text: 'Three instruments, three shares of the truth. The TEM owns INTERIORS: cut it thin, stain it heavy, and it shows the ultrastructure of organelles within the cell, at 0.2 nm working resolution, in 2-D projection. The SEM owns SURFACES: coat it metal, raster it line by line, and it shows the topography of whole structures — cells, tissues, seeds, eyes, spines — at 1–10 nm, with the depth of field that makes its pictures look carved. The cryo-electron microscope owns MACROMOLECULAR MACHINES: vitrify the purified molecules in water, average thousands of particles, and it delivers near-atomic 3-D maps — 0.25 nm and better — of the machinery itself. Choosing between them is a two-step question: what is the BIOLOGICAL question (interior architecture? surface shape? molecular mechanism?), and what SPECIMEN STATE can the question tolerate (fixed and dead is fine — or must the molecule be captured in its own water)?',
    },
    {
      kind: 'table',
      caption: 'The complementarity table: the four crafts, priced side by side. The right-hand column is the honesty column every comparison must include.',
      head: ['Register', 'Light microscope', 'TEM', 'SEM', 'Cryo-EM'],
      rows: [
        ['Working resolution', '~200 nm', '~0.2 nm (2 Å)', '~1–10 nm', '~0.25 nm (2.5 Å) and finer'],
        ['Specimen state', 'living or fixed, wet, slide-mounted', 'fixed, dehydrated, resin-embedded, sectioned, stained — dead', 'whole, dried, 10–20 nm metal-coated — dead', 'vitrified in water near −190 °C — frozen, unfixed, unstained'],
        ['What you see', 'cells and tissues; fluorescent labels', 'interior ultrastructure in 2-D projection', 'surface topograph, pseudo-3-D', '3-D map of macromolecular machines'],
        ['Artifact register', 'phototoxicity; label bleed', 'the five-station chain: shrinkage, extraction, stain deposits', 'charging; coat buries fine detail; drying collapse', 'ice crystals if cooling is slow; beam damage limits dose'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The resolution register on one log ruler: the light microscope\u2019s 200 nm wall (amber-tinted band, left), the SEM\u2019s 1–10 nm band on coated surfaces, the stained-section bio-TEM\u2019s 0.2 nm = 2 Å (green marker), and the cryo-EM map of apoferritin at 0.25 nm = 2.5 Å (teal marker) — the two electron markers nearly touching at the atomic scale. The orange footnote is the lesson\u2019s watermark: the 0.0037-nm electron wave could in principle do far better, and lenses, stain grain and beam damage spend most of that theoretical gain.',
      svg: cell1CFig4({
        aria: 'A logarithmic axis from 1000 nanometres to 0.1 nanometres carrying a band for the light microscope at the 200-nanometre wall, a band for SEM at 1 to 10 nanometres, a green marker line for bio TEM at 0.2 nanometres equal to 2 Ångström, and a teal marker line for cryo-EM at 0.25 nanometres equal to 2.5 Ångström from the apoferritin map.',
      }),
    },
    {
      kind: 'para',
      text: 'Now the honest edges, because a craft is defined by what it cannot do. NO LIVING, MOVING CELLS: every electron microscope\u2019s column is a vacuum, and the beam itself burns; the cryo-electron microscope preserves the frozen instant, not life — vitrification is death by cold, even if the most faithful death available. PREP ARTIFACTS everywhere: the TEM\u2019s five stations, the SEM\u2019s drying and coating, cryo\u2019s own risks of crystalline ice and beam damage during imaging. COST AND SKILL: the machines cost lakhs to crores of rupees, sit in central facilities, and run at the hands of long-trained operators; the analysis of a single-particle dataset is a computational project in itself. And the honest closing of the register: magnification is not resolution — the lesson this one inherits from its prerequisite — and none of these instruments photographs life in motion; each captures a prepared instant, and the reader must know which instant it was.',
    },
    {
      kind: 'para',
      text: 'Two classical relatives round the family register, because examinations love them and they complete the picture. FREEZE-FRACTURE: freeze a specimen fast (the vitrification trick\u2019s ancestor), then strike it with a knife-edge — and the frozen membrane, brittle, cracks NOT across its surface but BETWEEN the two leaflets of the bilayer, splitting the membrane\u2019s own fat down the middle. The fracture exposes two internal faces: the P-face, the inner leaflet\u2019s half, typically studded with intramembrane particles — the integral proteins, seen embedded where they lived; and the E-face, the outer leaflet\u2019s half, pitted where the particles were torn out with the other half. Platinum-shadow the faces and you read, face by face, who lived inside the membrane — decades of membrane architecture were mapped this way before fluorescent tags existed. NEGATIVE STAINING: for small objects in suspension — viruses above all — dry the particle in a film of phosphotungstate or uranyl acetate; the stain dries as a dense glassy SHELL AROUND the particle, everywhere EXCEPT the particle itself, so the virus appears as a light silhouette against a dark field. The stain does not enter the particle — that is the "negative" — and the whole classical virology gallery of bullet-shaped and icosahedral capsids was drawn from such silhouettes. Both methods are classical cryo-ancestors: one freezes and splits, one floats the object in a stain glass.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Ultrastructure — the term, formally',
      text: 'ULTRASTRUCTURE is the fine architecture of cells and their organelles that lies beyond the resolving power of the light microscope — roughly everything finer than 200 nm — and is revealed by electron microscopy: membrane leaflets, cristae, ribosomes, nuclear pores, viral capsids, microtubule arrays. The word is the standard one-line answer to "what does the electron microscope reveal that the light microscope cannot?": the ultrastructure.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'ultrastructure', def: 'The fine architecture of the cell beyond light-microscope resolution (finer than ~200 nm) — organelle detail such as membrane leaflets, cristae, ribosomes and pores — revealed by electron microscopy.' },
        { term: 'secondary electrons', def: 'Low-energy electrons knocked out of the specimen\u2019s surface atoms by the SEM beam; they escape only from the top nanometres, so their image is a topograph — the standard SEM signal.' },
        { term: 'sputter coat', def: 'The 10–20 nm gold–palladium film laid on SEM specimens in an argon plasma; it conducts the beam\u2019s charge away (preventing charging artefacts) and emits secondary electrons generously, at the cost of burying finer surface detail.' },
        { term: 'vitrification', def: 'Cooling water so fast (plunging into liquid ethane near −190 °C) that crystals have no time to form and the water solidifies as glass — the cryo-EM specimen state, molecules held in their own amorphous water.' },
        { term: 'negative staining', def: 'Drying a small suspended particle in a film of phosphotungstate or uranyl acetate so a dense stain shell surrounds it; the particle shows as a light silhouette on a dark field — the classical virus-portrait method.' },
        { term: 'freeze-fracture', def: 'Freezing a specimen fast and cracking it with a knife so the fracture plane runs between the bilayer\u2019s leaflets, exposing the P-face and E-face with their intramembrane particles and pits — the membrane\u2019s internal architecture made visible.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The wavelength ladder',
      latex: '\\lambda_{100\\,\\text{kV}} = 3.70\\ \\text{pm} = 0.0037\\ \\text{nm},\\quad \\lambda_{200\\,\\text{kV}} = 2.51\\ \\text{pm},\\quad \\lambda_{300\\,\\text{kV}} = 1.96\\ \\text{pm}',
      note: 'Divide picometres by 1000 for nanometres. Green light: 550 nm, so $550/0.0037 \\approx 148{,}649$ — over 100,000 times longer than the 100-kV electron wave.',
    },
    {
      kind: 'formula',
      name: 'Ångström conversions',
      latex: '1\\ \\text{\\AA} = 0.1\\ \\text{nm},\\quad 0.2\\ \\text{nm} = 2\\ \\text{\\AA},\\quad 2.5\\ \\text{\\AA} = 0.25\\ \\text{nm}',
      note: 'The Ångström is structural biology\u2019s home unit: multiply nanometres by 10 for Å, divide Å by 10 for nm.',
    },
    {
      kind: 'formula',
      name: 'Sections through a cell',
      latex: 'N_{\\text{sections}} = \\dfrac{t_{\\text{cell}}}{t_{\\text{section}}}',
      note: 'A 15 µm cell at 75 nm slices: $15{,}000/75 = 200$ sections. Keep both thicknesses in the same unit before dividing.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examinations price this lesson',
      text: 'NEET (Unit III, Structural Organisation / Cell) asks the TEM-versus-SEM distinctions — beam through versus beam off, section versus coated whole — and prices the term "ultrastructure" directly. AP Biology Unit 2 lists electron microscopy and freeze-fracture among the tools of the cell chapter. IB Biology and A-Level ask the physics register: "why do electrons resolve more than light?" — the de Broglie wavelength ladder and the honest 0.2 nm answer. MCAT Biochemistry / Chemical and Physical Foundations prices the prep logic: why fix, why dehydrate, why heavy-metal stain, why coat. IBO (International Biology Olympiad) expects the cryo-EM register: vitrification, single-particle averaging, the resolution revolution. All mappings here are exam-style register notes, not quotations of any past paper.',
    },
    /* -------------------------------------------------------------- */
    /* 6. quiz                                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The two electron microscopes — five checks',
      items: [
        {
          q: 'Accelerated through 100 kV, an electron\u2019s de Broglie wavelength is about 3.70 pm. Compared with green light (550 nm), that electron wave is:',
          options: [
            'about the same wavelength',
            'about 10 times shorter',
            'about 1,000 times shorter',
            'over 100,000 times shorter — 550 nm ÷ 0.0037 nm ≈ 148,649',
            'over 100,000 times longer',
          ],
          answer: 3,
          explain: 'Convert first: 3.70 pm = 3.70 ÷ 1000 = 0.0037 nm. Then divide: 550 ÷ 0.0037 ≈ 148,649 — option D. Option A ignores the conversion entirely; option B and C understate the gap by orders of magnitude; option E reverses it. The honest phrase is "over 100,000×": the division gives ~148,649, so 100,000 is a safe under-claim and "a million" would be a false over-claim.',
        },
        {
          q: 'For a standard biological TEM image, the specimen must be:',
          options: [
            'a section thinner than 100 nm — typically 50–100 nm — so the beam can pass through',
            'a 5–10 µm section, like a light-microscope paraffin ribbon',
            'any thickness at all, since electrons penetrate all materials equally',
            '1–10 µm thick, because thicker sections give better contrast',
            'coated with a 10–20 nm gold–palladium film before imaging',
          ],
          answer: 0,
          explain: 'TEM is transmission: the beam crosses the specimen, so the section must be <100 nm — routine bio work cuts 50–100 nm — option A. Option B names the light microscope\u2019s ribbon, a thousand times too thick for 100-kV electrons; options C and D deny the whole physics of electron range; option E describes SEM prep, not TEM prep. Thickness is the first exam distinction between the two microscopes.',
        },
        {
          q: 'The standard SEM topograph is built mainly from:',
          options: [
            'electrons transmitted through the specimen onto a screen below',
            'X-rays released by the copper grid',
            'secondary electrons knocked out of the specimen\u2019s surface by the beam',
            'visible light emitted by the metal coating',
            'backscattered electrons from deep within the resin',
          ],
          answer: 2,
          explain: 'The SEM raster-scans the surface and reads the signal that comes OFF it; the standard signal is the low-energy secondary electrons escaping the top nanometres — option C, the topography register. Option A is TEM\u2019s geometry; option B is fiction (the grid is a TEM mount); option D is fiction (the coat emits electrons, not light); option E names a real but secondary signal — backscattered electrons carry composition, not the standard topograph.',
        },
        {
          q: 'Vitrification, the specimen state of cryo-EM, means:',
          options: [
            'freezing the water slowly so it forms large, orderly ice crystals',
            'chemically cross-linking proteins with glutaraldehyde',
            'drying the specimen through the graded ethanol ladder',
            'embedding the specimen in cured epoxy resin',
            'cooling the water so fast in liquid ethane near −190 °C that it solidifies amorphous, with no ice crystals',
          ],
          answer: 4,
          explain: 'Vitreous = glassy: plunge the thin specimen film into liquid ethane near −190 °C and the water freezes faster than crystals can nucleate — option E, molecules held in their own amorphous water. Option A describes exactly the failure vitrification avoids: slow freezing makes ice needles that shred the architecture. Options B, C and D are the classical TEM prep chain — fixation, dehydration, embedding — precisely what cryo-EM replaces.',
        },
        {
          q: 'In cell biology, the term ULTRASTRUCTURE refers to:',
          options: [
            'the magnification value printed on a micrograph',
            'the fine organelle architecture beyond light-microscope resolution — the detail only electron microscopy reveals',
            'the layer of heavy-metal stain on a grid',
            'the number of sections cut through one cell',
            'the wavelength of the electron beam itself',
          ],
          answer: 1,
          explain: 'Ultrastructure is the cell\u2019s fine architecture — membrane leaflets, cristae, ribosomes, pores — everything finer than the ~200-nm light wall: option B. Option A confuses it with magnification, which Lesson 1.2 already divorced from resolution; option C is a prep reagent, not an architecture; option D is serial-section arithmetic; option E is a physical property of the beam, not of the cell. "The electron microscope reveals the ultrastructure" is the standard one-line exam answer.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 7. exercises — 15 questions, census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2 */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'The two electron microscopes — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Unit conversions on this lesson\u2019s pinned numbers. (a) Convert the 100-kV electron wavelength, 3.70 pm, into nanometres. (b) Convert the bio-TEM working resolution, 0.2 nm, into Ångströms. (c) Convert the 200-kV wavelength, 2.51 pm, into nanometres.',
              solution: [
                'Sol. Two conversions do all the work: pm → nm divides by 1000 (a picometre is a thousandth of a nanometre); nm → Å multiplies by 10 (one Ångström is a tenth of a nanometre).',
                '(a) $3.70 \\div 1000 = 0.0037$ nm — the 100-kV electron wave in light\u2019s own units, the number every ratio in this lesson divides out of.',
                '(b) $0.2 \\times 10 = 2$ Å — the stained-section TEM resolution in structural biology\u2019s home unit.',
                '(c) $2.51 \\div 1000 = 0.00251$ nm — the 200-kV rung of the ladder.',
                'Check the ladder stays in order: 0.0037 nm at 100 kV, 0.00251 nm at 200 kV — higher voltage, shorter wave, as the de Broglie relation demands.',
              ],
              answer: '(a) 0.0037 nm; (b) 2 Å; (c) 0.00251 nm',
            },
            {
              q: 'Match each description to its microscope (TEM or SEM), with one reason each: (a) the image forms from electrons that crossed the specimen; (b) the specimen is coated with 10–20 nm of gold–palladium; (c) sections of 50–100 nm float onto a copper grid; (d) the image shows surface topograph with enormous depth of field.',
              solution: [
                'Sol. Ask the geometry question first: did the beam pass THROUGH (TEM) or bounce OFF (SEM)? Every prep detail follows that geometry.',
                '(a) TEM — transmitted electrons are the TEM\u2019s signal; the SEM reads electrons emitted off the surface.',
                '(b) SEM — the sputter coat exists to conduct charge away from an insulating surface under the rastering beam; TEM sections need no coat, they are stained instead.',
                '(c) TEM — 50–100 nm sections on a ~3 mm copper grid is the classic TEM mount; the beam must cross the slice.',
                '(d) SEM — the pseudo-3-D topograph with huge depth of field is the secondary-electron raster image; the TEM\u2019s image is a flat 2-D projection.',
              ],
              answer: '(a) TEM; (b) SEM; (c) TEM; (d) SEM',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The wavelength gap, computed. Green light has a wavelength of 550 nm; the 100-kV electron wave is 0.0037 nm. (a) How many times shorter is the electron wave? (b) Is the phrase "over 100,000 times shorter" honest? (c) Is "a million times shorter" honest?',
              solution: [
                'Sol. Take the ratio directly: green ÷ electron, in the same units.',
                '(a) $550 \\div 0.0037 \\approx 148{,}649$ — the electron wave is about 148,649 times shorter than green light.',
                '(b) Yes: $148{,}649 > 100{,}000$, with a comfortable margin — "over 100,000×" is an honest under-claim.',
                '(c) No: $148{,}649$ is about $1.5 \\times 10^{5}$, well under $10^{6}$ — "a million times" over-claims by nearly sevenfold.',
                'The lesson\u2019s discipline: quote the number the division gives (≈148,649), or round it honestly downward — "over 100,000×" — and never upward.',
              ],
              figures: [
                {
                  caption: 'The wavelength ladder on one log ruler: green light at 550 nm as the short amber stub, the 100-kV electron wave at 0.0037 nm, the 200-kV wave at 0.00251 nm and the 300-kV wave at 0.00196 nm as the long bars reaching toward the axis\u2019s fine end. The arithmetic under the picture: 550 ÷ 0.0037 ≈ 148,649 — over 100,000×, and honestly short of a million.',
                  svg: cell1CS1({
                    aria: 'A logarithmic wavelength ladder: a short bar for green light at 550 nanometres and three long bars for the electron waves at 0.0037, 0.00251 and 0.00196 nanometres for 100, 200 and 300 kilovolts, with the ratio 550 divided by 0.0037 being about 148,649.',
                  }),
                },
              ],
              answer: '(a) 550 ÷ 0.0037 ≈ 148,649 times shorter; (b) yes — 148,649 > 100,000; (c) no — it is about 1.5 × 10⁵, not 10⁶',
            },
            {
              q: 'Serial-section arithmetic. A cell is 15 µm across. (a) How many 75-nm sections are needed to section it completely? (b) How many if the sections are 50 nm? (c) Why can the sections not be 10 µm, the thickness of a light-microscope section?',
              solution: [
                'Sol. Convert to one unit, then divide cell thickness by section thickness.',
                '(a) $15\\ \\text{µm} = 15{,}000$ nm, and $15{,}000 \\div 75 = 200$ sections — the pinned count of Derivation 2.',
                '(b) $15{,}000 \\div 50 = 300$ sections — thinner slices, more of them; the labour grows as the thickness shrinks.',
                '(c) 10 µm = 10,000 nm is far beyond the range of 100-kV electrons: the beam cannot cross a slice that thick, so nothing would be transmitted — the TEM requires sections well under 100 nm, roughly a hundredfold thinner.',
                'Check the pattern: 150 sections at 100 nm, 200 at 75 nm, 300 at 50 nm — sections per cell always $= 15{,}000 \\div$ (thickness in nm).',
              ],
              figures: [
                {
                  caption: 'The section ladder: a 15 µm cell drawn as a tall column, the microtome slicing it at 75 nm, and the exploded stack of slices beside it. The count reads off the picture: 15,000 nm ÷ 75 nm = 200 sections through one cell (300 at 50 nm, 150 at 100 nm).',
                  svg: cell1CS2({
                    aria: 'A tall column representing one cell 15 micrometres or 15,000 nanometres tall, sliced at 75 nanometre intervals, with an exploded stack of five labelled slices and the computation 15,000 divided by 75 equals 200 sections.',
                  }),
                },
              ],
              answer: '(a) 200 sections; (b) 300 sections; (c) a 10-µm slice is ~100× beyond the electron\u2019s range — no transmission, no image',
            },
            {
              q: 'Complete the contrast register with one sentence each: (a) why an unstained TEM section is nearly invisible; (b) what uranyl acetate and lead citrate do in the section; (c) why osmium tetroxide appears twice in the TEM story (fixation and contrast).',
              solution: [
                'Sol. Contrast = differential electron scattering, and scattering grows with atomic number. Biology is built from light elements — the whole craft is heavy metals placed selectively.',
                '(a) Carbon, hydrogen, oxygen and nitrogen scatter electrons weakly and almost equally, so an unstained section scatters uniformly: the image is a flat fog with no blacks and whites.',
                '(b) Uranyl acetate binds nucleic acids and proteins and lead citrate sharpens the contrast of stained components: both deposit heavy atoms that scatter the beam strongly, painting the greyscale map the image is made of.',
                '(c) Osmium does double duty: at fixation it cross-links and preserves lipids; in the finished section those same heavy osmium atoms scatter the beam hard — which is why membranes read as dark lines in a TEM micrograph.',
              ],
              answer: '(a) light elements scatter uniformly weakly — a fog; (b) heavy-metal binding paints the differential contrast; (c) osmium fixes lipids and then stars as the heavy scatterer that darkens membranes',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Å-scale bookkeeping. The cryo-EM apoferritin map resolves 2.5 Å; the bio-TEM working resolution is 0.2 nm; a carbon–carbon bond is about 1.5 Å. (a) Express the apoferritin resolution in nm. (b) Which is finer, the cryo map or the stained TEM section, and by what factor? (c) How many bond-lengths fit into the cryo map\u2019s resolution length?',
              solution: [
                'Sol. Work in one unit — Å or nm — and convert once.',
                '(a) $2.5\\ \\text{Å} = 2.5 \\div 10 = 0.25$ nm.',
                '(b) The stained TEM at 0.2 nm is finer than the cryo map at 0.25 nm: the factor is $0.25 \\div 0.2 = 1.25$ — the TEM\u2019s edge is 25%, the cryo map\u2019s virtue is that it needs no stain and no section.',
                '(c) The bond spans 1.5 Å and the map resolves 2.5 Å, so the resolution element is $2.5 \\div 1.5 \\approx 1.7$ bond-lengths across — the map sits squarely in the register of chemical bonds: near-atomic.',
                'Hence: 0.25 nm; the stained TEM is 1.25× finer; the cryo resolution spans about 1.7 C–C bond-lengths.',
              ],
              figures: [
                {
                  caption: 'The Å–nm conversion band on a linear scale: the 100-kV electron wave at 0.0037 nm far left, a C–C bond near 0.15 nm (1.5 Å), the bio-TEM marker at 0.2 nm (2 Å) and the apoferritin cryo-EM marker at 0.25 nm (2.5 Å) — atomic neighbourhoods, honestly spaced.',
                  svg: cell1CS4({
                    aria: 'A linear scale from 0 to 0.5 nanometres with tick marks every 0.1 nanometre labelled in Ångströms, carrying markers for the 100-kilovolt electron wave at 0.0037 nanometres, a carbon–carbon bond near 0.15 nanometres, bio TEM at 0.2 nanometres and the apoferritin cryo-EM map at 0.25 nanometres.',
                  }),
                },
              ],
              answer: '(a) 0.25 nm; (b) the TEM is finer, by a factor of 1.25; (c) about 1.7 bond-lengths (2.5 ÷ 1.5)',
            },
            {
              q: 'The SEM coat, priced. A pollen grain carries surface sculpturing: spines about 40 nm tall and granules about 8 nm across. (a) What fraction of a spine\u2019s height does a 10-nm sputter coat occupy? (b) What happens to the 8-nm granules under the same coat? (c) State the general rule this example prices.',
              solution: [
                'Sol. Compare each feature to the coat thickness — the coat is the SEM\u2019s honesty floor.',
                '(a) $10 \\div 40 = 0.25$: the coat is a quarter of the spine\u2019s height. The spine survives, modestly fattened — the topograph remains faithful in shape.',
                '(b) The 8-nm granules are smaller than the 10–20 nm film: they are plated over entirely, and the coated surface reproduces the coat, not the granules — they vanish from the image.',
                '(c) The rule: an SEM topograph is faithful for surface features comparable to or larger than the coat (here, the 40-nm spines), and silently absent for anything finer (the 8-nm granules). The coat both enables the image and caps its resolution at 1–10 nm.',
              ],
              answer: '(a) 10/40 = 0.25 of the spine\u2019s height; (b) the 8-nm granules are buried under the 10–20 nm coat and disappear; (c) SEM honesty ends near the coat\u2019s thickness',
            },
            {
              q: 'Order the resolution register and compute the ratios. Given: LM ≈ 200 nm; bio-TEM ≈ 0.2 nm; bio-SEM ≈ 1–10 nm. (a) Order them finest to coarsest. (b) How many times finer is the TEM than the LM? (c) Over what factor-range does the SEM\u2019s band sit below the LM?',
              solution: [
                'Sol. Order first, then divide in matching units — all three are already in nanometres.',
                '(a) TEM 0.2 nm is finest; the SEM band 1–10 nm sits next; the LM at 200 nm is coarsest.',
                '(b) $200 \\div 0.2 = 1000$: the stained-section TEM resolves a thousand times finer than the light microscope — the honest headline gain over the 200-nm wall.',
                '(c) At its coarse end the SEM is $200 \\div 10 = 20$ times finer than the LM; at its fine end $200 \\div 1 = 200$ times finer — the SEM\u2019s band lies 20–200× below the light wall.',
                'Hence: TEM (0.2 nm) < SEM (1–10 nm) < LM (200 nm); TEM gains 1000× over LM; the SEM band is 20–200× finer than LM.',
              ],
              answer: '(a) TEM 0.2 nm, then SEM 1–10 nm, then LM 200 nm; (b) 1000×; (c) 20× to 200×',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style (NEET register). A question bank shows four statements: (i) TEM gives a surface topograph of coated whole specimens. (ii) SEM resolves interior ultrastructure at 0.2 nm. (iii) TEM reveals the ultrastructure of sectioned, stained material. (iv) Both TEM and SEM require the specimen to be alive and moving. Identify each as true or false, and correct the false ones.',
              solution: [
                'Sol. Test each statement against the two pinned registers: beam geometry (through versus off) and specimen state (sectioned-stained versus coated-whole).',
                '(i) FALSE — the surface topograph of coated whole specimens is the SEM\u2019s product; the TEM\u2019s beam passes through thin sections.',
                '(ii) FALSE — 0.2 nm is the TEM\u2019s working register; the coated biological SEM resolves about 1–10 nm, capped by the coat and the beam spread.',
                '(iii) TRUE — sections of 50–100 nm, heavy-metal stained, read out the ultrastructure in 2-D projection: the textbook sentence.',
                '(iv) FALSE — both microscopes image dead material (fixed-sectioned-stained for TEM; dried-coated for SEM) under vacuum; no electron microscope sees living, moving cells.',
                'Hence: (i) F, (ii) F, (iii) T, (iv) F — and the corrections are the definitions themselves.',
              ],
              answer: '(i) false — that is SEM; (ii) false — 0.2 nm is TEM, SEM is 1–10 nm; (iii) true; (iv) false — both image dead specimens in vacuum',
            },
            {
              q: 'Exam-style (AP Biology register). Freeze-fracture: (a) along which plane does a frozen membrane crack, and why? (b) Which face carries the intramembrane particles, and what are the particles? (c) What does the complementary face show?',
              solution: [
                'Sol. Freeze first, then crack: brittleness from the vitrification, and a plane of weakness built into the membrane itself.',
                '(a) The fracture runs BETWEEN the two leaflets of the bilayer — through the hydrophobic middle where the tails of the two halves merely touch — not across the membrane\u2019s outer surface: the middle of the fat is the membrane\u2019s weakest seam when glassy.',
                '(b) The P-face — the half-membrane left attached to the protoplasm (the cell\u2019s interior) — carries most of the INTRAMEMBRANE PARTICLES: the integral membrane proteins, seen embedded in the leaflet half where they lived.',
                '(c) The complementary E-face — the half attached to the extracellular side — shows matching PITS: the hollows where those particles were torn away with the other half.',
                'Hence: the split is the bilayer\u2019s own waist; P-face particles are integral proteins; E-face pits are their torn-away sockets.',
              ],
              figures: [
                {
                  caption: 'The bilayer split: the fracture plane runs between the leaflets; the lifted P-face shows the intramembrane particles (integral proteins) as studded dots; the exposed E-face shows the complementary pits. Freeze, crack, shadow with platinum — and the membrane\u2019s internal architecture is read face by face.',
                  svg: cell1CS3({
                    aria: 'A freeze-fracture diagram: an upper slab lifted away showing its P-face studded with intramembrane particles, a lower slab showing the E-face with complementary pits, and arrows marking the fracture plane running between the two leaflets of the bilayer.',
                  }),
                },
              ],
              answer: '(a) between the bilayer\u2019s two leaflets, through the hydrophobic middle; (b) the P-face — the particles are integral proteins; (c) the E-face shows complementary pits',
            },
            {
              q: 'Exam-style (MCAT register). A hurried technician skips steps in the TEM prep chain. Predict the failure in each case: (a) skipping osmium tetroxide after glutaraldehyde fixation; (b) skipping the graded ethanol dehydration; (c) skipping uranyl acetate and lead citrate staining.',
              solution: [
                'Sol. Each station does a job; removing it leaves exactly that job undone. Walk the chain and name the missing chemistry.',
                '(a) Glutaraldehyde fixes proteins but leaves lipids unfixed: without osmium the membranes are not stabilized and are largely extracted during dehydration — the micrograph loses its membranes, the cell\u2019s whole architecture of boundaries.',
                '(b) Water and epoxy resin are immiscible: skipping dehydration means the resin cannot infiltrate, the block polymerizes around a wet specimen, and sectioning shreds it — no usable sections at all.',
                '(c) Unstained biological matter scatters electrons nearly uniformly and weakly: without the heavy-metal stains the image is a featureless fog — the optics work, but there is nothing to see.',
                'Hence: (a) membranes lost; (b) no resin infiltration, no sections; (c) contrast gone — a fog, not an image.',
              ],
              answer: '(a) unfixed lipids are extracted — membranes vanish; (b) resin cannot infiltrate water — no block, no sections; (c) no heavy-metal contrast — a uniform fog',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Instrument choice with justification. For each brief, name the single best craft (LM, TEM, SEM or cryo-EM) and justify by resolution, specimen state and what must be seen: (a) map the atomic arrangement of a purified enzyme\u2019s active site in aqueous conditions; (b) survey the surface ornamentation of a pollen grain, whole; (c) examine the arrangement of cristae inside mitochondria of a fixed tissue; (d) count cells and classify tissue regions of a biopsy at low power.',
              solution: [
                'Sol. Two questions per brief: WHAT must be seen (surface, interior, molecule, tissue), and in WHAT state (whole, sectioned, or vitrified in water)?',
                '(a) Cryo-EM single-particle reconstruction: the object is a purified macromolecular machine and the active site needs near-atomic resolution (≈2.5 Å) with the molecule captured unfixed in vitreous water — exactly the cryo register; TEM sections would slice the enzyme, SEM would coat it.',
                '(b) SEM: the ornamentation is the SURFACE of a whole, robust structure; a 10–20 nm coat faithfully reproduces spines and ridges at 1–10 nm resolution, and the depth of field frames the entire grain — a TEM section would destroy the very surface being asked about.',
                '(c) TEM: cristae are INTERIOR ultrastructure of fixed tissue, far below the light wall; a 50–100-nm stained section shows the membrane architecture in projection at ~0.2 nm — the classical register, and the question already grants fixed tissue.',
                '(d) Light microscopy: counting and classifying regions is a low-power survey of thick, wet, possibly living material — 200 nm resolution is ample, and the electron instruments\u2019 vacuum, sections and coats would all be pure cost.',
                'Hence: (a) cryo-EM; (b) SEM; (c) TEM; (d) LM — each choice is the resolution and specimen-state register matched to the question.',
              ],
              answer: '(a) cryo-EM; (b) SEM; (c) TEM; (d) light microscopy',
            },
            {
              q: 'The honest ceiling, quantified. The 100-kV electron wave is 0.0037 nm, yet bio-TEM works at about 0.2 nm. (a) By what factor is the wave finer than the delivered resolution? (b) Name the four budget-spenders the lesson pins. (c) A report claims "TEM resolves 0.0037 nm on stained sections". Write the honest correction.',
              solution: [
                'Sol. Compare the ceiling (the wave) with the craft (the delivered resolution) and name what spends the difference.',
                '(a) $0.2 \\div 0.0037 \\approx 54$: the delivered resolution is about 54 times coarser than the wavelength alone would allow — the wave sets a ceiling far above where practice stands.',
                '(b) The spenders: the aberrations of the electromagnetic lenses; the grain size of the heavy-metal stains (contrast is deposited as stain clusters, not single atoms); the beam damage the imaging dose itself inflicts; and the prep chain\u2019s distortions (shrinkage, extraction, embedding stresses).',
                '(c) The honest correction: "The 100-kV electron WAVELENGTH is 0.0037 nm, but a stained-section bio-TEM resolves about 0.2 nm — roughly 54× coarser — because lenses, stain grain, beam damage and prep artifacts spend most of the theoretical gain."',
                'The discipline this exercise trains: never quote the ceiling as the delivered number; quote both, and name the spenders.',
              ],
              answer: '(a) ≈54× (0.2 ÷ 0.0037); (b) lens aberrations, stain grain, beam damage, prep artifacts; (c) wavelength 0.0037 nm ≠ resolution 0.2 nm — quote both',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Research arithmetic on the cryo-EM engine. A single-particle reconstruction averages 10,000 particle images, and uncorrelated noise falls as the square root of the number of averaged images. (a) By what factor is the noise reduced? (b) The final map resolves 2.5 Å; express this in pm and compare with the 300-kV electron wavelength, 1.96 pm: how many times coarser is the map than the wave ceiling? (c) Explain in one sentence why the gap exists even with a perfect detector.',
              solution: [
                'Sol. Signal-averaging arithmetic first, then the ceiling-to-craft ratio this lesson has priced twice already.',
                '(a) Noise falls as $\\sqrt{N}$: with $N = 10{,}000$ particles, $\\sqrt{10{,}000} = 100$ — averaging wipes out 99% of the random noise (the noise amplitude, relative to signal, shrinks a hundredfold).',
                '(b) $2.5\\ \\text{Å} = 0.25$ nm $= 250$ pm. The 300-kV wave is 1.96 pm, so the map is coarser by a factor of $250 \\div 1.96 \\approx 128$ — the same ceiling-versus-craft register as the stained TEM, at a different rung.',
                '(c) Even with a perfect detector, the beam dose is capped by RADIATION DAMAGE — each electron that images the molecule also damages it — so the exposure per particle stays tiny and the resolution must be bought with statistics (many particles), not with brightness (a big dose).',
                'Hence: noise ÷ 100; the map is ~128× coarser than the 300-kV wave; the gap is the damage-limited dose, paid down particle by particle.',
              ],
              answer: '(a) √10,000 = 100× noise reduction; (b) 250 pm ÷ 1.96 pm ≈ 128× coarser than the wave; (c) radiation damage caps the per-particle dose',
            },
            {
              q: 'Log-scale reading of the whole register. Using log base 10 of the resolution in nm: (a) compute log10 for LM (200 nm), SEM coarse end (10 nm), cryo-EM map (0.25 nm) and bio-TEM (0.2 nm); (b) how many decades separate the LM wall from the TEM marker? (c) Which two instruments sit closest on the log ruler, and within what factor?',
              solution: [
                'Sol. Logs turn ratios into distances: each decade is a tenfold. Compute, subtract, compare.',
                '(a) $\\log_{10}(200) \\approx 2.30$; $\\log_{10}(10) = 1.00$; $\\log_{10}(0.25) \\approx -0.60$; $\\log_{10}(0.2) \\approx -0.70$.',
                '(b) LM to TEM: $2.30 - (-0.70) = 3.00$ — exactly three decades, the arithmetic signature of the thousand-fold gain ($200 \\div 0.2 = 1000 = 10^{3}$).',
                '(c) Cryo-EM (−0.60) and bio-TEM (−0.70): a gap of $0.10$ decades, which is a factor of $10^{0.10} \\approx 1.25$ — matching the direct ratio $0.25 \\div 0.2 = 1.25$ computed in the exercise set above.',
                'Hence: 2.30, 1.00, −0.60, −0.70; three decades from wall to TEM; cryo-EM and TEM sit closest, within a factor of 1.25.',
              ],
              answer: '(a) ≈2.30, 1.00, ≈−0.60, ≈−0.70; (b) exactly 3.0 decades (1000×); (c) cryo-EM and bio-TEM, within a factor of 1.25',
            },
          ],
        },
      ],
    },
  ],
}
