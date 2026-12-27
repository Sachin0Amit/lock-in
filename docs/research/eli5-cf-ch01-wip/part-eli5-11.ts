import type { Lesson } from '../../src/data/library/types'

function iposCycleSvg(): string {
  // the I→P→O→S wheel: four stage nodes at 90° spacing on one circle, the
  // connecting arcs trimmed so each arrowhead rides cleanly between nodes,
  // one concrete everyday example (the cooking run) riding each stage.
  const CX = 360, CY = 238, R = 146, NODE_R = 54, H = 470
  const stages = [
    { name: 'INPUT', deg: -90, fill: '#2563eb', ex1: 'reading the', ex2: 'recipe' },
    { name: 'PROCESSING', deg: 0, fill: '#059669', ex1: 'cooking the', ex2: 'dish' },
    { name: 'OUTPUT', deg: 90, fill: '#7c3aed', ex1: 'plating it', ex2: 'up' },
    { name: 'STORAGE', deg: 180, fill: '#d97706', ex1: 'leftovers in', ex2: 'the fridge' },
  ]
  const pt = (deg: number): [number, number] => {
    const t = (deg * Math.PI) / 180
    return [+(CX + R * Math.cos(t)).toFixed(1), +(CY + R * Math.sin(t)).toFixed(1)]
  }
  const tri = (tip: [number, number], dir: [number, number], fill: string, size = 9): string => {
    const len = Math.hypot(dir[0], dir[1]) || 1
    const ux = dir[0] / len, uy = dir[1] / len
    const px = -uy, py = ux
    const bx = tip[0] - ux * size, by = tip[1] - uy * size
    return `<path d="M ${tip[0]} ${tip[1]} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  let arcs = ''
  const TRIM = 24
  stages.forEach((s, i) => {
    const a1 = s.deg + TRIM, a2 = s.deg + 90 - TRIM
    const p1 = pt(a1), p2 = pt(a2)
    const t2 = (a2 * Math.PI) / 180
    arcs += `<path d="M ${p1[0]} ${p1[1]} A ${R} ${R} 0 0 1 ${p2[0]} ${p2[1]}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
    arcs += tri(p2, [-Math.sin(t2), Math.cos(t2)], '#7c3aed')
  })
  let nodes = ''
  stages.forEach((s) => {
    const [nx, ny] = pt(s.deg)
    nodes += `<circle cx="${nx}" cy="${ny}" r="${NODE_R}" fill="${s.fill}" stroke="#1e293b" stroke-width="1.6"/>`
    nodes += `<text x="${nx}" y="${+(ny - 10).toFixed(1)}" font-size="12.5" font-weight="700" fill="#ffffff" text-anchor="middle">${s.name}</text>`
    nodes += `<text x="${nx}" y="${+(ny + 8).toFixed(1)}" font-size="9.5" font-weight="600" fill="#ffffff" text-anchor="middle">${s.ex1}</text>`
    nodes += `<text x="${nx}" y="${+(ny + 21).toFixed(1)}" font-size="9.5" font-weight="600" fill="#ffffff" text-anchor="middle">${s.ex2}</text>`
  })
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The information processing cycle drawn as a wheel with four stage nodes at the top, right, bottom and left, joined clockwise by orange arrows. Each node carries its stage name and one everyday example of a cooking run: INPUT at the top, reading the recipe; PROCESSING at the right, cooking the dish; OUTPUT at the bottom, plating it up; STORAGE at the left, the leftovers in the fridge. The wheel centre reads the information processing cycle, I to P to O to S, the same four beats every run. The footer states that input puts data in, processing makes meaning, output hands it out and storage keeps it for later — and stored results can be input again.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the information processing cycle — one wheel, four beats</text>
  ${arcs}
  ${nodes}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY - 16}" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">the information</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY - 2}" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">processing cycle</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 16}" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">I → P → O → S</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 34}" font-size="9" font-weight="700" text-anchor="middle" fill="#64748b">the same four beats,</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 46}" font-size="9" font-weight="700" text-anchor="middle" fill="#64748b">every run</text>
  <line x1="24" y1="446" x2="696" y2="446" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="462" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">input puts data in · processing makes meaning · output hands it out · storage keeps it for later</text>
</svg>`
}

function vonNeumannSvg(): string {
  // the five-unit block diagram: input and output flanking the CPU boundary
  // (control unit above the ALU inside it), primary memory below, the three
  // buses (address/data/control) as computed vertical channels between CPU
  // and memory, arrows for the input/output data flow.
  const CPU_X0 = 252, CPU_X1 = 468, CPU_Y0 = 56, CPU_Y1 = 232
  const CU_X0 = 268, CU_X1 = 452, CU_Y0 = 84, CU_Y1 = 132
  const ALU_X0 = 268, ALU_X1 = 452, ALU_Y0 = 150, ALU_Y1 = 218
  const IN_X0 = 24, IN_X1 = 180, IO_Y0 = 140, IO_Y1 = 204
  const OUT_X0 = 540, OUT_X1 = 696
  const MEM_X0 = 168, MEM_X1 = 552, MEM_Y0 = 312, MEM_Y1 = 384
  const BUS_X = [284, 360, 436], BUS_Y0 = CPU_Y1, BUS_Y1 = MEM_Y0
  const ARROW_Y = 172
  const H = 436
  const tri = (tipX: number, tipY: number, dx: number, dy: number, fill: string, size = 9): string => {
    const len = Math.hypot(dx, dy) || 1
    const ux = dx / len, uy = dy / len
    const px = -uy, py = ux
    const bx = tipX - ux * size, by = tipY - uy * size
    return `<path d="M ${tipX} ${tipY} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  const busLine = (x: number, color: string, w: number, downOnly: boolean, label: string, labelColor: string): string => {
    const midY = (BUS_Y0 + BUS_Y1) / 2
    let s = `<line x1="${x}" y1="${BUS_Y0}" x2="${x}" y2="${BUS_Y1}" stroke="${color}" stroke-width="${w}"/>`
    s += tri(x, BUS_Y1 - 2, 0, 1, color, 8)
    if (!downOnly) s += tri(x, BUS_Y0 + 2, 0, -1, color, 8)
    s += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x - 10}" y="${midY}" font-size="9.5" font-weight="700" fill="${labelColor}" text-anchor="middle" transform="rotate(-90 ${x - 10} ${midY})">${label}</text>`
    return s
  }
  let buses = ''
  buses += busLine(BUS_X[0], '#2563eb', 1.8, true, 'address bus', '#1e293b')
  buses += busLine(BUS_X[1], '#7c3aed', 2, false, 'data bus', '#7c3aed')
  buses += busLine(BUS_X[2], '#d97706', 1.8, true, 'control bus', '#d97706')
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The von Neumann machine as a block diagram. A dashed green CPU boundary at the centre holds two boxes: the control unit above and the arithmetic and logic unit below. The input unit box sits on the left with an orange arrow labelled data in pointing into the CPU; the output unit box sits on the right with an orange arrow labelled results out from the CPU. Primary memory sits below, joined to the CPU by three vertical bus channels: the green address bus with a downward arrow, the orange data bus with arrows both ways, and the amber control bus with a downward arrow. The footer quotes von Neumann's First Draft of a Report on the EDVAC of 1945 naming the five parts: central arithmetic, central control, memory, input and output.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the von Neumann machine: five units joined by three buses</text>
  <rect x="${CPU_X0}" y="${CPU_Y0}" width="${CPU_X1 - CPU_X0}" height="${CPU_Y1 - CPU_Y0}" rx="10" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="7 4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="74" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">CPU — the central processing unit</text>
  <rect x="${CU_X0}" y="${CU_Y0}" width="${CU_X1 - CU_X0}" height="${CU_Y1 - CU_Y0}" rx="6" fill="#059669"/>
  <text x="360" y="106" font-size="11.5" font-weight="700" text-anchor="middle" fill="#ffffff">CONTROL UNIT</text>
  <text x="360" y="122" font-size="9" font-weight="600" text-anchor="middle" fill="#ffffff">fetch · decode · direct</text>
  <rect x="${ALU_X0}" y="${ALU_Y0}" width="${ALU_X1 - ALU_X0}" height="${ALU_Y1 - ALU_Y0}" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="176" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">ALU</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="196" font-size="9.5" font-weight="700" text-anchor="middle" fill="#64748b">arithmetic and logic unit</text>
  <rect x="${IN_X0}" y="${IO_Y0}" width="${IN_X1 - IN_X0}" height="${IO_Y1 - IO_Y0}" rx="7" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="102" y="168" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">INPUT UNIT</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="102" y="186" font-size="9" font-weight="600" text-anchor="middle" fill="#64748b">keyboard · mouse · sensors</text>
  <rect x="${OUT_X0}" y="${IO_Y0}" width="${OUT_X1 - OUT_X0}" height="${IO_Y1 - IO_Y0}" rx="7" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="618" y="168" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">OUTPUT UNIT</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="618" y="186" font-size="9" font-weight="600" text-anchor="middle" fill="#64748b">screen · printer · speakers</text>
  <line x1="${IN_X1 + 4}" y1="${ARROW_Y}" x2="${CPU_X0 - 8}" y2="${ARROW_Y}" stroke="#7c3aed" stroke-width="2"/>
  ${tri(CPU_X0 - 2, ARROW_Y, 1, 0, '#7c3aed')}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(IN_X1 + CPU_X0) / 2}" y="${ARROW_Y - 12}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#64748b">data in</text>
  <line x1="${CPU_X1 + 4}" y1="${ARROW_Y}" x2="${OUT_X0 - 8}" y2="${ARROW_Y}" stroke="#7c3aed" stroke-width="2"/>
  ${tri(OUT_X0 - 2, ARROW_Y, 1, 0, '#7c3aed')}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(CPU_X1 + OUT_X0) / 2}" y="${ARROW_Y - 12}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#64748b">results out</text>
  ${buses}
  <rect x="${MEM_X0}" y="${MEM_Y0}" width="${MEM_X1 - MEM_X0}" height="${MEM_Y1 - MEM_Y0}" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="340" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">PRIMARY MEMORY</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="362" font-size="9.5" font-weight="600" text-anchor="middle" fill="#64748b">the stored program and its data live here</text>
  <line x1="24" y1="400" x2="696" y2="400" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="416" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">von Neumann, ‘First Draft of a Report on the EDVAC’ (1945): five parts</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="432" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">central arithmetic (the ALU) · central control (the control unit) · memory · input · output</text>
</svg>`
}

function fetchDecodeExecuteSvg(): string {
  // the machine cycle as a clockwise loop of three nodes — FETCH below,
  // DECODE upper-left, EXECUTE upper-right — with the program counter drawn
  // as the moving pointer panel whose address feeds the fetch, and the PC
  // values 100/101/102 of the traced tiny program riding the panel.
  const CX = 232, CY = 204, R = 120, NODE_R = 46, H = 412
  const nodes = [
    { name: 'FETCH', deg: 90, fill: '#2563eb', l1: 'instruction ←', l2: 'memory[PC]' },
    { name: 'DECODE', deg: 210, fill: '#059669', l1: 'which', l2: 'operation?' },
    { name: 'EXECUTE', deg: 330, fill: '#7c3aed', l1: 'ALU, memory,', l2: 'input–output' },
  ]
  const pt = (deg: number): [number, number] => {
    const t = (deg * Math.PI) / 180
    return [+(CX + R * Math.cos(t)).toFixed(1), +(CY + R * Math.sin(t)).toFixed(1)]
  }
  const tri = (tip: [number, number], dir: [number, number], fill: string, size = 9): string => {
    const len = Math.hypot(dir[0], dir[1]) || 1
    const ux = dir[0] / len, uy = dir[1] / len
    const px = -uy, py = ux
    const bx = tip[0] - ux * size, by = tip[1] - uy * size
    return `<path d="M ${tip[0]} ${tip[1]} L ${+(bx + px * size * 0.45).toFixed(1)} ${+(by + py * size * 0.45).toFixed(1)} L ${+(bx - px * size * 0.45).toFixed(1)} ${+(by - py * size * 0.45).toFixed(1)} Z" fill="${fill}"/>`
  }
  let arcs = ''
  const TRIM = 21
  nodes.forEach((n, i) => {
    const a1 = n.deg + TRIM, a2 = n.deg + 120 - TRIM
    const p1 = pt(a1), p2 = pt(a2)
    const t2 = (a2 * Math.PI) / 180
    arcs += `<path d="M ${p1[0]} ${p1[1]} A ${R} ${R} 0 0 1 ${p2[0]} ${p2[1]}" fill="none" stroke="#7c3aed" stroke-width="2"/>`
    arcs += tri(p2, [-Math.sin(t2), Math.cos(t2)], '#7c3aed')
  })
  let nodeMarks = ''
  nodes.forEach((n) => {
    const [nx, ny] = pt(n.deg)
    nodeMarks += `<circle cx="${nx}" cy="${ny}" r="${NODE_R}" fill="${n.fill}" stroke="#1e293b" stroke-width="1.6"/>`
    nodeMarks += `<text x="${nx}" y="${+(ny - 8).toFixed(1)}" font-size="12.5" font-weight="700" fill="#ffffff" text-anchor="middle">${n.name}</text>`
    nodeMarks += `<text x="${nx}" y="${+(ny + 10).toFixed(1)}" font-size="9.5" font-weight="600" fill="#ffffff" text-anchor="middle">${n.l1}</text>`
    nodeMarks += `<text x="${nx}" y="${+(ny + 23).toFixed(1)}" font-size="9.5" font-weight="600" fill="#ffffff" text-anchor="middle">${n.l2}</text>`
  })
  const pcRows = ['PC = 100 → LOAD', 'PC = 101 → ADD', 'PC = 102 → STORE', 'each lap: PC ← PC + 1', 'lap 3 ends: PC = 103']
  const pcPanelY = 84, pcPanelH = 168
  let pcText = `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="106" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">the program counter — the moving pointer</text>`
  pcRows.forEach((row, i) => {
    pcText += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="580" y="${132 + i * 22}" font-size="10" font-weight="700" fill="#1e293b" text-anchor="middle">${row}</text>`
  })
  const fetchPt = pt(90)
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The fetch–decode–execute cycle as a clockwise loop of three circular nodes. FETCH sits at the bottom, labelled instruction left-arrow memory of PC; DECODE sits upper-left, labelled which operation; EXECUTE sits upper-right, labelled ALU, memory, input–output. Orange arrows join the loop. The centre reads the machine cycle, one lap equals one instruction. A cream panel on the right lists the program counter as the moving pointer: PC = 100 to LOAD, PC = 101 to ADD, PC = 102 to STORE, each lap PC left-arrow PC plus one, lap 3 ends at PC = 103 — with a curved orange arrow from the panel into FETCH saying the PC names the address, FETCH reads it. The footer states that the loop never ends on its own, and a halt instruction ends the program like any other.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="26" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">the fetch–decode–execute cycle: the machine’s heartbeat</text>
  ${arcs}
  ${nodeMarks}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY - 4}" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">the machine cycle</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 14}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">one lap =</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 27}" font-size="9.5" font-weight="700" text-anchor="middle" fill="#334155">one instruction</text>
  <rect x="460" y="${pcPanelY}" width="240" height="${pcPanelH}" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>
  ${pcText}
  <path d="M 490 252 Q 440 330 ${fetchPt[0] + NODE_R} ${fetchPt[1]}" fill="none" stroke="#7c3aed" stroke-width="2"/>
  ${tri([fetchPt[0] + NODE_R, fetchPt[1]], [-1, 0], '#7c3aed')}
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="402" y="356" font-size="9.5" font-weight="700" text-anchor="middle" fill="#64748b">the PC names the address; FETCH reads it</text>
  <line x1="24" y1="376" x2="696" y2="376" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="392" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">the loop never ends on its own — nothing inside it says stop</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="408" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">a HALT instruction ends the program — fetched and executed like any other</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* solution figures (v9.0) — compact diagrams for individual exercises */
/* ------------------------------------------------------------------ */

function addressLadderSvg(): string {
  // the doubling ladder of address space: nine rungs from 8 lines (256
  // locations) to 16 lines (65,536), the 12-line rung highlighted as the
  // 4,096-location = 4 KB exactly rung of the L3 question.
  const X0 = 110, BAR_UNIT = 54, Y0 = 54, STEP = 27, BAR_H = 18, H = 310
  const rows = [
    { n: 8, v: '256' }, { n: 9, v: '512' }, { n: 10, v: '1,024' }, { n: 11, v: '2,048' },
    { n: 12, v: '4,096 — 4 KB exactly ✓', hot: true }, { n: 13, v: '8,192' }, { n: 14, v: '16,384' },
    { n: 15, v: '32,768' }, { n: 16, v: '65,536' },
  ]
  let bars = ''
  rows.forEach((row, k) => {
    const y = Y0 + k * STEP
    const w = (row.n - 7) * BAR_UNIT
    const fill = row.hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = row.hot ? '#7c3aed' : '#2563eb'
    const sw = row.hot ? 2 : 1.4
    const valueColor = row.hot ? '#7c3aed' : '#1e293b'
    const valueWeight = row.hot ? '800' : '700'
    const valueSize = row.hot ? 10.5 : 10
    bars += `<rect x="${X0}" y="${y}" width="${w}" height="${BAR_H}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="100" y="${y + 14}" font-size="10" font-weight="700" fill="#334155" text-anchor="end">n = ${row.n}</text>`
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${X0 + w + 8}" y="${y + 14}" font-size="${valueSize}" font-weight="${valueWeight}" fill="${valueColor}">${row.v}</text>`
  })
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The doubling ladder of address space: nine bars, one per address-line count from eight to sixteen, each bar one step wider than the last because every added address line doubles the reach. The values run 256, 512, 1,024, 2,048, 4,096, 8,192, 16,384, 32,768 and 65,536. The twelve-line rung is highlighted in orange as 4,096 locations — 4 KB exactly, this solution's answer. The footer notes that one more line means twice the space, so climbing from eight to sixteen lines multiplies the reach by 2 to the 8, that is by 256.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the doubling ladder: every added address line doubles the reach</text>
  ${bars}
  <line x1="24" y1="288" x2="696" y2="288" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="302" font-size="10" font-weight="700" text-anchor="middle" fill="#64748b">one more line, twice the space: climbing from 8 to 16 lines multiplies the reach by 2⁸ = 256</text>
</svg>`
}

function iposTraceStripSvg(): string {
  // one mark-list run as a four-panel IPOS strip: the marks in, the computed
  // summary (sum 332, average 66.4, highest 91), the summary out, the file
  // saved — orange arrows carrying the run left to right.
  const PW = 150, GAP = 26, X0 = 21, PY0 = 60, HEAD_H = 28, BODY_H = 108, H = 250
  const panels = [
    { name: 'INPUT', fill: '#2563eb', lines: ['the marks typed in:', '62 · 48 · 91 · 77 · 54', '(data, no meaning yet)'] },
    { name: 'PROCESSING', fill: '#059669', lines: ['sum 62+48+91+77+54', '= 332; ÷ 5 → 66.4', 'highest 91 · count 5'] },
    { name: 'OUTPUT', fill: '#7c3aed', lines: ['the summary shown:', 'average 66.4', 'highest 91 · count 5'] },
    { name: 'STORAGE', fill: '#d97706', lines: ['the class file saved', 'kept as the input', 'of next term’s run'] },
  ]
  let body = ''
  panels.forEach((p, i) => {
    const x = X0 + i * (PW + GAP)
    const midY = PY0 + HEAD_H + BODY_H / 2
    body += `<rect x="${x}" y="${PY0}" width="${PW}" height="${HEAD_H + BODY_H}" rx="8" fill="#e2e8f0" stroke="${p.fill}" stroke-width="1.8"/>`
    body += `<rect x="${x}" y="${PY0}" width="${PW}" height="${HEAD_H}" rx="8" fill="${p.fill}"/>`
    body += `<rect x="${x}" y="${PY0 + HEAD_H - 6}" width="${PW}" height="6" fill="${p.fill}"/>`
    body += `<text x="${x + PW / 2}" y="${PY0 + 14}" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle">${p.name}</text>`
    p.lines.forEach((ln, j) => {
      body += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + PW / 2}" y="${PY0 + HEAD_H + 26 + j * 18}" font-size="9.5" font-weight="600" fill="#1e293b" text-anchor="middle">${ln}</text>`
    })
    if (i < panels.length - 1) {
      const ax0 = x + PW + 3, ax1 = x + PW + GAP - 3
      body += `<line x1="${ax0}" y1="${midY}" x2="${ax1 - 7}" y2="${midY}" stroke="#7c3aed" stroke-width="2"/>`
      body += `<path d="M ${ax1} ${midY} L ${ax1 - 8} ${midY - 5} L ${ax1 - 8} ${midY + 5} Z" fill="#7c3aed"/>`
    }
  })
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One mark-list run riding the four stages of the information processing cycle as a left-to-right strip of four panels joined by orange arrows. INPUT: the marks typed in, 62, 48, 91, 77, 54 — data with no meaning yet. PROCESSING: the sum 62 plus 48 plus 91 plus 77 plus 54 equals 332, divided by 5 gives 66.4, with highest 91 and count 5. OUTPUT: the summary shown — average 66.4, highest 91, count 5. STORAGE: the class file saved, kept as the input of next term's run. The footer reads data in, meaning out, kept for later.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">one mark-list run riding the four stages</text>
  ${body}
  <line x1="24" y1="228" x2="696" y2="228" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="244" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">data in → meaning out → kept for later: the same run of Illustration 1, stage by stage</text>
</svg>`
}

function wordOnBusSvg(): string {
  // one word riding eight byte lanes above; the 1 KB buffer bar below with
  // the first word's slot marked; the 1,024 ÷ 8 = 128 census as the footer.
  const CELL_W = 54, CELL_H = 34, CELLS = 8, X0 = 140, Y0 = 56, H = 240
  const BUF_X0 = 84, BUF_W = 552, BUF_Y0 = 156, BUF_H = 32
  let cells = ''
  for (let i = 0; i < CELLS; i++) {
    const x = X0 + i * CELL_W
    cells += `<rect x="${x}" y="${Y0}" width="${CELL_W}" height="${CELL_H}" fill="${i % 2 === 0 ? '#e2e8f0' : '#e2e8f0'}" stroke="#2563eb" stroke-width="1.4"/>`
    cells += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x + CELL_W / 2}" y="${Y0 + 21}" font-size="9" font-weight="700" fill="#1e293b" text-anchor="middle">byte ${i}</text>`
  }
  const wordX0 = X0, wordX1 = X0 + CELLS * CELL_W
  const bufMid = BUF_X0 + BUF_W / 2
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The word on the bus: above, one 64-bit word drawn as eight byte cells, byte zero through byte seven, riding the bus together with the bracket label the word — 64 bits moved in one move. Below, a long teal-stroked bar labelled the 1 KB buffer equals 1,024 bytes, with an orange arrow from the word down to the buffer's first slot. The footer computes the census: 1,024 bytes divided by 8 bytes per word equals 128 words — the buffer fills exactly.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="22" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the word on the bus: how many words fill the 1 KB buffer</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="40" font-size="10.5" font-weight="700" text-anchor="middle" fill="#334155">one word = 8 bytes = 64 bits riding together</text>
  ${cells}
  <line x1="${wordX0}" y1="${Y0 + CELL_H + 10}" x2="${wordX1}" y2="${Y0 + CELL_H + 10}" stroke="#d97706" stroke-width="1.7"/>
  <line x1="${wordX0}" y1="${Y0 + CELL_H + 10}" x2="${wordX0}" y2="${Y0 + CELL_H + 2}" stroke="#d97706" stroke-width="1.7"/>
  <line x1="${wordX1}" y1="${Y0 + CELL_H + 10}" x2="${wordX1}" y2="${Y0 + CELL_H + 2}" stroke="#d97706" stroke-width="1.7"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="${Y0 + CELL_H + 26}" font-size="10" font-weight="700" text-anchor="middle" fill="#1e293b">the word — 64 bits moved in one move</text>
  <line x1="360" y1="${Y0 + CELL_H + 34}" x2="360" y2="${BUF_Y0 - 6}" stroke="#7c3aed" stroke-width="2"/>
  <path d="M 360 ${BUF_Y0} L 354 ${BUF_Y0 - 9} L 366 ${BUF_Y0 - 9} Z" fill="#7c3aed"/>
  <rect x="${BUF_X0}" y="${BUF_Y0}" width="${BUF_W}" height="${BUF_H}" rx="7" fill="#e2e8f0" stroke="#059669" stroke-width="2"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bufMid}" y="${BUF_Y0 + 21}" font-size="10.5" font-weight="700" text-anchor="middle" fill="#1e293b">the 1 KB buffer = 1,024 bytes — the first of 128 words marked</text>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="222" font-size="11" font-weight="700" text-anchor="middle" fill="#1e293b">1,024 bytes ÷ 8 bytes per word = 128 words — the buffer fills exactly</text>
</svg>`
}

function clockLadderSvg(): string {
  // the cycle-time ladder: four rungs at 4.77 MHz / 1 GHz / 2 GHz / 3 GHz with
  // T = 1/f computed for each (209.6 ns, 1 ns, 0.5 ns, 0.333 ns), bar widths
  // on a square-root scale so the nanosecond rungs stay visible.
  const X0 = 180, SCALE = 28, Y0 = 66, STEP = 44, BAR_H = 14, H = 250
  const rows = [
    { f: 'f = 4.77 MHz', t: 209.6440, v: 'T ≈ 209.6 ns', sub: 'the IBM PC 5150’s 8088, 12 August 1981' },
    { f: 'f = 1 GHz', t: 1, v: 'T = 1 ns' },
    { f: 'f = 2 GHz', t: 0.5, v: 'T = 0.5 ns', hot: true },
    { f: 'f = 3 GHz', t: 0.3333, v: 'T ≈ 0.333 ns' },
  ]
  let bars = ''
  rows.forEach((row, i) => {
    const y = Y0 + i * STEP
    const w = Math.round(SCALE * Math.sqrt(row.t))
    const fill = row.hot ? '#e2e8f0' : '#e2e8f0'
    const stroke = row.hot ? '#7c3aed' : '#2563eb'
    const sw = row.hot ? 2 : 1.4
    const vColor = row.hot ? '#7c3aed' : '#1e293b'
    const vWeight = row.hot ? '800' : '700'
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="36" y="${y + 12}" font-size="11" font-weight="700" fill="#1e293b">${row.f}</text>`
    if (row.sub) bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="36" y="${y + 26}" font-size="9" font-weight="600" fill="#64748b">${row.sub}</text>`
    bars += `<rect x="${X0}" y="${y}" width="${w}" height="${BAR_H}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
    bars += `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${X0 + w + 8}" y="${y + 12}" font-size="10.5" font-weight="${vWeight}" fill="${vColor}">${row.v}</text>`
  })
  return `<svg viewBox="0 0 720 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The cycle-time ladder: four rungs, one per clock rate, with bar widths on a square-root scale so the nanosecond rungs stay visible. At 4.77 MHz, the IBM PC 5150's 8088 of 12 August 1981, the cycle time is about 209.6 nanoseconds, the longest bar. At 1 GHz, one nanosecond. At 2 GHz, highlighted in orange as this solution's answer, half a nanosecond. At 3 GHz, about 0.333 nanoseconds. The footer states that the law itself is linear — double the clock rate, halve the cycle time.">
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="24" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">the cycle-time ladder: T = 1/f at four clock rates</text>
  ${bars}
  <line x1="24" y1="230" x2="696" y2="230" stroke="#94a3b8" stroke-width="1.4"/>
  <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="360" y="244" font-size="9.5" font-weight="700" text-anchor="middle" fill="#64748b">bar widths on a square-root scale — otherwise the nanosecond bars would vanish; the law is linear: double f, halve T</text>
</svg>`
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

const lesson11: Lesson = {
  id: 'cf-the-basic-structure-and-operation-of-the-computer',
  number: '1.1',
  title: 'The Basic Structure and Operation of the Computer',
  concepts: [
    'the information processing cycle: input, processing, output, storage',
    'the five functional units of the von Neumann machine',
    'the stored-program concept: instructions are data',
    'the fetch–decode–execute cycle',
    'clock rate and cycle time',
    'word size and the bus',
    'address space: two to the power of the address lines',
  ],
  objectives: [
    'By the end of this lesson you can draw the information processing cycle and say its four stages in order, like naming the four beats of a song.',
    'By the end of this lesson you can tell data from information — and show a mark list to prove it.',
    'By the end of this lesson you can name the five parts of the von Neumann machine and say what each part does.',
    'By the end of this lesson you can explain the stored-program concept — the one idea that lets one box become a new machine overnight.',
    'By the end of this lesson you can walk a three-instruction program around the fetch–decode–execute loop, reading the program counter at every lap.',
    'By the end of this lesson you can turn a clock rate into a cycle time, and a count of address lines into an address space.',
  ],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------------- opening ----------------
    { kind: 'para', text: 'Try a tiny game. Press $62 + 48$ on a pocket calculator. It says $110$. Now feed $62 + 48$ to a machine as big as a whole room. It says $110$ too. Same answer. So why does nobody call the calculator a computer? And why did the whole world call the giant one a computer? The giant was **ENIAC**. It was shown to the world on 14 February 1946. The answer is not speed. It is not size either. It is the way the machine is **built** — its structure: five working parts, four working stages, and one quiet idea, the stored program, that lets the same box become a different machine overnight. This lesson names the parts. It follows one little program through them, step by step. Then it measures the machine — clock, word, bus and address space. And it answers the chapter’s honest question: how does a box of switches come to seem thoughtful?' },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-1-1-structure.webp', alt: 'A desktop computer on a wooden desk: a tower, a screen, a keyboard and a mouse.', caption: 'Here is the machine this book takes apart. A plain desk scene: tower, screen, keyboard and mouse. Five little teams of working parts hide inside this ordinary picture. The whole of chapter 1 is the act of naming them, one by one.' },

    // ---------------- data and information ----------------
    { kind: 'heading', text: 'Data and Information' },
    { kind: 'para', text: 'Start with the field’s very first idea, because every other idea in this book stands on it. Picture a teacher typing marks into a mark list. That is one kind of thing. Now picture the class average printed at the end of the term. That is another kind of thing. The field gave the two things names: **data** and **information**.' },
    { kind: 'callout', tone: 'definition', title: 'Data and information', text: 'Data is said to be the raw, unorganised facts and figures a machine is given — numbers, characters, readings — if no interpretation has yet been attached to them. Information is said to be data that has been processed into a form that carries meaning for a reader. In five-year-old words: data is a pile of puzzle pieces; information is the finished picture. Data is what goes in, information is what comes out, and the machine’s whole job is the crossing between them.' },
    { kind: 'para', text: 'Let us look at that crossing slowly, because the two words are loose in everyday chat and exact in this field. Watch five marks in a list: $62$, $48$, $91$, $77$, $54$. Each one is a fact about one student. But the list as a whole says nothing yet. That is data. Now the machine reports *average $66.4$, highest $91$*. The same five facts have become information — words with meaning that a decision could rest on. And notice what the machine did **not** do. It added no meaning by magic. It applied a process, chosen by a person, to data chosen by a person. That is the whole trick. Really.' },
    { kind: 'example', title: 'Here is a game with five marks: turn the raw list $62, 48, 91, 77, 54$ into the class summary — count, sum, average, highest and lowest.', steps: [
      'Take the raw list: $62,\\ 48,\\ 91,\\ 77,\\ 54$ — five marks, no meaning attached yet. That is data.',
      'Check the count: $5$ marks sit in the list.',
      'Now, add them all up: $62 + 48 + 91 + 77 + 54 = 332$.',
      'So, the average is $332 \\div 5 = 66.4$.',
      'Scan for the top and the bottom: highest $91$, lowest $48$ — and $91 - 66.4 = 24.6$ above the average.',
      'Hence, the summary — count $5$, sum $332$, average $66.4$, highest $91$, lowest $48$ — is information: meaning added by a chosen process.',
    ] },

    // ---------------- the information processing cycle ----------------
    { kind: 'heading', text: 'The Information Processing Cycle' },
    { kind: 'para', text: 'Every computer run follows one rhythm with four beats. A tiny mark-list summary follows it. A giant national weather forecast follows it too. The rhythm is old — old enough to be folklore. It is also exact — exact enough to be a fixed examination favourite.' },
    { kind: 'callout', tone: 'definition', title: 'The information processing cycle', text: 'The information processing cycle is said to be the four-stage rhythm of every computer run — input, then processing, then output, then storage — the stages joined into a loop, since stored results can be taken as input again. In five-year-old words: the machine takes data in, makes meaning from it, hands the meaning out, and keeps what it earned for later — and what it kept can go in again tomorrow. Every run can be written $I \\to P \\to O \\to S$: data in, meaning out, kept for later, ready to return.' },
    { kind: 'figure', caption: 'The cycle drawn as a wheel and told in a kitchen: input reads the recipe at the top, processing cooks the dish at the right, output plates it up below, storage keeps the leftovers at the left — one everyday example riding every stage, the four beats every run follows.', svg: iposCycleSvg() },
    { kind: 'para', text: 'Read the wheel from the top, like reading a clock. **Input** is the machine taking data in. For the cook, that is reading the recipe and laying out the ingredients. For the computer, it is the keyboard, mouse, touchscreen and sensors. **Processing** is the change itself. In the kitchen, whisking and heating turn ingredients into a dish. In the machine, calculating and comparing turn data into information. **Output** hands the finished result out. The cook sets the plated dish on the table; the machine shows the summary on the screen. **Storage** keeps earned results for later. The cook boxes the leftovers in the fridge; the machine holds data and programs in memory. And the wheel closes: what storage keeps can become what input takes again. Tomorrow’s reheated dinner is tonight’s leftovers, re-entering the cycle.' },
    { kind: 'table', caption: 'The four stages told twice: once in a cooking run, once in the computer parts that carry each stage.', head: ['Stage', 'In the kitchen', 'In the computer'], rows: [
      ['Input', 'reading the recipe; laying out the ingredients', 'the input unit — keyboard, mouse, sensors'],
      ['Processing', 'whisking, heating, tasting', 'the CPU — control unit + ALU work on the data'],
      ['Output', 'plating and serving the dish', 'the output unit — screen, printer, speakers'],
      ['Storage', 'the leftovers boxed in the fridge', 'primary memory — data and programs held for reuse'],
    ] },
    { kind: 'para', text: 'Look at the table’s two columns. They tell one story at two sizes. That is why the cycle is drawn before the machine: the four stages are fixed, and the parts that carry them can be anything at all. A thermostat runs them. A phone runs them. A whole data-centre rack runs them. Same four beats, every time. Hence the field’s first definition: a computer is said to be a machine that carries out the information processing cycle on data, under the direction of a stored program.' },
    { kind: 'example', title: 'The same mark list, a new question: which of $62, 48, 91, 77, 54$ climb over the pass mark of $60$?', steps: [
      'Take the pass mark: $60$.',
      'Hold each mark up against it: $62 \\ge 60$ passes; $48$ falls short; $91$ passes; $77$ passes; $54$ falls short.',
      'So, the pass census: $3$ pass and $2$ fall short — the weakest is $48$, and even $54$ missed by $6$.',
      'Hence, same data, different processing, different information. The first Illustration returned an average; this run returned a pass census. The marks never changed. The process did.',
    ] },
    { kind: 'para', text: 'For example, sort these everyday acts onto the stages. The test is always what the act *does*, never where it happens:' },
    { kind: 'list', marker: 'roman', items: [
      'a nurse reads a thermometer and writes the reading on a chart — input: a fact crossing into the record;',
      'the nurse works out the day’s highest and lowest readings from the chart — processing: given facts transformed;',
      'the doctor tells the family the fever has broken — output: a result handed out;',
      'the chart is filed in the patient’s folder — storage: an earned result kept for reuse.',
    ] },
    { kind: 'terms', items: [
      { term: 'Data', def: 'Data is the raw, unorganised facts and figures a machine is given — numbers, characters, readings — before any processing has attached meaning to them.' },
      { term: 'Information', def: 'Information is data that has been worked on until it carries meaning for a reader.' },
      { term: 'Information processing cycle', def: 'The information processing cycle is the four-stage rhythm of every computer run — input, processing, output, storage — with stored results free to become input again.' },
      { term: 'Program', def: 'A program is a list of instructions that tells the machine, step by step, what to do with the data.' },
    ] },

    // ---------------- the five functional units ----------------
    { kind: 'heading', text: 'The Five Functional Units' },
    { kind: 'para', text: 'The cycle names four stages. The machine that runs it has five parts — a census more than seventy years old, with a name attached. In the drawing below, two of the five parts live together inside the **central processing unit (CPU)**, the machine’s busy brain box. Inside it, the control unit and the arithmetic and logic unit work as a pair: one directs, one computes. Around them sit primary memory, the input unit and the output unit. Shared roadways join all the parts, and the roadways are called **buses** — three kinds of bus deserve naming here.' },
    { kind: 'callout', tone: 'historical', title: 'The 1945 report that named the parts', text: 'In 1945 a mathematician named John von Neumann wrote ‘First Draft of a Report on the EDVAC’. It was a report about a machine then being designed at the University of Pennsylvania’s Moore School. One page of that report drew the parts of a computer — and machines have kept that shape ever since. The page named five parts: central arithmetic (today’s arithmetic and logic unit, the ALU), central control (today’s control unit), memory, input and output. Five parts, one page, every machine since. The layout is now called the von Neumann architecture.' },
    { kind: 'figure', caption: 'The von Neumann machine, drawn as boxes and roads: the input and output units flank the CPU boundary, with the control unit directing above and the ALU computing below, and primary memory underneath — the three buses join them: the address bus names where, the data bus carries what, both ways, the control bus commands when; every arrow is a little road that bits run along.', svg: vonNeumannSvg() },
    { kind: 'callout', tone: 'definition', title: 'The arithmetic and logic unit (ALU)', text: 'The arithmetic and logic unit (ALU) is said to be the functional unit whose circuits perform the machine’s arithmetic — adding, subtracting, multiplying, dividing — and its logic, the comparisons. In five-year-old words: the ALU is the adding-and-comparing part, the machine’s little adding machine. It is where $62 + 48 + 91 + 77 + 54 = 332$ physically happens.' },
    { kind: 'callout', tone: 'definition', title: 'The control unit', text: 'The control unit is said to be the functional unit that fetches each instruction, decodes it, and directs the other units to carry it out — the manager that never computes. In five-year-old words: the control unit is the teacher of the machine. It hands out every job, one at a time, and never does the sums itself.' },
    { kind: 'callout', tone: 'definition', title: 'Primary memory', text: 'Primary memory is said to be the functional unit that holds the running program and its data while the machine works — the one memory the stored-program concept made central. In five-year-old words: primary memory is the machine’s working desk. Everything the machine is using right now lies on that desk.' },
    { kind: 'callout', tone: 'definition', title: 'The input unit', text: 'The input unit is said to be the functional unit that carries data from the outside world into the machine — keyboard, mouse, touchscreen, sensors. In five-year-old words: the input unit is the machine’s front door, and data always walks in through it.' },
    { kind: 'callout', tone: 'definition', title: 'The output unit', text: 'The output unit is said to be the functional unit that carries finished results from the machine out to the human — screen, printer, speakers. In five-year-old words: the output unit is the machine’s back door, and finished work always walks out through it.' },
    { kind: 'callout', tone: 'definition', title: 'The bus', text: 'A bus is said to be a shared set of lines that carries bits between the functional units — the address bus naming *where*, the data bus carrying *what*, the control bus commanding *when*. In five-year-old words: a bus is the machine’s public road, and any unit may put bits on it, under the control unit’s direction.' },
    { kind: 'para', text: 'For example, walk the whole mark-list program of Illustration 1 through the five units. One program, five doors, every door used:' },
    { kind: 'list', marker: 'roman', items: [
      'the input unit: the teacher types the five marks $62$, $48$, $91$, $77$, $54$ — data crosses the boundary in;',
      'primary memory: the marks and the averaging program sit there together, side by side;',
      'the control unit: it fetches the program’s instructions one at a time and decodes each one;',
      'the arithmetic and logic unit: its circuits do the arithmetic — $62 + 48 + 91 + 77 + 54 = 332$, then $332 \\div 5 = 66.4$;',
      'the output unit: it shows the summary — count $5$, average $66.4$, highest $91$ — while storage, riding on primary memory, keeps the file.',
    ] },
    { kind: 'example', title: 'One instruction’s little trip: walk the instruction *add $62 + 48$* through the five functional units.', steps: [
      'Take the instruction where it sits in memory: add the two held marks $62$ and $48$.',
      'The control unit fetches it, decodes it — an addition — and tells the ALU to do it.',
      'Now, the ALU computes: $62 + 48 = 110$, on data that primary memory supplied and the input unit once took in.',
      'So, primary memory holds the result $110$ where the next instruction can reach it.',
      'Hence, one instruction has touched four of the five units. No unit does another’s job. The output unit joins the moment the $110$ is shown or saved.',
    ] },
    { kind: 'terms', items: [
      { term: 'Central processing unit (CPU)', def: 'The central processing unit (CPU) is the busy box where the control unit and the arithmetic and logic unit work as a pair — the part that runs the program.' },
      { term: 'Arithmetic and logic unit (ALU)', def: 'The arithmetic and logic unit (ALU) is the part whose circuits do the machine’s arithmetic and its comparisons.' },
      { term: 'Control unit', def: 'The control unit fetches instructions, decodes them and directs every other unit — the manager that never computes.' },
      { term: 'Primary memory', def: 'Primary memory is the part that holds the running program and its data — the one memory the stored-program concept made central.' },
      { term: 'Input unit', def: 'The input unit is the part that carries data from the outside world into the machine.' },
      { term: 'Output unit', def: 'The output unit is the part that carries finished results from the machine out to you.' },
      { term: 'Bus', def: 'A bus is a shared set of lines that carries bits between the parts — address, data and control.' },
    ] },

    // ---------------- the stored-program concept ----------------
    { kind: 'heading', text: 'The Stored-Program Concept' },
    { kind: 'callout', tone: 'insight', title: 'The stored-program breakthrough', text: 'ENIAC, shown to the world on 14 February 1946, filled a whole room. It wore 17,468 vacuum tubes. It weighed ~30 tons. It pulled ~150 kW from the wall. And it did 5,000 additions per second of honest arithmetic. But here is the surprise: making ENIAC do a new job meant climbing on it and setting switches and patching cables by hand. A new problem could cost days of re-wiring while the machine just sat idle. Then came UNIVAC I — accepted by the US Census Bureau on 31 March 1951, with ~5,000 vacuum tubes and 16,000 pounds — the first commercial computer. UNIVAC I arrived carrying the fix: instructions kept in memory, read and changed like any other data. The speed race photographs better. The stored program is what made the computer.' },
    { kind: 'callout', tone: 'definition', title: 'The stored-program concept', text: 'The stored-program concept is said to be the design in which a program’s instructions are held in the machine’s memory exactly as data is, fetched and executed one by one under the control unit’s direction. In five-year-old words: a program *is* data. The machine becomes a different machine overnight, just by changing what is written in memory — never by changing the wiring.' },
    { kind: 'derivation', title: 'Why one memory makes re-tasking cheap', statement: 'Picture two ways to build a machine that must serve many jobs in its life. Way one: give each job its own fixed wiring. Way two: keep every job’s instructions in the one shared memory, as data. The claim: way two wins decisively on the cost of changing jobs.', steps: [
      { label: 'Count the jobs', formula: 'J \\text{ jobs over the machine’s life}', explanation: 'Let the machine serve $J$ distinct jobs — payroll this week, mark lists the next — and price each change of job under each design.' },
      { label: 'Price a re-task under separate wiring', formula: '(\\text{re-wiring days}) \\times J', explanation: 'If each job lives in its own wiring, every change of job means a physical re-wiring — panels opened, cables patched by hand — the ENIAC cost, paid $J$ times.' },
      { label: 'Price a re-task under one memory', formula: '(\\text{bit-writing minutes}) \\times J', explanation: 'If every job is just a memory image, every change of job means writing bits — minutes of work, no panels, no cables — and yes, still paid $J$ times.' },
      { label: 'Compare the two bills', formula: '\\text{days} \\;\\gg\\; \\text{minutes}', explanation: 'Now multiply both bills across every job the machine will ever serve. Days against minutes, job after job — that gap is the difference between a one-trick instrument and a general-purpose machine.' },
    ], result: 'Thus, one memory turns $J$ re-taskings from $J$ re-wirings into $J$ bit-writings — the machine becomes general-purpose by changing memory, not hardware.' },
    { kind: 'para', text: 'The price must be named honestly. With instructions and data sharing one memory, every instruction fetch walks the same road as every data read. One road for everything. That crowding is the **von Neumann bottleneck** — and a large share of later engineering exists to relieve it. Imagine one door serving a whole school: everyone has to line up at it. The deeper machinery belongs to chapter 4, ‘Inside the Box’, and the full theory to Computer Organization and Architecture. The honest summary: the stored program bought general-purpose machines at the price of one shared doorway.' },
    { kind: 'example', title: 'ENIAC’s pace: at 5,000 additions per second, how long do 20,000 additions take?', steps: [
      'Take the pinned rate: 5,000 additions per second.',
      'So, the job is 20,000 additions.',
      'Hence, the time is $20{,}000 \\div 5{,}000 = 4$ seconds of arithmetic.',
      'Check the honest side: those 4 seconds are arithmetic only. For ENIAC, the re-wiring between jobs cost whole days. That is why the stored program, not the speed, is remembered as the breakthrough.',
    ] },
    { kind: 'terms', items: [
      { term: 'Stored-program concept', def: 'The stored-program concept is the design that keeps instructions in the same memory as data, fetched and executed one by one.' },
      { term: 'Instruction', def: 'An instruction is one coded direction — add, load, store — kept in memory exactly like a number and fetched exactly like one.' },
    ] },

    // ---------------- the fetch-decode-execute cycle ----------------
    { kind: 'heading', text: 'The Fetch–Decode–Execute Cycle' },
    { kind: 'para', text: 'Power arrives. The clock starts beating. And the machine begins the only dance it knows. The stored program has put instructions in memory. Now something must read them, one at a time, and make things happen. Can you guess who does that? It is the control unit. Its dance has three steps, so fixed that all of computer science draws them as one loop: fetch, decode, execute.' },
    { kind: 'algorithm', title: 'The Fetch–Decode–Execute Cycle', lines: [
      { code: 'repeat forever:', note: 'the machine’s heartbeat — one full lap of this loop is a machine cycle' },
      { code: '  instruction ← memory[PC]', note: 'FETCH — the control unit reads the instruction at the address held in the program counter (PC)' },
      { code: '  decode the instruction', note: 'DECODE — the control unit works out which operation this is and what it needs' },
      { code: '  execute it (ALU, memory, or input–output)', note: 'EXECUTE — the named unit performs the operation: the ALU computes, memory loads or stores, input–output moves data' },
      { code: '  PC ← next address', note: 'the program counter moves on — usually PC ← PC + 1 — so the next lap fetches the next instruction' },
    ], note: 'Why the loop never ends on its own: nothing inside it says stop. The machine has no sense of a finished program. Ending is itself programmed: a halt instruction is fetched and decoded like any other, and executing it stops the laps. Interrupts can also pause the loop between instructions — a story belonging to Operating Systems, the manager layer. A machine that merely loops is dumb. The stored program is what makes the looping purposeful.' },
    { kind: 'figure', caption: 'The fetch–decode–execute loop, drawn as a circle: FETCH reads memory at the address the program counter names, DECODE asks which operation this is, and EXECUTE has the named unit do it — while the program counter walks on, 100 → 101 → 102, across the three laps of the tiny program traced in Illustration 5.', svg: fetchDecodeExecuteSvg() },
    { kind: 'para', text: 'Two small helpers ride the loop. They are called **registers** — tiny pockets inside the control unit, each holding one thing. The **program counter** (PC) is the moving pointer: it holds the address of the next instruction to fetch, and it steps forward — usually by one — at every lap’s end. The **instruction register** holds the instruction being decoded right now. And the loop’s arrows say who works: the control unit fetches, decodes and directs; the ALU, memory or input–output execute. That is the conductor-and-orchestra division, seen in motion.' },
    { kind: 'callout', tone: 'warn', title: 'The machine does not understand', text: 'A caution worth boxing on your very first meeting: the machine never understands the program. Not the marks. Not the average. Not the meaning. It only follows: fetch, decode, execute, repeat — with perfect discipline and zero comprehension. Whatever thoughtfulness you feel at a screen is speed, plus the stored program’s reach, plus the software riding the machine. That is why the software half (lesson 1.3) deserves its own lesson.' },
    { kind: 'para', text: 'Now let us trace the loop on a real — if tiny — program. Three little instructions: load, add, store. They sit in memory at the addresses $100$, $101$ and $102$, and the program counter starts at $100$. It is the smallest program that uses all three stages of the loop honestly. And every number in the trace below is engine-checked.' },
    { kind: 'example', title: 'Trace the three-instruction program (load, add, store) around the fetch–decode–execute cycle, with the program counter starting at $100$.', steps: [
      'Take the program in memory: address $100$ holds load, $101$ holds add, $102$ holds store — and the program counter (PC) starts at $100$.',
      'Lap 1 (PC = 100): FETCH reads address $100$ — a load; DECODE sees it is a load; EXECUTE moves the operand into the ALU’s reach; then PC ← 101.',
      'Lap 2 (PC = 101): FETCH reads address $101$ — an add; DECODE sees an addition; EXECUTE lets the ALU add the second operand; then PC ← 102.',
      'Lap 3 (PC = 102): FETCH reads address $102$ — a store; DECODE sees a store; EXECUTE writes the result back to primary memory; then PC ← 103.',
      'Check the walk’s end: PC = 103 is one address past the last instruction. The next fetch must find a halt there — or another program’s beginning. The loop itself would run on regardless.',
      'Hence, three laps of fetch–decode–execute, the program counter walking $100 \\to 101 \\to 102 \\to 103$, one instruction used up per lap — five units, four stages, three laps: the whole lesson in one little run.',
    ] },
    { kind: 'terms', items: [
      { term: 'Fetch–decode–execute cycle', def: 'The fetch–decode–execute cycle is the machine’s repeating heartbeat — fetch an instruction, decode it, execute it, then advance the program counter.' },
      { term: 'Program counter', def: 'The program counter is the control unit’s register that holds the address of the next instruction to fetch — the loop’s moving pointer.' },
      { term: 'Instruction register', def: 'The instruction register is the control unit’s register that holds the instruction being decoded right now.' },
    ] },

    // ---------------- the measurable machine ----------------
    { kind: 'heading', text: 'The Measurable Machine' },
    { kind: 'para', text: 'Structure is half the machine. Measurement is the other half. The first measuring words all fit in one sitting: the clock, the word, the bus and the address space. One subsection each. One law to use cold. And every approximation is labelled as an approximation — that is a promise.' },
    { kind: 'heading', text: 'Clock Rate and Cycle Time' },
    { kind: 'para', text: 'Deep inside the machine, a little clock pulses. It keeps a steady beat, like a drum setting the tempo of every lap of fetch–decode–execute. How fast the drum beats has a name: the **clock rate**. The wait between two beats has a name too: the **cycle time**. The two are mirror twins — each is one over the other. The law connecting them earns a formal proof below.' },
    { kind: 'callout', tone: 'definition', title: 'Clock rate and cycle time', text: 'The clock rate is said to be the number of pulses the machine’s clock beats per second, measured in hertz — one hertz being one beat per second, so $1$ MHz means $10^{6}$ beats per second and $1$ GHz means $10^{9}$. The cycle time is said to be the time between two consecutive clock pulses, measured in seconds. In five-year-old words: the clock rate counts the drum-beats in one second; the cycle time is how long you wait between two beats. Beats per second on one side, seconds per beat on the other — reciprocals by definition.' },
    { kind: 'derivation', title: 'Why cycle time is one over the clock rate', statement: 'If a machine’s clock beats at a clock rate $f$ — that is, $f$ beats in every second — then the time $T$ between two beats is $1/f$.', steps: [
      { label: 'Count the beats in one second', formula: 'f \\text{ beats in } 1 \\text{ second}', explanation: 'By the definition of clock rate, exactly $f$ pulses arrive in every single second of the machine’s working life.' },
      { label: 'Split the second evenly', formula: 'T \\times f = 1 \\text{ second}', explanation: 'The beats are evenly spaced — that is what a clock *is*. So $f$ equal gaps of length $T$ tile the second exactly.' },
      { label: 'Solve for the gap', formula: 'T = \\frac{1}{f}', explanation: 'Divide both sides by $f$: the length of one gap is the whole second divided by the number of gaps in it.' },
    ], result: 'Thus, $T = \\frac{1}{f}$ — the cycle time in seconds is the reciprocal of the clock rate in hertz, and every doubling of $f$ halves $T$.' },
    { kind: 'equation', latex: 'T = \\frac{1}{f} \\tag{1}', note: 'the cycle-time law: seconds per beat, given beats per second — a 1 GHz clock beats $10^{9}$ times per second, so each beat lasts just $1$ ns.' },
    { kind: 'para', text: 'The law deserves a real witness. Meet the IBM PC 5150 — the machine that put the personal computer on desks. It debuted on 12 August 1981. Its Intel 8088 chip was clocked at 4.77 MHz. It carried 16 KB of RAM. Its starting price was 1,565 US dollars. And why does the 5150 make the arithmetic vivid? Because its clock, by today’s lights, was slow.' },
    { kind: 'equation', latex: 'T(4.77\\ \\mathrm{MHz}) = \\frac{1}{4{,}770{,}000}\\ \\mathrm{s} \\approx 209.6\\ \\mathrm{ns}', note: 'the IBM PC 5150’s beat, computed from the pinned rate — every cycle of the 8088 lasted about 209.6 ns.' },
    { kind: 'example', title: 'The IBM PC’s heartbeat: what cycle time does the 8088’s 4.77 MHz give — and how does it compare with today’s clocks?', steps: [
      'Take the pinned rate: $f = 4.77$ MHz $= 4{,}770{,}000$ beats per second.',
      'So, by the law (1): $T = 1/f = 1 \\div 4{,}770{,}000$ seconds.',
      'Check the conversion: one second is $10^{9}$ ns, so the beat is roughly 209.6 ns — about a fifth of a microsecond.',
      'Now, compare: $1$ GHz gives $T = 1$ ns; $2$ GHz gives $T = 0.5$ ns; and $3$ GHz gives about 0.333 ns.',
      'Hence, the 8088’s beat was roughly 209.6 ns — about 209.6 laps of a 1 GHz machine’s clock fit inside one beat of the 1981 machine.',
    ] },
    { kind: 'para', text: 'Two honest cautions. First: clock rate is tempo, not speed. A machine that finishes more work per beat can beat a faster-clocked machine — that is the point of the first-approximation note below. Second: cycle time is the machine’s pulse, not a program’s duration. One instruction may take several cycles, and the Level 4 exercises price that exactly.' },
    { kind: 'heading', text: 'Word Size' },
    { kind: 'para', text: 'The second measurement answers a question the drawings have been quietly asking: how much data does the machine move in one move? Think of carrying cookies home from the kitchen: you can carry one cookie at a time, or a whole box in one hug. The machine’s answer is its **word** — the fixed-width parcel its registers and buses carry as one unit.' },
    { kind: 'callout', tone: 'definition', title: 'The word', text: 'A word is said to be the machine’s unit of data — the fixed number of bits its registers, buses and memory transfers handle in one move. In five-year-old words: a word is the machine’s cookie box. A 64-bit machine reads, moves and stores in 64-bit words — the word is the parcel, not the cargo.' },
    { kind: 'equation', latex: '\\text{word} = 8\\ \\text{bytes} = 64\\ \\text{bits}', note: 'on a 64-bit machine, one word is eight bytes — and eight bytes is sixty-four bits, because a byte is eight bits.' },
    { kind: 'example', title: 'How many 8-byte words fit in a 1 KB buffer?', steps: [
      'Take the buffer: $1$ KB $= 1{,}024$ bytes — the computing *one K*, met again in the address census below.',
      'So, each word carries $8$ bytes — the 64-bit machine’s parcel.',
      'Hence, $1{,}024 \\div 8 = 128$ words.',
      'Check it both ways: $128 \\times 8 = 1{,}024$ — the buffer is spent exactly, with no remainder left over.',
      'Hence, a 1 KB buffer holds 128 words on a 64-bit machine — a clean division, and a favourite examination exercise for exactly that reason.',
    ] },
    { kind: 'para', text: 'Why does word size matter? It is an honest trade, told in one paragraph. Wider words move more bits per move — more of a number, an instruction, an address at once. The price is more wires and wider registers. Today’s 64-bit machines descend from 8-bit, 16-bit and 32-bit ancestors. And two shelf doorsteps exist because this paragraph is only a subject’s beginning: Digital Logic Design takes the gate-level view of a register; Computer Organization and Architecture owns the width-trade theory.' },
    { kind: 'heading', text: 'Bus Width and Address Space' },
    { kind: 'para', text: 'The third measurement prices the machine’s reach. Picture primary memory as a long street of numbered houses — one house per memory location. The **address bus** is the set of wires carrying the house number of the location being read or written. Now the counting question: how many houses can $n$ wires name? It has the cleanest answer in the whole subject.' },
    { kind: 'callout', tone: 'definition', title: 'The address bus and the address space', text: 'The address bus is said to be the set of lines that carries the address of the memory location being read or written. The address space is said to be the set of locations the address bus can name — $2^{n}$ of them for $n$ address lines. In five-year-old words: the address space is the street the machine can post letters to, and the street doubles in length with every line you add.' },
    { kind: 'derivation', title: 'Why n address lines reach 2ⁿ locations', statement: 'An address bus of $n$ lines — each line held at 0 or 1 — can name exactly $2^{n}$ distinct memory locations.', steps: [
      { label: 'One line, two states', formula: '2^{1} = 2', explanation: 'A single line can read 0 or 1 — two tricks — so a one-line bus names two locations: address 0 and address 1.' },
      { label: 'Each added line doubles', formula: '2,\\ 4,\\ 8,\\ \\ldots,\\ 2^{n}', explanation: 'Add a second line, and each of the first line’s two patterns comes in two versions — 00, 01, 10, 11. The count doubles with every line, because lines are binary digits, and binary digits multiply, never add.' },
      { label: 'Count the patterns', formula: '\\underbrace{2 \\times 2 \\times \\cdots \\times 2}_{n \\text{ factors}} = 2^{n}', explanation: 'The $n$ lines form one $n$-digit binary word. To count the distinct words, multiply the independent choices — one factor of two per line.' },
    ], result: 'Thus, $n$ address lines reach $2^{n}$ locations — the addresses run $0$ through $2^{n} - 1$, and the address space doubles with every line added.' },
    { kind: 'table', caption: 'The address-space census: how far each address bus reaches, computed line by line — one byte per location.', head: ['Address lines $n$', 'Locations $2^{n}$', 'Bytes, one byte per location'], rows: [
      ['$8$', '$2^{8} = 256$', '256 B'],
      ['$10$', '$2^{10} = 1{,}024$', '1 KB — the computing one K'],
      ['$12$', '$2^{12} = 4{,}096$', '4 KB exactly'],
      ['$16$', '$2^{16} = 65{,}536$', '64 KB — the classic 16-bit reach'],
      ['$20$', '$2^{20} = 1{,}048{,}576$', '1 MB'],
      ['$24$', '$2^{24} = 16{,}777{,}216$', '16 MB'],
      ['$32$', '$2^{32} = 4{,}294{,}967{,}296$', '4 GB'],
      ['$64$', '$2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$', '16 EiB — honestly $\\approx 1.8\\times 10^{19}$'],
    ] },
    { kind: 'equation', latex: '2^{10} = 1{,}024', note: 'the computing one K: ‘kilo’ means 1,000 in ordinary life, but one K in computing means $2^{10} = 1{,}024$ — and the binary-prefix ladder (KiB, MiB, GiB, EiB) exists to keep that honesty exact.' },
    { kind: 'para', text: 'Read the census with two disciplines. First, honest prefixes. Because ‘kilo’ properly means 1,000, the exact binary quantities carry their own names: 1,024 bytes is one kibibyte (KiB), the ladder running MiB, GiB up to EiB, with $2^{64}$ bytes being exactly 16 EiB. Second, honest growth. The last row is not a misprint. Sixty-four lines really do reach $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ locations, written honestly as $\\approx 1.8\\times 10^{19}$. Now walk the ladder with your finger. Twelve lines reach 4,096. Twenty reach 1,048,576 — one full MB. Twenty-four reach 16,777,216. Thirty-two reach 4,294,967,296 — 4 GB. The doubling is relentless: a few lines of cheap copper price a machine’s entire reach.' },
    { kind: 'example', title: 'A 16-line address bus: how many locations can it name — and how long is that street?', steps: [
      'Take the rule: $n$ lines reach $2^{n}$ locations.',
      'So, with $n = 16$: $2^{16} = 65{,}536$ locations.',
      'Check the size in bytes: one byte per location gives $65{,}536$ bytes $= 64 \\times 1{,}024 = 64$ KB — the classic reach of a 16-bit machine.',
      'Hence, the 16-line bus names 65,536 locations — a 64 KB street. And four more lines would multiply the street by sixteen, to $2^{20} = 1{,}048{,}576$: one full MB.',
    ] },
    { kind: 'callout', tone: 'insight', title: 'The first approximation, honestly labelled', text: 'Here is the formula newcomers misuse most: performance $\\approx f \\times \\text{IPC}$. IPC means instructions per cycle — how many instructions the machine finishes per clock beat, on average. It is a first approximation, and saying so is not hedging. Taken together, $f$ and IPC still do not capture cache misses, memory waits, branch mispredictions, or the drag of the von Neumann bottleneck. Two machines with equal $f \\times \\text{IPC}$ can still finish the same job at different times. Treat $f \\times \\text{IPC}$ as a ballpark for thinking about machines in the large — never as a measurement of any real program’s speed.' },
    { kind: 'equation', latex: '\\text{instructions per second} \\approx f \\times \\text{IPC}', note: 'the first approximation — a ballpark from the two headline numbers only; real program speed also answers to memory waits, cache hits and branch decisions.' },
    { kind: 'terms', items: [
      { term: 'Clock rate', def: 'The clock rate is the number of pulses the machine’s clock beats in one second, measured in hertz.' },
      { term: 'Cycle time', def: 'The cycle time is the wait between two consecutive clock pulses — the reciprocal of the clock rate.' },
      { term: 'Word', def: 'A word is the machine’s unit of data — the fixed number of bits its registers and buses move in one move.' },
      { term: 'Address bus', def: 'The address bus is the set of lines that carries the address of the memory location being read or written.' },
      { term: 'Address space', def: 'The address space is the set of locations the address bus can name — $2^{n}$ of them for $n$ address lines.' },
    ] },

    // ---------------- hardware and software ----------------
    { kind: 'heading', text: 'Hardware and Software: the Boundary' },
    { kind: 'para', text: 'This lesson has been quietly using two words, and they now deserve their formal place. **Hardware** is the physical machine — the five functional units and the three buses, everything a screwdriver could touch. **Software** is the programs — instructions, held in memory as data by the stored-program concept, directing the hardware. And the boundary is the one this lesson has been drawing all along: hardware is structure, software is behaviour, and the stored program is the bridge that lets one fixed structure carry endless behaviours.' },
    { kind: 'para', text: 'The software half is the next stop but one: lesson 1.3, ‘Software: the Invisible Half of the Machine’. Between here and there, lesson 1.2, ‘A Census of Hardware: Desktops to Embedded Chips’, walks the hardware families you will meet in the wild. Deeper doors open later. Chapter 4, ‘Inside the Box’, returns to the processor, memory hierarchy, buses and ports. ‘Digital Logic Design’ climbs down to the gate level the ALU is built from. ‘Computer Organization and Architecture’ owns the theory of the design. ‘Operating Systems’ takes the manager layer riding the machine’s loop. This lesson deliberately stays at first-meeting depth — and every one of those doors keeps its promise from here.' },
    { kind: 'terms', items: [
      { term: 'Hardware', def: 'Hardware is the physical half of the machine — the five functional units and the three buses, everything a screwdriver could touch.' },
      { term: 'Software', def: 'Software is the programs that ride the hardware — instructions, held in memory as data, directing the machine.' },
    ] },

    // ---------------- exam corner ----------------
    { kind: 'heading', text: 'Exam Corner' },
    { kind: 'callout', tone: 'exam', title: 'What examinations ask of this lesson', text: 'What do examinations ask of this lesson? Here is the honest answer. Banking and SSC computer-awareness papers, and school and board computer-science papers, draw on it with one stable list of question types: (i) ordering the information processing cycle — input, processing, output, storage; (ii) naming units — which unit performs arithmetic (the ALU), which fetches and sequences instructions (the control unit), which holds the running program (primary memory); (iii) the stored-program concept — instructions in the same memory as data; and (iv) the address-space arithmetic — $2^{n}$ locations from $n$ address lines, a favourite being $2^{16} = 65{,}536$. The exercise sets below include items in exactly this style, labelled exam-style — original items in the examination idiom, not real past-paper questions.' },
    { kind: 'para', text: 'From the above discussion, it follows that a computer is a machine that runs the information processing cycle — input, processing, output, storage — on a fixed structure of five functional units (input, output, primary memory, and the CPU’s control unit and ALU) joined by three buses. It follows that its behaviour is not its wiring but the contents of its memory, thanks to the stored-program concept. It follows that its life is the fetch–decode–execute loop, pointed by the program counter. And it follows that its first quantitative vocabulary — clock rate and cycle time ($T = 1/f$), word size, bus width and address space ($2^{n}$ locations) — prices the machine’s tempo, parcel and reach. The box of switches seems thoughtful because it is fast, structured and re-taskable — not because it understands.' },
    { kind: 'list', marker: 'roman', items: [
      'data is the given, information is the earned, and the cycle $I \\to P \\to O \\to S$ names the crossing;',
      'the five functional units — input, output, primary memory, control unit and ALU (the last two paired inside the CPU) — divide the jobs once and for all;',
      'the stored-program concept made machines general-purpose, at the honest price of the von Neumann bottleneck;',
      'the fetch–decode–execute cycle is the machine’s whole life, pointed by the program counter — halting is an instruction, not an instinct;',
      'cycle time is the reciprocal of clock rate, $T = 1/f$: 4.77 MHz gives roughly 209.6 ns, 1 GHz gives 1 ns, 2 GHz gives 0.5 ns, 3 GHz about 0.333 ns;',
      'word size is the parcel (64 bits = 8 bytes), bus width the road, and $n$ address lines reach $2^{n}$ locations — 16 lines to 65,536, 32 lines to 4,294,967,296;',
      'performance $\\approx f \\times \\text{IPC}$ is a first approximation, honestly labelled — a ballpark, never a measurement.',
    ] },

    // ---------------- quiz ----------------
    { kind: 'quiz', items: [
      { q: 'Which ordering of the information processing cycle is the right one?', options: ['Processing → Input → Output → Storage', 'Input → Output → Processing → Storage', 'Input → Processing → Output → Storage', 'Storage → Input → Processing → Output'], answer: 2, explain: 'Option 3 is the cycle’s order: input, processing, output, storage — the four beats every run follows. Option 1 starts at processing, but nothing can be cooked before the ingredients come in. Option 2 puts output ahead of processing — nothing comes out before the machine works on the input. Option 4 opens with storage, the keep-for-later stage, not the front door.' },
      { q: 'Which unit does the machine’s arithmetic and logic?', options: ['The arithmetic and logic unit (ALU)', 'The control unit', 'The primary memory', 'The output unit'], answer: 0, explain: 'Option 1 is correct: adding, subtracting and comparing are the arithmetic and logic unit’s job — its circuits computed $62 + 48 + 91 + 77 + 54 = 332$ in this lesson’s run. Option 2 is the conductor: it fetches and sequences instructions, but it never computes them. Option 3 only holds the program and its data — holding is not computing. Option 4 shows finished results and does no arithmetic at all.' },
      { q: 'What does the stored-program concept mean?', options: ['Programs are wired into the machine and cannot be changed without re-wiring', 'Instructions are held in the same memory as data, so a new program is a new memory image', 'The machine keeps its results only on magnetic tape', 'Only numbers, never instructions, are ever stored in memory'], answer: 1, explain: 'Option 2 states the concept: instructions live in memory exactly as data does, so re-tasking is rewriting memory, not re-wiring hardware. Option 1 describes ENIAC’s switches and patch cables — the very problem the concept fixed. Option 3 mixes up a storage medium with the idea itself. Option 4 denies the whole idea — an instruction *is* a stored pattern, fetched exactly like a number.' },
      { q: 'How many memory locations can a 16-line address bus name?', options: ['16', '1,024', '65,536', '16,384'], answer: 3, explain: 'Option 4 is right: sixteen binary lines carry $2^{16} = 65{,}536$ distinct address patterns — the classic 64 KB machine. Option 1 confuses lines with locations: lines are address digits, not addresses. Option 2 is $2^{10} = 1{,}024$, a ten-line bus’s reach. Option 3 is $2^{14} = 16{,}384$, a fourteen-line bus — two lines short of the 64 KB street.' },
      { q: 'What does the control unit do?', options: ['It performs the additions and comparisons themselves', 'It fetches, decodes and sequences instructions, directing the other units', 'It holds the running program and its data', 'It displays finished results to the user'], answer: 1, explain: 'Option 2 is the control unit’s job: it reads each instruction, decodes it, and tells the ALU, memory and input–output what to do — the conductor, never a player. Option 1 is the ALU’s job: the arithmetic happens in its circuits. Option 3 is primary memory’s job — holding, not directing. Option 4 is the output unit’s job: showing results, not managing the machine.' },
    ] },

    // ---------------- formula cards ----------------
    { kind: 'formula', name: 'The address-space law', latex: '2^{n} \\text{ locations from } n \\text{ address lines}', note: 'the doubling law: every line you add doubles the reach — 16 lines reach $2^{16} = 65{,}536$ (64 KB); 32 lines reach $2^{32} = 4{,}294{,}967{,}296$ (4 GB).' },
    { kind: 'formula', name: 'The cycle-time law', latex: 'T = \\frac{1}{f}', note: 'seconds per beat from beats per second: 1 GHz gives 1 ns, 2 GHz gives 0.5 ns, 3 GHz gives about 0.333 ns — and 4.77 MHz gives about 209.6 ns.' },
    { kind: 'formula', name: 'The throughput first approximation', latex: '\\text{instructions per second} \\approx f \\times \\text{IPC}', note: 'a first approximation, honestly labelled — a ballpark from the two headline numbers, never a measurement of a real program’s speed.' },
    { kind: 'formula', name: 'The stored-program identity', latex: '\\text{instructions} \\equiv \\text{data in the one memory}', note: 'the machine is re-tasked by a change of memory, not of hardware — the honest price being the von Neumann bottleneck.' },
    { kind: 'formula', name: 'The IPOS recap', latex: '\\text{input} \\to \\text{processing} \\to \\text{output} \\to \\text{storage}', note: 'the four beats of every computer run, closing into a loop: stored results can be input again.' },
    { kind: 'formula', name: 'The word equation', latex: '\\text{word bits} = 8 \\times \\text{word bytes}', note: 'a 64-bit word is 8 bytes, so a 1 KB buffer holds $1{,}024 \\div 8 = 128$ words.' },

    // ---------------- exercises ----------------
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Sort each act of this cooking run onto the stages of the information processing cycle: (a) reading the recipe and laying out the ingredients; (b) whisking, heating and tasting; (c) serving the plated dish; (d) boxing the leftovers in the fridge.', solution: [
          'Take the four stages in order: input → processing → output → storage.',
          'Now, reading the recipe and laying out the ingredients brings material in — that is input; whisking, heating and tasting transform it — that is processing.',
          'Hence, serving the dish is output, and boxing the leftovers is storage — the cycle in order.',
        ], answer: '(a) input, (b) processing, (c) output, (d) storage — the cycle in order.' },
        { q: 'Sort each act of this photo run onto the stages of the information processing cycle: (a) clicking the shutter; (b) the phone applying the filter and the sharpening; (c) the finished picture appearing on the screen; (d) the picture syncing to the cloud backup.', solution: [
          'Take the four stages as the checklist: input → processing → output → storage.',
          'Now, the shutter click carries light into the machine — that is input; the filter and the sharpening transform the captured data — that is processing.',
          'Hence, the picture on the screen is output, and the cloud sync is storage.',
        ], answer: '(a) input, (b) processing, (c) output, (d) storage.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Finish the unit identification: (a) the unit that adds two numbers and compares them; (b) the unit that fetches and sequences instructions; (c) the unit that holds the running program and its data; (d) the shared roadways that carry bits between the units.', solution: [
          'Split the four jobs by kind: computing, directing, holding, carrying.',
          'Now, the computing job is the arithmetic and logic unit (ALU), the directing job the control unit, the holding job primary memory.',
          'Hence, the carrying job is the buses: address, data and control.',
        ], answer: '(a) the ALU, (b) the control unit, (c) primary memory, (d) the three buses.' },
        { q: 'Name the functional unit doing the chief work in each job: (a) a shop keypad as prices are typed into a billing machine; (b) the circuits that actually compute the bill total; (c) the register that tells the machine where its next instruction lives; (d) the printer producing the printed bill.', solution: [
          'Take each job and ask what it does: takes in, computes, points, gives out.',
          'Now, the keypad is the input unit, and the computing circuits the arithmetic and logic unit (ALU).',
          'Hence, the register pointing to the next instruction is the control unit’s program counter, and the printer the output unit.',
        ], answer: '(a) the input unit, (b) the ALU, (c) the control unit’s program counter, (d) the output unit.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A small embedded controller has a 12-line address bus. How many memory locations can it name — and how many bytes is that, if each location holds one byte?', solution: [
          'Take the address-space law: $n$ address lines reach $2^{n}$ locations.',
          'So, with $n = 12$: $2^{12} = 4{,}096$ locations.',
          'Check the byte count: $4{,}096 = 4 \\times 1{,}024$ — so 4 KB exactly.',
          'Hence, the controller names 4,096 locations — the rung marked on the ladder below.',
        ], answer: '4,096 locations — 4 KB exactly.', figures: [
          { caption: 'The doubling ladder to the 4 KB rung: every added line doubles the reach — 12 lines land on 4,096 locations, 4 KB exactly.', svg: addressLadderSvg() },
        ] },
        { q: 'A games console’s address bus carries 24 lines. How many distinct memory locations can it name?', solution: [
          'Take the law again: 24 lines reach $2^{24}$ locations.',
          'So, $2^{24} = 16{,}777{,}216$ — engine-checked against the census table.',
          'Check the byte reading: $16{,}777{,}216$ bytes is 16 MB.',
          'Hence, the console names 16,777,216 distinct locations.',
        ], answer: '16,777,216 locations (16 MB, one byte per location).' },
        { q: 'Trace one run of the mark-list program of Illustration 1 through the four stages of the information processing cycle: the teacher types the five marks 62, 48, 91, 77, 54; the machine computes the summary; the summary appears on the screen; the file is saved.', solution: [
          'Take the run as given: the marks 62, 48, 91, 77, 54 arrive by keyboard — input, data crossing in.',
          'So, the CPU processes: $62 + 48 + 91 + 77 + 54 = 332$, and $332 \\div 5 = 66.4$, with the highest mark 91 found by comparison.',
          'Now, the on-screen summary is output, and the saved file storage — the earned result kept as future input.',
          'Hence, one run, four stages — the strip below.',
        ], answer: 'input: the marks; processing: sum 332, average 66.4, highest 91; output: the summary; storage: the saved file.', figures: [
          { caption: 'One mark-list run on the IPOS strip: the marks in; sum 332, average 66.4, highest 91 out; the file saved.', svg: iposTraceStripSvg() },
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'A modern processor runs at 2 GHz. What is its cycle time?', solution: [
          'Take the cycle-time law (1): $T = 1/f$.',
          'So, $T = 1 \\div 2{,}000{,}000{,}000$ seconds per beat.',
          'Check the conversion: one second is $10^{9}$ ns, so one billionth of a second is 1 ns.',
          'Hence, $T = 0.5$ ns — the rung marked on the ladder below.',
        ], answer: '0.5 ns.', figures: [
          { caption: 'The cycle-time ladder: T = 1/f from 4.77 MHz (about 209.6 ns) to 3 GHz (about 0.333 ns) — the 2 GHz rung is this question’s 0.5 ns answer.', svg: clockLadderSvg() },
        ] },
        { q: 'A short program runs 200 instructions, each needing 2 clock cycles, on that same 2 GHz machine. How long does the program take in total?', solution: [
          'Take the two facts separately: 200 instructions, 2 cycles each.',
          'So, the total work is $200 \\times 2 = 400$ cycles.',
          'Check the cycle time at 2 GHz: $T = 0.5$ ns per cycle.',
          'Hence, the total is $400 \\times 0.5 = 200$ ns — engine-checked as $200 \\times 2 \\times 0.5$.',
        ], answer: '200 ns in total.' },
        { q: 'Exam-style MCQ chain (original items written in the bank/SSC computer-awareness idiom — not a real past paper): (i) Which ordering is the information processing cycle? (ii) Under the stored-program concept, where do instructions live?', solution: [
          'Split the chain into its two questions.',
          '(i) The cycle runs input → processing → output → storage — the IPOS order; distractors beginning at processing break the rhythm at once.',
          '(ii) Under the stored-program concept, instructions live in the same memory as data — wiring and tape are distractors from the pre-1945 world.',
          'Hence, both answers ride the definitions this lesson boxed.',
        ], answer: '(i) input → processing → output → storage; (ii) in the same memory as data.' },
      ] },
      { level: 'L5', questions: [
        { q: 'How many 8-byte words fit in a 1 KB buffer on a 64-bit machine?', solution: [
          'Take the buffer first: $1$ KB $= 1{,}024$ bytes.',
          'So, each word carries $8$ bytes — the 64-bit machine’s parcel.',
          'Hence, $1{,}024 \\div 8 = 128$ words.',
          'Check: $128 \\times 8 = 1{,}024$ — spent exactly, no remainder.',
        ], answer: '128 words — the 1 KB buffer holds exactly 128 8-byte words.', figures: [
          { caption: 'The word on the bus: one 8-byte word rides eight byte lanes — 1,024 bytes ÷ 8 = 128 words fill the 1 KB buffer exactly.', svg: wordOnBusSvg() },
        ] },
        { q: 'A 64-bit machine has a full 64-line address bus. How many locations can it name? Give the exact count and the honest approximate form.', solution: [
          'Take the law at $n = 64$: the reach is $2^{64}$ locations.',
          'So, the exact count: $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$.',
          'Now, round honestly: $\\approx 1.8 \\times 10^{19}$ — about 1.8 billion billion.',
          'Check the prefixes: $2^{64}$ bytes is 16 EiB, since $2^{64} = 16 \\times 2^{60}$ — the last row of the census table.',
          'Hence, a 64-line bus names about $1.8 \\times 10^{19}$ locations.',
        ], answer: '$2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616 \\approx 1.8\\times 10^{19}$ locations — 16 EiB of addressable bytes.' },
        { q: 'An old controller board carries a 20-line address bus, one byte per location. How many locations can it name, and how many bytes is that?', solution: [
          'Take the law at $n = 20$: the reach is $2^{20}$ locations.',
          'So, $2^{20} = 1{,}048{,}576$ locations.',
          'Check the byte reading: $1{,}048{,}576$ bytes is one full MB.',
          'Hence, the board names 1,048,576 locations — one full MB.',
        ], answer: '1,048,576 locations — 1 MB.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Argue in four moves why one memory holding both instructions and data was a deeper revolution than raw speed — and name the price the design paid, honestly.', solution: [
          'Take the two prizes: speed (more arithmetic per second) and re-tasking (how quickly the machine becomes a different machine).',
          'Now, price a re-task under each design: behaviour in wiring costs days per job; behaviour in memory costs minutes — multiplied over every job the machine will ever serve, that gap is the difference between a specialist instrument and a general-purpose machine.',
          'So, speed widens what one machine can do this hour, while the stored program multiplies what one box can become — which is why the stored program, not the tube count, is what *computer* has meant since 1945.',
          'And the price, named honestly: instructions and data compete for the same one memory — the von Neumann bottleneck, which later engineering works to relieve.',
          'Hence, the deeper revolution changed what a machine could become, not merely how fast it was.',
        ], answer: 'One memory put the machine’s behaviour inside its memory contents — re-tasking by rewriting bits, not re-wiring — at the honest price of the von Neumann bottleneck.' },
        { q: 'Prove from binary place values that $n$ address lines reach exactly $2^{n}$ locations.', solution: [
          'Take $n$ lines, each held at 0 or 1: an address is an $n$-digit binary word with place values $2^{0}, 2^{1}, \\ldots, 2^{n-1}$.',
          'So, the smallest address is $00\\ldots0 = 0$, and the largest is $11\\ldots1 = 2^{0} + 2^{1} + \\cdots + 2^{n-1}$.',
          'Now, sum the geometric chain: $2^{0} + 2^{1} + \\cdots + 2^{n-1} = 2^{n} - 1$ — the largest address the bus can name.',
          'Hence, the addresses run 0 to $2^{n} - 1$: exactly $2^{n}$ distinct locations.',
          'Check the small cases: $n = 1$ gives 2 locations, $n = 2$ gives 4, $n = 12$ gives 4,096 — the engine agreeing at every $n$.',
        ], answer: 'the addresses run 0 through $2^{n} - 1$ — exactly $2^{n}$ locations, because $n$ binary place values sum to $2^{n} - 1$.' },
      ] },
    ] },
  ],
}


// ------------------------------------------------------------------
// lesson 1.2 — authored by the CS RUN 1 swarm (the cf12 agent), integrated verbatim
// ------------------------------------------------------------------

