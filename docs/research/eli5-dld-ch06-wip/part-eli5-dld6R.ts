
// ==================== seat 6R — part-dld6R-a.ts ====================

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
  { kind: 'para', text: 'Chapter 6 promised the combinational machines of chapters 1 through 5 a past — and it kept the promise in four seated movements plus this one. Seat 6.1 built the atom of memory: the cross-coupled **latch** (two gates holding one bit by arguing), its clock discipline, the four **flip-flop** elements (a flip-flop is a latch that answers only on the clock’s pulse — you will meet that law properly in a moment), and the conversions that turn any one of them into any other. Seat 6.2 ran analysis forwards. Hand it a logic diagram, and it returns the behaviour as a state table, a state diagram and state equations. Three costumes, one machine. Seat 6.3 made the machine economical. It collapsed redundant states by equivalence, then priced the codings. Seat 6.4 closed the craft by running 6.2 backwards: from a word specification all the way to a wired, audited counter. This completion review counts the unit’s holdings and connects them into a single map. Then, in the sections that follow, it hands you a self-test ladder, a spaced-repetition schedule, and the doorstep to chapter 7.' },
  { kind: 'para', text: 'One honesty rule carried the whole unit, and it deserves a paragraph of its own before any recitation. Nothing in this chapter is a claim — every number is a receipt. Each flagship was pushed through a verification engine, transition by transition, before it was allowed onto the page. Think of the engine as the referee of the whole unit. It checked every row before the words were typeset. The latch rows. The detector traces. The equivalence partitions. The counter walks. The literal bills. All of them. The engine’s final line reads ALL GREEN. The census below recites exactly what was checked, seat by seat. Your revision stands on audited ground, not on an author’s assurance. And you can re-derive any line of it yourself.' },
  { kind: 'heading', text: 'The unit census — five flagships, five verdicts' },
  { kind: 'para', text: 'A census is stricter than a summary. It counts. It names. It delivers verdicts. The strip below lays the unit’s five engine-verified flagships in one row: the latch laws of 6.1, the double-1 detector of 6.2, the 6 → 4 reduction of 6.3, the reflected-Gray counter of 6.4, and the 15/10/13 pricing table — seat 6.3’s second flagship. Each flagship carries its verdict in the green chip beneath. Read the strip once, left to right. Take it slowly — every green chip is a promise the engine kept. The paragraphs then walk the seats in order, and the table at the end recites the whole census in one breath.' },
  { kind: 'figure', caption: 'The census strip: five flagship panels in one row. The 6.1 latch laws. The 6.2 double-1 detector (its three reachable states; state 10 is unreachable and spent as a don’t-care). The 6.3 6 → 4 reduction. The 6.4 Gray-code cycle. The 6.3 pricing table. Each panel carries its engine verdict in the green chip. Two of the five flagships belong to seat 6.3: reduction and pricing are one seat’s two hands.', svg: dld6RCensusStripSvg() },
  { kind: 'para', text: 'Seat 6.1 — Flip-Flops and Their Triggering — holds the atom, and its census line starts with the raw latch. The NOR $SR$ pair obeys a four-row law exactly. Inputs $(1,0)$ set $Q$ to 1. Inputs $(0,1)$ clear it to 0. Inputs $(0,0)$ hold the bit from either start. And $(1,1)$ are the invalid pair that drives both outputs to 0. The NAND mirror runs active-low: $(0,1)$ sets, $(1,0)$ clears, $(1,1)$ holds, and the forbidden $(0,0)$ drives both outputs to 1. Underneath both sits the memory law that justifies the whole chapter. Set with $S = 1$, return $S$ to 0, and the bit stays put. It is held by pure feedback: two gates arguing their way into a stable stalemate, no clock required.' },
  { kind: 'para', text: "Discipline the latch with a clock and tabulate, and the four elements yield the four **characteristic equations** — the unit’s first formula card, and the one to recite cold. The RS law $Q(t+1) = S + R'Q$ holds on all 6/6 legal rows, under the constraint $SR = 0$. Exactly 2 of the 8 input rows are the indeterminate pair — that is why RS is taught first and trusted least. The JK law $Q(t+1) = JQ' + K'Q$ holds on 8/8 rows. Its refinement $S = JQ'$, $R = KQ$ is wired inside the SR skeleton, and it removes the illegal pair outright. That refinement is itself engine-verified. The D law $Q(t+1) = D$ holds on 4/4 rows and ignores the present state entirely. The T law $Q(t+1) = T \\oplus Q$ holds on 4/4 and knows nothing but the toggle." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\ Q(t+1) = S + R'Q \\ (SR = 0) \\qquad JK:\\ Q(t+1) = JQ' + K'Q \\qquad D:\\ Q(t+1) = D \\qquad T:\\ Q(t+1) = T \\oplus Q", note: 'Engine verdicts: RS 6/6 legal rows (the pair $S = R = 1$ is the indeterminate one — exactly 2 rows), JK 8/8, D 4/4, T 4/4.' },
  { kind: 'para', text: "The seat’s second act wired every element to every other and counted the routes: eight. SR to D by $S = D$, $R = D'$. SR to T by $S = TQ'$, $R = TQ$. SR to JK by $S = JQ'$, $R = KQ$. JK to D by $J = D$, $K = D'$. JK to T by $J = K = T$. D to T by $D = T \\oplus Q$. D back to JK by $D = JQ' + K'Q$. And T back to JK by $T = JQ' + KQ$. The engine verified all 8 of 8. The census reads as one idea: gate the inputs by $Q$, or feed the XOR, and any element impersonates any other. These conversions are the GATE examination’s most reliable sequential-logic ask — and the census above is the complete answer key." },
  { kind: 'para', text: "Then the seat’s cautionary tale, and its two cures. A level-triggered JK held at $J = K = 1$ while the clock stays high races around: $Q$ ripples $1,0,1,0,1$ across the first five propagation deltas. The final value is hostage to how long the clock was held — a machine answering a question nobody asked. Cure one, the master–slave pair: the master samples at the positive edge, and the slave copies at the negative edge. The pinned timeline for clock, master and slave reads $000 \\to 110 \\to 110 \\to 011 \\to 011$ — one clean output transition per pulse. Cure two, edge triggering itself: listen only at the edge, never for an interval. The asynchronous inputs complete the census. A direct clear held at 0 forces $Q = 0$ on all 8 combinations of $J$, $K$ and clock. A direct preset at 0 forces $Q = 1$ on the same 8. Initialization outranks the clock entirely." },
  { kind: 'para', text: "Seat 6.2 — Analysis of Clocked Sequential Circuits — ran the arrow forwards and left two machines on the bench. The flagship is the double-1 detector, wired with D flip-flops as $D_A = xB$, $D_B = x$, output $y = xB$. Its state table holds on 8/8 rows. $x = 0$ returns every state to 00 with $y = 0$. With $x = 1$, the machine walks $00 \\to 01$ with $y = 0$, $01 \\to 11$ with $y = 1$, $10 \\to 01$ with $y = 0$, and $11 \\to 11$ with $y = 1$. State 10 is unreachable from reset — dead weight, the engine confirmed, and a synthesis don’t-care whenever reset is guaranteed. Now the trace witness: input $0,1,1,0,1,1,1$ from 00 visits $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$. So $y$ fires exactly on the second and later pulses of every run of 1s — a law the engine confirmed on all 16 length-4 inputs. Clever wiring, honestly counted. The algebra is compact: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A,B,x)$, and $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function. And $y = xB = \\Sigma m(3,7)$: the very same function feeds $D_A$ and the output. One gate doing two jobs." },
  { kind: 'para', text: "The second machine is the XOR pair $J_A = K_A = x$, $J_B = K_B = A$. Its table gives $A(t+1) = x \\oplus A$ — the checkerboard pattern $\\Sigma m(1,3,4,6)$ — and $B(t+1) = A \\oplus B = \\Sigma m(2,3,4,5)$. Hold $x = 1$ and the machine walks the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order. Hold $x = 0$ and the graph splits: self-loops on 00 and 01, and the exchanging pair $10 \\leftrightarrow 11$. And here is the seat’s honesty lesson, the Mealy–Moore shift. The Mealy output $y = xB$ fires during the pulse — on the witness string it reads $0,0,1,0,0,1,1$. The honest Moore re-encoding — three states $S_0, S_1, S_2$ with $y = AB$ declared on $S_2$ — fires the same pattern exactly one clock later: $0,0,0,1,0,0,1$. Same detector semantics, one pulse of latency. That is the price of making the output a property of the state alone." },
  { kind: 'para', text: "Seat 6.3 — State Reduction and Assignment — bought economy, twice. First the reduction. In the six-state specimen, the rows for $p_1$ and $p_2$ are identical, so $p_2$ merges into $p_1$. The rows for $p_3$ and $p_4$ are identical, so $p_4$ merges into $p_3$. And the refinement rounds — grouping first by output signature, then by next-state classes — settle at $\\{p_0\\}\\ \\{p_1,p_2\\}\\ \\{p_3,p_4\\}\\ \\{p_5\\}$: stable at 4 classes. The reduced machine keeps $\\{p_0, p_1, p_3, p_5\\}$: six states down to four. And here is the census that matters. Six states need 3 flip-flops ($2^3 = 8$), but four need only 2 ($2^2 = 4$) — so this reduction removes a flip-flop outright. The behaviour is untouched. The witness input $0,1,0,0,1,1,0,1$ produces identical outputs $[0,0,0,1,0,0,0,0]$ from the original and the reduced machine. And the engine brute-forced all 256 length-8 input sequences with the same verdict — equivalence, not approximation. Same behaviour, smaller machine: that is the whole trade." },
  { kind: 'derivation', title: 'Counting the orbits', statement: 'How many essentially different codings can $S$ states wear on $m$ flip-flops? Two codings drive the same machine if they differ only by complementing flip-flop outputs, or by permuting the flip-flops. Each such equivalence class of codings is an **orbit**.', steps: [
    { label: 'Count ordered codings', formula: '\\frac{N!}{(N-S)!}', explanation: 'Say $N = 2^m$ codes are available. An assignment is an ordered choice of $S$ distinct codes: $N$ options for the first state, $N-1$ for the next, and so on down the line.' },
    { label: 'Divide out the symmetries', formula: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', explanation: 'Each orbit contains $2^m$ complement patterns and $m!$ flip-flop permutations of one coding. So the count of distinct assignments is the ordered count divided by $2^m m!$.' },
    { label: 'Check against the brute force', formula: '\\frac{4!}{0! \\cdot 4 \\cdot 2} = 3, \\qquad \\frac{8!}{3! \\cdot 8 \\cdot 6} = 140', explanation: 'Four states on two flip-flops give exactly 3 orbits. Five states on three give the classic 140. Both match the engine’s brute-force counts. Six states give 420, and seven give 840.' },
  ], result: 'The orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$, with $N = 2^m$ codes and $S$ states: 3, 140, 420, 840 across the census.' },
  { kind: 'formula', name: 'The assignment-orbit count', latex: '\\frac{N!}{(N-S)!\\; 2^m\\; m!}', note: 'With $N = 2^m$ codes and $S$ states: four states on two flip-flops own 3 distinct assignments. Five on three own 140. Six own 420. Seven own 840.' },
  { kind: 'para', text: "Then the second purchase: the pricing table — the seat’s second flagship and the unit’s sharpest lesson. The reduced machine admits exactly 3 orbits, so price all three. Coding $p_0, p_1, p_3, p_5$ as $00, 01, 10, 11$ costs 15 literals ($D_A$ at 6, $D_B$ at 3, $z$ at 6). The swap $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and $D_A$ to $B + Ax$: a bill of 10. A third coding costs 13. Same machine, same behaviour on every one of the 256 input runs. Three prices: 15, 10, 13. The verdict: the coding is the logic. A third of the gates in the first design existed only because of the names the states were given." },
  { kind: 'table', caption: 'The pricing table: one reduced machine, three codings — the three orbits — with literal bills 15, 10 and 13. Assignment 2 wins outright.', head: ['Assignment', 'Codes', '$D_A$', '$D_B$', '$z$', 'Total'], rows: [
    ['1', '$p_0{=}00,\\ p_1{=}01,\\ p_3{=}10,\\ p_5{=}11$', '6', '3', '6', '15'],
    ['2 — wins', 'the swap $p_3{=}11,\\ p_5{=}10$', '3 — $B + Ax$', "$1$ — $A'$", '6', '10'],
    ['3', 'the swap $p_1{=}11,\\ p_3{=}01$', '3', '4', '6', '13'],
  ] },
  { kind: 'para', text: "Seat 6.4 — The Counter Design Procedure — closed the craft by running 6.2 backwards, and it did so on two machines. The canon first. The 4-bit binary counter obeys the T law $T_{A_k} = A_{k-1}A_{k-2} \\cdots A_0$: bit $k$ toggles exactly when every lower bit is 1 — which is what a carry is. It is engine-verified on 16/16 transitions, with the canonical set $T_{A_0} = 1$, $T_{A_1} = A_0$, $T_{A_2} = A_1A_0$, $T_{A_3} = A_2A_1A_0$. The mod-$N$ census rides along: $m = \\lceil \\log_2 N \\rceil$ flip-flops. So 5 states need 3, 6 need 3, 9 need 4, and 16 need 4. And a six-state counter in three flip-flops leaves exactly 2 unused codes for the audit to mind." },
  { kind: 'para', text: "The flagship is the reflected-Gray counter: walk $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100$ and home, one bit flipping per step. Synthesized in JK flip-flops it costs six input functions — $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — and the engine’s verdict is a full audit. The walk covers 6/6 transitions. The literal bill is 10 ($2+2+1+2+1+2$), with every input a raw flip-flop output or its complement — hence zero external inverters. The excitation census was derived row by row for all 18 (state, bit) pairs of the cycle. And both unused codes re-enter the cycle in one pulse: $010 \\to 001$ and $101 \\to 111$. The lockout census confirms all 8 codes step into the cycle within one pulse — no closed invalid loop exists. The honest comparison: the same cycle in D flip-flops — $D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$ — walks identically and self-corrects identically, but costs 13 literals ($6+1+6$). The JK’s don’t-cares are worth exactly three literals. And now you can price them. Price, then choose — that is design." },
  { kind: 'table', caption: 'The unit census, recited: each seat’s flagship beside its engine verdict.', head: ['Seat', 'Flagship', 'Engine verdict'], rows: [
    ['6.1', 'the latch laws; the four characteristic tables; the 8-route conversion census; the race-around', 'latch 4/4 · RS 6/6 · JK 8/8 · D 4/4 · T 4/4 · conversions 8/8'],
    ['6.2', 'the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$; the XOR machine $A(t+1) = x \\oplus A$', 'state table 8/8 · run law on 16/16 inputs · checkerboard 8/8'],
    ['6.3', 'the 6 → 4 reduction; the orbit census 3, 140, 420, 840; the 15/10/13 pricing', '4 stable classes · 256/256 identical · assignment 2 wins at 10'],
    ['6.4', 'the 16/16 T law; the reflected-Gray counter with one-pulse self-correction', '6/6 walk · 10 literals · zero inverters · $010 \\to 001$, $101 \\to 111$'],
    ['6.R', 'this census and the map that follows', 'every ch.6 pin engine-verified — ALL GREEN'],
  ] },
  { kind: 'example', title: 'Illustration 1. The census walkthrough — each flagship to its verdict', steps: [
    'Take the first panel, the latch. The engine pressed all four input pairs through the NOR pair: $(1,0)$ sets to 1, $(0,1)$ clears to 0, $(0,0)$ holds from both starts, $(1,1)$ is invalid with both outputs 0. The four characteristic equations held on 6/6, 8/8, 4/4 and 4/4 rows respectively, and the 8 conversion routes verified route by route.',
    'So, the verdict chip reads: latch 4/4, conversions 8/8. And the memory law underneath — set, release, and the bit stays — is the receipt for the entire chapter.',
    'Now, the detector: all 8 state-table rows reproduce $D_A = xB$, $D_B = x$, $y = xB$. The trace input $0,1,1,0,1,1,1$ walks $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$. And the run-of-1s law is confirmed on all 16 length-4 inputs.',
    'Check the middle panels. The equivalence partition stabilizes at 4 classes. The reduced machine matches the original on 256 of 256 length-8 input sequences. And the pricing table’s winner costs 10 literals against 15 and 13 — the coding is the logic.',
    'Hence the last panel. The Gray cycle walks 6 of 6 transitions on 10 literals with zero inverters. And both stray codes re-enter the cycle in one pulse: $010 \\to 001$ and $101 \\to 111$.',
  ], answer: 'Five flagships, five green verdicts: the census is complete, and every number in the unit stands on an engine check.' },
  { kind: 'heading', text: 'The concept map — every edge walked' },
  { kind: 'para', text: 'A list of five seats is a table of contents. A concept map is a machine. Redraw the unit with the seats as nodes and the pedagogical debts as directed edges, and the structure shows through. Memory flows left to right along the top. The design pipeline descends the middle. Two heritage edges reach in from chapters 3 and 4. One bloodline and one craft thread cross the whole map. And a single doorstep edge carries everything out to chapter 7. The figure below is that map; the paragraphs that follow walk every edge in turn. Can you already say two or three of the edges from memory? Try it now — the paragraphs will fill in the rest. Each edge is a sentence you should eventually be able to say aloud without the book. That is what it means to own a unit.' },
  { kind: 'figure', caption: 'The unit concept map: seats 6.1 through 6.4 along the flow, the review 6.R below, and chapter 7 at the door. Labelled edges: the characteristic-to-state-equation substitution (6.1 → 6.2); the three costumes of one machine (the loop on 6.2); the design pipeline, state table → reduction → assignment (6.2 → 6.3) then codes → excitation → maps → diagram (6.3 → 6.4); the XOR bloodline (dashed violet, 4.5 → 6.2 → 6.4); the don’t-care craft (dashed blue, 3.4 → 6.3 → 6.4); and the doorstep into chapter 7.', svg: dld6RConceptMapSvg() },
  { kind: 'para', text: "Begin at the left edge, where the map leaves 6.1: the latch becomes a characteristic table the moment a clock disciplines it. A raw latch answers its inputs whenever they wiggle. Gate those inputs with a clock, and the same cross-coupled pair answers only on the pulse. That is a flip-flop, and its four-row law compresses to one line of algebra per element — the characteristic equation. Then follow the first labelled edge into 6.2. It is the unit’s cheapest and most-used trick: substitution. The detector wires $D_A = xB$, so its state equation is $A(t+1) = D_A = xB = \\Sigma m(3,7)$. The wiring $D_B = x$ gives $B(t+1) = x$, a one-literal next-state function. Analysis is exactly this move: write each element’s characteristic equation, replace every input by its wiring function, and read off the state equations. Design runs the same edge in reverse — the state equation you demand becomes the input functions you must wire. Same edge, two directions: that is why the map draws it once." },
  { kind: 'callout', tone: 'insight', title: 'Three costumes, one machine', text: "The state table, the state diagram and the state equations are three costumes for one machine. The detector’s table lists 8 rows. Its diagram draws three reachable circles with $x/y$ edges. Its equations compress to $\\Sigma m(3,7)$ and $\\Sigma m(1,3,5,7)$. Analysis produces whichever costume the question wants, and design consumes whichever it is given. Convert fluently in both directions: the table is the source of truth, the diagram is for the eye, the equations are for the algebra. In five-year-old words: it is one toy, shown three ways — a list of what it does, a picture of where it goes, and a rule for how it moves." },
  { kind: 'para', text: "Now the spine: the design pipeline — state table → reduction → assignment → excitation table → maps → logic diagram. Walk it on our own machines. Can you say each station’s job in one breath? By the end of the map walk, you will. The pipeline’s raw material is the state table — the detector’s 8 rows, for instance. Reduction asks which states no input sequence can tell apart: 6.3’s partition stabilized at 4 classes and removed a flip-flop outright. Assignment asks which codes the survivors should wear: 3 orbits for the reduced machine, priced 15/10/13 — the winner saving a third of the logic by naming alone. The excitation table then reverses 6.1. For every (state, bit) pair of the coded table — 18 of them for the Gray cycle — it demands the inputs that force the required move. That is the map’s twin edge: the excitation table is the characteristic table read backwards, analysis’s twin. The JK law pays one X per bit, which is why the maps that follow come out cheap. The maps spend the don’t-cares (chapter 3’s craft, arriving below), and the logic diagram is gates and wires. One more arrow completes the pipeline as a loop: after the drawing, audit the unused states. That is the step that redeemed $010 \\to 001$ and $101 \\to 111$. And it is the step whose absence lets counters pass every bench test yet still lock up on the bench’s bad days." },
  { kind: 'para', text: "Follow the dashed violet thread: the **XOR bloodline**. It enters the unit from lesson 4.5, where chapter 4’s XOR census first counted the exclusive-OR among the primitives and catalogued what it is — the difference detector, 1 exactly when its inputs differ. In 6.2 the bloodline surfaces as the checkerboard machine. Wire $J_A = K_A = x$ and the state equation becomes $A(t+1) = x \\oplus A$, whose map is the checkerboard $\\Sigma m(1,3,4,6)$ — every other cell. Its $x = 1$ behaviour is the closed 4-cycle $00 \\to 10 \\to 01 \\to 11 \\to 00$, itself a reflected order. In 6.4 the same gate builds the flagship: a reflected-Gray counter flips exactly one bit per step, and one-bit-flipping is precisely what $\\oplus$ does. Three appearances across two chapters, one citizen. When chapter 7 hands it more work, you will already know its manners." },
  { kind: 'para', text: "The dashed blue thread is older: it enters from 3.4, where the map method taught that an **X** in a cell is a freedom, not an unknown — spend it where the groupings like. The unit gave that X three jobs. Job one, in 6.3’s assignment step: when $S$ states ride $2^m$ codes, the leftover codes are unconstrained — unused codes, free to whatever the synthesis finds cheap. Job two, in 6.4’s counter: the two states the Gray cycle never visits entered the excitation table as pure X rows and were spent on the maps. $K_1$ and $J_0$ took 010’s cells, and $J_1$ took 101’s. The audit then revealed what the spending had silently chosen: both strays re-enter the cycle in one pulse. Job three, from analysis: 6.2’s unreachable state 10 is a synthesis don’t-care — dead weight the design may spend however it likes. The cautionary twin of the craft is the engine’s **lockout** witness: a cover that resolves the two strays into each other, $010 \\to 101 \\to 010$, traps the machine in a closed invalid cycle forever. The same X, three jobs, one rule. Every spending is a promise, and the audit is where you redeem it." },
  { kind: 'para', text: "And the exit edge: the doorstep. Everything this unit built is one clocked flip-flop, or a bank of them sharing an update rule — and that sentence is chapter 7’s opening line. The **register** is a bank of flip-flops (1.6’s storage-register idea, now with teeth): load it, shift it, count it. The counter you designed in 6.4 is the register family’s firstborn. The 16/16 T law is a program counter waiting to be widened, and Computer Organization and Architecture will fetch every instruction with one. Chapter 7 assembles the whole family — shift registers, ripple against synchronous counters, the memory unit — and hands the finished machine upward to register-transfer level. What no such machine can do, at any width, is a question Theory of Computation will ask later. For now, the doorstep is far enough." },
  { kind: 'callout', tone: 'exam', title: 'What the GATE exam reuses from this unit', text: "Flip-flop conversions (the 8-route census — expect to convert a D circuit to JK, or an SR to T), state reduction and assignment (the equivalence partition and the orbit count), and counter design with the self-correction audit (design a mod-$N$ counter, then check the unused states) are repeat marks in the examination’s Digital Logic section. The census above is the arsenal. Every equation, count and witness in it is engine-verified — so reciting it is revision with receipts." },
  { kind: 'terms', items: [
    { term: 'Characteristic equation', def: "the one-line algebra of one flip-flop element: $Q(t+1)$ written from its inputs and the present state — RS $S + R'Q$ with $SR = 0$, JK $JQ' + K'Q$, D $D$, T $T \\oplus Q$." },
    { term: 'State equation', def: 'the next-state algebra for the whole machine: substitute each wiring function into its flip-flop’s characteristic equation — $A(t+1) = D_A = xB$ in the detector.' },
    { term: 'Excitation table', def: 'the characteristic table read right-to-left. For each present-state-to-next-state move, it lists the inputs that force the move. The JK law leaves one input free on every row — one X per bit.' },
    { term: 'Equivalence (reduction)', def: 'two states that no input sequence can tell apart. Merge them, and the machine shrinks. The unit’s specimen stabilized at 4 classes and saved a flip-flop outright.' },
    { term: 'Assignment orbit', def: 'a family of codings that differ only by complementing or permuting flip-flops, counted by $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ — 3 orbits for four states on two flip-flops, 140 for five on three.' },
    { term: 'Lockout', def: 'the failure where a cover of the unused states closes an invalid cycle among them — the engine witness $010 \\to 101 \\to 010$ — so the machine never finds its way back to its count. The audit step exists to catch it.' },
    { term: 'Mod-N counter', def: 'a counter that walks $N$ distinct states. It needs $m = \\lceil \\log_2 N \\rceil$ flip-flops, and when $N$ is not a power of two it leaves unused states for the audit.' },
  ] },
]

// ==================== seat 6R — part-dld6R-b.ts ====================

// ---------------------------------------------------------------------------
// Seat 6.R — part B (sections 3-4): the self-test ladder; the spaced-repetition
// schedule. CS RUN 29 swarm.
// ---------------------------------------------------------------------------

// The conversion-census wheel: SR, D, JK and T as four nodes on a hub, the
// eight engine-verified conversion routes as directed edges — six rim arcs
// between neighbouring types and two crossed spokes for the long routes —
// every edge labelled with its wiring law.
export function dld6RConversionWheelSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const success = '#059669'
  const warn = '#d97706'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const cx = 340
  const cy = 310
  const f = (n: number) => (Math.round(n * 10) / 10).toString()
  const rad = (deg: number) => (deg * Math.PI) / 180
  const pt = (r: number, deg: number) => ({
    x: cx + r * Math.cos(rad(deg)),
    y: cy + r * Math.sin(rad(deg)),
  })

  // A directed arc of radius r centred on the hub, from screen angle a1 to a2
  // (0 = east, 90 = south). a2 > a1 travels clockwise (sweep 1). The
  // arrowhead sits at a2, pointing along the direction of travel.
  const arc = (r: number, a1: number, a2: number, color: string) => {
    const p1 = pt(r, a1)
    const p2 = pt(r, a2)
    const sweep = a2 > a1 ? 1 : 0
    const t =
      a2 > a1
        ? { x: -Math.sin(rad(a2)), y: Math.cos(rad(a2)) }
        : { x: Math.sin(rad(a2)), y: -Math.cos(rad(a2)) }
    const back = { x: p2.x - t.x * 8, y: p2.y - t.y * 8 }
    const n = { x: -t.y, y: t.x }
    return (
      `<path d="M ${f(p1.x)} ${f(p1.y)} A ${r} ${r} 0 0 ${sweep} ${f(p2.x)} ${f(p2.y)}" fill="none" stroke="${color}" stroke-width="1.6"></path>` +
      `<polygon points="${f(p2.x)},${f(p2.y)} ${f(back.x + n.x * 4)},${f(back.y + n.y * 4)} ${f(back.x - n.x * 4)},${f(back.y - n.y * 4)}" fill="${color}"></polygon>`
    )
  }

  // A straight directed spoke, arrowhead at the (x2, y2) end.
  const spoke = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const dx = x2 - x1
    const dy = y2 - y1
    const len = Math.hypot(dx, dy)
    const u = { x: dx / len, y: dy / len }
    const back = { x: x2 - u.x * 9, y: y2 - u.y * 9 }
    const n = { x: -u.y, y: u.x }
    return (
      `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(back.x)}" y2="${f(back.y)}" stroke="${color}" stroke-width="1.6"></line>` +
      `<polygon points="${f(x2)},${f(y2)} ${f(back.x + n.x * 4.5)},${f(back.y + n.y * 4.5)} ${f(back.x - n.x * 4.5)},${f(back.y - n.y * 4.5)}" fill="${color}"></polygon>`
    )
  }

  // A two-line route label: route name above, wiring law below. Each label
  // sits near the arrowhead end of its own edge.
  const route = (x: number, y: number, name: string, law: string, anchor: string, nameColor: string) =>
    `<text x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" ${font} font-size="12.5" font-weight="600" fill="${nameColor}" ${halo}>${name}</text>` +
    `<text x="${f(x)}" y="${f(y + 16)}" text-anchor="${anchor}" ${font} font-size="12" fill="${ink}" ${halo}>${law}</text>`

  let s = ''
  s += `<svg viewBox="0 0 680 552" role="img" aria-label="The conversion-census wheel: the flip-flop types SR, D, JK and T as four nodes, with the eight engine-verified conversion routes as directed edges, each labelled with its wiring law">`
  s += `<text x="340" y="30" text-anchor="middle" ${font} font-size="13" font-weight="700" fill="${ink}" ${halo}>The conversion-census wheel — four types, eight engine-verified routes</text>`

  // six rim arcs: conversions between neighbouring types (accent)
  s += arc(150, -72, -18, accent) // SR -> D, arrow at the D end
  s += arc(150, -108, -162, accent) // SR -> T, arrow at the T end
  s += arc(140, 15, 75, accent) // D -> JK, inner arc, arrow at the JK end
  s += arc(165, 75, 15, accent) // JK -> D, outer arc, arrow at the D end
  s += arc(140, 105, 165, accent) // JK -> T, inner arc, arrow at the T end
  s += arc(165, 165, 105, accent) // T -> JK, outer arc, arrow at the JK end

  // the two crossed spokes: the long routes (accent2)
  s += spoke(340, 192, 340, 426, accent2) // SR -> JK
  s += spoke(458, 310, 224, 310, accent2) // D -> T

  // the four type nodes
  const nodes = [
    { x: 340, y: 160, label: 'SR', tone: accent },
    { x: 490, y: 310, label: 'D', tone: success },
    { x: 340, y: 460, label: 'JK', tone: accent2 },
    { x: 190, y: 310, label: 'T', tone: warn },
  ]
  for (const nd of nodes) {
    s += `<circle cx="${nd.x}" cy="${nd.y}" r="26" fill="${nd.tone}" fill-opacity="0.12" stroke="${nd.tone}" stroke-width="2"></circle>`
    s += `<text x="${nd.x}" y="${nd.y + 5}" text-anchor="middle" ${font} font-size="14" font-weight="600" fill="${ink}" ${halo}>${nd.label}</text>`
  }

  // rim labels — each beside the arrowhead end of its arc
  s += route(514, 198, 'SR → D', 'S = D, R = D′', 'middle', accent)
  s += route(166, 198, 'SR → T', 'S = TQ′, R = TQ', 'middle', accent)
  s += route(540, 414, 'JK → D', 'J = D, K = D′', 'middle', accent)
  s += route(440, 496, 'D → JK', 'D = JQ′ + K′Q', 'middle', accent)
  s += route(148, 414, 'JK → T', 'J = K = T', 'middle', accent)
  s += route(240, 496, 'T → JK', 'T = JQ′ + KQ', 'middle', accent)
  // spoke labels — beside the hub, clear of both spoke lines
  s += route(350, 280, 'SR → JK', 'S = JQ′, R = KQ', 'start', accent2)
  s += route(328, 330, 'D → T', 'D = T ⊕ Q', 'end', accent2)

  s += `<text x="340" y="538" text-anchor="middle" ${font} font-size="11" fill="${muted}" ${halo}>every edge label: route name above, wiring law below · the two spokes are the long routes</text>`
  s += `</svg>`
  return s
}

export const blocks6Rb: Block[] = [
  { kind: 'heading', text: 'The self-test ladder' },
  { kind: 'para', text: "A review can go two ways. It can be a slideshow of what you have already read — pleasant, passive, and gone by Friday. Or it can be a paper you sit, honestly, under the conditions where knowledge has to perform. This lesson chooses the second way. The census and the concept map above told you what the unit contains. The ladder below tests what you can do with it. Close the rest of the chapter. Take a blank sheet. Climb one rung at a time. The rungs are levels of ownership: **recall** (can you reproduce the unit’s fixed points from memory?), **combine** (can you weld two of them into one working move?), and **synthesize** (can you take a sentence of plain English all the way to a logic diagram?). The ladder is deliberately steep in that order. Each rung assumes everything below it, and adds one degree of freedom." },
  { kind: 'para', text: "The ten questions below are pinned across the three rungs — four at recall, four at combine, two at synthesize. Every number in every marking scheme is one the engine behind this chapter verified before a word of this book was typeset. They are our own exam-style items, composed for this review and labelled with the rung each serves. None is a lifted past-paper question. Work each one in writing, not in your head. Paper does not flatter you; that is exactly why it helps. The paper’s purpose is to find the exact rung where your grip fails — and an answer rehearsed mentally hides that rung from you. Grade yourself with the schemes printed in full beneath each question. An answer that is “almost right” is a rung missed. A missed rung is a lesson to reopen — 6.1 for equations and conversions, 6.2 for the detector, 6.3 for reduction and pricing, 6.4 for the counter pipeline — not a paragraph to memorise here." },
  { kind: 'callout', tone: 'exam', title: 'How to sit this paper honestly', text: "Closed book. Written answers. About sixty minutes for all ten. That is how the real bench will treat you — so practice it kindly. The GATE examination’s Digital Logic section returns to flip-flop conversions, state reduction and counter design as repeat marks — rungs L1 and L2 are exactly that market, and rung L3 is the one the project bench and the design laboratory ask. Record three scores: recall (Q1–Q4), combine (Q5–Q8), synthesize (Q9–Q10). The lowest of the three names the lesson to reopen. And section 4 below turns your misses into next week’s drill schedule." },
  { kind: 'table', caption: 'The ten questions at a glance — the paper, before the marking schemes', head: ['No.', 'Rung', 'The task, in one line'], rows: [
    ['Q1', 'L1 · recall', 'Write the four characteristic equations, each with its engine verdict in rows.'],
    ['Q2', 'L1 · recall', 'Derive the excitation rows for the four transitions of one flip-flop.'],
    ['Q3', 'L1 · recall', 'State the assignment-census formula and evaluate it for 4, 5, 6 and 7 states.'],
    ['Q4', 'L1 · recall', 'Write the four T inputs of a 4-bit binary up-counter and the general law.'],
    ['Q5', 'L2 · combine', 'Derive the SR → JK and JK → D routes — the gate-by-Q family.'],
    ['Q6', 'L2 · combine', 'Derive the D → T and T → JK routes — the feed-the-XOR family.'],
    ['Q7', 'L2 · combine', 'Explain the 15/10/13 pricing verdict and the lesson it teaches.'],
    ['Q8', 'L2 · combine', 'Rebuild the double-1 detector: full table, unreachable state, run law.'],
    ['Q9', 'L3 · synthesize', 'Word specification to logic diagram: the run-of-1s detector, end to end.'],
    ['Q10', 'L3 · synthesize', 'Word specification to logic diagram: the reflected-Gray counter, end to end.'],
  ] },
  { kind: 'para', text: "**Rung L1 — recall.** Recall is the floor: the unit’s fixed points, reproducible cold. The four characteristic equations. The excitation rows read backwards from them. The assignment-census formula. The binary counter’s T law. These are the multiplication tables of chapter 6, and every rung above leans on all of them. You learned each one once; recall just keeps it warm. Recall items are also the fairest examination currency. That is why each marking scheme below restates the row count the engine verified: that count is the difference between a law you own and a formula you half-remember. Here is the card to reproduce. Q1 checks that you can." },
  { kind: 'formula', name: 'The four characteristic equations', latex: "RS:\\; S + R'Q \\;\\;(SR = 0) \\qquad JK:\\; JQ' + K'Q \\qquad D:\\; D \\qquad T:\\; T \\oplus Q", note: "Engine verdicts, row by row: the RS law holds on all 6/6 legal rows (the pair $SR = 11$ is the indeterminate one), the JK law on all 8/8 rows, the D and T laws on 4/4 rows each." },
  { kind: 'example', title: "Self-test Q1 (L1 · recall). From memory: the four characteristic equations, the constraint on the RS pair, and what becomes of that constraint in the JK refinement.", steps: [
    "Take the skeleton first. The SR pair obeys $Q(t+1) = S + R'Q$, and the law holds on all 6/6 legal rows. Legal because exactly 2 of the 8 input combinations carry $S = R = 1$ — the indeterminate pair the equation does not describe.",
    "So, state the refinement: gate the skeleton by the present state. Wire $S = JQ'$ and $R = KQ$. Now $S = R = 1$ would need $Q$ and $Q'$ high at once — impossible. The illegal pair is structurally removed, all 8/8 rows become legal, and the law reads $Q(t+1) = JQ' + K'Q$.",
    "Now the two clean bodies. The D flip-flop is the pure delay $Q(t+1) = D$, verified on 4/4 $(Q, D)$ rows and independent of the present state. The T flip-flop is the pure toggle $Q(t+1) = T \\oplus Q$, also on 4/4 rows.",
    "Check the family resemblance. The T law is the JK law with $J = K = T$ folded into a single XOR. The D law is the JK law with $J = D$, $K = D'$ — the conversions of rung L2, glimpsed early as a bloodline.",
    "Hence the family tree in one breath: SR the skeleton, JK the skeleton refined, D the delay, T the toggle. Four laws, one bloodline, each one engine-checked row by row.",
  ], answer: "$Q(t+1) = S + R'Q$ with $SR = 0$ (6/6 legal rows), $Q(t+1) = JQ' + K'Q$ (8/8 rows), $Q(t+1) = D$ (4/4 rows), $Q(t+1) = T \\oplus Q$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q2 (L1 · recall). For each transition of one flip-flop — $0 \\to 0$, $0 \\to 1$, $1 \\to 0$, $1 \\to 1$ — write the inputs each type demands, and say where the X’s come from.", steps: [
    "Take the flip up, $0 \\to 1$. The SR pair must set: $S = 1$, $R = 0$. The JK pair sets with a free clear: $J = 1$, $K = X$. The D input must carry the whole answer: $D = 1$. And the T input must toggle: $T = 1$.",
    "So, the flip down, $1 \\to 0$: $S = 0$, $R = 1$; $J = X$, $K = 1$; $D = 0$; and again $T = 1$. The toggle demand is the same whether the bit rises or falls.",
    "Now the holds: $0 \\to 0$ gives $S = 0$, $R = X$, $J = 0$, $K = X$, $D = 0$, $T = 0$. And $1 \\to 1$ gives $S = X$, $R = 0$, $J = X$, $K = 0$, $D = 1$, $T = 0$.",
    "Check the pattern in the X’s. Each X sits exactly where the input could not change the outcome — a hold never listens to the input that would drive it the other way. That is why a JK excitation row always carries one forced input and one X. The engine confirmed that census over all 18 (state, bit) pairs of the Gray counter.",
    "Hence the excitation card is the characteristic table read backwards — the twin that analysis and design share. It is the fuel for every map in the design pipeline.",
  ], answer: "The full card is tabulated just below: four transitions, one column pair per type, X exactly where the input is free." },
  { kind: 'table', caption: 'The excitation card — what each flip-flop type demands to force each transition (the characteristic tables read backwards)', head: ['Transition $Q \\to Q(t+1)$', '$S$ $R$', '$J$ $K$', '$D$', '$T$'], rows: [
    ['$0 \\to 0$', '0 X', '0 X', '0', '0'],
    ['$0 \\to 1$', '1 0', '1 X', '1', '1'],
    ['$1 \\to 0$', '0 1', 'X 1', '0', '1'],
    ['$1 \\to 1$', 'X 0', 'X 0', '1', '0'],
  ] },
  { kind: 'example', title: "Self-test Q3 (L1 · recall). State the assignment-census formula, evaluate it for 4 states in 2 flip-flops, 5 states in 3, 6 in 3 and 7 in 3, and name the two symmetries the formula divides out.", steps: [
    "Take the formula: $\\frac{N!}{(N-S)!\\,2^m\\,m!}$. Here $m$ flip-flops offer $N = 2^m$ codes, and $S$ states must be seated.",
    "So, 4 states in 2 flip-flops: $N = 2^2 = 4$, and $\\frac{4!}{0!\\,2^2\\,2!} = \\frac{24}{8} = 3$ distinct assignments.",
    "Now, 5 states in 3 flip-flops: $N = 2^3 = 8$, and $\\frac{8!}{3!\\,2^3\\,3!} = \\frac{40320}{288} = 140$ — the classic census number.",
    "Check the last two rungs of the ladder: 6 states in 3 flip-flops gives $\\frac{8!}{2!\\,2^3\\,3!} = \\frac{40320}{96} = 420$, and 7 states in 3 gives $\\frac{8!}{1!\\,2^3\\,3!} = \\frac{40320}{48} = 840$.",
    "Hence the two divisions. $m!$ quotients out permuting the flip-flops — which physical chip gets called $A$. $2^m$ quotients out complementing — reading the $\\bar{Q}$ pin instead of the $Q$ pin on any subset. Both relabellings leave every gate, wire and literal untouched, so neither is a new assignment.",
  ], answer: "3, 140, 420, 840. Exhaustive pricing dies almost immediately — which is why assignment is a genuine optimisation problem, not bookkeeping." },
  { kind: 'example', title: "Self-test Q4 (L1 · recall). A 4-bit binary up-counter is built from T flip-flops. Write all four T inputs from memory and state the law that generates them.", steps: [
    "Take bit 0. It flips on every count pulse, so $T_{A0} = 1$ — the toggle input is simply tied high.",
    "So, bit 1: it flips only when bit 0 is about to roll over from 1 to 0, so $T_{A1} = A_0$.",
    "Now, bit 2: it flips only when both lower bits are 1, so $T_{A2} = A_1A_0$. And bit 3 likewise: $T_{A3} = A_2A_1A_0$.",
    "Check the general law: bit $k$ toggles if and only if every lower bit is 1 — $T_{Ak} = A_{k-1} \\cdots A_1A_0$ — verified by the engine on all 16/16 transitions of the 4-bit count.",
    "Hence the shape: each T input is the AND of all lower outputs — the binary carry chain reborn as wiring. Chapter 7 will show this exact chain rippling through a register of flip-flops. And the package census of 5.5 already tells you how many AND gates to order.",
  ], answer: "$T_{A0} = 1$, $T_{A1} = A_0$, $T_{A2} = A_1A_0$, $T_{A3} = A_2A_1A_0$ — bit $k$ toggles iff all lower bits are 1 (16/16 transitions)." },
  { kind: 'para', text: "**Rung L2 — combine.** Recall gives you fixed points; combination welds two of them into one working move. The unit’s combinable pairs concentrate in two places. The conversion census — all eight routes among SR, D, JK and T — collapses into one idea once you see the two families of answer. And the pricing table’s 15/10/13 spread collapses into one lesson: the coding IS the logic. Both collapses are what this rung tests. Not whether you can recite eight wirings, but whether you could regenerate any one of them in thirty seconds at a bench. And whether you can say in one sentence why the same machine cost 15 literals under one coding and 10 under another. One idea, owned, beats eight wirings memorized." },
  { kind: 'figure', caption: "The conversion-census wheel: SR, D, JK and T as four nodes, with the eight engine-verified routes as directed edges — six rim arcs between neighbours and the two crossed spokes for the long routes SR → JK and D → T — every edge labelled with its wiring law.", svg: dld6RConversionWheelSvg() },
  { kind: 'para', text: "Read the wheel by families, not by routes. When the body you own is an SR or JK skeleton, you gate its inputs using the present state. The SR → JK route wires $S = JQ'$, $R = KQ$ — the refinement law itself, run as a conversion. The SR → T route gates by the opposite half: $S = TQ'$, $R = TQ$. The SR → D and JK → D routes drive the skeleton with a complementary pair: $S = D$, $R = D'$ and $J = D$, $K = D'$. And JK → T is the free one: $J = K = T$. When the body you own is a D or T — a body that must look one move ahead — you feed it the XOR. D → T wires $D = T \\oplus Q$. D → JK wires $D = JQ' + K'Q$. T → JK wires $T = JQ' + KQ$, toggling exactly when the target would change. Two families, eight routes, zero mystery — and the wheel is the whole census on one face." },
  { kind: 'example', title: "Self-test Q5 (L2 · combine). Derive, without notes, the SR → JK and the JK → D routes, and name the family each belongs to.", steps: [
    "Take the skeleton’s law $Q(t+1) = S + R'Q$ and demand the JK law $JQ' + K'Q$ for every $(J, K, Q)$ combination.",
    "So, split the target by present state. When $Q = 0$, the JK law reduces to $J$, so the set term must be $JQ'$ — inert whenever $Q = 1$. When $Q = 1$, it reduces to $K'$, so the hold term must be $K'Q$ — inert whenever $Q = 0$.",
    "Now match terms: $S = JQ'$ supplies exactly the set term, and $R = KQ$ makes $R'Q = K'Q$ exactly. Hence the route: $S = JQ'$, $R = KQ$, engine-verified on 8/8 rows.",
    "Check the forbidden pair. $S = R = 1$ would require $JQ' = KQ = 1$ simultaneously — impossible, since $Q$ and $Q'$ cannot both be 1. The illegal pair cannot be asked for, which is the JK refinement law read as a wiring.",
    "Hence the second route in the same spirit: JK → D wants $Q(t+1) = D$, and the complementary pair $J = D$, $K = D'$ delivers $DQ' + DQ = D$ on 4/4 rows. Family: gate by $Q$ — or drive with the complement — so the skeleton is never asked to set and clear at once.",
  ], answer: "SR → JK: $S = JQ'$, $R = KQ$ (8/8 rows). JK → D: $J = D$, $K = D'$ (4/4 rows)." },
  { kind: 'example', title: "Self-test Q6 (L2 · combine). Derive the D → T and T → JK routes, and explain why both wirings must “look one move ahead”.", steps: [
    "Take the D body. Its law is the pure delay $Q(t+1) = D$. But the target must obey the toggle law $Q(t+1) = T \\oplus Q$.",
    "So, solve for the wiring: choose $D = T \\oplus Q$. Then $Q(t+1) = T \\oplus Q$ on 4/4 rows. The D input must hold the future — when $T = 1$ it must already carry the opposite of the present state, one move ahead of the flip it is about to cause.",
    "Now the reverse direction. The T body obeys $Q(t+1) = T \\oplus Q$, but the target must obey the JK law $JQ' + K'Q$. A toggle fires exactly on a change of state. And the JK law changes state in exactly two cases: set from 0 ($JQ'$), or reset from 1 ($KQ$).",
    "Check the wiring: $T = JQ' + KQ$ makes $Q(t+1) = (JQ' + KQ) \\oplus Q$, which reproduces the JK law on all 8/8 rows. Sanity-check the corners: $J = K = 1$ gives $T = Q' + Q = 1$, the pure toggle. $J = K = 0$ gives $T = 0$, the pure hold.",
    "Hence the family name: feed the XOR. The owned body computes the target’s next state — or its change — through the present state. The same bloodline ran through 6.2’s checkerboard machine, $A(t+1) = x \\oplus A$, and returns in 6.4’s Gray cycle.",
  ], answer: "D → T: $D = T \\oplus Q$ (4/4 rows). T → JK: $T = JQ' + KQ$ (8/8 rows)." },
  { kind: 'example', title: "Self-test Q7 (L2 · combine). The reduced four-state machine $\\{p_0, p_1, p_3, p_5\\}$ of lesson 6.3 was built in D flip-flops and priced under every distinct assignment; the bills came to 15, 10 and 13 literals. Which assignment wins, what single accident produced the win, and what is the general lesson?", steps: [
    "Take the three bills in order. Assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$): $D_A = A'B + AB' + Ax$ at 6 literals, $D_B = B' + Ax$ at 3, and $z = AB'x + ABx'$ at 6 — a total of 15.",
    "So, the winner: assignment 2 swaps the two senior states to $p_3 = 11$, $p_5 = 10$. Now the $D_B$ map collapses to the single literal $A'$, $D_A$ drops to $B + Ax$ at 3, and with $z$ unchanged at 6 the total is 10.",
    "Now the third orbit for contrast: assignment 3 ($p_1 = 11$, $p_3 = 01$) bills $D_A = A' + B'x$ at 3, $D_B = A'B' + AB$ at 4, $z$ at 6 — a total of 13. Same machine, same behaviour, three different price tags.",
    "Check the accident behind the win. The coding placed every map cell that demands $B(t+1) = 1$ on codes sharing the code-half $A = 0$, so the whole requirement folded into one literal: $A'$. No gate could do that. Only the adjacency of cells on the map could — and adjacency is decided by the coding alone.",
    "Hence the lesson: the coding IS the logic. Assignment is not bookkeeping after the design — it is part of the design, and the 10-versus-15 spread is a third of the logic saved on coding alone. And because 4 states in 2 flip-flops admit exactly 3 distinct assignments, the price of 10 is not the best we found. It is the best there is.",
  ], answer: "Assignment 2 wins at 10 literals against 13 and 15; the coding folded $D_B$’s whole requirement onto one code-half, giving $D_B = A'$ in a single literal." },
  { kind: 'example', title: "Self-test Q8 (L2 · combine). The double-1 detector is wired $D_A = xB$, $D_B = x$, $y = xB$. Rebuild its complete state table, name the unreachable state, and state the behavioural law.", steps: [
    "Take the mechanics one line at a time: $A(t+1) = xB$, $B(t+1) = x$, and the Mealy output $y = xB$. The same product that drives $D_A$ also IS the output — one gate with two jobs.",
    "So, the $x = 0$ half of the table writes itself. $A(t+1) = 0$ and $B(t+1) = 0$ from every present state — four rows, next state $00$, output $0$. A single 0 resets everything.",
    "Now, the $x = 1$ half. From $00$: $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$. From $01$: $D_A = D_B = 1$, so next state $11$ with $y = 1$. From $10$: $D_A = 0$, $D_B = 1$, so next state $01$ with $y = 0$. And from $11$: next state $11$ again, with $y = 1$.",
    "Check reachability from reset. $00$ reaches $01$ and $11$, and no row anywhere points into $10$. The reachable set is $\\{00, 01, 11\\}$ — so state $10$ is a synthesis don’t-care, the X-craft of 3.4 returning inside analysis.",
    "Hence the law, engine-checked on all 16 length-4 input sequences: $y = 1$ exactly when the current run of consecutive 1s has length at least 2. In 2.3’s minterm language: $A(t+1) = xB = \\Sigma m(3,7)$ over $(A, B, x)$, and $B(t+1) = x = \\Sigma m(1,3,5,7)$ — a one-literal next-state function. And $y = \\Sigma m(3,7)$, the very same cells as $D_A$.",
  ], answer: "Eight rows: $x = 0$ sends every state to $00$ with $y = 0$; $x = 1$ sends $00 \\to 01/0$, $01 \\to 11/1$, $10 \\to 01/0$, $11 \\to 11/1$; state $10$ is unreachable; the run-of-1s law holds on 16/16 test inputs." },
  { kind: 'para', text: "**Rung L3 — synthesize.** Synthesis is the unit’s summit: a paragraph of English in, a logic diagram out. This is the rung where you build something real. Chapter 4.1 taught the six-step combinational procedure. Chapter 6 grew it into the sequential pipeline — word specification, state diagram, state table, then reduction and assignment (6.3), the excitation table, the maps (3.1 and 3.2’s reading craft), the equations, the diagram — closed by the audit that 6.2’s analysis performs on the machine the design just built. The two questions below each run that whole pipeline on one flagship. Neither can be passed by recall. Each ends at a diagram that must work — and a diagram that works is one whose unused states you have audited." },
  { kind: 'example', title: "Self-test Q9 (L3 · synthesize). Word specification to logic diagram, end to end: “One input line x, one output y; y must be 1 during a pulse exactly when that pulse carries the second or a later 1 of a run of consecutive 1s; any 0 resets the run. Build it as a synchronous Mealy circuit in D flip-flops.”", steps: [
    "Take the specification and ask what the machine must remember: nothing useful seen (call it $S_0$), exactly one 1 just seen ($S_1$), two or more 1s seen ($S_2$). Three states, so two D flip-flops suffice — $2^2 = 4$ codes for 3 states, codes to spare.",
    "So, draw the transitions straight from the words. On a 1, $S_0 \\to S_1$ with output 0 (the first 1 is not the second). On a 1, $S_1 \\to S_2$ with output 1 (this pulse completes a pair). On a 1, $S_2 \\to S_2$ with output 1 (once detected, always detected). On a 0, every state returns to $S_0$ with output 0.",
    "Now assign the natural codes $S_0 = 00$, $S_1 = 01$, $S_2 = 11$, leaving code $10$ unused, and read the requirements off the table. $B$ must go to 1 exactly when $x = 1$ — all three 1-transitions agree — so $D_B = x$. $A$ must go to 1 exactly when $x = 1$ and the machine is already armed: states $01$ and $11$, that is $B = 1$, so $D_A = xB$. And the output must fire on precisely that condition: $y = xB$.",
    "Check the landing in 2.3’s language: $D_A = xB$ reads as $\\Sigma m(3,7)$ over $(A, B, x)$ and $D_B = x$ as $\\Sigma m(1,3,5,7)$ — both minimal. The unused code $10$ costs nothing, because it is unreachable from reset — exactly as in 6.2.",
    "Hence the diagram: two D flip-flops on one clock, one 2-input AND gate computing $xB$ wired to both $D_A$ and $y$, and one wire from $x$ to $D_B$ — one gate, two jobs. The honest Moore re-encoding (three states $S_0, S_1, S_2$ with the output read as $AB$ on $S_2$) fires the same pattern one clock later.",
    "Now verify as 6.2 taught. The witness input $0,1,1,0,1,1,1$ from reset walks the states $00, 00, 01, 11, 00, 01, 11, 11$ and emits $0,0,1,0,0,1,1$ — firing exactly on the second and later pulses of each run. Specification, table, equations and diagram all say the same thing.",
  ], answer: "$D_A = xB$, $D_B = x$, $y = xB$ — two D flip-flops, one AND gate, one wire; verified on the witness trace $0,1,1,0,1,1,1 \\to 0,0,1,0,0,1,1$." },
  { kind: 'example', title: "Self-test Q10 (L3 · synthesize). Word specification to logic diagram, end to end: “A synchronous counter walks the reflected-Gray code cycle 000 → 001 → 011 → 111 → 110 → 100 → 000, one step per count pulse, in JK flip-flops; from any state outside the cycle the machine must re-enter the cycle within one pulse.”", steps: [
    "Take the state count first: six states, so $m = \\lceil \\log_2 6 \\rceil = 3$ JK flip-flops (the mod-N census: 5 → 3, 6 → 3, 9 → 4, 16 → 4). That leaves exactly two unused codes, $010$ and $101$, which enter the maps as synthesis don’t-cares — 3.4’s craft, one chapter later.",
    "So, build the excitation table on the cycle’s six transitions — 18 (state, bit) pairs, each demanding one forced input and gifting one X by the JK law. Then add the two unused codes as full-X rows and read the six maps.",
    "Now the readings: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — a bill of 10 literals ($2 + 2 + 1 + 2 + 1 + 2$), every input a raw flip-flop output or its complement. So the diagram needs zero external inverters: three JK flip-flops on one count rail, four 2-input AND gates, two wires.",
    "Check the cycle and the audit. The engine walked all six transitions — $000 \\to 001 \\to 011 \\to 111 \\to 110 \\to 100 \\to 000$, 6/6. And the specification’s demand gets paid here: unused state $010$ goes to $001$, and unused state $101$ goes to $111$ — each re-entering the cycle in one pulse. The lockout census confirms all 8 states step into the cycle within one pulse; no closed invalid loop anywhere. A careless cover that resolved $010 \\to 101 \\to 010$ would have trapped the machine forever. Spending a don’t-care is a design decision, and the audit is where it is audited.",
    "Hence the honest price comparison: the same cycle in D flip-flops bills 13 literals ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$). The JK excitation don’t-cares earn a three-literal win — and that comparison, not either bare number, is the answer a bench engineer gives.",
  ], answer: "$J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$ — 10 literals, zero external inverters, self-correcting from both unused states in one pulse." },
  { kind: 'para', text: "Now convert the paper into a verdict. Count recall out of four (Q1–Q4), combine out of four (Q5–Q8), synthesize out of two (Q9–Q10). The pattern of the misses matters more than the total. A missed recall rung undermines everything above it, because you cannot combine what you cannot reproduce. A missed combine rung points straight at the two families and the pricing paragraph of this review. A missed synthesis rung points at the pipeline itself, and the doorstep to chapter 7 will feel exactly that much steeper. Whatever the verdict, one property of it is certain: a score, unlike an ability, decays within a week unless you schedule its upkeep. That is the whole subject of the next section. This is not pessimism; it is scheduling." },
  { kind: 'heading', text: 'The spaced-repetition schedule' },
  { kind: 'para', text: "Honesty first: you will not keep this whole unit at full strength, and you should not want to. Memory research is blunt about unaided recall. It decays on the scale of days, and the only reliable maintenance is retrieval at increasing intervals: once tomorrow, once at three days, once at a week. Spacing works because each retrieval costs a little effort — and effort spent at the moment of near-forgetting buys the most retention. What the research does not decide for you is what to keep at full strength. That is an engineering judgement, and this unit happens to split its cargo into two sharply different kinds." },
  { kind: 'para', text: "The two forgettables are the 8-route conversion census and the 15/10/13 pricing table. They are dense, numeric and — the honest part — look-up-able. A working engineer who needs the SR → JK wiring does not recite it from a card. She re-derives it in thirty seconds from the two families (gate by $Q$, or feed the XOR), or she opens a reference. So drill them lightly, by re-derivation rather than recitation. Tomorrow: re-derive two routes and one pricing row from the family idea alone. At three days: the same again, with two different routes. At a week: two routes chosen at random, plus the reason 10 beats 15 and 13. Three light passes, a few minutes each. Then the census stops being a list that can be forgotten and becomes a skill that regenerates itself on demand." },
  { kind: 'para', text: "The two keepers are the double-1 detector table and the reflected-Gray cycle, and they earn different treatment: quiz yourself cold on them in a week. No drill before. One honest attempt. Everything written from memory. For the detector: the eight rows from three input functions, the unreachable state, the run-of-1s law. For the cycle: the six JK equations, the 10-literal bill with zero inverters, and both one-pulse corrections $010 \\to 001$ and $101 \\to 111$. Keepers are few, so the cold quiz stays short. Short, because honesty works best when it is quick. If it fails, the item demotes itself to a forgettable for one more round — drill it tomorrow and at three days, then face the week cold again." },
  { kind: 'callout', tone: 'insight', title: 'The honest reason for the split', text: "The census and the pricing are reference craft — dense, factual, legitimately look-up-able in professional life. No career has ever turned on reciting eight wirings, because one idea regenerates all eight. The detector and the cycle are structural thinking — the moves that took a paragraph of English to a working machine: choosing states, exploiting an unreachable code, spending don’t-cares and then auditing the spending. Reference craft regenerates from one idea. Structural thinking does not regenerate; it must be owned — and that ownership is this unit’s real gain. Review accordingly: drill the craft lightly, keep the thinking cold, and spend your minutes where the payoff lives. In five-year-old words: one is a recipe card you may look up again; the other is riding a bike — nobody can look that up for you." },
  { kind: 'table', caption: "The unit’s upkeep card — two forgettables drilled by re-derivation, two keepers quizzed cold", head: ['Memory item', 'Kind', 'Tomorrow', 'Day 3', 'Day 7'], rows: [
    ['The 8-route conversion census', 'reference craft', 're-derive two routes', 're-derive two more routes', 'two random routes, cold'],
    ['The 15/10/13 pricing table', 'reference craft', 're-derive one pricing row', 're-derive another row', 'one row, plus why 10 wins'],
    ['The double-1 detector table', 'structural thinking', '—', '—', 'cold quiz: 8 rows + run law'],
    ['The reflected-Gray cycle', 'structural thinking', '—', '—', 'cold quiz: 6 equations + both corrections'],
  ] },
  { kind: 'para', text: "With the paper marked and the upkeep scheduled, this review has done its work. What remains of the lesson is the doorstep itself. Chapter 7 scales the flip-flop into the register family — shift registers, ripple and synchronous counters, the memory unit — and hands the machine onward to Computer Organization and Architecture at register-transfer level. Circuits that remember are now yours, one flip-flop at a time. The next question is what to build with a bank of them." },
]

// ==================== seat 6R — part-dld6R-c.ts ====================

// seat 6.R part C (sections 5-6): the doorstep; the close.

export function dld6RPipelineSvg(): string {
  const steps: Array<[string, string]> = [
    ['1 · Specification', 'the word statement of the machine'],
    ['2 · State diagram', 'states and labelled transitions'],
    ['3 · State table', 'present · next · output rows'],
    ['4 · Excitation table', 'the characteristic table, read backwards'],
    ['5 · K-maps', 'unused states enter as X'],
    ['6 · Logic diagram', 'draw gates and flip-flops'],
  ]
  const bx = 50
  const bw = 250
  const bh = 54
  const gap = 38
  let body = ''
  steps.forEach((step, i) => {
    const y = 44 + i * (bh + gap)
    body += `  <rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="#2563eb" fill-opacity="0.1" stroke="#2563eb" stroke-width="1.5"/>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[0]}</text>\n`
    body += `  <text x="${bx + bw / 2}" y="${y + 40}" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">${step[1]}</text>\n`
    if (i < steps.length - 1) {
      body += `  <line x1="175" y1="${y + bh + 4}" x2="175" y2="${y + bh + gap - 6}" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>\n`
    }
  })
  return `<svg viewBox="0 0 580 622" role="img" aria-label="Flow diagram of the counter-design pipeline: specification, state diagram, state table, excitation table, K-maps, logic diagram, then an audit arrow from the drawn circuit to the unused-state analysis, with a dashed return to the maps if a closed invalid loop is found." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
<defs>
  <marker id="dld6rpa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1e293b"/></marker>
  <marker id="dld6rpb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker>
</defs>
  <text x="290" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The design pipeline — the 6.4 procedure with its audit loop</text>
${body}  <line x1="300" y1="511" x2="366" y2="511" stroke="#1e293b" stroke-width="1.5" marker-end="url(#dld6rpa)"/>
  <text x="333" y="503" text-anchor="middle" font-size="11" fill="#64748b">audit</text>
  <rect x="370" y="476" width="180" height="70" rx="8" fill="#d97706" fill-opacity="0.1" stroke="#d97706" stroke-width="1.5"/>
  <text x="460" y="502" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">Analyze unused states</text>
  <text x="460" y="522" text-anchor="middle" font-size="11" fill="#64748b" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-opacity="0.9">hunt closed invalid loops</text>
  <path d="M 460 476 L 460 439 L 306 439" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#dld6rpb)"/>
  <text x="383" y="428" text-anchor="middle" font-size="11" fill="#d97706">if lockout — re-cover</text>
  <text x="460" y="586" text-anchor="middle" font-size="12" font-weight="600" fill="#059669">010→001 · 101→111</text>
  <text x="460" y="604" text-anchor="middle" font-size="11" fill="#64748b">both re-enter in one pulse</text>
</svg>`
}

export function dld6RScheduleSvg(): string {
  const colX = (d: number): number => 249 + (d - 1) * 57
  const tracks: Array<{ label: string; y: number; days: number[]; color: string }> = [
    { label: '8-route conversion census', y: 118, days: [1, 3, 7], color: '#d97706' },
    { label: 'pricing table (15/10/13)', y: 146, days: [1, 3, 7], color: '#d97706' },
    { label: 'double-1 detector table', y: 206, days: [7], color: '#059669' },
    { label: 'reflected-Gray cycle', y: 234, days: [7], color: '#059669' },
  ]
  let grid = ''
  for (let d = 1; d <= 7; d++) {
    grid += `  <line x1="${colX(d)}" y1="106" x2="${colX(d)}" y2="246" stroke="#64748b" stroke-width="1" stroke-opacity="0.25"/>\n`
    grid += `  <text x="${colX(d)}" y="100" text-anchor="middle" font-size="12" fill="#1e293b">day ${d}</text>\n`
  }
  let lanes = ''
  tracks.forEach((t) => {
    lanes += `  <line x1="${colX(1)}" y1="${t.y}" x2="${colX(7)}" y2="${t.y}" stroke="#64748b" stroke-width="1.2" stroke-opacity="0.5"/>\n`
    lanes += `  <text x="192" y="${t.y + 4}" text-anchor="end" font-size="12" fill="#1e293b">${t.label}</text>\n`
    t.days.forEach((d) => {
      lanes += `  <circle cx="${colX(d)}" cy="${t.y}" r="7" fill="${t.color}" fill-opacity="0.18" stroke="${t.color}" stroke-width="1.8"/>\n`
    })
  })
  return `<svg viewBox="0 0 640 310" role="img" aria-label="Retention schedule card over seven days: the conversion census and the pricing table are drilled on days one, three and seven; the double-1 detector table and the reflected-Gray cycle get one cold test on day seven." font-family="ui-sans-serif, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">The week after Unit 6 — the retention schedule card</text>
  <text x="320" y="40" text-anchor="middle" font-size="11" fill="#64748b">forgettables drilled on days 1 · 3 · 7 — keepers tested cold once on day 7</text>
  <rect x="12" y="56" width="616" height="196" rx="10" fill="none" stroke="#64748b" stroke-width="1" stroke-opacity="0.35"/>
  <text x="220" y="78" text-anchor="start" font-size="12" font-weight="600" fill="#d97706">forgettables — drill on days 1 · 3 · 7</text>
${grid}  <text x="220" y="182" text-anchor="start" font-size="12" font-weight="600" fill="#059669">keepers — one cold test on day 7</text>
${lanes}  <circle cx="206" cy="268" r="5" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
  <text x="218" y="272" text-anchor="start" font-size="11" fill="#1e293b">drill — re-derive two routes and one pricing row, from scratch</text>
  <circle cx="206" cy="288" r="5" fill="#059669" fill-opacity="0.18" stroke="#059669" stroke-width="1.8"/>
  <text x="218" y="292" text-anchor="start" font-size="11" fill="#1e293b">cold test — quiz yourself from memory once, at the week mark</text>
</svg>`
}

export const blocks6Rc: Block[] = [
  { kind: 'heading', text: "The doorstep: what you now own, and where it goes" },
  {
    kind: 'para',
    text: "When Unit 6 opened, every machine in this book was a snapshot. A combinational circuit — a stack of minterms from 2.3, a map reading from 3.1, a full adder from 4.2, the ROM and PLA of 5.4 — computed a truth about the inputs now present, and forgot it the moment they changed. Unit 6 gave those machines a past. That past is what makes a machine able to count. The cross-coupled latch's fixed point, disciplined by a clock, became the flip-flop. Four characteristic equations became its working alphabet: $Q(t+1) = S + R'Q$ on the 6/6 legal rows, $Q(t+1) = JQ' + K'Q$ on all 8/8, and $Q(t+1) = D$ and $Q(t+1) = T \\oplus Q$ on 4/4 each. And the 8-route conversion census made the four alphabets interchangeable. The race-around witness and its two cures settled when the outputs may be believed. Analysis, reduction, assignment, and counter design settled how to build with what may be believed.",
  },
  {
    kind: 'para',
    text: "Chapter 7 does not introduce a new atom; it scales the one you own. A shift register is a row of D flip-flops sharing one clock, each $Q$ feeding the next $D$. The D law $Q(t+1) = D$ is the entire wiring argument, repeated $n$ times over. A counter is the T law $TA_k = A_{k-1}\\cdots A_0$ given hardware form — in two wirings with one honest trade. The ripple wiring clocks bit $k$ from bit $k-1$'s edge, so the toggle condition holds by construction. But the delay accumulates down the chain: the asynchronous grandchild of the race-around lesson. The synchronous wiring drives every clock from one line and buys the products explicitly. The canonical set $TA_0 = 1$, $TA_1 = A_0$, $TA_2 = A_1A_0$, $TA_3 = A_2A_1A_0$, verified on 16/16 transitions, is precisely the gate bill the synchronous design pays for simultaneity. And the memory unit — the register family drawn to its conclusion — is a bank of flip-flops behind an address decoder: 1.6's storage-register idea and Chapter 5's decoder craft meeting on one chip. None of this is new knowledge. It is your knowledge, wired $n$ deep.",
  },
  {
    kind: 'para',
    text: "The handoff upward has two addresses. Computer Organization and Architecture will re-see this machine at register-transfer level — registers as named state, operations as guarded transfers. What Unit 6 called a state equation arrives there in working clothes: $A(t+1) = xB$ reads as load A with the AND of x and B on the next clock, and $y = xB$ is a combinational function of register contents. The controller/datapath split you will meet there is the Mealy/Moore distinction scaled up. Its synchronization discipline is the one-clock-later honesty of the Moore re-encode — $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$ — generalized into a rule about when a transfer may be observed. Theory of Computation, later still, asks the question no circuit in this book can answer: what can no such machine do at all? Every machine we built has a fixed state budget — $k$ flip-flops buy at most $2^k$ states. And the detector family already shows the strain: the run-of-1s job needed 3 Moore states, because a run of length at least 2 must be counted to 2. A detector for runs of length at least $n$ needs $n$ states. No fixed budget matches an unbounded count. That pigeonhole seed is where Theory of Computation will grow the pumping argument. What you carry across the doorstep is not the answer. It is that you now own enough machine to ask the question precisely.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: "The honest position statement",
    text: "The claim is not that you have memorized Chapter 6. The claim is narrower and checkable. Before this unit you could not do the things below. Now, with a blank page and a clock, you can. Anything on the list that wobbles is not a verdict on you. It is a pointer into the week's schedule at the close of this lesson.",
  },
  {
    kind: 'list',
    items: [
      "Take a word specification to a working logic diagram end-to-end — specification, state diagram, state table, excitation table, maps, gates — with the audit loop closed. The reflected-Gray counter self-corrects from both unused states, $010 \\to 001$ and $101 \\to 111$, in one pulse each.",
      "Analyze a clocked circuit backwards to its state equations, table, and diagram. The double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ holds on 8/8 rows, with $y$ firing exactly on the second and later pulses of every run of 1s.",
      "Convert any flip-flop type into any other — the 8-route census. Every route is one of two moves: gate the SR skeleton by $Q$, or feed the XOR into D.",
      "Reduce a state table by equivalence until the partition is stable — the $6 \\to 4$ reduction that actually returns a flip-flop, 3 → 2. Then price the assignments before drawing: 15/10/13, because the coding IS logic.",
      "Choose the honest flip-flop for the job and state its price. On the same six-state cycle, the JK don't-cares buy a 10-literal set with zero external inverters, while the D route matches the behavior at 13 literals.",
      "Read one don't-care as three jobs — the map entries of 3.4, the unused codes of 6.3, the unused states of 6.4. The same X: first a convenience, then a coding choice, then a lockout decision.",
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: "The GATE radar",
    text: "Flip-flop conversions, state reduction and assignment, and synchronous counter design are repeat marks in the GATE exam's Digital Logic section — this unit's census results live on that radar. Note the honest split. The conversion census and the pricing table are exactly the two reference facts scheduled for drilling below. The detector and the Gray cycle are the two structures scheduled for keeping. The examination tests both kinds of knowing, and so does this lesson's close.",
  },
  { kind: 'heading', text: "The close: the self-test key and the week ahead" },
  {
    kind: 'para',
    text: "If you worked the self-test ladder cold, score it here — one pinned answer per rung: five rungs of recall, three of combination, two of synthesis. The key is not a grade. It is a map of what to re-read. A missed rung is a pointer: it names the seat to re-read and the drill to schedule. That is exactly what the card below is for. And the ladder was built honestly. Every answer is one of the unit's engine-verified pins, so a wrong answer never means opinion differs. It means: re-derive this one.",
  },
  {
    kind: 'table',
    caption: "The Unit 6 self-test key — ten rungs, one pinned answer each.",
    head: ["Rung", "The pinned answer"],
    rows: [
      ["L1 · RS law", "$Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$; exactly 2 of the 8 rows have $S = R = 1$ and stay indeterminate"],
      ["L1 · JK law", "$Q(t+1) = JQ' + K'Q$ on 8/8 rows — the refinement gates $S = JQ'$, $R = KQ$ inside the SR skeleton and removes the illegal pair"],
      ["L1 · D and T", "$Q(t+1) = D$ (never consulting the present state) and $Q(t+1) = T \\oplus Q$, each on 4/4 rows"],
      ["L1 · excitation rows", "read the characteristic table backwards: $0 \\to 1$ needs $J = 1$ with $K = X$; $1 \\to 0$ needs $K = 1$ with $J = X$; $0 \\to 0$ needs $J = 0$; $1 \\to 1$ needs $K = 0$"],
      ["L1 · orbit formula", "$\\frac{N!}{(N-S)!\\,2^m\\,m!}$ with $N = 2^m$ codes: 3 assignments for 4 states in 2 flip-flops, 140 for 5 in 3, 420 for 6, 840 for 7"],
      ["L2 · conversions as one idea", "two moves cover all 8/8 routes — gate by $Q$ ($S = TQ'$, $R = TQ$ makes T; $S = JQ'$, $R = KQ$ makes JK) or feed the XOR ($D = T \\oplus Q$ makes T; $D = JQ' + K'Q$ makes JK)"],
      ["L2 · pricing as one lesson", "the coding IS logic: swapping $p_3 = 11$, $p_5 = 10$ drops $D_B$ to the single literal $A'$ and wins at 10 literals against 15 and 13 — same machine, same behavior"],
      ["L2 · the Mealy/Moore shift", "the honest Moore re-encode (3 states, $y = AB$ on $S_2$) fires the same pattern one clock later: $0,0,0,1,0,0,1$ against the Mealy's $0,0,1,0,0,1,1$"],
      ["L3 · end-to-end design", "the 6.4 procedure with its audit loop: the T law $TA_k = A_{k-1}\\cdots A_0$ verified 16/16; the Gray flagship's six JK equations at 10 literals, zero external inverters, self-correcting $010 \\to 001$ and $101 \\to 111$ in one pulse each"],
      ["L3 · the reduction that pays", "partition refinement stabilizes at $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$: $6 \\to 4$ states, 3 → 2 flip-flops — the flip-flop is actually saved, and all 256 length-8 input sequences agree"],
    ],
  },
  {
    kind: 'para',
    text: "Knowledge you do not schedule is knowledge you are planning to lose. And the unit's material splits honestly into two kinds — the split, not preference, sets the schedule. The 8-route conversion census and the 15/10/13 pricing table are reference craft: fixed results, look-up-able, re-derivable in minutes from two moves, and cheap to lose precisely because they are cheap to rebuild. They are the forgettables, and they are drilled. Re-derive two conversion routes and one pricing row at day 1, again at day 3, once more at day 7. The double-1 detector table and the reflected-Gray cycle are structural thinking. They carry the unit's real gains: a state equation is a register transfer, and a don't-care is a lockout decision. They are the keepers, and keepers are not drilled. They are tested cold, once, at day 7. The drill would contaminate the test — rehearsing a memory is not the same as having it. A cold test is honest; a warm drill only proves you warmed it.",
  },
  {
    kind: 'figure',
    caption: "The week's schedule card for Unit 6: the two forgettables — the 8-route conversion census and the 15/10/13 pricing table — drilled at the day-1, day-3 and day-7 marks; the two keepers — the double-1 detector table and the reflected-Gray cycle — cold-tested once, at day 7.",
    svg: dld6RScheduleSvg(),
  },
  {
    kind: 'para',
    text: "Five seats, one idea. A latch held a bit by argument. A clock disciplined the argument into a flip-flop. Equations turned the flip-flop into machines you can analyze backwards, reduce, re-code, re-price, and design forwards to the gate level — with the honesty to audit your own don't-cares for lockout before calling the drawing done. That is the machine Computer Organization and Architecture will drive at register-transfer level, and the machine Theory of Computation will test at its limit. The door to Chapter 7 stands open. On the other side, the register family is your flip-flop wired $n$ deep and waiting. Well walked — see you on the other side.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: "Which pairing of a Unit 6 seat with its engine-verified flagship is the correct one?",
        options: [
          "6.1 — the 15/10/13 assignment pricing table",
          "6.2 — the 16/16 binary T-counter law",
          "6.4 — the master-slave timeline",
          "6.R — the double-1 detector",
          "6.3 — the 6→4 state reduction that actually saves a flip-flop",
        ],
        answer: 4,
        explain: "The reduction is seat 6.3's verdict. Partition refinement stabilizes at the four classes $\\{p_0\\}\\{p_1,p_2\\}\\{p_3,p_4\\}\\{p_5\\}$, the 6-state table collapses to 4 states, and because 4 states fit in $2^2 = 4$ codes, the flip-flop count really drops from 3 to 2. The pricing table also belongs to 6.3, not 6.1 — that seat owns the latches, the four characteristic equations, and the race-around cures. The 16/16 T law belongs to 6.4, the counter-design seat — not 6.2. The master-slave timeline ($000 \\to 110 \\to 110 \\to 011 \\to 011$) is 6.1's race-around cure, not 6.4's. And the double-1 detector ($D_A = xB$, $D_B = x$, $y = xB$) is 6.2's analysis flagship. The review seat owns no flagship of its own — only the census of all five.",
      },
      {
        q: "Which characteristic equation belongs to the RS flip-flop, and on which rows is it honest?",
        options: [
          "$Q(t+1) = JQ' + K'Q$ — honest on all 8/8 rows",
          "$Q(t+1) = T \\oplus Q$ — honest on 4/4 rows",
          "$Q(t+1) = S + R'Q$ — honest on the 6/6 legal rows, with $SR = 0$",
          "$Q(t+1) = D$ — honest on 4/4 rows",
          "$Q(t+1) = R + S'Q$ — honest on the 6/6 legal rows",
        ],
        answer: 2,
        explain: "The RS skeleton is set-dominant. With $S = 1$, the $S$ term drives the bit to 1. With $R = 1$, the hold term $R'Q$ collapses and the bit clears. With $S = R = 0$, the bit holds. So $Q(t+1) = S + R'Q$, honest on the 6/6 legal rows, since exactly 2 of the 8 rows have $S = R = 1$ and are excluded as indeterminate. The first option is the JK refinement — the gating $S = JQ'$, $R = KQ$ is precisely what removes the illegal pair, which is why JK is honest on 8/8. $T \\oplus Q$ is the T law, and $D$ the D law, which never consults the present state. The last option swaps the roles of S and R: on the set row $S = 1$, $R = 0$ it would predict $Q(t+1) = 0 + 0 \\cdot Q = 0$ — a latch that clears when told to set.",
      },
      {
        q: "A circuit with 5 states is to be coded in 3 flip-flops. What does the orbit formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$ count for it, with $N = 2^m$ the number of available codes?",
        options: [
          "140",
          "3",
          "420",
          "840",
          "120",
        ],
        answer: 0,
        explain: "With $m = 3$ flip-flops there are $N = 2^3 = 8$ codes for $S = 5$ states, so $\\frac{8!}{(8-5)! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{6 \\cdot 8 \\cdot 6} = 140$ distinct assignments — the classic count. The 3 is what the same formula gives for 4 states in 2 flip-flops ($\\frac{24}{4 \\cdot 2} = 3$). The 420 and the 840 are the 6-state and 7-state counts in 3 flip-flops. And 120 is $5!$ — the answer you get by forgetting that the 8 codes, not the 5 states, are what get assigned, and that the $2^m m!$ division removes the flip-flop relabelings.",
      },
      {
        q: "A 4-bit binary counter is built from T flip-flops. Which expression drives bit 2, the third bit, so that it toggles exactly when it should?",
        options: [
          "$TA_2 = 1$",
          "$TA_2 = A_1A_0$",
          "$TA_2 = A_0$",
          "$TA_2 = A_2A_1A_0$",
          "$TA_2 = Q_2'$",
        ],
        answer: 1,
        explain: "The 16/16 census says bit $k$ toggles exactly when every lower bit is 1 — the law $TA_k = A_{k-1}\\cdots A_0$ — so bit 2 waits for bits 1 and 0: $TA_2 = A_1A_0$. $TA_2 = 1$ is bit 0's law, which toggles on every pulse. $TA_2 = A_0$ is bit 1's law, which toggles every second pulse. $TA_2 = A_2A_1A_0$ is bit 3's law, which waits for all three lower bits. And $Q_2'$ is $J_0$ of the reflected-Gray machine — a different counter entirely, where the lowest pair is $J_0 = Q_2'$, $K_0 = Q_2Q_1$, not a T law at all.",
      },
      {
        q: "Chapter 7 picks up exactly where this unit ends. What does it do with the flip-flop you now own?",
        options: [
          "Retires it — larger combinational blocks make state-holding gates obsolete",
          "Proves it equivalent to a ROM, so memory chips replace it",
          "Hides it inside the ALU — arithmetic only, never memory",
          "Scales it into the register family — shift registers, ripple versus synchronous counters, the memory unit — and hands the machine to Computer Organization at register-transfer level",
          "Replaces it with a software timing loop on the host processor",
        ],
        answer: 3,
        explain: "Chapter 7's move is scale, not substitution. It banks the flip-flop into the register family: a shift register is a chain of D flip-flops, each $Q$ feeding the next $D$, the D law wired $n$ deep. Counters come in both wirings — ripple (bit $k-1$'s edge clocks bit $k$, the toggle condition holding by construction) and synchronous (the $A_{k-1}\\cdots A_0$ products drive the T inputs on one clock). And the memory unit is the family drawn to its conclusion. The machine is then handed to Computer Organization and Architecture at register-transfer level. The first option is backwards — combinational blocks have no past, which is exactly why Unit 6 existed. A ROM (5.4's logic-as-memory idea) holds a fixed truth table written at manufacture, while a register is rewritten by the circuit at run time — the second option confuses the two. The third undersells: registers are the substrate of the whole datapath, not an ALU-internal detail. And a software loop cannot substitute for hardware state at clock speed — the last option confuses the machine with its simulator.",
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: "From memory, write the four characteristic equations of the clocked flip-flops, then verify the JK law by hand on the row $J = 1$, $K = 1$, $Q = 0$.",
            solution: [
              "Take: the four laws. RS: $Q(t+1) = S + R'Q$, honest on the 6/6 rows with $SR = 0$. JK: $Q(t+1) = JQ' + K'Q$ on 8/8. D: $Q(t+1) = D$ on 4/4. T: $Q(t+1) = T \\oplus Q$ on 4/4.",
              "So, substitute the row: $JQ' + K'Q = 1 \\cdot 1 + 0 \\cdot 0 = 1$ — the law predicts $Q(t+1) = 1$, the complement of the present bit.",
              "Now, read the same row as a toggle: with $J = K = 1$ the JK pair behaves as $T = 1$, and $T \\oplus Q = 1 \\oplus 0 = 1$ — both readings agree.",
              "Check: the equation is a per-pulse promise. The level-JK race-around witness — $J = K = 1$ with the clock held high — produced $1,0,1,0,1$ across 1…5 propagation deltas. That is why the two cures exist, master–slave and the edge trigger: one pulse, one evaluation.",
              "Hence: on this row the flip-flop toggles to 1. The refinement gates $S = JQ'$, $R = KQ$ are what let the JK skeleton carry this row at all — they make the illegal pair unreachable.",
            ],
            answer: "$Q(t+1) = 1$ on the row $(J,K,Q) = (1,1,0)$ — the flip-flop toggles.",
          },
          {
            q: "Derive two routes of the 8-route conversion census from the SR skeleton: the route from SR to T, and the route from SR to JK. State each wiring law.",
            solution: [
              "Take: the SR skeleton law $Q(t+1) = S + R'Q$, and the two targets. T wants $T \\oplus Q = T'Q + TQ'$. JK wants $JQ' + K'Q$.",
              "So, for the T route propose $S = TQ'$ and $R = TQ$, and let De Morgan finish: $S + R'Q = TQ' + (TQ)'Q = TQ' + (T' + Q')Q = TQ' + T'Q$ — exactly the T law, verified on 4/4 rows.",
              "Now, for the JK route gate the skeleton by the present bit: $S = JQ'$ and $R = KQ$, so $S + R'Q = JQ' + (KQ)'Q = JQ' + (K' + Q')Q = JQ' + K'Q$ — the JK law on 8/8 rows.",
              "Check: in both routes $S = R = 1$ is unreachable, since each wiring would demand $Q$ and $Q'$ at once. The illegal pair is removed by construction — that is the JK refinement law.",
              "Hence: the census's two moves in action — gate by $Q$ (these two routes), or feed the XOR (as in $D = T \\oplus Q$). All 8/8 routes engine-verified.",
            ],
            answer: "SR→T: $S = TQ'$, $R = TQ$; SR→JK: $S = JQ'$, $R = KQ$.",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Use the orbit formula to count distinct state assignments for (a) 4 states in 2 flip-flops and (b) 5 states in 3 flip-flops, then state the counts the same formula gives for 6 and for 7 states in 3 flip-flops.",
            solution: [
              "Take: the formula $\\frac{N!}{(N-S)!\\,2^m\\,m!}$. Here $N = 2^m$ is the number of available codes, $S$ the states used, $m$ the flip-flops.",
              "So, (a): $N = 4$, $S = 4$, $m = 2$: $\\frac{4!}{0! \\cdot 2^2 \\cdot 2!} = \\frac{24}{8} = 3$ distinct assignments.",
              "Now, (b): $N = 8$, $S = 5$, $m = 3$: $\\frac{8!}{3! \\cdot 2^3 \\cdot 3!} = \\frac{40320}{288} = 140$ — the classic 140.",
              "Then, keeping $m = 3$: 6 states give $\\frac{8!}{2! \\cdot 8 \\cdot 6} = \\frac{40320}{96} = 420$, and 7 states give $\\frac{8!}{1! \\cdot 8 \\cdot 6} = 840$.",
              "Check: the divisions earn their keep. $m!$ removes the flip-flop relabelings, $2^m$ the bit complementations, $(N-S)!$ the unused codes. Assignments in one orbit are one machine with renamed pins.",
              "Hence: 3, 140, 420, 840 — and the reason 6.3 sampled three assignments by hand instead of pricing all of them.",
            ],
            answer: "3, 140, 420, 840 for the four cases in order.",
          },
          {
            q: "The 6.3 pricing table lists three assignments of the reduced 4-state machine at 15, 10 and 13 literals. Explain what the winning assignment changed, and state the verdict in one sentence.",
            solution: [
              "Take: the reduced machine — states $p_0, p_1, p_3, p_5$ in 2 flip-flops — priced under three codings. The literal count is 2.4's gate census, repriced.",
              "So, assignment 1 ($p_0 = 00$, $p_1 = 01$, $p_3 = 10$, $p_5 = 11$) costs $D_A = 6$, $D_B = 3$, $z = 6$ — a total of 15 literals.",
              "Now, assignment 2 swaps $p_3 = 11$ and $p_5 = 10$: $D_B$ collapses to the single literal $A'$ and $D_A$ drops to 3 literals ($B + Ax$) — a total of 10.",
              "Then, assignment 3 ($p_1 = 11$, $p_3 = 01$) prices at $D_A = 3$, $D_B = 4$, $z = 6$ — a total of 13.",
              "Check: all three assignments implement the same reduced state table — the behavior is fixed. The only variable in the three rows is the coding, and the wiring cost swings from 15 to 10 to 13 on that variable alone.",
              "Hence: the verdict — assignment 2 wins at 10 against 15 and 13: same machine, same behavior, a third of the logic saved by the coding alone. The coding IS logic.",
            ],
            answer: "The $p_3 = 11$, $p_5 = 10$ swap wins at 10 literals — the coding IS logic.",
          },
          {
            q: "Walk the double-1 detector $D_A = xB$, $D_B = x$, $y = xB$ from reset $(A,B) = 00$ through the input $0,1,1,0,1,1,1$. Give every state and every output, and state the run-of-1s law the walk witnesses.",
            solution: [
              "Take: the state equations $A(t+1) = xB$ and $B(t+1) = x$, the output $y = xB$, and the start 00.",
              "So, pulse 1 ($x = 0$): $A(t+1) = 0 \\cdot B = 0$, $B(t+1) = 0$, $y = 0$ — hold at 00.",
              "Now, pulses 2 and 3 ($x = 1$, then $x = 1$): from 00, $A(t+1) = 1 \\cdot 0 = 0$ and $B(t+1) = 1$ — state 01, $y = 1 \\cdot 0 = 0$. Then from 01, $A(t+1) = 1 \\cdot 1 = 1$ and $B(t+1) = 1$ — state 11, $y = 1 \\cdot 1 = 1$: the run's second pulse fires.",
              "Then, pulse 4 ($x = 0$): from 11, both next-state functions fall to 0 — state 00, $y = 0$.",
              "Now, pulses 5 to 7 ($x = 1,1,1$): 00 → 01 with $y = 0$; 01 → 11 with $y = 1$; 11 → 11 with $y = 1$ — the machine parks at 11 for as long as the run lasts.",
              "Check: the pinned witness — states 00 00 01 11 00 01 11 11, outputs $0,0,1,0,0,1,1$ — and the law: $y = 1$ exactly when the current run of consecutive 1s has length at least 2, verified on all 16 length-4 inputs.",
              "Hence: $y = xB = \\Sigma m(3,7)$ over $(A,B,x)$ — the same function feeds D of A and the output: one gate, two jobs.",
            ],
            answer: "States 00 00 01 11 00 01 11 11; outputs $0,0,1,0,0,1,1$; $y$ fires on the second and later pulses of every run of 1s.",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "From this word specification — a 3-bit counter that walks the reflected-Gray sequence 000→001→011→111→110→100→000 and recovers from any hang within one pulse, built in JK flip-flops — carry the design through the pipeline to its equation set, audit the unused states, and price the result against the D route.",
            solution: [
              "Take: the specification names 6 states, so $m = \\lceil \\log_2 6 \\rceil = 3$ flip-flops (the mod-N census: 5→3, 6→3, 9→4, 16→4), leaving exactly 2 unused codes — 010 and 101 — as synthesis don't-cares. This pipeline is 4.1's combinational procedure with two sequential rungs added: the state diagram up front, the audit loop at the back.",
              "So, draw the state diagram — the six-state cycle 000→001→011→111→110→100→000 — and copy it into the state table. The excitation table then reads the JK characteristic table backwards: all 18 (state, bit) pairs of the cycle, entries 0/1/X per the JK excitation law.",
              "Now, the maps, with 010 and 101 entered as X, yield the six equations: $J_2 = Q_1Q_0$, $K_2 = Q_1'Q_0'$, $J_1 = Q_0$, $K_1 = Q_1Q_0'$, $J_0 = Q_2'$, $K_0 = Q_2Q_1$.",
              "Check: walk the start — from 000, $J_0 = Q_2' = 1$ and $K_0 = Q_2Q_1 = 0$ flip Q0 while all higher bits hold — 001; the engine confirms the full 6/6 walk around the cycle.",
              "Now, audit the unused states. From 010: $J_0 = 1$ flips Q0 and $K_1 = Q_1Q_0' = 1$ clears Q1 — 010 → 001. From 101: $J_1 = Q_0 = 1$ sets Q1 — 101 → 111. Both re-enter the main cycle in one pulse, and the lockout census confirms all 8 states step into the cycle within one pulse: no closed invalid loop exists.",
              "Then, price it: the six functions cost 10 literals ($J_2$: 2, $K_2$: 2, $J_1$: 1, $K_1$: 2, $J_0$: 1, $K_0$: 2) and every input is a raw flip-flop output or its complement — zero external inverters.",
              "Hence: the JK don't-cares earn their keep — the D route ($D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0$, $D_1 = Q_0$, $D_0 = Q_1'Q_0 + Q_2'Q_1 + Q_2'Q_0'$) walks the same cycle and self-corrects identically but costs 13 literals: a three-literal win for JK, the honest comparison rather than a superstition.",
            ],
            answer: "The six JK equations above — 10 literals, zero external inverters, self-correcting from both unused states in one pulse; the D route matches the behavior at 13.",
            figures: [
              {
                caption: "The design pipeline as this solution walked it: specification → state diagram → state table → excitation table → maps → logic diagram, with the audit arrow from the drawn circuit back to the unused states — and the dashed return to the maps if the audit finds a closed invalid loop.",
                svg: dld6RPipelineSvg(),
              },
            ],
          },
          {
            q: "Retention engineering. The unit's schedule rates the 8-route conversion census and the 15/10/13 pricing table as forgettables, and the double-1 detector table and the reflected-Gray cycle as keepers. Justify each rating, then design the seven-day schedule that keeps all four alive.",
            solution: [
              "Take: the rating question is not difficulty. It is what re-learning costs, and what losing it costs. Conversions and pricing are reference craft: fixed, look-up-able results, re-derivable in minutes from the census's two moves (gate by $Q$, feed the XOR), or from simply trying the codes and counting literals.",
              "So, the forgettables are drilled, not trusted: re-derive two conversion routes and one pricing row at day 1, again at day 3, and once more at day 7 — three drillings spaced across the week.",
              "Now, the detector table and the Gray cycle are structural thinking. They carry the unit's real gains: a state equation is a register transfer wearing a state-table costume, and a don't-care is a lockout decision. The trap cover 010 → 101 → 010 proves it — the machine that resolves its two don't-cares into each other traps itself in a closed invalid 2-cycle forever.",
              "Check: keepers are not drilled; they are tested cold, once, at day 7 — from a blank page. Walk the detector through the input $0,1,1,0,1,1,1$ and expect states 00 00 01 11 00 01 11 11 with outputs $0,0,1,0,0,1,1$. Walk the cycle 000→001→011→111→110→100→000 and expect the one-pulse corrections 010→001 and 101→111.",
              "Hence: a failed cold test demotes the keeper — move it into the day-1/3/7 drill rotation and re-test it a week later. The card below is the whole policy: two forgettables drilled at days 1, 3 and 7; two keepers cold-tested once at day 7.",
            ],
            answer: "Drill the census and the pricing table on days 1, 3 and 7; cold-test the detector and the cycle once on day 7; demote any keeper that fails the cold test.",
            figures: [
              {
                caption: "The retention schedule card as designed in this solution: the conversion census and the pricing table drilled at the day-1, day-3 and day-7 marks; the detector table and the reflected-Gray cycle cold-tested once, at day 7.",
                svg: dld6RScheduleSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 6.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson6R: Lesson = {
  id: 'dld-unit-6-completion-review',
  number: '6.R',
  title: 'Unit 6 Completion Review',
  concepts: ['the unit census: five seats, five engine-verified flagships', 'the concept map: latch to characteristic table to state equation to design pipeline', 'the XOR bloodline from 4.5 through the checkerboard to the reflected-Gray cycle', 'the don′t-care craft across 3.4, unused codes and unused states', 'the self-test ladder: L1 recall, L2 combine, L3 synthesize', 'the spaced-repetition schedule: two forgettables against two keepers', 'the doorstep to registers, counters and the memory unit'],
  objectives: ['say the unit census from memory and match each flagship to its engine verdict', 'walk the concept map edge by edge and name what each edge carries', 'take the ten-question self-test cold and grade yourself against the pinned witnesses', 'schedule the week: drill the conversion census and the pricing table, keep the detector and the Gray cycle'],
  prerequisites: ['dld-flip-flops-triggering', 'dld-analysis-sequential-circuits', 'dld-state-reduction-assignment', 'dld-counter-design-procedure'],
  sources: ['cs-dld-mano-ch6', 'cs-dld-nptel-seq'],
  blocks: [...blocks6Ra, ...blocks6Rb, ...blocks6Rc],
}
