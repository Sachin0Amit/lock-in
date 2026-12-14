import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 4.3 · The Retroperitoneal Register Held — seat C
   Vivid palette + svg helpers, all prefixed anat4C (collision-safe).
   Orchestrator-written (the runs 5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat4CPAL = {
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

const anat4CFONT = 'system-ui, sans-serif'

function anat4CSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat4CFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat4CPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat4CTxt(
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
  const fill = opts.fill ?? anat4CPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat4CLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat4CDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat4CArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat4CRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat4CFig1(o: { aria: string }): string {
  const W = 880
  const H = 520
  const p: string[] = []
  p.push(anat4CTxt(440, 26, 'the retroperitoneal register: the 9 items of SAD PUCKER, held behind the membrane', 13.5, anat4CPAL.ink, 'middle', '700'))
  const items: Array<[string, string, string]> = [
    ['S', 'Suprarenal glands', 'capping both kidneys'],
    ['A', 'Aorta and IVC', 'the great vessels on the spine'],
    ['D', 'Duodenum (2nd to 4th)', 'the C loop fused to the wall'],
    ['P', 'Pancreas (except the tail)', 'head, neck, body fixed'],
    ['U', 'Ureters', 'running the posterior wall'],
    ['C', 'Colon (ascending + descending)', 'the two fixed gut segments'],
    ['K', 'Kidneys', 'the 11 cm filters'],
    ['E', 'Esophagus (lower)', 'crossing the diaphragm'],
    ['R', 'Rectum', 'the pelvic fixed segment'],
  ]
  let y = 62
  for (const [letter, name, note] of items) {
    p.push(anat4CDot(150, y + 10, 15, anat4CPAL.paper, anat4CPAL.structure))
    p.push(anat4CTxt(150, y + 15, letter, { size: 13, fill: anat4CPAL.structure, anchor: 'middle', bold: true }))
    p.push(anat4CTxt(180, y + 4, name, { size: 12.5, fill: anat4CPAL.ink, bold: true }))
    p.push(anat4CTxt(180, y + 22, note, { size: 10.5, fill: anat4CPAL.mid }))
    y += 44
  }
  // the membrane line
  p.push(anat4CLine(560, 70, 560, 440, anat4CPAL.warn, 2.6, '8 5'))
  p.push(anat4CTxt(576, 96, 'the parietal peritoneum', { size: 11.5, fill: anat4CPAL.warn }))
  p.push(anat4CTxt(576, 116, 'everything left of the', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CTxt(576, 134, 'line is fixed to the', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CTxt(576, 152, 'posterior wall', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CRrect(560, 220, 290, 120, 12, anat4CPAL.tintA, anat4CPAL.conn, 2.2))
  p.push(anat4CTxt(705, 250, 'why the register matters', { size: 11.5, fill: anat4CPAL.conn, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(580, 278, 'no mesentery: the surgeon reaches', { size: 11, fill: anat4CPAL.inkOnPaper }))
  p.push(anat4CTxt(580, 298, 'it only from the side or behind', { size: 11, fill: anat4CPAL.inkOnPaper }))
  p.push(anat4CTxt(580, 318, 'blood collects here unseen', { size: 11, fill: anat4CPAL.warn }))
  p.push(anat4CTxt(440, 484, 'a room without a sling: the register is the surgical access map', 11.5, anat4CPAL.tealInk, 'middle'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CFig2(o: { aria: string }): string {
  const W = 840
  const H = 540
  const p: string[] = []
  p.push(anat4CTxt(420, 26, 'the kidney and its drain: the 11 cm filter and the 25 cm ladder', 13.5, anat4CPAL.ink, 'middle', '700'))
  // spine
  p.push(anat4CLine(420, 70, 420, 480, anat4CPAL.sep, 3))
  // kidneys
  p.push(anat4CRrect(280, 120, 110, 190, 26, anat4CPALpaper(), anat4CPAL.structure, 2.6))
  p.push(anat4CRrect(450, 140, 110, 190, 26, anat4CPALpaper(), anat4CPAL.structure, 2.6))
  p.push(anat4CTxt(335, 220, 'LEFT', { size: 11.5, fill: anat4CPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(335, 240, '11 cm', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4CTxt(505, 240, 'RIGHT', { size: 11.5, fill: anat4CPAL.structure, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(505, 260, '1 to 2 cm lower', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4CTxt(505, 278, 'the liver leans', { size: 10.5, fill: anat4CPAL.mid, anchor: 'middle' }))
  // hilum line L1
  p.push(anat4CLine(240, 190, 600, 190, anat4CPAL.conn, 1.8, '6 4'))
  p.push(anat4CTxt(608, 194, 'the hilum at L1', { size: 11, fill: anat4CPAL.conn }))
  // ureters
  p.push(anat4CArrow(335, 310, 360, 470, anat4CPAL.accent, 2.4))
  p.push(anat4CArrow(505, 330, 480, 470, anat4CPAL.accent, 2.4))
  // constrictions
  p.push(anat4CDot(347, 340, 6, anat4CPAL.warn))
  p.push(anat4CDot(355, 400, 6, anat4CPAL.warn))
  p.push(anat4CDot(362, 452, 6, anat4CPAL.warn))
  p.push(anat4CTxt(390, 344, 'constriction 1: the pelviureteric junction', { size: 10.5, fill: anat4CPAL.warn }))
  p.push(anat4CTxt(390, 404, 'constriction 2: the pelvic brim', { size: 10.5, fill: anat4CPAL.warn }))
  p.push(anat4CTxt(390, 456, 'constriction 3: the vesicoureteric junction', { size: 10.5, fill: anat4CPAL.warn }))
  p.push(anat4CTxt(120, 470, 'the ureter:', { size: 11.5, fill: anat4CPAL.accent, bold: true }))
  p.push(anat4CTxt(120, 488, '25 cm of ladder', { size: 11, fill: anat4CPAL.accent }))
  p.push(anat4CTxt(420, 512, 'the stones lodge where the ladder narrows: three constrictions, three clinics', 11.5, anat4CPAL.tealInk, 'middle'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CPALpaper(): string {
  return '#fffdf5'
}

function anat4CFig3(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(anat4CTxt(430, 26, 'the great vessels and the 8 10 12 ladder of the diaphragm', 13.5, anat4CPAL.ink, 'middle', '700'))
  // vertebral ladder
  const levels: Array<[string, number, string]> = [
    ['T8', 110, 'the IVC pierces'],
    ['T10', 190, 'the esophagus pierces'],
    ['T12', 270, 'the aorta enters'],
    ['L1', 330, 'the SMA leaves'],
    ['L3', 400, 'the IMA leaves'],
    ['L4', 460, 'the aorta bifurcates'],
    ['L5', 510, 'the IVC forms'],
  ]
  p.push(anat4CLine(300, 90, 300, 520, anat4CPAL.sep, 3))
  for (const [name, y, note] of levels) {
    p.push(anat4CRrect(280, y - 14, 44, 26, 4, anat4CPAL.tintA, anat4CPAL.conn, 1.6))
    p.push(anat4CTxt(302, y + 3, name, { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle', bold: true }))
    p.push(anat4CTxt(366, y + 3, note, { size: 11, fill: anat4CPAL.ink }))
  }
  // the aorta
  p.push(anat4CArrow(250, 270, 250, 460, anat4CPAL.warn, 2.8))
  p.push(anat4CTxt(190, 300, 'AORTA', { size: 11.5, fill: anat4CPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(190, 318, 'in at T12', { size: 10.5, fill: anat4CPAL.mid, anchor: 'middle' }))
  p.push(anat4CTxt(190, 336, 'out at L4', { size: 10.5, fill: anat4CPAL.mid, anchor: 'middle' }))
  // IVC
  p.push(anat4CArrow(336, 510, 336, 110, anat4CPAL.teal, 2.8))
  p.push(anat4CTxt(560, 470, 'IVC', { size: 11.5, fill: anat4CPAL.teal, bold: true }))
  p.push(anat4CTxt(560, 488, 'formed at L5, pierces at T8', { size: 10.5, fill: anat4CPAL.mid }))
  // branches
  p.push(anat4CTxt(560, 270, 'the 3 anterior unpaired:', { size: 11.5, fill: anat4CPAL.conn, bold: true }))
  p.push(anat4CTxt(560, 292, 'coeliac at T12', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CTxt(560, 312, 'SMA at L1', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CTxt(560, 332, 'IMA at L3', { size: 11, fill: anat4CPAL.ink }))
  p.push(anat4CTxt(430, 548, 'the aorta descends left of the ladder, the cava climbs right: 8 10 12 opens the abdomen', 11.5, anat4CPAL.tealInk, 'middle'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CFig4(o: { aria: string }): string {
  const W = 860
  const H = 540
  const p: string[] = []
  p.push(anat4CTxt(430, 26, 'the pelvic floor and the two pouches it shelves', 13.5, anat4CPAL.ink, 'middle', '700'))
  // pelvic bowl
  p.push(`<path d="M 250 120 C 200 220, 220 340, 330 400 C 430 456, 560 440, 630 360 C 680 300, 680 200, 610 120" fill="none" stroke="${anat4CPAL.structure}" stroke-width="2.8"/>`)
  // levator sling
  p.push(`<path d="M 330 400 C 400 380, 470 380, 540 380" fill="none" stroke="${anat4CPAL.warn}" stroke-width="3"/>`)
  p.push(anat4CTxt(430, 486, 'the pelvic diaphragm: levator ani (3 parts) + coccygeus', { size: 11.5, fill: anat4CPAL.warn, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(430, 504, 'pubococcygeus · puborectalis · iliococcygeus', { size: 11, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  // puborectalis
  p.push(anat4CDot(430, 380, 12, anat4CPAL.paper, anat4CPAL.warn))
  p.push(anat4CTxt(430, 352, 'the puborectalis sling', { size: 11, fill: anat4CPAL.warn, anchor: 'middle', bold: true }))
  // pouches
  // deep pouch
  p.push(anat4CRrect(40, 150, 180, 90, 10, anat4CPALpaper(), anat4CPAL.teal, 2))
  p.push(anat4CTxt(130, 180, 'DEEP pouch', { size: 11.5, fill: anat4CPAL.teal, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(130, 200, 'above the membrane', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4CTxt(130, 218, 'deep muscles', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4CRrect(680, 150, 170, 90, 10, anat4CPALpaper(), anat4CPAL.mid, 2))
  p.push(anat4CTxt(765, 180, 'SUPERFICIAL pouch', { size: 11.5, fill: anat4CPAL.mid, anchor: 'middle', bold: true }))
  p.push(anat4CTxt(765, 200, 'below the membrane', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat4CTxt(765, 218, '3 muscles + the bulb', { size: 10.5, fill: anat4CPAL.inkOnPaper, anchor: 'middle' }))
  // Alcock
  p.push(anat4CLine(640, 300, 560, 380, anat4CPAL.conn, 2))
  p.push(anat4CTxt(700, 306, 'Alcock canal', { size: 11, fill: anat4CPAL.conn }))
  p.push(anat4CTxt(700, 324, 'pudendal S2 to S4', { size: 10.5, fill: anat4CPAL.mid }))
  p.push(anat4CTxt(430, 528, 'one sling holds the floor; two pouches split the perineum; one canal carries the nerve', 11.5, anat4CPAL.tealInk, 'middle'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CSol1(o: { aria: string }): string {
  const W = 780
  const H = 360
  const p: string[] = []
  p.push(anat4CTxt(390, 28, 'the ureter ladder drawn: three narrows, one crossing', 12.5, anat4CPAL.ink, 'middle', '700'))
  p.push(anat4CArrow(200, 80, 200, 300, anat4CPAL.accent, 2.6))
  p.push(anat4CTxt(200, 60, 'the renal pelvis', { size: 11, fill: anat4CPAL.accent, anchor: 'middle' }))
  p.push(anat4CDot(200, 130, 8, anat4CPAL.paper, anat4CPAL.warn))
  p.push(anat4CTxt(230, 134, 'PUJ', { size: 11.5, fill: anat4CPAL.warn, bold: true }))
  p.push(anat4CDot(200, 200, 8, anat4CPAL.paper, anat4CPAL.warn))
  p.push(anat4CTxt(230, 204, 'the pelvic brim', { size: 11.5, fill: anat4CPAL.warn, bold: true }))
  p.push(anat4CDot(200, 270, 8, anat4CPAL.paper, anat4CPAL.warn))
  p.push(anat4CTxt(230, 274, 'the VUJ', { size: 11.5, fill: anat4CPAL.warn, bold: true }))
  p.push(anat4CTxt(200, 330, 'the bladder below', { size: 11, fill: anat4CPAL.accent, anchor: 'middle' }))
  p.push(anat4CLine(560, 80, 560, 330, anat4CPAL.ink, 2.4))
  p.push(anat4CTxt(560, 60, 'the common iliac bifurcation', { size: 11, fill: anat4CPAL.ink, anchor: 'middle' }))
  p.push(anat4CTxt(560, 100, 'the ureter crosses the brim', { size: 10.5, fill: anat4CPAL.mid, anchor: 'middle' }))
  p.push(anat4CTxt(560, 120, 'exactly here', { size: 10.5, fill: anat4CPAL.mid, anchor: 'middle' }))
  p.push(anat4CTxt(390, 348, 'stone country: three narrows name the three places a colic stops', 11, anat4CPAL.tealInk, 'middle', '700'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CSol2(o: { aria: string }): string {
  const W = 720
  const H = 320
  const p: string[] = []
  p.push(anat4CTxt(360, 28, 'the trigone: three corners that never wrinkle', 12.5, anat4CPAL.ink, 'middle', '700'))
  p.push(`<path d="M 240 200 C 240 130, 480 130, 480 200 C 480 270, 240 270, 240 200 Z" fill="${anat4CPAL.tintB}" stroke="${anat4CPAL.structure}" stroke-width="2.6"/>`)
  p.push(anat4CDot(300, 180, 8, anat4CPAL.paper, anat4CPAL.accent))
  p.push(anat4CDot(420, 180, 8, anat4CPAL.paper, anat4CPAL.accent))
  p.push(anat4CDot(360, 240, 8, anat4CPAL.paper, anat4CPAL.conn))
  p.push(anat4CTxt(280, 166, 'right ureteric orifice', { size: 10.5, fill: anat4CPAL.accent }))
  p.push(anat4CTxt(392, 166, 'left ureteric orifice', { size: 10.5, fill: anat4CPAL.accent }))
  p.push(anat4CTxt(360, 262, 'the internal urethral orifice', { size: 10.5, fill: anat4CPAL.conn, anchor: 'middle' }))
  p.push(anat4CTxt(360, 300, 'the trigone: smooth from the ureters, fixed at the outlet, the bladder\'s honest corner', 11, anat4CPAL.tealInk, 'middle'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

function anat4CSol3(o: { aria: string }): string {
  const W = 720
  const H = 340
  const p: string[] = []
  p.push(anat4CTxt(360, 28, 'the puborectalis sling and the anorectal angle', 12.5, anat4CPAL.ink, 'middle', '700'))
  // rectum
  p.push(anat4CLine(300, 70, 330, 180, anat4CPAL.warn, 3))
  p.push(anat4CTxt(240, 90, 'the rectum', { size: 11.5, fill: anat4CPAL.warn }))
  // anal canal
  p.push(anat4CLine(330, 180, 330, 260, anat4CPAL.warn, 3))
  p.push(anat4CTxt(240, 240, 'the anal canal', { size: 11.5, fill: anat4CPAL.warn }))
  // sling
  p.push(`<path d="M 330 180 C 380 160, 380 200, 330 186" fill="none" stroke="${anat4CPAL.structure}" stroke-width="3"/>`)
  p.push(anat4CTxt(420, 170, 'the puborectalis', { size: 11.5, fill: anat4CPAL.structure, bold: true }))
  p.push(anat4CTxt(420, 188, 'pulls the junction forward', { size: 10.5, fill: anat4CPAL.mid }))
  // angle
  p.push(anat4CArrow(430, 140, 360, 178, anat4CPAL.conn, 1.8))
  p.push(anat4CTxt(446, 130, 'the anorectal angle', { size: 11, fill: anat4CPAL.conn }))
  p.push(anat4CTxt(360, 310, 'the sling holds the angle; the angle holds the continence', 11.5, anat4CPAL.tealInk, 'middle', '700'))
  return anat4CSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat403: Lesson = {
  id: 'anat-the-retroperitoneal-register-held',
  number: '4.3',
  title: 'The Retroperitoneal Register Held',
  concepts: [
    'retroperitoneum',
    'SAD PUCKER',
    'kidney and ureter',
    'aorta and IVC',
    'pelvic diaphragm',
    'perineal pouches',
  ],
  objectives: [
    'Recite the retroperitoneal register of 9 items (SAD PUCKER) and explain why a room without a sling changes surgical access.',
    'Measure the kidneys (11 cm, hilum at L1, the right side 1 to 2 cm lower) and walk the ureter’s 25 cm ladder of 3 constrictions.',
    'Track the great vessels on the vertebral ladder: aorta in at T12 and out at L4, IVC formed at L5 and piercing at T8, with coeliac T12, SMA L1, IMA L3.',
    'Hold the pelvic floor: levator ani’s 3 parts plus coccygeus, the puborectalis sling, the bladder’s trigone of 3 and the prostate’s median lobe.',
    'Split the perineum into its 2 pouches, place the pudendal nerve in Alcock’s canal, and read the rectum from S3 with Houston’s 3 valves.',
  ],
  prerequisites: ['anat-the-peritoneal-reflections-named'],
  blocks: [
    { kind: 'heading', text: 'The register behind the membrane' },
    {
      kind: 'para',
      text:
        'Lesson 4.2 mapped the membrane’s reflections; this lesson holds the room the reflections never reach. The retroperitoneum is the space between the parietal peritoneum in front and the posterior abdominal wall behind — a room without slings, whose organs are fused directly to the wall. That single architectural fact prices everything surgical in this chapter: a retroperitoneal organ has no mesentery to lift, so the surgeon reaches it from the side or the back; blood filling the room stays invisible to the front-wall exam; and inflammation spreads along the wall in sheets rather than pools in pouches. The register of what lives there is memorised as SAD PUCKER, and the census runs 9 items.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The retroperitoneal register: the 9 SAD PUCKER items held behind the parietal peritoneum — a room without a sling, priced as the surgical access map.',
      svg: anat4CFig1({ aria: 'a list of the nine retroperitoneal items SAD PUCKER with a dashed line marking the parietal peritoneum and a panel naming the access consequences' }),
    },
    {
      kind: 'para',
      text:
        'Recite the census with its reasons: Suprarenal glands capping the kidneys; the Aorta and IVC lying on the vertebral column themselves; the Duodenum’s second, third and fourth parts fused in the pancreatic bed; the Pancreas fixed head, neck and body (the tail alone escapes into the splenic mesentery); the Ureters descending the wall; the Colon’s ascending and descending segments — the caecum, transverse, sigmoid and rectum keep their mesenteries; the Kidneys, the register’s 11 cm filters; the lower Esophagus where it crosses the diaphragm; and the Rectum, the pelvic fixed segment. Two kinds of resident share the register: organs born retroperitoneal (kidneys, the great vessels) and organs secondarily fixed (duodenum, colon segments) whose mesenteries fused away during rotation — a distinction that explains why the colon can be mobilised surgically along a fusion plane the embryo left behind.',
    },
    {
      kind: 'derivation',
      title: 'Why the register is a surgical access map',
      statement:
        'Derive the access consequence from the architecture instead of memorising it: an organ without a sling dictates its own operative route.',
      steps: [
        { label: 'What a sling provides', explanation: 'An intraperitoneal organ hangs on a mesentery, so an abdominal approach can lift it, mobilise it and reach its vessels through the fold — the standard route of gut surgery.' },
        { label: 'What the register lacks', explanation: 'A retroperitoneal organ has no mesentery: it is fused to the posterior wall, so the front approach meets peritoneum, then the organ, with nothing to lift.' },
        { label: 'The route that follows', explanation: 'Access comes from the flank or the back — the loin incision to the kidney, the lateral approach to the aorta — because the wall sides are the only faces not covered by peritoneum.' },
        { label: 'The bleeding consequence', explanation: 'Haemorrhage into the room is contained by the same fusion: a retroperitoneal haematoma tamponades itself, staying hidden from the front exam while it swells along the wall.' },
        { label: 'The map, priced', explanation: 'So the census is a map: each SAD PUCKER item is an organ the surgeon reaches sideways and watches for hidden blood.' },
      ],
      result: 'The retroperitoneal register is a surgical access map: no mesentery means flank or back approaches, and contained bleeding hides along the wall the map names.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The register, formally',
      text:
        'An organ is said to be retroperitoneal if it lies between the parietal peritoneum and the posterior abdominal wall without a mesentery of its own. Thus, the register holds 9 items — SAD PUCKER — and every item on it is reached from the flank or the back rather than lifted from the front.',
    },
    {
      kind: 'para',
      text:
        'The register’s two residency classes deserve their own clinic because they answer different operative questions. The born residents — kidneys, suprarenals, the great vessels — never had a mesentery, so their fascial rooms (Gerota and company) are the surgeon’s plane and the image reader’s landmark. The secondarily fixed residents — the duodenum’s fused parts and the fixed colon segments — carry fusion planes left by embryonic rotation: the white lines of Toldt along the colon’s lateral edge. Cut along Toldt and the colon mobilises off the wall with its blood supply intact; cut medial to it and the register’s room opens into a hole. The distinction is the difference between entering a room through its door and knocking down its wall.',
    },
    { kind: 'heading', text: 'The kidneys and their drains' },
    {
      kind: 'para',
      text:
        'The kidneys hold the register’s centre. Each is about 11 cm long (the normal band 9 to 12), roughly 150 g, and set against the posterior wall with the hilum at the L1 level — the transpyloric plane’s company, which is why the surgeon’s landmark for the hilum is a vertebral level. The right kidney rides 1 to 2 cm lower than the left, pushed down by the liver above it — a one-sided asymmetry every imaging report reads. Around each, the fat and fascia of the register make the kidney’s own room (perirenal fat inside the renal fascia, parirenal fat outside), the cushion that lets a fist-sized organ ride a moving diaphragm. The order of structures at the hilum is the other constant: the vein anterior, the artery behind it, and the pelvis of the ureter behind both — vein, artery, pelvis, read front to back, the same front-to-back habit the portal triad taught in the last lesson. A renal artery aneurysm, a hilar lymph node, an aberrant vessel: every hilar lesion is named by which of the three it displaces.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The kidney and its drain: 11 cm organs with the hila at L1, the right side 1 to 2 cm lower, and the ureter’s 25 cm ladder narrowing at the pelviureteric junction, the pelvic brim and the vesicoureteric junction.',
      svg: anat4CFig2({ aria: 'two kidneys on a spine with the hilum line at L1 and the right kidney lower, ureters descending with three constrictions marked and labelled' }),
    },
    {
      kind: 'para',
      text:
        'The ureter is the kidney’s drain and its own ladder: about 25 cm (the band 25 to 30) from renal pelvis to bladder, narrowing 3 times on the way — at the pelviureteric junction, where it crosses the pelvic brim over the common iliac bifurcation, and at the vesicoureteric junction through the bladder wall. The narrows are stone country: a calculus descending from the kidney lodges where the ladder narrows, and each narrowing names a clinic (loin pain at the PUJ, iliac fossa pain at the brim, referred bladder symptoms at the VUJ). The brim crossing also teaches the obstetric classic — water under the bridge: the ureter passes beneath the uterine artery (and beneath the vas deferens in the male), so the surgeon clamping the vessel identifies the white ureteric cord beneath before cutting.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ureter’s three narrows',
      text:
        'Three constrictions, three lodgement sites, one rule: a renal colic’s pain marches down the ureter’s course as the stone descends — loin to groin, then to the bladder’s corner. The ladder’s geography is the colic’s timetable.',
    },
    {
      kind: 'para',
      text:
        'The adrenal glands crown the kidneys and complete their census. Each suprarenal sits in its own compartment of the renal fascia — a surgical fact that matters: in a nephrectomy the gland can be spared with its separate septum, and in an adrenal haemorrhage the blood stays in its room rather than flooding the kidney’s. The glands’ asymmetry echoes the kidneys’: the right is pyramidal and sits behind the inferior vena cava (the gland the surgeon approaches with respect, its central vein short and direct to the cava), the left is crescentic and more accessible across the register’s room. The suprarenal veins price the asymmetry: the short right central vein is the hazard of right adrenalectomy, the longer left vein the safer exposure.',
    },
    { kind: 'heading', text: 'The great vessels' },
    {
      kind: 'para',
      text:
        'The great vessels write their own vertebral ladder. The aorta enters the abdomen through the diaphragmatic hiatus at T12, runs left of the vertebral column, and bifurcates into the common iliac arteries at L4 — the level the umbilicus marks in a supine adult. Its anterior unpaired branches climb the ladder in 3: the coeliac trunk at T12, the superior mesenteric at L1, the inferior mesenteric at L3 — the foregut, midgut and hindgut arteries at three vertebral levels. The inferior vena cava mirrors the ladder in reverse: formed at L5 by the common iliac veins, climbing right of the aorta, and piercing the diaphragm at T8 to reach the right atrium.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The great vessels on the vertebral ladder: aorta in at T12 and bifurcating at L4 with the coeliac T12, SMA L1, IMA L3; the IVC formed at L5 and piercing at T8 — the 8 10 12 openings beside them.',
      svg: anat4CFig3({ aria: 'a vertebral ladder from T8 to L5 with the aorta descending and the IVC climbing, the three unpaired branches labelled and the diaphragm openings marked' }),
    },
    {
      kind: 'para',
      text:
        'The diaphragm’s 3 openings complete the ladder and price the mnemonic: the IVC at T8, the esophagus at T10, the aorta at T12 — 8, 10, 12, climbing evenly. The order matters physiologically: the cava’s high opening keeps venous return from crimping during inspiration, the esophagus’ mid opening carries the diaphragmatic hiatus that the stomach slides through in a hiatus hernia, and the aorta’s low opening sits behind the crura where it can be compressed by the crural fibres. Name them with their levels and the ladder is complete: 8 for the cava, 10 for the esophagus, 12 for the aorta.',
    },
    {
      kind: 'derivation',
      title: 'Why the three openings climb 8 10 12',
      statement:
        'Derive the ladder from what each opening carries instead of memorising the mnemonic: height follows the structure’s pressure and its compliance.',
      steps: [
        { label: 'The cava at T8, the highest', explanation: 'Venous return is low-pressure and collapses easily, so the cava takes the highest, shortest opening through the central tendon — its column never crimps when the diaphragm contracts.' },
        { label: 'The esophagus at T10, the middle', explanation: 'The esophagus must be surrounded by muscle that can squeeze it shut (the crural pinch that protects against reflux), so it pierces the muscular part at mid height.' },
        { label: 'The aorta at T12, the lowest', explanation: 'The aorta is high-pressure and never collapses; it can pass lowest, behind the crura, where its pulse is palpable and its compression by crural fibres is harmless.' },
        { label: 'The hernia corollary', explanation: 'Because the esophagus’ opening is muscular, it can widen — the sliding hiatus hernia’s door — while the cava’s and aorta’s openings are fixed by their pressures.' },
        { label: 'The ladder, priced', explanation: 'Height follows pressure: collapsible vein highest, muscular tube in the middle, rigid artery lowest — 8, 10, 12.' },
      ],
      result: 'The diaphragm’s openings climb 8 10 12 because height follows the structure’s pressure: the collapsible cava highest, the muscular esophagus mid, the rigid aorta lowest.',
    },
    { kind: 'heading', text: 'The pelvic floor held' },
    {
      kind: 'para',
      text:
        'The register ends where the abdomen becomes the pelvis, and the pelvis has a floor worth counting. The pelvic diaphragm is levator ani (3 named parts — pubococcygeus, puborectalis and iliococcygeus) plus the small coccygeus behind it: a muscular bowl slung from the pubis to the coccyx that carries the pelvic viscera and lets the rectum, vagina and urethra pierce it. Its most mechanical part is the puborectalis sling — fibres hooking from the pubis around the anorectal junction, pulling it forward to hold the anorectal angle; the angle is continence’s geometry, and the sling is what faecal incontinence surgery rebuilds.',
    },
    {
      kind: 'para',
      text:
        'The bladder sits on the floor and carries its own honest corner: the trigone, 3 corners — the 2 ureteric orifices above and the internal urethral orifice below — smooth because the mucosa there is firmly fixed while the rest of the bladder wrinkles as it fills. When the bladder fills it climbs above the pubis (a full bladder is an abdominal organ again — the surgeon’s empty-first rule before any pelvic incision), and ahead of it lies the retropubic space of Retzius, the fat-filled room the retropubic approaches use. Behind the (male) bladder sits the prostate, classically 5 lobes, whose apex meets the urogenital diaphragm below; the median lobe is the one that enlarges in benign prostatic hyperplasia and projects into the bladder to trouble the trigone’s corner — which is why BPH symptoms read as bladder symptoms.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The pelvic floor and the pouches: levator ani’s 3 parts plus coccygeus, the puborectalis sling at the anorectal junction, the 2 perineal pouches split by the perineal membrane, and Alcock’s canal carrying the pudendal nerve.',
      svg: anat4CFig4({ aria: 'a pelvic bowl with the levator sling marked, the deep and superficial perineal pouches as boxes above and below the membrane and the Alcock canal labelled' }),
    },
    { kind: 'heading', text: 'The pouches and the nerves' },
    {
      kind: 'para',
      text:
        'Below the pelvic diaphragm lies the perineum, and the perineal membrane splits it into 2 pouches. The deep pouch (above the membrane) carries the deep transverse perineal muscle and the sphincter urethrae — the voluntary urethral compressor. The superficial pouch (below) carries 3 muscles — the ischiocavernosus, bulbospongiosus and superficial transverse perineal — with the erectal crura and bulb they invest, and (in the female) the greater vestibular glands of Bartholin. The clinical rule is absolute: urine leaking from a bulbar urethral rupture spreads in the superficial pouch and tracks up the abdominal wall under Scarpa’s fascia — the layer lesson 4.1 named — never crossing the membrane upward.',
    },
    {
      kind: 'para',
      text:
        'The perineum’s nerve arrives through its own canal: the pudendal nerve (S2 to S4) leaves the pelvis through the greater sciatic foramen, hooks the ischial spine, and runs in Alcock’s canal (the pudendal canal) on the lateral wall to supply the floor. The ischial spine is the landmark the anaesthetist feels for a pudendal block, and S2 to S4 is the segment pair examiners price (the same segments as the sacral reflexes — bulbocavernosus and anal wink). The rectum completes the pelvic register: it begins at S3 (where the sigmoid mesocolon ends and the fixed segment starts), carries 3 lateral flexures marked by Houston’s transverse folds, and ends at the puborectalis’ anorectal junction — the sling’s address. The obstetric pelvis closes the census: the inlet’s obstetric conjugate measures about 11 cm at the midline, and the ischial spines are the station 0 landmark by which every descent is charted. Note how the same spine serves three masters — the pudendal nerve hooks it for the block, the station chart reads it for descent, and the pelvic exam feels it through the wall: one landmark, three crafts.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why S2 to S4 is the segment to remember',
      text:
        'The pudendal’s S2 to S4 supply is the pelvis’ control panel: it carries the floor’s motor, the sphincters’ motor, the perineal sensation, and the afferent limbs of the sacral reflexes. One segment triad, one canal, one spine landmark — the whole pelvic floor exam compresses into it.',
    },
    {
      kind: 'para',
      text:
        'The pelvic floor’s failures close the section, because they show the census at work. Levator ani’s 3 parts weaken together after childbirth — the floor descends, the organs it carries descend with it, and the puborectalis angle opens: stress incontinence, prolapse and imperfect continence are one architecture read three ways. The bladder’s trigone stays honest while the rest of the bladder balloons above it, which is why cystoscopy reads the trigone as the landmark that never wrinkles. And the prostate’s median lobe shows how one lobe’s enlargement rewrites the bladder’s behaviour — the outlet’s corner crowded from below. Every failure is the same census with a sign changed: 3 parts, 3 corners, 5 lobes, 2 pouches — the numbers that make the pelvis readable.',
    },
    {
      kind: 'para',
      text:
        'The rectum’s own reading deserves its final lines, because examinations price its three flexures and its surgeon prices its cover. It begins at S3 — where the sigmoid mesocolon ends and the register’s fixed segment resumes — and descends along the sacrum, its lumen pinched left, right and left again by Houston’s 3 transverse folds, the shelves a sigmoidoscope passes deliberately and a foreign body lodges finally. Its upper third is covered in front and at the sides by peritoneum, its middle third front only, its lower third bare — the cover receding as the rectum descends, until the last centimetres sit wholly outside the membrane’s reach. That recession is why the mesorectal plane — the surgical envelope around the rectum’s fat and lymphatics — is the oncological road: the fixed segment’s surgery is the register’s surgery read at its lowest floor.',
    },
    {
      kind: 'para',
      text:
        'And the obstetric pelvis closes the register because it is the census applied to a passage. The inlet’s obstetric conjugate — the midline depth from the sacral promontory to the pubic symphysis — measures about 11 cm, the shortest fixed distance the presenting part must clear; the ischial spines project into the mid-cavity as the station 0 landmark by which every descent is charted; and the outlet’s two diameters end the journey at the floor the levator carries. One pelvis, three named levels, one floor — the same ladder language the great vessels wrote on the spine, now written on the birth canal. When lesson 4.4 hands the flow to the leg, it will price the passage the same way: landmarks felt, distances named, the examination a census.',
    },
    {
      kind: 'example',
      title: 'Worked example — tracing a loin to groin colic by the ladder',
      steps: [
        'Take the complaint: waves of loin pain radiating toward the groin, the patient restless — a renal colic until disproven, so walk the ureter’s ladder.',
        'Now start at the kidney: 11 cm organ, hilum at L1; a stone forming in the pelvis exits at the first narrow, the pelviureteric junction.',
        'So descend the ladder: the ureter runs 25 cm down the posterior wall; the second narrow is the pelvic brim crossing over the common iliac bifurcation.',
        'Check the third narrow: the vesicoureteric junction through the bladder wall, where the pain gains bladder frequency and the stone nears its exit.',
        'Hence the colic’s march — loin to iliac fossa to bladder corner — is the ureter’s 3 constrictions read as a timetable.',
      ],
      answer: 'A renal colic marches down the ureter’s three constrictions — pelviureteric junction, pelvic brim, vesicoureteric junction — the ladder read as a timetable.',
    },
    { kind: 'heading', text: 'Exam corner: the register as a counted ladder' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the retroperitoneum and pelvis as a levels-and-censuses subject, and the stem shapes are few: a SAD PUCKER stem asking which organ is NOT in the register, a kidney stem on the right side’s lower ride, a ureter stem on the 3 constrictions or the water under the bridge, a vessel stem on the aorta’s three unpaired branches by level, a diaphragm stem on the 8 10 12 ladder, a pelvic-floor stem on the puborectalis sling, and a perineum stem on the pouch split or the pudendal’s segments. Nothing in that register exceeds this lesson’s censuses — the drill set below grades exactly those shapes.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register is a framing, not a citation. What the framing honestly earns is compression: the whole retroperitoneum and pelvis reduce to a register of 9, a kidney of 11 cm at L1, a ureter of 25 cm with 3 narrows, a vessel ladder of T12 to L4 and L5 to T8, a diaphragm of 8 10 12, a floor of 3 parts plus 1, a trigone of 3, a pouch split of 2, and a nerve of 3 segments. Recite the numbers aloud and every stem above answers from the same rehearsal — and where a stem offers an unfamiliar landmark, translate it back into the census it belongs to before answering, because the examiners’ stems are built from these same counts rearranged.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The retroperitoneal register at a glance: each census, its count and its consequence.',
      head: ['Census', 'Count', 'Consequence it prices'],
      rows: [
        ['the register', '9 items (SAD PUCKER)', 'the access map: flank or back approaches'],
        ['kidney length', '11 cm (9 to 12 band), hilum at L1', 'the imaging and surgical landmarks'],
        ['the right side', '1 to 2 cm lower (the liver)', 'the asymmetry every scan reads'],
        ['ureter length', '25 cm (25 to 30 band)', 'the colic timetable'],
        ['ureter narrows', '3 (PUJ, brim, VUJ)', 'where stones lodge'],
        ['aorta', 'in at T12, out at L4; coeliac T12, SMA L1, IMA L3', 'the gut’s three arteries by level'],
        ['IVC', 'formed at L5, pierces at T8', 'the venous mirror of the ladder'],
        ['diaphragm openings', '8 10 12 (cava, esophagus, aorta)', 'the hiatus hernia’s door at 10'],
        ['levator ani', '3 parts + coccygeus', 'the continence sling and the floor'],
        ['trigone', '3 corners', 'the honest corner BPH troubles'],
        ['perineal pouches', '2, split by the membrane', 'the urine-spread rule of rupture'],
        ['pudendal', 'S2 to S4 in Alcock canal', 'the block landmark at the spine'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'SAD PUCKER', def: 'The 9 item retroperitoneal register: suprarenals, aorta and IVC, duodenum (2nd to 4th), pancreas except the tail, ureters, ascending and descending colon, kidneys, lower esophagus, rectum.' },
        { term: 'transpyloric plane', def: 'The L1 level — the kidney hila’s address and the register’s landmark line across the posterior wall.' },
        { term: 'water under the bridge', def: 'The ureter passing beneath the uterine artery (female) or vas deferens (male) — identify the white cord beneath before clamping the vessel above.' },
        { term: 'puborectalis', def: 'The levator ani part that hooks the anorectal junction forward, holding the anorectal angle that continence’s geometry depends on.' },
        { term: 'retropubic space', def: 'The space of Retzius — the fat-filled room between the pubis and the bladder that the retropubic surgical approaches traverse.' },
        { term: 'Alcock canal', def: 'The pudendal canal on the lateral perineal wall carrying the pudendal nerve (S2 to S4) and internal pudendal vessels; the ischial spine is its landmark.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The great-vessel ladder',
      latex: '\\text{aorta: } T12 \\rightarrow L4 \\quad\\text{with}\\quad \\text{coeliac } T12,\\; \\text{SMA } L1,\\; \\text{IMA } L3',
      note: 'And the venous mirror: IVC formed at L5, piercing at T8. The diaphragm opens at 8 10 12 for cava, esophagus, aorta.',
    },
    {
      kind: 'para',
      text:
        'The register is held: 9 items behind the membrane, kidneys of 11 cm with hila at L1, a ureter ladder of 25 cm and 3 narrows, vessels that write T12 to L4 and L5 to T8 on the spine, a diaphragm that opens 8 10 12, a pelvic floor of 3 sling parts, a trigone of 3, pouches split 2, and a pudendal nerve of 3 segments. The next lesson steps lateral and below — lesson 4.4, The Femoral Triangle and the Lower-Limb Core — where the register’s vessels hand their flow to the leg and the chapter’s craft becomes the triangle you can feel in your own groin. When it asks why the nerve lies outside the sheath and where the longest vein passes the ankle, the answer will be priced in exactly the ladder language you have just held.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the retroperitoneal register held',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Expand the mnemonic SAD PUCKER.',
              solution: [
                'Setup: the mnemonic is 9 items in order, so unpack letter by letter.',
                'Now S, A, D: suprarenal glands; aorta and IVC; duodenum (second to fourth parts).',
                'So P, U, C, K: pancreas except the tail; ureters; colon ascending and descending; kidneys.',
                'Check E, R: lower esophagus; rectum.',
                'Hence SAD PUCKER = suprarenals, aorta and IVC, duodenum, pancreas, ureters, colon, kidneys, esophagus, rectum.',
              ],
              answer: 'Suprarenals, Aorta and IVC, Duodenum (2nd to 4th), Pancreas (except tail), Ureters, Colon (ascending and descending), Kidneys, Esophagus, Rectum.',
            },
            {
              q: 'How long is each kidney, and at which vertebral level do the hila sit?',
              solution: [
                'Setup: the kidney census has a length and a level.',
                'Now the length: about 11 cm, the normal band 9 to 12.',
                'So the level: the hilum sits at L1, the transpyloric plane.',
                'Check the weight echo: roughly 150 g each — a fist-sized organ at one level.',
                'Hence 11 cm kidneys with hila at L1.',
              ],
              answer: 'About 11 cm (band 9 to 12), hila at L1.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Why does the right kidney ride lower than the left?',
              solution: [
                'Setup: the asymmetry has one cause, so name the neighbour that causes it.',
                'Now the cause: the liver occupies the right upper abdomen and leans on the right kidney.',
                'So the measure: the right kidney sits 1 to 2 cm lower than the left.',
                'Check the reading rule: any scan naming kidney levels prices this asymmetry as normal.',
                'Hence the liver’s lean — 1 to 2 cm, right below left.',
              ],
              answer: 'The liver leans on it — the right kidney sits 1 to 2 cm lower than the left.',
            },
            {
              q: 'Name the ureter’s three constrictions in order of descent.',
              solution: [
                'Setup: the ladder narrows 3 times from pelvis to bladder.',
                'Now the first: the pelviureteric junction, where the renal pelvis feeds the tube.',
                'So the second: the pelvic brim, where the ureter crosses over the common iliac bifurcation.',
                'Check the third: the vesicoureteric junction, where it passes obliquely through the bladder wall.',
                'Hence PUJ, brim, VUJ — the three sites where stones lodge.',
              ],
              answer: 'Pelviureteric junction, the pelvic-brim crossing, the vesicoureteric junction.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The ureter ladder with its three narrows and the brim crossing drawn.',
                  svg: anat4CSol1({ aria: 'a ladder diagram of the ureter with three constrictions labelled PUJ pelvic brim and VUJ and the iliac bifurcation crossing beside' }),
                },
              ],
            },
            {
              q: 'What is water under the bridge?',
              solution: [
                'Setup: the phrase names a crossing and a rule.',
                'Now the crossing: the ureter passes BENEATH the uterine artery in the female (beneath the vas deferens in the male).',
                'So the rule: clamp or cut the vessel only after identifying the white ureteric cord beneath it.',
                'Check the consequence: ignoring the bridge vessel’s rider injures the ureter and leaks urine.',
                'Hence water (the ureter) runs under the bridge (the artery or vas) — identify the rider before tying.',
              ],
              answer: 'The ureter passes beneath the uterine artery (or vas deferens) — identify the cord beneath before clamping the bridge above.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Give the aorta’s three anterior unpaired branches with their vertebral levels.',
              solution: [
                'Setup: the branches climb the ladder, so pair each with its level.',
                'Now the foregut artery: the coeliac trunk, at T12.',
                'So the midgut artery: the superior mesenteric, at L1.',
                'Check the hindgut artery: the inferior mesenteric, at L3.',
                'Hence coeliac T12, SMA L1, IMA L3 — the gut’s three arteries at three levels.',
              ],
              answer: 'Coeliac trunk at T12, superior mesenteric at L1, inferior mesenteric at L3.',
            },
            {
              q: 'Where is the IVC formed and where does it pierce the diaphragm?',
              solution: [
                'Setup: the cava mirrors the aorta, so take its two ends.',
                'Now the formation: the common iliac veins join at L5.',
                'So the climb: right of the aorta, up the posterior wall.',
                'Check the piercing: through the diaphragm’s central tendon at T8.',
                'Hence formed at L5, piercing at T8 — the venous mirror of the arterial ladder.',
              ],
              answer: 'Formed at L5 by the common iliac veins; pierces the diaphragm at T8.',
            },
            {
              q: 'Name the diaphragm’s three openings and their levels.',
              solution: [
                'Setup: the ladder climbs 8 10 12, so assign each opening.',
                'Now the highest: the IVC at T8, through the central tendon.',
                'So the middle: the esophagus at T10, through the muscular part.',
                'Check the lowest: the aorta at T12, behind the crura.',
                'Hence cava T8, esophagus T10, aorta T12 — the 8 10 12 ladder.',
              ],
              answer: 'IVC at T8, esophagus at T10, aorta at T12.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A trauma patient is hypotensive with a front exam that finds nothing and a scrotal bruise appearing hours later. Explain the retroperitoneal room’s role.',
              solution: [
                'Setup: the room’s architecture explains both findings, so begin at the fusion.',
                'Now the architecture: retroperitoneal organs are fused to the posterior wall behind the parietal peritoneum.',
                'So the bleeding consequence: haemorrhage into the room is contained by the same fusion — it tamponades, swelling along the wall instead of flooding the greater sac.',
                'Check the front exam: the anterior wall stays soft and non-tender because the blood lies BEHIND the peritoneum — the exam cannot feel it.',
                'Check the spread: the collection tracks the wall’s fascial planes downward, which is why flank, groin or scrotal bruising can appear late.',
                'Hence a hidden retroperitoneal haematoma: contained, invisible to the front exam, announced late by bruising where the planes descend.',
              ],
              answer: 'Retroperitoneal blood is contained by the wall fusion, invisible to the front exam, and tracks the fascial planes to flank and scrotum — the room hides what it holds.',
            },
            {
              q: 'Why is the full bladder an abdominal organ again, and what rule does it price?',
              solution: [
                'Setup: the bladder’s address changes with filling, so trace the climb.',
                'Now the empty state: the bladder sits in the pelvis, behind the pubis, a pelvic organ covered by peritoneum only on its dome.',
                'So the filling state: as it distends it climbs above the pubic symphysis into the abdomen, its dome meeting the anterior wall directly.',
                'Check the surgical rule: a pelvic or lower abdominal incision on a full bladder cuts through its dome — so empty the bladder first (the catheter rule).',
                'Check the exam echo: the distended bladder is palpable and dull above the pubis — the retention finding.',
                'Hence filling makes the bladder abdominal again — which prices the empty-first rule of every pelvic approach.',
              ],
              answer: 'A full bladder climbs above the pubis and meets the anterior wall — an abdominal organ — so every pelvic incision empties it first.',
            },
            {
              q: 'A stone leaves the renal pelvis. Trace its likely stops and the pain map it writes.',
              solution: [
                'Setup: the stone descends the ureter’s ladder, so name the narrows in order.',
                'Now the first stop: the pelviureteric junction — loin pain, radiating as the pelvis distends.',
                'So the descent: down the 25 cm tube along the posterior wall; the pain follows the ureter’s course.',
                'Check the second stop: the pelvic brim crossing — iliac fossa pain as the stone hits the second narrow.',
                'Check the third: the vesicoureteric junction — bladder corner pain, frequency and urgency as it nears exit.',
                'Hence loin to iliac fossa to bladder corner — the colic’s march is the ladder’s 3 constrictions read as a timetable.',
              ],
              answer: 'The stone lodges at the PUJ (loin), the pelvic brim (iliac fossa) and the VUJ (bladder corner) — the ladder as a pain timetable.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Derive the 8 10 12 ladder from the structures’ pressures.',
              solution: [
                'Setup: height follows pressure and compliance, so compare the three passengers.',
                'Now the cava: low pressure, collapsible — it takes the highest, shortest opening (T8) through the central tendon so its column never crimps.',
                'So the esophagus: a muscular tube that must be squeezable — it pierces the muscular diaphragm at T10, where the crura can pinch it shut against reflux.',
                'Check the aorta: rigid, high pressure, never collapsible — it passes lowest (T12), behind the crura, where compression is harmless and the pulse is palpable.',
                'Check the hernia corollary: the muscular esophageal opening can widen — the sliding hiatus hernia’s door at 10.',
                'Hence 8 10 12 because the collapsible vein rides highest, the muscular tube takes the pinchable middle, and the rigid artery passes lowest.',
              ],
              answer: 'Height follows pressure: cava (collapsible) at 8, esophagus (muscular, pinchable) at 10, aorta (rigid) at 12.',
            },
            {
              q: 'Explain why the median lobe of the prostate produces bladder symptoms although the disease is prostatic.',
              solution: [
                'Setup: the answer must run from anatomy to symptom through one shared wall.',
                'Now the anatomy: the prostate sits below the bladder, and its classic 5 lobes include a median lobe lying directly beneath the trigone.',
                'So the enlargement: in benign prostatic hyperplasia the median lobe projects UPWARD into the bladder cavity.',
                'Check the trigone’s corner: the internal urethral orifice — the bladder’s outlet — is the corner the lobe crowds.',
                'Check the symptom chain: outlet obstruction yields hesitancy, weak stream, retention and the trabeculated bladder wall — all bladder behaviour from a prostatic cause.',
                'Hence the median lobe’s projection into the trigone converts prostatic disease into bladder symptoms — the lobe shares the bladder’s outlet corner.',
              ],
              answer: 'The median lobe projects into the trigone at the internal urethral orifice, so prostatic enlargement obstructs the bladder’s outlet — bladder symptoms, prostatic cause.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The trigone drawn: three corners that never wrinkle — the corner the median lobe crowds.',
                  svg: anat4CSol2({ aria: 'a bladder with the trigone triangle drawn showing two ureteric orifices above and the internal urethral orifice below' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A surgeon must expose the abdominal aorta. From the register alone, justify the lateral (flank) approach and name the retroperitoneal structures that guide the exposure.',
              solution: [
                'Setup: the approach follows the room’s architecture, so begin with the aorta’s address.',
                'Now the address: the aorta lies on the vertebral column left of the midline, retroperitoneal from T12 to L4 — no mesentery lifts it.',
                'So the front approach’s cost: opening the peritoneum from the front crosses bowel, the coeliac and mesenteric plexuses, and offers no plane to the vessel.',
                'Check the lateral logic: the flank approach enters the retroperitoneal room directly — the kidney (11 cm, hilum at L1) and its fascia are the guide, the ureter (25 cm, crossing the brim) is swept forward, and the aorta lies beyond.',
                'Check the ladder landmarks: the left renal vein crossing at L1 2 and the IMA at L3 name the clamping levels between T12 and L4.',
                'Hence the flank approach is the register read as a route: no sling means side access, and the kidney-ureter ladder is the exposure’s roadmap to the vessel between T12 and L4.',
              ],
              answer: 'No mesentery means no front lift: the flank enters the retroperitoneal room directly, guided by kidney and ureter to the aorta between T12 and L4.',
            },
            {
              q: 'Reconcile the two perineal pouches into one rule of urinary spread after bulbar urethral rupture, and say what limits the spread.',
              solution: [
                'Setup: the rupture is below the pelvic floor, so begin at the membrane that splits the pouches.',
                'Now the leak: urine escapes the bulbar urethra into the superficial pouch (below the perineal membrane).',
                'So the spread: it fills the superficial pouch, tracks around the scrotum and penis, and climbs the abdominal wall beneath Scarpa’s membranous fascia.',
                'Check the limits: the spread cannot pass the perineal membrane upward into the deep pouch, and it stops where Scarpa fuses to the thigh’s fascia lata and the scrotal attachments.',
                'Check the deep pouch contrast: only a rupture ABOVE the membrane (membranous urethra) floods the deep pouch and the retroperitoneum-adjacent pelvic spaces.',
                'Hence one rule: the membrane and Scarpa decide the map — superficial leaks paint the wall they can climb and stop where the fasciae fuse; deep leaks flood the pelvis instead.',
              ],
              answer: 'Superficial-pouch urine climbs under Scarpa to the abdominal wall, stopped by the membrane above and the fascial fusions below; a membranous-urethral rupture floods deep instead.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The floor above the pouches: the puborectalis sling holding the anorectal angle — the level a superficial leak cannot cross.',
                  svg: anat4CSol3({ aria: 'a diagram of the rectum and anal canal with the puborectalis sling hooking forward and the anorectal angle marked' }),
                },
              ],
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
          q: 'Which of these organs is NOT retroperitoneal?',
          options: [
            'the tail of the pancreas',
            'the kidneys',
            'the ascending colon',
            'the second part of the duodenum',
            'the suprarenal glands',
          ],
          answer: 0,
          explain:
            'SAD PUCKER includes the pancreas EXCEPT the tail — the tail escapes into the splenic mesentery and stays intraperitoneal: option (a). Why each wrong option fails: (b) the kidneys are born retroperitoneal; (c) the ascending colon is secondarily fixed; (d) the duodenum’s second to fourth parts are fused in the pancreatic bed; (e) the suprarenals cap the kidneys on the posterior wall. Only (a) names the register’s declared exception.',
        },
        {
          q: 'The ureter’s second constriction sits at:',
          options: [
            'the pelviureteric junction',
            'the vesicoureteric junction',
            'the pelvic brim crossing over the common iliac bifurcation',
            'the ureteric orifice inside the bladder',
            'the hilum of the kidney',
          ],
          answer: 2,
          explain:
            'The ladder narrows 3 times, and the second narrow is the pelvic-brim crossing over the common iliac bifurcation: option (c). Why each wrong option fails: (a) is the first constriction; (b) is the third, where the tube passes through the bladder wall; (d) the ureteric orifice is the VUJ’s intravesical end, not a separate second narrow; (e) the hilum is where the ureter begins, above the first narrow. Only (c) places the middle narrow at the brim — the site of iliac-fossa colic.',
        },
        {
          q: 'The aorta bifurcates at:',
          options: [
            'T12',
            'L4',
            'L1',
            'L3',
            'L5',
          ],
          answer: 1,
          explain:
            'The aorta enters the abdomen at T12 and bifurcates into the common iliac arteries at L4: option (b). Why each wrong option fails: (a) T12 is the aortic hiatus, not the bifurcation; (c) L1 is the SMA’s level; (d) L3 is the IMA’s level; (e) L5 is where the IVC is formed. Only (b) names the ladder’s arterial end — the level the umbilicus marks in a supine adult.',
        },
        {
          q: 'The diaphragm’s openings, in climbing order 8 10 12, carry respectively:',
          options: [
            'aorta, esophagus, IVC',
            'esophagus, IVC, aorta',
            'IVC, esophagus, aorta',
            'IVC, aorta, esophagus',
            'esophagus, aorta, IVC',
          ],
          answer: 2,
          explain:
            'The ladder is 8 10 12 for cava, esophagus, aorta: the collapsible cava highest at T8, the muscular esophagus at T10, the rigid aorta lowest at T12: option (c). Why each wrong option fails: (a) inverts the ladder; (b) puts the esophagus highest, which would let the crura pinch the cava; (d) swaps the esophagus and aorta — the rigid artery does not need the muscular pinch; (e) reverses everything. Only (c) follows the pressure logic: vein, tube, artery.',
        },
        {
          q: 'The pudendal nerve runs in Alcock’s canal with roots:',
          options: [
            'L1 to L3',
            'L4 to S1',
            'S4 to S5',
            'L5 to S2',
            'S2 to S4',
          ],
          answer: 4,
          explain:
            'The pudendal nerve is S2 to S4: it hooks the ischial spine and runs in Alcock’s (pudendal) canal to supply the pelvic floor, the sphincters and the perineal sensation: option (e). Why each wrong option fails: (a) to (b) L1 to S1 are lumbar plexus and upper sacral territories of the leg, not the perineum; (c) S4 to S5 misses the triad’s top segments and the sacral reflexes; (d) L5 to S2 misses both the pudendal’s bottom and its reflex afferents. Only (e) matches the block landmark at the spine and the sacral reflex segments.',
        },
      ],
    },
  ],
}
