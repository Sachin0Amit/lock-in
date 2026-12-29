import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 7.2 · The Heart’s Septation Registers — seat B (orchestrator
   direct-write, RUN 58: the wave and the first solo relaunch died EMPTY —
   the run-56/57 ladder). Vivid palette + svg helpers, prefixed a72/f72.
   The beat comes first: tube -> loop -> septa -> the shunt flip at birth.
   ================================================================ */

const a72 = {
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

const a72FONT = 'system-ui, sans-serif'

function f72Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a72FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a72.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f72Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a72.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f72Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f72Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f72Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function f72Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f72Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f72Rrect(x, y - 15, wBox, 22, 11, a72.tintB, color, 1.4) +
    f72Txt(x + wBox / 2, y, s, { size: 11.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f72Fig1(): string {
  const parts: string[] = []
  parts.push(f72Txt(200, 24, 'The heart tube and its loop', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  const names = ['truncus', 'bulbus', 'ventricle', 'atrium', 'sinus']
  const xs = [24, 102, 180, 258, 336]
  for (let i = 0; i < 5; i++) {
    parts.push(f72Rrect(xs[i], 46, 64, 40, 8, i % 2 === 0 ? a72.tintA : a72.tintB, a72.structure, 1.6))
    parts.push(f72Txt(xs[i] + 32, 70, names[i], { size: 10.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  }
  parts.push(f72Txt(200, 104, 'five segments, days 21 to 22 — the tubes fuse', { size: 11.5, fill: a72.mid, anchor: 'middle' }))
  parts.push(f72Line(60, 150, 60, 330, a72.structure, 2))
  parts.push(f72Line(60, 330, 190, 330, a72.structure, 2))
  parts.push(f72Line(190, 330, 190, 170, a72.accent, 2))
  parts.push(f72Arrow(190, 170, 190, 156, a72.accent, 2))
  parts.push(f72Label(66, 158, 'bulbus grows', a72.conn))
  parts.push(f72Label(100, 322, 'the U-bend, days 23 to 28', a72.accent))
  parts.push(f72Txt(122, 205, 'ventricle', { size: 11.5, fill: a72.warn, anchor: 'start', bold: true }))
  parts.push(f72Txt(30, 205, 'atrium', { size: 11.5, fill: a72.tealInk, anchor: 'start' }))
  parts.push(f72Txt(196, 300, 'the ventricle swings left and down', { size: 11.5, fill: a72.mid, anchor: 'start' }))
  parts.push(f72Txt(200, 376, 'cords day 18-19 — tube day 22 — first beats day 22-23', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(400, 396, 'The heart tube segments and the U loop with day windows', parts.join(''))
}

function f72Fig2(): string {
  const parts: string[] = []
  parts.push(f72Txt(210, 24, 'The foramen ovale: a two-door window', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(40, 50, 340, 250, 12, a72.tintA, a72.structure, 2))
  parts.push(f72Txt(210, 76, 'right atrium side', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  parts.push(f72Rrect(70, 100, 130, 170, 8, a72.white, a72.teal, 2))
  parts.push(f72Txt(135, 196, 'septum', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(135, 212, 'primum', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(135, 228, 'the soft door', { size: 10.5, fill: a72.mid, anchor: 'middle' }))
  parts.push(f72Rrect(200, 92, 150, 40, 8, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(275, 117, 'septum secundum', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Txt(275, 160, 'the stiff rim', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Txt(275, 176, 'leaves a gap', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Arrow(320, 200, 220, 200, a72.conn, 2.4))
  parts.push(f72Txt(268, 192, 'fetal flow', { size: 11, fill: a72.conn, anchor: 'middle', bold: true }))
  parts.push(f72Txt(268, 216, 'right to left', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Arrow(200, 240, 250, 240, a72.warn, 1.6))
  parts.push(f72Txt(292, 244, 'at birth: the flip', { size: 10.5, fill: a72.warn, anchor: 'start' }))
  parts.push(f72Line(200, 250, 200, 300, a72.accent, 1.4, '4 3'))
  parts.push(f72Txt(206, 282, 'the door shuts against the rim', { size: 10.5, fill: a72.tealInk, anchor: 'start' }))
  parts.push(f72Txt(210, 326, 'the overlap is the craft — the rim hangs over the door', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  parts.push(f72Txt(210, 356, 'function: closed at the first breath — anatomy: fused within about a year', { size: 11.5, fill: a72.mid, anchor: 'middle' }))
  return f72Svg(420, 384, 'The two septa and the foramen ovale overlap with the birth flip', parts.join(''))
}

function f72Fig3(): string {
  const parts: string[] = []
  parts.push(f72Txt(230, 24, 'Where each septation defect sits', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(60, 44, 150, 140, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(250, 44, 150, 140, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(135, 66, 'right atrium', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(325, 66, 'left atrium', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(210, 44, 210, 184, a72.teal, 2.6))
  parts.push(f72Dot(210, 96, 7, a72.conn, a72.ink))
  parts.push(f72Line(210, 103, 110, 183, a72.conn, 1.3, '3 3'))
  parts.push(f72Label(20, 201, 'primum or secundum ASD', a72.conn))
  parts.push(f72Rrect(60, 210, 150, 150, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(250, 210, 150, 150, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(135, 232, 'right ventricle', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(325, 232, 'left ventricle', { size: 11.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(210, 210, 210, 360, a72.teal, 2.6))
  parts.push(f72Dot(210, 236, 7, a72.warn, a72.ink))
  parts.push(f72Line(210, 243, 300, 205, a72.warn, 1.3, '3 3'))
  parts.push(f72Label(228, 201, 'membranous VSD', a72.warn))
  parts.push(f72Dot(210, 330, 6, a72.conn, a72.ink))
  parts.push(f72Line(210, 336, 130, 362, a72.conn, 1.3, '3 3'))
  parts.push(f72Label(60, 381, 'muscular VSD', a72.conn))
  parts.push(f72Rrect(430, 60, 210, 130, 10, a72.white, a72.warn, 2))
  parts.push(f72Txt(535, 84, 'tetralogy of Fallot — four', { size: 11.5, fill: a72.warn, anchor: 'middle', bold: true }))
  const tof = ['pulmonary stenosis', 'overriding aorta', 'ventricular septal defect', 'right ventricle muscle grows']
  for (let i = 0; i < 4; i++) {
    parts.push(f72Txt(446, 110 + i * 20, tof[i], { size: 11, fill: a72.ink, anchor: 'start' }))
  }
  parts.push(f72Rrect(430, 214, 210, 96, 10, a72.white, a72.teal, 2))
  parts.push(f72Txt(535, 240, 'AVSD — the cushions fail', { size: 11.5, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(535, 262, 'a hole at the crossing', { size: 11, fill: a72.ink, anchor: 'middle' }))
  parts.push(f72Txt(535, 282, 'Down syndrome link', { size: 11, fill: a72.ink, anchor: 'middle' }))
  parts.push(f72Txt(400, 408, 'CHD touches about one in a hundred newborns — VSD is the most common single defect', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(660, 426, 'The septation defect map on a four chambered heart', parts.join(''))
}

function f72Fig4(): string {
  const parts: string[] = []
  parts.push(f72Txt(210, 24, 'The ductus arteriosus and the shunt flip', { size: 15, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(30, 50, 150, 110, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Txt(105, 74, 'in the fetus', { size: 12, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Line(50, 110, 100, 110, a72.conn, 3))
  parts.push(f72Arrow(100, 110, 150, 110, a72.conn, 3))
  parts.push(f72Txt(105, 100, 'blood skips', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Txt(105, 140, 'the lungs', { size: 10.5, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Rrect(240, 50, 150, 110, 10, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(315, 74, 'after birth', { size: 12, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Line(260, 110, 310, 110, a72.warn, 3, '5 4'))
  parts.push(f72Txt(285, 96, 'the tube closes', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Txt(285, 140, 'the cord forms', { size: 10.5, fill: a72.warn, anchor: 'middle' }))
  parts.push(f72Line(105, 180, 345, 180, a72.structure, 1.6))
  parts.push(f72Dot(105, 180, 5, a72.teal))
  parts.push(f72Dot(345, 180, 5, a72.warn))
  parts.push(f72Txt(105, 200, 'birth', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Txt(345, 200, 'week 3', { size: 11, fill: a72.warn, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(128, 170, 62, 20, 6, a72.conn, a72.ink, 1.4))
  parts.push(f72Txt(159, 184, '10 to 15 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Line(255, 170, 75, 170, a72.accent, 1.4))
  parts.push(f72Txt(300, 172, 'weeks 1 to 3', { size: 10.5, fill: a72.accent, anchor: 'middle' }))
  parts.push(f72Txt(210, 236, 'function shuts fast — anatomy seals slow', { size: 12, fill: a72.ink, anchor: 'middle', bold: true }))
  parts.push(f72Txt(210, 262, 'three fetal shunts: ductus venosus, foramen ovale, ductus arteriosus', { size: 11.5, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(420, 286, 'The ductus arteriosus closing timeline', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f72Sol1(): string {
  const parts: string[] = []
  parts.push(f72Rrect(20, 20, 320, 120, 10, a72.tintA, a72.structure, 2))
  parts.push(f72Rrect(50, 50, 110, 60, 6, a72.white, a72.teal, 2))
  parts.push(f72Txt(105, 86, 'primum', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(180, 42, 130, 30, 6, a72.tintB, a72.accent, 2))
  parts.push(f72Txt(245, 62, 'secundum rim', { size: 10.5, fill: a72.accent, anchor: 'middle', bold: true }))
  parts.push(f72Arrow(320, 96, 240, 96, a72.conn, 2))
  parts.push(f72Txt(282, 88, 'the flap', { size: 10, fill: a72.conn, anchor: 'middle' }))
  parts.push(f72Txt(180, 158, 'the door sits UNDER the rim — pressure flips it shut at birth', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(360, 172, 'The two door window mini diagram', parts.join(''))
}

function f72Sol2(): string {
  const parts: string[] = []
  parts.push(f72Line(30, 110, 370, 110, a72.structure, 1.6))
  parts.push(f72Dot(30, 110, 5, a72.teal))
  parts.push(f72Txt(30, 130, 'birth', { size: 11, fill: a72.tealInk, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(50, 96, 62, 28, 6, a72.conn, a72.ink, 1.4))
  parts.push(f72Txt(81, 114, '10 to 15 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Rrect(140, 96, 150, 28, 6, a72.tintB, a72.accent, 1.6))
  parts.push(f72Txt(215, 114, 'weeks 1 to 3: 168 to 504 h', { size: 9.5, fill: a72.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f72Txt(340, 130, 'sealed', { size: 11, fill: a72.warn, anchor: 'middle', bold: true }))
  parts.push(f72Dot(340, 110, 5, a72.warn))
  parts.push(f72Txt(200, 160, 'one day to stop flowing — three weeks to become a ligament', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(400, 174, 'The ductus closing hours bar', parts.join(''))
}

function f72Sol3(): string {
  const parts: string[] = []
  const feats = ['pulmonary stenosis', 'overriding aorta', 'VSD', 'RV muscle grows']
  for (let i = 0; i < 4; i++) {
    parts.push(f72Rrect(20, 20 + i * 34, 250, 26, 6, i % 2 === 0 ? a72.tintA : a72.tintB, a72.warn, 1.6))
    parts.push(f72Txt(34, 38 + i * 34, feats[i], { size: 11, fill: a72.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f72Dot(292, 33 + i * 34, 8, a72.white, a72.warn))
    parts.push(f72Txt(292, 37 + i * 34, String(i + 1), { size: 10, fill: a72.warn, anchor: 'middle', bold: true }))
  }
  parts.push(f72Txt(160, 172, 'the tetralogy: four defects, one shifted septum', { size: 11, fill: a72.tealInk, anchor: 'middle' }))
  return f72Svg(320, 186, 'The four features of tetralogy of Fallot', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat702: Lesson = {
  id: 'anat-the-hearts-septation-registers',
  number: '7.2',
  title: 'The Heart’s Septation Registers',
  concepts: [
    'heart tube',
    'looping',
    'endocardial cushions',
    'septum primum',
    'foramen ovale',
    'aorticopulmonary septum',
    'tetralogy of Fallot',
    'ductus arteriosus',
  ],
  objectives: [
    'Recount the heart-tube census: five segments, the fusion day, the first-beat window and the looping days.',
    'Explain the two-door craft of the atrial septum and the foramen ovale’s birth flip.',
    'Place each septation defect on the finished four-chambered heart and price the CHD census.',
    'Walk the spiral outflow septum and name the four features of tetralogy of Fallot.',
    'Convert the ductus arteriosus closure into hours and weeks and name the three fetal shunts.',
  ],
  prerequisites: ['anat-the-neural-tube-and-the-folate-honesty'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'statpearls-cardiac-septation', 'cdc-chd-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.1 built a flat plate and rolled it into a tube — the brain’s ancestor. This lesson follows the other tube, the one that starts pushing blood before the brain exists. A home picture first: imagine a long balloon of dough that begins to squeeze by itself on day 22 or 23, folds into a little U, and then builds four walls inside itself while it keeps beating. Nobody pauses the beating to renovate. That is the craft this lesson prices: five rooms rearranged into four chambers, with every seam named and every failure of every seam carrying a clinic consequence. The register is the exam’s favourite embryology because the answers map one-to-one onto real hearts on real wards.' },
    { kind: 'heading', text: 'The Tube That Beat First' },
    { kind: 'para', text: 'Start the clock at day 18 or 19. In the embryo’s middle, a horseshoe of cells decides to become blood vessels — the **cardiogenic cords** (cardio = heart; genic = born from). Think of two garden hoses laid side by side in the mud. By day 22 the two hoses zip together into one tube, and by day 22 or 23 the tube squeezes for the first time. The heart is the first working organ in the whole build. It has to be: from now on, every other construction site depends on delivered blood.' },
    { kind: 'callout', tone: 'definition', title: 'The heart tube', text: 'The heart tube is the single fused vessel that forms by day 22 and begins to contract by day 22 to 23. In five-year-old words: it is the first little pump — a soft straw that squeezes on its own before anything else in the body works.' },
    { kind: 'para', text: 'The tube is not one plain straw. Read it from head-end to tail-end and you meet five named segments. The **truncus arteriosus** exits at the top. The **bulbus cordis** follows. Then the **primitive ventricle**, then the **primitive atrium**, then the **sinus venosus** collecting at the back. Five rooms, pinned in the register: truncus, bulbus, ventricle, atrium, sinus. The engine re-counts them: five. Hold the order in your hand — it is the map for every later seam.' },
    { kind: 'para', text: 'Now the balloon folds. The bulbus and ventricle grow fastest, swing toward the right and then tuck under, forming a U between days 23 and 28. The ventricle ends up at the bottom-left; the atrium ends up on top, behind. This is **looping** — the heart’s origami fold. Why does it matter? Because the five rooms are now stacked in adult positions, and the internal walls that follow must be built to the NEW address list, not the old one. A wall built to the old addresses ends up in the wrong place — that is the deepest cause of the outflow defects later in this lesson.' },
    { kind: 'para', text: 'A word on how to carry these windows. Do not memorise them as loose trivia; chain them. The cords appear at day 18 to 19, so fusion CANNOT be earlier. Fusion completes by day 22, so the first beat CANNOT precede it. The loop spans days 23 to 28, so the internal walls that need adult addresses CANNOT start before the fold is under way. Each window leans on the last, and that chain is what the engine re-derives and what you should rehearse — a build schedule you can walk, not a list you can drop.' },
    { kind: 'figure', caption: 'Figure 7.2-1 — The heart tube’s five segments in their day 21-to-22 row, then the U-loop of days 23 to 28. The first-beat window (day 22 to 23) and the fusion day (day 22) are pinned; the ventricle’s swing is the fold every later wall must respect.', svg: f72Fig1() },
    { kind: 'callout', tone: 'insight', title: 'The beat precedes the blueprint', text: 'The heart beats from about day 22 to 23 — before the blood cells exist in number, before the brain, before the bones. Every seam you are about to study is welded on a running pump. That single fact explains why septation tolerates no pause and why defects are common: the crew renovates at speed.' },
    { kind: 'heading', text: 'The Atrial Septum: A Door Built in Two Pieces' },
    { kind: 'para', text: 'Between the two atria a wall must grow. The body builds it as a two-piece door with a deliberate overlap, and the overlap is the whole trick. Piece one: the **septum primum** (primum = first) — a thin sheet that grows down from the roof toward the cushions at the end of week 4. Piece two: the **septum secundum** (secundum = second) — a thick, stiff rim that grows down a little later, beside the first. Neither piece finishes the job alone, and that is on purpose. Two weak pieces make one clever wall.' },
    { kind: 'para', text: 'Follow piece one. As the primum grows down, the gap under its leading edge — the **ostium primum** (the first opening) — shrinks. But before it fully closes, small holes open IN the primum’s upper sheet and merge into a second opening, the **ostium secundum**. The sheet never becomes a solid plug. It stays a soft flap with a hole. Why? Because in the fetus the two atria must keep talking to each other: blood arriving from the placenta has to cross to the left side, since the fetal lungs do not work yet.' },
    { kind: 'para', text: 'Now piece two. The secundum grows down as a stiff rim — but it STOPS short, leaving a gap near the bottom. Picture a curtain rod that ends before the window does. The soft flap of the primum hangs under the stiff rim of the secundum. The **foramen ovale** (the oval window) is exactly this: the secundum’s rim over the primum’s flap. In the fetus, right-atrium pressure is higher, so blood pushes the flap open and crosses leftward. At birth the pressure flips — the left side now wins — and the flap is pushed UP against the rim, closing the door. Functionally it shuts at the first breath; anatomically, the two pieces usually fuse within about the first year.' },
    { kind: 'figure', caption: 'Figure 7.2-2 — The two-door window: the soft primum flap under the stiff secundum rim, the fetal right-to-left flow, and the birth flip that presses the flap shut. Functional closure at the first breath; anatomical fusion within about a year.', svg: f72Fig2() },
    { kind: 'callout', tone: 'definition', title: 'Foramen ovale', text: 'The foramen ovale is the fetal opening between the atria, formed by the offset overlap of the stiff septum secundum above and the soft septum primum below. In five-year-old words: it is a flap door — the wind of the womb holds it open, and the first breath slams it gently shut.' },
    { kind: 'heading', text: 'The Cushions and the Ventricular Wall' },
    { kind: 'para', text: 'Midway down the heart, where atrium meets ventricle, two swelling banks grow toward each other — the **endocardial cushions** (endo = inner; a cushion is a soft pad). They meet and fuse around week 5. Their fusion does three jobs at once: it splits the single atrioventricular canal into right and left canals, it forms the upper board of the ventricular wall, and it seals the lowest edge of the atrial primum. When the cushions fail, the defect sits exactly at the crossing point — the **atrioventricular septal defect** (AVSD), the signature hole of Down syndrome. One seam, three consequences.' },
    { kind: 'para', text: 'Below the cushions, the big ventricle must split in two. A muscular ridge grows up from the floor at week 4 — the **muscular ventricular septum**. It rises like a mountain range but cannot reach the roof by itself; a gap remains at the top. The gap is closed by teamwork: the fused cushions come down and the bulbar ridges of the outflow tract come around, and by the END OF WEEK 7 the **membranous septum** — the thin, sheet-like top panel — is complete. Week 4 starts the muscular wall; week 7 finishes the membranous top. Both numbers are pinned.' },
    { kind: 'para', text: 'Here is the census the clinic prices. Congenital heart defects touch about one in a hundred newborns — roughly ten in a thousand, about one percent. Within that pool, the **ventricular septal defect (VSD)** is the most common single defect, around a quarter to nearly a third of all cases. And within VSDs, the membranous type — the late-finishing panel — is the most common subtype. Learn the ladder: one percent of births, VSD the leader, membranous VSD the leader’s leader. Each rung is pinned arithmetic the engine re-derives.' },
    { kind: 'figure', caption: 'Figure 7.2-3 — The defect map: primum and secundum atrial defects on the atrial wall, the membranous and muscular VSD sites on the ventricular wall, the cushion-failure AVSD, and the tetralogy panel. The CHD census — about one in a hundred births, VSD the most common — is pinned beneath.', svg: f72Fig3() },
    { kind: 'callout', tone: 'warn', title: 'The top panel finishes last', text: 'The membranous septum is the last seam to close in the whole heart — end of week 7. Last-seamed places fail most often. When you later meet a ventricular septal defect in a child, remember the builder’s order: the mountain rose in week 4, the ceiling only arrived in week 7, and the joint between them is the classic hole.' },
    { kind: 'heading', text: 'The Outflow Tract Spirals' },
    { kind: 'para', text: 'At the top of the heart, one great vessel must become two — the aorta and the pulmonary artery. The trick is a **spiral septum**: two ridges in the truncus grow toward each other while TWISTING around each other, like a barber’s pole, during weeks 5 to 7. The cells that steer the twist migrate in from the **neural crest** — the same fold-crest cells 7.1 named. The spiral is not decoration: it lands the aorta on the LEFT ventricle and the pulmonary artery on the RIGHT ventricle, crossed like a proper plumber’s crossover.' },
    { kind: 'para', text: 'Now the two classic failures. If the septum grows straight instead of spiralling, the vessels connect to the wrong ventricles: the aorta leaves the right ventricle and the pulmonary artery leaves the left — **transposition of the great arteries (TGA)**. Two separate circuits that never meet; the baby survives only on the shunts this lesson already knows. If the septum divides UNEQUALLY — shifted forward and to the right — the pulmonary exit is squeezed and four findings gather at once: **pulmonary stenosis** (the squeezed exit), an **overriding aorta** (the aorta straddles the wall), a **ventricular septal defect** (the wall under it fails to close) and **right ventricular hypertrophy** (the right pump’s muscle grows from pushing hard). Four features, one shifted septum: the **tetralogy of Fallot** — the most common cyanotic congenital heart disease. The engine counts the four; you should too.' },
    { kind: 'example', title: 'Counting the tetralogy from one shift', steps: [
        'Setup: the aorticopulmonary septum divides the outflow tract unequally, shifted toward the front and the right.',
        'Now, the pulmonary exit under the shift is narrowed — that is the pulmonary stenosis, feature one.',
        'So, the aorta, not fully separated, straddles the ventricular wall — the overriding aorta, feature two.',
        'So, the wall beneath the straddling aorta cannot close — the ventricular septal defect, feature three.',
        'Hence, the right ventricle pumps against the narrow exit and its muscle thickens — right ventricular hypertrophy, feature four. One shift, four features: the tetralogy.',
      ] },
    { kind: 'heading', text: 'The Ductus Arteriosus and the Shunt Flip' },
    { kind: 'para', text: 'One vessel of the arch system deserves its own register: the **ductus arteriosus**, built from the distal part of the LEFT sixth arch. In the fetus it is a bypass road — it connects the pulmonary artery to the aorta so blood skips the unopened lungs. At birth three shunts are running: the **ductus venosus** (bypassing the liver), the **foramen ovale** (atria to atria) and the **ductus arteriosus** (pulmonary artery to aorta). The engine pins the count at three; the exams ask for the trio by name.' },
    { kind: 'para', text: 'When the first breath floods the lungs, lung pressure collapses, blood rushes INTO the lungs, and the bypass road loses its traffic. The ductus closes FUNCTIONALLY fast — within about 10 to 15 hours, well inside the first day. (Check the arithmetic: 15 hours is under half of 24.) Anatomical sealing is slower: fibrous knitting turns the closed tube into a cord over about one to three weeks — 168 to 504 hours — and the finished cord is the **ligamentum arteriosum**. Fast function, slow anatomy: the two clocks are pinned separately, and the exams price them separately.' },
    { kind: 'figure', caption: 'Figure 7.2-4 — The shunt flip: the fetal bypass skips the lungs; after birth the tube closes — function in 10 to 15 hours, anatomy over weeks 1 to 3 as the ligamentum arteriosum. The three fetal shunts are named beneath.', svg: f72Fig4() },
    { kind: 'callout', tone: 'warn', title: 'A patent bypass is a real finding', text: 'If the ductus stays open — a patent ductus arteriosus — blood keeps shunting after birth. The register you already have explains the levers: prostaglandins keep the bypass open, so a prostaglandin blocker (an anti-inflammatory such as indomethacin or ibuprofen) can close it in some babies. Know the two clocks from Figure 7.2-4 before you meet the drug decisions on the ward.' },
    { kind: 'heading', text: 'The Valves Are Cushion Work Too' },
    { kind: 'para', text: 'One more product of the same soft pads deserves its own paragraph, because the exams slide it in sideways. The **atrioventricular valves** — the tricuspid on the right and the mitral on the left — are carved out of cushion tissue and the ventricular walls beneath it. Picture a soft pad being trimmed from its edges while its centre stays tethered by thin strands, the future chordae, that anchor it to the pump pillars below. The valve is literally the leftover of the pad after the carving — which is why cushion failure can produce both a hole (the AVSD you met) and a leaky or stuck valve in the same child. One material, two failure families.' },
    { kind: 'para', text: 'The semilunar valves — the three-cusp doors of the aorta and the pulmonary artery — belong to the outflow story instead. They arise from the same bulbar ridges that finish the membranous panel and the spiral, hollowed at their junctions into three little pockets each. This is why outflow defects so often travel with valve problems: the ridge that builds the wall also builds the door. When a stem pairs a murmur with a septal finding, the shared cushion-and-ridge origin is usually the reason — one construction crew, two products, one disturbance touching both.' },
    { kind: 'para', text: 'Put the whole lesson’s crew on one clipboard. The cushions work the middle: canals, AV septum, AV valves, the membranous top. The bulbar ridges work the top: spiral, outflow valves, the membranous panel’s share. The muscular floor works itself, rising at week 4. And the neural crest supervises the spiral at weeks 5 to 7. Every septation defect you will ever be asked about is a disturbance of one of those four crews — and every window you quote must come from this register, not from memory. That is what it means to price embryology for the clinic.' },
    { kind: 'table', caption: 'Table 7.2-B — The three fetal shunts and their after-birth receipts: what each bypasses, what it becomes, and its pinned clock.', head: ['Fetal shunt', 'What it bypasses', 'The after-birth receipt'], rows: [
        ['ductus venosus', 'the liver’s sinus network', 'the ligamentum venosum — a cord on the liver’s under-surface'],
        ['foramen ovale', 'the lungs (atria to atria)', 'the flap pressed onto the rim at the first breath; fusion within about a year'],
        ['ductus arteriosus', 'the lungs (vessel to vessel)', 'function closes in 10 to 15 hours; the cord is the ligamentum arteriosum by weeks 1 to 3'],
      ] },
    { kind: 'callout', tone: 'historical', title: 'The bypass Galen saw but could not explain', text: 'Galen dissected the fetal bypass vessels in the second century and could not say why they existed. Harvey’s circulation (1628) framed the question, and only the embryology answers it: the bypass runs because the lungs are not yet working, and it seals when they begin.' },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the first-beat ladder (days 18-19 to 23-28)', steps: [
        'Setup: the pin register gives four windows — cords at days 18 to 19, fusion at day 22, first beats at day 22 to 23, looping across days 23 to 28.',
        'Now, check the order: 18.5 to 22 to 22.5 to a loop ending at 28 — each window opens after the last one closes. The ladder climbs without overlap.',
        'So, read the ladder aloud as a build: vessels named, tubes joined, pump started, rooms rotated.',
        'Hence, any question asking what the heart does by day 23 has a pinned answer: it is already beating, inside a loop that finishes by day 28.',
      ] },
    { kind: 'example', title: 'Convert the ductus clocks into hours', steps: [
        'Setup: functional closure is pinned at 10 to 15 hours; anatomical closure at 1 to 3 weeks.',
        'Now, convert the weeks: one week is 168 hours (24 times 7) and three weeks are 504 hours.',
        'So, the function clock reads 10 to 15 hours and the anatomy clock reads 168 to 504 hours — the anatomy clock is more than ten times longer.',
        'Hence, the honest sentence for the ward: the bypass stops within the first day, but the scar that proves it takes weeks — and the proof is called the ligamentum arteriosum.',
      ], figures: [{ svg: f72Sol2(), caption: 'The two clocks on one axis: the fast functional bar and the slow anatomical bar.' }] },
    { kind: 'example', title: 'Price the CHD census ladder', steps: [
        'Setup: the register pins congenital heart disease at about one percent of live births.',
        'Now, convert: one percent is ten per thousand births — a hospital with 4,000 births a year expects about 40 affected newborns.',
        'So, inside that pool the most common single defect is the ventricular septal defect, roughly a quarter to a third of all congenital heart disease — and its most common subtype is the membranous VSD, the panel finished last in week 7.',
        'Hence, the ladder — one percent, then VSD, then membranous — re-derives the three pinned numbers from one another; each rung is checkable arithmetic, not memory.',
      ] },
    { kind: 'example', title: 'Build the two-door window on paper', steps: [
        'Setup: draw two atria and grow the primum sheet downward from the roof, leaving an opening below.',
        'Now, open small holes in the primum’s upper sheet and merge them — the ostium secundum. The flap stays perforated on purpose.',
        'So, grow the secundum as a thick rim that stops short, leaving a gap near the floor. The rim hangs OVER the flap.',
        'Hence, you have drawn the foramen ovale: fetal flow pushes the flap open; the birth flip presses it against the rim. A door and a doorstop — both pieces named, both jobs pinned.',
      ], figures: [{ svg: f72Sol1(), caption: 'The finished window: the soft door under the stiff rim, with the flap direction marked.' }] },
    { kind: 'heading', text: 'The Register Table' },
    { kind: 'table', caption: 'Table 7.2-A — The septation register at a glance: every event with its pinned window and its failure receipt.', head: ['Event', 'Window', 'The receipt when it fails'], rows: [
        ['Cardiogenic cords named', 'days 18-19', '— (the ground, not a seam)'],
        ['Tubes fuse; first beats', 'day 22; day 22-23', 'early failure is incompatible with the build'],
        ['Looping', 'days 23-28', 'rooms at wrong addresses; outflow misalignment'],
        ['Cushions fuse (AV septum)', 'week 5', 'AVSD — the Down syndrome signature'],
        ['Muscular ventricular septum rises', 'week 4', 'large muscular VSD (less common)'],
        ['Membranous panel completed', 'end of week 7', 'membranous VSD — the most common defect'],
        ['Spiral outflow septum', 'weeks 5-7', 'TGA (no twist) or tetralogy (unequal split)'],
        ['Ductus closes — function', '10-15 hours after birth', 'patent ductus — the bypass keeps running'],
        ['Ductus seals — anatomy', 'weeks 1-3', 'the ligamentum arteriosum is the proof'],
      ] },
    { kind: 'terms', items: [
        { term: 'bulbus cordis', def: 'The outflow segment of the heart tube; its walls help finish the membranous septum and remodel into the right ventricle’s outflow.' },
        { term: 'ostium secundum', def: 'The opening that forms IN the septum primum by coalescing perforations — the designed hole that keeps the fetal atria talking.' },
        { term: 'endocardial cushion', def: 'A soft pad of mesenchyme in the atrioventricular canal; the fused pair forms the AV septum, the valve skeletons and the membranous septum’s top.' },
        { term: 'aorticopulmonary septum', def: 'The spiral wall dividing the truncus into aorta and pulmonary artery, steered by neural crest cells across weeks 5 to 7.' },
        { term: 'ligamentum arteriosum', def: 'The fibrous cord that the closed ductus arteriosus becomes within weeks 1 to 3; the anatomical receipt of the shunt flip.' },
        { term: 'transposition of the great arteries', def: 'The non-spiral failure: aorta from the right ventricle, pulmonary artery from the left — two circuits that only the fetal shunts connect.' },
      ] },
    { kind: 'derivation', title: 'Why the flap door needs a rim', statement: 'Show that the foramen ovale requires BOTH the perforated flap and the overhanging rim — and what each piece contributes at birth.', steps: [
        { label: 'The fetal need', explanation: 'The lungs are closed for business, so most returning blood must cross from the right atrium to the left. A solid wall would strand the circulation.' },
        { label: 'The primum’s job', explanation: 'A soft, perforated flap lets flow pass when pushed from the right — the ostium secundum keeps even the flap from blocking the traffic.' },
        { label: 'The secundum’s job', explanation: 'A stiff rim provides the surface the flap can be pressed against — without it, a flap has no doorstop and closure is sloppy.' },
        { label: 'The birth flip', explanation: 'First breath drops the lung pressure; left-atrial pressure rises above right. The pressure difference pins the flap onto the rim.' },
        { label: 'The clocks', explanation: 'Function closes at the first breath (hours); the pieces fuse within about a year. Two clocks, two meanings — both pinned.' },
      ], result: 'Flap + rim + pressure flip = a one-way fetal valve that closes politely at birth — $10$ to $15$ hours for function, about a year for anatomy.' },
    { kind: 'formula', name: 'CHD census ladder', latex: '\\text{CHD} \\approx 1\\% \\; \\Rightarrow \\; 10 \\text{ per } 1000', note: 'About one in a hundred newborns; VSD the most common single defect (about a quarter to a third of cases), membranous VSD the leading subtype.' },
    { kind: 'formula', name: 'Ductus clocks', latex: '10\\text{–}15\\ \\text{h function} \\; < \\; 168\\text{–}504\\ \\text{h anatomy}', note: 'Functional closure inside the first day; anatomical closure over weeks 1 to 3 (168 to 504 hours) as the ligamentum arteriosum.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the table directly: match each defect to its seam (cushions to AVSD, membranous panel to the common VSD, spiral septum to TGA versus tetralogy). USMLE Step 1 loves the shunt flip — expect a stem where a newborn turns blue only when the ductus closes, and expect the 10-to-15-hour functional clock. MCAT asks the pressure logic: why does higher right-atrial pressure in the fetus push the flap open, and what does the first breath change. Walk Figure 7.2-3 once before any exam; the map answers five question families at once.' },
    { kind: 'quiz', items: [
        { q: 'By which window has the heart tube already begun to beat?', options: ['day 22 to 23', 'week 6', 'day 35 to 38', 'week 10', 'only at birth'], answer: 0, explain: 'The register pins the first beats at day 22 to 23 — the heart is the first working organ. Week 6 and beyond are far too late, and the build could not wait for birth.' },
        { q: 'The foramen ovale stays open in the fetus because of which arrangement?', options: ['the septum primum is solid muscle', 'the cushions never fuse', 'the sinus venosus pumps across it', 'the truncus arteriosus stretches it', 'the secundum rim hangs over a soft primum flap'], answer: 4, explain: 'The craft is the offset overlap: a stiff rim (secundum) above a soft perforated flap (primum). The cushions fuse independently at the AV canal, and the truncus is outflow, not atrial.' },
        { q: 'The membranous ventricular septum is completed by the end of which week?', options: ['week 3', 'week 4', 'week 7', 'week 12', 'week 16'], answer: 2, explain: 'The muscular wall starts at week 4, but the membranous top panel is finished by the cushions and bulbar ridges at the end of week 7 — the last seam, hence the commonest VSD site.' },
        { q: 'Which set is the correct tetralogy of Fallot?', options: ['pulmonary stenosis, overriding aorta, VSD, right ventricular hypertrophy', 'ASD, VSD, PDA, pulmonary stenosis', 'TGA, VSD, aortic stenosis, RVH', 'pulmonary stenosis, ASD, VSD, LVH', 'overriding aorta, AVSD, TGA, RVH'], answer: 0, explain: 'One forward shift of the spiral septum gathers four findings: stenosis, overriding aorta, VSD and right ventricular hypertrophy — counted as four in the register and the most common cyanotic defect.' },
        { q: 'After birth, the ductus arteriosus closes functionally within about:', options: ['one week', '10 to 15 hours', 'one month', 'three months', 'it never closes'], answer: 1, explain: 'Function shuts fast — 10 to 15 hours, inside the first day. Anatomy takes weeks 1 to 3 (168 to 504 hours) to become the ligamentum arteriosum. The two clocks are pinned separately.' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the five segments of the heart tube in order, from the outflow end back.', solution: ['Setup: walk the tube from head-end to tail-end as the register lists them.', 'Now, the outflow pair first: truncus arteriosus, then bulbus cordis.', 'So, the chambers next: primitive ventricle, then primitive atrium.', 'Hence, the collector last: sinus venosus — five segments, in order.'], answer: 'Truncus arteriosus, bulbus cordis, primitive ventricle, primitive atrium, sinus venosus.' },
            { q: 'Which structure connects the pulmonary artery to the aorta in the fetus, and from which arch does it come?', solution: ['Setup: the fetal lungs are closed, so a bypass road is needed.', 'Now, the bypass is the ductus arteriosus.', 'So, the register pins its origin: the distal part of the LEFT sixth arch.', 'Hence, name both: the ductus arteriosus, from the left sixth arch.'], answer: 'The ductus arteriosus, from the distal left sixth arch.' },
          ] },
        { level: 'L2', questions: [
            { q: 'A newborn’s echo shows a hole at the atrioventricular crossing. Which embryological seam failed, and which genetic association is classic?', solution: ['Setup: locate the hole — at the crossing of atria and ventricles, the AV canal.', 'Now, the seam that splits that canal is the endocardial cushion pair, fused around week 5.', 'So, cushion failure produces the atrioventricular septal defect (AVSD).', 'Hence, the classic association is Down syndrome; the receipt is one seam, three jobs lost.'], answer: 'Failure of endocardial cushion fusion (week 5); classically associated with Down syndrome.' },
            { q: 'State the two clocks of ductus arteriosus closure with their pinned numbers.', solution: ['Setup: separate function from anatomy.', 'Now, function — the stop of flow — takes 10 to 15 hours after birth, inside the first day.', 'So, anatomy — the fibrous seal — takes 1 to 3 weeks, which is 168 to 504 hours.', 'Hence, the finished cord is the ligamentum arteriosum.'], answer: 'Function: 10 to 15 hours. Anatomy: weeks 1 to 3 (168 to 504 hours), becoming the ligamentum arteriosum.', figures: [{ svg: f72Sol2(), caption: 'The two clocks on one axis, re-drawn for the answer.' }] },
            { q: 'Why does the septum primum never become a solid plug?', solution: ['Setup: ask what the fetus needs the atrial wall to do.', 'Now, blood must keep crossing right-to-left while the lungs are unused.', 'So, holes open in the primum and merge into the ostium secundum — the flap stays perforated on purpose.', 'Hence, a solid plug would strand the fetal circulation; the perforation is the design.'], answer: 'Because fetal blood must keep crossing between the atria; the coalescing perforations (ostium secundum) keep the flap open by design.' },
          ] },
        { level: 'L3', questions: [
            { q: 'Draw the foramen ovale from its two pieces and explain the birth flip in four steps.', solution: ['Setup: grow the primum downward from the atrial roof — a soft sheet with an opening below.', 'Now, open merged holes in its upper part (the ostium secundum) and stop the growing secundum rim short, leaving a gap.', 'So, the rim now overhangs the flap: fetal right-atrial pressure pushes the flap open, blood crosses leftward.', 'Hence, at the first breath left pressure rises, the flap is pressed onto the rim — function closed in hours; fusion follows within about a year.'], answer: 'Primum flap under secundum rim; the birth pressure flip closes the door functionally at the first breath, anatomically within about a year.', figures: [{ svg: f72Sol1(), caption: 'The two-door window, the answer’s own drawing.' }] },
            { q: 'A baby presents blue at day 3 with a single second sound; imaging shows the aorta leaving the right ventricle. Name the embryological failure and the register that explains the timing.', solution: ['Setup: the aorta from the right ventricle means the outflow vessels did not swap — no spiral.', 'Now, the spiral septum (aorticopulmonary) twists during weeks 5 to 7, steered by neural crest cells.', 'So, a straight, non-spiralling septum produces transposition of the great arteries.', 'Hence, the baby survives on the fetal shunts — and the timing register says the ductus closes functionally in 10 to 15 hours, so prostaglandins keep it open until surgery.'], answer: 'Non-spiral aorticopulmonary septum — transposition of the great arteries; survival rides the shunts, and the ductus clock (10 to 15 hours) sets the emergency.' },
            { q: 'Compute the expected number of congenital heart defects in a hospital with 6,000 births per year.', solution: ['Setup: the register pins CHD at about one percent of live births.', 'Now, one percent of 6,000 is 0.01 times 6,000.', 'So, the product is 60.', 'Hence, expect about 60 affected newborns per year — and the most common single defect among them will be a VSD.'], answer: 'About 60 newborns per year (1% of 6,000).' },
          ] },
        { level: 'L4', questions: [
            { q: 'Explain, seam by seam, how one forward shift of the spiral septum yields all four tetralogy features.', solution: ['Setup: place the shift — the aorticopulmonary septum divides unequally, displaced forward and right.', 'Now, the pulmonary exit beneath the shift narrows: pulmonary stenosis (feature one).', 'So, the aorta is left straddling the incomplete wall: the overriding aorta (feature two), and the wall under it — the membranous panel — fails: the VSD (feature three).', 'Hence, the right ventricle pumps against the narrowed exit and its wall thickens: right ventricular hypertrophy (feature four). One shift, four features — the tetralogy.'], answer: 'The forward-right shift narrows the pulmonary exit (stenosis), straddles the aorta, leaves the membranous wall open (VSD), and drives right ventricular hypertrophy.', figures: [{ svg: f72Sol3(), caption: 'The four features, counted one by one.' }] },
            { q: 'A stem gives day 24 of development and asks what the heart is doing. Answer with the pinned ladder.', solution: ['Setup: place day 24 among the windows.', 'Now, fusion completed day 22; first beats day 22 to 23; looping runs days 23 to 28.', 'So, at day 24 the heart is beating AND looping — the ventricle is mid-swing toward its adult corner.', 'Hence, the honest answer: a working pump in the middle of its origami fold.'], answer: 'At day 24 the heart beats and loops — the U-fold (days 23 to 28) is in progress.' },
            { q: 'Why is the membranous VSD the most common subtype? Answer with the builder’s order.', solution: ['Setup: rank the ventricular seams by completion date.', 'Now, the muscular wall rises at week 4; the membranous panel is the LAST seam, finished at the end of week 7 by cushions plus bulbar ridges.', 'So, the last-finished joint has the largest crew-coordination burden — three sources must meet (cushions, bulbar ridges, muscular rim).', 'Hence, failure concentrates at the late joint: the membranous VSD leads, and within the CHD pool VSD itself leads at a quarter to a third of cases.'], answer: 'It is the last seam to close (end of week 7) and needs three sources to meet; late joints fail most, so membranous VSD leads.' },
          ] },
        { level: 'L5', questions: [
            { q: 'Two newborns: one with TGA, one with a large VSD. Both are blue in the first week. Explain, with the shunt register, why their blue has different mechanics.', solution: ['Setup: separate the two circulations.', 'Now, in TGA the circuits are parallel and separated — the only mixing is through the fetal shunts: the foramen ovale and the ductus arteriosus.', 'So, TGA-blue comes from TOO LITTLE mixing; the ductus and the flap door are life-support, and the 10-to-15-hour ductus clock is an emergency clock.', 'Hence, in the VSD baby the blue comes from admixed blood through the hole itself — mixing is excessive, not absent; the ductus is not the lifeline. Same colour, opposite mechanics.'], answer: 'TGA-blue is under-mixing (the shunts are the only bridge; the ductus clock is the emergency), while VSD-blue is over-mixing through the hole — opposite mechanics, same colour.' },
            { q: 'Prostaglandin keeps the ductus open; anti-inflammatory drugs close it. Explain the physiology in five steps and give the honest limits.', solution: ['Setup: the ductus is fetal plumbing that closes when its traffic stops.', 'Now, prostaglandins (placenta-made) keep the ductus muscle relaxed and open in the fetus.', 'So, at birth the placenta is gone and lung pressure flips — the natural trigger for closure in 10 to 15 hours.', 'Hence, extra prostaglandin can hold a needed bypass open (in duct-dependent lesions), while a prostaglandin blocker (indomethacin, ibuprofen) can close an unwanted patent ductus — within the honest limits of the anatomy clock, weeks 1 to 3, and of each baby’s own response.'], answer: 'Prostaglandins relax the ductus; birth removes them and flips the pressure. Exogenous prostaglandin holds the bypass open; blockers close it — bounded by the 168-to-504-hour anatomy clock.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the shortest self-check a student can run in their head to separate TGA from TOF on an exam stem, using only this lesson’s registers.', solution: ['Setup: both are outflow failures of the spiral septum; the stem must be decided by one question.', 'Now, ask: are there FOUR findings or ONE wrong connection? The tetralogy is four features gathered at one shift; TGA is one vessel-to-ventricle swap with no twist at all.', 'So, count findings: four named findings point to the shifted septum (TOF); a clean swap with intact septa points to TGA.', 'Hence, the one-question probe — “four features or one swap?” — decides the stem, and the shunt clock (10 to 15 hours) then decides the emergency order.'], answer: 'Ask “four features or one swap?”: four findings = TOF (unequal division); one clean swap = TGA (no spiral); then the ductus clock sets urgency.' },
            { q: 'A researcher deletes the neural crest contribution in an embryo model. Predict the heart findings using the registers of this lesson and 7.1, and justify each with its pinned window.', solution: ['Setup: 7.1 named the neural crest as the fold-crest cells; this lesson priced one of their jobs — steering the spiral septum across weeks 5 to 7.', 'Now, without crest cells the aorticopulmonary septum cannot spiral — expect transposition-type outflow connections and truncal defects.', 'So, the same cells contribute to the arch remodelling; outflow and arch findings travel together, while the day-22 fusion and the first beats (days 22 to 23) proceed untouched — those windows precede crest migration.', 'Hence, the prediction: an early, beating, looping heart whose outflow fails to divide properly — the crest-dependent registers (weeks 5 to 7) fail; the crest-independent clocks (day 22 to 23) hold.'], answer: 'A beating heart with a failed outflow division — TGA/truncus-class findings from the crest-dependent weeks 5-to-7 spiral, while the day-22 fusion and the first beats remain normal.' },
          ] },
      ] },
    { kind: 'para', text: 'Close the lesson by re-tallying the registers. The heart began as five rooms (truncus, bulbus, ventricle, atrium, sinus) joined by day 22 and beating by day 22 to 23. The loop of days 23 to 28 moved the rooms to their adult addresses. The atrial wall became a two-piece door with a designed overlap; the cushions split the canals at week 5; the ventricular wall rose at week 4 and finished its last panel at week 7; the outflow spiralled at weeks 5 to 7. At birth, the pressure flip shut the flap door in hours and the ductus in a day, with the ligamentum as the weeks-later receipt. Every number in that paragraph is pinned, re-derived, and mapped to a defect you can now place on the four-chambered heart — the clinic’s map is complete.' },
    { kind: 'para', text: 'And carry one habit into 7.3. This lesson’s defects all sit on seams — walls built by crews on clocks. The next lesson walks a different craft: the throat’s stacked bars and pockets, where the derivatives DROP and DRAG rather than seal. The recurrent laryngeal nerve you met in chapter 5 will return there as the arch-six remnant it truly is, and the parathyroids will teach the same lesson this one did — that position in the adult is a receipt of the journey, not the address the builder was first given. The heart taught you to ask WHEN each seam closed; the arches will teach you to ask WHERE each piece travelled. Same pin register, new direction.' },
    { kind: 'para', text: 'One final honesty about the fold. Looping looks like a curiosity, but it is the reason the clinic’s heart questions are asked the way they are: after the fold, the outflow exits sit side by side ON TOP of the ventricular septum’s future roof, so the membranous panel and the spiral share a construction corner. That shared corner is exactly where the membranous VSD, the overriding aorta and the tetralogy’s gather all live. The fold made the plumbing compact — and compactness is the price of adjacency: neighbouring crews on neighbouring clocks, whose failures arrive together in one child. Keep that adjacency in your pocket when you read the defect map in Figure 7.2-3; the clustering on the map is the fold’s own signature, drawn once and read for a lifetime.' },
  ],
}
