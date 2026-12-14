import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 4 "The Abdomen and the Pelvis" (CLOSED COMPLETE by the
 * EXAM-GAP LANE run 22, the 555249 fire, 2026-12-15 — the ALL-SUBJECTS
 * rotation slot 8 SKIP -> fallback slot 3, the anatomy book's fourth exam-gap
 * chapter; the whole chapter as a four-seat swarm — every seat authored by
 * the ORCHESTRATOR after six empty seat deaths rode the gateway wall, the
 * runs 5/6/7/14 precedent).
 *
 * The four seats: 4.1 'The Wall and the Hernia Craft' (anat401 — 76/76,
 * 6,156 words, 7 body + 5 solution figures; the 6 layer stack, the sheath's
 * sunset at the arcuate line, the 4 cm canal with 4 named walls, the cord's
 * 3 coats and the 3 3 2 1 census, the hernia geography against the inferior
 * epigastric referee); 4.2 'The Peritoneal Reflections Named' (anat402 —
 * 85/85, 6,009 words, 5 + 3 figures; the 2 sacs and the foramen's 4
 * boundaries, the portal triad and the Pringle honesty, the 15 cm root to
 * 6 m fan, the 4 subphrenic spaces with Morison's supine pool, the organ
 * censuses from Couinaud 8 to the spleen's 1 3 5 7 9 11); 4.3 'The
 * Retroperitoneal Register Held' (anat403 — 82/82, 6,014 words, 4 + 3
 * figures; SAD PUCKER's 9, the 11 cm kidneys at L1, the ureter's 25 cm
 * ladder of 3 narrows, the aorta T12->L4 with coeliac/SMA/IMA, the 8 10 12
 * diaphragm ladder, the pelvic floor's 3 sling parts, the 2 pouches and
 * Alcock's canal); 4.4 'The Femoral Triangle and the Lower-Limb Core'
 * (anat404 — 77/77, 6,014 words, 5 + 3 figures; NAVEL lateral to medial,
 * the sheath's 3 compartments with the nerve outside, the 1.25 cm canal and
 * its 4 rigid ring borders, Hunter's 4 riders, the saphenous vein's 5
 * tributaries and the anterior-malleolus cutdown, the sciatic below
 * piriformis and the popliteal diamond).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch04-wip/pin_check_anat401.py
 * (101/101 GREEN) pins every number the chapter prints and the four quiz
 * keys ([1,4,0,1,2] / [2,1,4,2,0] / [0,2,1,2,4] / [3,0,1,0,4]) as pairwise
 * distinct and library-fresh against the live all-book census (the
 * NEAR-PERMUTATION class — the pool exhausted at 552 live keys). Engine law
 * held: verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (anat4A..anat4D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */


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


export const chapter4: Chapter = {
  number: 4,
  slug: 'abdomen-pelvis',
  title: 'The Abdomen and the Pelvis',
  summary:
    'The trunk\u2019s register: the anterior abdominal wall\u2019s layers-and-rectus sheath (the surgical plane honesty); the inguinal canal with the hernia\u2019s anatomy (the indirect-and-direct distinction priced as the craft it is); the peritoneum\u2019s reflections (the greater-and-lesser sacs, the mesenteries and the subphrenic spaces); the GI viscera by region (the stomach\u2019s parts-and-nerve supply, the duodenum\u2019s C-loop, the liver\u2019s segments-and-Couinaud honesty, the biliary tree\u2019s Calot triangle, the pancreas, the spleen\u2019s ribs-shielded honesty); the retroperitoneal register (the kidneys-and-ureters, the aorta\u2019s IVC divisions); the pelvis (the pelvic diaphragm, the bladder\u2019s prostate relations, the female-and-male pelvic organs with the perineal pouches); and the lower limb\u2019s clinical core (the femoral triangle, the great saphenous vein, the sciatic nerve\u2019s honesty).',
  status: 'complete',
  lessons: [lessonAnat401, lessonAnat402, lessonAnat403, lessonAnat404],
}
