import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 6 "The Neuroanatomy Core" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 44, 2026-12-23 — the ALL-SUBJECTS
 * rotation slot 3: medical-sciences; the whole chapter as a FOUR-seat
 * swarm, one lesson per seat, on the ch.1-ch.5 shape).
 *
 * The four seats: 6.1 'The Cord's Tracts with the Hemisection Receipt'
 * (anat601 — 85/85; 8,194 words, 4 + 3 figures; 31 segments = 8+12+5+5+1,
 * the conus at L1-L2 with the cauda equina below, the DCML ladder with
 * its sensory decussation in the caudal medulla, the spinothalamic
 * ladder with the 1-2-segment anterior-white-commissure crossing, the
 * corticospinal ladder with ~1 million pyramid fibers (700,000 small at
 * 1-4 um = the 70% share) and ~85% crossing in the pyramidal decussation
 * (Last's 75-90 LIVE range), and the Brown-Sequard receipt — the six
 * pinned signs R/R/R/L/R/L of a right T10 hemisection); 6.2 'The
 * Brainstem's Levels Named' (anat602 — 77/77; 7,615 words, 4 + 3; the
 * three levels with the 2/4/4 CN-exit census (III+IV midbrain, V-VIII
 * pons, IX-XII medulla — 10 brainstem nerves, I+II forebrain), the IV
 * uniqueness law (the only dorsal exit, decussating), the nuclei's
 * floor positions (superior/inferior colliculus levels, the trigones),
 * the substantia nigra's 80% law, and the 4th-ventricle floor);
 * 6.3 'The Language Areas' Honesty' (anat603 — 82/82; 7,203 words,
 * 4 + 3; Broca BA 44+45, Wernicke BA 22, the 95% left-dominance, the
 * arcuate fasciculus' arch, and the four-register aphasia census with
 * conduction's repetition-alone loss); 6.4 'The Circle and the Stroke
 * Register Priced Straight' (anat604 — 77/77; 7,937 words, 4 + 3; the
 * nine-vessel circle (2 ACA + ACOMM + 2 ICA + 2 PCOMM + 2 PCA), the
 * ~1/3 classic-configuration honesty, the territory register (ACA
 * leg>arm, MCA face+arm>leg the commonest, PCA homonymous hemianopia),
 * the Wallenberg receipt, and the CSF arithmetic 0.35 mL/min x 1440 =
 * ~500 mL/day in a ~150 mL stock = ~3.3 renewals with the hydrocephalus
 * consequence).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch06-wip/pin_check_anat601.py
 * (47/47 ALL GREEN, pre-prose) pins every number the chapter prints;
 * the four quiz keys [1,2,2,3,4] / [1,2,3,3,4] / [3,2,1,0,0] /
 * [4,3,2,2,1] are pairwise distinct, distinct from the book's existing
 * twenty-one (25 whole-book keys), and library-fresh against the live
 * census (quiz-block bank AND the strict sliding 5-tuple bar). Engine
 * law held: all four engines green before assembly. The shipped lesson
 * objects are byte-pass-through from the parts (the seats used disjoint
 * helper prefixes a61/a62/a63/a64).
 */


/* ================================================================
   ANATOMY 6.1 · The Cord’s Tracts with the Hemisection Receipt — seat A
   Vivid palette + svg helpers, all prefixed a61 / f61 (collision-safe).
   The cord read as wiring: 31 segments, three tract ladders, and the
   six-sign Brown-Séquard receipt priced at a right T10 hemisection.
   ================================================================ */

const a61 = {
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

const a61FONT = 'system-ui, sans-serif'

function f61Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a61FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a61.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f61Txt(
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
  const fill = opts.fill ?? a61.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f61Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f61Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f61Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function f61Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f61Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f61Rrect(x, y - 15, wBox, 22, 11, a61.tintB, color, 1.4) +
    f61Txt(x + wBox / 2, y, s, { size: 11.5, fill: a61.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function f61Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the dorsal column ladder: fine touch climbs uncrossed, then crosses in the medulla', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 40, 180, 44, 10, a61.tintA, a61.structure, 1.8))
  p.push(f61Txt(190, 62, 'S1 · the sensory cortex', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 76, 'where the map is read out', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 104, 190, 88, a61.teal, 2))
  p.push(f61Rrect(100, 108, 180, 56, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(190, 130, 'VPL thalamus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 148, 'the thalamic gate', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 184, 190, 168, a61.teal, 2))
  p.push(f61Rrect(100, 188, 180, 56, 10, a61.tintB, a61.teal, 1.8))
  p.push(f61Txt(190, 210, 'medial lemniscus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 228, 'crossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(150, 350, 250, 252, a61.accent, 2.2))
  p.push(f61Arrow(230, 350, 130, 252, a61.accent, 2.2))
  p.push(f61Txt(40, 282, 'internal arcuate fibers', { size: 10, fill: a61.ink }))
  p.push(f61Txt(40, 298, 'the sensory decussation', { size: 10, fill: a61.accent, bold: true }))
  p.push(f61Rrect(100, 354, 180, 64, 10, a61.paper, a61.accent, 1.8))
  p.push(f61Txt(190, 376, 'CAUDAL MEDULLA', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 394, 'nucleus gracilis · nucleus cuneatus', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(190, 408, 'the first relay', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 438, 190, 422, a61.structure, 2))
  p.push(f61Rrect(100, 442, 180, 56, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(190, 464, 'dorsal column', { size: 11, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 480, 'uncrossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(190, 492, 'the map upside down inside', { size: 9, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 518, 190, 502, a61.structure, 2))
  p.push(f61Rrect(100, 522, 180, 30, 8, a61.tintA, a61.conn, 1.6))
  p.push(f61Txt(190, 542, 'the receptor · skin, joint, spindle', { size: 9, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Rrect(380, 40, 420, 190, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(400, 64, 'first order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 80, 'receptor to the medulla — no synapse on the way up', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 104, 'second order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 120, 'medulla to the VPL — the internal arcuate fibers', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 136, 'cross here, and the medial lemniscus is born', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 160, 'third order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 176, 'VPL to S1 — the map read out on the cortex', { size: 10, fill: a61.ink }))
  p.push(f61Line(400, 196, 780, 196, a61.sep, 1.4))
  p.push(f61Txt(400, 216, 'the columns’ map is upside down: sacral midline, cervical lateral', { size: 10, fill: a61.tealInk }))
  p.push(f61Rrect(380, 250, 420, 96, 10, a61.tintB, a61.warn, 1.8))
  p.push(f61Txt(400, 274, 'why a cord cut prices its DCML loss on its own side:', { size: 10.5, fill: a61.warn, bold: true }))
  p.push(f61Txt(400, 294, 'the crossing sits in the caudal medulla — above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 310, 'cord level, so the cut meets fibers still uncrossed', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 328, 'the loss falls ipsilateral, below the lesion', { size: 10, fill: a61.ink }))
  p.push(f61Rrect(380, 366, 420, 60, 8, a61.tintA, a61.teal, 1.6))
  p.push(f61Txt(590, 390, 'sacral midline · lumbar · thoracic · cervical lateral', { size: 10.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(590, 410, 'the map stands on its head in the dorsal columns', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(380, 446, 420, 34, 8, a61.structure, a61.structure, 1.4))
  p.push(f61Txt(590, 468, 'fine touch · vibration · proprioception', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 516, 'the ladder runs: receptor → dorsal column → medulla relay →', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(400, 532, 'cross → medial lemniscus → VPL → S1', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig2(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the spinothalamic ladder: the crossing rides 1–2 segments above the entry', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 62, 180, 56, 10, a61.tintA, a61.structure, 1.8))
  p.push(f61Txt(190, 86, 'S1 · the sensory cortex', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 104, 'pain and temperature read out', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 138, 190, 122, a61.teal, 2))
  p.push(f61Rrect(100, 142, 180, 56, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(190, 164, 'VPL thalamus', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 182, 'the thalamic gate', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 218, 190, 202, a61.teal, 2))
  p.push(f61Rrect(100, 222, 180, 56, 10, a61.tintB, a61.accent, 1.8))
  p.push(f61Txt(190, 244, 'spinothalamic tract', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 262, 'crossed, climbing', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(150, 330, 250, 284, a61.accent, 2.2))
  p.push(f61Arrow(230, 330, 130, 284, a61.accent, 2.2))
  p.push(f61Txt(40, 306, 'anterior white commissure', { size: 10, fill: a61.accent, bold: true }))
  p.push(f61Line(190, 372, 190, 338, a61.conn, 1.6, '5 4'))
  p.push(f61Txt(250, 346, 'climbs 1–2 segments', { size: 9.5, fill: a61.conn }))
  p.push(f61Txt(250, 362, 'before it crosses', { size: 9.5, fill: a61.conn }))
  p.push(f61Rrect(100, 396, 180, 56, 10, a61.paper, a61.conn, 1.8))
  p.push(f61Txt(190, 420, 'dorsal horn', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 438, 'the second order neuron lives here', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Arrow(190, 472, 190, 458, a61.conn, 2))
  p.push(f61Rrect(100, 476, 180, 36, 8, a61.tintA, a61.conn, 1.6))
  p.push(f61Txt(190, 498, 'the nociceptor · free nerve ending', { size: 9, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Rrect(380, 40, 420, 176, 10, a61.paper, a61.structure, 1.8))
  p.push(f61Txt(400, 64, 'first order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 80, 'nociceptor to the dorsal horn — the bare entry line', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 104, 'second order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 120, 'the dorsal horn’s own neuron; its axon climbs 1–2 segments', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 136, 'and crosses in the anterior white commissure', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 160, 'third order', { size: 11, fill: a61.teal, bold: true }))
  p.push(f61Txt(400, 176, 'VPL to S1 — pain and temperature read out', { size: 10, fill: a61.ink }))
  p.push(f61Line(400, 196, 780, 196, a61.sep, 1.4))
  p.push(f61Rrect(380, 236, 420, 112, 10, a61.tintA, a61.accent, 1.8))
  p.push(f61Txt(590, 260, 'THE 1–2 SEGMENT OFFSET', { size: 12, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 284, 'the entries 1–2 segments below a cord cut are still', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 300, 'uncrossed where the knife falls — so the contralateral', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 316, 'pain loss begins 1–2 segments below the level', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 332, 'a right T10 cut → left loss from about T12 down', { size: 10, fill: a61.ink, bold: true }))
  p.push(f61Rrect(380, 368, 420, 76, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(590, 390, 'the two ladders cross at different addresses', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(400, 410, 'DCML crosses once, in the caudal medulla — above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 426, 'cord level; the STT crosses per entry, on the climb', { size: 10, fill: a61.ink }))
  p.push(f61Txt(400, 474, 'crude touch rides the same ladder', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(400, 490, 'the receipt’s contralateral half is this ladder’s doing', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig3(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(f61Txt(410, 26, 'the corticospinal highway: 85% swap sides at the pyramidal decussation', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(100, 40, 180, 44, 10, a61.tintA, a61.conn, 1.8))
  p.push(f61Txt(190, 62, 'motor cortex', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 76, 'the plan is written here', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 88, 190, 104, a61.conn, 2))
  p.push(f61Rrect(100, 108, 180, 44, 10, a61.paper, a61.conn, 1.8))
  p.push(f61Txt(190, 130, 'internal capsule', { size: 11, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 144, 'compact descent', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 156, 190, 172, a61.conn, 2))
  p.push(f61Rrect(100, 176, 180, 44, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(190, 198, 'crus of the midbrain', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 212, 'still uncrossed', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 224, 190, 240, a61.conn, 2))
  p.push(f61Rrect(100, 244, 180, 44, 10, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(190, 266, 'through the pons', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 280, 'bundled, scattered', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Arrow(190, 292, 190, 308, a61.conn, 2))
  p.push(f61Rrect(100, 312, 180, 56, 10, a61.tintB, a61.conn, 1.8))
  p.push(f61Txt(190, 334, 'the pyramid', { size: 11, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(190, 352, '1 million fibers per side', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Arrow(190, 372, 190, 388, a61.conn, 2))
  p.push(f61Arrow(150, 392, 250, 452, a61.accent, 2.4))
  p.push(f61Arrow(230, 392, 130, 452, a61.accent, 2.4))
  p.push(f61Txt(260, 410, 'the pyramidal decussation', { size: 11, fill: a61.accent, bold: true }))
  p.push(f61Rrect(60, 462, 220, 56, 10, a61.paper, a61.accent, 2))
  p.push(f61Txt(170, 484, 'lateral corticospinal tract', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(170, 500, 'crossed · 85%', { size: 10.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Rrect(320, 462, 220, 56, 10, a61.tintB, a61.conn, 1.6))
  p.push(f61Txt(430, 484, 'anterior corticospinal tract', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(430, 500, 'uncrossed · 15%', { size: 10.5, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Rrect(560, 40, 240, 170, 10, a61.tintA, a61.accent, 1.8))
  p.push(f61Txt(680, 64, 'THE PYRAMID CENSUS', { size: 12, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(580, 92, '1 million fibers per pyramid', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 112, '700,000 small myelinated', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 132, 'running 1–4 µm', { size: 10.5, fill: a61.ink }))
  p.push(f61Txt(580, 156, 'the small share: 70%', { size: 11, fill: a61.accent, bold: true }))
  p.push(f61Txt(580, 176, 'the rest run thicker, faster', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Rrect(560, 230, 240, 96, 10, a61.paper, a61.teal, 1.8))
  p.push(f61Txt(680, 254, 'LAST’S LIVE RANGE', { size: 11.5, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(680, 278, '75 to 90% cross', { size: 11, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(680, 296, 'the lesson pins 85%', { size: 11, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(680, 314, 'a live range: people vary', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(560, 346, 240, 96, 10, a61.tintB, a61.structure, 1.6))
  p.push(f61Txt(680, 370, 'why the receipt is ipsilateral', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(580, 392, 'the crossing sits above every', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 408, 'cord level — a cord cut meets', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 424, 'uncrossed fibers on their own side', { size: 10, fill: a61.ink }))
  p.push(f61Txt(580, 478, 'the uncrossed 15% form the anterior tract', { size: 9.5, fill: a61.tealInk }))
  p.push(f61Txt(580, 494, 'they cross segmentally at their targets', { size: 9.5, fill: a61.tealInk }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Fig4(o: { aria: string }): string {
  const W = 860
  const H = 560
  const p: string[] = []
  p.push(f61Txt(430, 26, 'the hemisection receipt: a right T10 cut and its six signs', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(466, 36, 378, 470, 10, a61.paper, a61.sep, 1.4))
  p.push(f61Txt(655, 58, 'THE SIX SIGN RECEIPT', { size: 13, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(655, 78, 'a right T10 hemisection', { size: 10.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(`<ellipse cx="180" cy="300" rx="120" ry="220" fill="${a61.paper}" stroke="${a61.structure}" stroke-width="2.2"/>`)
  p.push(`<polygon points="180,240 232,262 252,300 230,352 200,335 190,300 200,268" fill="${a61.tintB}" stroke="${a61.tealInk}" stroke-width="1.5"/>`)
  p.push(`<polygon points="180,240 128,262 108,300 130,352 160,335 170,300 160,268" fill="${a61.tintB}" stroke="${a61.tealInk}" stroke-width="1.5"/>`)
  p.push(`<rect x="180" y="85" width="118" height="430" fill="${a61.warn}" fill-opacity="0.10"/>`)
  p.push(f61Line(180, 88, 180, 512, a61.warn, 1.8, '6 4'))
  p.push(f61Line(240, 118, 282, 158, a61.warn, 2.2))
  p.push(f61Line(282, 118, 240, 158, a61.warn, 2.2))
  p.push(f61Rrect(224, 92, 26, 22, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(237, 107, 'R', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(110, 92, 26, 22, 6, a61.teal, a61.teal, 1.4))
  p.push(f61Txt(123, 107, 'L', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(180, 546, 'the cord in section at T10 · the right half cut', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Rrect(196, 165, 64, 24, 5, a61.white, a61.teal, 1.6))
  p.push(f61Txt(228, 181, 'DCML', { size: 10, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 177, 300, 150, a61.ink, 1.2))
  p.push(f61Txt(306, 148, 'dorsal column lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 164, 'vibration · proprioception', { size: 9, fill: a61.tealInk }))
  p.push(f61Rrect(196, 300, 64, 24, 5, a61.white, a61.structure, 1.6))
  p.push(f61Txt(228, 316, 'CST', { size: 10, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 312, 300, 300, a61.ink, 1.2))
  p.push(f61Txt(306, 298, 'lateral CST lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 314, 'voluntary motor', { size: 9, fill: a61.tealInk }))
  p.push(f61Rrect(196, 420, 64, 24, 5, a61.white, a61.accent, 1.6))
  p.push(f61Txt(228, 436, 'STT', { size: 10, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Line(260, 432, 300, 440, a61.ink, 1.2))
  p.push(f61Txt(306, 438, 'spinothalamic lane', { size: 10, fill: a61.ink }))
  p.push(f61Txt(306, 454, 'pain · temperature', { size: 9, fill: a61.tealInk }))
  const rows: { sign: string; why: string; side: 'right' | 'left' }[] = [
    { sign: 'spastic UMN paresis below the cut', why: 'the lateral corticospinal line, crossed above', side: 'right' },
    { sign: 'vibration, proprioception, fine touch lost below', why: 'the dorsal column lane, crossed above', side: 'right' },
    { sign: 'segmental LMN sign at the level', why: 'the hemised segments — root and horn cut', side: 'right' },
    { sign: 'pain and temperature lost from about T12 down', why: 'the spinothalamic lane, crossing 1–2 above entry', side: 'left' },
    { sign: 'band of complete loss at the lesioned segments', why: 'all three lanes cut at once', side: 'right' },
    { sign: 'motor and special sense kept on the untouched half', why: 'the left half keeps its lanes', side: 'left' },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 96 + i * 56
    const r = rows[i]
    const sideColor = r.side === 'right' ? a61.warn : a61.teal
    p.push(f61Rrect(470, y, 370, 48, 6, a61.paper, a61.tealInk, 1.4))
    p.push(f61Rrect(480, y + 8, 30, 32, 6, sideColor, sideColor, 1.4))
    p.push(f61Txt(495, y + 29, r.side === 'right' ? 'R' : 'L', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
    p.push(f61Txt(524, y + 20, r.sign, { size: 10, fill: a61.ink, bold: true }))
    p.push(f61Txt(524, y + 36, r.why, { size: 9, fill: a61.tealInk }))
    p.push(f61Txt(830, y + 28, r.side, { size: 10.5, fill: sideColor, anchor: 'end', bold: true }))
  }
  p.push(f61Txt(655, 456, 'the sides read: right, right, right, left, right, left', { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(655, 474, 'two lanes crossed above price their loss on the cut side', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(655, 492, 'the spinothalamic lane prices its loss on the other side', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol1(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the segment census: 8 + 12 + 5 + 5 + 1 = 31', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(142.6, 60, 'cervical · 8', { size: 9.5, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(349, 60, 'thoracic · 12', { size: 9.5, fill: a61.structure, anchor: 'middle', bold: true }))
  p.push(f61Txt(524.5, 60, 'lumbar · 5', { size: 9.5, fill: a61.conn, anchor: 'middle', bold: true }))
  p.push(f61Txt(627.7, 60, 'sacral · 5', { size: 9.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(689.7, 60, 'Co · 1', { size: 9.5, fill: a61.warn, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 70, 165.2, 80, 0, a61.teal, a61.paper, 1.4))
  p.push(f61Rrect(225.2, 70, 247.7, 80, 0, a61.structure, a61.paper, 1.4))
  p.push(f61Rrect(472.9, 70, 103.2, 80, 0, a61.conn, a61.paper, 1.4))
  p.push(f61Rrect(576.1, 70, 103.3, 80, 0, a61.accent, a61.paper, 1.4))
  p.push(f61Rrect(679.4, 70, 20.6, 80, 0, a61.warn, a61.paper, 1.4))
  p.push(f61Txt(142.6, 118, '8', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(349, 118, '12', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(524.5, 118, '5', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(627.7, 118, '5', { size: 13, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 190, '8 + 12 + 5 + 5 + 1 = 31', { size: 13, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 220, 640, 90, 10, a61.tintA, a61.teal, 1.6))
  p.push(f61Txt(380, 246, 'the cord itself ends at L1–L2 — the conus medullaris', { size: 11, fill: a61.teal, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 268, 'below it the cauda equina: the lumbar cistern holds moving roots', { size: 10, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 288, 'a needle at L3/L4 meets roots that drift aside, not cord', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 340, 'why the cord is shorter than the column: the vertebrae keep', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 356, 'growing after the cord finishes — the roots stretch to reach', { size: 9.5, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(380, 372, 'their exits, and the sacral segments climb to lumbar levels', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol2(o: { aria: string }): string {
  const W = 760
  const H = 470
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the side model strip: a right T10 hemisection', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Rrect(112, 48, 56, 22, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(140, 63, 'T10 CUT', { size: 9.5, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Line(140, 60, 140, 380, a61.warn, 1.8, '6 4'))
  p.push(f61Rrect(60, 90, 560, 60, 8, a61.paper, a61.teal, 1.6))
  p.push(f61Txt(76, 112, 'dorsal column lane', { size: 10.5, fill: a61.teal, bold: true }))
  p.push(f61Txt(76, 130, 'crossed above — in the caudal medulla', { size: 9.5, fill: a61.ink }))
  p.push(f61Rrect(500, 104, 100, 32, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(550, 124, 'right', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 180, 560, 60, 8, a61.paper, a61.structure, 1.6))
  p.push(f61Txt(76, 202, 'lateral corticospinal lane', { size: 10.5, fill: a61.structure, bold: true }))
  p.push(f61Txt(76, 220, 'crossed above — at the pyramidal decussation', { size: 9.5, fill: a61.ink }))
  p.push(f61Rrect(500, 194, 100, 32, 6, a61.warn, a61.warn, 1.4))
  p.push(f61Txt(550, 214, 'right', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 270, 560, 60, 8, a61.paper, a61.accent, 1.6))
  p.push(f61Txt(76, 292, 'spinothalamic lane', { size: 10.5, fill: a61.accent, bold: true }))
  p.push(f61Txt(76, 310, 'crossed 1–2 segments above entry — below the cut', { size: 9.5, fill: a61.ink }))
  p.push(f61Txt(76, 324, 'the loss starts 1–2 segments down — from about T12', { size: 9, fill: a61.conn }))
  p.push(f61Rrect(500, 284, 100, 32, 6, a61.teal, a61.teal, 1.4))
  p.push(f61Txt(550, 304, 'left', { size: 11, fill: a61.white, anchor: 'middle', bold: true }))
  p.push(f61Rrect(60, 360, 560, 44, 8, a61.tintB, a61.tealInk, 1.4))
  p.push(f61Txt(340, 378, 'the untouched half keeps motor + fine touch + proprioception', { size: 10, fill: a61.ink, anchor: 'middle' }))
  p.push(f61Txt(340, 396, 'the receipt reads: right, right, right, left, right, left', { size: 10.5, fill: a61.accent, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 434, 'ask of every lane one question: did it decussate above the cut?', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 452, 'yes → ipsilateral · no → contralateral', { size: 10, fill: a61.ink, anchor: 'middle', bold: true }))
  return f61Svg(W, H, o.aria, p.join(''))
}

function f61Sol3(o: { aria: string }): string {
  const W = 760
  const H = 420
  const p: string[] = []
  p.push(f61Txt(380, 26, 'the tract ladder mini: entry, crossing, side', { size: 13.5, fill: a61.ink, anchor: 'middle', bold: true }))
  const rows: { tag: string; cross: string; note: string; side: string; color: string }[] = [
    { tag: 'DCML', cross: 'crosses in the caudal medulla', note: 'above every cord level', side: 'ipsilateral', color: a61.teal },
    { tag: 'lateral CST', cross: 'crosses at the pyramidal decussation', note: 'above every cord level', side: 'ipsilateral', color: a61.structure },
    { tag: 'STT', cross: 'crosses in the anterior white commissure', note: '1–2 segments above its entry', side: 'contralateral', color: a61.accent },
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 70 + i * 80
    const r = rows[i]
    p.push(f61Rrect(60, y, 640, 60, 8, a61.paper, r.color, 1.6))
    p.push(f61Rrect(76, y + 16, 150, 28, 6, a61.tintA, r.color, 1.4))
    p.push(f61Txt(151, y + 35, r.tag, { size: 10.5, fill: a61.ink, anchor: 'middle', bold: true }))
    p.push(f61Txt(250, y + 28, r.cross, { size: 10, fill: a61.ink }))
    p.push(f61Txt(250, y + 46, r.note, { size: 9.5, fill: a61.tealInk }))
    p.push(f61Rrect(560, y + 14, 120, 32, 6, r.side === 'ipsilateral' ? a61.warn : a61.teal, a61.paper, 1.4))
    p.push(f61Txt(620, y + 35, r.side, { size: 10.5, fill: a61.white, anchor: 'middle', bold: true }))
  }
  p.push(f61Txt(380, 340, 'the side model: right cut → DCML right · lateral CST right · STT left', { size: 10, fill: a61.ink, anchor: 'middle', bold: true }))
  p.push(f61Txt(380, 362, 'the receipt at T10 prices six signs from three lanes', { size: 10, fill: a61.tealInk, anchor: 'middle' }))
  p.push(f61Txt(380, 382, 'the at level band and the spared half close the census', { size: 9.5, fill: a61.tealInk, anchor: 'middle' }))
  return f61Svg(W, H, o.aria, p.join(''))
}


/* ================================================================
   ANATOMY 6.2 · The Brainstem’s Levels Named — seat B
   Vivid palette + svg helpers, all prefixed anat62 (collision-safe).
   The brainstem read as 3 levels, 10 cranial-nerve exits, every
   nucleus seated by the floor-of-the-CSF-space rule of thumb.
   ================================================================ */

const anat62PAL = {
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

const anat62FONT = 'system-ui, sans-serif'

function anat62Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat62FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat62PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat62Txt(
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
  const fill = opts.fill ?? anat62PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat62Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat62Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat62Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat62Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat62Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat62Rrect(x, y - 15, wBox, 22, 11, anat62PAL.tintB, color, 1.4) +
    anat62Txt(x + wBox / 2, y, s, { size: 11.5, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat62Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the brainstem’s panorama: 3 levels, 10 exits, the census 2 + 4 + 4', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(300, 50, 220, 84, 10, anat62PAL.tintA, anat62PAL.teal, 1.8))
  p.push(anat62Txt(410, 76, 'MIDBRAIN', { size: 12, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 96, '2 exits · III · IV', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 116, 'the aqueduct behind, the crura ahead', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(560, 64, 5, anat62PAL.teal))
  p.push(anat62Txt(576, 68, 'III · ventral, from the medial crus', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 96, 5, anat62PAL.accent))
  p.push(anat62Txt(576, 100, 'IV · dorsal, under the inferior colliculus', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(576, 118, 'the only dorsal exit · and it decussates', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Rrect(250, 154, 320, 112, 10, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(410, 180, 'PONS', { size: 12, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 200, '4 exits · V · VI · VII · VIII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 220, 'the transverse bulge; the floor behind', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 238, 'the superior medullary velum above', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(600, 166, 5, anat62PAL.structure))
  p.push(anat62Txt(614, 170, 'V · lateral, mid pons', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(600, 192, 5, anat62PAL.mid))
  p.push(anat62Txt(614, 196, 'VI · between pons and pyramid', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(600, 218, 5, anat62PAL.accent))
  p.push(anat62Txt(614, 222, 'VII · VIII · lateral at the junction', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Rrect(280, 286, 260, 130, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(410, 312, 'MEDULLA', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 332, '4 exits · IX · X · XI · XII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 352, 'pyramids ventrally, olive beside', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 370, 'the great crossing below', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Dot(560, 300, 5, anat62PAL.conn))
  p.push(anat62Txt(574, 304, 'IX · X · lateral to the olive', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 326, 5, anat62PAL.mid))
  p.push(anat62Txt(574, 330, 'XI · behind, then out', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(560, 352, 5, anat62PAL.accent))
  p.push(anat62Txt(574, 356, 'XII · between pyramid and olive', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Txt(288, 92, 'tectum · 4 colliculi', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(238, 214, 'pontine nuclei', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(238, 232, 'middle cerebellar peduncle', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(268, 340, 'gracile + cuneate tubercles', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(268, 358, 'the 4th ventricle’s floor', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Rrect(250, 448, 320, 40, 8, anat62PAL.tintB, anat62PAL.accent, 1.8))
  p.push(anat62Txt(410, 473, '2 + 4 + 4 = 10 brainstem nerves', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(410, 516, 'I and II are the forebrain nerves; III to XII plug in here', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 540, 'the levels named: midbrain, pons, medulla — the exits priced at each', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the midbrain in section: the substantia nigra strip and the 80% law', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 60, 340, 390, 12, anat62PAL.paper, anat62PAL.structure, 2))
  p.push(anat62Rrect(96, 76, 292, 58, 8, anat62PAL.paper, anat62PAL.teal, 1.6))
  p.push(anat62Txt(112, 110, 'TECTUM · the superior colliculus', { size: 11, fill: anat62PAL.teal, bold: true }))
  p.push(`<circle cx="242" cy="152" r="15" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(anat62Txt(270, 148, 'cerebral', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Txt(270, 162, 'aqueduct', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Rrect(96, 180, 292, 104, 8, anat62PAL.tintA, anat62PAL.teal, 1.6))
  p.push(anat62Txt(112, 206, 'TEGMENTUM', { size: 11, fill: anat62PAL.teal, bold: true }))
  p.push(`<circle cx="242" cy="246" r="26" fill="${anat62PAL.tintB}" stroke="${anat62PAL.accent}" stroke-width="1.8"/>`)
  p.push(anat62Txt(242, 250, 'red nucleus', { size: 10, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(96, 292, 292, 44, 8, anat62PAL.tintB, anat62PAL.accent, 2.2))
  p.push(anat62Txt(242, 318, 'SUBSTANTIA NIGRA · the pigmented band', { size: 10.5, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(96, 344, 292, 86, 8, anat62PAL.paper, anat62PAL.structure, 1.6))
  p.push(anat62Txt(112, 370, 'CRURA · basis pedunculi', { size: 11, fill: anat62PAL.structure, bold: true }))
  p.push(anat62Line(200, 380, 200, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(224, 380, 224, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(248, 380, 248, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(272, 380, 272, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(296, 380, 296, 414, anat62PAL.conn, 1.4))
  p.push(anat62Line(320, 380, 320, 414, anat62PAL.conn, 1.4))
  p.push(anat62Txt(112, 428, 'the corticospinal fibers', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(450, 105, 5, anat62PAL.teal))
  p.push(anat62Txt(464, 109, 'tectum · the visual reflex roof', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(450, 152, 5, anat62PAL.tealInk))
  p.push(anat62Txt(464, 156, 'the aqueduct of Sylvius', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(450, 200, 5, anat62PAL.accent))
  p.push(anat62Txt(464, 204, 'red nucleus · superior colliculus level', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(450, 300, 5, anat62PAL.accent))
  p.push(anat62Txt(464, 304, 'substantia nigra · the dark band', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Dot(450, 362, 5, anat62PAL.structure))
  p.push(anat62Txt(464, 366, 'crura · the descending motor line', { size: 10.5, fill: anat62PAL.ink }))
  p.push(anat62Rrect(520, 60, 250, 150, 10, anat62PAL.tintA, anat62PAL.accent, 1.8))
  p.push(anat62Txt(645, 88, 'THE 80% LAW', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(645, 116, 'about 80% of the dopaminergic', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(645, 134, 'cells of the substantia nigra', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(645, 152, 'are lost', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Line(545, 168, 745, 168, anat62PAL.sep, 1.4))
  p.push(anat62Txt(645, 192, 'parkinsonism follows', { size: 12, fill: anat62PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(645, 240, 'the band darkens with pigment;', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(645, 258, 'the chemistry is dopamine', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(645, 276, 'movement loses its brake early', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 470, 'the levels price the sign: lose the nigra’s dopamine and parkinsonism follows', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig3(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the pyramidal decussation close up: 85% cross, 15% stay', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(180, 60, 180, 56, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(270, 84, 'LEFT PYRAMID', { size: 11.5, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(270, 102, '1 million fibers', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Rrect(460, 60, 180, 56, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(550, 84, 'RIGHT PYRAMID', { size: 11.5, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(550, 102, '1 million fibers', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Arrow(270, 116, 390, 180, anat62PAL.conn, 2.4))
  p.push(anat62Arrow(550, 116, 430, 180, anat62PAL.conn, 2.4))
  p.push(anat62Txt(410, 206, 'the pyramidal decussation', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(410, 216, 290, 282, anat62PAL.teal, 2.4))
  p.push(anat62Arrow(410, 216, 530, 282, anat62PAL.teal, 2.4))
  p.push(anat62Rrect(160, 292, 260, 64, 10, anat62PAL.paper, anat62PAL.teal, 1.8))
  p.push(anat62Txt(290, 318, 'LATERAL CORTICOSPINAL', { size: 11, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(290, 336, 'TRACT · crossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(290, 350, '85%', { size: 12, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(400, 292, 260, 64, 10, anat62PAL.tintB, anat62PAL.conn, 1.4))
  p.push(anat62Txt(530, 318, 'ANTERIOR CORTICOSPINAL', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(530, 336, 'TRACT · uncrossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(530, 350, '15%', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(160, 382, 424, 30, 6, anat62PAL.structure, anat62PAL.structure, 1.4))
  p.push(anat62Txt(372, 402, '85% cross · 1.7 million fibers', { size: 11.5, fill: anat62PAL.white, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(588, 382, 72, 30, 6, anat62PAL.tintA, anat62PAL.conn, 1.4))
  p.push(anat62Txt(624, 402, '15%', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(372, 432, '1.7 million fibers reach the cord crossed', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(624, 432, '0.3 million stay', { size: 10, fill: anat62PAL.conn, anchor: 'middle' }))
  p.push(anat62Txt(410, 462, 'Last’s live range: 75 to 90 cross · the lesson pins 85', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(410, 496, 'each pyramid 1 million; the pair 2 million; 1.7 million cross, 0.3 million stay', { size: 11, fill: anat62PAL.tealInk, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Fig4(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat62Txt(410, 26, 'the fourth ventricle’s floor: the trigones and the nuclei’s seats', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<polygon points="410,64 560,252 410,440 260,252" fill="${anat62PAL.tintA}" stroke="${anat62PAL.teal}" stroke-width="2.2"/>`)
  p.push(anat62Line(410, 84, 410, 420, anat62PAL.tealInk, 1.4, '6 5'))
  p.push(anat62Txt(410, 58, 'toward the pons above', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(`<circle cx="388" cy="148" r="13" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(`<circle cx="432" cy="148" r="13" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(anat62Line(452, 148, 560, 144, anat62PAL.ink, 1.4))
  p.push(anat62Txt(566, 142, 'facial colliculus', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(566, 160, 'the abducens under the facial loop', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(402, 306, 6, anat62PAL.accent))
  p.push(anat62Dot(418, 306, 6, anat62PAL.accent))
  p.push(anat62Line(394, 310, 300, 318, anat62PAL.ink, 1.4))
  p.push(anat62Txt(294, 316, 'hypoglossal trigone', { size: 11, fill: anat62PAL.ink, anchor: 'end', bold: true }))
  p.push(anat62Txt(294, 334, 'the midline bump · its nucleus under it', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Dot(378, 342, 6, anat62PAL.teal))
  p.push(anat62Dot(442, 342, 6, anat62PAL.teal))
  p.push(anat62Line(452, 344, 560, 348, anat62PAL.ink, 1.4))
  p.push(anat62Txt(566, 346, 'vagal trigone', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(566, 364, 'the dorsal vagal nucleus under it', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(352, 356, 5, anat62PAL.conn))
  p.push(anat62Line(344, 360, 300, 368, anat62PAL.ink, 1.4))
  p.push(anat62Txt(294, 366, 'solitarius', { size: 10.5, fill: anat62PAL.conn, anchor: 'end', bold: true }))
  p.push(anat62Txt(294, 384, 'lateral to the dorsal vagal nucleus', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(`<ellipse cx="300" cy="250" rx="28" ry="17" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(`<ellipse cx="520" cy="250" rx="28" ry="17" fill="${anat62PAL.tintB}" stroke="${anat62PAL.tealInk}" stroke-width="1.6"/>`)
  p.push(anat62Txt(294, 246, 'vestibular area', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Txt(566, 254, 'vestibular area · most lateral', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Txt(410, 462, 'toward the medulla below: the floor narrows and the trigones appear', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Rrect(180, 482, 460, 30, 8, anat62PAL.tintB, anat62PAL.accent, 1.6))
  p.push(anat62Txt(410, 502, 'the rule of thumb: the nuclei sit near the floor of the CSF space', { size: 11.5, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol1(o: { aria: string }): string {
  const W = 760
  const H = 470
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the CN census ladder: 2 + 4 + 4 = 10', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(300, 70, 300, 74, 10, anat62PAL.tintB, anat62PAL.teal, 1.8))
  p.push(anat62Txt(450, 98, 'MIDBRAIN · 2 exits', { size: 12, fill: anat62PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat62Txt(450, 118, 'III · IV', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(430, 148, 350, 178, anat62PAL.teal, 2))
  p.push(anat62Rrect(180, 180, 300, 74, 10, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(330, 208, 'PONS · 4 exits', { size: 12, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Txt(330, 228, 'V · VI · VII · VIII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(310, 258, 230, 288, anat62PAL.structure, 2))
  p.push(anat62Rrect(60, 290, 300, 74, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(210, 318, 'MEDULLA · 4 exits', { size: 12, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(210, 338, 'IX · X · XI · XII', { size: 11, fill: anat62PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(620, 180, 110, 120, 10, anat62PAL.tintA, anat62PAL.accent, 1.8))
  p.push(anat62Txt(675, 222, '2 + 4 + 4', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(675, 246, '= 10', { size: 13, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat62Txt(675, 270, 'nerves', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(380, 410, 'I and II stay with the forebrain; the exchange hosts III to XII', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(380, 440, 'the census closes: 2, then 4, then 4', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol2(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the pyramid census split: 1.7 million cross, 0.3 million stay', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 56, 240, 52, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(200, 80, 'left pyramid · 1 million', { size: 11, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(440, 56, 240, 52, 10, anat62PAL.tintA, anat62PAL.conn, 1.8))
  p.push(anat62Txt(560, 80, 'right pyramid · 1 million', { size: 11, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat62Arrow(200, 108, 330, 158, anat62PAL.conn, 2.2))
  p.push(anat62Arrow(560, 108, 430, 158, anat62PAL.conn, 2.2))
  p.push(anat62Rrect(280, 168, 200, 42, 8, anat62PAL.tintB, anat62PAL.structure, 1.8))
  p.push(anat62Txt(380, 194, '2 million in the pair', { size: 11.5, fill: anat62PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(80, 240, 510, 36, 6, anat62PAL.structure, anat62PAL.structure, 1.4))
  p.push(anat62Txt(335, 263, '85% cross · 1.7 million fibers', { size: 11.5, fill: anat62PAL.white, anchor: 'middle', bold: true }))
  p.push(anat62Rrect(590, 240, 90, 36, 6, anat62PAL.tintA, anat62PAL.conn, 1.4))
  p.push(anat62Txt(635, 263, '15%', { size: 11, fill: anat62PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat62Txt(335, 298, 'cross to the other side', { size: 10, fill: anat62PAL.ink, anchor: 'middle' }))
  p.push(anat62Txt(635, 298, 'stay uncrossed', { size: 10, fill: anat62PAL.conn, anchor: 'middle' }))
  p.push(anat62Txt(380, 340, 'Last’s live range: 75 to 90 cross · the lesson pins 85', { size: 10.5, fill: anat62PAL.tealInk, anchor: 'middle' }))
  p.push(anat62Txt(380, 378, 'the pair 2 million; 1.7 million cross; 0.3 million stay as the anterior tract', { size: 10.5, fill: anat62PAL.ink, anchor: 'middle' }))
  return anat62Svg(W, H, o.aria, p.join(''))
}

function anat62Sol3(o: { aria: string }): string {
  const W = 760
  const H = 440
  const p: string[] = []
  p.push(anat62Txt(380, 26, 'the floor map in mini: the trigones and the loop', { size: 13.5, fill: anat62PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<polygon points="380,60 505,205 380,350 255,205" fill="${anat62PAL.tintA}" stroke="${anat62PAL.teal}" stroke-width="2.2"/>`)
  p.push(anat62Line(380, 78, 380, 332, anat62PAL.tealInk, 1.4, '6 5'))
  p.push(`<circle cx="362" cy="138" r="11" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(`<circle cx="398" cy="138" r="11" fill="${anat62PAL.tintB}" stroke="${anat62PAL.structure}" stroke-width="1.6"/>`)
  p.push(anat62Line(414, 138, 516, 134, anat62PAL.ink, 1.4))
  p.push(anat62Txt(522, 132, 'facial colliculus', { size: 11, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(522, 150, 'the abducens under the facial loop', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(374, 246, 5, anat62PAL.accent))
  p.push(anat62Dot(386, 246, 5, anat62PAL.accent))
  p.push(anat62Line(368, 250, 262, 258, anat62PAL.ink, 1.4))
  p.push(anat62Txt(256, 256, 'hypoglossal trigone', { size: 10.5, fill: anat62PAL.ink, anchor: 'end', bold: true }))
  p.push(anat62Txt(256, 274, 'at the midline', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Dot(354, 278, 5, anat62PAL.teal))
  p.push(anat62Dot(406, 278, 5, anat62PAL.teal))
  p.push(anat62Line(412, 282, 516, 286, anat62PAL.ink, 1.4))
  p.push(anat62Txt(522, 284, 'vagal trigone', { size: 10.5, fill: anat62PAL.ink, bold: true }))
  p.push(anat62Txt(522, 302, 'the dorsal vagal nucleus under it', { size: 9.5, fill: anat62PAL.tealInk }))
  p.push(anat62Dot(330, 294, 4.5, anat62PAL.conn))
  p.push(anat62Line(322, 298, 262, 304, anat62PAL.ink, 1.4))
  p.push(anat62Txt(256, 302, 'solitarius', { size: 10, fill: anat62PAL.conn, anchor: 'end', bold: true }))
  p.push(anat62Txt(256, 320, 'lateral to the vagal nucleus', { size: 9.5, fill: anat62PAL.tealInk, anchor: 'end' }))
  p.push(anat62Rrect(180, 384, 400, 32, 8, anat62PAL.tintB, anat62PAL.accent, 1.6))
  p.push(anat62Txt(380, 405, 'the nuclei sit near the floor of the CSF space', { size: 11, fill: anat62PAL.accent, anchor: 'middle', bold: true }))
  return anat62Svg(W, H, o.aria, p.join(''))
}


/* ================================================================
   ANATOMY 6.3 · The Language Areas’ Honesty — seat anat603
   Vivid palette + svg helpers, all prefixed anat63 (collision-safe).
   The cortex’s clinical register: the language map, the aphasia grid,
   every area pinned by Brodmann number and every lesion priced.
   ================================================================ */

const anat63PAL = {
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

const anat63FONT = 'system-ui, sans-serif'

function anat63Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat63FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat63PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat63Txt(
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
  const fill = opts.fill ?? anat63PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat63Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat63Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat63Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat63Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat63Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat63Rrect(x, y - 15, wBox, 22, 11, anat63PAL.tintB, color, 1.4) +
    anat63Txt(x + wBox / 2, y, s, { size: 11.5, fill: anat63PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat63Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the fluency × comprehension grid: 2 questions, 4 classic cells', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Txt(310, 66, 'comprehension INTACT', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 66, 'comprehension LOST', { size: 12, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(140, 190, 'fluent', { size: 12, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Txt(140, 380, 'laboured', { size: 12, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Rrect(150, 100, 280, 170, 10, anat63PAL.tintA, anat63PAL.accent, 2.2))
  p.push(anat63Txt(290, 140, 'conduction aphasia', { size: 13, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 164, 'fluent · comprehends', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 182, 'repetition LOST alone', { size: 10.5, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 204, 'the arcuate cut · the key row', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(450, 100, 280, 170, 10, anat63PAL.tintB, anat63PAL.warn, 2.2))
  p.push(anat63Txt(590, 140, 'Wernicke (receptive) aphasia', { size: 13, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 164, 'fluent but empty · jargon', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 182, 'comprehension lost · unaware', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 204, 'BA 22 · repetition impaired', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(150, 290, 280, 170, 10, anat63PAL.tintB, anat63PAL.structure, 2.2))
  p.push(anat63Txt(290, 330, 'Broca (expressive) aphasia', { size: 13, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Txt(290, 354, 'laboured · telegraphic', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 372, 'comprehends · frustrated', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(290, 394, 'BA 44 + 45 · repetition impaired', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Rrect(450, 290, 280, 170, 10, anat63PAL.tintB, anat63PAL.conn, 2.2))
  p.push(anat63Txt(590, 330, 'global aphasia', { size: 13, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(590, 354, 'fluency lost · comprehension lost', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 376, 'the whole map · the big vessel', { size: 10.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(590, 394, 'repetition impaired with both', { size: 10, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(410, 500, 'repetition is the third axis: impaired in 3 cells, lost ALONE in conduction', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(410, 524, 'ask fluency, ask comprehension, then ask the patient to repeat', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig2(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the dominant hemisphere · lateral surface: the 2 maps and the arc between them', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(
    `<path d="M 150 470 C 90 430 70 340 95 260 C 115 180 170 110 260 85 C 350 60 470 60 560 90 C 660 120 720 190 735 280 C 745 350 720 420 660 460 C 600 500 500 510 430 500 C 400 495 380 480 350 480 C 300 480 220 500 150 470 Z" fill="${anat63PAL.tintB}" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(anat63Line(190, 370, 630, 265, anat63PAL.teal, 1.8, '7 6'))
  p.push(anat63Txt(480, 340, 'sylvian fissure', { size: 10.5, fill: anat63PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat63Txt(200, 150, 'frontal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(480, 170, 'parietal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(420, 452, 'temporal lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(665, 385, 'occipital lobe', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(
    `<path d="M 590 230 C 540 130 360 100 300 200 C 270 250 252 300 250 340" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.6"/>`,
  )
  p.push(`<polygon points="250,352 243,334 259,334" fill="${anat63PAL.structure}"/>`)
  p.push(anat63Txt(420, 92, 'arcuate fasciculus', { size: 12.5, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Dot(250, 345, 8, anat63PAL.accent, anat63PAL.white))
  p.push(anat63Line(250, 353, 175, 455, anat63PAL.accent, 1.4))
  p.push(anat63Txt(95, 472, 'BA 44 + 45', { size: 13, fill: anat63PAL.accent, bold: true }))
  p.push(anat63Txt(95, 490, 'inferior frontal gyrus', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(95, 506, 'articulation planning', { size: 10.5, fill: anat63PAL.tealInk }))
  p.push(anat63Dot(590, 240, 8, anat63PAL.teal, anat63PAL.white))
  p.push(anat63Line(598, 246, 655, 250, anat63PAL.teal, 1.4))
  p.push(anat63Txt(660, 254, 'BA 22', { size: 13, fill: anat63PAL.tealInk, bold: true }))
  p.push(anat63Txt(660, 272, 'posterior superior', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(660, 288, 'temporal gyrus', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Txt(660, 306, 'comprehension map', { size: 10.5, fill: anat63PAL.tealInk }))
  p.push(anat63Txt(410, 540, 'the dorsal stream: the word store feeding the motor speech map around the fissure', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the word repetition circuit: ear → BA 22 → arcuate → BA 44/45 → mouth', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(90, 150, 120, 54, 10, anat63PAL.paper, anat63PAL.teal, 2))
  p.push(anat63Txt(150, 183, 'EAR', { size: 13, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(280, 150, 120, 54, 10, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(340, 183, 'BA 22', { size: 13, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(490, 150, 120, 54, 10, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(550, 183, 'BA 44/45', { size: 13, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(680, 150, 110, 54, 10, anat63PAL.paper, anat63PAL.conn, 2))
  p.push(anat63Txt(735, 183, 'MOUTH', { size: 13, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Arrow(212, 177, 276, 177, anat63PAL.teal, 2.2))
  p.push(
    `<path d="M 402 158 C 425 92 465 92 486 150" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(anat63Arrow(486, 150, 490, 172, anat63PAL.structure, 2.2))
  p.push(anat63Txt(445, 82, 'arcuate fasciculus', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Line(433, 96, 457, 120, anat63PAL.warn, 3))
  p.push(anat63Line(457, 96, 433, 120, anat63PAL.warn, 3))
  p.push(anat63Txt(445, 68, 'the conduction cut', { size: 11.5, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(620, 112, 'repetition alone LOST', { size: 11, fill: anat63PAL.warn, anchor: 'start', bold: true }))
  p.push(anat63Txt(150, 230, 'sound in', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(340, 230, 'comprehension map', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(550, 230, 'articulation map', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(735, 230, 'speech out', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(410, 320, 'fluency and comprehension survive: repetition alone falls', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Fig4(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat63Txt(410, 26, 'the dominance bar: about 95% left, about 5% atypical', { size: 13.5, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(120, 100, 570, 70, 8, anat63PAL.structure, anat63PAL.ink, 1.6))
  p.push(anat63Txt(405, 141, 'left dominant · about 95%', { size: 14, fill: anat63PAL.white, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(120, 210, 30, 70, 8, anat63PAL.accent, anat63PAL.ink, 1.6))
  p.push(anat63Txt(162, 245, 'atypical · about 5%', { size: 13, fill: anat63PAL.accent, bold: true }))
  p.push(anat63Txt(162, 264, 'right dominant or bilaterally shared', { size: 10.5, fill: anat63PAL.ink }))
  p.push(anat63Line(120, 310, 690, 310, anat63PAL.conn, 1.4))
  p.push(anat63Line(120, 304, 120, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(270, 304, 270, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(420, 304, 420, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(570, 304, 570, 316, anat63PAL.conn, 1.4))
  p.push(anat63Line(690, 304, 690, 316, anat63PAL.conn, 1.4))
  p.push(anat63Txt(120, 334, '0', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(270, 334, '25', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(420, 334, '50', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(570, 334, '75', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(690, 334, '95', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(405, 366, 'of every 100 people: about 95 left dominant · about 5 atypical (right or shared)', { size: 11.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(405, 390, 'the right hemisphere’s own register: prosody and the pragmatic layer', { size: 11, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(405, 410, 'the Wada test prices dominance before elective cortical surgery', { size: 11, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol1(o: { aria: string }): string {
  const W = 560
  const H = 430
  const p: string[] = []
  p.push(anat63Txt(280, 24, 'the 2 × 2 grid mini', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Txt(210, 58, 'comprehension intact', { size: 10.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(430, 58, 'comprehension lost', { size: 10.5, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(92, 112, 'fluent', { size: 11, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Txt(92, 262, 'laboured', { size: 11, fill: anat63PAL.ink, anchor: 'end', bold: true }))
  p.push(anat63Rrect(100, 90, 210, 120, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(205, 130, 'conduction aphasia', { size: 12, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(205, 152, 'repetition LOST', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(330, 90, 210, 120, 8, anat63PAL.tintB, anat63PAL.warn, 2))
  p.push(anat63Txt(435, 130, 'Wernicke (receptive)', { size: 12, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(435, 152, 'fluent but empty', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(100, 240, 210, 120, 8, anat63PAL.tintB, anat63PAL.structure, 2))
  p.push(anat63Txt(205, 280, 'Broca (expressive)', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Txt(205, 302, 'comprehends', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(330, 240, 210, 120, 8, anat63PAL.tintB, anat63PAL.conn, 2))
  p.push(anat63Txt(435, 280, 'global aphasia', { size: 12, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Txt(435, 302, 'both lost', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Txt(280, 396, '2 questions, 4 cells: repetition is the tiebreaker', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol2(o: { aria: string }): string {
  const W = 560
  const H = 380
  const p: string[] = []
  p.push(anat63Txt(280, 24, 'the arc: BA 22 to BA 44/45 around the fissure', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(
    `<path d="M 180 255 C 220 120 340 120 380 255" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.4"/>`,
  )
  p.push(`<polygon points="380,267 372,248 389,249" fill="${anat63PAL.structure}"/>`)
  p.push(anat63Txt(280, 108, 'arcuate fasciculus', { size: 12, fill: anat63PAL.structure, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(60, 250, 120, 50, 8, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(120, 272, 'BA 22', { size: 12.5, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Txt(120, 290, 'comprehension', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Rrect(380, 250, 130, 50, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(445, 272, 'BA 44/45', { size: 12.5, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Txt(445, 290, 'articulation', { size: 9.5, fill: anat63PAL.ink, anchor: 'middle' }))
  p.push(anat63Line(120, 310, 510, 310, anat63PAL.teal, 1.6, '7 6'))
  p.push(anat63Txt(315, 332, 'sylvian fissure', { size: 10.5, fill: anat63PAL.teal, anchor: 'middle', bold: true }))
  p.push(anat63Txt(280, 364, 'the dorsal stream arches around the fissure', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}

function anat63Sol3(o: { aria: string }): string {
  const W = 600
  const H = 330
  const p: string[] = []
  p.push(anat63Txt(300, 24, 'the repetition strip with the cut in the arc', { size: 13, fill: anat63PAL.ink, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(30, 140, 95, 46, 8, anat63PAL.paper, anat63PAL.teal, 2))
  p.push(anat63Txt(78, 168, 'EAR', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(155, 140, 105, 46, 8, anat63PAL.tintA, anat63PAL.teal, 2))
  p.push(anat63Txt(208, 168, 'BA 22', { size: 12, fill: anat63PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(345, 140, 115, 46, 8, anat63PAL.tintA, anat63PAL.accent, 2))
  p.push(anat63Txt(403, 168, 'BA 44/45', { size: 12, fill: anat63PAL.accent, anchor: 'middle', bold: true }))
  p.push(anat63Rrect(490, 140, 85, 46, 8, anat63PAL.paper, anat63PAL.conn, 2))
  p.push(anat63Txt(533, 168, 'MOUTH', { size: 12, fill: anat63PAL.conn, anchor: 'middle', bold: true }))
  p.push(anat63Arrow(127, 163, 153, 163, anat63PAL.teal, 2))
  p.push(
    `<path d="M 262 146 C 295 82 320 82 346 138" fill="none" stroke="${anat63PAL.structure}" stroke-width="2.2"/>`,
  )
  p.push(anat63Arrow(346, 138, 350, 166, anat63PAL.structure, 2))
  p.push(anat63Txt(307, 70, 'the conduction cut', { size: 11, fill: anat63PAL.warn, anchor: 'middle', bold: true }))
  p.push(anat63Line(295, 98, 319, 122, anat63PAL.warn, 3))
  p.push(anat63Line(319, 98, 295, 122, anat63PAL.warn, 3))
  p.push(anat63Txt(78, 210, 'sound in', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(208, 210, 'word store', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(403, 210, 'articulation map', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(533, 210, 'speech out', { size: 9.5, fill: anat63PAL.tealInk, anchor: 'middle' }))
  p.push(anat63Txt(300, 290, 'fluency and comprehension survive: repetition alone falls', { size: 11, fill: anat63PAL.tealInk, anchor: 'middle' }))
  return anat63Svg(W, H, o.aria, p.join(''))
}


/* ================================================================
   ANATOMY 6.4 · The Circle and the Stroke Register Priced Straight — seat D
   Vivid palette + svg helpers, all prefixed a64 (collision-safe).
   The circle of Willis as the collateral ring (9 named vessels),
   the stroke register as its failure map (ACA / MCA / PCA priced
   by the homunculus), the Wallenberg receipt, and the ventricles
   and CSF as the plumbing that can drown it (hydrocephalus).
   ================================================================ */

const a64PAL = {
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

const a64FONT = 'system-ui, sans-serif'

function a64Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a64FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a64PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function a64Txt(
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
  const fill = opts.fill ?? a64PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function a64Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function a64Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function a64Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function a64Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function a64Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    a64Rrect(x, y - 15, wBox, 22, 11, a64PAL.tintB, color, 1.4) +
    a64Txt(x + wBox / 2, y, s, { size: 11.5, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function a64Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the circle of Willis to scheme: 9 named vessels and the 3 territory fans', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<path d="M 245,242 Q 270,158 340,152" fill="none" stroke="${a64PAL.structure}" stroke-width="2.4"/>`)
  p.push(`<path d="M 455,242 Q 430,158 360,152" fill="none" stroke="${a64PAL.structure}" stroke-width="2.4"/>`)
  p.push(a64Line(340, 152, 360, 152, a64PAL.accent, 3))
  p.push(a64Dot(245, 242, 7, a64PAL.tintA, a64PAL.conn))
  p.push(a64Dot(455, 242, 7, a64PAL.tintA, a64PAL.conn))
  p.push(a64Line(245, 242, 212, 308, a64PAL.conn, 2.4))
  p.push(a64Line(455, 242, 488, 308, a64PAL.conn, 2.4))
  p.push(`<path d="M 350,392 Q 260,378 212,308" fill="none" stroke="${a64PAL.teal}" stroke-width="2.4"/>`)
  p.push(`<path d="M 350,392 Q 440,378 488,308" fill="none" stroke="${a64PAL.teal}" stroke-width="2.4"/>`)
  p.push(a64Line(350, 478, 350, 392, a64PAL.tealInk, 2.6))
  p.push(a64Line(252, 514, 340, 478, a64PAL.tealInk, 2.2))
  p.push(a64Line(448, 514, 360, 478, a64PAL.tealInk, 2.2))
  p.push(a64Line(150, 544, 252, 514, a64PAL.conn, 2))
  p.push(a64Line(550, 544, 448, 514, a64PAL.conn, 2))
  p.push(a64Dot(350, 152, 5, a64PAL.accent))
  p.push(a64Dot(350, 392, 5, a64PAL.tealInk))
  p.push(a64Dot(212, 308, 5, a64PAL.teal))
  p.push(a64Dot(488, 308, 5, a64PAL.teal))
  p.push(a64Txt(350, 138, 'ACOMM', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(262, 186, 'ACA · A1', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(438, 186, 'ACA · A1', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(238, 224, 'ICA · terminus', { size: 11, fill: a64PAL.ink, anchor: 'end', bold: true }))
  p.push(a64Txt(462, 224, 'ICA · terminus', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(204, 278, 'PCOMM', { size: 11, fill: a64PAL.conn, anchor: 'end', bold: true }))
  p.push(a64Txt(496, 278, 'PCOMM', { size: 11, fill: a64PAL.conn, anchor: 'start', bold: true }))
  p.push(a64Txt(196, 332, 'PCA · P1', { size: 11, fill: a64PAL.teal, anchor: 'end', bold: true }))
  p.push(a64Txt(504, 332, 'PCA · P1', { size: 11, fill: a64PAL.teal, anchor: 'start', bold: true }))
  p.push(a64Txt(358, 438, 'basilar', { size: 11, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(358, 488, 'vertebral × 2', { size: 10, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(144, 548, 'subclavian', { size: 10, fill: a64PAL.conn, anchor: 'start' }))
  p.push(a64Txt(556, 548, 'subclavian', { size: 10, fill: a64PAL.conn, anchor: 'start' }))
  p.push(a64Txt(240, 76, 'the inflow: subclavian → vertebral × 2 → basilar → the PCA pair', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(`<path d="M 560,255 L 645,108 A 170,170 0 0 1 727,226 Z" fill="${a64PAL.tintB}" stroke="${a64PAL.structure}" stroke-width="1.8"/>`)
  p.push(`<path d="M 560,255 L 727,226 A 170,170 0 0 1 669,385 Z" fill="${a64PAL.tintA}" stroke="${a64PAL.accent}" stroke-width="1.8"/>`)
  p.push(`<path d="M 560,255 L 669,385 A 170,170 0 0 1 502,415 Z" fill="${a64PAL.grid}" stroke="${a64PAL.tealInk}" stroke-width="1.8"/>`)
  p.push(a64Txt(660, 84, 'the 3 territory fans', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(648, 172, 'ACA · medial', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(648, 190, 'the leg strip', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(706, 300, 'MCA · lateral', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(706, 318, 'face and arm', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(594, 366, 'PCA · occipital', { size: 11, fill: a64PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(a64Txt(594, 384, 'vision', { size: 9.5, fill: a64PAL.inkOnPaper, anchor: 'middle' }))
  p.push(a64Rrect(555, 468, 255, 58, 10, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(682, 494, '2 + 1 + 2 + 2 + 2 = 9', { size: 14, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(682, 514, 'named vessels close the ring', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the homunculus territory strip: the medial leg, the lateral face and arm', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Line(166, 80, 166, 420, a64PAL.tealInk, 1.4, '6 5'))
  p.push(a64Line(279, 80, 279, 420, a64PAL.tealInk, 1.4, '6 5'))
  p.push(a64Txt(160, 70, 'the medial surface', { size: 10, fill: a64PAL.tealInk, anchor: 'end', bold: true }))
  p.push(a64Txt(160, 88, '(the ACA side)', { size: 9, fill: a64PAL.tealInk, anchor: 'end' }))
  p.push(a64Txt(288, 70, 'the lateral convexity', { size: 10, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(288, 88, '(the MCA side)', { size: 9, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(170, 80, 105, 72, 4, a64PAL.tintB, a64PAL.structure, 2))
  p.push(a64Txt(222, 112, 'LEG', { size: 13, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 132, 'foot · shin · hip', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 152, 105, 60, 4, a64PAL.paper, a64PAL.mid, 1.6))
  p.push(a64Txt(222, 186, 'TRUNK', { size: 11, fill: a64PAL.mid, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 202, 'the border zone', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 212, 105, 66, 4, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(222, 240, 'ARM', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 258, 'shoulder · elbow · wrist', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 278, 105, 56, 4, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(222, 306, 'HAND', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 322, 'fingers · thumb', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 334, 105, 86, 4, a64PAL.tintB, a64PAL.teal, 2))
  p.push(a64Txt(222, 372, 'FACE', { size: 13, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 390, 'lips · tongue · jaw', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Line(140, 80, 140, 152, a64PAL.structure, 3))
  p.push(a64Line(140, 80, 132, 80, a64PAL.structure, 3))
  p.push(a64Line(140, 152, 132, 152, a64PAL.structure, 3))
  p.push(a64Txt(128, 120, 'ACA', { size: 13, fill: a64PAL.structure, anchor: 'end', bold: true }))
  p.push(a64Line(312, 212, 312, 420, a64PAL.accent, 3))
  p.push(a64Line(312, 212, 320, 212, a64PAL.accent, 3))
  p.push(a64Line(312, 420, 320, 420, a64PAL.accent, 3))
  p.push(a64Txt(324, 316, 'MCA', { size: 13, fill: a64PAL.accent, anchor: 'start', bold: true }))
  p.push(a64Rrect(360, 80, 440, 130, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(580, 108, 'ACA STROKE', { size: 13, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 132, 'the medial leg strip loses its artery', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(580, 154, 'contralateral lower limb weakness', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 176, 'leg more than arm', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(360, 240, 440, 160, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(580, 268, 'MCA STROKE · the commonest territory', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 292, 'the lateral face and arm strips lose theirs', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(580, 314, 'contralateral face and arm weakness', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 336, 'face and arm more than leg', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(580, 360, 'aphasia if the dominant hemisphere (6.3)', { size: 10, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Rrect(170, 436, 630, 30, 8, a64PAL.tintB, a64PAL.conn, 1.6))
  p.push(a64Txt(485, 456, 'the map sorts the stem: the leg’s artery is the ACA; the face and arm’s artery is the MCA', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig3(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the Wallenberg receipt: the lateral medulla’s wedge and the crossed finding', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(110, 90, 250, 330, 55, a64PAL.paper, a64PAL.tealInk, 2.2))
  p.push(`<path d="M 360,110 L 296,130 L 296,380 L 360,400 Z" fill="${a64PAL.tintB}" stroke="${a64PAL.warn}" stroke-width="2" stroke-dasharray="7 4"/>`)
  p.push(a64Txt(235, 120, 'a section through the medulla', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(330, 100, 'PICA / vertebral wedge', { size: 10.5, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Dot(326, 168, 6, a64PAL.accent))
  p.push(a64Line(332, 168, 400, 160, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 158, 'the trigeminal tract', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 176, 'the face’s pain and temp, not yet crossed', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 230, 6, a64PAL.teal))
  p.push(a64Line(332, 230, 400, 226, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 224, 'the spinothalamic tract', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 242, 'the LEFT body’s pain and temp, already crossed', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 292, 6, a64PAL.conn))
  p.push(a64Line(332, 292, 400, 288, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 286, 'the nucleus ambiguus', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 304, 'the larynx, pharynx and palate pool', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 346, 6, a64PAL.structure))
  p.push(a64Line(332, 346, 400, 342, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 340, 'the sympathetic fibers', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 358, 'their loss is the Horner sign', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(110, 440, 'the diagram’s right side = the patient’s right', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(640, 120, 'THE CROSS RECEIPT', { size: 14, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Rrect(470, 140, 340, 110, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(640, 170, 'the RIGHT face loses pain and temp', { size: 12, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(640, 194, 'the face’s fibers have not crossed yet', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(640, 216, 'the wedge holds the trigeminal tract', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(470, 270, 340, 110, 10, a64PAL.paper, a64PAL.teal, 1.8))
  p.push(a64Txt(640, 300, 'the LEFT body loses pain and temp', { size: 12, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(640, 324, 'the body’s fibers crossed 1 to 2 segments above entry (6.1)', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(640, 346, 'the wedge holds the crossed STT', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(640, 408, 'one wedge, two sides', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(410, 444, 'the 5 sign receipt', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Rrect(60, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(130, 472, 'R facial pain·temp', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(130, 490, 'not yet crossed', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(210, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(280, 472, 'L body pain·temp', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(280, 490, 'crossed above', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(360, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(430, 472, 'dysphagia · hoarseness', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(430, 490, 'the ambiguus speaks', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(510, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(580, 472, 'R Horner', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 490, 'the sympathetic line', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(660, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(730, 472, 'vertigo · nystagmus', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(730, 490, 'the vestibular floor', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig4(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the ventricular chain: made at the plexus, drained at the granulations', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(40, 58, 100, 52, 8, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(90, 80, 'choroid', { size: 10, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  p.push(a64Txt(90, 96, 'plexus', { size: 10, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  p.push(a64Arrow(140, 84, 163, 84, a64PAL.conn, 2.2))
  p.push(a64Rrect(165, 58, 100, 52, 8, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(215, 80, 'lateral', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(215, 96, 'ventricle', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Rrect(285, 58, 100, 52, 8, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(335, 80, 'lateral', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(335, 96, 'ventricle', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Arrow(215, 110, 255, 146, a64PAL.structure, 2))
  p.push(a64Arrow(335, 110, 295, 146, a64PAL.structure, 2))
  p.push(a64Txt(275, 134, 'foramina of Monro × 2', { size: 9, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Rrect(205, 150, 140, 44, 8, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(275, 177, '3rd ventricle', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Rrect(262, 202, 26, 54, 6, a64PAL.tintB, a64PAL.warn, 2.6))
  p.push(a64Txt(300, 226, 'cerebral aqueduct', { size: 11, fill: a64PAL.warn, anchor: 'start', bold: true }))
  p.push(a64Txt(300, 244, 'the narrowest link', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(205, 264, 140, 46, 8, a64PAL.tintA, a64PAL.teal, 1.8))
  p.push(a64Txt(275, 292, '4th ventricle', { size: 11, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Arrow(275, 310, 275, 342, a64PAL.tealInk, 2))
  p.push(a64Arrow(230, 310, 185, 342, a64PAL.tealInk, 2))
  p.push(a64Arrow(320, 310, 365, 342, a64PAL.tealInk, 2))
  p.push(a64Txt(281, 326, 'the midline aperture', { size: 9, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Txt(371, 326, 'the lateral apertures × 2', { size: 9, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Rrect(90, 346, 340, 54, 8, a64PAL.tintB, a64PAL.teal, 2))
  p.push(a64Txt(260, 368, 'the subarachnoid space', { size: 12, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(260, 386, 'cisterns and sulci around brain and cord', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Arrow(430, 372, 516, 300, a64PAL.accent, 2.4))
  p.push(a64Txt(470, 356, 'the arachnoid granulations', { size: 9.5, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Rrect(520, 58, 285, 160, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(662, 86, 'THE DAY BUDGET', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 110, 'made by the choroid plexus', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 130, '0.35 mL each minute', { size: 10.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 150, '0.35 × 1440 = 504 ≈ 500 mL a day', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(662, 170, 'held: about 150 mL', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 190, 'renewed: 500 / 150 ≈ 3.3 a day', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(662, 208, 'made must equal drained', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(520, 240, 285, 100, 10, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(662, 268, 'THE DRAIN', { size: 13, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 292, 'absorbed at the arachnoid granulations', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 312, 'into the venous sinuses', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 330, 'the balance closes the day', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(520, 364, 285, 120, 10, a64PAL.paper, a64PAL.warn, 2))
  p.push(a64Txt(662, 392, 'THE NARROW LINK', { size: 13, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 416, 'the aqueduct is the narrowest', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 436, 'block it and the ventricles swell', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 456, 'aqueduct stenosis — hydrocephalus', { size: 10.5, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Rrect(90, 504, 430, 38, 8, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(305, 528, 'made at the plexus · held in 150 mL · drained at the granulations', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol1(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the 9 vessel ring mini: the census closes', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<path d="M 195,192 Q 215,130 272,124" fill="none" stroke="${a64PAL.structure}" stroke-width="2.2"/>`)
  p.push(`<path d="M 345,192 Q 325,130 288,124" fill="none" stroke="${a64PAL.structure}" stroke-width="2.2"/>`)
  p.push(a64Line(272, 124, 288, 124, a64PAL.accent, 2.6))
  p.push(a64Dot(195, 192, 6, a64PAL.tintA, a64PAL.conn))
  p.push(a64Dot(345, 192, 6, a64PAL.tintA, a64PAL.conn))
  p.push(a64Line(195, 192, 170, 246, a64PAL.conn, 2.2))
  p.push(a64Line(345, 192, 370, 246, a64PAL.conn, 2.2))
  p.push(`<path d="M 270,314 Q 200,302 170,246" fill="none" stroke="${a64PAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M 270,314 Q 340,302 370,246" fill="none" stroke="${a64PAL.teal}" stroke-width="2.2"/>`)
  p.push(a64Line(270, 378, 270, 314, a64PAL.tealInk, 2.4))
  p.push(a64Line(200, 412, 260, 384, a64PAL.tealInk, 2))
  p.push(a64Line(340, 412, 280, 384, a64PAL.tealInk, 2))
  p.push(a64Dot(280, 124, 4.5, a64PAL.accent))
  p.push(a64Dot(170, 246, 4.5, a64PAL.teal))
  p.push(a64Dot(370, 246, 4.5, a64PAL.teal))
  p.push(a64Dot(270, 314, 4.5, a64PAL.tealInk))
  p.push(a64Txt(280, 112, 'ACOMM', { size: 10, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(218, 150, 'ACA × 2', { size: 10.5, fill: a64PAL.structure, anchor: 'end', bold: true }))
  p.push(a64Txt(188, 182, 'ICA × 2', { size: 10.5, fill: a64PAL.ink, anchor: 'end', bold: true }))
  p.push(a64Txt(162, 232, 'PCOMM × 2', { size: 10.5, fill: a64PAL.conn, anchor: 'end', bold: true }))
  p.push(a64Txt(162, 286, 'PCA × 2', { size: 10.5, fill: a64PAL.teal, anchor: 'end', bold: true }))
  p.push(a64Txt(276, 350, 'basilar', { size: 10, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(278, 404, 'vertebral × 2', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(450, 80, 270, 150, 10, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(585, 108, 'THE CENSUS', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(585, 134, '2 ACA (A1) + 1 ACOMM', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 154, '+ 2 ICA at the terminus', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 174, '+ 2 PCOMM + 2 PCA (P1)', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 194, 'counted in pairs and one bridge', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(450, 250, 270, 50, 8, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(585, 281, '= 9 named vessels', { size: 13, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Rrect(450, 320, 270, 70, 10, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(585, 346, 'the classic complete ring:', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 366, 'only about 1 third of people', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(585, 382, 'the collaterals are a lottery', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol2(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the CSF budget bar: made, held, drifted', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(80, 70, 580, 48, 6, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(370, 99, 'made in a day: 504 ≈ 500 mL', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Rrect(80, 150, 173, 48, 6, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(265, 172, 'held: about 150 mL', { size: 11.5, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(265, 190, 'renewed 500 / 150 ≈ 3.3 times a day', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(80, 230, 166, 48, 6, a64PAL.warn, a64PAL.warn, 1.4))
  p.push(a64Txt(163, 259, 'the drift: +144 mL', { size: 11, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(258, 252, 'a 0.1 mL per minute surplus', { size: 10.5, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Txt(258, 270, 'adds 144 mL a day on a 150 mL budget', { size: 10, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(80, 310, 600, 80, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(380, 338, 'made must equal drained', { size: 12, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(380, 362, 'the surplus has nowhere to go — the ventricles swell (hydrocephalus)', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(380, 380, 'the fixed adult skull cannot stretch; the infant’s sutures can', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(380, 418, 'the hydrocephalus arithmetic: 0.1 × 1440 = 144 on 150', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol3(o: { aria: string }): string {
  const W = 760
  const H = 440
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the territory sort strip: artery, strip, deficit', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(60, 70, 190, 56, 10, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(155, 96, 'ACA · medial', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 116, 'the leg strip', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 98, 300, 98, a64PAL.structure, 2.4))
  p.push(a64Rrect(300, 70, 380, 56, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(490, 96, 'contralateral lower limb weakness', { size: 11.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 116, 'leg more than arm', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(60, 180, 190, 56, 10, a64PAL.accent, a64PAL.accent, 1.4))
  p.push(a64Txt(155, 206, 'MCA · lateral', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 226, 'face and arm', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 208, 300, 208, a64PAL.accent, 2.4))
  p.push(a64Rrect(300, 180, 380, 56, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(490, 206, 'face and arm weakness — the commonest', { size: 11.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 226, 'aphasia if the dominant hemisphere (6.3)', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(60, 290, 190, 56, 10, a64PAL.teal, a64PAL.teal, 1.4))
  p.push(a64Txt(155, 316, 'PCA · occipital', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 336, 'vision', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 318, 300, 318, a64PAL.teal, 2.4))
  p.push(a64Rrect(300, 290, 380, 56, 10, a64PAL.grid, a64PAL.tealInk, 1.8))
  p.push(a64Txt(490, 316, 'contralateral homonymous hemianopia', { size: 11.5, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 336, 'the visual cortex loses its artery', { size: 9.5, fill: a64PAL.inkOnPaper, anchor: 'middle' }))
  p.push(a64Rrect(60, 380, 620, 40, 8, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(370, 405, 'sort by the homunculus: leg = ACA · face and arm = MCA · vision = PCA', { size: 11, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat601: Lesson = {
  id: 'anat-the-cords-tracts-and-the-hemisection-receipt',
  number: '6.1',
  title: 'The Cord’s Tracts with the Hemisection Receipt',
  concepts: [
    'gray matter horns',
    'dorsal column–medial lemniscus',
    'spinothalamic tract',
    'lateral corticospinal tract',
    'anterior white commissure',
    'pyramidal decussation',
    'conus medullaris',
    'Brown-Séquard syndrome',
  ],
  objectives: [
    'Recite the cord’s census — 8 + 12 + 5 + 5 + 1 = 31 segments — and price the conus medullaris at L1–L2 with the cauda equina below it.',
    'Draw the three ladders — dorsal column–medial lemniscus, spinothalamic and lateral corticospinal — each with its entry, its crossing address and its side of loss.',
    'Recompute the pyramid census: about 1 million fibers, 700,000 of them small myelinated at 1–4 µm — the 70% share — with 85% crossing inside Last’s 75 to 90 live range.',
    'Write the six-sign Brown-Séquard receipt for a right T10 hemisection and read its sides: right, right, right, left, right, left.',
    'Apply the side model to any level: ask whether each tract decussated above the lesion, and price the at-level band and the spared half.',
  ],
  prerequisites: ['anat-the-recurrent-laryngeal-honesty-priced'],
  sources: ['lasts-brainstem-ground', 'statpearls-spinal-cord', 'statpearls-brown-sequard', 'teachmeanatomy-ascending-tracts', 'moore-coa-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Chapter 5 walked the head and neck, and its last crossing — the recurrent laryngeal nerve’s wandering detour, honesty priced at the thorax — taught the book’s habit: name the line, find where it crossed, and the sign’s side answers itself. Chapter 6 now climbs into the skull’s own register, the neuroanatomy core; but the cord comes first, because the tracts are the body’s wiring diagram and the hemisection is the exam’s favourite receipt. The spinal cord is the great bidirectional cable of the central nervous system: upward it carries the body’s news, downward it carries the cortex’s commands, and every fiber in it obeys one side-model law — each tract crosses where it crosses, and the address of that crossing prices the side of every deficit below. The cable’s census is the first number of the lesson: 31 segments of wiring, counted 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal, each segment a rung where the body plugs in. Read the census, then the ladders, then the receipt — that is the lesson’s whole route.',
    },
    {
      kind: 'para',
      text:
        'The plan is mechanical on purpose. First the gross architecture: where the cord ends in the adult, what fills the space below it, and how the gray butterfly and the three white columns organise the traffic. Then the three ladders, one per tract: the dorsal column–medial lemniscus carrying fine touch, vibration and proprioception; the spinothalamic system carrying pain, temperature and crude touch; the lateral corticospinal tract carrying voluntary motor outflow. Each ladder is read the same way — entry, crossing, side of loss — because each tract’s crossing address is the fact that prices its sign. Finally the lesson’s spine: a right T10 hemisection cuts all three ladders on one side at once, and the six-sign receipt that follows is the single most examined page in cord neurology. Worked illustrations rehearse the arithmetic, the drill set rehearses the receipt, and the quiz audits both.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the spinal cord',
      text:
        '*The spinal cord* is said to be the cylinder of nervous tissue within the vertebral canal that joins the brain to the body: a bidirectional cable of 31 segments — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — carrying ascending sensory tracts, descending motor tracts and the segmental reflex wiring between. Thus, $8 + 12 + 5 + 5 + 1 = 31$ segments of cord, each dorsal root entering and each ventral root leaving at its own rung. In the adult the cylinder ends at the L1–L2 vertebral level; everything below is roots, not cord — a fact the ward prices daily at the lumbar puncture.',
    },
    { kind: 'heading', text: 'The cord’s gross architecture: the census and the butterfly' },
    {
      kind: 'para',
      text:
        'The adult cord is shorter than the column that houses it. The cylinder of cord tissue ends at the L1–L2 vertebral level, its tapered tip named the conus medullaris — not because the cord was built short, but because the vertebral column keeps growing after the cord finishes: the column’s growth outruns the cord’s, and the cord’s end climbs to the L1–L2 level by adulthood. Below the conus the canal is not empty; it carries the cauda equina, the horse’s tail of lumbosacral nerve roots drifting down toward their exits, bathed in the lumbar cistern’s cerebrospinal fluid. That arrangement is why the lumbar puncture is taken at the L3/L4 level: the needle enters a cistern of fluid and mobile roots — roots that slide aside — while the cord itself sits safely above. The census follows the same logic the receipt will: name the level, price what occupies it. At L1–L2 the occupant is the cord’s end; below, roots; and the needle’s address is chosen to meet the roots alone.',
    },
    {
      kind: 'para',
      text:
        'In section the cord shows its two tissues in one picture: the gray butterfly at the centre, the white columns around it. The butterfly’s wings are the cell stations. The dorsal horns receive the sensory entries — every dorsal root’s fibers arrive there; the ventral horns house the motor pools — every ventral root’s fibers leave from there; and a T1–L2 lateral horn is added to each side, the sympathetic preganglionic cells that send the autonomic outflow to the chain of ganglia beside the vertebrae. The white columns are the long traffic, divided into three corridors by the butterfly and the midline: the dorsal columns between the horns’ upper arms, the lateral columns on each side, the ventral columns between the lower arms. For example, read the columns by their cargo:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the dorsal columns climb with fine touch, vibration and proprioception — the dorsal column–medial lemniscus system of the next section',
        'the lateral columns carry the lateral corticospinal tract down and the spinothalamic tract up — the two lanes the hemisection receipt will cut',
        'the ventral columns carry the anterior corticospinal tract, the uncrossed motor remnant, and the crossing fibers of the spinothalamic system as they swap sides',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A census memorised by rote decays; a census re-derived from its regions does not. Fix the five regional counts — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — and notice the one asymmetry the cord owns: the cervical region has 8 segments but the neck has 7 cervical vertebrae, because the first cervical nerve rides above its vertebra and an extra nerve, C8, is wedged between C7 and T1. The sum closes at 31 because each region closes at its own count, and any recital that does not sum to 31 has lost a region — the lost region names the missed rung, exactly as the receipt’s sides name the missed lane.',
    },
    {
      kind: 'equation',
      latex: '\\text{cord segments} = 8 + 12 + 5 + 5 + 1 = 31 \\tag{1}',
      note: 'the wiring’s own census: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — one extra cervical segment where C8 is wedged between C7 and T1.',
    },
    {
      kind: 'derivation',
      title: 'The segment census and the short cord',
      statement:
        'Derive the census and the cord’s end from one principle: the cord and the column grow on different clocks.',
      steps: [
        { label: 'Count by region', explanation: 'The cord is segmental, one rung per spinal nerve pair: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal. The sum is $8 + 12 + 5 + 5 + 1 = 31$ segments.' },
        { label: 'The one asymmetry', explanation: 'The cervical region counts 8 where the neck counts 7 vertebrae: the C8 nerve is wedged between C7 and T1, an extra rung the vertebrae do not own.' },
        { label: 'The clocks diverge', explanation: 'The vertebral column outgrows the cord: the cord’s end sits lower at birth and climbs to L1–L2 with growth, its adult tip the conus medullaris.' },
        { label: 'The roots pay the difference', explanation: 'The lumbosacral roots, once short, are stretched into the cauda equina — the lumbar cistern’s bundle — which is why a needle at L3/L4 meets mobile roots and fluid, never cord.' },
      ],
      result: 'The census closes at 31 segments; the cord itself ends at L1–L2 with the cauda equina below — one principle, three pinned facts.',
    },
    { kind: 'heading', text: 'The dorsal column–medial lemniscus: the fine-news ladder' },
    {
      kind: 'para',
      text:
        'The dorsal column–medial lemniscus system, the DCML, is the cord’s fine-news service: it carries fine touch, vibration and proprioception — the discriminative senses the exam prices and the ward tests with a tuning fork and a wisp of cotton. Its ladder is tall and patient. The first-order neuron lives in the dorsal root ganglion, and its axon enters the cord and turns upward without a synapse: the fibers climb the dorsal column on their own side, gracilis medially for the leg and cuneatus laterally for the arm, all the way into the caudal medulla. There, at the first relay, the fibers synapse in the nucleus gracilis and the nucleus cuneatus — the bumps the medulla wears as the gracile and cuneate tubercles — and the second-order axons, the internal arcuate fibers, swing across the midline as the sensory decussation. From that crossing the traffic is renamed the medial lemniscus, and it climbs to the VPL thalamus, where the third-order neuron carries it the last step to S1. Entry, relay, crossing, climb: the ladder’s four rungs, each with an address the hemisection will need.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The DCML ladder: the receptor feeds the dorsal root; the first-order axon climbs the dorsal column uncrossed to the nucleus gracilis and nucleus cuneatus in the caudal medulla — the first relay; the internal arcuate fibers decussate as the sensory decussation, and the medial lemniscus carries the crossed traffic to the VPL thalamus and S1. The crossing sits above every cord level, which is why a cord cut prices its DCML loss ipsilaterally.',
      svg: f61Fig1({ aria: 'the dorsal column medial lemniscus ladder with receptor, dorsal column, caudal medulla first relay, sensory decussation, medial lemniscus, VPL thalamus and S1 labelled' }),
    },
    {
      kind: 'para',
      text:
        'Two details of that ladder do clinical work. The first is the map’s posture: the body’s plan inside the dorsal columns is upside-down, standing on its head — the sacral midline fibers hug the midline, the lumbar and thoracic bands lie next, the cervical fibers run most lateral, bound for the cuneate side of the relay. A lesion pressing from the cord’s centre therefore meets the sacral band first, while a lesion attacking from outside meets the cervical arm of the map. The second is the crossing’s address: the sensory decussation sits in the caudal medulla, above every cord level without exception. So for any hemisection you will ever be asked about, the DCML fibers below the cut are still uncrossed, still ipsilateral, still carrying their own side’s news — cut them and the loss of vibration, proprioception and fine touch falls below the lesion on the lesion’s own side. That is the ladder’s receipt-line, and the side model will price it in full.',
    },
    { kind: 'heading', text: 'The spinothalamic system: the pain ladder and the 1–2 segment offset' },
    {
      kind: 'para',
      text:
        'The spinothalamic system — the anterolateral system of older texts — is the cord’s alarm service: pain, temperature and the crude touch that survives when the fine ladder is gone. Its ladder is short and quick, and its wiring is the opposite of the DCML’s in one decisive way: the crossing happens early. The first-order nociceptor fibers enter through the dorsal root and synapse at once in the dorsal horn — the second-order neuron lives there, in the cord itself, not in the medulla. That second-order axon then climbs 1–2 segments inside the cord, swings through the anterior white commissure to the other side, and only then joins the spinothalamic tract, which ascends contralaterally through the lateral columns to the VPL thalamus and S1. The offset is the ladder’s signature: between entry and crossing there is a climb of 1–2 segments, and everything the hemisection receipt says about pain begins in that small climb. Draw the ladder with the crossing 1–2 segments above the entry and the receipt’s contralateral half writes itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The spinothalamic ladder: the nociceptor enters the dorsal horn, where the second-order neuron lives; its axon climbs 1–2 segments and crosses in the anterior white commissure, and the crossed tract climbs contralaterally to the VPL thalamus and S1. The offset box prices the receipt: entries 1–2 segments below a right T10 cut are still uncrossed where the knife falls, so the left-side pain loss starts from about T12 down.',
      svg: f61Fig2({ aria: 'the spinothalamic ladder with nociceptor, dorsal horn second-order neuron, climb of 1 to 2 segments, anterior white commissure crossing, contralateral tract, VPL and S1, beside the 1 to 2 segment offset panel' }),
    },
    {
      kind: 'derivation',
      title: 'Why the contralateral pain loss starts 1–2 segments below',
      statement:
        'Derive the receipt’s contralateral line from the ladder alone: the crossing’s address and the offset fix both the side and the level of the pain deficit.',
      steps: [
        { label: 'The crossing is per entry', explanation: 'Each second-order axon crosses in the anterior white commissure, completing the swap 1–2 segments above its own entry — so the tract above any level is assembled from entries that crossed on the way up.' },
        { label: 'The lane must climb through the cut', explanation: 'A right T10 hemisection cuts the right spinothalamic lane; every crossed fiber of the left body that enters below the lesion must climb through the cut level, so the loss is contralateral and sweeps everything below.' },
        { label: 'The upper edge is the offset', explanation: 'The contralateral segments within 1–2 of the lesion are the borderline band — their fibers are mid-crossing around the cut — so the loss begins 1–2 segments below the level, from about T12 down for a right T10 cut.' },
        { label: 'The spared side of the story', explanation: 'Entries above the lesion crossed above it and climb away from the cut — the contralateral loss never rises above the offset band, and the at-level band belongs to the hemised segments themselves.' },
      ],
      result: 'The contralateral pain and temperature loss starts 1–2 segments below the hemisection and runs down the body — the anterior white commissure’s offset, priced as a level.',
    },
    {
      kind: 'para',
      text:
        'Read the two sensory ladders against each other and the cord’s most examinable asymmetry appears. The DCML crossed once and for all, in the caudal medulla, so its cord-level fibers are ipsilateral news on an ipsilateral lane; the STT crosses fresh at every entry, so its cord-level fibers are contralateral news on a contralateral lane — the same body carried twice, on opposite sides of the cord, in opposite lanes. That double crossing is what the exam calls dissociated sensory loss: a cord lesion can silence vibration and proprioception on one side while pain and temperature fall on the other, because the two modalities travel on opposite sides at every cord level. No other cord syndrome pairs the two halves so cleanly, and no stem prices a lesion’s level as sharply — the motor lane and the two sensory lanes each report their own side, and the receipt below collects all three testimonies.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 1–2 segment trap',
      text:
        'Do not price the contralateral pain loss at the lesion’s own level — the offset pushes it 1–2 segments lower, and a stem that asks for the highest lost dermatome wants the offset applied, not ignored. The complementary error is just as common: reading the at-level band — the segmental loss in the hemised segments themselves — as part of the contralateral deficit. The band belongs to the cut segments and sits on the lesion’s side; the sweeping pain loss belongs to the ladder and is contralateral, starting 1–2 segments down. Keep the two registers apart and the receipt reads cleanly at any level you are given.',
    },
    { kind: 'heading', text: 'The lateral corticospinal tract: the motor highway and the 85% split' },
    {
      kind: 'para',
      text:
        'The lateral corticospinal tract is the voluntary-motor highway, the cord’s widest descending lane. Its fibers are born in the motor cortex, funnel through the corona radiata into the internal capsule, sweep down the crus of the midbrain, thread the pons in scattered bundles, and gather again on the medulla’s ventral face as the pyramids — each pyramid carrying about 1 million fibers. At the medulla’s lower end the highway performs its defining act: the pyramidal decussation, where about 85% of those fibers swap sides — Last’s live range runs from 75 to 90%, and the lesson pins the teaching figure at 85%. The crossed fibers form the lateral corticospinal tract in the lateral columns; the uncrossed 15% continue as the anterior corticospinal tract in the ventral columns, crossing segmentally at their targets through the same anterior white commissure the pain ladder uses. The address of that great crossing is the tract’s whole clinical price: it sits above every cord level, so a cord lesion meets lateral-corticospinal fibers that have already swapped — and cuts them on the side of the body they now serve.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The corticospinal ladder: motor cortex → internal capsule → crus → pons → pyramid (about 1 million fibers per side) → the pyramidal decussation, where 85% cross — inside Last’s live range of 75 to 90% — to run as the lateral corticospinal tract; the uncrossed 15% form the anterior corticospinal tract. The census panel carries the small-fiber share: 700,000 of the million are small myelinated fibers of 1–4 µm — 70%.',
      svg: f61Fig3({ aria: 'the corticospinal ladder from motor cortex through internal capsule, crus, pons and pyramid to the pyramidal decussation with 85 percent crossing to the lateral tract and 15 percent staying as the anterior tract, beside the pyramid census and live range panels' }),
    },
    {
      kind: 'para',
      text:
        'The pyramid’s million fibers are not a uniform cable, and the census inside them is one of the lesson’s pinned numbers. About 700,000 of the million are small myelinated fibers of 1–4 µm — the 70% share — slow-conducting lines built for fine, sustained steering: the postural conversation with every distal joint, the tone that holds a hand steady. The remaining fibers run thicker and faster, the sprint lanes of the highway. The trade is the point: the pyramid spends most of its complement on slow, numerous fibers because skilled movement is mostly negotiation, not sprinting — and the conduction speeds of the two shares price the clinical picture, in which tone, posture and fractionated finger control fail together when the tract is cut. A cord lesion that severs the lateral corticospinal tract therefore reads as an upper-motor-neuron lesion below the cut: weakness with spasticity, brisk reflexes and an upgoing plantar response — the UMN signature the receipt lists as its motor line. The small-fiber share is derived below, because the arithmetic is the pin.',
    },
    {
      kind: 'derivation',
      title: 'The small-fiber share of the pyramid',
      statement:
        'Derive the pinned share from the census: the pyramid’s million, the small myelinated complement, and the percentage they own.',
      steps: [
        { label: 'The census', explanation: 'Last’s ground pins the pyramid at about $1{,}000{,}000$ fibers — the whole corticospinal complement of one side, gathered before the decussation.' },
        { label: 'The small complement', explanation: 'Of those, about $700{,}000$ are small myelinated fibers running 1–4 µm — the slow, numerous lanes built for fine steering and sustained tone.' },
        { label: 'The share', explanation: 'The small share is $700{,}000 / 1{,}000{,}000 = 0.70$ — 70% of the pyramid, the majority the tract spends on slow control rather than sprint.' },
      ],
      result: 'About 700,000 of each pyramid’s 1 million fibers are small myelinated fibers of 1–4 µm — a 70% share, pinned.',
    },
    {
      kind: 'equation',
      latex: '\\text{small-fiber share} = \\frac{700{,}000}{1{,}000{,}000} = 0.70 \\tag{2}',
      note: 'the pyramid’s small myelinated complement: 700,000 of 1 million fibers, running 1–4 µm — the 70% share that buys fine, sustained steering.',
    },
    { kind: 'heading', text: 'The hemisection receipt: Brown-Séquard at a right T10 hemisection' },
    {
      kind: 'para',
      text:
        'A hemisection is said to be a lesion that divides the cord into functionally separate halves, cutting every lane of one side while leaving the other intact — and the exam’s canonical case is the Brown-Séquard syndrome, a right T10 hemisection cutting all three tracts on the right. The side model answers it with one question per lane: did this tract decussate above the lesion? The DCML decussated in the caudal medulla — above every cord level — so its fibers below a right T10 cut are right-body fibers on the right side, and their loss is ipsilateral: vibration, proprioception and fine touch gone below the lesion on the right. The lateral corticospinal tract decussated at the pyramidal decussation — also above — so its loss is ipsilateral too: spastic UMN paresis below the lesion on the right. The spinothalamic lane has not decussated above; it crosses per entry, 1–2 segments above each entry, so the cut lands on a lane still collecting uncrossed fibers — and its loss is contralateral: pain and temperature gone from about T12 down on the left. Three lanes, one question, three priced answers.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The tract side-model: each lane with its cargo, its crossing address and the side of loss below a right T10 hemisection.',
      head: ['Tract', 'Carries', 'Crosses at', 'Side of loss below the cut'],
      rows: [
        ['dorsal column–medial lemniscus', 'fine touch, vibration, proprioception', 'the caudal medulla — above every cord level', 'right — ipsilateral'],
        ['lateral corticospinal tract', 'voluntary motor (UMN)', 'the pyramidal decussation — above every cord level', 'right — ipsilateral, spastic below'],
        ['spinothalamic tract', 'pain, temperature, crude touch', 'the anterior white commissure — per entry, 1–2 segments above', 'left — contralateral, from about T12 down'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The Brown-Séquard panel: the cord in section at T10 with the right half cut — the dorsal column lane, the lateral CST lane and the spinothalamic lane each marked — and the six-sign receipt beside it, its sides reading right, right, right, left, right, left.',
      svg: f61Fig4({ aria: 'the spinal cord in section at T10 with the right half hemisected, the dorsal column, lateral corticospinal and spinothalamic lanes marked, beside the six-sign Brown-Sequard receipt table with sides right right right left right left' }),
    },
    {
      kind: 'para',
      text:
        'Now walk the receipt itself, sign by sign, in the census order the panel fixes. First, below the lesion on the right: spastic UMN paresis — the lateral corticospinal line, crossed above, cut on the side it now serves. Second, below the lesion on the right again: loss of vibration, proprioception and fine touch — the dorsal column lane, crossed above, carrying right-body news on the right. Third, at the level on the right: a segmental LMN sign — the hemised segments lose their own ventral-horn pools and dorsal roots, so the muscles of those segments weaken, waste and lose their reflexes. Fourth, on the left: loss of pain and temperature from about T12 down — the spinothalamic lane, cut while still collecting uncrossed fibers, the offset pushing the level 1–2 segments down. Fifth, at the level on the right: a band of complete loss — every lane cut at once in the hemised segments, so all modalities drop in that narrow strip. Sixth, on the left: the untouched half — motor and special sense kept, the left lanes intact. The sides read, in order: right, right, right, left, right, left.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The six-sign receipt at a right T10 hemisection, in census order: the sign, its side and the line whose cut prices it.',
      head: ['Sign', 'Side', 'The cut that prices it'],
      rows: [
        ['spastic UMN paresis below T10', 'right', 'lateral corticospinal tract — decussated above'],
        ['loss of vibration, proprioception and fine touch below T10', 'right', 'dorsal column–medial lemniscus — decussated above'],
        ['segmental LMN sign at T10', 'right', 'the hemised segments — ventral horn and dorsal root'],
        ['loss of pain and temperature from about T12 down', 'left', 'spinothalamic tract — crossing 1–2 segments above entry'],
        ['band of complete loss at T10', 'right', 'all three lanes cut in the hemised segments'],
        ['motor and special sense spared on the left', 'left', 'the untouched half — every left lane intact'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The crossing trap',
      text:
        'The receipt’s three answers share one reflex: before pricing any deficit, ask where this tract crossed relative to this lesion. Above the pyramidal decussation a motor-line lesion prices its weakness on the opposite side; below it, on the same side — and the hemisection receipt lives below the crossing, so its motor line is ipsilateral. The same reflex re-runs per tract, not per lesion: the spinothalamic lane crosses fresh at every entry, so the identical knife stroke that spares nothing on the right prices its pain loss on the left. One lesion, three lanes, three side-answers — the crossing addresses, not the knife, decide.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Historical note — the physician who cut the cord',
      text:
        'The syndrome carries the name of the Mauritian-born physiologist Brown-Séquard, who through the 1850s cut animal cords in half and read the strange asymmetric deficit that followed: paralysis on the cut side, pain and temperature lost on the other. His experimental receipts were argued over for decades, but the side model survived every argument, and the eponym stuck to the cleanest version of the finding. The lesson’s receipt is his experiment written as a table — one hemisection, three lanes, six signs — and the exam still asks it in his name.',
    },
    {
      kind: 'para',
      text:
        'The untouched half closes the receipt and explains its exam value. The left hemicord keeps every lane it owns: the left lateral corticospinal tract still drives the left body, the left dorsal columns still carry left-body vibration and proprioception, and the left spinothalamic lane still carries right-body pain upward — so the right body keeps its pain and temperature while losing everything else below the cut, and the left body keeps its motor and fine senses while losing pain and temperature from about T12 down. One lesion, three lanes, six signs, two sides — and every stem on the receipt is answered by re-running the side model, not by recalling a table. That is why the receipt is the exam’s favourite: it cannot be memorised past understanding. Apply the side model at any level the stem offers — a left C8 hemisection, a right T4 — and the six signs re-price themselves with the level swapped in and the crossings unmoved.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — the segment census and the short cord',
      steps: [
        'Take the finding: a stem asks how many segments the adult spinal cord owns and why the cord ends above the column’s end.',
        'Now the census: count by region — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — and the sum is $8 + 12 + 5 + 5 + 1 = 31$ segments.',
        'So the asymmetry: the cervical region owns 8 segments where the neck owns 7 vertebrae — the C8 nerve is wedged between C7 and T1.',
        'Check the growth: the vertebral column outgrows the cord, so the adult cord ends at L1–L2 — the conus medullaris — with the cauda equina stretched below it.',
        'Hence the cord owns 31 segments and ends at L1–L2, the roots below pooled in the lumbar cistern where the L3/L4 needle meets them safely.',
      ],
      answer: '31 segments — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — with the cord ending at L1–L2 and the cauda equina below it.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the side-model walk for a right T10 hemisection',
      steps: [
        'Take the finding: a stem cuts the right half of the cord at T10 and asks for the deficits, side by side.',
        'Now the DCML: it decussated in the caudal medulla, above the cut — so the loss of vibration, proprioception and fine touch is ipsilateral, below T10 on the right.',
        'So the lateral corticospinal tract: it decussated at the pyramidal decussation, also above — so spastic UMN paresis is ipsilateral too, below T10 on the right.',
        'Check the STT: it crosses per entry, 1–2 segments above entry — so pain and temperature are lost contralaterally, starting 1–2 segments down, from about T12 on the left.',
        'Check the level itself: the hemised segments own a segmental LMN sign and a band of complete loss on the right, while the untouched left half keeps motor and special sense.',
        'Hence the receipt reads six signs — right, right, right, left, right, left — priced by one question per lane: did it decussate above the cut?',
      ],
      answer: 'Right spastic paresis and dorsal-column loss below, a right at-level LMN sign and band of complete loss, left pain and temperature loss from about T12 down — six signs, R/R/R/L/R/L.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the pyramid census and what the small fibers buy',
      steps: [
        'Take the finding: a stem prices the pyramid’s fibers and asks what share runs small and slow.',
        'Now the census: each pyramid carries about $1{,}000{,}000$ fibers — the gathered corticospinal complement of one side.',
        'So the small share: about $700{,}000$ of them are small myelinated fibers of 1–4 µm, and $700{,}000 / 1{,}000{,}000 = 0.70$ — the 70% share.',
        'Check the crossing: at the pyramidal decussation about 85% of the pyramid’s fibers swap sides — Last’s live range of 75 to 90% — leaving 15% uncrossed for the anterior tract.',
        'Hence the pyramid is a million-fiber cable, 70% small and slow by design and 85% about to cross — three pinned numbers with one clinical meaning: fine steering outnumbers sprint.',
      ],
      answer: 'About 1 million fibers per pyramid; 700,000 small myelinated at 1–4 µm — the 70% share; about 85% cross at the pyramidal decussation inside Last’s 75 to 90 range.',
    },
    { kind: 'heading', text: 'Exam corner: the receipt as stem shape' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE ask the receipt directly — a hemisection level, a list of deficits, and the sides to match — and the tract table is their mark scheme. USMLE Step 1 frames it as lesion localisation: a cord section drawn in cross-section, three tracts shaded, and a sign to predict from the crossings. MCAT asks the decussation logic in survey form — which tract crosses where, and what the crossing does to the side of a deficit. NEXT joins the drill with the clinical packaging attached. The classic stem is one sentence long: loss of pain on one side and proprioception on the other — the Brown-Séquard signature — and it is answered by the side model in three moves: name the lane from the modality, ask where it crossed, price the side. The census and the pyramid numbers ride along as the stem’s arithmetic.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the framing is a rehearsal shape, not a citation. What the shape honestly earns is compression. Recite the receipt aloud — 31 segments; the conus at L1–L2; fine news ipsilateral, pain contralateral and offset 1–2 segments down; 1 million fibers a pyramid, 700,000 small at 1–4 µm, 70%; 85% crossing inside 75 to 90 — and every stem above answers from the same breath. The receipt also audits itself: a recital whose sides do not read right, right, right, left, right, left has swapped a lane, and the swapped lane names the misremembered crossing.',
    },
    {
      kind: 'formula',
      name: 'The segment census',
      latex: '\\text{cord segments} = 8 + 12 + 5 + 5 + 1 = 31',
      note: 'one rung per spinal nerve pair; one extra cervical rung where C8 is wedged between C7 and T1.',
    },
    {
      kind: 'formula',
      name: 'The tract-side law',
      latex: '\\text{side of loss} = \\text{lesion side} \\Leftrightarrow \\text{the tract decussated above the lesion}',
      note: 'DCML and lateral CST decussated above → ipsilateral; spinothalamic crosses per entry → contralateral, starting 1–2 segments down.',
    },
    {
      kind: 'formula',
      name: 'The pyramid census',
      latex: '\\text{pyramid} = 1{,}000{,}000 \\text{ fibers};\\ \\text{small} = 700{,}000 = 0.70',
      note: 'the small myelinated share runs 1–4 µm; about 85% of the pyramid crosses at the pyramidal decussation, inside Last’s 75 to 90 live range.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'gray matter horns', def: 'The butterfly’s cell stations: dorsal horns receiving the sensory entries, ventral horns housing the motor pools, and a lateral horn between T1 and L2 sending the sympathetic preganglionic outflow.' },
        { term: 'dorsal column–medial lemniscus', def: 'The fine-news ladder: fine touch, vibration and proprioception climb the dorsal column uncrossed, relay in the nucleus gracilis and nucleus cuneatus, cross as the internal arcuate fibers’ sensory decussation and climb as the medial lemniscus to the VPL and S1.' },
        { term: 'spinothalamic tract', def: 'The alarm ladder: pain, temperature and crude touch synapse in the dorsal horn, cross in the anterior white commissure 1–2 segments above entry and climb contralaterally to the VPL and S1.' },
        { term: 'lateral corticospinal tract', def: 'The voluntary-motor highway: about 85% of each pyramid’s fibers — inside Last’s live range of 75 to 90% — form it after the pyramidal decussation; its cord-level fibers have already swapped sides.' },
        { term: 'anterior white commissure', def: 'The spinothalamic lane’s crossing floor: the second-order axons swing through it 1–2 segments above their entry, which prices the receipt’s contralateral loss 1–2 segments below the lesion.' },
        { term: 'pyramidal decussation', def: 'The motor swap at the medulla’s lower end: about 85% of the pyramids’ fibers cross to form the lateral tract; the uncrossed 15% run on as the anterior corticospinal tract.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'conus medullaris', def: 'The cord’s tapered end at the L1–L2 vertebral level in the adult — the column’s growth outruns the cord’s, and the cord ends above the column’s lower reaches.' },
        { term: 'cauda equina', def: 'The horse’s tail of lumbosacral roots below the conus, bathed in the lumbar cistern — mobile roots a needle at L3/L4 meets safely, below the cord’s end.' },
        { term: 'lumbar cistern', def: 'The cerebrospinal pool of the lower canal, below the conus; the lumbar puncture’s target, holding roots rather than cord.' },
        { term: 'Brown-Séquard syndrome', def: 'The hemisection receipt: spastic UMN paresis and dorsal-column loss ipsilaterally below the lesion, a segmental LMN sign and band of complete loss at the level, and contralateral pain and temperature loss starting 1–2 segments down.' },
        { term: 'dissociated sensory loss', def: 'The signature pairing: vibration and proprioception lost on one side while pain and temperature fall on the other — the two ladders’ opposite crossings read at one level.' },
        { term: 'segmental LMN sign', def: 'The at-level lower-motor-neuron price: the hemised segments lose their ventral-horn pools and dorsal roots, so their muscles weaken, waste and lose their reflexes in a narrow band.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The cord’s tracts now close into one map, and the map is the receipt. The census counts the rungs — 8, 12, 5, 5, 1 — and the conus ends the cable at L1–L2; the fine ladder crosses once, in the caudal medulla; the alarm ladder crosses at every entry, 1–2 segments up; the motor highway crosses at the pyramidal decussation, 85% strong. Cut half the cord and the six signs read their sides without hesitation: right, right, right, left, right, left. Lesson 6.2, The Brainstem’s Levels Named, picks up the same lanes where they leave the cord: the pyramids counted here gather for their crossing there, the medial lemniscus climbs the stem’s side, and the cranial-nerve exits wait at their levels. When it asks which level owns which exit, the answer will be priced in exactly the crossing-and-side language you have just drilled.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the census, the ladders and the receipt',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the cord’s segment census, region by region, and verify the sum.',
              solution: [
                'Setup: the census closes as a sum, so count by region first.',
                'Now the regions: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal.',
                'So the sum: $8 + 12 + 5 + 5 + 1 = 31$ — thirty-one rungs, one per spinal nerve pair.',
                'Check the asymmetry: the cervical region owns 8 where the neck owns 7 vertebrae — C8 is wedged between C7 and T1.',
                'Hence the census reads 8 + 12 + 5 + 5 + 1 = 31 segments.',
              ],
              answer: '8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal — 8 + 12 + 5 + 5 + 1 = 31 segments.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 31-segment bar: the census drawn to scale, with the conus at L1–L2 and the cauda equina below.',
                  svg: f61Sol1({ aria: 'the segment census bar with cervical 8, thoracic 12, lumbar 5, sacral 5 and coccygeal 1 summing to 31, and the conus and cauda equina noted below' }),
                },
              ],
            },
            {
              q: 'Name the gray butterfly’s three stations and what each houses.',
              solution: [
                'Setup: the butterfly divides the gray matter by job, so take the wings in order.',
                'Now the dorsal horns: they receive the sensory entries — every dorsal root arrives there.',
                'So the ventral horns: they house the motor pools — every ventral root leaves from there.',
                'Check the third station: a lateral horn is added between T1 and L2, the sympathetic preganglionic outflow.',
                'Hence dorsal horns receive, ventral horns issue, and the lateral horn carries the sympathetic line from T1 to L2.',
              ],
              answer: 'Dorsal horns — sensory entry; ventral horns — motor pools; lateral horn (T1 to L2) — sympathetic preganglionic outflow.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Where does the adult cord end, and why is a lumbar puncture taken at L3/L4?',
              solution: [
                'Setup: the cord and the column grow on different clocks, so answer in two moves.',
                'Now the end: the adult cord terminates at the L1–L2 level — the conus medullaris.',
                'So the below: the cauda equina’s mobile roots pool in the lumbar cistern beneath the conus.',
                'Check the needle: at L3/L4 the needle meets fluid and roots that slide aside — the cord sits safely above.',
                'Hence the cord ends at L1–L2 and the puncture is safe at L3/L4 because the cistern holds roots, not cord.',
              ],
              answer: 'The cord ends at L1–L2 (the conus medullaris); the L3/L4 puncture meets the lumbar cistern’s mobile roots, not cord.',
            },
            {
              q: 'List the dorsal column–medial lemniscus’s three modalities and name its first relay.',
              solution: [
                'Setup: the fine ladder’s cargo and relay are the two facts the exam pins, so fix them in order.',
                'Now the cargo: fine touch, vibration and proprioception — the discriminative senses.',
                'So the climb: the fibers ascend the dorsal column uncrossed, gracilis for the leg, cuneatus for the arm.',
                'Check the relay: they synapse in the nucleus gracilis and nucleus cuneatus of the caudal medulla — the first relay — before the internal arcuate fibers cross.',
                'Hence the DCML carries fine touch, vibration and proprioception, and its first relay is the medulla’s gracile and cuneate nuclei.',
              ],
              answer: 'Fine touch, vibration and proprioception; the first relay is the nucleus gracilis and nucleus cuneatus in the caudal medulla.',
            },
            {
              q: 'Name the two great decussations the lesson prices and say what each carries across.',
              solution: [
                'Setup: the two crossings differ in cargo and address, so take them one at a time.',
                'Now the sensory crossing: the internal arcuate fibers swap sides in the caudal medulla, carrying the dorsal columns’ fine news — the sensory decussation.',
                'So the motor crossing: the pyramidal decussation swaps about 85% of each pyramid’s fibers at the medulla’s lower end.',
                'Check the residue: the uncrossed 15% continue as the anterior corticospinal tract.',
                'Hence the sensory decussation carries the fine news across, and the pyramidal decussation carries about 85% of the motor line across.',
              ],
              answer: 'The sensory decussation (internal arcuate fibers, caudal medulla) and the pyramidal decussation (about 85% of the pyramids’ fibers); the 15% uncrossed run as the anterior tract.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the small-fiber share of the pyramid and say what it buys.',
              solution: [
                'Setup: the share is a fraction of the census, so fix the census first.',
                'Now the census: each pyramid carries about $1{,}000{,}000$ fibers.',
                'So the small complement: about $700{,}000$ run small and myelinated, at 1–4 µm.',
                'Check the arithmetic: $700{,}000 / 1{,}000{,}000 = 0.70$ — the 70% share.',
                'Hence 70% of the pyramid is small and slow — numerous fibers bought for fine steering rather than sprint.',
              ],
              answer: 'About 700,000 of 1 million fibers — 70% — run small and myelinated at 1–4 µm: the pyramid’s slow-control majority.',
            },
            {
              q: 'Explain the 1–2 segment offset: why does a right T10 hemisection begin its pain loss at about T12?',
              solution: [
                'Setup: the offset lives in the crossing’s address, so walk the lane’s wiring first.',
                'Now the crossing: each spinothalamic axon climbs 1–2 segments and crosses in the anterior white commissure above its entry.',
                'So the cut: the right T10 hemisection meets the lane while it still collects uncrossed fibers from 1–2 segments below.',
                'Check the level: the fibers mid-crossing around T10 serve the left body’s segments at about T11 to T12 — so the loss begins there and sweeps down.',
                'Hence the contralateral pain loss starts 1–2 segments below the lesion — from about T12 down for a right T10 cut.',
              ],
              answer: 'The lane crosses per entry 1–2 segments above entry; the cut catches fibers mid-crossing, so the left-side loss starts from about T12 down.',
            },
            {
              q: 'Why does the lateral horn exist only between T1 and L2, and what leaves it?',
              solution: [
                'Setup: the lateral horn is the sympathetic cord’s own station, so anchor both its range and its output.',
                'Now the range: the preganglionic sympathetic cells sit between T1 and L2 — the thoracolumbar outflow.',
                'So the output: their axons leave by the ventral roots and run to the sympathetic chain beside the vertebrae.',
                'Check the contrast: the rest of the cord has no lateral horn — the parasympathetic outflow belongs elsewhere, not to this lane.',
                'Hence the lateral horn spans T1 to L2 and issues the sympathetic preganglionic fibers to the chain.',
              ],
              answer: 'The lateral horn is the thoracolumbar sympathetic station (T1 to L2); its preganglionic axons leave via the ventral roots for the sympathetic chain.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Price the full six-sign receipt for a right T10 hemisection, sign by sign with sides.',
              solution: [
                'Setup: the receipt is three lanes plus the level itself, so walk the lanes first.',
                'Now the DCML: crossed above in the caudal medulla — vibration, proprioception and fine touch lost below on the right.',
                'So the lateral CST: crossed above at the pyramidal decussation — spastic UMN paresis below on the right.',
                'Check the STT: crossed 1–2 segments above entry — pain and temperature lost on the left from about T12 down.',
                'Check the level: a right segmental LMN sign and band of complete loss at T10, with the left half keeping motor and special sense.',
                'Hence the six signs read right, right, right, left, right, left — the receipt in census order.',
              ],
              answer: 'Right spastic paresis below; right dorsal-column loss below; right segmental LMN sign at T10; left pain and temperature loss from about T12 down; right band of complete loss; left motor and special sense spared — R/R/R/L/R/L.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The side-model strip: three lanes, one question each — did it decussate above the cut?',
                  svg: f61Sol2({ aria: 'the side model strip for a right T10 hemisection with the dorsal column and lateral corticospinal lanes pricing right and the spinothalamic lane pricing left' }),
                },
              ],
            },
            {
              q: 'Classify the at-level band: why does T10 itself show a segmental LMN sign and a band of complete loss?',
              solution: [
                'Setup: the level differs from the lanes below it, so separate the two registers.',
                'Now the LMN sign: the hemised segments lose their own ventral-horn pools and dorsal roots — muscles weaken, waste and lose reflexes at T10 itself.',
                'So the band: with all three lanes cut in those segments, every modality drops in a narrow strip of complete loss.',
                'Check the contrast: below the level the signs are tract signs; at the level they are segmental and complete.',
                'Hence the at-level band is a segmental register — LMN weakness plus complete sensory loss in the hemised segments themselves.',
              ],
              answer: 'At T10 the cut removes the segments’ own pools and roots (a segmental LMN sign) and all three lanes at once (a band of complete loss).',
            },
            {
              q: 'Mirror the receipt: price a left T10 hemisection from the side model, without re-deriving.',
              solution: [
                'Setup: the mirror swaps every side, so run the same three answers with sides flipped.',
                'Now the lanes crossed above: DCML and lateral CST losses fall on the left below the cut — spastic paresis and fine-news loss.',
                'So the STT: its loss falls on the right, from about T12 down.',
                'Check the level and the spared half: a left segmental LMN sign and band of complete loss at T10, with the right half keeping motor and special sense.',
                'Hence the mirrored receipt reads left, left, left, right, left, right — the crossings unmoved, the sides swapped.',
              ],
              answer: 'Left spastic paresis and fine-news loss below, a left at-level LMN sign and band, right pain and temperature loss from about T12 down — the receipt mirrored.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the side model into a one-lesion differential: why do three tracts give three side-answers at one cut?',
              solution: [
                'Setup: the differential is the crossings’ geography, so put the three addresses in one column.',
                'Now the two above-crossers: the DCML crossed in the caudal medulla and the lateral CST at the pyramidal decussation — both above every cord level, so both price ipsilateral loss.',
                'So the per-entry crosser: the STT crosses 1–2 segments above each entry, so a cord cut lands on uncrossed fibers and prices contralateral loss, offset applied.',
                'Check the ladder mini: the same three rows — address, above or not, side — price any level the stem offers.',
                'Check the pairing: the opposite sides of the two sensory losses are the dissociated sensory loss the exam prices.',
                'Hence three tracts give three side-answers because they cross at three different addresses — the side model, not the lesion, decides.',
              ],
              answer: 'DCML and lateral CST cross above the lesion (ipsilateral loss); the STT crosses per entry (contralateral loss, 1–2 segments down) — three addresses, three sides at one cut.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The tract-ladder mini: entry, crossing address and side for each lane.',
                  svg: f61Sol3({ aria: 'the tract ladder mini with DCML, lateral CST and STT rows showing crossing addresses and ipsilateral or contralateral sides' }),
                },
              ],
            },
            {
              q: 'Re-derive the pyramid census and state the conduction trade it represents.',
              solution: [
                'Setup: the census has three pinned numbers, so fix each in order.',
                'Now the count: each pyramid carries about $1{,}000{,}000$ fibers.',
                'So the small share: about $700{,}000$ small myelinated fibers of 1–4 µm — $0.70$, the 70% share.',
                'Check the crossing: about 85% of the pyramid swaps sides at the pyramidal decussation, inside Last’s 75 to 90 live range.',
                'Hence the pyramid is 1 million fibers, 70% small and slow, 85% about to cross — conduction speed traded for numbers.',
              ],
              answer: 'About 1 million fibers; 700,000 small myelinated at 1–4 µm (70%); about 85% cross — a slow, numerous majority bought for fine steering.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a bedside route that prices any hemisection the stem offers; justify each step by a census or a crossing.',
              solution: [
                'Setup: the route must re-derive the receipt, not recite it, so each step must close a count or fix an address.',
                'Now step 1, the level: read the stem’s level and mark the hemisected side — every sign is priced relative to that mark.',
                'So step 2, the lanes: for each lane ask the one question — did it decussate above the cut? — and price the side: above means ipsilateral, per-entry means contralateral with the 1–2 segment offset.',
                'Check step 3, the level itself: add the segmental LMN sign and the band of complete loss in the hemised segments, and the spared half that keeps motor and special sense.',
                'Check the audit: the sides must read three same-side signs, one contralateral sweep, one same-side band, one spared half — six signs, counted.',
                'Hence level, lanes, level-band: a 3-step route that prices any hemisection and audits its own census.',
              ],
              answer: 'Mark the level and side; price each lane by its crossing address (above → ipsilateral, per-entry → contralateral with the offset); close with the at-level band and the spared half — six signs, self-audited.',
            },
            {
              q: 'Audit the crossings: list every crossing the three lanes use with its address, and say what would change if the spinothalamic lane crossed 3 segments above entry instead of 1–2.',
              solution: [
                'Setup: the audit gathers the addresses and tests the offset’s role, so take them in that order.',
                'Now the addresses: the DCML crosses once in the caudal medulla; the lateral CST crosses at the pyramidal decussation; the STT crosses per entry in the anterior white commissure.',
                'So the test: with the offset widened to 3 segments, the borderline band widens — the contralateral pain loss would begin about 3 segments below the cut instead of 1–2.',
                'Check the invariants: the sides never change — the DCML and CST stay ipsilateral, the STT stays contralateral — only the offset’s level moves.',
                'Check the receipt: the six-sign census survives with its pain line’s upper edge pushed lower; the sides still read right, right, right, left, right, left.',
                'Hence three crossings price the receipt, and the offset sets the pain loss’s upper edge — widen it and the edge slides down.',
              ],
              answer: 'Caudal medulla, pyramidal decussation, anterior white commissure; with a 3-segment offset the contralateral pain edge would slide about 3 segments below the cut — sides unchanged, level lower.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the tracts and the receipt, 5 items',
      items: [
        {
          q: 'How many segments does the adult spinal cord own?',
          options: [
            'one for each presacral vertebra',
            '31 — 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal',
            'the grown column’s vertebra count',
            'five regions of six segments each',
            '12 — the thoracic complement alone',
          ],
          answer: 1,
          explain:
            'The cord’s census closes as a regional sum: 8 + 12 + 5 + 5 + 1 = 31 segments, one rung per spinal nerve pair: option (b). Why the wrong options fail: (a) counts presacral vertebrae, not cord segments, and forgets the coccygeal rung; (c) prices the vertebral column, whose vertebrae outnumber the cord’s segments and whose growth outruns the cord itself; (d) invents a symmetric census no region carries — the counts are 8, 12, 5, 5 and 1; (e) names one region’s count as the whole. Only (b) closes the sum at 31 with the cervical 8 priced above the neck’s 7 vertebrae.',
        },
        {
          q: 'The second-order spinothalamic neuron decussates where?',
          options: [
            'in the caudal medulla, as the internal arcuate fibers',
            'at the pyramidal decussation, with the motor line',
            'in the anterior white commissure, 1–2 segments above its entry',
            'nowhere — the tract ascends ipsilaterally to the thalamus',
            'in the VPL thalamus, at the third-order synapse',
          ],
          answer: 2,
          explain:
            'The spinothalamic second-order neuron lives in the dorsal horn, and its axon climbs 1–2 segments before crossing in the anterior white commissure: option (c). Why the wrong options fail: (a) is the DCML’s crossing — the sensory decussation of the fine ladder, not the pain ladder’s; (b) is the corticospinal swap, a motor address; (d) inverts the tract’s whole point — the pain lane is defined by its contralateral climb; (e) prices the thalamic relay, which is third order and crosses nothing. Only (c) carries the per-entry crossing whose 1–2 segment offset prices the receipt’s contralateral level.',
        },
        {
          q: 'A right T10 hemisection prices the loss of vibration and proprioception below the lesion on which side, and why?',
          options: [
            'left — every sensory tract crosses in the cord',
            'left — the dorsal columns cross in the anterior white commissure',
            'right — the dorsal columns decussated above, in the caudal medulla',
            'bilateral — the columns split their cargo at every level',
            'neither — vibration and proprioception ride the spinothalamic lane',
          ],
          answer: 2,
          explain:
            'The dorsal columns climb uncrossed to the caudal medulla, cross there, and only then become the medial lemniscus — so a cord cut meets uncrossed, ipsilateral fibers: option (c). Why the wrong options fail: (a) borrows the spinothalamic rule and applies it to the wrong ladder; (b) misplaces the DCML’s crossing inside the cord — the anterior white commissure is the pain lane’s address; (d) invents a laminar split the columns do not perform — each column carries its own side only; (e) swaps the modality table — vibration and proprioception are the fine ladder’s cargo. Only (c) follows the crossing’s address to its side.',
        },
        {
          q: 'In the hemisection receipt, the contralateral pain and temperature loss begins:',
          options: [
            'at the lesion’s own level and rises from there',
            'a full body-length below the lesion',
            'in the sacral segments, climbing upward',
            '1–2 segments below the lesion — from about T12 down for a right T10 cut',
            'only after the second-order neuron reaches the thalamus',
          ],
          answer: 3,
          explain:
            'The offset is the ladder’s signature: fibers cross 1–2 segments above entry, so the cut catches the borderline band mid-crossing and the loss begins 1–2 segments below the level: option (d). Why the wrong options fail: (a) ignores the offset and reads the pain loss like a dorsal-column sign; (b) invents a distance no tract table carries; (c) reverses the sweep — the loss runs downward from the offset band, not upward from the sacrum; (e) waits for a relay that happens far above the cord and prices nothing at the lesion. Only (d) applies the 1–2 segment offset that the anterior white commissure fixes.',
        },
        {
          q: 'About how many fibers does each pyramid carry, and how many of them are the small myelinated fibers of 1–4 µm?',
          options: [
            'a hundred thousand in all, all small',
            '1 million in all, all large and fast',
            '700,000 in all, all small and slow',
            '1 million in all, with the small share about a tenth',
            'about 1 million, of which about 700,000 — the 70% share — are small myelinated fibers of 1–4 µm',
          ],
          answer: 4,
          explain:
            'Last’s census prices the pyramid at about 1 million fibers, and the small myelinated complement at about 700,000 running 1–4 µm — a 70% share: option (e). Why the wrong options fail: (a) undersells the census by an order of magnitude; (b) makes the pyramid a sprint cable, when its majority is slow by design; (c) prices the small share as the whole count, erasing the thick fast lanes; (d) drops the share tenfold — the small fibers own 70%, not a tenth. Only (e) carries the pinned pair: 1 million total, 700,000 small — the arithmetic the exercises rehearse.',
        },
      ],
    },
  ],
}

export const lessonAnat602: Lesson = {
  id: 'anat-the-brainstems-levels-named',
  number: '6.2',
  title: 'The Brainstem’s Levels Named',
  concepts: [
    'midbrain tectum',
    'cerebral aqueduct',
    'pons transverse fibers',
    'medullary pyramids',
    'pyramidal decussation',
    'cranial-nerve nuclei columns',
    'inferior olive',
    'fourth ventricle',
  ],
  objectives: [
    'Read the brainstem as 3 levels and recite the cranial-nerve census: 2 + 4 + 4 = 10, with I and II priced to the forebrain.',
    'Name each level’s landmarks — the tectum’s 4 colliculi and the aqueduct of Sylvius, the pons’ transverse fibers and middle cerebellar peduncle, the medulla’s pyramids and olive — and price the injury at each.',
    'Recompute the pyramid census: about 1 million fibers each, 2 million in the pair, 85% crossing inside Last’s 75 to 90 live range, 15% staying uncrossed.',
    'Walk the fourth ventricle’s floor and seat the trigones and nuclei by the rule of thumb.',
    'Derive the two law-signs at survey depth — the trochlear exception and the Weber’s crossing — from the levels alone.',
  ],
  prerequisites: ['anat-the-cords-tracts-and-the-hemisection-receipt'],
  sources: ['lasts-brainstem-ground', 'statpearls-spinal-cord', 'moore-coa-register', 'grays-students-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Lesson 6.1, The Cord’s Tracts with the Hemisection Receipt, read the spinal cord as wiring: ascending columns, the corticospinal outflow, and a hemisection receipt that priced every lost line. But the cord’s wiring never meets the brain directly. Between them sits the brainstem — the wiring’s exchange — a stalk of 3 levels, the midbrain above, the pons in the middle, the medulla below, where every descending and ascending line squeezes through and where 10 of the 12 cranial nerves plug in: III to XII, counted 2 + 4 + 4. The remaining 2 nerves, I and II, belong to the forebrain — smell and sight never stop at the exchange; their roots are the bulbs and tracts of the cerebrum itself. The exchange is the busiest real estate in the nervous system, and it is examined accordingly: name the level, and you have already named the lines at risk.',
    },
    {
      kind: 'para',
      text:
        'This lesson names the levels and prices the cranial-nerve sign at each. The census is short enough to recite in a breath: the exchange hosts 10 cranial nerves, split 2 + 4 + 4 — the midbrain owns III and IV, the pons owns V, VI, VII and VIII, the medulla owns IX, X, XI and XII. One rule of thumb organises every nucleus behind those exits: the nuclei sit near the floor of the CSF space at their level — beside the cerebral aqueduct in the midbrain, beside the fourth ventricle’s floor below it. Read the exits, seat the nuclei, and each level tells you which through-lines it carries and what a lesion there costs. The drill set at the lesson’s end rehearses nothing else.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the brainstem',
      text:
        '*The brainstem* is said to be the stalk of the central nervous system — midbrain, pons and medulla — that joins the forebrain to the cerebellum and the spinal cord, carries every descending and ascending line between them, and hosts the nuclei of III to XII. The census is the point: 2 exits at the midbrain, 4 at the pons, 4 at the medulla. Thus, $2 + 4 + 4 = 10$ cranial nerves at the exchange, and $10 + 2 = 12$ in all — the forebrain pair, I and II, never enters the stalk.',
    },
    { kind: 'heading', text: 'The exchange with 10 doors' },
    {
      kind: 'para',
      text:
        'The exchange metaphor prices exactly. Every descending line squeezes through the 3 levels in order: the corticospinal fibers that left the cortex run the midbrain’s crura, thread the pons’ dispersed bundles and gather into the medulla’s pyramids, and the cord receives them only after the great crossing below — lesson 6.1’s lateral tract is the post-crossing half of this lesson’s census. Every ascending line squeezes through too: the dorsal columns’ first relay stands in the medulla’s tubercles, the spinothalamic column climbs the brainstem’s side, and both reach the thalamus through the same stalk. Around the through-traffic sit the exchange’s own workers — the cranial-nerve nuclei — and each nerve’s exit marks its level like a station sign. Read the exits and you have named the level; name the level and every through-line at risk is listed at once. That is the lesson’s working habit, and the exercises rehearse it until it is reflex.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The brainstem’s panorama: the 3 levels with all 10 exits placed — the midbrain’s 2 (III ventral, IV dorsal), the pons’ 4, the medulla’s 4 — and the census 2 + 4 + 4 = 10 closing with I and II priced to the forebrain.',
      svg: anat62Fig1({ aria: 'the brainstem panorama with midbrain pons and medulla panels and all ten cranial nerve exits labelled at their levels' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A list of 10 nerves memorised by rote decays; a census of 2 + 4 + 4 re-derives itself at the desk. Fix the 3 levels first, then let each level hand over its exits in order, then seat each exit’s nucleus against the floor of the CSF space at that level. Every brainstem stem answers by the same move — name the level, name the exit, price the nucleus — and the census closes the audit: 2, then 4, then 4, the sum 10, with I and II never entering the stalk.',
    },
    { kind: 'heading', text: 'The midbrain: the tectum and the 2 exits' },
    {
      kind: 'para',
      text:
        'The midbrain is the shortest level and the one whose landmarks fold into a single section. At its back stands the tectum, the roof, and the tectum carries 4 colliculi in 2 pairs: the superior pair serve visual reflexes — the turn of head and eyes toward a flash — while the inferior pair serve the auditory relay, the last station before sound climbs to the thalamus. Down the middle of the stem runs the cerebral aqueduct of Sylvius, the narrow channel that joins the 3rd ventricle to the 4th, tucked between the tectum above and the tegmentum below; it is the narrowest link in the ventricular chain, and 6.4 will price it as the classic site of obstructive hydrocephalus. Ventrally, the crura — the basis pedunculi — carry the corticospinal fibers downward in compact masses. Inside the tegmentum the red nucleus sits at the superior colliculus level, and at the inferior colliculus level the tegmentum’s depths carry a crossing of their own: the decussation of the superior cerebellar peduncles, where the cerebellum’s outflow swaps sides on its way to the thalamus. Two colliculi pairs, one aqueduct, two crura, one red nucleus, one peduncle crossing — the whole level in one breath.',
    },
    {
      kind: 'para',
      text:
        'Between tegmentum and crus, slice the midbrain and the cut face shows a dark band: the substantia nigra, pigmented by the waste of its own chemistry, dopaminergic in its compact layer. The band is small, but its failure is one of neurology’s great prices, and the price has a number: when about 80% of the nigra’s dopaminergic cells are lost, parkinsonism follows — the tremor, the rigidity, the slowness. The level explains the sign. The nigra brakes and shapes the movement the cortex commands; the fibers it talks to run in the circuits beside it; and so the dark band’s quiet cell death surfaces as the movement register’s most examined disorder. Say the law in one line — 80% dopaminergic loss, parkinsonism — and note that the pigment visible to the eye is only the shadow of the chemistry counted underneath.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The midbrain in section: tectum above, the aqueduct of Sylvius in the middle, the red nucleus at the superior colliculus level, the substantia nigra as the dark band, and the crura below — with the 80% law priced: dopaminergic loss makes parkinsonism.',
      svg: anat62Fig2({ aria: 'the midbrain in cross section with tectum, cerebral aqueduct, red nucleus, substantia nigra and crura labelled, beside the 80 percent dopaminergic loss law' }),
    },
    {
      kind: 'para',
      text:
        'The midbrain’s 2 exits are the exchange’s most instructive pair. III, the oculomotor, leaves ventrally, from the medial part of the crus, surfacing between the crura in the interpeduncular fossa — a ventral exit for a nucleus seated ventral to the aqueduct at the superior colliculus level. IV, the trochlear, is the law-breaker: the only cranial nerve to leave dorsally, emerging just below the inferior colliculus, and it decussates as it leaves — its fibers cross in the superior medullary velum, so the nucleus on one side drives the superior oblique of the other eye. The unique dorsal exit and the unique crossing are one fact stated twice, and the level’s nuclei honour the rule of thumb: both sit ventral to the aqueduct, beside the CSF channel they serve. A trochlear palsy is therefore priced to the opposite side — the register’s only cranial-nerve sign whose laterality flips at the exit, and the derivation below turns that law into a habit.',
    },
    {
      kind: 'derivation',
      title: 'Why the trochlear nerve breaks the ventral rule',
      statement:
        'Derive the exception from the anatomy instead of memorising it: every other cranial nerve exits ventrally or laterally, and the trochlear’s dorsal exit is not a quirk but the visible half of a crossing.',
      steps: [
        { label: 'The rule the other nerves follow', explanation: 'Motor nuclei sit near the floor of their CSF space, and their fibers run ventrally to leave: III from the medial crus, VI between pons and pyramid, XII between pyramid and olive. The ventral exits mark ventral nuclei, and the exits face the structures they move.' },
        { label: 'The dorsal exception', explanation: 'The trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level, yet its fibers turn and run dorsally, crossing the midline inside the superior medullary velum before emerging just below the inferior colliculus.' },
        { label: 'The crossing that explains the exit', explanation: 'The decussation is complete: the left nucleus innervates the right superior oblique. For fibers that have already crossed, the dorsal surface is simply the shortest route out of the stem — the exit and the crossing are the same fact.' },
        { label: 'The price of the law', explanation: 'A trochlear palsy is therefore contralateral: the affected superior oblique points to a lesion in the opposite midbrain, and the head-tilt the patient adopts reads as the sign’s signature. No other cranial nerve flips its side at the exit.' },
      ],
      result: 'IV exits dorsally below the inferior colliculus because its fibers have already decussated in the superior medullary velum — the only dorsal exit and the only complete crossing are one law, and the trochlear sign is priced to the opposite side.',
    },
    { kind: 'heading', text: 'The pons: the bulge that serves the cerebellum' },
    {
      kind: 'para',
      text:
        'The pons is the level you can name from across the room: its ventral bulge is the transverse fibers’ doing. The pontine nuclei — the bulges themselves — receive the cortex’s plans and hand them sideways, and the transverse fibers arising there curve around the stem into the middle cerebellar peduncle, the cerebellum’s great input road. The through-traffic runs among them: the corticospinal and corticobulbar bundles pass through the pons broken into small scattered bundles, woven between the crossing fibers — which is why a small pontine lesion can price a big motor deficit. Behind the bulge the stem opens into the floor of the fourth ventricle, and above, between the superior cerebellar peduncles, the superior medullary velum stretches as the ventricle’s upper roof — the same velum the trochlear fibers cross in the midbrain above. The pons’ shape is its function made visible: a bridge, bulging because it bridges cortex to cerebellum.',
    },
    {
      kind: 'para',
      text:
        'The pons owns 4 exits and seats them in order. V leaves laterally at mid-pons, its large motor root medial and its sensory root lateral. VI leaves at the pontomedullary junction, between pons and pyramid — the most medial nerve at the junction. VII and VIII leave laterally at the same junction, VII medial to VIII, the pair that carries face and hearing out through one neighbourhood. Behind the exits the nuclei honour the rule of thumb. The motor V nucleus stands in the upper pons — the masticatory motor pool, driving the muscles of chewing — with the main sensory V nucleus lateral to it, receiving the face’s touch. In the lower pons the abducens nucleus sits just under the ventricle’s floor, and the facial nucleus lies deeper and further from the midline — its fibers climb, loop over the abducens nucleus, and only then turn ventrally to leave. The loop makes the bump: the facial colliculus on the floor is the facial fibers’ shadow over the abducens nucleus beneath.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The floor bump that pairs VI with VII',
      text:
        'A lesion of the lower pontine floor strikes twice at once: the abducens nucleus where it sits and the facial fibers where they loop over it. The result is the pairing the level predicts — an eye that cannot turn outward beside a facial palsy — and the bump named the facial colliculus is the loop’s visible shadow. Seat the nuclei by the floor and the pairing explains itself; memorise the pairing without the floor and it never quite holds.',
    },
    { kind: 'heading', text: 'The medulla: pyramids, olive and the great crossing' },
    {
      kind: 'para',
      text:
        'Ventrally the medulla wears its census on its face: the 2 pyramids, flanking the anterior median fissure, each carrying about 1 million fibers — the corticospinal complement gathered again after threading the pons’ weave — so the pair carries about 2 million. At the medulla’s lower end happens the stem’s great event: the pyramidal decussation, where 75 to 90% of those fibers cross the midline — Last’s live range — and the lesson pins the teaching figure at 85%. About 1.7 million fibers swap sides; the 15% that stay uncrossed continue as the anterior corticospinal tract, the smaller twin lesson 6.1 drew in its decussation panel. The crossing is why the cord’s receipt reads the way it does: a hemisection above the medulla prices its weakness on the same side as the lesion, because the motor line had already swapped below; the medulla is where the swap happens. Name the pyramids and you have named the stem’s whole motor through-traffic, gathered, counted and about to cross.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The pyramidal decussation close up: each pyramid carries about 1 million fibers, the pair about 2 million; 85% cross (Last’s live range of 75 to 90%) to run as the lateral corticospinal tract, and the 15% that stay uncrossed form the anterior corticospinal tract — lesson 6.1’s panel continued.',
      svg: anat62Fig3({ aria: 'the pyramidal decussation close up with two pyramids of 1 million fibers each, 85 percent crossing and 15 percent staying uncrossed as the anterior corticospinal tract' }),
    },
    {
      kind: 'para',
      text:
        'Beside each pyramid bulges the olive, the medulla’s most graceful landmark: the inferior olivary nucleus inside is folded into a crenated C, a crumpled bag of grey matter whose fibers swing across the midline to the cerebellum, pairing this level with the movement register above. Dorsally, where lesson 6.1’s dorsal columns arrive, stand the gracile and cuneate tubercles — the bumps over the nuclei gracilis and cuneatus, the columns’ first relay. The fine touch, vibration and proprioception that climbed the cord’s dorsal columns synapse here, and only then cross and climb to the thalamus; the medulla is the level where the ascending story changes trains, which is why 6.1’s hemisection prices its dorsal-column loss on the lesion’s own side below the crossing and why the tubercles deserve their place in the register.',
    },
    {
      kind: 'para',
      text:
        'The medulla owns 4 exits, and they leave in anatomical order. IX and X leave lateral to the olive, as rootlets in the groove behind it — the swallow-and-voice pair — and XI climbs from the cord through the foramen magnum to leave with them. XII leaves as rootlets between pyramid and olive, the most medial exit of the level, the tongue’s own doorway. Beneath the floor sit the level’s 4 floor nuclei: the hypoglossal nucleus under the midline bump, driving the tongue; the dorsal vagal nucleus under the lateral bump, the heart’s and gut’s parasympathetic seat; the nucleus solitarius lateral to the dorsal vagal nucleus, receiving taste and the viscera’s afferent news; and the nucleus ambiguus, seated deeper — the larynx, pharynx and palate motor pool, the muscles that swallow and phonate. The ambiguus is the nucleus whose failure has a spoken signature: when its supply fails, the voice falls and swallowing fails with it — the link 6.4’s Wallenberg receipt will price in full.',
    },
    { kind: 'heading', text: 'The floor of the fourth ventricle' },
    {
      kind: 'para',
      text:
        'The fourth ventricle’s floor is the register’s map table: a diamond — the rhomboid fossa — with the pons’ half above, the medulla’s half below, and the median sulcus running down the middle. In the pons’ half sits the facial colliculus, the abducens nucleus under the facial fibers’ loop. In the medulla’s half sit the 2 trigones: the hypoglossal trigone at the midline, its nucleus beneath it; the vagal trigone lateral, over the dorsal vagal nucleus; and lateral still, the nucleus solitarius with the vestibular areas along the floor’s rim. The rule of thumb reads the whole map at once: the nuclei sit near the floor of the CSF space at their level — beside the aqueduct in the midbrain, on the ventricle’s floor in the pons and medulla — so a bump on the floor is a nucleus’ address, not a decoration. For example, read the floor by columns:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the motor column hugs the midline — III, IV, VI and XII, with the motor V pool beside them, all seated near the floor’s centre where their exits run shortest',
        'the sensory column sits lateral — the main sensory V pool, the solitarius and the vestibular areas, holding the floor’s lateral strip where the body’s news arrives',
        'the autonomic column runs between — the dorsal vagal nucleus in the floor’s middle distance, the heart’s and gut’s parasympathetic seat, priced by the vagal trigone above it',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The fourth ventricle’s floor: the median sulcus, the facial colliculus in the pons’ half, the hypoglossal trigone at the midline and the vagal trigone lateral in the medulla’s half, with the solitarius lateral to the dorsal vagal nucleus — the nuclei’s seats on the floor of the CSF space.',
      svg: anat62Fig4({ aria: 'the fourth ventricle floor map with median sulcus, facial colliculus, hypoglossal trigone, vagal trigone, solitarius and vestibular areas labelled' }),
    },
    { kind: 'heading', text: 'The census closed: one map, the syndromes priced' },
    {
      kind: 'para',
      text:
        'The 3 levels now close into one map, and the map is the lesson’s spine. Read the census downward — the midbrain’s 2, the pons’ 4, the medulla’s 4 — and read each level’s exits against its nuclei’s seats; the table below is the register the drill set audits. Every exam stem on the brainstem is answered by the same three moves: name the level from the exits, seat the nuclei by the floor, price the through-lines that run beside them. The through-lines are the lesson 6.1 columns — corticospinal below the decussation, dorsal columns already relayed or not yet, spinothalamic running the stem’s side — and 2 syndromes price them at survey depth: Weber’s at the midbrain, Wallenberg’s at the medulla. The full receipts wait for lesson 6.4; here the levels explain the crossings, which is the whole point of naming them.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The CN register by level: 2 + 4 + 4 = 10, each exit with its position and its nucleus’s seat.',
      head: ['Level', 'Exits', 'Where they leave', 'The nuclei’s seat'],
      rows: [
        ['midbrain', 'III · IV', 'III ventral from the medial crus; IV dorsal below the inferior colliculus, decussating', 'ventral to the aqueduct — III at the superior colliculus level, IV at the inferior colliculus level'],
        ['pons', 'V · VI · VII · VIII', 'V lateral at mid-pons; VI between pons and pyramid; VII and VIII lateral at the junction', 'motor V in the upper pons, main sensory V beside it; abducens in the lower pons just under the floor; facial deeper, looping over'],
        ['medulla', 'IX · X · XI · XII', 'IX and X lateral to the olive; XI behind them; XII between pyramid and olive', 'hypoglossal and dorsal vagal under their trigones; solitarius lateral to the dorsal vagal; ambiguus deeper — the larynx, pharynx and palate pool'],
      ],
    },
    {
      kind: 'equation',
      latex: '\\text{brainstem nerves} = 2 + 4 + 4 = 10 \\tag{1}',
      note: 'the midbrain owns 2, the pons 4, the medulla 4; I and II stay with the forebrain, so the twelve close as $10 + 2 = 12$.',
    },
    {
      kind: 'para',
      text:
        'Weber’s syndrome prices the midbrain in one line. A lesion where III leaves — at the medial crus — cuts the oculomotor fibers and, beside them, the corticospinal fibers of the crus. Those motor fibers sit above the pyramidal decussation, so their loss falls on the opposite side of the body: the receipt is an ipsilateral III palsy with a contralateral hemiplegia — the eye falls on the lesion’s side, the body on the other. The levels explain the crossings, and Weber’s is the receipt that proves it: no list of nerves prices this stem; only the knowledge that the midbrain’s crura carry motor fibers still awaiting their crossing does.',
    },
    {
      kind: 'para',
      text:
        'Wallenberg’s lateral medullary syndrome prices the medulla’s lateral floor. Its territory is the posterior inferior cerebellar artery’s and the vertebral’s, and its spoken sign is the nucleus ambiguus’: dysphagia and hoarseness, because the larynx, pharynx and palate motor pool loses its supply. The sensory half-line is the same crossing-logic in reverse: the face’s pain-temperature fibers have not yet crossed at this height while the body’s already have, so the two losses split at the midline — but the full receipt, with its Horner’s and its vertigo, waits for lesson 6.4. Here the ambiguity of one nucleus is the lesson: seat the ambiguus beside the floor’s lateral strip, and the voice’s failure names the medulla’s side.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The crossing trap',
      text:
        'Above the pyramidal decussation, a motor-line lesion prices its weakness on the opposite side; below it, on the same side. The same fiber carries two prices, and the flip happens at one address — the medulla’s lower end. Always ask first: is the lesion above or below the crossing? Weber’s receipt, the hemisection receipt of 6.1 and the trochlear’s flipped sign all answer by that single question.',
    },
    {
      kind: 'derivation',
      title: 'The pyramid census, from fibers to crossing fibers',
      statement:
        'Derive the crossing arithmetic from the census: the pyramids’ fiber counts and Last’s live range fix how many fibers swap sides at the decussation.',
      steps: [
        { label: 'Each pyramid’s count', explanation: 'The corticospinal complement gathers into the medulla’s 2 pyramids; each carries about 1 million fibers — the count Last’s ground pins at the pyramid, not the tract.' },
        { label: 'The pair’s total', explanation: 'So the pair carries about 2 million: $1{,}000{,}000 \\times 2 = 2{,}000{,}000$ fibers gathered before the great crossing.' },
        { label: 'The live range', explanation: 'Last’s range for the decussation runs 75 to 90%; the teaching figure pins 85% — a live range, because the measured share varies between people.' },
        { label: 'The crossing arithmetic', explanation: '85% of 2 million is about 1.7 million fibers that swap sides; the uncrossed 15% is about 0.3 million, running on ventrally as the anterior corticospinal tract.' },
      ],
      result: 'The pair carries $2{,}000{,}000$ fibers; 85% of them — about 1.7 million — cross at the pyramidal decussation, and the 0.3 million that stay uncrossed are the anterior corticospinal tract of 6.1’s panel.',
    },
    {
      kind: 'formula',
      name: 'The brainstem census',
      latex: '\\text{brainstem nerves} = 2 + 4 + 4 = 10',
      note: 'midbrain 2 (III, IV), pons 4 (V to VIII), medulla 4 (IX to XII); I and II are forebrain nerves, so the twelve close as 10 + 2.',
    },
    {
      kind: 'formula',
      name: 'The pyramid census',
      latex: '\\text{pyramid fibers} = 1{,}000{,}000 \\times 2 = 2{,}000{,}000',
      note: 'each pyramid about 1 million fibers; 85% cross (inside Last’s 75 to 90 live range) — about 1.7 million swap sides, 0.3 million stay uncrossed.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — naming the level from the exits alone',
      steps: [
        'Take the finding: a stem describes 2 exits — one leaving ventrally from the medial part of a fiber mass, one leaving dorsally just below a bump — and asks which level of the exchange is in section.',
        'Now the dorsal exit: only IV leaves dorsally, and it leaves just below the inferior colliculus — that exit alone names the level as the midbrain.',
        'So the census agrees: the midbrain owns 2 exits, III and IV — a ventral exit from the medial crus is III’s, and the pair closes the census at 2.',
        'Check the nuclei’s seats: both sit ventral to the aqueduct, III at the superior colliculus level and IV at the inferior colliculus level — the rule of thumb confirms the level’s address.',
        'Hence the level is the midbrain: 2 exits, III ventral and IV dorsal, with both nuclei seated beside the aqueduct.',
      ],
      answer: 'The midbrain — the dorsal exit below the inferior colliculus is IV’s alone, the ventral exit from the medial crus is III’s, and the aqueduct’s side seats both nuclei.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the pyramid census, from fibers to crossing fibers',
      steps: [
        'Take the finding: a section at the medulla’s lower end shows the 2 pyramids meeting the pyramidal decussation, and the stem asks how many fibers swap sides there.',
        'Now the count: each pyramid carries about 1 million fibers, so the pair carries about 2 million gathered before the crossing.',
        'So the share: Last’s live range runs 75 to 90% crossing, and the teaching figure pins 85%.',
        'Check the arithmetic: 85% of 2 million is about 1.7 million fibers crossing; the uncrossed 15% is about 0.3 million, continuing ventrally as the anterior corticospinal tract.',
        'Hence about 1.7 million fibers swap sides at the pyramidal decussation and about 0.3 million stay uncrossed.',
      ],
      answer: 'About 1.7 million fibers cross — 85% of the pair’s 2 million — and the 0.3 million that stay uncrossed form the anterior corticospinal tract.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — why a trochlear palsy points to the other side',
      steps: [
        'Take the finding: a patient tilts the head to compensate for a weak superior oblique, and the stem asks which side of the midbrain houses the at-fault nucleus.',
        'Now the anatomy: the trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level, but its fibers cross in the superior medullary velum before leaving dorsally.',
        'So the side: because the decussation is complete, the nucleus on one side serves the superior oblique of the other eye — the affected eye points to the opposite nucleus.',
        'Check the law: IV is the only dorsal exit and the only complete crosser; no other cranial-nerve sign flips its side at the exit.',
        'Hence a trochlear palsy is contralateral: the weak superior oblique prices the lesion to the opposite side of the midbrain.',
      ],
      answer: 'Contralateral — the trochlear fibers decussate in the velum, so the affected superior oblique names the opposite midbrain as the lesion’s seat.',
    },
    { kind: 'heading', text: 'Exam corner: the census as stem shapes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE drill the CN table as a census exam — which level owns which nerves, and at which surface each leaves. USMLE Step 1 frames the brainstem-section stems: a labelled cross-section, a lesion’s address, and a sign to predict from the nuclei’s seats. MCAT asks the level map in survey form — which structure sits in which level, and what the decussation changes. NEXT joins the same drill with the clinical receipts attached. Four numbers carry the whole corner: the 2 + 4 + 4 census, the trochlear law, the 80% nigra law and the pyramid census — recall them cold and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the census is a framing, not a citation. What the framing honestly earns is compression. Recite the register aloud — 2, then 4, then 4; III ventral, IV dorsal and crossed; V lateral at mid-pons, VI medial at the junction, VII and VIII lateral; IX and X behind the olive, XII between pyramid and olive; 1 million a pyramid, 85% crossing, 0.3 million staying; 80% nigra loss — and every stem above answers from the same breath. The census also audits itself: a recital that does not sum to 10 has lost a nerve, and the lost nerve names the missed level.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The landmark register at a glance: each level’s dorsal and ventral landmarks, and the price of injury.',
      head: ['Level', 'Dorsal landmarks', 'Ventral and lateral landmarks', 'The price'],
      rows: [
        ['midbrain', 'the tectum — 4 colliculi in 2 pairs; the aqueduct between tectum and tegmentum', 'the crura with the corticospinal fibers; the substantia nigra band; the red nucleus; the peduncle decussation', 'an ipsilateral III palsy with a contralateral hemiplegia (Weber’s); 80% nigra loss — parkinsonism'],
        ['pons', 'the 4th ventricle’s floor with the facial colliculus; the superior medullary velum above', 'the transverse bulge feeding the middle cerebellar peduncle; the dispersed corticospinal bundles', 'a floor lesion pairs an outward-gaze palsy with a facial palsy; scattered fibers price big motor deficits'],
        ['medulla', 'the gracile and cuneate tubercles — the dorsal columns’ first relay; the trigones with the solitarius lateral', 'the pyramids and the great crossing; the olive over the crenated C', 'the crossing flips the motor sides; the ambiguus’ failure is dysphagia and hoarseness (Wallenberg’s)'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'midbrain tectum', def: 'The midbrain’s roof: 4 colliculi in 2 pairs — the superior pair for visual reflexes, the inferior pair for the auditory relay — with the aqueduct just below.' },
        { term: 'cerebral aqueduct', def: 'The aqueduct of Sylvius: the narrow channel between tectum and tegmentum joining the 3rd ventricle to the 4th, with the III and IV nuclei seated ventral to it.' },
        { term: 'substantia nigra', def: 'The midbrain’s dark pigmented band between tegmentum and crus; dopaminergic in its compact layer, and its failure is priced at about 80% cell loss before parkinsonism follows.' },
        { term: 'pyramidal decussation', def: 'The great crossing at the medulla’s lower end: 75 to 90% of the pyramids’ fibers swap sides — the lesson pins 85%; the uncrossed 15% runs on as the anterior corticospinal tract.' },
        { term: 'medullary pyramids', def: 'The ventral pair flanking the anterior median fissure, each about 1 million corticospinal fibers — about 2 million in the pair, gathered to cross.' },
        { term: 'inferior olive', def: 'The bulge over the inferior olivary nucleus, folded into a crenated C; its fibers swing across the midline to the cerebellum, pairing the level with the movement circuits.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'pons transverse fibers', def: 'The pontine nuclei’s fibers curving sideways into the middle cerebellar peduncle — the bulge’s own cargo and the cerebellum’s great input road.' },
        { term: 'fourth ventricle', def: 'The CSF space between pons, medulla and cerebellum; its floor is the nuclei’s map, with the facial colliculus in the pons’ half and the trigones in the medulla’s.' },
        { term: 'cranial-nerve nuclei columns', def: 'The floor’s organisation: a motor column hugging the midline, a sensory column lateral, an autonomic column between — read against the floor of the CSF space at each level.' },
        { term: 'facial colliculus', def: 'The pons’ floor bump: the facial fibers’ loop over the abducens nucleus — why a lower floor lesion pairs an outward-gaze palsy with a facial palsy.' },
        { term: 'nucleus ambiguus', def: 'The medulla’s deeper motor pool for the larynx, pharynx and palate; its failure is dysphagia and hoarseness — the spoken sign of the lateral medullary receipt.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The census closes and the map reads: 3 levels stepped down the stalk, 10 exits priced at their surfaces, the nuclei seated by the floor of the CSF space, the pyramids counted and crossed at 85%, the nigra’s dark band carrying the 80% law, and the trochlear nerve crossing where every other nerve runs straight. The next lesson steps out of the stalk and onto the hemisphere’s surface with lesson 6.3, The Language Areas’ Honesty: Broca’s and Wernicke’s areas priced by what their loss costs, the arcuate fasciculus joining them, and the dominance census that explains why the left hemisphere speaks for most of us. When it asks which area says and which hears, the answer will be priced in exactly the level-and-sign language you have just drilled.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the levels named',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the CN census by level and name every nerve at its level.',
              solution: [
                'Setup: the census closes as a sum, so build it level by level.',
                'Now the midbrain: 2 exits — III ventral and IV dorsal, the only dorsal exit.',
                'So the pons: 4 exits — V lateral at mid-pons, VI between pons and pyramid, VII and VIII lateral at the junction.',
                'Check the medulla: 4 exits — IX and X lateral to the olive, XI behind them, XII between pyramid and olive.',
                'Check the sum: 2 + 4 + 4 = 10, with I and II priced to the forebrain.',
                'Hence the census reads 2 + 4 + 4 = 10 — midbrain III and IV, pons V to VIII, medulla IX to XII.',
              ],
              answer: 'Midbrain 2 (III, IV), pons 4 (V, VI, VII, VIII), medulla 4 (IX, X, XI, XII) — 2 + 4 + 4 = 10, with I and II staying with the forebrain.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The CN census ladder: 2 + 4 + 4 = 10, level by level with the forebrain pair aside.',
                  svg: anat62Sol1({ aria: 'the cranial nerve census ladder with midbrain 2 exits, pons 4 exits and medulla 4 exits summing to 10' }),
                },
              ],
            },
            {
              q: 'Name the tectum’s colliculi and the job of each pair.',
              solution: [
                'Setup: the tectum is the midbrain’s roof, so split it into pairs first.',
                'Now the superior pair: they serve visual reflexes — the turn of head and eyes toward a sudden sight.',
                'So the inferior pair: they serve the auditory relay, the last station before sound climbs to the thalamus.',
                'Check the count: 2 pairs make 4 colliculi, all dorsal to the aqueduct.',
                'Hence the tectum carries 4 colliculi — the superior pair for visual reflexes, the inferior pair for hearing’s relay.',
              ],
              answer: '4 colliculi in 2 pairs: the superior pair for visual reflexes, the inferior pair for the auditory relay.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'State the rule of thumb and apply it to the midbrain’s nuclei.',
              solution: [
                'Setup: the rule organises every nucleus, so state it once and seat two nuclei by it.',
                'Now the rule: the nuclei sit near the floor of the CSF space at their level.',
                'So the midbrain’s space is the aqueduct, and both III and IV sit ventral to it.',
                'Check the heights: III seats at the superior colliculus level, IV at the inferior colliculus level — the same floor, two heights.',
                'Hence the rule seats III and IV ventral to the aqueduct, one at each colliculus height.',
              ],
              answer: 'The nuclei sit near the floor of the CSF space; in the midbrain that floor is the aqueduct, with III at the superior colliculus and IV at the inferior colliculus.',
            },
            {
              q: 'Name the pons’ exits at the pontomedullary junction and give each one’s position.',
              solution: [
                'Setup: the junction carries 3 of the pons’ 4 exits, so order them medial to lateral.',
                'Now the most medial: VI leaves between pons and pyramid — the junction’s midline nerve.',
                'So the lateral pair: VII and VIII leave lateral at the junction, VII medial to VIII.',
                'Check the fourth: V leaves separately, lateral at mid-pons, above the junction.',
                'Hence VI is medial between pons and pyramid, VII and VIII lateral with VII medial to VIII, and V stands alone at mid-pons.',
              ],
              answer: 'VI between pons and pyramid; VII and VIII lateral at the junction, VII medial to VIII; V lateral at mid-pons above them.',
            },
            {
              q: 'Name the medulla’s ventral pair and say what each carries or overlies.',
              solution: [
                'Setup: the medulla’s ventral face carries 2 named bulges, so take them in order.',
                'Now the medial bulge: the pyramid, carrying the corticospinal fibers — about 1 million a side.',
                'So the lateral bulge: the olive, overlying the inferior olivary nucleus folded into a crenated C.',
                'Check the doorway between: XII leaves as rootlets between pyramid and olive — the gap the 2 bulges mark.',
                'Hence the pyramid carries the motor line and the olive serves the cerebellum, with XII exiting between them.',
              ],
              answer: 'The pyramid (the corticospinal fibers, about 1 million each) and the olive (the crenated inferior olivary nucleus); XII exits between them.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the pyramid census: how many fibers does each pyramid carry, how many cross, and how many stay?',
              solution: [
                'Setup: the census has 3 numbers — per pyramid, the crossing share, the uncrossed remainder — so fix them in order.',
                'Now the count: each pyramid carries about 1 million fibers, so the pair carries about 2 million.',
                'So the share: Last’s live range is 75 to 90% crossing, pinned at the teaching figure of 85%.',
                'Check the arithmetic: $2{,}000{,}000 \\times 0.85 = 1{,}700{,}000$ — about 1.7 million fibers cross.',
                'Check the remainder: $2{,}000{,}000 - 1{,}700{,}000 = 300{,}000$ — about 0.3 million stay uncrossed as the anterior corticospinal tract.',
                'Hence each pyramid carries about 1 million fibers; about 1.7 million cross and about 0.3 million stay.',
              ],
              answer: 'About 1 million fibers each (2 million in the pair); about 1.7 million cross at 85%, leaving about 0.3 million uncrossed as the anterior corticospinal tract.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The pyramid census split: 85% cross as 1.7 million fibers, 15% stay as 0.3 million.',
                  svg: anat62Sol2({ aria: 'the pyramid census split bar with 85 percent crossing as 1.7 million fibers and 15 percent staying as 0.3 million' }),
                },
              ],
            },
            {
              q: 'Walk the trochlear uniqueness: where does IV exit, and why is its palsy contralateral?',
              solution: [
                'Setup: IV breaks 2 rules at once — the exit and the crossing — so take them in order.',
                'Now the exit: IV is the only cranial nerve to leave dorsally, just below the inferior colliculus.',
                'So the crossing: its fibers decussate completely in the superior medullary velum before they emerge.',
                'Check the consequence: the nucleus on one side serves the superior oblique of the other eye, so the weak eye names the opposite nucleus.',
                'Hence IV exits dorsally below the inferior colliculus and its palsy is contralateral — exit and crossing are one law.',
              ],
              answer: 'The only dorsal exit, below the inferior colliculus; the complete velum decussation makes the palsy contralateral.',
            },
            {
              q: 'Seat the medulla’s floor nuclei: which nucleus sits under which bump?',
              solution: [
                'Setup: the floor’s bumps are the nuclei’s addresses, so walk the floor from midline outward.',
                'Now the midline bump: the hypoglossal trigone, with the hypoglossal nucleus beneath it.',
                'So the lateral bump: the vagal trigone, over the dorsal vagal nucleus — the parasympathetic seat.',
                'Check lateral still: the nucleus solitarius lies lateral to the dorsal vagal nucleus, receiving taste and visceral news.',
                'Check the pons’ half: the facial colliculus there is the facial loop over the abducens nucleus.',
                'Hence hypoglossal under the midline trigone, dorsal vagal under the lateral trigone, solitarius lateral to it.',
              ],
              answer: 'Hypoglossal nucleus under the midline hypoglossal trigone; dorsal vagal under the lateral vagal trigone; solitarius lateral to the dorsal vagal nucleus.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The floor map in mini: the trigones and the loop seated on the floor of the CSF space.',
                  svg: anat62Sol3({ aria: 'miniature fourth ventricle floor map with facial colliculus, hypoglossal trigone, vagal trigone and solitarius labelled' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Place the pons’ trigeminal and gaze nuclei: where does each sit?',
              solution: [
                'Setup: the pons’ nuclei obey the rule of thumb, so seat each by the floor and the height.',
                'Now the upper pons: the motor V nucleus — the masticatory motor pool — with the main sensory V nucleus lateral to it.',
                'So the lower pons: the abducens nucleus just under the ventricle’s floor.',
                'Check the deeper seat: the facial nucleus lies deeper and further from the midline, its fibers looping over the abducens to make the colliculus.',
                'Hence motor V and main sensory V in the upper pons, abducens under the lower floor, facial deeper behind the loop.',
              ],
              answer: 'Motor V (the masticatory pool) in the upper pons with main sensory V lateral; abducens in the lower pons just under the floor; facial deeper and further from the midline, looping over.',
            },
            {
              q: 'Price Weber’s syndrome in one line: why does a midbrain lesion give an ipsilateral III palsy with a contralateral hemiplegia?',
              solution: [
                'Setup: the receipt has 2 signs on opposite sides, so separate the fibers each sign prices.',
                'Now the eye: III leaves ventrally from the medial crus, so a lesion there cuts the nerve on its own side.',
                'So the body: the crus carries corticospinal fibers above the pyramidal decussation — they have not yet crossed.',
                'Check the flip: because the fibers will cross below the midbrain, the weakness falls on the opposite side.',
                'Hence an ipsilateral III palsy with a contralateral hemiplegia — the levels explain the crossings.',
              ],
              answer: 'III is cut at its exit on the lesion’s side; the corticospinal fibers beside it have yet to cross, so the body’s weakness falls contralaterally.',
            },
            {
              q: 'Name the nucleus ambiguus’ pool and the sign its failure speaks.',
              solution: [
                'Setup: the ambiguus is the medulla’s deeper motor pool, so name what it drives first.',
                'Now the pool: the larynx, pharynx and palate — the muscles that swallow and phonate.',
                'So the sign: when its supply fails, swallowing fails and the voice falls — dysphagia and hoarseness.',
                'Check the receipt: those spoken signs belong to the lateral medullary (Wallenberg) syndrome, whose full receipt 6.4 owns.',
                'Hence the ambiguus drives the larynx, pharynx and palate, and its failure speaks as dysphagia and hoarseness.',
              ],
              answer: 'The larynx, pharynx and palate motor pool; its failure is dysphagia and hoarseness — the Wallenberg receipt’s spoken sign.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the whole register in one drill: for each level, give the exits, their positions and the nuclei’s seats.',
              solution: [
                'Setup: the drill reads the map downward, so take the levels in order.',
                'Now the midbrain: III ventral from the medial crus and IV dorsal below the inferior colliculus; both nuclei ventral to the aqueduct at their colliculus heights.',
                'So the pons: V lateral at mid-pons, VI between pons and pyramid, VII and VIII lateral at the junction; motor V upper, main sensory V beside it, abducens under the lower floor, facial deeper.',
                'Check the medulla: IX and X lateral to the olive, XI behind, XII between pyramid and olive; hypoglossal and dorsal vagal under their trigones, solitarius lateral, ambiguus deeper.',
                'Check the closure: the census sums to 10, with I and II priced to the forebrain.',
                'Hence the register reads 2, then 4, then 4 — every exit with its position and every nucleus with its floor seat.',
              ],
              answer: 'Midbrain 2 (III ventral, IV dorsal), pons 4 (V, VI, VII, VIII as positioned), medulla 4 (IX to XII as positioned) — nuclei seated by the floor, census closed at 10.',
            },
            {
              q: 'Trace the dorsal columns to the medulla: what do the tubercles mark, and what changes there?',
              solution: [
                'Setup: lesson 6.1’s dorsal columns end at a relay, so follow them upward.',
                'Now the arrival: the gracile and cuneate fibers climb the cord and synapse in the medulla’s tubercles — the columns’ first relay.',
                'So the change: from the nuclei gracilis and cuneatus, the second-order fibers cross and climb to the thalamus.',
                'Check the price: because the relay sits in the medulla, a cord lesion prices its dorsal-column loss on the same side, as the hemisection receipt showed.',
                'Hence the tubercles mark the first relay, where the ascending story changes trains and crosses.',
              ],
              answer: 'The gracile and cuneate tubercles are the dorsal columns’ first relay; there the fibers synapse, cross and climb — so cord-level loss stays ipsilateral.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a 3-step drill route across the brainstem that recovers every level; justify each step by a census.',
              solution: [
                'Setup: the route must re-derive the register, not recite it, so each step must close a count.',
                'Now step 1, the levels: name the 3 levels in order — midbrain, pons, medulla — because every exit belongs to 1 level.',
                'So step 2, the exits: take each level’s exits in order — 2, then 4, then 4 — until the sum closes at 10 with I and II aside; a missed nerve breaks the sum and is caught at once.',
                'Check step 3, the seats: sit each exit’s nucleus by the floor of the CSF space — the aqueduct’s side above, the ventricle’s floor below — and price the through-lines beside them.',
                'Hence levels, then exits, then seats: a 3-step route that audits itself, because every step ends in a count that must close.',
              ],
              answer: 'Name the 3 levels, take the exits until 2 + 4 + 4 closes at 10, then seat every nucleus by the floor — a self-auditing route through the register.',
            },
            {
              q: 'Audit the crossings: list the crossings that price the levels and say what each one flips.',
              solution: [
                'Setup: the brainstem prices signs through crossings, so gather them at their addresses.',
                'Now the motor crossing: the pyramidal decussation at the medulla’s lower end — 85% of the pyramids’ fibers swap sides, so motor signs flip there.',
                'So the sensory crossing: the dorsal columns’ second-order fibers cross just above, after the tubercles’ first relay — so a cord lesion prices sensory loss on its own side, and a lesion above the relay prices the opposite side.',
                'Check the nerve crossing: IV decussates completely in the velum, so a trochlear palsy points to the opposite nucleus — the only cranial-nerve sign that flips.',
                'Check the rule they share: ask first whether the lesion sits above or below each crossing; the answer fixes the sign’s side.',
                'Hence 3 crossings price the register — pyramidal, sensory and trochlear — and each flips its sign at its own address.',
              ],
              answer: 'The pyramidal decussation (motor signs flip), the dorsal-column relay’s crossing just above it, and the trochlear’s velum decussation — each flips its sign at its own address.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the exchange, 5 items',
      items: [
        {
          q: 'The brainstem hosts how many of the 12 cranial nerves?',
          options: [
            'every one of the twelve',
            '10 — III to XII',
            'the motor half only',
            'all but the optic nerve',
            '2 — the midbrain’s pair',
          ],
          answer: 1,
          explain:
            'The exchange hosts 10 — III to XII, counted 2 + 4 + 4: option (b). Why the wrong options fail: (a) counts the forebrain nerves in — I and II plug into the cerebrum, never into the stalk; (c) drops the sensory nerves the census owns; (d) invents a census no level table carries — II is not the only forebrain nerve, I goes with it; (e) names only the midbrain’s pair. Only (b) closes the census at 2 + 4 + 4 = 10.',
        },
        {
          q: 'The trochlear nerve (IV) is unique because it:',
          options: [
            'exits ventrally beside the oculomotor nerve',
            'lacks a nucleus inside the brainstem',
            'is the only cranial nerve to exit dorsally — and it decussates',
            'runs with the vestibulocochlear nerve at the junction',
            'supplies the lateral rectus muscle',
          ],
          answer: 2,
          explain:
            'IV is the only cranial nerve to leave dorsally, just below the inferior colliculus, and its fibers decussate completely in the superior medullary velum: option (c). Why the wrong options fail: (a) describes III’s ventral exit from the medial crus; (b) is false — the trochlear nucleus sits ventral to the aqueduct at the inferior colliculus level; (d) describes VII and VIII’s lateral exits at the pontomedullary junction; (e) names VI’s muscle, the lateral rectus. Only (c) states the unique-trochlear law whose palsy is priced contralaterally.',
        },
        {
          q: 'At the pontomedullary junction, the exits are:',
          options: [
            'III and IV, both ventral',
            'IX, X and XI, lateral to the olive',
            'V alone, lateral at mid-pons',
            'VI between pons and pyramid, with VII and VIII lateral',
            'XII as rootlets between pyramid and olive',
          ],
          answer: 3,
          explain:
            'The junction carries VI — the most medial, leaving between pons and pyramid — and the VII and VIII pair lateral, VII medial to VIII: option (d). Why the wrong options fail: (a) names the midbrain’s pair; (b) names the medulla’s exits behind the olive; (c) is V’s address — lateral at mid-pons, above the junction; (e) is XII’s medullary doorway. Only (d) reads the junction’s register in the right order, medial to lateral.',
        },
        {
          q: 'Each medullary pyramid carries about:',
          options: [
            'a hundred thousand fibers',
            'ten thousand fibers',
            '2 million fibers — the whole pair’s complement',
            '1 million fibers, so the pair carries about 2 million',
            '85% of the cord’s fibers',
          ],
          answer: 3,
          explain:
            'Each pyramid carries about 1 million corticospinal fibers, so the pair carries about 2 million: option (d). Why the wrong options fail: (a) and (b) undersell the count badly; (c) prices the pair, not the single pyramid; (e) confuses the crossing share with the fiber count — 85% is the share that crosses at the decussation, about 1.7 million of the pair’s 2 million. Only (d) prices the pyramid and the pair together.',
        },
        {
          q: 'Parkinsonism follows when the substantia nigra loses about:',
          options: [
            'a fifth of its cells',
            'about a third of its dopaminergic cells',
            'half of its pigment',
            'about two thirds of its neurons',
            '80% of its dopaminergic cells',
          ],
          answer: 4,
          explain:
            'The pinned law prices the nigra’s failure at about 80% of its dopaminergic cells lost before parkinsonism follows: option (e). Why the wrong options fail: (a), (b) and (d) price the failure too cheap — smaller losses are compensated and stay silent; (c) confuses the pigment with the chemistry — the dark pigment is only the shadow of the dopaminergic cells counted. Only (e) carries the number the law pins: 80% dopaminergic loss, parkinsonism.',
        },
      ],
    },
  ],
}

export const lessonAnat603: Lesson = {
  id: 'anat-the-language-areas-honesty',
  number: '6.3',
  title: 'The Language Areas’ Honesty',
  concepts: [
    'Broca’s area',
    'Wernicke’s area',
    'arcuate fasciculus',
    'Brodmann areas',
    'dominant hemisphere',
    'expressive aphasia',
    'receptive aphasia',
    'conduction aphasia',
  ],
  objectives: [
    'Place the language map on the dominant hemisphere and price the 95% left-dominant split with its 5% atypical remainder.',
    'Pin Broca’s area — BA 44 + 45 in the inferior frontal gyrus — to expressive aphasia’s non-fluent, comprehension-intact register.',
    'Pin Wernicke’s area — BA 22 in the posterior superior temporal gyrus — to receptive aphasia’s fluent, comprehension-lost register.',
    'Trace the arcuate fasciculus from BA 22 to BA 44/45 and derive conduction aphasia as the disconnection receipt: repetition alone lost.',
    'Run the aphasia table at the bedside — fluency, comprehension, repetition — and separate aphasia from dysarthria.',
  ],
  prerequisites: ['anat-the-brainstems-levels-named'],
  blocks: [
    {
      kind: 'para',
      text:
        'The chapter has already wired the cord (6.1) and named the brainstem (6.2); this lesson climbs to the cortex’s own clinical register — the language map, the exam’s favourite localisation and the ward’s most dramatic one. Language is lateralised: it does not live evenly in both hemispheres but concentrates in one, the dominant hemisphere, and in about 95% of people that hemisphere is the left. That single percentage organises everything that follows — which Brodmann areas to pin, which gyrus to name, which stroke silences which sentence — and it states the first honest question of any cortical map: not merely where a function sits, but in whom.',
    },
    {
      kind: 'para',
      text:
        'A map earns the word honest when its legend can be checked against the ground, and the language map’s legend is 3 questions asked at the bedside: is speech fluent, does the patient comprehend, does repetition survive? Ask them in order and every cortical lesion prints a readable receipt — a named aphasia with a named area. This lesson drills that receipt until the grid reads itself: Broca’s area pinned by Brodmann number, Wernicke’s area pinned likewise, the arcuate fasciculus priced as the road between them, and the four classic registers seated on one 2 × 2 grid with repetition as the tiebreaker. The prerequisite is lesson 6.2, The Brainstem’s Levels Named — the levels are behind you now; the cortex is ahead.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the dominant hemisphere',
      text:
        '*The dominant hemisphere* is said to be the hemisphere that carries the language maps — Broca’s area and Wernicke’s area among them — and it is the left hemisphere in about 95% of people. Thus, $\\text{dominant} = \\text{left}$ in about 19 of every 20 people, and the remaining share — about 5% — is right-dominant or bilaterally shared. Dominance is a property of the person, not of the hemisphere: the same gyrus that plans speech in one patient is silent spare cortex in another.',
    },
    {
      kind: 'para',
      text: 'For example, the lateralisation shows itself at every turn of ordinary practice:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a stroke on the left prices the language maps in about 95% of patients, while the mirror stroke on the right usually leaves them intact',
        'a Wernicke-region lesion in the dominant temporal lobe empties speech that still flows, because the store that would catch the emptiness is the store that is down',
        'a Broca-region lesion in the dominant frontal lobe labours the sentence without touching the thought behind it',
        'the same operations on the right price prosody and the pragmatic layer instead — the right hemisphere’s own register, surveyed later in this lesson',
      ],
    },
    { kind: 'heading', text: 'One grid, four cells — the lesson’s spine' },
    {
      kind: 'para',
      text:
        'The spine of this lesson is one grid. Take the 2 bedside questions — is the speech fluent, and does the patient comprehend — and cross them: 2 × 2 gives 4 cells, and the four classic aphasia registers seat themselves, one per cell. Fluent speech with comprehension intact and repetition lost is conduction aphasia; fluent speech with comprehension lost is Wernicke’s receptive aphasia; laboured, effortful speech with comprehension intact is Broca’s expressive aphasia; and when fluency and comprehension fail together the grid reads global aphasia — the whole map down, usually the big vessel’s territory. Repetition is the third axis, the tiebreaker the 2 questions alone cannot show: it is impaired in 3 of the 4 registers and lost ALONE in exactly 1 — conduction — because only there does the lesion sit in the road between the maps rather than in a map. Figure 1 lays the grid out; the sections that follow populate it area by area.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 1 · The fluency × comprehension grid with its four classic cells — conduction, Wernicke, Broca and global — and repetition as the third axis, lost ALONE only in conduction.',
      svg: anat63Fig1({ aria: 'the fluency by comprehension grid with the four classic aphasia cells and repetition as the third axis' }),
    },
    {
      kind: 'para',
      text:
        'The script deserves practice, because the grid is only as good as the questions that feed it. Ask for a sentence, not a word: "tell me what you had for breakfast" forces grammar into the open, and the telegraphic pattern declares itself in one answer. Ask for repetition with a sentence that carries no context to lean on — "the blue door swung shut" — because repetition fails most cleanly when the sentence cannot be paraphrased from guesswork. Ask for comprehension twice: once by instruction ("point to the window"), once by meaning ("does that sentence make sense?"), because the receptive patient may nod along to rhythm while missing every word. And watch awareness throughout: frustration is the expressive register’s signature, calm fluency the receptive one’s. 3 questions, asked in that order, fill the grid before the scanner has finished booting.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two questions run the whole grid',
      text:
        'The grid’s power is compression. Hear "fluent but empty" and you are already in the comprehension-lost column; hear "laboured but aware" and you are in the fluent-no column’s neighbour with comprehension intact. Repetition then splits the one cell the 2 questions cannot separate: a patient who converses well but cannot repeat a sentence has a road lesion — the arcuate fasciculus — not a map lesion. No register demands more than the 3 questions, which is exactly why the table is guaranteed examination ground: it is a pure census, recitable in a breath and checkable at the bedside with no instrument beyond a conversation.',
    },
    { kind: 'heading', text: 'Broca’s area — the motor-speech map' },
    {
      kind: 'para',
      text:
        'Broca’s area is said to be Brodmann areas 44 and 45 taken together, in the inferior frontal gyrus of the dominant hemisphere — the frontal lobe’s lowest fold, just above the sylvian fissure and just ahead of the face’s motor strip. The numbering is Brodmann’s: the cortex’s postal codes, assigned by how the cells stack in each patch, and the exam cites them by number exactly as the last lessons cited tract levels in the cord — BA 44 and BA 45 here, BA 22 in Wernicke. Function is the point of the pin: this patch is the motor-speech map, the place where a sentence you have already thought is assembled into an articulation plan — the ordered programme of tongue, lip and larynx movements that turns intention into sound. Its lesion therefore does not delete thought; it deletes the plan’s execution. And one adjacency receipts itself at once: the strip that programmes speech borders the homunculus’ face-motor cortex, so a Broca-area lesion often drags a contralateral facial weakness along with the language failure — 2 deficits, 1 address.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — expressive (Broca) aphasia',
      text:
        '*Expressive (Broca) aphasia* is said to be the language syndrome of a dominant-hemisphere lesion of Broca’s area — Brodmann areas 44 and 45 in the inferior frontal gyrus — in which speech is non-fluent, laboured and telegraphic while comprehension remains intact and repetition is impaired. Thus, $\\text{fluent} = \\text{no}$, $\\text{comprehends} = \\text{yes}$, $\\text{repeats} = \\text{poorly}$ — the grid’s lower-left cell, priced at BA 44 + 45.',
    },
    {
      kind: 'para',
      text:
        'The bedside picture is easy to hear and hard to forget. Speech is non-fluent — laboured, effortful, telegraphic: content words struggle out ("water... walk... help"), the small connecting grammar falls away, and every sentence costs visible effort. Yet comprehension is intact: ask him to point at the cup and he does; give him a slightly absurd instruction and he catches it; he knows exactly what he wants to say and groans at his own errors, because the listener’s map is fine — only the output map is down. Repetition is impaired as well, and for a structural reason: the arcuate fasciculus lands inside the damaged region, so the copy path from Wernicke to Broca ends inside the lesion. The patient’s honesty is the register’s signature — he is aware, frustrated and correctable, in sharp contrast to the Wernicke patient who never notices anything is wrong.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Tan and the birth of the map',
      text:
        'Broca’s own patient could produce almost exactly 1 syllable — "tan" — yet understood everything said to him, and at post-mortem the lesion sat in the inferior frontal gyrus of the left hemisphere: the first honest proof that a piece of cortex could own a piece of language. Wernicke’s later patients proved the mirror image — fluent, empty speech with comprehension lost — and the 2 registers together built the map this lesson drills. Neither man had imaging; both had the census habit.',
    },
    { kind: 'heading', text: 'Wernicke’s area — the comprehension map' },
    {
      kind: 'para',
      text:
        'Wernicke’s area is said to be Brodmann area 22, in the posterior part of the superior temporal gyrus of the dominant hemisphere — the cortex that hears words and hands them to meaning. If Broca’s patch is the output map, Wernicke’s is the entry: the word-store’s front door, where heard and read language are unpacked into comprehension, and from which the store hands items up the dorsal stream to be spoken. The exam pins it by number and gyrus — BA 22, posterior superior temporal — and prices it by the same logic as Broca’s: destroy the map and the register that depends on it falls. The receipt is receptive aphasia, the mirror image of the expressive one at every axis the grid owns — fluency flips to yes, comprehension flips to no, and the awareness of error, which lived in this map, is lost with it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — receptive (Wernicke) aphasia',
      text:
        '*Receptive (Wernicke) aphasia* is said to be the language syndrome of a dominant-hemisphere lesion of Wernicke’s area — Brodmann area 22 in the posterior superior temporal gyrus — in which speech is fluent but empty of meaning while comprehension is lost, the patient is unaware of the deficit, and repetition is impaired. Thus, $\\text{fluent} = \\text{yes}$, $\\text{comprehends} = \\text{no}$, $\\text{repeats} = \\text{poorly}$ — the grid’s upper-right cell, priced at BA 22.',
    },
    {
      kind: 'para',
      text:
        'The bedside picture is the one that frightens families. Speech is fluent — embarrassingly fluent: rhythm, melody and grammar all intact — but empty. Words come out wrong or invented: jargon, neologisms, circumlocutions that circle a target they never strike. Comprehension is lost: the instruction the Broca patient follows perfectly never lands here, and the conversation is a one-way broadcast. Worst of all, the patient is unaware — the map that would detect his own errors is the map that is down, so he speaks confidently, fluently and emptily, and may look merely confused, or even psychiatric, to the untrained eye. Repetition is impaired, as in the expressive register: the copy path starts at this area’s threshold, so a lesion here damages both the store and the road out of it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Wernicke’s smug fluency',
      text:
        'Caution: fluent does not mean fine. The Wernicke patient’s smooth, confident, content-free speech reads as psychiatric confusion to the unwary, and the deficit hides from the patient himself — the error-detector is inside the lesion. On the ward this is the bed-side honesty this lesson’s title names: the expressive patient tells you the truth about his speech by his frustration; the receptive patient cannot. When a fluent, jargon-speaking patient arrives, test comprehension and repetition before you believe a word of the conversation.',
    },
    { kind: 'heading', text: 'The arcuate fasciculus — the bridge repetition owns' },
    {
      kind: 'para',
      text:
        'Between the 2 maps runs a road, and the road has a name: the arcuate fasciculus, the dorsal stream that arches around the sylvian fissure from Wernicke’s area — BA 22 — forward to Broca’s — BA 44/45 — in the dominant hemisphere. Its job is copying: the heard word leaves the word-store, rides the arc, and arrives at the articulation map as a plan to say it back. That single circuit is the whole anatomy of repetition — ear, BA 22, arcuate, BA 44/45, mouth — a 5-station chain whose middle station is pure connection. And because it is connection, its lesion prints the table’s strangest receipt: cut the road and both maps keep working, so speech stays fluent and comprehension stays intact, but the copy traffic fails alone. Repetition, tested by "repeat what I say", becomes the one bedside probe that localises a lesion to a fibre tract rather than a cortex.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 2 · The dominant hemisphere’s lateral surface: BA 44 + 45 pinned in the inferior frontal gyrus, BA 22 pinned in the posterior superior temporal gyrus, and the arcuate fasciculus arcing around the sylvian fissure between them.',
      svg: anat63Fig2({ aria: 'lateral surface of the dominant hemisphere with BA 44 and 45 and BA 22 pinned and the arcuate fasciculus arcing between them' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — conduction aphasia',
      text:
        '*Conduction aphasia* is said to be the disconnection syndrome of a lesion of the arcuate fasciculus — the dorsal stream joining BA 22 to BA 44/45 around the sylvian fissure — in which speech remains fluent, comprehension remains intact, and repetition alone is lost. Thus, $\\text{fluent} = \\text{yes}$, $\\text{comprehends} = \\text{yes}$, $\\text{repeats} = \\text{no}$ — the grid’s upper-left cell and the aphasia table’s key row: a wiring lesion, not a map lesion.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 3 · The word-repetition circuit as a strip — ear → BA 22 → arcuate → BA 44/45 → mouth — with the conduction cut drawn mid-arc: fluency and comprehension survive while repetition alone falls.',
      svg: anat63Fig3({ aria: 'the word repetition circuit strip with the conduction cut drawn mid arc' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Repetition is the cheapest localising tool on the ward',
      text:
        'Imaging localises a lesion beautifully, but the ward runs on questions, and repetition is the one question that separates map from road with no machine at all. A fluent patient who comprehends yet cannot repeat has a disconnection — the arcuate — before any scanner agrees; a patient who repeats well has both maps joined, and the lesion must sit elsewhere. The test costs 1 sentence and about 5 seconds, which is why the aphasia table keeps its repetition column even though the 2 classic axes are the exam staples: the third axis is the one the ward uses first.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'dominant hemisphere', def: 'The hemisphere carrying the language maps; left-sided in about 95% of people, with the remaining about 5% right-dominant or bilaterally shared.' },
        { term: 'Brodmann area', def: 'One of the numbered patches of Brodmann’s cytoarchitectonic map — the cortex’s postal codes, cited by number: BA 44 + 45 for Broca, BA 22 for Wernicke.' },
        { term: 'Broca’s area', def: 'Brodmann areas 44 and 45 in the inferior frontal gyrus of the dominant hemisphere; the motor-speech map that turns intention into an articulation plan.' },
        { term: 'Wernicke’s area', def: 'Brodmann area 22 in the posterior superior temporal gyrus of the dominant hemisphere; the comprehension map, the word-store’s entry.' },
        { term: 'arcuate fasciculus', def: 'The dorsal stream arching around the sylvian fissure from BA 22 to BA 44/45; the road repetition owns, whose cut is conduction aphasia.' },
      ],
    },
    { kind: 'heading', text: 'The aphasia table — the four registers recited' },
    {
      kind: 'para',
      text:
        'Assemble the three sections and the table builds itself. Broca’s register: non-fluent, comprehends, repetition impaired — the map of speech is down. Wernicke’s register: fluent, comprehension lost, repetition impaired — the map of meaning is down. Conduction: fluent, comprehends, repetition LOST — the road between the maps is down, and the deficit is repetition alone. Global: fluency and comprehension both lost — the whole perisylvian map is down, as a large dominant-MCA event delivers, and repetition fails with everything else. Read the table down its repetition column and the anatomy speaks: impaired when a map is gone, lost ALONE when only the road is gone. That column is why the arcuate row is the table’s key row — it is the one receipt a map lesion cannot fake.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The aphasia census: the four classic registers on the fluency × comprehension grid, with repetition as the third axis.',
      head: ['Register', 'Fluent?', 'Comprehension', 'Repetition', 'The pin'],
      rows: [
        ['Broca (expressive)', 'No — laboured, telegraphic', 'Intact', 'Impaired', 'BA 44 + 45, inferior frontal gyrus'],
        ['Wernicke (receptive)', 'Yes — but empty', 'Lost', 'Impaired', 'BA 22, posterior superior temporal gyrus'],
        ['conduction', 'Yes', 'Intact', 'LOST', 'the arcuate fasciculus, cut mid-arc'],
        ['global', 'No', 'Lost', 'Impaired', 'the whole perisylvian map'],
      ],
    },
    {
      kind: 'para',
      text:
        'Notice where the 4 registers live: every one of them is perisylvian — arranged around the sylvian fissure of the dominant hemisphere. Broca sits at the fissure’s front doorstep in the inferior frontal gyrus; Wernicke sits at its back doorstep in the posterior superior temporal gyrus; the arcuate arcs around the fissure’s rim between them; and a global aphasia is what the region as a whole looks like when the large vessel feeding it fails. The geography is the section’s quiet insight: language is not scattered through the cortex but gathered around 1 cleft, which is why one vessel’s territory can silence the whole census at once — and why the next lesson’s stroke register will read like this lesson’s table with arteries for columns.',
    },
    { kind: 'heading', text: 'The clinical receipts at one-line depth' },
    {
      kind: 'para',
      text:
        'Three receipts complete the ward price of the map, and each is a single line once the anatomy is in hand. The adjacency receipt: Broca’s motor-speech strip borders the homunculus’ face-motor cortex, so the expressive-aphasia patient often arrives with a contralateral facial weakness dragging behind the language failure — the 2 deficits share 1 address, and the examiner expects you to say why. The awareness receipt: the expressive patient is honest because his error-detector survives; the receptive patient is smugly fluent because his error-detector is the lesion — awareness, not fluency, is the honesty axis of the bedside. The trap receipt: neither register is dysarthria.',
    },
    {
      kind: 'para',
      text:
        'Dysarthria deserves its own line of separation because it is the exam’s classic trap. Aphasia is a disorder of language — word choice, comprehension, repetition, the maps themselves. Dysarthria is a disorder of articulation — the muscles and their wiring: slurred, weak, nasal or strained speech whose words remain perfectly chosen and perfectly understood. The bedside probe separates them in one move: give the patient paper and a pen, or listen to what is said rather than how it sounds. A slurred patient who writes fluently and understands everything has a dysarthria — a motor pathway problem below the cortex; a laboured or empty patient whose trouble survives every channel has an aphasia — a dominant-hemisphere map problem. Same mouth, different lesion, different lesson.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic trap — aphasia is not dysarthria',
      text:
        'Examiners price this trap every season: a stem offers slurred speech and waits for you to call it Broca’s. Hold the census: aphasia fails language (words, meaning, repetition) and lives in the dominant hemisphere’s map; dysarthria fails articulation (clarity, volume, rhythm) and lives in the motor pathway — the corticobulbar tract, the nerve nuclei, the neuromuscular junction. The slurred patient who writes well has a motor problem; the laboured patient who also fails at writing and comprehension has a map problem. One question — "what fails?" — separates them at the bedside and in the stem.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'expressive aphasia', def: 'Broca’s register: speech non-fluent, laboured, telegraphic; comprehension intact; repetition impaired; the patient aware and frustrated.' },
        { term: 'receptive aphasia', def: 'Wernicke’s register: speech fluent but empty — jargon and neologisms; comprehension lost; the patient unaware; repetition impaired.' },
        { term: 'conduction aphasia', def: 'The arcuate’s register: fluent, comprehension intact, repetition alone LOST — the disconnection receipt.' },
        { term: 'global aphasia', def: 'Both fluency and comprehension lost, with repetition impaired: the whole perisylvian map down, the large dominant-vessel event’s receipt.' },
        { term: 'dysarthria', def: 'A disorder of articulation, not language: slurred or strained speech with well-chosen words and intact comprehension — a motor pathway lesion, not an aphasia.' },
        { term: 'Wada test', def: 'The pre-surgical probe that prices language dominance by anaesthetising one hemisphere at a time — named here at survey depth as the reason dominance is checked, not assumed.' },
      ],
    },
    { kind: 'heading', text: 'The right hemisphere’s register' },
    {
      kind: 'para',
      text:
        'The dominance bar closes the map: about 95% of people carry language on the left, and about 5% are atypical — right-dominant or bilaterally shared — which is why the Wada test, and its newer imaging cousins, price dominance before elective cortical surgery instead of assuming it. But the right hemisphere is not silent in language; it runs its own register at survey depth. Prosody lives there: the melody, stress and rhythm that make a sentence a threat, a joke or a comfort. The pragmatic layer lives there too — the "reading between the lines" that turns literal words into intent. A right-hemisphere lesion can leave every word grammatical and every map intact while flattening the music and the meaning between the words — an honest reminder that the language areas’ map is the exam’s centre of gravity, not the whole of spoken life.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 4 · The dominance bar: about 95% of people are left-dominant for language and about 5% atypical — the right hemisphere’s own register being prosody and the pragmatic layer.',
      svg: anat63Fig4({ aria: 'the dominance bar with about 95 percent left dominant and about 5 percent atypical' }),
    },
    {
      kind: 'example',
      title: 'Worked illustration — the dominance arithmetic, 95 and 5',
      steps: [
        'Setup: language dominance is a split of the whole population, so make the 2 shares close the field.',
        'Now the pinned share: about 95% of people are left-dominant — the left hemisphere carries the language maps in about 95 of every 100 people.',
        'So the remainder: the atypical share is about 5% — right-dominant or bilaterally shared — and 95 + 5 closes the field at every person counted.',
        'Check the cohort: in a pre-surgical clinic of 20 candidates for dominant-hemisphere work, about 19 are left-dominant and 1 is atypical — 19 of 20 is exactly the 95% split, and the 1 is the reason the clinic exists.',
        'Hence the neurosurgical price: dominance is checked, never assumed — the Wada test anaesthetises one hemisphere at a time and asks which side truly carries language, because operating on the 95% is not operating on the patient in front of you.',
      ],
      answer:
        'About 95% left-dominant and about 5% atypical — in every 20 candidates about 19 are left-dominant and 1 is not; the Wada test prices the split before elective cortical surgery.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — reading a patient onto the grid',
      steps: [
        'Setup: the grid asks 2 questions at the bedside — is speech fluent, and does the patient comprehend — so answer each against the transcript before naming any register.',
        'Now the speech: the patient says "water... I... no... water" — laboured, telegraphic, a few content words at visible cost — so fluency fails: the laboured row.',
        'So the comprehension: he follows every instruction, points to the cup on request, and shows frustration at his own errors — comprehension is intact: the intact column.',
        'Check the third axis: ask him to repeat "the blue door swung shut" and he cannot — repetition impaired, exactly as the expressive register predicts.',
        'Hence the cell reads laboured + comprehends + repeat impaired: expressive (Broca) aphasia — BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere, with the arcuate’s landing zone inside the lesion.',
      ],
      answer:
        'Laboured + comprehension intact + repetition impaired — expressive (Broca) aphasia: BA 44 + 45, inferior frontal gyrus, dominant hemisphere.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the conduction receipt, repetition alone lost',
      steps: [
        'Setup: the pattern to explain is fluent speech, intact comprehension and repetition that fails alone — the table’s strangest row.',
        'Now the elimination: fluent speech keeps BA 44/45 alive; intact comprehension keeps BA 22 alive; the 2 maps themselves are not the lesion.',
        'So the logic: with both terminals working and the traffic between them failing, the cut must sit on the road between — the arcuate fasciculus, arcing around the sylvian fissure.',
        'Check the receipt: ordinary conversation flows, yet "repeat: the sunset painted the harbour gold" scatters mid-sentence — repetition lost with everything else spared.',
        'Hence conduction aphasia: the disconnection receipt — a wiring lesion, not a map lesion — and the one row of the table that a cortical map lesion cannot counterfeit.',
      ],
      answer:
        'Fluent + comprehension intact + repetition lost — conduction aphasia: the arcuate fasciculus is cut mid-arc while both maps it joins survive.',
    },
    {
      kind: 'derivation',
      title: 'Where a fluent, comprehending, non-repeating lesion must sit',
      statement:
        'Derive the disconnection instead of memorising it: the repetition circuit offers 3 candidate lesion sites — the word-store’s entry, the articulation map, or the road between them — and the bedside pattern eliminates all but one.',
      steps: [
        { label: 'The circuit, stated', explanation: 'Repetition runs ear → BA 22 (the word-store’s entry) → arcuate fasciculus → BA 44/45 (the articulation map) → mouth: a 5-station chain whose middle station is pure connection.' },
        { label: 'Eliminate the ends', explanation: 'A lesion in BA 22 would break comprehension, and one in BA 44/45 would break fluency — but this patient is fluent and comprehends, so both ends of the chain are alive and the failure sits in the middle.' },
        { label: 'The logic of the cut', explanation: 'If both terminals work and the traffic between them fails, the lesion must be in the wiring, not the maps — a disconnection: the arcuate fasciculus itself, arcing around the sylvian fissure.' },
        { label: 'The receipt that results', explanation: 'Fluency intact, comprehension intact, repetition lost — conduction aphasia, the table’s key row, read as a wiring diagram rather than memorised as a list.' },
      ],
      result:
        'So, $\\text{fluent} + \\text{comprehends} + \\text{cannot repeat} \\Rightarrow$ the lesion sits between the maps — the arcuate fasciculus, the dorsal stream arcing around the sylvian fissure.',
    },
    {
      kind: 'formula',
      name: 'The dominance split',
      latex: '\\text{left-dominant} \\approx 0.95 \\qquad \\text{atypical} \\approx 0.05 \\qquad 0.95 + 0.05 = 1',
      note: 'about 95 of every 100 people carry the language maps on the left; the atypical remainder is why dominance is tested — the Wada test — before elective cortical surgery.',
    },
    {
      kind: 'formula',
      name: 'The repetition chain',
      latex: '\\text{ear} \\rightarrow \\text{BA 22} \\rightarrow \\text{arcuate} \\rightarrow \\text{BA 44/45} \\rightarrow \\text{mouth}',
      note: 'the dorsal stream’s 5 stations; cut the middle one and repetition alone falls while fluency and comprehension survive — conduction aphasia.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'USMLE Step 1 frames the aphasias as guaranteed stems — a vignette gives the speech pattern and asks for the register and the area; NEET PG and FMGE drill the numbers — BA 44 + 45, BA 22, the 95% split, the four-row census; MCAT probes the lateralisation logic — why one hemisphere carries the maps and what the other contributes; NEXT frames the bedside traps — aphasia versus dysarthria and the unaware Wernicke patient. Nothing in those stems asks beyond this lesson’s grid: 2 questions, 1 tiebreaker, 4 registers, 1 road. The drill set below converts every stem shape at the desk.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the grid is a framing, not a citation. What the framing honestly earns is compression: the whole cortical speech map reduces to 2 maps, 1 road and 3 questions — is speech fluent, does the patient comprehend, does repetition survive? Recite the census aloud — BA 44 + 45 inferior frontal, BA 22 posterior superior temporal, the arcuate arcing around the sylvian fissure, about 95% left-dominant, 4 registers on the grid, repetition lost ALONE in conduction — and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'para',
      text:
        'The map is now pinned, the grid is drilled and the receipts are priced — and every one of those areas lives on one vessel’s territory. The inferior frontal gyrus, the superior temporal gyrus and the arc between them are all fed by the middle cerebral artery of the dominant hemisphere, which is why the aphasia table and the stroke table are the same table read at different depths. The next lesson follows the plumbing: 6.4, The Circle and the Stroke Register Priced Straight — the circle’s named vessels, the vertebrobasilar inflow, the territory table that pairs each artery with the deficit it prices, and the CSF arithmetic that closes the chapter. When it asks which vessel silences which sentence, the answer will be priced in exactly the area-and-register language you have just counted.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the language map by drill',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the four classic aphasia registers and give each one’s pattern on all 3 grid axes.',
              solution: [
                'Setup: the census is a table of 4 rows by 3 axes, so recite it row by row.',
                'Now row 1: Broca (expressive) — non-fluent, comprehension intact, repetition impaired; the motor-speech map is down at BA 44 + 45.',
                'So row 2: Wernicke (receptive) — fluent but empty, comprehension lost, repetition impaired; the comprehension map is down at BA 22.',
                'Check row 3: conduction — fluent, comprehension intact, repetition LOST alone; the arcuate is cut mid-arc. And row 4: global — fluency and comprehension both lost, repetition impaired with them.',
                'Hence the census: Broca non-fluent + comprehends + repeat impaired; Wernicke fluent + lost + repeat impaired; conduction fluent + comprehends + repeat LOST; global both lost.',
              ],
              answer:
                'Broca: non-fluent, comprehends, repeat impaired. Wernicke: fluent, comprehension lost, repeat impaired. Conduction: fluent, comprehends, repeat LOST alone. Global: both lost, repeat impaired.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 2 × 2 grid mini: the four cells, each carrying its own repetition pattern.',
                  svg: anat63Sol1({ aria: 'the 2 by 2 grid mini with the four aphasia cells and their repetition patterns' }),
                },
              ],
            },
            {
              q: 'State Broca’s area by Brodmann number and gyrus, and name the aphasia its lesion produces.',
              solution: [
                'Setup: the pin has 2 parts — number and gyrus — so give both before naming the register.',
                'Now the number: Brodmann areas 44 and 45, cited together as BA 44 + 45.',
                'So the gyrus: the inferior frontal gyrus of the dominant hemisphere, just above the sylvian fissure.',
                'Check the register: its lesion is expressive (Broca) aphasia — non-fluent, telegraphic speech with comprehension intact and repetition impaired.',
                'Hence Broca’s area is BA 44 + 45 in the inferior frontal gyrus, and its lesion prices expressive aphasia.',
              ],
              answer:
                'BA 44 + 45, inferior frontal gyrus of the dominant hemisphere — expressive (Broca) aphasia: non-fluent, comprehension intact, repetition impaired.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Name Wernicke’s area by Brodmann number and gyrus, and give the bedside picture of its lesion.',
              solution: [
                'Setup: the comprehension map carries its own pin, so take number, gyrus and register in order.',
                'Now the number: Brodmann area 22 — BA 22.',
                'So the gyrus: the posterior part of the superior temporal gyrus of the dominant hemisphere.',
                'Check the register: receptive (Wernicke) aphasia — speech fluent but empty with jargon and neologisms, comprehension lost, the patient unaware, repetition impaired.',
                'Hence Wernicke’s area is BA 22 in the posterior superior temporal gyrus, and its lesion prices fluent-but-empty speech with lost comprehension.',
              ],
              answer:
                'BA 22, posterior superior temporal gyrus — receptive (Wernicke) aphasia: fluent but empty, comprehension lost, patient unaware, repetition impaired.',
            },
            {
              q: 'Give the arcuate fasciculus’s two endpoints and the aphasia its lesion produces.',
              solution: [
                'Setup: the arcuate is a road, so a road question is answered by its two terminals.',
                'Now the start: the dorsal stream leaves Wernicke’s area — BA 22, the posterior superior temporal gyrus.',
                'So the end: it lands in Broca’s area — BA 44/45, the inferior frontal gyrus — arcing around the sylvian fissure on the way.',
                'Check the price: cut the road and both maps survive — fluent speech, intact comprehension, repetition alone lost: conduction aphasia.',
                'Hence the arcuate joins BA 22 to BA 44/45 around the sylvian fissure, and its lesion prices conduction aphasia.',
              ],
              answer:
                'BA 22 to BA 44/45, arcing around the sylvian fissure; the lesion prices conduction aphasia — repetition alone lost.',
            },
            {
              q: 'State the dominance split and the share that is atypical, and name the test that checks it.',
              solution: [
                'Setup: the split must close the field, so give both shares and their sum.',
                'Now the main share: about 95% of people are left-dominant for language.',
                'So the remainder: about 5% are atypical — right-dominant or bilaterally shared — and 95 + 5 closes the field.',
                'Check the test: the Wada test anaesthetises one hemisphere at a time and asks which side truly carries the maps; it exists for the atypical 1 in 20.',
                'Hence about 95% left-dominant, about 5% atypical, checked by the Wada test before elective cortical surgery.',
              ],
              answer:
                'About 95% left-dominant, about 5% atypical (right-dominant or bilaterally shared); the Wada test prices dominance before elective cortical surgery.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A patient speaks fluently, follows every instruction, but cannot repeat "the blue door swung shut". Place the patient on the grid, name the register and name the lesion.',
              solution: [
                'Setup: place by the axes first, name the lesion second.',
                'Now the axes: fluent — yes; comprehension — intact; repetition — failed: the pattern is repetition alone lost.',
                'So the cell: the fluent + comprehension-intact cell with the repetition axis failing — conduction aphasia.',
                'Check the lesion: with both maps alive and the traffic between them failing, the cut sits on the road — the arcuate fasciculus, arcing around the sylvian fissure.',
                'Hence the register is conduction aphasia: the arcuate is cut while BA 22 and BA 44/45 survive.',
              ],
              answer:
                'Conduction aphasia — fluent, comprehension intact, repetition alone lost: a lesion of the arcuate fasciculus between BA 22 and BA 44/45.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The arc: the arcuate fasciculus joining BA 22 to BA 44/45 around the sylvian fissure.',
                  svg: anat63Sol2({ aria: 'the arcuate fasciculus arc joining BA 22 to BA 44 and 45 around the sylvian fissure' }),
                },
              ],
            },
            {
              q: 'A stroke leaves speech effortful and telegraphic while comprehension stays sharp — name the register, the Brodmann areas and the repetition pattern.',
              solution: [
                'Setup: read the transcript onto the axes before naming anything.',
                'Now the axes: speech laboured and telegraphic — fluency fails; comprehension sharp — intact; so the cell is the laboured + intact one.',
                'So the register: expressive (Broca) aphasia.',
                'Check the pin: Broca’s area is BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere.',
                'Check repetition: impaired — the arcuate lands inside the damaged region, so the copy path ends in the lesion.',
                'Hence expressive (Broca) aphasia at BA 44 + 45, with repetition impaired.',
              ],
              answer:
                'Expressive (Broca) aphasia — BA 44 + 45, inferior frontal gyrus, dominant hemisphere; repetition impaired.',
            },
            {
              q: 'Contrast expressive and receptive aphasia on all 3 grid axes, and say who is aware of the deficit.',
              solution: [
                'Setup: the 2 registers are mirror images, so run the axes one by one.',
                'Now fluency: expressive fails it — laboured, telegraphic; receptive keeps it — fluent but empty.',
                'So comprehension: expressive keeps it intact; receptive loses it entirely.',
                'Check repetition: impaired in both — the arcuate’s path is damaged in either register, as landing zone or as source.',
                'Check awareness: the expressive patient is aware and frustrated; the receptive patient is unaware — the error-detector is the lesion.',
                'Hence expressive: non-fluent, comprehends, repeat impaired, aware; receptive: fluent, comprehension lost, repeat impaired, unaware.',
              ],
              answer:
                'Expressive — non-fluent, comprehends, repeat impaired, aware. Receptive — fluent but empty, comprehension lost, repeat impaired, unaware.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Draw the repetition chain from ear to mouth and mark where the conduction cut lands.',
              solution: [
                'Setup: the chain is a 5-station strip, so name the stations in order and then place the cut.',
                'Now the stations: ear → BA 22 → arcuate → BA 44/45 → mouth — sound in, word store, the road, the articulation map, speech out.',
                'So the middle: the arcuate fasciculus is station 3 of 5 — the only station that is pure connection rather than map.',
                'Check the cut: a lesion there leaves ear, word store and articulation map working — fluent speech, intact comprehension — while the copy traffic fails: repetition alone lost.',
                'Hence the chain runs ear → BA 22 → arcuate → BA 44/45 → mouth, and the conduction cut lands mid-arc at the arcuate.',
              ],
              answer:
                'Ear → BA 22 → arcuate → BA 44/45 → mouth; the conduction cut lands at the middle station — the arcuate fasciculus.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The repetition strip with the conduction cut mid-arc: fluency and comprehension survive, repetition alone falls.',
                  svg: anat63Sol3({ aria: 'the repetition strip with the conduction cut at the middle of the arc' }),
                },
              ],
            },
            {
              q: 'Why is the Wernicke patient often unaware of the deficit, and what bed-side risk follows?',
              solution: [
                'Setup: awareness is a function of a map, so ask which map detects speech errors.',
                'Now the map: the error-detector lives in the comprehension map — Wernicke’s area, BA 22 — the very map that is down in receptive aphasia.',
                'So the unawareness: with the detector inside the lesion, the patient cannot catch his own jargon, and he speaks confidently, fluently and emptily.',
                'Check the risk: the fluent, content-free speech reads as psychiatric confusion — the untrained listener may misread a stroke as psychosis and delay imaging.',
                'Hence the unawareness follows from the lesion’s own address, and the risk is a missed stroke presenting as confusion.',
              ],
              answer:
                'The error-detector is inside the lesion — the patient cannot hear his own emptiness; the risk is the fluent confusion being misread as psychiatric rather than vascular, delaying the stroke work-up.',
            },
            {
              q: 'A Broca lesion often drags a contralateral facial weakness with it — derive why from the homunculus adjacency.',
              solution: [
                'Setup: derive the pairing from geography, so place the 2 maps on the cortex.',
                'Now the neighbours: Broca’s area — BA 44 + 45 in the inferior frontal gyrus — borders the face-motor strip of the homunculus, the cortex that moves the opposite side’s face.',
                'So the mechanism: a lesion sized for the speech map spills into the adjacent face-motor strip.',
                'Check the sides: the motor strip serves the contralateral face, so the weakness appears on the side opposite the dominant-hemisphere lesion.',
                'Hence 2 deficits, 1 address: expressive aphasia plus a contralateral facial weakness, because the speech map and the face map share a border.',
              ],
              answer:
                'The speech map borders the homunculus’ face-motor strip; spillage drags a contralateral facial weakness alongside the aphasia — 2 deficits from 1 address.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'In a clinic of 20 new dominant-hemisphere evaluations, how many patients are expected left-dominant and how many atypical — and why does the Wada test still matter for the 1?',
              solution: [
                'Setup: apply the pinned split to the cohort of 20.',
                'Now the main share: about 95% left-dominant — 19 of the 20 patients.',
                'So the remainder: about 5% atypical — 1 patient in 20, right-dominant or bilaterally shared.',
                'Check why the 1 matters: elective cortical surgery near the language maps on assumed dominance would cut the wrong hemisphere’s map in exactly that patient.',
                'Hence 19 of 20 are expected left-dominant and 1 is not — and the Wada test exists to find the 1 before the scalpel does.',
              ],
              answer:
                'About 19 of 20 left-dominant, 1 atypical; the Wada test finds the exception before surgery assumes the majority.',
            },
            {
              q: 'Separate aphasia from dysarthria by lesion home, bedside probe and what the words themselves look like.',
              solution: [
                'Setup: the separation runs on 3 lines, so take them in order.',
                'Now the lesion home: aphasia lives in the dominant hemisphere’s language maps; dysarthria lives in the motor pathway — the corticobulbar tract, the nerve nuclei, the neuromuscular junction.',
                'So the probe: aphasia fails across every channel — speech, writing, comprehension; dysarthria fails only the clarity of the same well-chosen words.',
                'Check the words: the aphasic word is wrong, empty or effortful at the level of language; the dysarthric word is correct but slurred, weak or strained in delivery.',
                'Hence aphasia is a language failure in the maps; dysarthria is an articulation failure in the wiring — same mouth, different lesion.',
              ],
              answer:
                'Aphasia: a language failure, dominant-hemisphere maps, failing across channels. Dysarthria: an articulation failure, motor pathway, words well chosen but slurred.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the disconnection receipt: why must a fluent, comprehending, non-repeating patient have a lesion between the maps rather than in them?',
              solution: [
                'Setup: the derivation eliminates candidates, so list the repetition circuit’s 3 candidate lesion sites.',
                'Now the candidates: the word-store’s entry (BA 22), the articulation map (BA 44/45), or the road between them (the arcuate fasciculus).',
                'So the elimination: fluency intact clears BA 44/45; comprehension intact clears BA 22 — both maps are alive.',
                'Check the survivor: with both terminals working and the traffic failing, the only remaining site is the wiring — the arcuate, arcing around the sylvian fissure.',
                'Check the receipt: repetition fails alone because it is the only function that must ride the road end to end.',
                'Hence the lesion must sit between the maps: the disconnection receipt is a logical consequence of the circuit, not a memory item.',
              ],
              answer:
                'Fluency and comprehension prove both maps alive; the failing traffic must therefore run on the road — the arcuate fasciculus — so repetition alone falls.',
            },
            {
              q: 'Design a 3-question bedside route that sorts any new speech deficit into the grid’s 4 cells plus the dysarthria side-path, and justify each question by a census.',
              solution: [
                'Setup: the route must be questions a conversation can carry, so each step must close an axis or a path.',
                'Now question 1, clarity: is the trouble the delivery of well-chosen words? — a yes prices dysarthria and exits the grid at the motor pathway.',
                'So question 2, fluency and comprehension: are they intact or lost? — the pair of answers picks 1 of the 4 cells: laboured + intact (Broca), fluent + lost (Wernicke), fluent + intact (conduction), both lost (global).',
                'Check question 3, the tiebreaker: ask the patient to repeat a sentence — impaired fits the map lesions, lost alone fits the arcuate’s road.',
                'Hence 3 questions — clarity, then fluency and comprehension, then repetition — sort every new deficit into the 4 cells plus the side-path, each justified by the census it closes.',
              ],
              answer:
                'Ask clarity (the dysarthria exit), then fluency and comprehension (the 4 cells), then repetition (the tiebreaker) — 3 questions that close the whole census.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the grid, 5 items',
      items: [
        {
          q: 'Fluent, empty speech with lost comprehension and impaired repetition is:',
          options: [
            'Broca (expressive) aphasia',
            'conduction aphasia',
            'global aphasia',
            'Wernicke (receptive) aphasia',
            'dysarthria',
          ],
          answer: 3,
          explain:
            'The transcript is fluent but empty and comprehension is lost — Wernicke (receptive) aphasia, BA 22 in the posterior superior temporal gyrus: option (d). Why each wrong option fails: (a) Broca is the mirror register — non-fluent, laboured, telegraphic, with comprehension intact; (b) conduction keeps comprehension intact and loses repetition alone; (c) global loses fluency as well as comprehension; (e) dysarthria is an articulation failure whose words stay well chosen and understood. Only (d) seats the transcript in the comprehension-lost column with fluency preserved.',
        },
        {
          q: 'Broca’s area is:',
          options: [
            'BA 22 in the posterior superior temporal gyrus',
            'the arcuate fasciculus itself',
            'BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere',
            'the whole superior temporal gyrus of either side',
            'the face-motor strip of the homunculus',
          ],
          answer: 2,
          explain:
            'Broca’s area is BA 44 + 45 in the inferior frontal gyrus of the dominant hemisphere — the motor-speech map: option (c). Why each wrong option fails: (a) is Wernicke’s pin — BA 22, posterior superior temporal; (b) the arcuate fasciculus is the road between the maps, not a map itself; (d) the superior temporal gyrus of either side is neither the right address nor the right side — dominance is left in about 95% of people; (e) the face-motor strip is the neighbour whose spillage drags the facial weakness, not the speech map itself. Only (c) pins number and gyrus together.',
        },
        {
          q: 'The register in which fluency and comprehension survive while repetition alone fails is:',
          options: [
            'global aphasia',
            'conduction aphasia',
            'Broca (expressive) aphasia',
            'Wernicke (receptive) aphasia',
            'a dysarthria',
          ],
          answer: 1,
          explain:
            'Repetition alone lost is the disconnection receipt — conduction aphasia, the arcuate fasciculus cut while BA 22 and BA 44/45 both survive: option (b). Why each wrong option fails: (a) global loses fluency and comprehension together; (c) Broca fails fluency with comprehension intact; (d) Wernicke fails comprehension with fluency intact; (e) a dysarthria slurs the delivery while words and comprehension stay intact — no lesion of the repetition circuit at all. Only (b) is the aphasia table’s key row, a wiring lesion rather than a map lesion.',
        },
        {
          q: 'About 95% of people are:',
          options: [
            'left-dominant for language',
            'right-dominant for language',
            'bilaterally shared, with equal maps on both sides',
            'without a dominant hemisphere at all',
            'dominant for prosody rather than for language',
          ],
          answer: 0,
          explain:
            'The pinned split: about 95% of people are left-dominant for language — the hemisphere carrying BA 44 + 45 and BA 22: option (a). Why each wrong option fails: (b) the right-dominant share sits inside the about 5% atypical remainder; (c) bilaterally shared dominance is part of that same atypical share, not the majority; (d) every person has a dominant hemisphere for language, typical or atypical; (e) prosody is the right hemisphere’s own register, but the 95% split prices the language maps, not prosody. Only (a) states the dominance census the exam pins.',
        },
        {
          q: 'The single bedside skill that most cleanly localises a lesion to the arcuate fasciculus is:',
          options: [
            'testing repetition with a sentence while fluency and comprehension are intact',
            'measuring the loudness of the patient’s voice',
            'asking the patient to protrude the tongue',
            'checking the pupil size and light reflex',
            'asking the patient to smile and raise the eyebrows',
          ],
          answer: 0,
          explain:
            'Repetition is the road’s own test: fluent speech and intact comprehension clear both maps, so repetition that fails alone localises the cut to the arcuate fasciculus between BA 22 and BA 44/45: option (a). Why each wrong option fails: (b) loudness is not an axis of the grid; (c) tongue protrusion tests a lower motor nerve — the brainstem’s register, not the dorsal stream’s; (d) the light reflex prices the midbrain, not the language map; (e) the smile and eyebrow raise screen facial movement — the adjacency receipt, not the road. Only (a) runs the repetition chain end to end.',
        },
      ],
    },
  ],
}

export const lessonAnat604: Lesson = {
  id: 'anat-the-circle-and-the-stroke-register',
  number: '6.4',
  title: 'The Circle and the Stroke Register Priced Straight',
  concepts: [
    'circle of Willis',
    'anterior communicating artery',
    'posterior communicating artery',
    'middle cerebral artery',
    'homunculus territory',
    'homonymous hemianopia',
    'choroid plexus',
    'hydrocephalus',
  ],
  objectives: [
    'Recite the circle of Willis as a census — 2 + 1 + 2 + 2 + 2 = 9 named vessels — and walk the vertebrobasilar inflow from the subclavians to the PCA pair.',
    'Sort any stroke stem by the homunculus: ACA medial leg, MCA lateral face and arm (the commonest territory), PCA occipital vision with homonymous hemianopia.',
    'Print the Wallenberg receipt — the lateral medullary wedge’s 5 signs — and explain the crossed sensory finding by the decussations’ heights.',
    'Run the CSF arithmetic cold: 0.35 mL each minute, 504 ≈ 500 mL a day made, 150 mL held, about 3.3 renewals a day, and the +144 mL drift that is the hydrocephalus arithmetic.',
    'Name the ventricular chain end to end and price the aqueduct as the narrowest link whose stenosis is the classic obstructive register.',
  ],
  prerequisites: ['anat-the-brainstems-levels-named'],
  sources: ['wiki-circle-of-willis', 'statpearls-brown-sequard', 'lasts-brainstem-ground', 'moore-coa-register', 'grays-students-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Lesson 6.3 priced the hemisphere’s speech: the language areas, the arcuate road between them, and the dominance census that decides which side takes the hit. This lesson closes the chapter with the register that runs beneath all of them — the brain’s blood and the brain’s fluid. The circle of Willis is the collateral ring at the base, the anastomotic loop where the carotid and vertebrobasilar inflows meet and back each other up. The stroke register is that ring’s failure map: cut one artery and the territory it serves prints its deficit — a leg, a face and arm, a field of vision. And the ventricles with their cerebrospinal fluid are the plumbing that can drown the whole page: block the flow and hydrocephalus swells the ventricles against a fixed skull. This is the chapter’s pricing page. Every vessel and every millilitre carries a consequence, and both are counted below — 9 named vessels in the ring, about 500 mL of fluid made each day into a 150 mL stock. Name the vessel and you have named the deficit; count the millilitres and you have named the flood.',
    },
    {
      kind: 'para',
      text:
        'The circle’s anatomy is a census of pairs plus one bridge. Start at the front: the 2 anterior cerebral arteries — their A1 segments — arc from the carotids toward the midline over the optic chiasm, and the anterior communicating artery bridges them, completing the ring’s front. At the sides stand the 2 internal carotid arteries themselves, counted at their terminus, where each splits into its middle cerebral and anterior cerebral branches. Behind them, the 2 posterior communicating arteries run back sideways to join the 2 posterior cerebral arteries — the P1 segments — which the basilar tip feeds from below. Counted around the ring: 2 + 1 + 2 + 2 + 2 = 9 named vessels. The inflow that feeds the ring’s back door is its own chain: each subclavian artery gives off a vertebral artery, the 2 vertebrals climb the neck and join to form the single basilar artery, and the basilar ends by dividing into the 2 posterior cerebrals — subclavian → vertebral × 2 → basilar → PCA × 2. Figure 1 draws the ring and its three territory fans to scheme.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the circle of Willis',
      text:
        '*The circle of Willis* is said to be the anastomotic ring of arteries at the base of the brain — the 2 anterior cerebral arteries (their A1 segments) joined across the midline by the anterior communicating artery in front, the 2 internal carotid arteries at their terminus at the sides, and the 2 posterior cerebral arteries (the P1 segments) joined to the carotid system by the 2 posterior communicating arteries behind. Thus, $2 + 1 + 2 + 2 + 2 = 9$ named vessels close the ring, and the vertebrobasilar chain — subclavian → vertebral × 2 → basilar → PCA × 2 — feeds it from below. The ring’s job is collateral: when one inflow runs short, the communicating arteries offer the other a route in.',
    },
    { kind: 'heading', text: 'The circle: 9 vessels at the base' },
    {
      kind: 'figure',
      caption: 'Figure 1 · The circle of Willis drawn to scheme: the 9 named vessels — 2 ACA (A1) + 1 ACOMM + 2 ICA at the terminus + 2 PCOMM + 2 PCA (P1) — the vertebrobasilar inflow climbing from the subclavians through the vertebral pair and the basilar, and the 3 territory fans coloured: ACA medial (the leg), MCA lateral (face and arm), PCA occipital (vision).',
      svg: a64Fig1({ aria: 'the circle of Willis scheme with nine named vessels around the ring, the vertebrobasilar inflow from the subclavians, and three territory fans for ACA medial, MCA lateral and PCA occipital' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A ring of 9 names memorised by rote decays; a census of pairs re-derives itself at the desk. Count the ring as 4 arteries that run in pairs and 1 that runs alone as a bridge — the paired anterior cerebrals, the paired carotids at their terminus, the paired posterior communicating arteries, the paired posterior cerebrals, and the single anterior communicating bridge. Every stem on the circle answers by that count: name the vessel, name its pair, and the sum closes at 9. The inflow audits the same way — 2 vertebrals from 2 subclavians, 1 basilar, 2 posterior cerebrals at the tip — so both the ring and the chain close their counts before the territory table is even opened.',
    },
    {
      kind: 'para',
      text:
        'For example, read the ring’s traffic in its standard detours, the detours that make it a collateral exchange at all:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a carotid choked at the neck: the anterior communicating artery offers the other carotid’s blood across the front of the ring, and the paired anterior cerebrals share a supply',
        'the basilar slowed: the 2 posterior communicating arteries let the carotid inflow back-fill the posterior cerebrals from the front',
        'one vertebral absent or spent, as happens: the remaining vertebral alone can carry the basilar’s whole request',
        'the ring incomplete, as it often is: the detour closes, and the territory stands on its own artery alone — the honesty clause the next paragraph prices',
      ],
    },
    {
      kind: 'para',
      text:
        'Now the honesty the register demands. The ring as drawn — complete, symmetrical, every segment of full calibre — is the classic configuration, and it is present in only about 1 third of people. The rest carry variations: a hypoplastic or absent communicating artery, an embryonic posterior cerebral fed from the carotid instead of the basilar, an A1 segment too slim to carry meaningful flow. The variation is not a footnote; it is the register’s honesty clause. The collaterals are a lottery — a ring that promises to rescue one territory may lack the very bridge the rescue needs, and the same occlusion can pass almost silently in one brain and devastate the next. Price it clinically: the circle’s collateral promise is only as good as its weakest-born segment, which is exactly why the stroke register below is organised by territory and not by rescue. Learn the classic ring for the census; expect the variant in the patient.',
    },
    { kind: 'heading', text: 'The territories: the homunculus sorts the stems' },
    {
      kind: 'para',
      text:
        'The ring’s vessels are paired with the cortex’s body map, and that map is the homunculus laid over the surface. The ACA runs onto the medial surface of the hemisphere — the strip the homunculus reserved for the leg — so its territory is the medial leg strip. The MCA fans over the entire lateral convexity — the strips reserved for the face and the arm — the largest cortical expanse of the three and, in consequence, the commonest stroke territory. The PCA wraps the occipital lobe — the visual cortex — so its territory is sight itself. One artery, one strip, one deficit: the homunculus territory is this lesson’s spine, and every stem in the drill set sorts by it. Figure 2 draws the strip: the leg on the medial surface under the ACA’s banner, the face and arm on the lateral convexity under the MCA’s, the deficits falling precisely where each artery fails.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The homunculus territory strip: the medial surface carries the leg — the ACA’s territory, priced as contralateral lower limb weakness, leg more than arm; the lateral convexity carries the arm, hand and face — the MCA’s territory, the commonest, priced as face and arm weakness with aphasia if the dominant hemisphere is struck (6.3).',
      svg: a64Fig2({ aria: 'the homunculus territory strip with the medial leg segment bracketed to the ACA and the lateral arm hand and face segments bracketed to the MCA, with the stroke receipts for each' }),
    },
    {
      kind: 'para',
      text:
        'Price each territory’s receipt. An ACA stroke cuts the medial strip: the deficit is contralateral lower limb weakness — the leg more than the arm, because the arm’s strip lies on the lateral convexity where the ACA never reaches. An MCA stroke cuts the lateral strips: contralateral face and arm weakness, the face and arm more than the leg, and — if the dominant hemisphere is the one struck — aphasia, because lesson 6.3’s Broca and Wernicke areas sit exactly inside this territory. The MCA is the commonest stroke territory not by legend but by geometry: it serves the largest cortical expanse, receives the lion’s share of the carotid inflow, and its signatures — the face droop, the arm drift, the broken speech — are the ones the ward meets first and the exam prints most.',
    },
    {
      kind: 'para',
      text:
        'A PCA stroke prices sight. The PCA wraps the occipital lobe, where the visual cortex maps the contralateral half of the world; occlude it and the field falls: a contralateral homonymous hemianopia — the same half of vision lost from both eyes at once, the left field or the right, depending on the side of the lesion. The finding is homonymous because the visual pathways have already sorted the fields: from the optic chiasm backward, each hemisphere carries the contralateral half of both retinas, so an occipital lesion blanks one field in both eyes together. No weakness need accompany it. A patient who walks and speaks well but keeps missing half the page, half the plate, half the corridor, is printing the PCA’s receipt — and the stem sorts by that signature alone.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The stroke register: each of the 3 territories with its surface, its homunculus strip and its classic receipt.',
      head: ['Territory', 'Surface', 'Homunculus strip', 'The classic receipt'],
      rows: [
        ['ACA', 'the medial surface of the hemisphere', 'the leg strip — foot, shin, hip', 'contralateral lower limb weakness, leg more than arm'],
        ['MCA', 'the lateral convexity — the commonest territory', 'the face and arm strips — lips, tongue, jaw, shoulder, elbow, hand', 'contralateral face and arm weakness; aphasia if the dominant hemisphere (6.3)'],
        ['PCA', 'the occipital lobe', 'the visual cortex’s map of the contralateral field', 'contralateral homonymous hemianopia — the same half of vision lost from both eyes'],
      ],
    },
    {
      kind: 'formula',
      name: 'The territory register',
      latex: '\\text{ACA} \\to \\text{medial leg} \\quad \\text{MCA} \\to \\text{face and arm} \\quad \\text{PCA} \\to \\text{vision}',
      note: 'the homunculus sorts the stems: contralateral lower limb weakness (ACA), face and arm weakness with aphasia if dominant (MCA — the commonest territory), contralateral homonymous hemianopia (PCA).',
    },
    {
      kind: 'equation',
      latex: '\\text{circle census} = 2 + 1 + 2 + 2 + 2 = 9 \\tag{1}',
      note: '2 anterior cerebrals (A1) + 1 anterior communicating bridge + 2 internal carotids at the terminus + 2 posterior communicating arteries + 2 posterior cerebrals (P1); the classic complete ring in only about 1 third of people.',
    },
    { kind: 'heading', text: 'The Wallenberg receipt: the crossed sensory finding' },
    {
      kind: 'para',
      text:
        'Not every stroke prints a hemiparesis on the cortex’s map. Below the circle, the vertebrobasilar chain serves the brainstem, and there the register prints its most instructive receipt: the lateral medullary syndrome, Wallenberg’s, the territory of the posterior inferior cerebellar artery and the vertebral from which it springs. The wedge it prices is small — a lateral sliver of the medulla — but the sliver holds four structures at once, and the receipt therefore reads in 5 signs: loss of pain and temperature on the same side of the FACE, loss of pain and temperature on the OPPOSITE side of the BODY, dysphagia and hoarseness from the nucleus ambiguus, an ipsilateral Horner’s from the sympathetic fibers running through the wedge, and vertigo with nystagmus from the vestibular floor. Figure 3 lays the wedge out and prices each sign at its address.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The Wallenberg receipt panel: the lateral medullary wedge (PICA/vertebral territory) holding the trigeminal tract, the crossed spinothalamic tract, the nucleus ambiguus and the sympathetic fibers — with the cross receipt priced (the right face and the left body lose pain and temperature together) and the 5 sign receipt as chips beneath.',
      svg: a64Fig3({ aria: 'the lateral medullary wedge in section with the trigeminal tract, spinothalamic tract, nucleus ambiguus and sympathetic fibers labelled, beside the cross receipt boxes and the five sign chips' }),
    },
    {
      kind: 'para',
      text:
        'The crossed sensory finding is the receipt’s signature, and it is not a paradox — it is 6.1’s decussation geometry read at brainstem height. The body’s pain and temperature fibers decussate early: they cross in the anterior white commissure 1 to 2 segments above their entry and climb the contralateral spinothalamic tract, so by the medulla the tract in the RIGHT wedge is carrying the LEFT body’s news. The face’s pain and temperature fibers decussate late: they enter the brainstem, descend to the spinal trigeminal nucleus, and only cross as second-order fibers above, so at medullary height the tract in the RIGHT wedge is still carrying the RIGHT face’s news. One wedge, cut once, therefore silences two sides at once — the face on its own side, the body on the other — and the derivation below turns that into a derivable law rather than a memorised curiosity.',
    },
    {
      kind: 'derivation',
      title: 'Why the Wallenberg sensory finding is crossed',
      statement:
        'Derive the crossed receipt from the decussations’ heights instead of memorising it: the body’s pain-temperature line crossed early, the face’s crossed late, and the wedge holds both tracts at once.',
      steps: [
        { label: 'The body’s fibers cross early', explanation: 'The spinothalamic fibers decussate in the anterior white commissure 1 to 2 segments above entry — lesson 6.1’s geometry — so at the medulla the tract on the right carries the LEFT body’s pain and temperature.' },
        { label: 'The face’s fibers cross late', explanation: 'The trigeminal pain-temperature fibers descend on their own side to the spinal trigeminal nucleus and cross only as second-order fibers higher up — so at the medulla the tract on the right still carries the RIGHT face’s news.' },
        { label: 'The wedge cuts both', explanation: 'The lateral medullary wedge holds the trigeminal tract and the spinothalamic tract side by side; one occlusion in the PICA/vertebral territory severs both lines where they run.' },
        { label: 'The receipt reads crossed', explanation: 'The face loses pain and temperature on the lesion’s own side; the body loses them on the opposite side — 2 losses, 1 lesion, both explained by the heights at which the two lines cross.' },
      ],
      result: 'The body’s line crossed 1 to 2 segments above entry while the face’s has yet to cross at all — so the wedge prices the $\\text{face on its own side}$ and the $\\text{body on the other}$, the cross receipt of Wallenberg’s syndrome.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The side trap: one wedge, two sides',
      text:
        'The crossed finding breaks the habit every other receipt teaches. In the hemisection receipt of 6.1 the losses lined up on sides you could predict by asking where each tract crosses; in Wallenberg’s the face and the body split — same side for the face, opposite for the body — because the two lines cross at different heights and the wedge holds both. Do not force the receipt to read on one side; ask instead which decussation each line has passed, and the sides price themselves. The ambiguus’ dysphagia and hoarseness, the Horner’s and the vertigo stay ipsilateral throughout — the trap is only ever the sensory half.',
    },
    { kind: 'heading', text: 'The ventricles and the CSF: the plumbing' },
    {
      kind: 'para',
      text:
        'The blood’s register has a fluid counterpart, and the fluid has its own chain of addresses. Cerebrospinal fluid is made inside the ventricles and must flow out of them: from the 2 lateral ventricles through the 2 foramina of Monro into the 3rd ventricle, down the cerebral aqueduct of Sylvius — the narrowest link in the whole chain, the channel 6.2 seated between the midbrain’s tectum and tegmentum — into the 4th ventricle, and out through 3 apertures, the midline aperture and the 2 lateral ones, into the subarachnoid space that bathes brain and cord. Figure 4 draws the chain with its production and absorption arrows. Read it as plumbing: a source, a chain of pipes, one narrow segment, and a drain. Every address in the chain can be named from the outside, and every address can block.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The ventricular chain drawn to scheme: the 2 lateral ventricles through the foramina of Monro × 2 into the 3rd ventricle, down the cerebral aqueduct — the narrowest link, drawn thin — into the 4th ventricle and out through the midline and lateral apertures into the subarachnoid space; made by the choroid plexus at 0.35 mL each minute (504 ≈ 500 mL a day into a 150 mL stock), absorbed at the arachnoid granulations into the venous sinuses.',
      svg: a64Fig4({ aria: 'the ventricular chain from the lateral ventricles through the foramina of Monro, third ventricle, narrow cerebral aqueduct and fourth ventricle to the subarachnoid space, with the day budget, drain and narrow link panels' }),
    },
    {
      kind: 'para',
      text:
        'The source and the drain carry the arithmetic. Inside the ventricles, the choroid plexus — the frilled vascular organ strung along each ventricle’s roof — makes the fluid at about 0.35 mL each minute. A day holds 1440 minutes, so the day’s production is $0.35 \\times 1440 = 504$ — call it 500 mL. The whole system, ventricles and cisterns and the lumbar sac together, holds about 150 mL. Divide the day’s flow by the stock and the turnover reads $500 / 150 \\approx 3.3$ — the entire fluid volume is renewed about 3.3 times every day. At the far end the drain waits: the arachnoid granulations, the arachnoid’s one-way valves poking into the venous sinuses, pass the fluid back into the bloodstream. Production must equal absorption; the plumbing has no reserve tank. The derivation below runs the full budget, including the drift that turns a balance into a disease.',
    },
    {
      kind: 'derivation',
      title: 'The CSF day budget, from the rate to the flood',
      statement:
        'Derive the fluid register from the plexus rate: the day’s production, the stock it turns over, and the drift that a small over-make prints on that stock in one day.',
      steps: [
        { label: 'The rate', explanation: 'The choroid plexus makes about 0.35 mL each minute — the ward’s pinned rate, small enough to sip but relentless.' },
        { label: 'The day’s flow', explanation: 'A day holds 1440 minutes, so $0.35 \\times 1440 = 504$ — call it 500 mL made each day, about 3 times the stock it lives in.' },
        { label: 'The stock and the turnover', explanation: 'The system holds about 150 mL, so the day’s flow renews it $500 / 150 \\approx 3.3$ times — the fluid is not a puddle but a circulating river.' },
        { label: 'The drift', explanation: 'Let production drift up by just 0.1 mL each minute — an over-make almost too small to measure at the bedside. Over the day: $0.1 \\times 1440 = 144$ mL extra, poured onto a 150 mL budget.' },
        { label: 'The consequence', explanation: 'A +144 mL surplus on a 150 mL stock nearly doubles the volume in a day — the hydrocephalus arithmetic, and the reason the drain must keep pace with the tap to the millilitre.' },
      ],
      result: 'Made $0.35 \\times 1440 = 504 \\approx 500$ mL a day into a 150 mL stock — about 3.3 renewals daily — and a 0.1 mL drift is $+144$ mL a day, the flood arithmetic of hydrocephalus.',
    },
    {
      kind: 'formula',
      name: 'The CSF day budget',
      latex: '0.35 \\times 1440 = 504 \\approx 500 \\text{ mL/day} \\qquad \\text{held} = 150 \\text{ mL} \\qquad \\frac{500}{150} \\approx 3.3 \\text{ renewals/day}',
      note: 'the choroid plexus rate, the total stock, and the turnover; a 0.1 mL per minute drift adds 144 mL a day — the hydrocephalus arithmetic.',
    },
    { kind: 'heading', text: 'Hydrocephalus: the honest consequence' },
    {
      kind: 'para',
      text:
        'Hydrocephalus is the plumbing’s failure made visible: the ventricles swell because production outruns absorption or because the flow is blocked on its way to the drain. The classic obstructive register is aqueduct stenosis — and the choice of site is not chance but calibre: the cerebral aqueduct is the narrowest link in the chain, the channel 6.2 drew between tectum and tegmentum, so it is the first segment a swelling, a web or a malformation can choke. Block it and the upstream ventricles — lateral pair and 3rd — swell behind the obstruction while the downstream spaces stay slack. And the skull prints the difference age makes: the infant’s sutures have not closed, so the head itself grows, the fontanelle bulges, the circumference climbs the chart; the adult’s fixed skull cannot stretch, so the same surplus drives pressure instead — headache, vomiting, papilloedema, and a register that can no longer wait. Same arithmetic, two presentations: the sutures spend the pressure, the fixed skull spends it on the nerve.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The narrow-link trap',
      text:
        'When a stem offers hydrocephalus, ask the plumbing’s one question first: where is the flow blocked? The aqueduct is the classic answer because it is the narrowest link — a stenosis there swells the lateral ventricles and the 3rd behind it. But the chain has other addresses: a colloid cyst at the foramina of Monro blocks both lateral vents at once, an over-thickened blood or pus can clog the subarachnoid space itself, and the granulations can fail to drain at all. The ventricles that swell name the block’s address — swelling upstream of the aqueduct prices the aqueduct; swelling everywhere prices the drain.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The ring’s name',
      text:
        'Thomas Willis described the basal anastomosis in the seventeenth century, and the ring carries his name — but the vessels themselves had been drawn before him, and his real contribution was the claim that the ring could redistribute blood, the claim this lesson prices as collateral. The exam keeps the name and the census: 9 named vessels, the communicating arteries as the ring’s bridges, and the classic complete configuration in only about 1 third of people — a figure Wikipedia’s live article carries today, and which the honesty of the register demands be learned as a third, not as a certainty.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — counting the circle and pricing the variation',
      steps: [
        'Take the finding: the stem asks how many named vessels close the circle of Willis in the classic drawing, and in what share of people that complete ring actually appears.',
        'Now the census: 2 anterior cerebral arteries (A1) + 1 anterior communicating bridge + 2 internal carotids at their terminus + 2 posterior communicating arteries + 2 posterior cerebral arteries (P1).',
        'So the sum: $2 + 1 + 2 + 2 + 2 = 9$ named vessels — 4 pairs and 1 bridge, counted around the ring in order.',
        'Check the inflow: subclavian → vertebral × 2 → basilar → PCA × 2 — the chain feeds the ring from below and closes its own count.',
        'Check the variation: the classic complete ring appears in only about 1 third of people — the collaterals are a lottery, and the register prices by territory, not by rescue.',
        'Hence the circle closes at 9 named vessels, complete as drawn in only about 1 third of people.',
      ],
      answer: '9 named vessels — 2 + 1 + 2 + 2 + 2 — with the classic complete configuration in only about 1 third of people.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the CSF arithmetic, from the rate to the flood',
      steps: [
        'Take the finding: the stem gives the plexus rate of 0.35 mL each minute and a total stock of 150 mL, and asks for the day’s flow, the turnover and the meaning of a small drift.',
        'Now the day: 1440 minutes, so $0.35 \\times 1440 = 504$ — call it 500 mL made each day.',
        'So the turnover: $500 / 150 \\approx 3.3$ — the whole stock is renewed about 3.3 times a day.',
        'Check the drain: the arachnoid granulations must pass the same 500 mL back into the venous sinuses — production must equal absorption, and there is no reserve tank.',
        'Check the drift: an over-make of 0.1 mL each minute adds $0.1 \\times 1440 = 144$ mL a day onto the 150 mL budget — the hydrocephalus arithmetic in one line.',
        'Hence 504 ≈ 500 mL a day made, 150 mL held, about 3.3 renewals daily, and a 0.1 mL drift is +144 mL a day.',
      ],
      answer: 'About 500 mL made a day into a 150 mL stock — renewed about 3.3 times daily; a 0.1 mL per minute drift adds 144 mL a day.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — sorting three stems by the homunculus',
      steps: [
        'Take the findings: 3 stems, one per territory — an isolated weak leg with a strong face and arm; a face and arm weakness with broken speech; a patient who walks well but keeps missing half the page.',
        'Now stem 1: the leg more than the arm is the medial strip — the ACA’s territory; the receipt is contralateral lower limb weakness.',
        'So stem 2: the face and arm with aphasia is the lateral convexity in the dominant hemisphere — the MCA’s, the commonest territory (6.3).',
        'Check stem 3: no weakness, but the same half of a field lost from both eyes — a homonymous hemianopia is the visual cortex’s receipt, the PCA’s occipital territory.',
        'Check the sort: one artery, one strip, one deficit — the homunculus priced all 3 stems without a scanner.',
        'Hence leg = ACA, face and arm = MCA, vision = PCA — the homunculus sorts all 3.',
      ],
      answer: 'Leg weakness = ACA (the medial strip); face and arm weakness with aphasia = MCA (the commonest); homonymous hemianopia = PCA (the occipital lobe).',
    },
    { kind: 'heading', text: 'Exam corner: the register as stem shapes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE drill the circle as a census exam — which vessels close the ring, which bridge is single, what the communicating arteries offer — and the CSF numbers as a memory line: 0.35 a minute, 504 ≈ 500 a day, 150 held, about 3.3 renewals. USMLE Step 1 frames the stroke-territory stems: a homunculus strip, a deficit, a vessel to name — and the Wallenberg cross receipt, where the face and the body split. MCAT asks the pressure and flow logic of the plumbing — production, absorption, and what a narrowed tube does to the fluid behind it. NEXT joins the same drills with the clinical receipts attached. Four counts carry the whole corner: the 9 vessel census, the 3 territory receipts, the 5 sign Wallenberg wedge, and the CSF budget with its +144 mL drift.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the framing is a rehearsal, not a citation. What the rehearsal honestly earns is compression. Recite the register aloud — 9 named vessels; the classic complete ring in about 1 third of people; 3 territories, one strip each; 5 signs in the lateral wedge; 0.35 mL each minute, 504 ≈ 500 mL a day, 150 mL held, about 3.3 renewals, and a drift of 144 mL on that stock — and every stem shape above answers from the same breath. The register also audits itself: a census that does not close at 9 has lost a vessel, and the lost vessel names the missed bridge.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The full receipt register at a glance: the ring, the wedge, the chain and the flood, each with its pinned count and its price.',
      head: ['Register', 'The pinned count', 'The price it prints'],
      rows: [
        ['the ring', '9 named vessels — 2 + 1 + 2 + 2 + 2; the classic complete ring in about 1 third of people', 'the collaterals are a lottery; the deficit sorts by territory, not by rescue'],
        ['the wedge (Wallenberg)', '5 signs — crossed pain and temperature loss, dysphagia and hoarseness, Horner’s, vertigo and nystagmus', 'the face on the lesion’s side, the body on the other — one wedge, two sides'],
        ['the chain', 'lateral × 2 → Monro × 2 → 3rd → aqueduct (the narrowest link) → 4th → 3 apertures → the subarachnoid space', 'block an address and the ventricles upstream swell — aqueduct stenosis is the classic obstructive register'],
        ['the flood', '0.35 × 1440 = 504 ≈ 500 mL a day into 150 mL — about 3.3 renewals; a 0.1 mL drift is 144 mL a day', 'the infant’s open sutures grow the head; the adult’s fixed skull pays in pressure'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'circle of Willis', def: 'The anastomotic ring at the base of the brain: 2 anterior cerebral arteries (A1), 1 anterior communicating bridge, 2 internal carotids at their terminus, 2 posterior communicating arteries and 2 posterior cerebral arteries (P1) — 2 + 1 + 2 + 2 + 2 = 9 named vessels, complete as drawn in about 1 third of people.' },
        { term: 'anterior communicating artery', def: 'The ring’s single front bridge: it joins the 2 A1 segments across the midline and offers one carotid’s blood to the other’s anterior cerebrals.' },
        { term: 'posterior communicating artery', def: 'One of the ring’s 2 back bridges: it joins the internal carotid’s system to the posterior cerebral, letting either inflow back-fill the posterior cerebrals.' },
        { term: 'middle cerebral artery', def: 'The carotid’s great lateral branch: it fans over the lateral convexity — the face and arm strips of the homunculus — and is the commonest stroke territory; aphasia joins its receipt when the dominant hemisphere is struck.' },
        { term: 'homunculus territory', def: 'The body map laid over the cortex that prices the stroke register: the medial strip is the leg (ACA), the lateral strips are the face and arm (MCA), the occipital map is vision (PCA).' },
        { term: 'homonymous hemianopia', def: 'The same half of vision lost from both eyes together — the visual cortex’s receipt when the PCA’s occipital territory fails; contralateral to the lesion.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'choroid plexus', def: 'The frilled vascular organ strung along the ventricles’ roofs that makes the cerebrospinal fluid at about 0.35 mL each minute — 504 ≈ 500 mL a day.' },
        { term: 'cerebral aqueduct', def: 'The aqueduct of Sylvius: the narrow channel between tectum and tegmentum joining the 3rd ventricle to the 4th — the narrowest link in the chain and the classic obstructive site (aqueduct stenosis).' },
        { term: 'arachnoid granulations', def: 'The arachnoid’s one-way valves poking into the venous sinuses: they absorb the cerebrospinal fluid back into the bloodstream — the drain the day budget depends on.' },
        { term: 'lateral medullary syndrome', def: 'Wallenberg’s receipt: the PICA/vertebral wedge of the lateral medulla printing 5 signs — crossed pain and temperature loss, dysphagia and hoarseness, Horner’s, vertigo and nystagmus.' },
        { term: 'nucleus ambiguus', def: 'The medulla’s deeper motor pool for the larynx, pharynx and palate (6.2); its failure inside the lateral wedge speaks as dysphagia and hoarseness.' },
        { term: 'hydrocephalus', def: 'The plumbing’s failure made visible: production outrunning absorption, or flow blocked on the way to the drain, so the ventricles swell — against the infant’s open sutures as a growing head, against the adult’s fixed skull as pressure.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The chapter closes and the register reads whole. Lesson 6.1 priced the cord’s tracts and the hemisection receipt; lesson 6.2, The Brainstem’s Levels Named, seated the cranial-nerve nuclei by the floor of the CSF space; lesson 6.3 mapped the language areas and their honesty; and this lesson ran the lines that feed and flood them — the circle of Willis’ 9 named vessels, the territory register that sorts every stroke stem by the homunculus, the Wallenberg wedge’s crossed receipt, and the ventricles’ fluid budget from the plexus’ 0.35 mL each minute to the granulations’ drain. Every receipt in the chapter now prices from anatomy: name the level, name the tract, name the vessel, count the millilitres — and the sign, the deficit or the flood names itself. That is the neuroanatomy core: not a map to admire but a register to bill against, where every structure carries its consequence and every consequence carries a number.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the register priced',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the circle of Willis as a census: name every vessel and close the sum.',
              solution: [
                'Setup: the ring counts as 4 pairs and 1 bridge, so build the sum in that order.',
                'Now the pairs: 2 anterior cerebral arteries (A1), 2 internal carotids at their terminus, 2 posterior communicating arteries, 2 posterior cerebral arteries (P1).',
                'So the bridge: the single anterior communicating artery joins the 2 anterior cerebrals across the midline.',
                'Check the sum: $2 + 1 + 2 + 2 + 2 = 9$ named vessels.',
                'Check the inflow: subclavian → vertebral × 2 → basilar → PCA × 2 feeds the ring from below.',
                'Hence the circle of Willis closes at 9 named vessels — 2 ACA + 1 ACOMM + 2 ICA + 2 PCOMM + 2 PCA.',
              ],
              answer: '9 named vessels: 2 anterior cerebral (A1) + 1 anterior communicating + 2 internal carotid at the terminus + 2 posterior communicating + 2 posterior cerebral (P1).',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 9 vessel ring mini: the census counted in pairs and one bridge, with the 1 third variation priced.',
                  svg: a64Sol1({ aria: 'miniature circle of Willis ring with the nine vessels labelled by pairs and the census box summing to nine named vessels with the one third variation note' }),
                },
              ],
            },
            {
              q: 'Walk the ventricular chain in order, from the lateral ventricles to the subarachnoid space.',
              solution: [
                'Setup: the chain is plumbing, so follow the fluid from source to drain.',
                'Now the start: the 2 lateral ventricles drain through the 2 foramina of Monro into the 3rd ventricle.',
                'So the middle: down the cerebral aqueduct — the narrowest link — into the 4th ventricle.',
                'Check the exit: out through 3 apertures, the midline one and the 2 lateral ones, into the subarachnoid space.',
                'Hence lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space.',
              ],
              answer: '2 lateral ventricles → foramina of Monro × 2 → 3rd ventricle → cerebral aqueduct → 4th ventricle → midline + 2 lateral apertures → subarachnoid space.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'State the vertebrobasilar inflow from the subclavian to the posterior cerebral arteries.',
              solution: [
                'Setup: the inflow is a chain, so name each link in order.',
                'Now the start: each subclavian artery gives off a vertebral artery — the pair climbs the neck.',
                'So the junction: the 2 vertebrals join to form the single basilar artery.',
                'Check the end: the basilar divides into the 2 posterior cerebral arteries (P1), which join the ring through the posterior communicating arteries.',
                'Hence subclavian → vertebral × 2 → basilar → PCA × 2.',
              ],
              answer: 'Subclavian → vertebral × 2 → basilar → posterior cerebral × 2 — the vertebrobasilar chain feeds the circle from below.',
            },
            {
              q: 'Give the territory register: for each of ACA, MCA and PCA, name the surface and the classic deficit.',
              solution: [
                'Setup: the homunculus maps surface to strip, so sort by strip first.',
                'Now the ACA: the medial surface and the leg strip — contralateral lower limb weakness, leg more than arm.',
                'So the MCA: the lateral convexity, the face and arm strips — the commonest territory, face and arm weakness, aphasia if the dominant hemisphere is struck (6.3).',
                'Check the PCA: the occipital lobe and the visual cortex — contralateral homonymous hemianopia.',
                'Hence medial leg = ACA, lateral face and arm = MCA, occipital vision = PCA.',
              ],
              answer: 'ACA medial leg (lower limb weakness); MCA lateral face and arm (the commonest; aphasia if dominant); PCA occipital vision (homonymous hemianopia).',
            },
            {
              q: 'Run the CSF budget: the day’s flow, the stock and the turnover.',
              solution: [
                'Setup: the register has 3 numbers — rate, stock, turnover — so fix them in order.',
                'Now the flow: the choroid plexus makes 0.35 mL each minute, and $0.35 \\times 1440 = 504 \\approx 500$ mL a day.',
                'So the stock: ventricles, cisterns and the lumbar sac together hold about 150 mL.',
                'Check the turnover: $500 / 150 \\approx 3.3$ renewals a day.',
                'Hence about 500 mL made daily into a 150 mL stock — renewed about 3.3 times a day.',
              ],
              answer: 'Made 504 ≈ 500 mL a day; held 150 mL; turnover 500 / 150 ≈ 3.3 renewals a day.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the drift: what does an over-make of 0.1 mL each minute add in a day, and what does it mean on this stock?',
              solution: [
                'Setup: the drift is a rate error, so convert it to a daily volume first.',
                'Now the day: $0.1 \\times 1440 = 144$ mL of extra fluid in one day.',
                'So the comparison: the stock is about 150 mL — the surplus nearly doubles it.',
                'Check the drain: the granulations can pass only what the balance allows; a surplus has nowhere to go.',
                'Check the name: this is the hydrocephalus arithmetic — production outrunning absorption swells the ventricles.',
                'Hence a 0.1 mL per minute drift adds 144 mL a day on a 150 mL budget — the flood in one line.',
              ],
              answer: '+144 mL a day on a 150 mL stock — the hydrocephalus arithmetic.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The CSF budget bar: 504 ≈ 500 mL made against 150 mL held, and the drift bar of 144 mL that nearly doubles the stock.',
                  svg: a64Sol2({ aria: 'the CSF budget bar comparing five hundred four mL made a day against one hundred fifty mL held with the drift bar of one hundred forty four mL in red' }),
                },
              ],
            },
            {
              q: 'Explain the honesty clause: what does it mean that the classic complete circle appears in only about 1 third of people?',
              solution: [
                'Setup: the claim is about variation, so separate the classic drawing from the population.',
                'Now the classic ring: complete, symmetrical, every segment of full calibre — the drawing the census counts at 9.',
                'So the variation: hypoplastic or absent communicating arteries, slim A1 segments, embryonic posterior cerebrals fed from the carotid.',
                'Check the consequence: a ring without its bridge cannot rescue — the same occlusion passes silently in one brain and devastates another.',
                'Hence the collaterals are a lottery: the classic complete ring in about 1 third of people is why the register prices by territory, not by rescue.',
              ],
              answer: 'The ring as drawn is complete in only about 1 third of people; the collaterals are a lottery, so the deficit sorts by territory, not by rescue.',
            },
            {
              q: 'Sort 3 stems by the homunculus: an isolated weak leg; a face and arm weakness with broken speech; a homonymous hemianopia with no weakness.',
              solution: [
                'Setup: each stem prints one strip, so match strip to artery.',
                'Now the leg: isolated lower limb weakness is the medial strip — the ACA’s territory.',
                'So the face and arm: weakness there with aphasia is the lateral convexity in the dominant hemisphere — the MCA’s, the commonest.',
                'Check the field: a homonymous hemianopia alone is the visual cortex’s receipt — the PCA’s occipital territory.',
                'Hence leg = ACA, face and arm = MCA, vision = PCA — the homunculus sorts all 3.',
              ],
              answer: 'Leg = ACA; face and arm (with aphasia if dominant) = MCA; homonymous hemianopia = PCA.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The territory sort strip: artery to strip to deficit for the 3 stems.',
                  svg: a64Sol3({ aria: 'the territory sort strip with ACA medial leg, MCA lateral face and arm, and PCA occipital vision rows each mapping artery to deficit' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Print the Wallenberg receipt: name the territory and all 5 signs, and explain the crossed sensory finding.',
              solution: [
                'Setup: the receipt is a lateral medullary wedge, so name the territory first.',
                'Now the territory: the posterior inferior cerebellar artery and the vertebral — the lateral medulla, Wallenberg’s.',
                'So the 5 signs: ipsilateral facial pain and temperature loss; contralateral body pain and temperature loss; dysphagia and hoarseness from the nucleus ambiguus; an ipsilateral Horner’s; vertigo with nystagmus.',
                'Check the cross: the body’s fibers crossed 1 to 2 segments above entry (6.1) while the face’s have not crossed at medullary height — one wedge, two sides.',
                'Hence the PICA/vertebral wedge prints the 5 sign receipt, crossed in its sensory half.',
              ],
              answer: 'PICA/vertebral territory (the lateral medulla): ipsilateral facial pain-temperature loss, contralateral body pain-temperature loss, dysphagia and hoarseness, ipsilateral Horner’s, vertigo and nystagmus — crossed because the 2 sensory lines decussate at different heights.',
            },
            {
              q: 'Why is the MCA the commonest stroke territory, and what does its receipt add when the dominant hemisphere is struck?',
              solution: [
                'Setup: the claim is geometric, so argue from area and flow.',
                'Now the area: the MCA fans over the whole lateral convexity — the largest cortical expanse of the 3 territories.',
                'So the flow: it receives the lion’s share of the carotid inflow, and its signatures — face droop, arm drift, broken speech — are the ones the ward meets first.',
                'Check the dominant hemisphere: Broca and Wernicke (6.3) sit inside the MCA’s territory, so aphasia joins the weakness.',
                'Hence the MCA is the commonest by geometry, and its dominant-hemisphere receipt adds aphasia.',
              ],
              answer: 'Largest territory and the carotid inflow’s lion’s share make it the commonest; on the dominant hemisphere the receipt adds aphasia (6.3).',
            },
            {
              q: 'Price the aqueduct: why is aqueduct stenosis the classic obstructive register, and how does the skull’s age change the presentation?',
              solution: [
                'Setup: hydrocephalus is plumbing failure, so find the chain’s weakest segment.',
                'Now the calibre: the cerebral aqueduct is the narrowest link — the channel between tectum and tegmentum (6.2).',
                'So the block: a stenosis there swells the lateral ventricles and the 3rd behind it while the downstream spaces stay slack.',
                'Check the infant: the sutures have not closed, so the head grows and the fontanelle bulges — the skull spends the pressure as size.',
                'Check the adult: the fixed skull cannot stretch, so the surplus pays in pressure — headache, vomiting, papilloedema.',
                'Hence the narrowest link fails first: aqueduct stenosis is the classic obstruction, with the sutures versus the fixed skull pricing the presentation.',
              ],
              answer: 'The aqueduct is the chain’s narrowest link, so a stenosis there is the classic obstruction; the infant’s open sutures grow the head while the adult’s fixed skull pays in pressure.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the full register in one drill: for each of ACA, MCA and PCA give the surface, the strip and the receipt, tying the MCA’s receipt to the language areas.',
              solution: [
                'Setup: the register is 3 rows, so walk the homunculus from medial to lateral to occipital.',
                'Now the ACA: medial surface, the leg strip — contralateral lower limb weakness, leg more than arm.',
                'So the MCA: lateral convexity, the face and arm strips — the commonest territory, and in the dominant hemisphere aphasia, because Broca and Wernicke (6.3) sit there.',
                'Check the PCA: occipital lobe, the visual cortex — contralateral homonymous hemianopia, the same half of vision lost from both eyes.',
                'Check the closure: 3 arteries, 3 surfaces, 3 receipts — the register closes.',
                'Hence medial leg = ACA; lateral face and arm = MCA (aphasia if dominant, 6.3); occipital vision = PCA.',
              ],
              answer: 'ACA medial leg — lower limb weakness; MCA lateral face and arm — the commonest, aphasia if the dominant hemisphere (6.3); PCA occipital — homonymous hemianopia.',
            },
            {
              q: 'Trace the fluid end to end: the maker, the chain, the drain, and the balance that must hold.',
              solution: [
                'Setup: the fluid is a budget, so name source, route and sink.',
                'Now the source: the choroid plexus makes about 0.35 mL each minute — $0.35 \\times 1440 = 504 \\approx 500$ mL a day.',
                'So the route: lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space.',
                'Check the sink: the arachnoid granulations pass the fluid into the venous sinuses.',
                'Check the balance: production must equal absorption — a 0.1 mL drift is 144 mL a day on a 150 mL stock.',
                'Hence maker, chain, drain and balance: 500 mL a day through a 150 mL stock, renewed about 3.3 times, with no reserve tank.',
              ],
              answer: 'Choroid plexus (about 500 mL a day) → the ventricular chain → arachnoid granulations → venous sinuses; the balance closes at about 3.3 renewals of the 150 mL stock.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a 3 step drill route that prices any stroke stem from the register alone; justify each step by a census.',
              solution: [
                'Setup: the route must re-derive, not recite, so each step must end in a count.',
                'Now step 1, the strip: read the deficit as a homunculus strip — leg, face and arm, or field — because each territory owns a strip.',
                'So step 2, the artery: match strip to vessel — medial leg to the ACA, lateral face and arm to the MCA (aphasia if dominant, 6.3), field to the PCA.',
                'Check step 3, the audit: ask whether the stem is cortical or brainstem — a crossed sensory receipt (Wallenberg) or a cranial-nerve pairing (6.2) reroutes the answer below the circle.',
                'Hence strip, artery, audit: a 3 step route that prices cortical stems from the homunculus and reroutes brainstem stems by the cross receipt.',
              ],
              answer: 'Read the strip, match the artery (ACA / MCA / PCA), then audit for the brainstem’s cross receipts — a 3 step route that prices any stroke stem.',
            },
            {
              q: 'Audit the crossings: list the decussations this chapter has priced and say what each one flips.',
              solution: [
                'Setup: the chapter’s signs flip at crossings, so gather them at their addresses.',
                'Now the motor crossing: the pyramidal decussation at the medulla’s lower end — the great majority of the corticospinal fibers swap sides (6.2), so motor signs flip there.',
                'So the body’s sensory crossing: the spinothalamic fibers cross 1 to 2 segments above entry (6.1), so cord-level pain and temperature loss reads contralaterally.',
                'Check the face’s line: the trigeminal pain and temperature fibers cross late, which is why the Wallenberg wedge reads crossed — the face on its own side, the body on the other.',
                'Check the fluid’s parallel: the ventricular chain prices by address, not by crossing — the aqueduct, the narrowest link, prints the flood upstream.',
                'Hence 3 crossings flip the chapter’s signs — pyramidal, spinothalamic, trigeminal — and the chain prices the fluid by address.',
              ],
              answer: 'The pyramidal decussation (motor signs flip), the spinothalamic crossing 1 to 2 segments above entry (body pain-temperature flips), and the late trigeminal crossing (the Wallenberg cross receipt) — with the ventricular chain pricing the flood by address.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the ring, the territories and the fluid, 5 items',
      items: [
        {
          q: 'In the classic drawing, the circle of Willis is formed by:',
          options: [
            '6 arteries — one for each territory fan',
            'seven arteries — the hexad plus the basilar tip',
            'eight arteries — four pairs with no communicating bridge',
            'ten arteries — every vessel at the base of the brain',
            '9 — 2 ACA + 1 ACOMM + 2 ICA + 2 PCOMM + 2 PCA',
          ],
          answer: 4,
          explain:
            'The ring closes at 9 named vessels — 2 anterior cerebral (A1) + 1 anterior communicating bridge + 2 internal carotids at their terminus + 2 posterior communicating + 2 posterior cerebral (P1): option (e). Why the wrong options fail: (a) counts the territory fans, not the vessels — the fans are 3, the vessels 9; (b) invents a hexad and wrongly adds the basilar, which feeds the ring from below but is inflow, not ring; (c) drops the single anterior communicating bridge that completes the ring’s front; (d) sweeps in inflow vessels that never join the ring itself. The honest census carries its own clause: the classic complete ring appears in only about 1 third of people.',
        },
        {
          q: 'The commonest stroke territory, and its classic receipt, are:',
          options: [
            'ACA — contralateral homonymous hemianopia',
            'PCA — contralateral lower limb weakness',
            'PCA — face and arm weakness with aphasia',
            'MCA — contralateral face and arm weakness, aphasia if the dominant hemisphere is struck',
            'ACA — dysphagia and hoarseness',
          ],
          answer: 3,
          explain:
            'The MCA serves the lateral convexity — the largest cortical expanse and the carotid inflow’s lion’s share — so it is the commonest stroke territory, and its receipt is contralateral face and arm weakness with aphasia when the dominant hemisphere (6.3) is struck: option (d). Why the wrong options fail: (a) attaches the PCA’s visual receipt to the ACA’s medial strip; (b) prices the leg — the ACA’s strip — to the PCA’s occipital territory; (c) gives the MCA’s receipt to the wrong territory; (e) names the Wallenberg wedge’s spoken sign, a brainstem receipt with no owner among the circle’s convexity branches. The homunculus sorts all of them: leg = ACA, face and arm = MCA, vision = PCA.',
        },
        {
          q: 'A stem gives right facial pain and temperature loss, LEFT body pain and temperature loss, dysphagia with hoarseness, a right Horner’s, vertigo and nystagmus. The territory is:',
          options: [
            'the ACA’s medial strip',
            'the MCA’s lateral convexity',
            'the lateral medulla — the PICA/vertebral wedge (Wallenberg’s)',
            'the PCA’s occipital lobe',
            'the cerebral aqueduct — an obstructive hydrocephalus',
          ],
          answer: 2,
          explain:
            'The receipt is Wallenberg’s lateral medullary syndrome — the PICA/vertebral wedge: ipsilateral facial pain and temperature loss, contralateral body pain and temperature loss, dysphagia and hoarseness from the nucleus ambiguus, an ipsilateral Horner’s, and vertigo with nystagmus: option (c). Why the wrong options fail: (a) and (b) are cortical territories — their receipts are weakness in a strip, not a crossed sensory split with cranial-nerve signs; (d) prints a homonymous hemianopia and little else; (e) is the fluid’s failure — swollen ventricles, not a medullary wedge. The cross is the giveaway: the face’s fibers have not crossed at medullary height while the body’s crossed 1 to 2 segments above entry (6.1).',
        },
        {
          q: 'The CSF register reads:',
          options: [
            'made 150 mL a day, held 504 mL, renewed 0.35 times a day',
            'made about 1440 mL a day, held about 500 mL, renewed about 3 times a day',
            'made about 500 mL a day, held about 150 mL, renewed about 3.3 times a day',
            'made 144 mL a day, held 1440 mL, renewed 35 times a day',
            'made 3.3 mL each minute, held 504 mL, renewed 144 times a day',
          ],
          answer: 2,
          explain:
            'The choroid plexus makes 0.35 mL each minute; over the 1440 minutes of a day that is $0.35 \\times 1440 = 504 \\approx 500$ mL; the system holds about 150 mL; and $500 / 150 \\approx 3.3$ renewals a day: option (c). Why the wrong options fail: (a) swaps the stock with the flow and turns the rate into a turnover; (b) inflates the day’s flow to the minutes count and invents a single renewal; (d) prices the drift as the flow and the minutes as the stock; (e) reads the turnover as a per-minute rate and doubles the stock. The honest line is one breath: 0.35 a minute, 504 ≈ 500 a day, 150 held, about 3.3 renewals.',
        },
        {
          q: 'The classic obstructive site of hydrocephalus is the cerebral aqueduct, because:',
          options: [
            'the lateral ventricles are the largest spaces and fail first',
            'the aqueduct is the narrowest link in the ventricular chain',
            'the arachnoid granulations never close and never fail',
            'the subarachnoid space is too wide to obstruct',
            'the choroid plexus cannot reduce its rate',
          ],
          answer: 1,
          explain:
            'The chain runs lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space, and the aqueduct — the channel between tectum and tegmentum (6.2) — is its narrowest link, so a stenosis there is the classic obstruction, swelling the lateral ventricles and the 3rd behind it: option (b). Why the wrong options fail: (a) confuses size with vulnerability — the lateral ventricles swell because they sit upstream of the block; (c) is false — the granulations can fail to drain, and that failure floods everywhere; (d) is exactly backwards, since pus or blood in the wide space is a real obstruction; (e) misprices the flood — though a drift of just 0.1 mL each minute would add 144 mL a day.',
        },
      ],
    },
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'neuroanatomy',
  title: 'The Neuroanatomy Core',
  summary:
    'The brain\u2019s register: the spinal cord\u2019s architecture (the grey-and-white matter, the ascending-and-descending tracts — the corticospinal-and-spinothalamic-and-posterior-column honesty with the clinical hemisection\u2019s Brown-Sequard receipt); the brainstem\u2019s three levels (the midbrain, pons and medulla with the cranial-nerve nuclei\u2019s honesty); the cerebellum\u2019s basal-ganglia registers (the movement\u2019s modulators with the Parkinson\u2019s Huntington\u2019s clinical honesty previewed); the diencephalon (the thalamus as the relay, the hypothalamus as the homeostatic head); the cerebral hemispheres\u2019 lobes-and-areas (the cortical map with the Broca\u2019s Wernicke\u2019s language honesty); the ventricles-and-CSF (the production-and-absorption with the hydrocephalus consequence); and the blood supply (the circle of Willis with the stroke syndromes priced straight).',
  status: 'complete',
  lessons: [lessonAnat601, lessonAnat602, lessonAnat603, lessonAnat604],
}
