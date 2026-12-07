import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// Seat 6.R — part A (sections 1-2): the unit census; the concept map.
// CS RUN 29 swarm.
// ---------------------------------------------------------------------------

export function dld6RConceptMapSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, dashed: boolean) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const bx = x2 - 9 * ux
    const by = y2 - 9 * uy
    const lx = x2 - 13 * ux
    const ly = y2 - 13 * uy
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="6 4"' : ''}></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + px * 4.2)},${f(by + py * 4.2)} ${f(bx - px * 4.2)},${f(by - py * 4.2)}" fill="${color}"></polygon>`
    )
  }

  const box = (x: number, y: number, w: number, h: number, color: string, dashed: boolean) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${color}" fill-opacity="0.07" stroke="${color}" stroke-width="1.6"${dashed ? ' stroke-dasharray="5 3"' : ''}></rect>`

  const txt = (x: number, y: number, size: number, fill: string, weight: number, str: string, anchor = 'middle') =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${str}</text>`

  let s = `<svg viewBox="0 0 1000 712" role="img" aria-label="Unit 6 concept map: the five seats 6.1 to 6.R as nodes, heritage nodes from chapters 3 and 4, and every pedagogical edge labelled">`

  // ---- seat nodes -------------------------------------------------------
  s += box(60, 120, 200, 75, accent, false)
  s += txt(160, 144, 13, accent, 700, '6.1')
  s += txt(160, 161, 11, ink, 400, 'Flip-Flops and')
  s += txt(160, 177, 11, ink, 400, 'Their Triggering')

  s += box(640, 120, 230, 75, accent, false)
  s += txt(755, 144, 13, accent, 700, '6.2')
  s += txt(755, 161, 11, ink, 400, 'Analysis of Clocked')
  s += txt(755, 177, 11, ink, 400, 'Sequential Circuits')

  s += box(60, 380, 230, 75, accent, false)
  s += txt(175, 404, 13, accent, 700, '6.3')
  s += txt(175, 421, 11, ink, 400, 'State Reduction')
  s += txt(175, 437, 11, ink, 400, 'and Assignment')

  s += box(640, 380, 240, 75, accent, false)
  s += txt(760, 404, 13, accent, 700, '6.4')
  s += txt(760, 421, 11, ink, 400, 'The Counter Design')
  s += txt(760, 437, 11, ink, 400, 'Procedure')

  s += box(280, 620, 280, 70, accent2, false)
  s += txt(420, 647, 13, accent2, 700, '6.R')
  s += txt(420, 666, 11.5, ink, 400, 'Unit 6 Completion Review')

  s += box(640, 620, 300, 70, success, true)
  s += txt(790, 647, 11.5, success, 700, 'Chapter 7 — the doorstep')
  s += txt(790, 666, 10.5, ink, 400, 'the register family: banks of flip-flops')

  // ---- heritage nodes ---------------------------------------------------
  s += box(20, 300, 160, 56, muted, true)
  s += txt(100, 323, 10.5, muted, 700, 'ch.4 · 4.5')
  s += txt(100, 340, 10, muted, 400, 'the XOR census')

  s += box(20, 560, 160, 56, muted, true)
  s += txt(100, 583, 10.5, muted, 700, 'ch.3 · 3.4')
  s += txt(100, 600, 10, muted, 400, 'the don’t-cares')

  // ---- seat-flow edges ---------------------------------------------------
  // 6.1 -> 6.2: characteristic equation -> state equation
  s += arrow(266, 157, 634, 157, ink, false)
  s += txt(447, 138, 10.5, ink, 600, 'characteristic equation → state equation')
  s += txt(447, 182, 10, muted, 400, 'by substituting the input functions')

  // 6.2 self-loop: three costumes, one machine
  s += `<path d="M 700 118 C 700 76, 810 76, 810 112" fill="none" stroke="${ink}" stroke-width="1.6"></path>`
  s += `<polygon points="810,120 804.5,110 815.5,110" fill="${ink}"></polygon>`
  s += txt(755, 52, 10.5, ink, 600, 'state table → state diagram → state equations')
  s += txt(755, 68, 10, muted, 400, 'three costumes, one machine')

  // 6.2 -> 6.3: the pipeline head (reduction, assignment)
  s += arrow(720, 201, 262, 378, ink, false)
  s += txt(480, 358, 10.5, ink, 600, 'state table → state reduction')
  s += txt(480, 374, 10, ink, 600, '→ state assignment (codes)')

  // 6.3 -> 6.4: the pipeline tail (excitation, maps, diagram)
  s += arrow(296, 410, 634, 410, ink, false)
  s += txt(465, 391, 10.5, ink, 600, 'codes → excitation table → maps → logic diagram')

  // 6.4 -> 6.R and 6.4 -> ch.7, 6.R -> ch.7
  s += arrow(665, 461, 549, 618, muted, false)
  s += txt(668, 528, 10, muted, 400, 'the review')
  s += txt(668, 544, 10, muted, 400, 'recites the unit')
  s += arrow(760, 461, 760, 618, muted, false)
  s += txt(845, 524, 10, muted, 400, 'the counter:')
  s += txt(845, 540, 10, muted, 400, 'the register family’s firstborn')
  s += arrow(566, 655, 634, 655, success, false)
  s += txt(600, 638, 10.5, success, 600, 'the doorstep')

  // ---- the XOR bloodline (dashed violet) --------------------------------
  s += arrow(180, 328, 662, 197, accent2, true)
  s += txt(370, 250, 10, accent2, 600, 'the XOR bloodline')
  s += arrow(845, 201, 845, 377, accent2, true)
  s += txt(920, 272, 10, accent2, 600, '6.2’s checkerboard')
  s += txt(920, 288, 10, accent2, 600, '→ 6.4’s Gray cycle')

  // ---- the don't-care craft (dashed blue) -------------------------------
  s += arrow(114, 556, 141, 458, accent, true)
  s += txt(168, 510, 10, accent, 600, 'the don’t-care craft', 'start')
  s += arrow(296, 438, 634, 438, accent, true)
  s += txt(465, 463, 10, accent, 600, 'unused codes → unused states')

  // ---- legend -------------------------------------------------------------
  s += `<line x1="30" y1="660" x2="58" y2="660" stroke="${ink}" stroke-width="1.6"></line>`
  s += txt(66, 664, 9.5, muted, 400, 'the seat flow', 'start')
  s += `<line x1="30" y1="678" x2="58" y2="678" stroke="${accent2}" stroke-width="1.6" stroke-dasharray="6 4"></line>`
  s += txt(66, 682, 9.5, muted, 400, 'the XOR bloodline (4.5 → 6.2 → 6.4)', 'start')
  s += `<line x1="30" y1="696" x2="58" y2="696" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"></line>`
  s += txt(66, 700, 9.5, muted, 400, 'the don’t-care craft (3.4 → 6.3 → 6.4)', 'start')

  s += `</svg>`
  return s
}

export function dld6RCensusStripSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const f = (n: number) => (Math.round(n * 10) / 10).toString()

  const txt = (x: number, y: number, size: number, fill: string, weight: number, str: string, anchor = 'middle') =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${str}</text>`

  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const px = -uy
    const py = ux
    const bx = x2 - 7 * ux
    const by = y2 - 7 * uy
    const lx = x2 - 10 * ux
    const ly = y2 - 10 * uy
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${color}" stroke-width="1.4"></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(bx + px * 3.2)},${f(by + py * 3.2)} ${f(bx - px * 3.2)},${f(by - py * 3.2)}" fill="${color}"></polygon>`
    )
  }

  const px = [13, 219, 425, 631, 837]
  const PW = 190
  const titles = [
    '6.1 · the latch laws',
    '6.2 · the double-1 detector',
    '6.3 · the 6 → 4 reduction',
    '6.4 · the Gray-code counter',
    '6.3 · the pricing table',
  ]
  const chip1 = [
    'engine: 4/4 latch rows',
    'engine: 8/8 state rows',
    'engine: 4 classes, stable',
    'engine: 6/6 walk · 10 literals',
    'engine: 10 vs 15 and 13',
  ]
  const chip2 = [
    '8/8 conversion routes',
    'run law: 16/16 inputs',
    'a flip-flop actually saved',
    'zero inverters · self-correcting',
    'the coding is the logic',
  ]

  let s = `<svg viewBox="0 0 1040 268" role="img" aria-label="The unit census strip: five flagship panels — the latch laws, the double-1 detector, the 6 to 4 reduction, the Gray-code counter and the pricing table — each with its engine verdict">`

  for (let i = 0; i < 5; i++) {
    const x = px[i]
    s += `<rect x="${x}" y="14" width="${PW}" height="240" rx="9" fill="${ink}" fill-opacity="0.04" stroke="${ink}" stroke-width="1.4"></rect>`
    s += txt(x + 95, 36, 10, ink, 700, titles[i])
    s += `<line x1="${x + 12}" y1="58" x2="${x + 178}" y2="58" stroke="${muted}" stroke-width="0.8"></line>`
    // verdict chip
    s += `<rect x="${x + 12}" y="198" width="166" height="36" rx="7" fill="${success}" fill-opacity="0.08" stroke="${success}" stroke-width="1.2"></rect>`
    s += txt(x + 95, 212, 9, success, 700, chip1[i])
    s += txt(x + 95, 225, 9, success, 400, chip2[i])
  }

  // ---- panel 1: the latch laws -------------------------------------------
  const t1 = { x0: 29, x1: 59, x2: 89, x3: 187, yTop: 66, yHead: 85, yBot: 149 }
  for (const gx of [t1.x0, t1.x1, t1.x2, t1.x3]) {
    const heavy = gx === t1.x0 || gx === t1.x3
    s += `<line x1="${gx}" y1="${t1.yTop}" x2="${gx}" y2="${t1.yBot}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  for (const gy of [66, 85, 101, 117, 133, 149]) {
    const heavy = gy === 66 || gy === 149
    s += `<line x1="${t1.x0}" y1="${gy}" x2="${t1.x3}" y2="${gy}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  s += txt(44, 78, 10, ink, 700, 'S')
  s += txt(74, 78, 10, ink, 700, 'R')
  s += txt(138, 78, 9.5, ink, 700, 'Q — NOR latch')
  s += txt(44, 97, 10, ink, 400, '1') + txt(74, 97, 10, ink, 400, '0') + txt(138, 97, 9.5, ink, 400, '1 — set')
  s += txt(44, 113, 10, ink, 400, '0') + txt(74, 113, 10, ink, 400, '1') + txt(138, 113, 9.5, ink, 400, '0 — clear')
  s += txt(44, 129, 10, ink, 400, '0') + txt(74, 129, 10, ink, 400, '0') + txt(138, 129, 9.5, ink, 400, 'hold — the bit kept')
  s += txt(44, 145, 10, ink, 400, '1') + txt(74, 145, 10, ink, 400, '1') + txt(138, 145, 9.5, warn, 400, 'invalid — both 0')
  s += txt(108, 164, 9.5, ink, 400, 'RS: Q(t+1) = S + R′Q · SR = 0')
  s += txt(108, 177, 9.5, ink, 400, 'JK: Q(t+1) = JQ′ + K′Q — 8/8')
  s += txt(108, 190, 9, ink, 400, 'D: Q(t+1) = D · T: Q(t+1) = T ⊕ Q')

  // ---- panel 2: the double-1 detector -------------------------------------
  const cA = { x: 259, y: 114 }
  const cB = { x: 314, y: 114 }
  const cC = { x: 369, y: 114 }
  for (const c of [cA, cB, cC]) {
    s += `<circle cx="${c.x}" cy="${c.y}" r="15" fill="${ink}" fill-opacity="0.05" stroke="${ink}" stroke-width="1.4"></circle>`
  }
  s += txt(cA.x, 118, 10, ink, 600, '00')
  s += txt(cB.x, 118, 10, ink, 600, '01')
  s += txt(cC.x, 118, 10, ink, 600, '11')
  s += arrow(276, 114, 299, 114, ink)
  s += txt(287, 101, 9.5, ink, 600, '1/0')
  s += arrow(331, 114, 350, 114, ink)
  s += txt(340, 101, 9.5, ink, 600, '1/1')
  s += `<path d="M 363 97 C 363 76, 377 76, 377 90" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<polygon points="377,99 371.5,90.5 382.5,90.5" fill="${ink}"></polygon>`
  s += txt(370, 73, 9.5, ink, 600, '1/1')
  s += `<path d="M 369 129 C 369 150, 259 150, 259 131" fill="none" stroke="${ink}" stroke-width="1.4"></path>`
  s += `<polygon points="259,129 254.5,137.5 263.5,137.5" fill="${ink}"></polygon>`
  s += txt(314, 163, 9.5, ink, 600, 'x = 0 · any state')
  s += `<text x="314" y="178" text-anchor="middle" ${font} font-size="9.5" font-weight="400" fill="${ink}" ${halo}>D<tspan dy="2.5" font-size="7">A</tspan><tspan dy="-2.5" font-size="9.5"> = xB · D</tspan><tspan dy="2.5" font-size="7">B</tspan><tspan dy="-2.5" font-size="9.5"> = x · y = x</tspan><tspan dy="2.5" font-size="7">B</tspan></text>`
  s += txt(314, 190, 9, ink, 400, 'y fires on runs of length ≥ 2')

  // ---- panel 3: the 6 -> 4 reduction --------------------------------------
  for (let i = 0; i < 6; i++) {
    const cx = 444 + i * 26
    s += `<rect x="${cx}" y="72" width="22" height="20" rx="4" fill="${muted}" fill-opacity="0.06" stroke="${muted}" stroke-width="0.9"></rect>`
    s += txt(cx + 11, 85, 8.5, muted, 600, 'p' + i)
  }
  s += arrow(520, 98, 520, 127, ink)
  s += txt(530, 116, 9.5, ink, 600, 'equivalence', 'start')
  const kept = ['p0', 'p1', 'p3', 'p5']
  for (let i = 0; i < 4; i++) {
    const cx = 459 + i * 32
    s += `<rect x="${cx}" y="130" width="26" height="20" rx="4" fill="${accent}" fill-opacity="0.08" stroke="${accent}" stroke-width="0.9"></rect>`
    s += txt(cx + 13, 143, 9, ink, 600, kept[i])
  }
  s += txt(520, 167, 9, ink, 400, '6 states / 3 FFs → 4 states / 2 FFs')
  s += txt(520, 181, 9, muted, 400, 'identical outputs on 256/256 runs')

  // ---- panel 4: the reflected-Gray cycle ----------------------------------
  const gx = 726
  const gy = 128
  const R = 42
  const r = 12
  const codes4 = ['000', '001', '011', '111', '110', '100']
  const C4 = codes4.map((_, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { x: gx + R * Math.cos(a), y: gy + R * Math.sin(a) }
  })
  for (const c of C4) {
    s += `<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${r}" fill="${accent2}" fill-opacity="0.08" stroke="${accent2}" stroke-width="1.3"></circle>`
  }
  codes4.forEach((code, i) => {
    s += txt(C4[i].x, C4[i].y + 3, 8, ink, 600, code)
  })
  for (let i = 0; i < 6; i++) {
    const a = C4[i]
    const b = C4[(i + 1) % 6]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const pxp = -uy
    const pyp = ux
    const sx = a.x + ux * 16
    const sy = a.y + uy * 16
    const lx = b.x - ux * 19
    const ly = b.y - uy * 19
    const tx = b.x - ux * 13
    const ty = b.y - uy * 13
    s += `<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(lx)}" y2="${f(ly)}" stroke="${ink}" stroke-width="1.4"></line>`
    s += `<polygon points="${f(tx)},${f(ty)} ${f(lx + pxp * 3.2)},${f(ly + pyp * 3.2)} ${f(lx - pxp * 3.2)},${f(ly - pyp * 3.2)}" fill="${ink}"></polygon>`
  }
  s += txt(726, 132, 8, muted, 400, 'one bit flips per step')

  // ---- panel 5: the pricing table -----------------------------------------
  const t5 = { x0: 853, x1: 899, x2: 961, x3: 1011, yTop: 66, yHead: 85, yBot: 139 }
  s += `<rect x="853" y="103" width="158" height="18" fill="${success}" fill-opacity="0.10"></rect>`
  for (const gxv of [t5.x0, t5.x1, t5.x2, t5.x3]) {
    const heavy = gxv === t5.x0 || gxv === t5.x3
    s += `<line x1="${gxv}" y1="${t5.yTop}" x2="${gxv}" y2="${t5.yBot}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  for (const gyv of [66, 85, 103, 121, 139]) {
    const heavy = gyv === 66 || gyv === 139
    s += `<line x1="${t5.x0}" y1="${gyv}" x2="${t5.x3}" y2="${gyv}" stroke="${heavy ? ink : muted}" stroke-width="${heavy ? 1.0 : 0.7}"></line>`
  }
  s += txt(876, 78, 9.5, ink, 700, 'assign')
  s += `<text x="930" y="78" text-anchor="middle" ${font} font-size="9" font-weight="700" fill="${ink}" ${halo}>D<tspan dy="2.5" font-size="6.5">A</tspan><tspan dy="-2.5" font-size="9"> · D</tspan><tspan dy="2.5" font-size="6.5">B</tspan><tspan dy="-2.5" font-size="9"> · z</tspan></text>`
  s += txt(986, 78, 9.5, ink, 700, 'total')
  s += txt(876, 99, 10, ink, 400, '1') + txt(930, 99, 10, ink, 400, '6 · 3 · 6') + txt(986, 99, 10, ink, 700, '15')
  s += txt(876, 117, 10, ink, 400, '2') + txt(930, 117, 10, ink, 400, '3 · 1 · 6') + txt(986, 117, 10, success, 700, '10')
  s += txt(876, 135, 10, ink, 400, '3') + txt(930, 135, 10, ink, 400, '3 · 4 · 6') + txt(986, 135, 10, ink, 700, '13')
  s += txt(930, 155, 9.5, ink, 400, 'assignment 2 wins at 10 literals')
  s += txt(930, 168, 9, ink, 400, 'same machine — a third of the logic')
  s += txt(930, 181, 9, ink, 400, 'orbit census: 3 · 140 · 420 · 840')

  s += `</svg>`
  return s
}

export const blocks6Ra: Block[] = [
  { kind: 'heading', text: '6.R Unit 6 Completion Review' },
  { kind: 'para', text: 'Chapter 6 promised the combinational machines of chapters 1 through 5 a past, and it kept the promise in four seated movements plus this one. Seat 6.1 built the atom of memory — the cross-coupled latch, its clock discipline, the four flip-flop elements, and the conversions that turn any one of them into any other. Seat 6.2 ran analysis forwards: hand it a logic diagram and it returned the behaviour as a state table, a state diagram and state equations — three costumes, one machine. Seat 6.3 made the machine economical, collapsing redundant states by equivalence and then pricing the codings. Seat 6.4 closed the craft by running 6.2 backwards, from a word specification all the way to a wired, audited counter. This completion review counts the unit’s holdings, connects them into a single map, and then — in the sections that follow — hands you a self-test ladder, a spaced-repetition schedule and the doorstep to chapter 7.' },
  { kind: 'para', text: 'One honesty rule carried the whole unit and deserves a paragraph of its own before any recitation: nothing in this chapter is a claim — every number is a receipt. Each flagship was pushed through a verification engine, transition by transition, before it was allowed onto the page: the latch rows, the detector traces, the equivalence partitions, the counter walks, the literal bills, all of them. The engine’s final line reads ALL GREEN. The census below recites exactly what was checked, seat by seat, so that your revision stands on audited ground rather than on an author’s assurance — and so that you can re-derive any line of it yourself.' },
  { kind: 'heading', text: 'The unit census — five flagships, five verdicts' },
  { kind: 'para', text: 'A census is stricter than a summary: it counts, it names, and it delivers verdicts. The strip below lays the unit’s five engine-verified flagships in one row — the latch laws of 6.1, the double-1 detector of 6.2, the 6 → 4 reduction of 6.3, the reflected-Gray counter of 6.4, and the 15/10/13 pricing table, seat 6.3’s second flagship — each with its verdict in the green chip beneath. Read the strip once left to right; the paragraphs then walk the seats in order, and the table at the end recites the whole census in one breath.' },
  { kind: 'figure', caption: 'The census strip: five flagship panels in one row — the 6.1 latch laws, the 6.2 double-1 detector (its three reachable states; state 10 is unreachable and spent as a don’t-care), the 6.3 6 → 4 reduction, the 6.4 Gray-code cycle, and the 6.3 pricing table — each with its engine verdict in the green chip. Two of the five flagships belong to seat 6.3: reduction and pricing are one seat’s two hands.', svg: dld6RCensusStripSvg() },
  { kind: 'para', text: 'Seat 6.1 — Flip-Flops and Their Triggering — holds the atom, and its census line starts with the raw latch. The NOR $SR$ pair obeys a four-row law exactly: inputs $(1,0)$ set $Q$ to 1, $(0,1)$ clear it to 0, $(0,0)$ hold the bit from either start, and $(1,1)$ are the invalid pair that drives both outputs to 0. The NAND mirror runs active-low — $(0,1)$ sets, $(1,0)$ clears, $(1,1)$ holds, and the forbidden $(0,0)$ drives both outputs to 1. Underneath both sits the memory law that justifies the whole chapter: set with $S = 1$, return $S$ to 0, and the bit stays put — held by pure feedback, two gates arguing their way into a stable stalemate, no clock required.' },
  { kind: 'para', text: "Discipline the latch with a clock and tabulate, and the four elements yield the four characteristic equations — the unit’s first formula card, and the one to recite cold. The RS law $Q(t+1) = S + R'Q$ holds on all 6/6 legal rows under the constraint $SR = 0$; exactly 2 of the 8 input rows are the indeterminate pair, which is why RS is taught first and trusted least. The JK law $Q(t+1) = JQ' + K'Q$ holds on 8/8 rows — the refinement $S = JQ'$, $R = KQ$, wired inside the SR skeleton, removes the illegal pair outright, and that refinement is itself engine-verified. The D law $Q(t+1) = D$ holds on 4/4 rows and ignores the present state entirely; the T law $Q(t+1) = T \\oplus Q$ holds on 4/4 and knows nothing but the toggle." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\ Q(t+1) = S + R'Q \\ (SR = 0) \\qquad JK:\\ Q(t+1) = JQ' + K'Q \\qquad D:\\ Q(t+1) = D \\qquad T:\\ Q(t+1) = T \\oplus Q", note: 'Engine verdicts: RS 6/6 legal rows (the pair $S = R = 1$ indeterminate — exactly 2 rows), JK 8/8, D 4/4, T 4/4.' },
  { kind: 'para', text: "The seat’s second act wired every element to every other and counted the routes: eight. SR to D by $S = D$, $R = D'$; SR to T by $S = TQ'$, $R = TQ$; SR to JK by $S = JQ'$, $R = KQ$; JK to D by $J = D$, $K = D'$; JK to T by $J = K = T$; D to T by $D = T \\oplus Q$; D back to JK by $D = JQ' + K'Q$; and T back to JK by $T = JQ' + KQ$. The engine verified all 8 of 8 — and the census reads as one idea: gate the inputs by $Q$, or feed the XOR, and any element impersonates any other. These conversions are the GATE examination’s most reliable sequential-logic ask, and the census above is the complete answer key." },
  { kind: 'para', text: "Then the seat’s cautionary tale and its two cures. A level-triggered JK held at $J = K = 1$ while the clock stays high races around: $Q$ ripples $1,0,1,0,1$ across the first five propagation deltas, and the final value is hostage to how long the clock was held — a machine answering a question nobody asked. Cure one, the master–slave pair: the master samples at the positive edge, the slave copies at the negative edge — the pinned timeline for clock, master and slave reads $000 \\to 110 \\to 110 \\to 011 \\to 011$, one clean output transition per pulse. Cure two, edge triggering itself: listen only at the edge, never for an interval. The asynchronous inputs complete the census — a direct clear held at 0 forces $Q = 0$ on all 8 combinations of $J$, $K$ and clock, and a direct preset at 0 forces $Q = 1$ on the same 8: initialization outranks the clock entirely." },
  { kind: 'para', text: "Seat 6.2 — Analysis of Clocked Sequential Circuits — ran the arrow forwards and left two machines on the bench. The flagship is the double-1 detector, wired with D flip-flops as $D_A = xB$, $D_B = x$, output $y = xB$. Its state table holds on 8/8 rows: $x = 0$ returns every state to 00 with $y = 0$, while $x = 1$ walks $00 \\to 01$ with $y = 0$, $01 \\to 11$ with $y = 1$, $10 \\to 01$ with $y = 0$, and $11 \\to 11$ with $y = 1$. State 10 is unreachable from reset — dead weight, the engine confirmed, and a synthesis don’t-care whenever reset is guaranteed. The trace witness: input $0,1,1,0,1,1,1$ from 00 visits $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$ — $y$ fires exactly on the second and later pulses of every run of 1s, a law the engine confirmed on all 16 length-4 inputs. The algebra is compact: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A,B,x)$, $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function — and $y = xB = \\Sigma m(3,7)$: the very same function feeds $D_A$ and the output, one gate doing two jobs." },
  { kind: 'para', text: "The second machine is the XOR pair $J_A = K_A = x$, $J_B = K_B = A$. Its table gives $A(t+1) = x \\oplus A$ — the checkerboard pattern $\\Sigma m(1,3,4,6)$ — and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$. Hold $x = 1$ and the machine walks the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order; hold $x = 0$ and the graph splits, into self-loops on 00 and 01 and the exchanging pair $10 \\leftrightarrow 11$. And the seat’s honesty lesson, the Mealy–Moore shift: the Mealy output $y = xB$ fires during the pulse — on the witness string it reads $0,0,1,0,0,1,1$ — while the honest Moore re-encoding, three states $S_0, S_1, S_2$ with $y = AB$ declared on $S_2$, fires the same pattern exactly one clock later, $0,0,0,1,0,0,1$. Same detector semantics, one pulse of latency: the price of making the output a property of the state alone." },
  { kind: 'para', text: "Seat 6.3 — State Reduction and Assignment — bought economy, twice. First the reduction: in the six-state specimen, the rows for $p_1$ and $p_2$ are identical, so $p_2$ merges into $p_1$; the rows for $p_3$ and $p_4$ are identical, so $p_4$ merges into $p_3$; and the refinement rounds — grouping first by output signature, then by next-state classes — settle at $\\{p_0\\}\\ \\{p_1,p_2\\}\\ \\{p_3,p_4\\}\\ \\{p_5\\}$: stable at 4 classes. The reduced machine keeps $\\{p_0, p_1, p_3, p_5\\}$: six states down to four. And the census that matters: six states need 3 flip-flops ($2^3 = 8$) but four need only 2 ($2^2 = 4$) — this reduction removes a flip-flop outright. The behaviour is untouched: the witness input $0,1,0,0,1,1,0,1$ produces identical outputs $[0,0,0,1,0,0,0,0]$ from the original and the reduced machine, and the engine brute-forced all 256 length-8 input sequences with the same verdict — equivalence, not approximation." },
  { kind: 'derivation', title: 'Counting the orbits', statement: 'How many essentially different codings can $S$ states wear on $m$ flip-flops? Two codings drive the same machine if they differ only by complementing flip-flop outputs or by permuting the flip-flops — and each such equivalence class of codings is an orbit.', steps: [
    { label: 'Count ordered codings', formula: '\\frac{N!}{(N-S)!}', explanation: 'with $N = 2^m$ available codes, an assignment is an ordered choice of $S$ distinct codes: $N$ options for the first state, $N-1$ for the next, and so on down the line.' },
    { label: 'Divide out the symmetries', formula: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', explanation: 'each orbit contains $2^m$ complement patterns and $m!$ flip-flop permutations of one coding, so the count of distinct assignments is the ordered count divided by $2^m m!$.' },
    { label: 'Check against the brute force', formula: '\\frac{4!}{0! \\cdot 4 \\cdot 2} = 3, \\qquad \\frac{8!}{3! \\cdot 8 \\cdot 6} = 140', explanation: 'four states on two flip-flops give exactly 3 orbits, and five states on three give the classic 140 — both matching the engine’s brute-force counts; six states give 420, seven give 840.' },
  ], result: 'The orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$, with $N = 2^m$ codes and $S$ states: 3, 140, 420, 840 across the census.' },
  { kind: 'formula', name: 'The assignment-orbit count', latex: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', note: 'With $N = 2^m$ codes and $S$ states: four states on two flip-flops own 3 distinct assignments; five on three own 140; six own 420; seven own 840.' },
  { kind: 'para', text: "Then the second purchase: the pricing table — the seat’s second flagship and the unit’s sharpest lesson. The reduced machine admits exactly 3 orbits, so price all three. Coding $p_0, p_1, p_3, p_5$ as $00, 01, 10, 11$ costs 15 literals ($D_A$ at 6, $D_B$ at 3, $z$ at 6). The swap $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and $D_A$ to $B + Ax$: a bill of 10. A third coding costs 13. Same machine, same behaviour on every one of the 256 input runs — three prices: 15, 10, 13. The verdict: the coding is the logic. A third of the gates in the first design existed only because of the names the states were given." },
  { kind: 'table', caption: 'The pricing table: one reduced machine, three codings — the three orbits — with literal bills 15, 10 and 13. Assignment 2 wins outright.', head: ['Assignment', 'Codes', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ['1', '$p_0{=}00,\\ p_1{=}01,\\ p_3{=}10,\\ p_5{=}11$', '6', '3', '6', '15'],
    ['2 — wins', 'the swap $p_3{=}11,\\ p_5{=}10$', '3 — $B + Ax$', "$1$ — $A'$", '6', '10'],
    ['3', 'the swap $p_1{=}11,\\ p_3{=}01$', '3', '4', '6', '13'],
  ] },
  { kind: 'para', text: "Seat 6.4 — The Counter Design Procedure — closed the craft by running 6.2 backwards, and it did so on two machines. The canon first: the 4-bit binary counter obeys the T law $T_{A_k} = A_{k-1}A_{k-2} \\cdots A_0$ — bit $k$ toggles exactly when every lower bit is 1, which is what a carry is — engine-verified on 16/16 transitions, with the canonical set $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The mod-$N$ census rides along: $m = \\lceil \\log_2 N \\rceil$ flip-flops, so 5 states need 3, 6 need 3, 9 need 4, 16 need 4 — and a six-state counter in three flip-flops leaves exactly 2 unused codes for the audit to mind." },
  { kind: 'para', text: "The flagship is the reflected-Gray counter: walk $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$ and home, one bit flipping per step. Synthesized in JK flip-flops it costs six input functions — $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — and the engine’s verdict is a full audit: the walk covers 6/6 transitions; the literal bill is 10 ($2+2+1+2+1+2$) with every input a raw flip-flop output or its complement, hence zero external inverters; the excitation census was derived row by row for all 18 (state, bit) pairs of the cycle; and both unused codes re-enter the cycle in one pulse — $010 \\to 001$ and $101 \\to 111$ — while the lockout census confirms all 8 codes step into the cycle within one pulse: no closed invalid loop exists. The honest comparison: the same cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ — walks identically and self-corrects identically but costs 13 literals ($6+1+6$). The JK’s don’t-cares are worth exactly three literals, and now you can price them." },
  { kind: 'table', caption: 'The unit census, recited: each seat’s flagship beside its engine verdict.', head: ['Seat', 'Flagship', 'Engine verdict'], rows: [
    ['6.1', 'the latch laws; the four characteristic tables; the 8-route conversion census; the race-around', 'latch 4/4 · RS 6/6 · JK 8/8 · D 4/4 · T 4/4 · conversions 8/8'],
    ['6.2', 'the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$; the XOR machine $A(t+1) = x \\oplus A$', 'state table 8/8 · run law on 16/16 inputs · checkerboard 8/8'],
    ['6.3', 'the 6 → 4 reduction; the orbit census 3, 140, 420, 840; the 15/10/13 pricing', '4 stable classes · 256/256 identical · assignment 2 wins at 10'],
    ['6.4', 'the 16/16 T law; the reflected-Gray counter with one-pulse self-correction', '6/6 walk · 10 literals · zero inverters · $010 \\to 001$, $101 \\to 111$'],
    ['6.R', 'this census and the map that follows', 'every ch.6 pin engine-verified — ALL GREEN'],
  ] },
  { kind: 'example', title: 'Illustration 1. The census walkthrough — each flagship to its verdict', steps: [
    'Take the first panel, the latch: the engine pressed all four input pairs through the NOR pair — $(1,0)$ sets to 1, $(0,1)$ clears to 0, $(0,0)$ holds from both starts, $(1,1)$ is invalid with both outputs 0 — and the four characteristic equations held on 6/6, 8/8, 4/4 and 4/4 rows respectively, with the 8 conversion routes verified route by route.',
    'So, the verdict chip reads: latch 4/4, conversions 8/8 — and the memory law underneath (set, release, and the bit stays) is the receipt for the entire chapter.',
    'Now, the detector: all 8 state-table rows reproduce $D_A = xB$, $D_B = x$, $y = xB$; the trace input $0,1,1,0,1,1,1$ walks $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$; and the run-of-1s law is confirmed on all 16 length-4 inputs.',
    'Check the middle panels: the equivalence partition stabilizes at 4 classes, the reduced machine matches the original on 256 of 256 length-8 input sequences, and the pricing table’s winner costs 10 literals against 15 and 13 — the coding is the logic.',
    'Hence the last panel: the Gray cycle walks 6 of 6 transitions on 10 literals with zero inverters, and both stray codes re-enter the cycle in one pulse — $010 \\to 001$ and $101 \\to 111$.',
  ], answer: 'Five flagships, five green verdicts: the census is complete, and every number in the unit stands on an engine check.' },
  { kind: 'heading', text: 'The concept map — every edge walked' },
  { kind: 'para', text: 'A list of five seats is a table of contents; a concept map is a machine. Redraw the unit with the seats as nodes and the pedagogical debts as directed edges and the structure shows through: memory flows left to right along the top, the design pipeline descends the middle, two heritage edges reach in from chapters 3 and 4, one bloodline and one craft thread across the whole map, and a single doorstep edge carries everything out to chapter 7. The figure below is that map; the paragraphs that follow walk every edge in turn. Each edge is a sentence you should eventually be able to say aloud without the book — that is what it means to own a unit.' },
  { kind: 'figure', caption: 'The unit concept map: seats 6.1 through 6.4 along the flow, the review 6.R below, and chapter 7 at the door. Labelled edges: the characteristic-to-state-equation substitution (6.1 → 6.2); the three costumes of one machine (the loop on 6.2); the design pipeline, state table → reduction → assignment (6.2 → 6.3) then codes → excitation → maps → diagram (6.3 → 6.4); the XOR bloodline (dashed violet, 4.5 → 6.2 → 6.4); the don’t-care craft (dashed blue, 3.4 → 6.3 → 6.4); and the doorstep into chapter 7.', svg: dld6RConceptMapSvg() },
  { kind: 'para', text: "Begin at the left edge, where the map leaves 6.1: the latch becomes a characteristic table the moment a clock disciplines it. A raw latch answers its inputs whenever they wiggle; gate those inputs with a clock and the same cross-coupled pair answers only on the pulse — that is a flip-flop, and its four-row law compresses to one line of algebra per element, the characteristic equation. Then follow the first labelled edge into 6.2 — the unit’s cheapest and most-used trick: substitution. The detector wires $D_A = xB$, so its state equation is $A(t+1) = D_A = xB = \\Sigma m(3,7)$; the wiring $D_B = x$ gives $B(t+1) = x$, a one-literal next-state function. Analysis is exactly this move — write each element’s characteristic equation, replace every input by its wiring function, and read off the state equations — and design runs the same edge in reverse: the state equation you demand becomes the input functions you must wire." },
  { kind: 'callout', tone: 'insight', title: 'Three costumes, one machine', text: "The state table, the state diagram and the state equations are three costumes for one machine. The detector’s table lists 8 rows; its diagram draws three reachable circles with $x/y$ edges; its equations compress to $\\Sigma m(3,7)$ and $\\Sigma m(1,3,5,7)$. Analysis produces whichever costume the question wants, and design consumes whichever it is given. Convert fluently in both directions: the table is the source of truth, the diagram is for the eye, the equations are for the algebra." },
  { kind: 'para', text: "Now the spine: the design pipeline — state table → reduction → assignment → excitation table → maps → logic diagram. Walk it on our own machines. The pipeline’s raw material is the state table, the detector’s 8 rows for instance. Reduction asks which states no input sequence can tell apart: 6.3’s partition stabilized at 4 classes and removed a flip-flop outright. Assignment asks which codes the survivors should wear — 3 orbits for the reduced machine, priced 15/10/13, the winner saving a third of the logic by naming alone. The excitation table then reverses 6.1: for every (state, bit) pair of the coded table — 18 of them for the Gray cycle — it demands the inputs that force the required move. That is the map’s twin edge: the excitation table is the characteristic table read backwards, analysis’s twin, and the JK law pays one X per bit — which is why the maps that follow come out cheap. The maps spend the don’t-cares (chapter 3’s craft, arriving below), and the logic diagram is gates and wires. One more arrow completes the pipeline as a loop: after the drawing, audit the unused states — the step that redeemed $010 \\to 001$ and $101 \\to 111$, and the step whose absence is how counters pass every bench test yet still lock up on the bench’s bad days." },
  { kind: 'para', text: "Follow the dashed violet thread: the XOR bloodline. It enters the unit from lesson 4.5, where chapter 4’s XOR census first counted the exclusive-OR among the primitives and catalogued what it is — the difference detector, 1 exactly when its inputs differ. In 6.2 the bloodline surfaces as the checkerboard machine: wire $J_A = K_A = x$ and the state equation becomes $A(t+1) = x \\oplus A$, whose map is the checkerboard $\\Sigma m(1,3,4,6)$ — every other cell — and whose $x = 1$ behaviour is the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order. In 6.4 the same gate builds the flagship: a reflected-Gray counter flips exactly one bit per step, and one-bit-flipping is precisely what $\\oplus$ does. Three appearances across two chapters, one citizen — when chapter 7 hands it more work, you will already know its manners." },
  { kind: 'para', text: "The dashed blue thread is older: it enters from 3.4, where the map method taught that an X in a cell is a freedom, not an unknown — spend it where the groupings like. The unit gave that X three jobs. Job one, in 6.3’s assignment step: when $S$ states ride $2^m$ codes, the leftover codes are unconstrained — unused codes, free to whatever the synthesis finds cheap. Job two, in 6.4’s counter: the two states the Gray cycle never visits entered the excitation table as pure X rows and were spent on the maps — $K_1$ and $J_0$ took 010’s cells, $J_1$ took 101’s — and the audit then revealed what the spending had silently chosen: both strays re-enter the cycle in one pulse. Job three, from analysis: 6.2’s unreachable state 10 is a synthesis don’t-care, dead weight the design may spend however it likes. The cautionary twin of the craft is the engine’s lockout witness — a cover that resolves the two strays into each other, $010 \\to 101 \\to 010$, traps the machine in a closed invalid cycle forever. The same X, three jobs, one rule: every spending is a promise, and the audit is where you redeem it." },
  { kind: 'para', text: "And the exit edge: the doorstep. Everything this unit built is one clocked flip-flop, or a bank of them sharing an update rule — and that sentence is chapter 7’s opening line. The register is a bank of flip-flops (1.6’s storage-register idea, now with teeth): load it, shift it, count it. The counter you designed in 6.4 is the register family’s firstborn — the 16/16 T law is a program counter waiting to be widened, and Computer Organization and Architecture will fetch every instruction with one. Chapter 7 assembles the whole family — shift registers, ripple against synchronous counters, the memory unit — and hands the finished machine upward to register-transfer level. What no such machine can do, at any width, is a question Theory of Computation will ask later; for now, the doorstep is far enough." },
  { kind: 'callout', tone: 'exam', title: 'What the GATE exam reuses from this unit', text: "Flip-flop conversions (the 8-route census — expect to convert a D circuit to JK or an SR to T), state reduction and assignment (the equivalence partition and the orbit count), and counter design with the self-correction audit (design a mod-$N$ counter, then check the unused states) are repeat marks in the examination’s Digital Logic section. The census above is the arsenal: every equation, count and witness in it is engine-verified, so reciting it is revision with receipts." },
  { kind: 'terms', items: [
    { term: 'Characteristic equation', def: "the one-line algebra of a flip-flop element: $Q(t+1)$ as a function of its inputs and the present state — RS $S + R'Q$ with $SR = 0$, JK $JQ' + K'Q$, D $D$, T $T \\oplus Q$." },
    { term: 'State equation', def: 'the machine-level next-state algebra, obtained by substituting each wiring function into its flip-flop’s characteristic equation — $A(t+1) = D_A = xB$ in the detector.' },
    { term: 'Excitation table', def: 'the characteristic table read right-to-left: for each present-state-to-next-state move, the inputs that force it. The JK law leaves one input free on every row — one X per bit.' },
    { term: 'Equivalence (reduction)', def: 'two states that no input sequence can tell apart; merging them shrinks the machine. The unit’s specimen stabilized at 4 classes and saved a flip-flop outright.' },
    { term: 'Assignment orbit', def: 'a class of codings equivalent under complementing and permuting flip-flops, counted by $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ — 3 orbits for four states on two flip-flops, 140 for five on three.' },
    { term: 'Lockout', def: 'the failure where a cover of the unused states closes an invalid cycle among them — the engine witness $010 \\to 101 \\to 010$ — so the machine never returns to its count. The audit step exists to prevent it.' },
    { term: 'Mod-N counter', def: 'a counter walking $N$ distinct states; it needs $m = \\lceil \\log_2 N \\rceil$ flip-flops and, when $N$ is not a power of two, leaves unused states for the audit.' },
  ] },
]
