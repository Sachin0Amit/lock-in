import type { Lesson } from '../../src/data/library/types'

function out22HandshakeSvg(): string {
  // computed geometry: left box (machine side) | boundary rail | three crossing lanes
  const VW = 720
  const VH = 330
  const M = 16
  const railX = 208
  const railTop = 42
  const railBottom = VH - 14
  const lane0 = 78
  const laneGap = 96
  const boxW = 158
  const boxH = 84
  const boxX = M
  const boxY = (VH - boxH) / 2
  const chipW = 168
  const chipH = 52
  const chipX = railX + 60
  const senseX = 540
  const senseW = 164
  const senseH = 52
  const FS_HEAD = 14
  const FS_T = 12
  const FS_S = 11
  const FS_C = 10
  const SW_BOX = 1.8
  const SW_ARROW = 1.8
  const arrowLen = 9
  const lanes = [0, 1, 2].map((i) => lane0 + i * laneGap)
  const med = [
    { head: 'light', sub: 'the pixel grid', sense: ['the eye'] },
    { head: 'ink', sub: 'the printed page', sense: ['the paper', 'in your hand'] },
    { head: 'pressure', sub: 'the sound wave', sense: ['the ear'] }
  ]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The output side of the human handshake: a box of numbers the machine finished with sits on the left; the boundary rail of the output unit, the cycle’s third beat, stands in the middle; three arrows cross it to the right — light from the pixel grid landing on the eye, ink from the printed page landing on the paper in your hand, and pressure from the sound wave landing on the ear.">`)
  // machine-side box
  p.push(`<rect x="${boxX}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="${SW_BOX}"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${boxX + boxW / 2}" y="${boxY - 12}" text-anchor="middle" font-size="${FS_C}" fill="#334155">the machine’s side</text>`)
  const boxLines = ['numbers the', 'machine finished', 'with']
  boxLines.forEach((t, i) => {
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${boxX + boxW / 2}" y="${boxY + 34 + i * 18}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${t}</text>`)
  })
  // boundary rail
  p.push(`<rect x="${railX - 5}" y="${railTop}" width="10" height="${railBottom - railTop}" rx="5" fill="#94a3b8" stroke="#d97706" stroke-width="${SW_BOX}"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${railX}" y="20" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#334155">the output unit</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${railX}" y="34" text-anchor="middle" font-size="${FS_C}" fill="#334155">the cycle’s third beat</text>`)
  // three crossing lanes
  med.forEach((m, i) => {
    const y = lanes[i]
    // arrow 1: rail → chip
    const a1x1 = railX + 12
    const a1x2 = chipX - 6
    p.push(`<line x1="${a1x1}" y1="${y}" x2="${a1x2 - arrowLen}" y2="${y}" stroke="#d97706" stroke-width="${SW_ARROW}"/>`)
    p.push(`<polygon points="${a1x2},${y} ${a1x2 - arrowLen},${y - 5} ${a1x2 - arrowLen},${y + 5}" fill="#d97706"/>`)
    // the medium chip (light / ink / pressure)
    p.push(`<rect x="${chipX}" y="${y - chipH / 2}" width="${chipW}" height="${chipH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y - 2}" text-anchor="middle" font-size="${FS_HEAD}" font-weight="700" fill="#1e293b">${m.head}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${chipX + chipW / 2}" y="${y + 16}" text-anchor="middle" font-size="${FS_S}" fill="#64748b">${m.sub}</text>`)
    // arrow 2: chip → human sense box
    const a2x1 = chipX + chipW + 8
    const a2x2 = senseX - 8
    p.push(`<line x1="${a2x1}" y1="${y}" x2="${a2x2 - arrowLen}" y2="${y}" stroke="#d97706" stroke-width="${SW_ARROW}"/>`)
    p.push(`<polygon points="${a2x2},${y} ${a2x2 - arrowLen},${y - 5} ${a2x2 - arrowLen},${y + 5}" fill="#d97706"/>`)
    // the human sense box
    p.push(`<rect x="${senseX}" y="${y - senseH / 2}" width="${senseW}" height="${senseH}" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
    if (m.sense.length === 1) {
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y + 4}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[0]}</text>`)
    } else {
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y - 2}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[0]}</text>`)
      p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${senseX + senseW / 2}" y="${y + 14}" text-anchor="middle" font-size="${FS_T}" font-weight="600" fill="#1e293b">${m.sense[1]}</text>`)
    }
  })
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 2 — the pixel census (macro-grid + census strip + zoom)
// ==================================================================
function out22PixelGridSvg(): string {
  // computed geometry: 16×9 schematic lattice, census strip, one zoomed pixel
  const VW = 720
  const VH = 400
  const COLS = 16
  const ROWS = 9
  const CELL = 16
  const GX = 40
  const GY = 92
  const GW = COLS * CELL
  const GH = ROWS * CELL
  const censusX = GX + GW + 40
  const bigS = 84
  const bigX = 336
  const bigY = 268
  const sub = bigS / 3
  const hiCol = 12
  const hiRow = 4
  const hiX = GX + hiCol * CELL
  const hiY = GY + hiRow * CELL
  const subFills = ['#dc2626', '#64748b', '#059669']
  const subNames = ['R', 'G', 'B']
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The pixel census: a schematic 16-by-9 macro-grid of small squares stands for the real screen lattice of 1920 by 1080 pixels; a side strip computes the census, 1920 times 1080 equals 2,073,600 pixels, and checks 1920 times 9 equals 1080 times 16 equals 17,280 — exactly 16 to 9; one lattice cell is magnified to show a pixel made of three sub-lamps R, G and B, each showing one colour at a time.">`)
  // the macro-grid
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX}" y="${GY - 16}" font-size="11" fill="#059669">a 16 × 9 macro-grid — schematic, not the real scale</text>`)
  p.push(`<rect x="${GX}" y="${GY}" width="${GW}" height="${GH}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 1; i < COLS; i++) {
    p.push(`<line x1="${GX + i * CELL}" y1="${GY}" x2="${GX + i * CELL}" y2="${GY + GH}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  for (let j = 1; j < ROWS; j++) {
    p.push(`<line x1="${GX}" y1="${GY + j * CELL}" x2="${GX + GW}" y2="${GY + j * CELL}" stroke="#94a3b8" stroke-width="1.2"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX + GW / 2}" y="${GY + GH + 20}" text-anchor="middle" font-size="11" fill="#059669">16 columns across × 9 rows down</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${GX + GW / 2}" y="${GY + GH + 38}" text-anchor="middle" font-size="11" fill="#64748b">the real grid: 1920 across × 1080 down — 2,073,600 lamps</text>`)
  // the census strip
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="100" font-size="11" fill="#059669">the pixel census</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="126" font-size="15" font-weight="700" fill="#1e293b">1920 × 1080</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="150" font-size="15" font-weight="700" fill="#1e293b">= 2,073,600 pixels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="180" font-size="11" fill="#059669">the exact 16:9 check</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="204" font-size="13" fill="#1e293b">1920 × 9 = 1080 × 16</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${censusX}" y="228" font-size="13" fill="#64748b">= 17,280 — exactly 16:9</text>`)
  // the highlighted cell and its connector
  p.push(`<rect x="${hiX}" y="${hiY}" width="${CELL}" height="${CELL}" fill="none" stroke="#7c3aed" stroke-width="2"/>`)
  const hx = hiX + CELL / 2
  const hy = hiY + CELL / 2
  const tx = bigX + bigS / 2
  const ty = bigY - 4
  p.push(`<line x1="${hx}" y1="${hy}" x2="${tx}" y2="${ty}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5,4"/>`)
  // the zoomed pixel with three sub-lamps
  p.push(`<rect x="${bigX}" y="${bigY}" width="${bigS}" height="${bigS}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let k = 0; k < 3; k++) {
    p.push(`<rect x="${bigX + k * sub}" y="${bigY}" width="${sub}" height="${bigS}" fill="${subFills[k]}"/>`)
    p.push(`<text x="${bigX + k * sub + sub / 2}" y="${bigY + bigS / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">${subNames[k]}</text>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 22}" font-size="12" font-weight="600" fill="#1e293b">one pixel, zoomed</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 40}" font-size="11" fill="#64748b">three sub-lamps — R, G, B</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${bigX + bigS + 16}" y="${bigY + 56}" font-size="10" fill="#64748b">each shows one colour at a time</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// BODY FIGURE 3 — the laser printer’s six-beat ring
// ==================================================================
function out22PrinterLaserSvg(): string {
  // computed geometry: six nodes on a circle, clockwise arcs, central drum, paper path
  const VW = 720
  const VH = 460
  const CX = 360
  const CY = 240
  const R = 132
  const NR = 36
  const GAP = 0.31 // radians of clearance either side of each node
  const beats = ['charge', 'write', 'develop', 'transfer', 'fuse', 'clean']
  const ang = beats.map((_, k) => ((-90 + k * 60) * Math.PI) / 180)
  const nx = ang.map((a) => CX + R * Math.cos(a))
  const ny = ang.map((a) => CY + R * Math.sin(a))
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The laser printer’s six-beat print cycle drawn as a clockwise ring of six nodes: charge the drum, write with the laser, develop with toner, transfer to paper, fuse with heat, clean the drum; the drum cylinder sits at the centre; the paper path enters at the transfer beat and the warm page exits at the fuse beat — pages come out warm.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="24" text-anchor="middle" font-size="11" fill="#059669">the six-beat print cycle — clockwise</text>`)
  // clockwise arcs between consecutive beats (arrowheads point along the travel)
  for (let k = 0; k < beats.length; k++) {
    const a1 = ang[k] + GAP
    const a2 = ang[(k + 1) % beats.length] - GAP
    const sx = CX + R * Math.cos(a1)
    const sy = CY + R * Math.sin(a1)
    const ex = CX + R * Math.cos(a2)
    const ey = CY + R * Math.sin(a2)
    p.push(`<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${R} ${R} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#d97706" stroke-width="2"/>`)
    const tX = -Math.sin(a2)
    const tY = Math.cos(a2)
    const nX = Math.cos(a2)
    const nY = Math.sin(a2)
    const tipX = ex + tX * 2
    const tipY = ey + tY * 2
    const b1X = tipX - tX * 10 + nX * 4.5
    const b1Y = tipY - tY * 10 + nY * 4.5
    const b2X = tipX - tX * 10 - nX * 4.5
    const b2Y = tipY - tY * 10 - nY * 4.5
    p.push(`<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${b1X.toFixed(1)},${b1Y.toFixed(1)} ${b2X.toFixed(1)},${b2Y.toFixed(1)}" fill="#d97706"/>`)
  }
  // the six beat nodes
  beats.forEach((b, k) => {
    p.push(`<circle cx="${nx[k].toFixed(1)}" cy="${ny[k].toFixed(1)}" r="${NR}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${nx[k].toFixed(1)}" y="${(ny[k] - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="#64748b">${k + 1}</text>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${nx[k].toFixed(1)}" y="${(ny[k] + 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${b}</text>`)
  })
  // the drum cylinder at the centre
  p.push(`<rect x="${CX - 24}" y="${CY - 6}" width="48" height="44" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<ellipse cx="${CX}" cy="${CY + 38}" rx="24" ry="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<ellipse cx="${CX}" cy="${CY - 6}" rx="24" ry="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 66}" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">the drum</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX}" y="${CY + 82}" text-anchor="middle" font-size="10" fill="#334155">turns through the six beats</text>`)
  // the paper path: enters at transfer (bottom node), exits warm at fuse (lower-left node)
  const transferIdx = 3
  const fuseIdx = 4
  const entryTop = ny[transferIdx] + NR + 2
  p.push(`<rect x="${CX - 24}" y="${entryTop.toFixed(1)}" width="48" height="${(VH - 8 - entryTop).toFixed(1)}" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${CX + 58}" y="${(entryTop + 24).toFixed(1)}" font-size="10" fill="#64748b">paper enters at transfer</text>`)
  const fuseLX = nx[fuseIdx] - NR - 14 // 14px of clear air between the exit strip and the fuse node's stroke (the VLM-audit fix: 2px abutted)
  const exitY = ny[fuseIdx] - 10
  p.push(`<rect x="16" y="${exitY.toFixed(1)}" width="${(fuseLX - 16).toFixed(1)}" height="22" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="${(exitY - 8).toFixed(1)}" font-size="10" fill="#7c3aed">pages come out warm</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(16 + (fuseLX - 16) / 2).toFixed(1)}" y="${(exitY + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="#d97706">the warm page exits at fuse</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE A — the census strip (1366 × 768)
// ==================================================================
function out22CensusStripSvg(): string {
  // computed left-to-right cursor layout: 1366 | × | 768 | = | 1,049,088
  const VW = 660
  const VH = 132
  const y0 = 66
  const chipH = 46
  const x1 = 28
  const w1 = 96
  const x2 = x1 + w1 + 34
  const x3 = x2 + 34
  const w3 = 84
  const x4 = x3 + w3 + 34
  const x5 = x4 + 40
  const w5 = 168
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The census strip for the honest 16:9 cousin: 1366 times 768 equals 1,049,088 pixels, drawn as a multiplication strip of two chips, a times sign, an equals sign, and the result chip.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="26" font-size="10" fill="#059669">the census strip: the honest 16:9 cousin</text>`)
  p.push(`<rect x="${x1}" y="${y0 - chipH / 2}" width="${w1}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1 + w1 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">1366</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">×</text>`)
  p.push(`<rect x="${x3}" y="${y0 - chipH / 2}" width="${w3}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x3 + w3 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">768</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x4}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">=</text>`)
  p.push(`<rect x="${x5}" y="${y0 - chipH / 2}" width="${w5}" height="${chipH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x5 + w5 / 2}" y="${y0 + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">1,049,088</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x1}" y="${VH - 18}" font-size="10" fill="#64748b">roughly half the 1080p census — the label “16:9” holds only after rounding up</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE B — the frame-budget ladder (30 / 60 / 144 Hz)
// ==================================================================
function out22FrameLadderSvg(): string {
  // computed geometry: bar length proportional to the frame budget in ms
  const VW = 720
  const VH = 230
  const x0 = 96
  const y0 = 46
  const rowH = 52
  const barH = 26
  const scale = 11 // pixels per millisecond
  const rows = [30, 60, 144]
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The frame-budget ladder: three horizontal bars whose lengths are the frame budgets in milliseconds — 33.3 milliseconds at 30 hertz, 16.7 milliseconds at 60 hertz, and 6.9 milliseconds at 144 hertz; the faster the refresh rate, the shorter the bar.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="24" font-size="10" fill="#059669">the frame-budget ladder — bar length is the frame budget in milliseconds</text>`)
  rows.forEach((f, i) => {
    const y = y0 + i * rowH
    const ms = 1000 / f
    const w = Math.round(ms * scale)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 - 14}" y="${y + 18}" text-anchor="end" font-size="13" font-weight="700" fill="#1e293b">${f} Hz</text>`)
    p.push(`<rect x="${x0}" y="${y}" width="${w}" height="${barH}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
    p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x0 + w + 14}" y="${y + 18}" font-size="11" fill="#334155">${ms.toFixed(1)} ms per frame</text>`)
  })
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="${VH - 22}" font-size="10" fill="#64748b">the faster the refresh rate, the shorter the budget per frame</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE C — the PPI triangle (portrait phone, Pythagoras)
// ==================================================================
function out22PpiTriangleSvg(): string {
  // computed geometry: legs proportional to 1080 and 1920, hypotenuse the diagonal
  const VW = 720
  const VH = 360
  const k = 240 / 1920 // scale: pixels → drawing units (both legs share it)
  const legW = 1080 * k // the 1080-px width leg
  const legH = 1920 * k // the 1920-px height leg
  const ax = 168
  const ay = 286
  const bx = ax + legW
  const by = ay
  const cx = ax
  const cy = ay - legH
  const midY = (ay + cy) / 2
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The PPI triangle for a 5.5-inch phone screen: a right triangle whose legs are the 1080-pixel width and the 1920-pixel height of the portrait grid; the hypotenuse carries about 2,202.9 pixels on the diagonal; dividing 2,202.9 by 5.5 inches gives about 400.5 pixels per inch — about 400 PPI.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="22" font-size="10" fill="#059669">the PPI triangle — a 1080 × 1920 phone screen, 5.5-inch diagonal</text>`)
  p.push(`<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  // the right-angle marker
  const rq = 16
  p.push(`<polyline points="${ax + rq},${ay} ${ax + rq},${ay - rq} ${ax},${ay - rq}" fill="none" stroke="#64748b" stroke-width="1.4"/>`)
  // leg labels
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${(ax + bx) / 2}" y="${ay + 22}" text-anchor="middle" font-size="11" fill="#334155">width — 1080 px</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="26" y="${midY - 6}" font-size="10" fill="#64748b">height</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="26" y="${midY + 12}" font-size="11" fill="#334155">1920 px</text>`)
  // hypotenuse labels
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="152" font-size="12" font-weight="700" fill="#1e293b">2,202.9 px</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="330" y="168" font-size="10" fill="#64748b">on the diagonal</text>`)
  // the division strip
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="330" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2,202.9 px ÷ 5.5 in ≈ 400.5 PPI</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="348" text-anchor="middle" font-size="11" fill="#64748b">about 400 pixels per inch — density is a division</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE D — one square inch at 300 dpi vs 600 dpi (the ×4 law)
// ==================================================================
function out22DpiGridsSvg(): string {
  // computed geometry: two equal squares, dot counts 6×6 and 12×12 (schematic)
  const VW = 720
  const VH = 270
  const sq = 150
  const xL = 64
  const xR = 310
  const y0 = 54
  const nL = 6 // drawn dots per side at 300 dpi (schematic)
  const nR = 12 // drawn dots per side at 600 dpi (schematic)
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The ×4 census: two equal square inches drawn side by side; the first at 300 dpi carries 90,000 dots, the second at 600 dpi carries 360,000 dots — twice the dots per inch gives four times the dots per square inch; the drawn dot grids are schematic, not the real counts.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="20" font-size="10" fill="#059669">the ×4 census — the same square inch, twice the dots per inch</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xL + sq / 2}" y="40" text-anchor="middle" font-size="10" fill="#64748b">one square inch at 300 dpi</text>`)
  p.push(`<rect x="${xL}" y="${y0}" width="${sq}" height="${sq}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < nL; i++) {
    for (let j = 0; j < nL; j++) {
      const dx = xL + ((i + 0.5) * sq) / nL
      const dy = y0 + ((j + 0.5) * sq) / nL
      p.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7" fill="#64748b"/>`)
    }
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xL + sq / 2}" y="${y0 + sq + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">90,000 dots</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xR + sq / 2}" y="40" text-anchor="middle" font-size="10" fill="#64748b">one square inch at 600 dpi</text>`)
  p.push(`<rect x="${xR}" y="${y0}" width="${sq}" height="${sq}" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < nR; i++) {
    for (let j = 0; j < nR; j++) {
      const dx = xR + ((i + 0.5) * sq) / nR
      const dy = y0 + ((j + 0.5) * sq) / nR
      p.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="3.4" fill="#7c3aed"/>`)
    }
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${xR + sq / 2}" y="${y0 + sq + 22}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">360,000 dots</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${VW / 2}" y="${VH - 18}" text-anchor="middle" font-size="10" fill="#334155">twice the dpi gives four times the dots per square inch (dot grids schematic)</text>`)
  p.push(`</svg>`)
  return p.join('')
}

// ==================================================================
// SOLUTION FIGURE E — one second of CD stereo as a labelled ruler
// ==================================================================
function out22CdStripSvg(): string {
  // computed geometry: ruler bar with tick marks, sample lines, total band
  const VW = 720
  const VH = 300
  const barX = 150
  const barW = 530
  const barY = 48
  const barH = 22
  const ticks = 22 // schematic tick marks inside the one-second bar
  const bandY = 186
  const bandH = 48
  const p: string[] = []
  p.push(`<svg viewBox="0 0 ${VW} ${VH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="One second of CD-quality stereo drawn as a labelled ruler, not to scale: the bar is one second and carries 44,100 samples; each sample is 16 bits, giving 65,536 possible levels; there are two stereo channels; the total band reads 44,100 times 16 times 2 equals 1,411,200 bits per second, which is 1411.2 kilobits per second.">`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="16" y="22" font-size="10" fill="#059669">one second of CD-quality stereo, drawn as a labelled ruler — not to scale</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX - 12}" y="62" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">44,100</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX - 12}" y="76" text-anchor="end" font-size="10" fill="#64748b">samples</text>`)
  p.push(`<rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  for (let i = 0; i < ticks; i++) {
    const tx = barX + ((i + 0.5) * barW) / ticks
    p.push(`<line x1="${tx.toFixed(1)}" y1="${barY}" x2="${tx.toFixed(1)}" y2="${barY + barH}" stroke="#64748b" stroke-width="1.3"/>`)
  }
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="90" font-size="10" fill="#64748b">tick marks schematic — the bar is one second</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="128" font-size="12" fill="#1e293b">1 sample = 16 bits — 65,536 possible levels</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="162" font-size="12" fill="#1e293b">× 2 channels (stereo)</text>`)
  p.push(`<rect x="${barX}" y="${bandY}" width="${barW}" height="${bandH}" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX + barW / 2}" y="${bandY + 24}" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">44,100 × 16 × 2 = 1,411,200 bits per second</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX + barW / 2}" y="${bandY + 42}" text-anchor="middle" font-size="12" fill="#334155">= 1411.2 kbps</text>`)
  p.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${barX}" y="264" font-size="10" fill="#64748b">the output twin of the microphone arithmetic of lesson 2.1</text>`)
  p.push(`</svg>`)
  return p.join('')
}

const lesson22: Lesson = {
  id: 'cf-output-devices-screens-printers-and-sound',
  number: '2.2',
  title: 'Output Devices: Screens, Printers and Sound',
  concepts: [
    'output devices',
    'pixels, resolution and PPI',
    'impact and non-impact printers',
    'the laser printer’s six-beat cycle',
    'dots per inch and the ×4 law',
    'digital sound and the DAC'
  ],
  objectives: [
    'By the end of this lesson you can tell how the output unit turns the machine’s finished numbers into light, ink and pressure waves.',
    'By the end of this lesson you can count a screen’s pixels, and check a “16:9” label with a little sum.',
    'By the end of this lesson you can tell impact printers apart from non-impact ones, and walk the laser printer’s six beats in order.',
    'By the end of this lesson you can work out dots per square inch, pixel density and the frame budget.',
    'By the end of this lesson you can work out the CD’s bitrate, and argue via Nyquist why 44.1 kHz covers every sound the human ear can catch.'
  ],
  prerequisites: ['cf-the-basic-structure-and-operation-of-the-computer', 'cf-input-devices-the-human-handshake'],
  sources: ['cs-cf-web-ground'],
  blocks: [
    // ---------------- the output half of the handshake ----------------
    {
      kind: 'para',
      text: 'In lesson 2.1 you watched the human’s acts walk INTO the machine. Keypresses. Clicks. Photographs. Spoken words. Every one of them arrived as numbers. Now walk the same road the other way. The machine has finished its work. The result is still just numbers. Those numbers must cross back out of the machine. And they must become something a human can see, touch or hear. Remember the four beats of chapter 1? Input, Processing, Output, Storage. This crossing is beat three — Output. This lesson is the O of I→P→O→S — the output half of the handshake.'
    },
    { kind: 'image', src: '/figures/computer-fundamentals/cf-2-2-output.webp', alt: 'A printer pushing out a glossy printed page.', caption: 'The handshake comes back. Numbers become light for the eye, ink for the hand, and pressure for the ear. The output half of the boundary starts right where the processing ends.' },
    {
      kind: 'para',
      text: 'The census of **output devices** is short. You can carry it in your head. Why so short? Because every member serves one of the three human senses that can catch a machine’s result. The screen turns numbers into light — and the eye receives. The printer turns numbers into ink on paper — and the hand receives the page. The speaker turns numbers into pressure waves in the air — and the ear receives. That is the whole census. And the honest question of this lesson is the mirror of lesson 2.1’s. There we asked: how do human acts become numbers? Here we ask: how do numbers become light, ink and pressure? The figure below shows the crossing, from the machine’s side to the human’s senses.'
    },
    {
      kind: 'figure',
      caption: 'The output half of the handshake: the machine’s finished numbers cross the output unit — beat three of the cycle — and turn into light for the eye, ink for the paper in your hand, and pressure for the ear.',
      svg: out22HandshakeSvg()
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — output device',
      text: 'An output device is said to be any unit of the computer that carries the machine’s finished numbers across the output boundary and re-presents them to a human sense. In five-year-old words: an output device is the machine’s back door for finished work — the work walks out as light, ink, or pressure waves. Thus a screen, a printer and a speaker are output devices: each turns numbers into something a human can perceive. And each is a **transducer** — a turner of one kind of signal into another — running in reverse, the mirror of lesson 2.1’s input devices.'
    },
    {
      kind: 'para',
      text: 'Here is the census again, sorted into three households — one for each receiving sense:'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the screen — the numbers become light on a grid of pixels, and your eye receives them;',
        'the printer — the numbers become ink or toner on paper, and your hand receives the page;',
        'the speaker — the numbers become pressure waves in the air, and your ear receives them.'
      ]
    },

    // ---------------- the pixel ----------------
    {
      kind: 'heading',
      text: 'The Pixel: the Tiny Lamp of Every Screen'
    },
    {
      kind: 'para',
      text: 'Start with the screen. And start at the very bottom, with the tiniest piece of every display: the **pixel**. A pixel is one tiny lamp on the screen. The whole screen is a grid of these lamps — millions of them — set out in neat rows and columns. And each lamp is told, many times a second, exactly one colour to show. Think of a colouring book. Fill every tiny square with a colour. Stand back, and the squares blend into one picture. A screen works the same way. Whatever you see this moment — a letter, a face, a graph — is not painted as one smooth picture. It is assembled from these lamps, tile by tile, like a mosaic. Stand close and you can see the grid. Step back and the tiles merge into an image.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — pixel',
      text: 'A **pixel** is said to be the smallest independently controlled patch of light on a display — one cell of the screen’s grid, showing one colour at a time. In five-year-old words: a pixel is one tiny lamp in the big lamp grid, and the machine can tell just that one lamp what to show. Thus a 1080p screen is a grid of $2{,}073{,}600$ such patches, each commanded separately, many times a second.'
    },
    {
      kind: 'para',
      text: 'Counting a grid is plain multiplication — width times height. A full-HD panel — the one shops call “1080p” — is a grid 1920 pixels across and 1080 pixels down. So its census is $1920 \\times 1080 = 2{,}073{,}600$ pixels. Pause on that number. You have met it before! In lesson 2.1, a 1080p camera handed its photographs across the input boundary as a grid of 1920 × 1080 samples — the same census, counted from the far side. One census, both directions of the handshake: what the camera gathered, the screen re-presents. The figure below draws the census. The equation beneath it states the law once.'
    },
    {
      kind: 'figure',
      caption: 'The pixel census: the small 16 × 9 macro-grid stands in for the real 1920 × 1080 lattice; one cell is zoomed up into its three sub-lamps, and the census strip does the multiplication.',
      svg: out22PixelGridSvg()
    },
    {
      kind: 'equation',
      latex: 'N = W \\times H \\quad\\Longrightarrow\\quad N = 1920 \\times 1080 = 2{,}073{,}600 \\text{ pixels} \\tag{1}',
      note: 'The pixel census law: multiply how many pixels are across by how many are down.'
    },
    {
      kind: 'example',
      title: 'Count the tiny lamps on a 1080p panel.',
      steps: [
        'A full-HD panel — “1080p” — is a grid 1920 pixels across and 1080 pixels down.',
        'Take the census law $N = W \\times H$ and fill it in: $N = 1920 \\times 1080$.',
        'Now, multiply: $1920 \\times 1080 = 2{,}073{,}600$.',
        'Hence a 1080p screen lights $2{,}073{,}600$ pixels — the very census a 1080p camera met from the input side in lesson 2.1.'
      ]
    },
    {
      kind: 'formula',
      name: 'Pixel census',
      latex: 'N = W \\times H',
      note: 'the pixel census of any grid: count across, count down, then multiply — 1920 × 1080 gives 2,073,600 pixels.'
    },
    {
      kind: 'para',
      text: 'A grid has a size. It also has a shape. The shape is called the **aspect ratio** — width to height, written w:h. Think of a birthday card. Is it tall and thin, or short and wide? That is its shape. The 1080p grid is 1920 across and 1080 down, and the shop label says 16:9. Is that exactly true? Or only nearly true? For 1080p it is exact. And you can check it in one line of arithmetic: sixteen times the height must equal nine times the width. Learn that check by heart. Why? Because — as the next paragraph shows — not every “16:9” label survives it.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — aspect ratio',
      text: 'The aspect ratio of a screen (or any rectangle) is said to be the ratio of its width to its height, written w:h. In five-year-old words: the aspect ratio is the card’s shape — how wide it stands next to how tall. Thus a 1080p grid has aspect ratio 16:9, and the check is exact: $16 \\times 1080 = 9 \\times 1920 = 17{,}280$. Sixteen times the height matches nine times the width, to the pixel.'
    },
    {
      kind: 'example',
      title: 'The one-line check: is 1080p exactly 16:9?',
      steps: [
        'A grid is exactly 16:9 when sixteen times its height equals nine times its width: $16h = 9w$. That is the whole check.',
        'Take the 1080p grid and work out both sides: $16 \\times 1080$ on the left, $9 \\times 1920$ on the right.',
        'Now, multiply each one out: $16 \\times 1080 = 17{,}280$ and $9 \\times 1920 = 17{,}280$.',
        'Check: the two answers agree, so the shape is exact, not approximate.',
        'Hence 1080p is exactly 16:9 — $17{,}280$ both ways.'
      ]
    },
    {
      kind: 'formula',
      name: 'Aspect check (16:9)',
      latex: '16h = 9w',
      note: 'a w × h grid is exactly 16:9 when 16h equals 9w — 1080p passes the check: 17,280 both ways.'
    },
    {
      kind: 'para',
      text: 'Now meet the honest cousin. A very common laptop grid is 1366 × 768, and it wears a “16:9” label too. Its census is $1366 \\times 768 = 1{,}049{,}088$ pixels — roughly half the 1080p census. But run the exactness check. For a height of 768, the ideal 16:9 width is $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels. And the panel is 1366 wide — one pixel more than the ideal. So the label is honest only after rounding up. Can your eye see that single stray pixel? No. But it teaches the lesson this book keeps repeating: check the arithmetic before trusting the label.'
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Caution — screen makers round up',
      text: 'The 1366 × 768 panel is “16:9” only after its width is rounded up from the ideal $1365\\tfrac{1}{3}$ pixels. The rounding is harmless to the eye. It is honest in intent, too. But “near enough” is not “exact”. So before you trust an aspect-ratio label on a specification sheet, run the check $16h = 9w$ yourself. A label that survives the arithmetic deserves your trust. One that does not deserves a rounded quotation mark.'
    },
    {
      kind: 'example',
      title: 'The honest cousin: count a 1366 × 768 grid.',
      steps: [
        'A common laptop grid is 1366 pixels across and 768 pixels down, and it is labelled “16:9”.',
        'Take the census law: $N = 1366 \\times 768$.',
        'Now, multiply: $1366 \\times 768 = 1{,}049{,}088$ pixels — roughly half the 1080p census.',
        'So, test the label: the ideal width for a height of 768 is $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels.',
        'Hence 1366 is the ideal $1365\\tfrac{1}{3}$ rounded up — the grid is nearly 16:9, not exactly 16:9.'
      ]
    },
    {
      kind: 'para',
      text: 'A pixel shows one colour at a time. Which colour? It is picked from a palette, and the palette’s size is set by the bits per pixel. Today’s screens typically set aside 24 bits per pixel. Let chapter 1’s powers ladder count the census: $2^{24} = 16{,}777{,}216$ possible colours per pixel. Why do 24 bits give exactly that census? That is a question of data representation — chapter 3’s doorstep — and we borrow the result here without re-proving it. The census itself is worth one honest visit. It is the pixel’s own arithmetic, twin to the grid census above it.'
    },
    {
      kind: 'example',
      title: 'The colour census of one little pixel.',
      steps: [
        'A pixel shows one colour at a time, picked from a palette sized in bits per pixel.',
        'Take the typical 24-bit pixel of today’s screens: the palette holds $2^{24}$ colours.',
        'Now, climb the powers ladder of chapter 1: $2^{24} = 16{,}777{,}216$ colours.',
        'Hence one 24-bit pixel can show any of $16{,}777{,}216$ colours — and a full 1080p grid holds $2{,}073{,}600$ such pixels, each re-choosing its colour many times a second.'
      ]
    },
    {
      kind: 'terms',
      items: [
        { term: 'pixel', def: 'the smallest patch of light a screen can control on its own; one cell of the screen’s grid, showing one colour at a time — one tiny lamp.' },
        { term: 'resolution', def: 'how many pixels a display has, counted across and down, written width × height — such as 1920 × 1080.' },
        { term: 'aspect ratio', def: 'the shape of a rectangle — its width to its height, written w:h; a 1080p grid is exactly 16:9.' },
        { term: 'colour depth', def: 'the bits set aside for each pixel’s colour; 24 bits typically give a palette of 16,777,216 colours.' }
      ]
    },

    // ---------------- monitors and their panels ----------------
    {
      kind: 'heading',
      text: 'Monitors and the Panels Inside Them'
    },
    {
      kind: 'para',
      text: 'The tiny lamps come in families too. And the differences matter more than the marketing suggests. An **LCD panel** — a liquid-crystal display — is a sandwich. Behind it sits one uniform backlight, always shining. In front of it, for every pixel, stands a liquid-crystal shutter. The shutter is a tiny window. It opens, it closes, or it sits anywhere between, letting more or less of the light through. What shops call an “LED monitor” is just an LCD whose backlight is made of light-emitting diodes. The label names the lamps behind the shutters — it is not a different grid. An **OLED panel** goes further: it abolishes the backlight. Every pixel is its own lamp, and a black pixel can switch fully off. That is typically the crisper, more contrasty family — the one your phone most likely carries.'
    },
    {
      kind: 'para',
      text: 'The desks of an older generation held a very different beast: the **CRT** — the cathode-ray tube. A deep, heavy glass bottle, it painted its screen by sweeping a glowing beam across it, like a torch beam drawing lines. CRTs were deeper and heavier than the flat panels that replaced them. They have faded from desks almost everywhere. This book dates that shift only roughly — no year is pinned — which is the honest level for our needs. Meanwhile, the modern touchscreen closes the loop this chapter opened. The capacitive multi-touch era opened in 2007. And the glass you tap is both halves of the handshake at once — an output grid showing, and an input layer listening. The input side of that glass was lesson 2.1’s story. The output side is this one.'
    },
    {
      kind: 'para',
      text: 'Two numbers describe a panel’s workload. One is its **resolution** — the pixel census of its grid. The other is its **refresh rate** — how many complete frames it draws each second. Three grids and three refresh rates cover most of the panels you will meet. And the honest habits are the same for all of them: count the census by multiplication, and check the label by arithmetic. The table below gathers the censuses met so far, plus one more — the same 1080p grid turned sideways into a phone’s portrait shape. Turning it does not change the census.'
    },
    {
      kind: 'table',
      caption: 'The screen census: three common grids, each with its honest note.',
      head: ['Pixel grid', 'Pixel census', 'Honest note'],
      rows: [
        ['1920 × 1080 (1080p, landscape)', '2,073,600', 'exactly 16:9 — 17,280 both ways'],
        ['1080 × 1920 (the same grid, stood up tall)', '2,073,600', 'the same census, just turned'],
        ['1366 × 768 (the honest cousin)', '1,049,088', '“16:9” only after rounding up from 1365⅓']
      ]
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — resolution',
      text: 'The resolution of a display is said to be the count of pixels along its width and height, quoted as width × height. In five-year-old words: the resolution is the size of the lamp crowd — how many lamps across, how many down. Thus “1920 × 1080”, the 1080p grid, names a panel 1920 pixels across and 1080 down — a census of $2{,}073{,}600$ pixels, exactly 16:9.'
    },
    {
      kind: 'para',
      text: 'The refresh rate sets a deadline. And the deadline is where the arithmetic lives. A 60 Hz panel must finish a complete frame every $1000/60 = 16.7$ milliseconds. That is its **frame budget**. Picture a pie: one second is a 1000-millisecond pie, sliced between the frames. A 30 Hz panel gets a lazier $33.3$ ms. A fast 144 Hz panel must polish off each frame in just $6.9$ ms. Divide 1000 by the rate in hertz, and you have the budget in milliseconds. Faster panels mean tighter budgets. And a frame that misses its budget shows up as a visible stutter — one honest reason the number is quoted at all.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — refresh rate',
      text: 'The refresh rate of a display is said to be the number of complete frames it draws each second, measured in hertz (Hz). In five-year-old words: the refresh rate is how many fresh pictures the screen paints every second — like flipping the pages of a flip book. Thus a 60 Hz panel draws 60 frames per second, and each frame carries a budget of $1000/60 = 16.7$ milliseconds.'
    },
    {
      kind: 'formula',
      name: 'Frame budget',
      latex: 'T = \\frac{1000}{f}\\ \\text{ms}',
      note: 'the time one frame may take at refresh rate f — the pie-slice rule: 16.7 ms at 60 Hz, 33.3 ms at 30 Hz, 6.9 ms at 144 Hz.'
    },
    {
      kind: 'example',
      title: 'Slice the pie: the frame budget at 60 Hz.',
      steps: [
        'The refresh rate counts the frames drawn each second. The frame budget is the time one frame may take.',
        'Take a 60 Hz panel: it must draw 60 frames inside 1000 milliseconds.',
        'Now, divide: $1000/60 = 16.7$ ms per frame — the typical desktop budget.',
        'So, compare a 30 Hz panel: $1000/30 = 33.3$ ms — twice the wait per frame.',
        'Hence the frame budget is 16.7 ms at 60 Hz, 33.3 ms at 30 Hz, and 6.9 ms at 144 Hz — the faster the panel, the tighter the budget.'
      ]
    },
    {
      kind: 'table',
      caption: 'The frame-budget census: three refresh rates, three pie slices.',
      head: ['Refresh rate', 'Frame budget', 'What it means'],
      rows: [
        ['30 Hz', '33.3 ms', 'each frame may take a whole thirty-third of a second'],
        ['60 Hz', '16.7 ms', 'the typical desktop budget'],
        ['144 Hz', '6.9 ms', 'the fast-panel budget — several frames fit inside one 30 Hz frame']
      ]
    },
    {
      kind: 'para',
      text: 'One more piece of screen arithmetic — and it is the one buyers actually feel: **pixel density**. Two screens can carry the same 1080p census and look wildly different. A 24-inch monitor looks coarse. A 5.5-inch phone looks gem-sharp. Why? Same pixels, different inches to spread them over. Think of butter: the same pat spreads thickly on a small slice of toast and thinly on a big one. Density is counted in pixels per inch — **PPI**. And it is a division, not a property of the pixels. The derivation below finds the law once, by Pythagoras, and then slices the same answer across two screen sizes.'
    },
    {
      kind: 'derivation',
      title: 'The PPI law: density is a division',
      statement: 'A 24-inch, 16:9 panel shows a 1920 × 1080 grid. How many pixels per inch sit on its diagonal? And why does the same grid on a 5.5-inch phone reach about 400?',
      steps: [
        {
          label: 'Pythagoras on the grid',
          formula: '\\sqrt{1920^{2} + 1080^{2}}',
          explanation: 'the pixel grid is a rectangle of lamps, so its diagonal is the longest side of a right triangle. The two legs are 1920 and 1080 — let Pythagoras find the diagonal.'
        },
        {
          label: 'Take the square root',
          formula: '\\sqrt{1920^{2} + 1080^{2}} \\approx 2202.9\\ \\text{pixels}',
          explanation: 'the diagonal carries about $2{,}202.9$ pixels. This count is the same on every 1080p panel, large or small. It belongs to the grid, not the cabinet.'
        },
        {
          label: 'Divide by the diagonal inches',
          formula: '\\frac{2202.9}{24} \\approx 91.79\\ \\text{PPI}',
          explanation: 'a 24-inch monitor spreads that diagonal over 24 inches: about 92 pixels per inch. Say “about” — panel inches are a physical measurement.'
        },
        {
          label: 'Same census, smaller cabinet',
          formula: '\\frac{2202.9}{5.5} \\approx 400.5\\ \\text{PPI}',
          explanation: 'the same $2{,}202.9$-pixel diagonal squeezed onto a 5.5-inch phone screen gives about 400 pixels per inch. Density is a division, not a property of the pixels.'
        }
      ],
      result: 'Hence the pixel density of a screen is P = √(W² + H²) / d pixels per inch — about 92 PPI for a 24-inch 1080p monitor, and about 400 PPI for a 5.5-inch phone showing the very same grid.'
    },
    {
      kind: 'formula',
      name: 'Pixel density (PPI)',
      latex: 'P = \\frac{\\sqrt{W^{2} + H^{2}}}{d}',
      note: 'the diagonal pixel count divided by the diagonal inches — 2,202.9 pixels over 24 inches gives about 92 PPI; over 5.5 inches, about 400.'
    },
    {
      kind: 'para',
      text: 'Read the last two steps of the derivation together. They carry the whole point. The same 2,202.9-pixel diagonal gives about 92 PPI on a 24-inch monitor and about 400 PPI on a 5.5-inch phone. Same census. Same diagonal count. Different inches. The pixels did not shrink — the cabinet did. And here the arithmetic of this section stops, and a whole discipline begins. How those pixels are painted — the rendering pipeline of geometry, lighting and motion — is the province of Computer Graphics, another book on this shelf. This lesson hands you the grid and the census. It sends the painting there.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'LCD panel', def: 'a liquid-crystal display: one light behind, and for every pixel a tiny shutter that passes more or less of it.' },
        { term: 'OLED panel', def: 'a display where every pixel is its own lamp — no backlight — so a black pixel can switch fully off.' },
        { term: 'refresh rate', def: 'how many complete pictures a display draws each second, in hertz (Hz).' },
        { term: 'frame budget', def: 'the time one frame may take: 1000 milliseconds divided by the refresh rate.' },
        { term: 'PPI (pixels per inch)', def: 'pixel density: the diagonal pixel count divided by the diagonal inches — a division, not a trick of the pixels.' }
      ]
    },

    // ---------------- the printers: a census ----------------
    {
      kind: 'heading',
      text: 'The Printers: a Census'
    },
    {
      kind: 'para',
      text: 'Turn now to paper. And begin, as with screens, with a census. The printer family tree has exactly two great branches. The split is mechanical, not electronic. The question is simple: how does the machine get its mark onto the page? The **impact** branch strikes. Some part of the printer physically hits an inked ribbon against the paper — like a stamp thumping down. The **non-impact** branch never strikes at all. It flings ink in droplets, or it fuses dry powder with heat. Every printer you will ever classify falls into one of these two branches. And examinations love the split, precisely because it is this clean.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — impact printer',
      text: 'An impact printer is said to be a printer that forms its marks by physical striking — a hammer, pin or wheel pressing ink onto the paper through a ribbon. In five-year-old words: an impact printer hits. Like a rubber stamp thumping onto paper, something must physically strike. Thus the dot matrix printer (pins striking) and the daisy wheel printer (a spinning character wheel striking) are impact printers.'
    },
    {
      kind: 'para',
      text: 'Here is how the two branches sort the classic members:'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the impact family: the dot matrix printer, whose pins strike an inked ribbon, and the daisy wheel printer, whose wheel hammers whole characters;',
        'the non-impact family: the inkjet printer, which flings tiny droplets of ink, and the laser printer, which melts toner on with heat.'
      ]
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — non-impact printer',
      text: 'A non-impact printer is said to be a printer that forms its marks without striking anything — ink flung from nozzles, or toner fused by heat. In five-year-old words: a non-impact printer never thumps. The ink arrives by flick, or by melt — nothing strikes. Thus the inkjet printer and the laser printer are the two great non-impact families, and neither one ever touches a ribbon.'
    },
    {
      kind: 'table',
      caption: 'The printer family tree: the impact branch versus the non-impact branch.',
      head: ['Family', 'Marking method', 'Members you will meet'],
      rows: [
        ['Impact', 'physical striking — pins or hammers press ink through a ribbon', 'dot matrix printer, daisy wheel printer'],
        ['Non-impact', 'no striking — ink flung in droplets, or toner fused with heat', 'inkjet printer, laser printer']
      ]
    },
    {
      kind: 'para',
      text: 'The impact branch is the older one and the noisier one. And it has one working trick the quiet branch cannot copy: physical pressure passes through. A dot matrix printer hammers its pins through a ribbon. The strike carries to the layers beneath. So carbon-copy and multi-part forms — the kind typically still found at tills, dispatch counters and warehouses — print legibly on every ply at once. Think of writing on a pad of paper, pressing hard: every sheet underneath gets the mark too. No inkjet or laser can press through a stack of forms. That single property, not nostalgia, is why impact printers survive in those corners of working life — long after the branch lost the desk.'
    },

    // ---------------- inkjet ----------------
    {
      kind: 'heading',
      text: 'The Inkjet Printer: Flinging Tiny Ink Drops'
    },
    {
      kind: 'para',
      text: 'The inkjet is the non-impact printer of the home desk. Its mechanism is exactly what the name says: a jet of ink. A print head sweeps across the paper. It carries a bank of tiny **nozzles** — little ink-flickers. Each nozzle flicks out droplets of ink, many per page, and the machine’s numbers place every droplet onto the paper’s grid of positions. No striking. No pressing. The mark is made by a droplet landing, like a tiny raindrop. The idea is simple to say and hard to build. That is why the droplet-flinging head is the heart — and typically the cost — of every home inkjet.'
    },
    {
      kind: 'para',
      text: 'How does a nozzle fling a droplet small enough to be invisible? There are two families of answers, and both deserve a name at concept level. In a thermal nozzle, a tiny heater boils a micro-bubble of vapour inside the ink chamber. The growing bubble kicks the droplet out of the opening — a small steam-powered flick. The printer still counts as non-impact, because nothing strikes the paper. In a piezoelectric nozzle, a small crystal flexes when electricity tickles it, and the flexing crystal pushes the droplet out — a crystal muscle doing the kicking. The two families coexist on the market. Both deliver droplets far finer than a hair.'
    },
    {
      kind: 'para',
      text: 'The ink itself comes in two households: dye and pigment. Dye inks dissolve their colour right through the liquid — like a fruit drink’s colour mixed into the water. They typically give the brighter, smoother page. Pigment inks hold tiny solid particles in suspension. They typically give the more durable, water-resistant page — the usual choice where a page must survive weather or decades. Both households were rarities until home inkjets arrived in the mid-1980s. The family has owned the home desk ever since. This book dates that arrival no more precisely than “the mid-1980s”. That is the honest level for our needs — no brand dates belong here.'
    },

    // ---------------- laser ----------------
    {
      kind: 'heading',
      text: 'The Laser Printer: Writing with Light'
    },
    {
      kind: 'para',
      text: 'The laser printer begins with a researcher staring at a photocopier. He asks: what could a beam of light do to this machine? In 1969, at Xerox, Gary Starkweather had the idea of using a laser beam to draw onto the copier drum — the same drum a photocopier already used, but written by light instead of by a projected image. The idea became a laboratory machine: EARS, developed at Xerox PARC in 1972. The first commercial implementation was the IBM 3800 in 1976. And the Xerox 9700 brought the family to market in 1977. Those early machines were big, institutional beasts. The mass market had to wait — and the wait ended in the 1980s.'
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The laser printer’s dated witnesses',
      text: 'The chain, in order: the idea — a laser beam drawing onto the copier drum — at Xerox in 1969, credited to Gary Starkweather; EARS, developed at Xerox PARC in 1972; the first commercial implementation, the IBM 3800, in 1976; the Xerox 9700, brought to market in 1977; the HP LaserJet, released in 1984 — the first laser printer meant for the mass market; and the Apple LaserWriter, introduced in 1985, carrying the PostScript page-description language. Dates beyond these you do not need, and this book invents none.'
    },
    {
      kind: 'para',
      text: 'Stripped to its bones, the laser printer is a drum, a laser, a powder and a hot roller. The drum is a cylinder. Its surface can hold an electrostatic charge — a sticky kind of electricity. The laser writes the page onto that charged surface as a pattern of light. The powder — **toner**, a dry ink in particle form — clings wherever the light wrote. The paper carries the powder away. And the hot roller melts it permanently into the fibres. Notice what the laser never does. It never traces letters as strokes, the way a pen would. It writes in dots, and the page it produces is a mosaic, like the screen’s. The whole page walks a six-beat cycle — one beat per transformation — and the machine repeats it for every page it prints. Learn it as the algorithm below, and as the ring drawn beneath it. The drum returns to beat 1 after every page.'
    },
    {
      kind: 'algorithm',
      title: 'The laser printer’s six-beat print cycle',
      lines: [
        { code: 'CHARGE — give the drum a uniform electrostatic charge', note: 'the drum starts every page blank, with the same charge everywhere.' },
        { code: 'WRITE — the laser draws the page on the drum with light', note: 'wherever the beam strikes, the charge is lifted. The image is now invisible — just a pattern of charge.' },
        { code: 'DEVELOP — toner clings where the laser wrote', note: 'the dry powder sticks only where the light wrote.' },
        { code: 'TRANSFER — the toner moves onto the paper', note: 'the paper rolls against the drum, and the pattern hops across.' },
        { code: 'FUSE — heat melts the toner into the page', note: 'a hot roller melts the powder on for good — that is why laser pages come out warm.' },
        { code: 'CLEAN — clear the drum for the next page', note: 'leftover powder is swept away, and the drum goes back to beat 1.' }
      ],
      note: 'six beats, one page: the drum goes round once per printed page, and the beat names are the words examinations ask for.'
    },
    {
      kind: 'figure',
      caption: 'The laser printer’s six beats on a ring: charge, write, develop, transfer, fuse, clean. The drum sits at the centre. Paper enters at transfer, and the warm page exits at fuse.',
      svg: out22PrinterLaserSvg()
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Note — why laser pages come out warm',
      text: 'Toner is a dry powder. And powder does not soak into paper — it must be melted on. The fuse beat presses the page through a heated roller. The toner fuses into the fibres as it cools, like cheese melting onto toast. The page you lift from the tray was through a hot press seconds earlier. That gentle warmth is the fingerprint of the fuse beat. And it is an honest way to tell a laser page from an inkjet one by touch alone.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'impact printer', def: 'a printer that marks by physically striking through a ribbon — dot matrix and daisy wheel.' },
        { term: 'non-impact printer', def: 'a printer that marks without any striking — inkjet (flung droplets) and laser (toner melted on).' },
        { term: 'nozzle (thermal / piezoelectric)', def: 'the inkjet’s droplet-flinger: a vapour bubble kicks the drop out (thermal), or a flexing crystal pushes it out (piezoelectric).' },
        { term: 'toner', def: 'the laser printer’s dry ink: a powder that clings where the light wrote, then melts onto the page for good.' },
        { term: 'DPI (dots per inch)', def: 'the printer’s density habit: dots per linear inch — square it for dots per square inch.' }
      ]
    },

    // ---------------- the printer’s mathematics ----------------
    {
      kind: 'heading',
      text: 'The Printer’s Arithmetic'
    },
    {
      kind: 'para',
      text: 'A printer’s quality, like a screen’s, is a census — and the counting unit is the dot. Printer quality is quoted in dots per inch — **dpi**. A 300 dpi printer lays 300 dots on every linear inch of paper, like 300 seeds along one row of a garden bed. The linear number is easy. The honest census is the square one. Why? Because a square inch of paper carries dots in both directions at once. One square inch at 300 dpi is a lattice 300 dots wide and 300 dots tall — $300^{2} = 90{,}000$ dots. Note the naming habit while you are here. Screens say PPI. Printers say dpi. It is the same arithmetic in different work clothes.'
    },
    {
      kind: 'example',
      title: 'Count one square inch at 300 dpi.',
      steps: [
        'A printer’s dpi counts dots along one linear inch. The area census is a square law.',
        'Take 300 dpi: one linear inch of paper carries 300 dots.',
        'Now, square it for the square inch: $300^{2} = 90{,}000$ dots.',
        'Hence one square inch at 300 dpi carries $90{,}000$ dots — and at 600 dpi it carries $360{,}000$: exactly four times more.'
      ]
    },
    {
      kind: 'formula',
      name: 'Dots per square inch',
      latex: 'D = d^{2}',
      note: 'd dots per linear inch give d² dots per square inch — the garden-bed rule: 300 dpi gives 90,000; 600 dpi gives 360,000.'
    },
    {
      kind: 'para',
      text: 'Now double the quality to 600 dpi, and watch the square law bite: $600^{2} = 360{,}000$ dots per square inch. Four times the census, from twice the linear density. You met this exact ×4 law in lesson 2.1, from the scanner’s side of the boundary. Doubling the samples per inch quadruples the census per square inch — whichever direction the numbers cross. The law’s derivation belongs to 2.1, and we do not re-prove it here. This lesson uses it, and uses it honestly: twice the dpi is four times the dots, never “twice as many”. That is the kinship of the whole chapter. One arithmetic, both halves of the handshake.'
    },
    {
      kind: 'para',
      text: 'Now put the census to work on the most familiar printed object there is: the snapshot photograph. A 4 × 6-inch print at 300 dpi carries $4 \\times 300 = 1200$ dots along its short side and $6 \\times 300 = 1800$ along its long one. That makes a census of $1200 \\times 1800 = 2{,}160{,}000$ dots — pleasingly close to the 1080p screen census. And that is one quiet reason a 300 dpi snapshot feels “screen-sharp” in the hand. The worked illustration below runs the arithmetic. Notice how the page census and the square-inch census give the same answer by two different routes — a check worth making a habit.'
    },
    {
      kind: 'example',
      title: 'The snapshot: a 4 × 6-inch photo at 300 dpi.',
      steps: [
        'A snapshot print measures 4 inches by 6 inches, printed at 300 dots per inch.',
        'Take each side: $4 \\times 300 = 1200$ dots along the short side, and $6 \\times 300 = 1800$ dots along the long side.',
        'Now, multiply for the census: $1200 \\times 1800 = 2{,}160{,}000$ dots.',
        'Hence the photo carries $2{,}160{,}000$ dots — pleasingly close to the 1080p screen census, on paper.'
      ]
    },
    {
      kind: 'para',
      text: 'Quality has a twin: speed, quoted in pages per minute — **ppm**. And speed, like pixel density and like the frame budget, is a division. A 20 ppm printer must finish a page every $60/20 = 3$ seconds. A 30 ppm printer finishes one every $60/30 = 2$ seconds. The numbers arrive by division, not by stopwatch. You can carry them in your head the way you carry the frame budget, and for the same reason: both are a pie of time, sliced by a count. The worked illustration below does the slicing for both speeds.'
    },
    {
      kind: 'example',
      title: 'The page budget: slicing a minute by pages.',
      steps: [
        'A printer’s speed is quoted in pages per minute. The page budget is the time one page may take.',
        'Take a 20 ppm printer: it must finish 20 pages inside 60 seconds.',
        'Now, divide: $60/20 = 3$ seconds per page.',
        'So, a 30 ppm printer: $60/30 = 2$ seconds per page.',
        'Hence the page budget is 3 seconds at 20 ppm and 2 seconds at 30 ppm — speed is a division, just like pixel density.'
      ]
    },

    // ---------------- sound output ----------------
    {
      kind: 'heading',
      text: 'Sound Output: from Numbers to Pressure Waves'
    },
    {
      kind: 'para',
      text: 'The third household turns numbers into sound. Its pipeline is short enough to say in one breath. The machine’s finished numbers — a long stream of samples, each one a number — flow into a **DAC**, a digital-to-analogue converter. The DAC turns each number into a voltage level. That voltage is still far too feeble to move anything. So it flows into an **amplifier**, which enlarges it — a megaphone for electricity. The enlarged voltage drives a speaker. The speaker’s cone pushes the air. And the ear catches the pressure wave. Numbers to voltage to motion to pressure: four steps, one direction, outwards. It is the input pipeline of lesson 2.1’s microphone, run backwards.'
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — DAC (digital-to-analogue converter)',
      text: 'A digital-to-analogue converter is said to be the unit that converts the machine’s finished numbers into a continuously varying voltage. In five-year-old words: the DAC is the number-un-picker — it reads a number and makes a matching level of electricity. Thus the DAC is the first beat of the sound pipeline: numbers in, voltage out — and the amplifier and speaker carry the wave the rest of the way to the ear.'
    },
    {
      kind: 'para',
      text: 'The speaker itself, said at concept level, is a magnet and a coil of wire — the **voice coil** — glued to a cone. Send current through the coil and it becomes an electromagnet. It pushes towards the permanent magnet, or pulls away. The signal’s current keeps reversing, so the coil is pushed and pulled — and the cone rides along with it. The cone’s to-and-fro pushes the air in front of it, like a hand fan making wind. And the push travels outward as a pressure wave. That is the whole mechanism at this level. Current pushes the coil. The cone pushes the air. The ear catches the wave. The finer acoustics of cabinets and resonance are a deeper study than this first census needs.'
    },
    {
      kind: 'para',
      text: 'The census of loudspeakers is a census of boxes. A speaker is always a box working on the air around it. Full-size loudspeakers are cabinets tuned to their drivers. Headphones are the same cabinet shrunk to cup your ear. Earbuds shrink it again, down to a seal in the canal. And a phone’s built-in speaker is the whole cabinet collapsed into a slit of the case — a small room, working on a small amount of air. The physics does not change across the census: magnet, coil, cone, air. Only the box changes, and the amount of air it can honestly move. Big boxes move big air. A phone’s slit moves less — and typically thins out at the bass end.'
    },

    // ---------------- the CD’s arithmetic ----------------
    {
      kind: 'heading',
      text: 'The CD’s Sampling Arithmetic'
    },
    {
      kind: 'para',
      text: 'Sound output has one worked arithmetic every computer-literate reader should own. It is the output twin of the microphone arithmetic from lesson 2.1. CD-quality audio samples the wave 44,100 times per second. It keeps 16 bits per sample. And it carries two channels for stereo. One second’s cost is the product of the three: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second, or 1411.2 kbps. The multiplication sits below as an equation. Learn it as a chain of three honest numbers, not as one big result. Then you can rebuild it whenever you need it.'
    },
    {
      kind: 'equation',
      latex: 'B = 44{,}100 \\times 16 \\times 2 = 1{,}411{,}200\\ \\text{bits per second} = 1411.2\\ \\text{kbps} \\tag{2}',
      note: 'The CD bitrate law: samples per second, times bits per sample, times channels — a chain of three little counts.'
    },
    {
      kind: 'formula',
      name: 'CD bitrate',
      latex: 'B = 44{,}100 \\times 16 \\times 2',
      note: '1,411,200 bits per second — 1411.2 kbps of 16-bit, 44.1 kHz stereo sound.'
    },
    {
      kind: 'para',
      text: 'Why 44,100, and not some rounder number? The honest answer is a ceiling named after **Nyquist**: a **sampling rate** of $f$ samples per second can only carry tones below $f/2$ hertz. Above that ceiling, tones fold down into false, lower ones. Halve the CD’s rate and the ceiling is $44{,}100/2 = 22{,}050$ Hz. The human ear, at its young best, tops out at about 20,000 Hz — a ballpark, honestly labelled. So 44,100 was chosen to overtop hearing with room to spare. And the **Red Book** standard that fixed 44.1 kHz and 16 bits was published in 1980. The margin, not the mystique, is the reason for the number.'
    },
    {
      kind: 'example',
      title: 'The Nyquist ceiling of the CD.',
      steps: [
        'A sampling rate of $f$ samples per second can only carry tones below $f/2$ — the Nyquist ceiling.',
        'Take the CD’s rate: $f = 44{,}100$ samples per second.',
        'Now, halve it: $44{,}100/2 = 22{,}050$ Hz.',
        'So, compare with hearing: the ear tops out at about $20{,}000$ Hz — a ballpark, honestly labelled.',
        'Hence the CD’s Nyquist ceiling of 22,050 Hz sits comfortably above the roughly 20,000 Hz ceiling of human hearing.'
      ]
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Note — why 44.1 kHz, and not “40-something”',
      text: 'The Nyquist ceiling halves the sampling rate: 44,100 samples per second carry tones only below 22,050 Hz. And that comfortably overtops the roughly 20,000 Hz ceiling of human hearing — the margin is the whole point. The Red Book standard that fixed 44.1 kHz and 16 bits for the compact disc was published in 1980. Every CD arithmetic in this lesson descends from that pair of numbers.'
    },
    {
      kind: 'para',
      text: 'The 16 bits per sample — the **bit depth** — have their own census. And it is chapter 1’s powers ladder again: $2^{16} = 65{,}536$ possible levels per sample. Compare 8-bit audio’s $2^{8} = 256$ levels. The gap is a factor of exactly 256. Each 16-bit sample distinguishes 256 times more levels than an 8-bit one. That is why 8-bit audio sounds stepped, like a staircase, where CD audio sounds smooth, like a slide. The pixel family keeps the same ladder: a 24-bit colour pixel reaches $2^{24} = 16{,}777{,}216$ colours, as counted earlier. One ladder, pixel and sample alike. Bits are bits, whichever side of the output boundary carries them.'
    },
    {
      kind: 'terms',
      items: [
        { term: 'DAC (digital-to-analogue converter)', def: 'the number-un-picker: it turns each finished number into a voltage level — the first beat of the sound pipeline.' },
        { term: 'amplifier', def: 'the unit that makes the DAC’s feeble voltage strong enough to push a speaker cone.' },
        { term: 'voice coil', def: 'the coil of wire on the speaker’s cone; current in it pushes the coil towards or away from the magnet.' },
        { term: 'sampling rate', def: 'how many samples are taken each second; the CD’s is 44,100, whose Nyquist ceiling is 22,050 Hz.' },
        { term: 'bit depth', def: 'the bits kept per sample; 16 bits give 65,536 possible levels — 256 times the 256 of 8-bit audio.' }
      ]
    },

    // ---------------- the output census: a synthesis ----------------
    {
      kind: 'heading',
      text: 'The Output Census: Putting It All Together'
    },
    {
      kind: 'para',
      text: 'From the census of one pixel to the payload of a 74-minute disc, this lesson has done nothing but count. And the counting deserves one honest gathering. Every output device met here is a transducer in reverse: it turns the machine’s finished numbers into something a human sense can catch. The microphone, camera and keyboard of lesson 2.1 point in. These point out. The table below is the whole lesson in three rows: what each household turns numbers into, and which sense receives. How well each device serves its human — glare, flicker, unreadable fonts, blasting volume — is a question of usability. That belongs to lesson 2.3 “Interacting Well: the First Usability Instincts”, and at full depth to the book Human-Computer Interaction. This lesson built the census. The next lesson asks what the census is for.'
    },
    {
      kind: 'table',
      caption: 'The output census: every output device is a transducer running in reverse.',
      head: ['Output device household', 'What the numbers become', 'Which human sense receives'],
      rows: [
        ['the screen', 'light — a grid of pixels', 'the eye'],
        ['the printer', 'ink or toner on paper', 'the hand and the eye'],
        ['the speaker', 'pressure waves in the air', 'the ear']
      ]
    },
    {
      kind: 'para',
      text: 'From the above discussion, one thing follows: output is the mirror of input. Same boundary. Same censuses. Same arithmetic — crossed in the opposite direction. The trip ends in light, ink and pressure, instead of beginning with keystrokes, photographs and sound.'
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'an output device is a transducer running in reverse — it turns the machine’s finished numbers into light, ink or pressure waves for a human sense;',
        'the pixel is the tiny lamp of every screen, and the 1080p census is $1920 \\times 1080 = 2{,}073{,}600$ pixels — exactly 16:9, since $17{,}280$ comes out both ways;',
        'the honest cousin $1366 \\times 768$ holds $1{,}049{,}088$ pixels and is “16:9” only after rounding up from $1365\\tfrac{1}{3}$ — so check labels with arithmetic;',
        'the frame budget is $1000/f$ milliseconds — 33.3 ms at 30 Hz, 16.7 ms at 60 Hz, 6.9 ms at 144 Hz;',
        'pixel density is a division: the same 2,202.9-pixel diagonal gives about 92 PPI on a 24-inch monitor and about 400 PPI on a 5.5-inch phone;',
        'printers split into impact (dot matrix, daisy wheel) and non-impact (inkjet, laser), and the laser walks six beats — charge, write, develop, transfer, fuse, clean — leaving pages warm;',
        'DPI is a square law: 300 dpi means $90{,}000$ dots per square inch, and doubling to 600 dpi gives exactly four times more — $360{,}000$;',
        'CD-quality sound streams $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second, and its Nyquist ceiling of 22,050 Hz overtops human hearing’s roughly 20,000 Hz.'
      ]
    },

    // ---------------- exam corner ----------------
    {
      kind: 'heading',
      text: 'Exam Corner'
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Corner — what examinations ask of output devices',
      text: 'Banking, SSC and school/board computer-awareness papers keep five habits around output devices: (i) classify-the-device — which of a listed set is an output device; (ii) the impact-versus-non-impact split — dot matrix and daisy wheel on one side, inkjet and laser on the other; (iii) the laser-printer history chain — 1969 idea, 1972 EARS, 1976 IBM 3800, 1977 Xerox 9700, 1984 HP LaserJet, 1985 Apple LaserWriter; (iv) the panel families — LCD, LED and OLED, and the CRT that faded; (v) DPI arithmetic — dots per square inch and the ×4 law. The exercises below drill all five habits. These are exam-style — original items written in the examination idiom, not real past-paper questions.'
    },

    // ---------------- quiz ----------------
    {
      kind: 'heading',
      text: 'Check Your Understanding'
    },
    {
      kind: 'quiz',
      items: [
        {
          q: 'Which one of these is an output device?',
          options: ['A trackball', 'A computer monitor', 'A flatbed scanner', 'A webcam'],
          answer: 1,
          explain: 'A monitor turns the machine’s finished numbers into light on a grid of pixels, and the eye receives it — so it is an output device. A trackball, a flatbed scanner and a webcam all carry information the other way: from the human to the machine. They are input devices — the material of lesson 2.1.'
        },
        {
          q: 'A screen grid of $1920 \\times 1080$ pixels holds how many pixels?',
          options: ['1,049,088', '1,411,200', '2,073,600', '16,777,216'],
          answer: 2,
          explain: 'The census multiplies width by height: 1920 × 1080 = 2,073,600 pixels. 1,049,088 is the census of the honest cousin, 1366 × 768. 1,411,200 is the CD’s bitrate in bits per second — a sound number, not a screen one. And 16,777,216 is the colour census of a single 24-bit pixel — a different census altogether.'
        },
        {
          q: 'A dot matrix printer belongs to which family?',
          options: [
            'the impact family — its pins strike an inked ribbon',
            'the non-impact family — it flings ink droplets',
            'the non-impact family — it fuses toner with heat',
            'neither family — it is an input device'
          ],
          answer: 0,
          explain: 'A dot matrix printer marks paper physically. Its pins strike through an inked ribbon, so it is an impact printer — the family that survives where carbon-copy forms matter. Flung droplets describe the inkjet. Fused toner describes the laser. Both are non-impact. And a printer of any family hands results out of the machine, so “input device” is simply the wrong side of the boundary.'
        },
        {
          q: 'At a refresh rate of $60$ Hz, what is the frame budget?',
          options: ['33.3 ms', '16.7 ms', '6.9 ms', '60 ms'],
          answer: 1,
          explain: 'The budget is 1000/f milliseconds: 1000/60 ≈ 16.7 ms per frame. 33.3 ms belongs to a 30 Hz panel. 6.9 ms belongs to a 144 Hz one. And 60 ms confuses the rate in hertz with a duration — hertz counts frames per second, not milliseconds.'
        },
        {
          q: 'Which printer was the first laser printer intended for the mass market?',
          options: [
            'the Xerox 9700, brought to market in 1977',
            'the IBM 3800, the first commercial implementation, 1976',
            'the Apple LaserWriter of 1985, carrying PostScript',
            'the HP LaserJet, released in 1984'
          ],
          answer: 3,
          explain: 'The HP LaserJet, released in 1984, was the first laser printer intended for mass-market sales. The Xerox 9700 of 1977 and the IBM 3800 of 1976 were big commercial machines, not mass-market ones. The Apple LaserWriter followed in 1985. It is remembered for carrying the PostScript page-description language, not for being first to the mass market.'
        }
      ]
    },

    // ---------------- exercises ----------------
    {
      kind: 'heading',
      text: 'Exercises'
    },
    {
      kind: 'exercises',
      title: 'Exercises — fifteen questions in six levels',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Here is a list — keyboard, screen, mouse, printer, scanner, speaker. Which of them are output devices? And what do the machine’s finished numbers become in each case?',
              solution: [
                'The lesson’s census names three output households: the screen, the printer and the speaker.',
                'Check each listed device against the boundary. An output device carries the machine’s finished numbers out across the output unit, to a human sense.',
                'So, the screen, the printer and the speaker stand on the output side. The keyboard, the mouse and the scanner are input devices — the material of lesson 2.1.',
                'Hence the output devices are the screen (numbers become light for the eye), the printer (numbers become ink on paper for the hand) and the speaker (numbers become pressure waves for the ear).'
              ],
              answer: 'the screen, the printer and the speaker — light, ink and pressure waves; the keyboard, mouse and scanner are input devices'
            },
            {
              q: 'A commonly sold laptop grid is $1366 \\times 768$. Count its little lamps — how many pixels does it hold?',
              solution: [
                'A pixel census multiplies the grid’s width by its height — the census law of this lesson.',
                'Take the width 1366 and the height 768, and multiply: $1366 \\times 768 = 1{,}049{,}088$.',
                'Check the size of the answer: a million-odd pixels — roughly half the 1080p census of $2{,}073{,}600$.',
                'Hence the $1366 \\times 768$ grid holds $1{,}049{,}088$ pixels — the honest 16:9 cousin counted above, as the census strip below shows.'
              ],
              answer: '1,049,088 pixels',
              figures: [
                {
                  caption: 'The census strip: 1366 across, times 768 down, gives 1,049,088 pixels.',
                  svg: out22CensusStripSvg()
                }
              ]
            }
          ]
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A shop labels a $1366 \\times 768$ screen “16:9”. Is the label exact? Check it.',
              solution: [
                'A grid is exactly 16:9 only when sixteen times its height equals nine times its width — the aspect check.',
                'Take the ideal width for a height of 768: $768 \\times 16/9 = 1365\\tfrac{1}{3}$ pixels.',
                'Now, compare: the ideal width is $1365\\tfrac{1}{3}$ pixels, but the panel is 1366 wide — one pixel more than the ideal.',
                'Hence the label is honest only after rounding up: the grid is nearly 16:9, not exactly 16:9. Check the maker’s arithmetic before trusting the label.'
              ],
              answer: 'not exact — the ideal width is 1365⅓ pixels, and 1366 rounds it up'
            },
            {
              q: 'Work out the frame budget at 30 Hz, 60 Hz and 144 Hz. Then arrange the three budgets in order.',
              solution: [
                'The frame budget is the time one frame may take: $T = 1000/f$ milliseconds for a refresh rate $f$ in hertz.',
                'Take 30 Hz: $1000/30 = 33.3$ ms per frame.',
                'Now, 60 Hz: $1000/60 = 16.7$ ms per frame.',
                'So, 144 Hz: $1000/144 = 6.9$ ms per frame.',
                'Hence the budgets fall in order 33.3 ms, 16.7 ms, 6.9 ms — the faster the refresh, the tighter the budget, as the ladder below shows.'
              ],
              answer: '33.3 ms at 30 Hz; 16.7 ms at 60 Hz; 6.9 ms at 144 Hz — decreasing',
              figures: [
                {
                  caption: 'The frame-budget ladder: each bar’s length is that rate’s frame budget, in milliseconds.',
                  svg: out22FrameLadderSvg()
                }
              ]
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A phone shows the same 1080p grid — held portrait, $1080 \\times 1920$ — on a 5.5-inch diagonal. Work out its pixel density.',
              solution: [
                'The grid is the 1080p census turned portrait. So the diagonal pixel count is unchanged: about $2202.9$ pixels — the same hypotenuse from the PPI derivation.',
                'Take that diagonal count: $2202.9$ pixels on the diagonal, however the grid is held.',
                'Now, divide by the phone’s diagonal, 5.5 inches: $2202.9/5.5 \\approx 400.5$ PPI.',
                'Check it honestly: $400.5$ is “about 400 PPI” — the same census the 24-inch monitor spreads to about 92 PPI.',
                'Hence the phone’s density is about 400 pixels per inch — density is a division, not a property of the pixels, as the triangle below shows.'
              ],
              answer: 'about 400.5 PPI — “about 400 pixels per inch”',
              figures: [
                {
                  caption: 'The PPI triangle: legs of 1080 px and 1920 px, hypotenuse 2,202.9 px — divided by the 5.5-inch diagonal.',
                  svg: out22PpiTriangleSvg()
                }
              ]
            },
            {
              q: 'Compare one square inch printed at 300 dpi with one printed at 600 dpi. By what factor does the dot census grow?',
              solution: [
                'Dots per square inch is a square law: $d$ dots per linear inch give $d^{2}$ dots per square inch.',
                'Take 300 dpi: $300^{2} = 90{,}000$ dots per square inch.',
                'Now, 600 dpi: $600^{2} = 360{,}000$ dots per square inch.',
                'So, divide the two: $360{,}000/90{,}000 = 4$ — exactly four.',
                'Hence doubling the dots per inch multiplies the dots per square inch by exactly 4 — the same ×4 law met from the scanner side in lesson 2.1, drawn in the two square inches below.'
              ],
              answer: 'from 90,000 to 360,000 dots per square inch — a factor of exactly 4',
              figures: [
                {
                  caption: 'One square inch at 300 dpi beside one at 600 dpi: twice the dpi, four times the dots.',
                  svg: out22DpiGridsSvg()
                }
              ]
            },
            {
              q: 'A 4 × 6-inch photo is printed at 300 dpi. Count its dots two different ways, and check that both routes agree.',
              solution: [
                'The photo is 4 inches by 6 inches, printed at 300 dots per linear inch.',
                'Take each side: $6 \\times 300 = 1800$ dots along the long side, and $4 \\times 300 = 1200$ dots along the short side.',
                'Now, multiply for the census: $1200 \\times 1800 = 2{,}160{,}000$ dots.',
                'Check it the second way: the photo covers $4 \\times 6 = 24$ square inches, and each square inch at 300 dpi carries $90{,}000$ dots, so $24 \\times 90{,}000 = 2{,}160{,}000$ — the same census.',
                'Hence the 4 × 6 photo at 300 dpi carries $2{,}160{,}000$ dots, by either route.'
              ],
              answer: '1200 × 1800 = 2,160,000 dots — confirmed by 24 square inches × 90,000 dots per square inch'
            }
          ]
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Work out the bitrate of one second of CD-quality stereo: 44,100 samples per second, 16 bits per sample, two channels.',
              solution: [
                'The bitrate multiplies the three quantities: samples per second, bits per sample, and channels.',
                'Take the samples: $44{,}100$ every second, each carrying $16$ bits, on $2$ channels.',
                'Now, multiply: $44{,}100 \\times 16 \\times 2 = 1{,}411{,}200$ bits per second.',
                'So, in kilobits: $1{,}411{,}200/1000 = 1411.2$ kbps.',
                'Hence one second of CD-quality stereo costs $1{,}411{,}200$ bits — 1411.2 kbps — the output twin of the microphone arithmetic of lesson 2.1, laid out on the ruler below.'
              ],
              answer: '1,411,200 bits per second = 1411.2 kbps',
              figures: [
                {
                  caption: 'One second of CD stereo drawn as a labelled ruler: 44,100 samples, 16 bits each, two channels — not to scale.',
                  svg: out22CdStripSvg()
                }
              ]
            },
            {
              q: 'Exam-style (an original item in the examination idiom, not a real past-paper question): put the laser printer’s witnesses in chronological order — (A) the HP LaserJet, released 1984; (B) the laser idea at Xerox, 1969; (C) the IBM 3800, the first commercial implementation, 1976; (D) EARS at Xerox PARC, 1972; (E) the Xerox 9700, brought to market 1977; (F) the Apple LaserWriter, 1985.',
              solution: [
                'The chain runs by year, so check each dated witness in turn.',
                'Take the earliest: the idea itself, at Xerox in 1969 — Gary Starkweather’s laser beam drawing onto the copier drum — so B leads.',
                'Now, order the rest by their pinned years: EARS at Xerox PARC in 1972, the IBM 3800 in 1976, the Xerox 9700 in 1977, the HP LaserJet in 1984, and the Apple LaserWriter in 1985.',
                'Hence the order is B (1969), D (1972), C (1976), E (1977), A (1984), F (1985).'
              ],
              answer: 'B → D → C → E → A → F — 1969, 1972, 1976, 1977, 1984, 1985'
            },
            {
              q: 'Exam-style pair (original items in the examination idiom, not real past-paper questions): (i) which of these is an output device — a barcode reader, a monitor, a light pen, a microphone? (ii) sort the laser printer and the dot matrix printer into impact or non-impact.',
              solution: [
                'Part (i): check each device against the boundary — which one carries the machine’s finished numbers out to a human sense?',
                'So, the monitor is the output device; a barcode reader, a light pen and a microphone all hand information in — input devices of lesson 2.1.',
                'Part (ii): take the marking method. The laser printer melts toner on with heat and strikes nothing, so it is non-impact. The dot matrix pins strike an inked ribbon, so it is impact.',
                'Hence (i) the monitor; (ii) the laser printer is non-impact, the dot matrix printer is impact.'
              ],
              answer: '(i) the monitor; (ii) laser printer — non-impact; dot matrix printer — impact'
            }
          ]
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A US Letter page (8.5 inches by 11 inches) is printed at 300 dpi. Count the dots in one colour layer. Then say honestly why a full colour page’s census is larger.',
              solution: [
                'The page is 8.5 inches by 11 inches, printed at 300 dots per linear inch.',
                'Take each side: $8.5 \\times 300 = 2550$ dots across, and $11 \\times 300 = 3300$ dots down.',
                'Now, multiply: $2550 \\times 3300 = 8{,}415{,}000$ dots in one colour layer.',
                'So, state it honestly: this is the census of one colour layer. A colour page layers several such censuses, one per ink — exactly as 2.1’s scanner arithmetic counted a layer at a time.',
                'Hence one US Letter layer at 300 dpi carries $8{,}415{,}000$ dots.'
              ],
              answer: '2550 × 3300 = 8,415,000 dots per colour layer'
            },
            {
              q: 'A full CD holds 74 minutes of this stereo stream. How many bytes is that? And roughly how many mebibytes?',
              solution: [
                'The stream runs at $1{,}411{,}200$ bits per second, as computed above.',
                'Take the seconds: 74 minutes is $74 \\times 60 = 4440$ seconds.',
                'Now, gather the whole chain in one line, converting bits to bytes at the end: $44{,}100 \\times 16 \\times 2 \\times 74 \\times 60/8 = 783{,}216{,}000$ bytes.',
                'So, in mebibytes: $783{,}216{,}000/2^{20} \\approx 747$ MiB — a mebibyte being $2^{20}$ bytes.',
                'Hence the disc carries $783{,}216{,}000$ bytes, about 747 MiB — roughly three-quarters of a billion bytes.'
              ],
              answer: '783,216,000 bytes ≈ 747 MiB — roughly three-quarters of a billion bytes'
            },
            {
              q: 'How many possible levels can a 16-bit audio sample tell apart? Compare it with 8-bit audio, and state the factor between them.',
              solution: [
                'A sample of $b$ bits distinguishes $2^{b}$ levels — the powers ladder of chapter 1.',
                'Take 16-bit audio: $2^{16} = 65{,}536$ possible levels per sample.',
                'Now, 8-bit audio: $2^{8} = 256$ levels.',
                'So, the factor: $65{,}536/256 = 256$ — exactly 256 times finer.',
                'Hence 16-bit audio carries 65,536 levels per sample — 256 times the 256 levels of 8-bit audio; the pixel’s 24-bit colour cousin reaches $2^{24} = 16{,}777{,}216$ colours on the same ladder.'
              ],
              answer: '65,536 levels; 256 levels at 8 bits; the factor is exactly 256'
            }
          ]
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Argue, via Nyquist, why 44,100 samples per second are enough for music aimed at the human ear.',
              solution: [
                'The claim to argue: 44,100 samples per second is enough to carry any tone the human ear can catch.',
                'Take the Nyquist ceiling: a sampling rate of $f$ samples per second carries only tones below $f/2$ hertz — the ceiling of the rate.',
                'Now, compute the CD’s ceiling: $44{,}100/2 = 22{,}050$ Hz.',
                'So, compare with hearing: the human ear’s ceiling is about $20{,}000$ Hz — a ballpark, honestly labelled.',
                'Check the margin: $22{,}050$ Hz sits comfortably above about $20{,}000$ Hz, leaving headroom before the ceiling bites.',
                'Hence 44.1 kHz suffices: its Nyquist ceiling of 22,050 Hz overtops the roughly 20,000 Hz ceiling of human hearing, so no audible tone escapes the census.'
              ],
              answer: '44,100/2 = 22,050 Hz > about 20,000 Hz — the Nyquist ceiling overtops human hearing'
            },
            {
              q: 'Prove the ×4 law: if a printer’s linear dot density doubles, its dots-per-square-inch census quadruples.',
              solution: [
                'Let the printer lay $d$ dots per linear inch; the claim to prove is that doubling $d$ multiplies the areal census by exactly 4.',
                'Take one square inch: it spans $d$ dot-columns across and $d$ dot-rows down, so its census is $d \\times d = d^{2}$ dots.',
                'Now, double the density to $2d$: the same square inch spans $2d$ columns and $2d$ rows, so its census is $(2d)^{2} = 4d^{2}$.',
                'So, compare: $4d^{2}$ against $d^{2}$ — the ratio is exactly 4, whatever $d$ may be.',
                'Hence doubling the linear density always quadruples the areal census — the ×4 law, proved from area alone.'
              ],
              answer: '(2d)² = 4d² — the areal census grows by exactly 4, whatever d may be'
            }
          ]
        }
      ]
    }
  ]
}



// ------------------------------------------------------------------
// lesson 2.3 — authored by the CS RUN 4 swarm (the cf23 agent), integrated verbatim
// ------------------------------------------------------------------
// (the assembler strips this import line and the `export ` keyword)

// ------------------------------------------------------------------
// BODY FIGURE 1 — the timeline cascade 1945 -> 1985 (with the price
// ladder 16,595 -> 9,995 -> 2,495 visible)
// ------------------------------------------------------------------
