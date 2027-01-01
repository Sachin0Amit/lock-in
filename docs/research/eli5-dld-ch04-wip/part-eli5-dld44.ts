
// ==================== seat 44 — part-dld44-a.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part A: the six SVG builders (used anywhere in the lesson) + the
 * FIRST third of the blocks (the opening + the BCD→excess-3 flagship).
 * House palette: ink #1e293b, muted #64748b, accent #2563eb,
 * accent2 #7c3aed, success #059669, warn #d97706, danger #dc2626;
 * thin lines 1.0–2.0; viewBox margins ≥ 8 px; every figure aria-labelled.
 * ===================================================================== */

const DLD44_FONT = 'ui-sans-serif, system-ui, sans-serif'
const DLD44_HALO = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'

const dld44T = (x: number, y: number, s: string, fill: string, size = 12, weight = 400, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${DLD44_HALO}>${s}</text>`

/** AND-shape body: rectangle with a right semicircular cap. */
export function dld44And(x: number, y: number, w: number, h: number): string {
  const r = h / 2
  return `<path d="M ${x} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>`
}

/** OR-shape body: concave left edge, curved flanks meeting at a right tip. */
export function dld44Or(x: number, y: number, w: number, h: number): string {
  return `<path d="M ${x} ${y} Q ${x + 0.62 * w} ${y} ${x + w} ${y + h / 2} Q ${x + 0.62 * w} ${y + h} ${x} ${y + h} Q ${x + 0.42 * h} ${y + h / 2} ${x} ${y} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>`
}

/** Inversion bubble — the small circle that marks complementation. */
export function dld44Bubble(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>`
}

/** NOT gate: triangle plus output bubble, input at (x, y). */
export function dld44Not(x: number, y: number, s = 24): string {
  return (
    `<path d="M ${x} ${y - s / 2} L ${x + s} ${y} L ${x} ${y + s / 2} Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>` +
    dld44Bubble(x + s + 4.5, y)
  )
}

/** Wire through points (right-angle elbows). */
export function dld44Wire(pts: number[][]): string {
  return `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#1e293b" stroke-width="1.4"/>`
}

/** Junction dot: one wire genuinely branching into two. */
export function dld44Dot(cx: number, cy: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#1e293b"/>`
}

/** NAND package: AND shape with an output bubble. */
function dld44Nand(x: number, y: number, w: number, h: number): string {
  return dld44And(x, y, w, h) + dld44Bubble(x + w + 4.5, y + h / 2)
}

/** NOR package: OR shape with an output bubble. */
function dld44Nor(x: number, y: number, w: number, h: number): string {
  return dld44Or(x, y, w, h) + dld44Bubble(x + w + 4.5, y + h / 2)
}

/* ------------------------------------------------------------------ */
/* The K-map quartet engine: one shared mini-map renderer for the      */
/* forward (BCD→excess-3) and reverse (excess-3→BCD) solution figures. */
/* ------------------------------------------------------------------ */

const DLD44_GRAY = [0, 1, 3, 2] // Gray-order display index for rows/columns
const DLD44_GROUP_COLORS = ['#2563eb', '#7c3aed', '#059669'] // term 1, 2, 3
const DLD44_GROUP_INSETS = [2.5, 6, 4]

/**
 * One 4-variable mini map: cell grid 4×4 (cell 34×30), ones / zeros / X
 * content, group outlines in term order, title and expression lines.
 * groups: per term, a list of [col, row, colSpan, rowSpan] cell blocks.
 */
function dld44MiniMap(
  x0: number, y0: number, title: string, ones: number[], dcs: number[],
  groups: number[][][], expr: string,
): string {
  const cw = 34, chh = 30
  let s = ''
  // column headers (CD) and row headers (AB), Gray order
  for (let c = 0; c < 4; c++) {
    s += dld44T(x0 + c * cw + cw / 2, y0 - 8, ['00', '01', '11', '10'][c], '#2563eb', 10.5, 600)
  }
  for (let r = 0; r < 4; r++) {
    s += dld44T(x0 - 9, y0 + r * chh + 19, ['00', '01', '11', '10'][r], '#2563eb', 10.5, 600, 'end')
  }
  // cells
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = DLD44_GRAY[r] * 4 + DLD44_GRAY[c]
      const cx = x0 + c * cw, cy = y0 + r * chh
      const isOne = ones.includes(m), isDc = dcs.includes(m)
      const fill = isOne ? '#2563eb' : isDc ? '#d97706' : '#ffffff'
      const op = isOne ? 0.13 : isDc ? 0.13 : 1
      s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${chh}" fill="${fill}" fill-opacity="${op}" stroke="#1e293b" stroke-width="1"/>`
      const label = isOne ? '1' : isDc ? 'X' : '0'
      const color = isOne ? '#1e293b' : isDc ? '#d97706' : '#94a3b8'
      s += dld44T(cx + cw / 2, cy + 19, label, color, isOne || isDc ? 11 : 10.5, isOne || isDc ? 700 : 400)
    }
  }
  // group outlines, colored by term order
  groups.forEach((term, ti) => {
    for (const [c, r, sc, sr] of term) {
      const ins = DLD44_GROUP_INSETS[ti]
      s += `<rect x="${x0 + c * cw + ins}" y="${y0 + r * chh + ins}" width="${sc * cw - 2 * ins}" height="${sr * chh - 2 * ins}" fill="none" stroke="${DLD44_GROUP_COLORS[ti]}" stroke-width="2"/>`
    }
  })
  s += dld44T(x0 + 68, y0 - 32, title, '#1e293b', 12, 700)
  s += dld44T(x0 + 68, y0 + 138, expr, '#1e293b', 11, 700)
  return s
}

/** BODY FIGURE 1 — the BCD→excess-3 map quartet with the minimal groups. */
export function dld44ForwardMapsSvg(): string {
  const dc = [10, 11, 12, 13, 14, 15]
  const wMap = dld44MiniMap(46, 84, 'w — ones at 5, 6, 7, 8, 9', [5, 6, 7, 8, 9], dc,
    [[[1, 1, 2, 2]], [[2, 1, 2, 2]], [[0, 2, 4, 2]]], 'w = BD + BC + A · 5 literals')
  const xMap = dld44MiniMap(270, 84, 'x — ones at 1, 2, 3, 4, 9', [1, 2, 3, 4, 9], dc,
    [[[1, 0, 2, 1], [1, 3, 2, 1]], [[2, 0, 2, 1], [2, 3, 2, 1]], [[0, 1, 1, 2]]], 'x = B′D + B′C + BC′D′ · 7 literals')
  const yMap = dld44MiniMap(46, 272, 'y — ones at 0, 3, 4, 7, 8', [0, 3, 4, 7, 8], dc,
    [[[0, 0, 1, 4]], [[2, 0, 1, 4]]], 'y = C′D′ + CD · 4 literals')
  const zMap = dld44MiniMap(270, 272, 'z — ones at 0, 2, 4, 6, 8', [0, 2, 4, 6, 8], dc,
    [[[0, 0, 1, 4], [3, 0, 1, 4]]], 'z = D′ · 1 literal')
  const head = dld44T(235, 20, 'The BCD→excess-3 map quartet', '#1e293b', 13.5, 700)
  const sub = dld44T(235, 38, 'rows AB, columns CD, Gray order; X = don\'t-care', '#64748b', 11)
  const tail = dld44T(235, 428, 'group colors in term order: blue, purple, green', '#64748b', 10.5)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 440" role="img" aria-label="Four Karnaugh maps for the BCD to excess-3 converter, one per output w, x, y and z, each with ones, zeros and six don't-care marks in the bottom rows, and group outlines colored by term order: w reads BD plus BC plus A at five literals, x reads B-prime D plus B-prime C plus B C-prime D-prime at seven literals, y reads C-prime D-prime plus C D at four literals, and z reads D-prime at a single literal." font-family="${DLD44_FONT}">${head}${sub}${wMap}${xMap}${yMap}${zMap}${tail}</svg>`
}

/** BODY FIGURE 2 — the NAND transformation panel for F, wire for wire. */
export function dld44NandPanelSvg(): string {
  const p: string[] = []
  p.push(dld44T(280, 20, 'The NAND transformation of F = (A + B′)(C + D) + AC′', '#1e293b', 13.5, 700))
  p.push(dld44T(280, 35, 'wire-for-wire — census 7 → 9 → 5, engine-equal on all 16 rows', '#64748b', 11))
  // ---------- panel A: AND-OR-NOT, 7 gates ----------
  p.push(dld44T(36, 53, 'AND-OR-NOT — 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates', '#2563eb', 12, 600, 'start'))
  p.push(dld44T(36, 84, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 112, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 154, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 182, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 80], [158, 80], [158, 72], [172, 72]]))
  p.push(dld44Wire([[42, 108], [100, 108]]))
  p.push(dld44Wire([[133, 108], [158, 108], [158, 94], [172, 94]]))
  p.push(dld44Wire([[42, 150], [158, 150], [158, 144], [172, 144]]))
  p.push(dld44Wire([[42, 178], [158, 178], [158, 166], [172, 166]]))
  p.push(dld44Wire([[236, 82], [264, 82], [264, 106], [290, 106]]))
  p.push(dld44Wire([[236, 154], [264, 154], [264, 134], [290, 134]]))
  p.push(dld44Dot(64, 80))
  p.push(dld44Wire([[64, 80], [64, 200], [290, 200]]))
  p.push(dld44Dot(96, 150))
  p.push(dld44Wire([[96, 150], [96, 222], [196, 222]]))
  p.push(dld44Wire([[229, 222], [262, 222], [262, 228], [290, 228]]))
  p.push(dld44Wire([[354, 120], [380, 120], [380, 148], [402, 148]]))
  p.push(dld44Wire([[354, 214], [380, 214], [380, 180], [402, 180]]))
  p.push(dld44Wire([[470, 164], [500, 164]]))
  p.push(dld44Not(100, 108))
  p.push(dld44Or(172, 58, 64, 48))
  p.push(dld44Or(172, 130, 64, 48))
  p.push(dld44And(290, 92, 64, 56))
  p.push(dld44Not(196, 222))
  p.push(dld44And(290, 186, 64, 56))
  p.push(dld44Or(402, 132, 68, 64))
  p.push(dld44T(204, 86, 'g1', '#64748b', 9.5, 600))
  p.push(dld44T(204, 158, 'g2', '#64748b', 9.5, 600))
  p.push(dld44T(322, 124, 'g3', '#64748b', 9.5, 600))
  p.push(dld44T(322, 218, 'g4', '#64748b', 9.5, 600))
  p.push(dld44T(436, 168, 'g5', '#64748b', 9.5, 600))
  p.push(dld44T(508, 168, 'F', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(280, 258, 'the algebra\'s drawing — two NOT gates make B′ and C′', '#64748b', 11.5))
  // ---------- panel B: NAND-only, 5 gates ----------
  p.push(dld44T(36, 288, 'NAND-only — 5 NAND gates, complemented inputs A′, C′, D′', '#7c3aed', 12, 600, 'start'))
  p.push(dld44T(36, 320, 'A′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 344, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 376, 'C′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 400, 'D′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 428, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 316], [158, 316], [158, 308], [172, 308]]))
  p.push(dld44Wire([[42, 340], [158, 340], [158, 332], [172, 332]]))
  p.push(dld44Wire([[42, 372], [172, 372]]))
  p.push(dld44Wire([[42, 396], [172, 396]]))
  p.push(dld44Dot(96, 372))
  p.push(dld44Wire([[96, 372], [96, 442], [290, 442]]))
  p.push(dld44Wire([[42, 424], [158, 424], [158, 414], [290, 414]]))
  p.push(dld44Wire([[245, 318], [268, 318], [268, 338], [290, 338]]))
  p.push(dld44Wire([[245, 382], [268, 382], [268, 366], [290, 366]]))
  p.push(dld44Wire([[363, 352], [384, 352], [384, 380], [402, 380]]))
  p.push(dld44Wire([[363, 428], [384, 428], [384, 412], [402, 412]]))
  p.push(dld44Wire([[479, 396], [500, 396]]))
  p.push(dld44Nand(172, 294, 64, 48))
  p.push(dld44Nand(172, 358, 64, 48))
  p.push(dld44Nand(290, 324, 64, 56))
  p.push(dld44Nand(290, 400, 64, 56))
  p.push(dld44Nand(402, 364, 68, 64))
  p.push(dld44T(204, 322, 'n1', '#64748b', 9.5, 600))
  p.push(dld44T(204, 386, 'n2', '#64748b', 9.5, 600))
  p.push(dld44T(322, 356, 'n3', '#64748b', 9.5, 600))
  p.push(dld44T(322, 432, 'n4', '#64748b', 9.5, 600))
  p.push(dld44T(436, 400, 'n5', '#64748b', 9.5, 600))
  p.push(dld44T(508, 400, 'F', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(548, 418, '(same F)', '#64748b', 10, 400, 'end'))
  p.push(dld44T(280, 482, 'the silicon\'s drawing — double inversions cancelled', '#64748b', 11.5))
  p.push(dld44T(280, 504, 'engine-simulated: both nets equal on all 16 rows', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 516" role="img" aria-label="The NAND transformation panel for F equals the product of A plus B-prime and C plus D, plus A C-prime. Above: the seven-gate AND-OR-NOT drawing with gates g1 through g5 plus two NOT gates, A and C fanning out to two gates each. Below: the five-NAND network n1 through n5 with complemented inputs A-prime, C-prime and D-prime wired in, engine-equal on all sixteen rows." font-family="${DLD44_FONT}">${p.join('')}</svg>`
}

/** BODY FIGURE 3 — the Gray cycle ring versus the natural-binary ring. */
export function dld44GrayRingsSvg(): string {
  const grayWords = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const binWords = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  const binFlips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const colorOf = (n: number) => (n === 1 ? '#059669' : n === 2 ? '#d97706' : n === 3 ? '#dc2626' : '#7c3aed')
  const ring = (cx: number, cy: number, words: string[], flips: number[]) => {
    let s = ''
    const pt = (i: number, r: number) => {
      const a = ((-90 + i * 22.5) * Math.PI) / 180
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
    }
    for (let i = 0; i < 16; i++) {
      const j = (i + 1) % 16
      const [x1, y1] = pt(i, 92), [x2, y2] = pt(j, 92)
      const sw = flips[i] === 4 ? 2.2 : 1.6
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${colorOf(flips[i])}" stroke-width="${sw}"/>`
    }
    for (let i = 0; i < 16; i++) {
      const [nx, ny] = pt(i, 92), [lx, ly] = pt(i, 116)
      s += `<circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="3.2" fill="#1e293b"/>`
      s += dld44T(Number(lx.toFixed(1)), Number(ly.toFixed(1)) + 3.5, words[i], '#1e293b', 9.5, 600)
    }
    return s
  }
  const left = ring(140, 176, grayWords, Array(16).fill(1))
  const right = ring(420, 176, binWords, binFlips)
  const heads =
    dld44T(140, 18, 'Gray cycle — every step 1 bit', '#1e293b', 12, 700) +
    dld44T(140, 34, 'census: 16 of 16 one-bit steps', '#059669', 11, 600) +
    dld44T(420, 18, 'Natural binary — mixed flips', '#1e293b', 12, 700) +
    dld44T(420, 34, 'census: 8 of 16 one-bit steps', '#d97706', 11, 600)
  const centers =
    dld44T(140, 172, '16/16', '#059669', 14, 700) +
    dld44T(140, 188, 'one-bit steps', '#64748b', 10) +
    dld44T(420, 172, '8/16', '#d97706', 14, 700) +
    dld44T(420, 188, 'one-bit steps', '#64748b', 10)
  const badges = dld44T(434, 240, '4', '#7c3aed', 10, 700) + dld44T(406, 102, '4', '#7c3aed', 10, 700)
  const legend =
    `<line x1="58" y1="316" x2="84" y2="316" stroke="#059669" stroke-width="1.8"/>` + dld44T(100, 320, '1 bit', '#1e293b', 11, 600, 'start') +
    `<line x1="152" y1="316" x2="178" y2="316" stroke="#d97706" stroke-width="1.8"/>` + dld44T(194, 320, '2 bits', '#1e293b', 11, 600, 'start') +
    `<line x1="248" y1="316" x2="274" y2="316" stroke="#dc2626" stroke-width="1.8"/>` + dld44T(290, 320, '3 bits', '#1e293b', 11, 600, 'start') +
    `<line x1="344" y1="316" x2="370" y2="316" stroke="#7c3aed" stroke-width="2.2"/>` + dld44T(386, 320, '4 bits', '#1e293b', 11, 600, 'start')
  const note = dld44T(280, 334, 'the two 4-bit steps: 0111 → 1000 and the wrap 1111 → 0000', '#64748b', 11)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 348" role="img" aria-label="Two cycles of sixteen words drawn as rings. Left: the Gray cycle, in which every one of the sixteen steps between neighbouring words flips exactly one bit, all edges green, census sixteen of sixteen. Right: the natural binary cycle, in which only eight of the sixteen steps flip one bit, four flip two bits, two flip three bits, and two purple steps flip all four bits: the step 0111 to 1000 and the wrap 1111 to 0000." font-family="${DLD44_FONT}">${heads}${left}${right}${centers}${badges}${legend}${note}</svg>`
}

/** SOLUTION FIGURE — the reverse converter's map quartet. */
export function dld44ReverseMapsSvg(): string {
  const dc = [0, 1, 2, 13, 14, 15]
  const aMap = dld44MiniMap(46, 84, 'A — ones at 11, 12', [11, 12], dc,
    [[[2, 2, 1, 2]], [[0, 2, 4, 1]]], 'A = wyz + wx · 5 literals')
  const bMap = dld44MiniMap(270, 84, 'B — ones at 7, 8, 9, 10', [7, 8, 9, 10], dc,
    [[[0, 0, 1, 1], [3, 0, 1, 1], [0, 3, 1, 1], [3, 3, 1, 1]], [[0, 0, 2, 1], [0, 3, 2, 1]], [[2, 1, 1, 2]]], 'B = x′z′ + x′y′ + xyz · 7 literals')
  const cMap = dld44MiniMap(46, 272, 'C — ones at 5, 6, 9, 10', [5, 6, 9, 10], dc,
    [[[1, 0, 1, 4]], [[3, 0, 1, 4]]], 'C = y′z + yz′ · 4 literals')
  const dMap = dld44MiniMap(270, 272, 'D — ones at 4, 6, 8, 10, 12', [4, 6, 8, 10, 12], dc,
    [[[0, 0, 1, 4], [3, 0, 1, 4]]], 'D = z′ · 1 literal')
  const head = dld44T(235, 20, 'The reverse quartet — excess-3 in, BCD out', '#1e293b', 13.5, 700)
  const sub = dld44T(235, 38, 'care rows 0011…1100 — the other six words are the X rows', '#64748b', 11)
  const tail = dld44T(235, 428, 'rows wx, columns yz — group colors in term order as above', '#64748b', 10.5)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 440" role="img" aria-label="Four Karnaugh maps for the reverse excess-3 to BCD converter, one per output A, B, C and D, with care rows 0011 through 1100 and don't-care marks at 0000, 0001, 0010, 1101, 1110 and 1111. The minimal covers: A equals w y z plus w x at five literals, B equals x-prime z-prime plus x-prime y-prime plus x y z at seven literals, C equals y-prime z plus y z-prime at four literals, and D equals z-prime at one literal." font-family="${DLD44_FONT}">${head}${sub}${aMap}${bMap}${cMap}${dMap}${tail}</svg>`
}

/** SOLUTION FIGURE — the NOR transformation panel for G. */
export function dld44NorPanelSvg(): string {
  const p: string[] = []
  p.push(dld44T(280, 20, 'The NOR transformation of G = (AB + C′)(A + D)', '#1e293b', 13.5, 700))
  p.push(dld44T(280, 38, 'mirror discipline: census 5 → 4, engine-equal on all 16 rows', '#64748b', 11))
  // ---------- panel A: AND-OR-NOT, 5 gates ----------
  p.push(dld44T(36, 64, 'AND-OR-NOT — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates', '#2563eb', 12, 600, 'start'))
  p.push(dld44T(36, 88, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 112, 'B', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 150, 'C', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 220, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 84], [128, 84], [128, 76], [150, 76]]))
  p.push(dld44Wire([[42, 108], [128, 108], [128, 100], [150, 100]]))
  p.push(dld44Wire([[42, 146], [104, 146]]))
  p.push(dld44Wire([[137, 146], [222, 146], [222, 138], [240, 138]]))
  p.push(dld44Wire([[212, 88], [224, 88], [224, 114], [240, 114]]))
  p.push(dld44Dot(64, 84))
  p.push(dld44Wire([[64, 84], [64, 190], [150, 190]]))
  p.push(dld44Wire([[42, 216], [128, 216], [128, 214], [150, 214]]))
  p.push(dld44Wire([[214, 200], [316, 200], [316, 164], [330, 164]]))
  p.push(dld44Wire([[304, 126], [316, 126], [316, 132], [330, 132]]))
  p.push(dld44Wire([[394, 148], [424, 148]]))
  p.push(dld44And(150, 62, 62, 52))
  p.push(dld44Not(104, 146))
  p.push(dld44Or(240, 100, 64, 52))
  p.push(dld44Or(150, 176, 64, 48))
  p.push(dld44And(330, 118, 64, 60))
  p.push(dld44T(181, 92, 'a1', '#64748b', 9.5, 600))
  p.push(dld44T(272, 130, 'o1', '#64748b', 9.5, 600))
  p.push(dld44T(182, 204, 'o2', '#64748b', 9.5, 600))
  p.push(dld44T(362, 152, 'a2', '#64748b', 9.5, 600))
  p.push(dld44T(432, 152, 'G', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(280, 252, 'the algebra\'s drawing — one NOT manufactures C′; A fans out to two gates', '#64748b', 11.5))
  // ---------- panel B: NOR-only, 4 gates ----------
  p.push(dld44T(36, 282, 'NOR-only — 4 NOR gates, complemented inputs A′, B′, C′', '#7c3aed', 12, 600, 'start'))
  p.push(dld44T(36, 314, 'A′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 338, 'B′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 382, 'C′', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 406, 'A', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44T(36, 430, 'D', '#1e293b', 12.5, 600, 'end'))
  p.push(dld44Wire([[42, 310], [128, 310], [128, 302], [150, 302]]))
  p.push(dld44Wire([[42, 334], [128, 334], [128, 326], [150, 326]]))
  p.push(dld44Wire([[42, 378], [224, 378], [224, 326], [240, 326]]))
  p.push(dld44Wire([[42, 402], [128, 402], [128, 378], [150, 378]]))
  p.push(dld44Wire([[42, 426], [128, 426], [128, 402], [150, 402]]))
  p.push(dld44Wire([[221, 314], [230, 314], [230, 302], [240, 302]]))
  p.push(dld44Wire([[313, 314], [322, 314], [322, 336], [330, 336]]))
  p.push(dld44Wire([[223, 390], [316, 390], [316, 368], [330, 368]]))
  p.push(dld44Wire([[403, 352], [424, 352]]))
  p.push(dld44Nor(150, 288, 62, 52))
  p.push(dld44Nor(240, 288, 64, 52))
  p.push(dld44Nor(150, 364, 64, 48))
  p.push(dld44Nor(330, 322, 64, 60))
  p.push(dld44T(181, 318, 'o1', '#64748b', 9.5, 600))
  p.push(dld44T(272, 318, 'o2', '#64748b', 9.5, 600))
  p.push(dld44T(182, 392, 'o3', '#64748b', 9.5, 600))
  p.push(dld44T(362, 356, 'o4', '#64748b', 9.5, 600))
  p.push(dld44T(432, 356, 'G', '#1e293b', 13, 700, 'start'))
  p.push(dld44T(548, 374, '(same G)', '#64748b', 10, 400, 'end'))
  p.push(dld44T(280, 452, 'the silicon\'s drawing — the NOT gate is gone: C′ rides in', '#64748b', 11.5))
  p.push(dld44T(280, 474, 'engine-simulated: the 4-NOR net equals G — Σ(1, 5, 8, 9, 12, 13, 14, 15)', '#64748b', 11))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 486" role="img" aria-label="The NOR transformation panel for G equals the product of A B plus C-prime and A plus D. Above: the five-gate AND-OR-NOT drawing with gates a1, o1, o2, a2 and one NOT gate making C-prime. Below: the four-NOR network o1 through o4 with complemented inputs A-prime, B-prime and C-prime wired in, engine-equal to G on all sixteen rows." font-family="${DLD44_FONT}">${p.join('')}</svg>`
}

/** SOLUTION FIGURE — the adjacency comparison chart, step by step. */
export function dld44AdjacencyChartSvg(): string {
  const grayWords = ['0000', '0001', '0011', '0010', '0110', '0111', '0101', '0100', '1100', '1101', '1111', '1110', '1010', '1011', '1001', '1000']
  const binWords = ['0000', '0001', '0010', '0011', '0100', '0101', '0110', '0111', '1000', '1001', '1010', '1011', '1100', '1101', '1110', '1111']
  const binFlips = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1, 4]
  const colorOf = (n: number) => (n === 1 ? '#059669' : n === 2 ? '#d97706' : n === 3 ? '#dc2626' : '#7c3aed')
  let s = ''
  s += dld44T(280, 18, 'The adjacency census, step by step — leaving each word', '#1e293b', 13, 700)
  s += dld44T(280, 36, 'bar = bits flipped from each word to its successor (16 cyclic steps)', '#64748b', 11)
  // Gray block
  s += dld44T(280, 64, 'Gray cycle — 16 of 16 steps flip exactly 1 bit', '#059669', 12, 600)
  s += `<line x1="76" y1="138" x2="524" y2="138" stroke="#64748b" stroke-width="1"/>`
  for (let i = 0; i < 16; i++) {
    const x = 82 + i * 28
    s += `<rect x="${x}" y="125" width="18" height="13" fill="#059669" fill-opacity="0.25" stroke="#059669" stroke-width="1.2"/>`
    s += dld44T(x + 9, 120, '1', '#059669', 9.5, 700)
    s += dld44T(x + 9, 154, grayWords[i], '#1e293b', 8, 600)
  }
  // binary block
  s += dld44T(280, 196, 'Natural binary cycle — 8 of 16 steps flip 1 bit', '#d97706', 12, 600)
  s += `<line x1="76" y1="270" x2="524" y2="270" stroke="#64748b" stroke-width="1"/>`
  for (let i = 0; i < 16; i++) {
    const x = 82 + i * 28
    const h = 13 * binFlips[i]
    s += `<rect x="${x}" y="${270 - h}" width="18" height="${h}" fill="${colorOf(binFlips[i])}" fill-opacity="0.25" stroke="${colorOf(binFlips[i])}" stroke-width="1.2"/>`
    s += dld44T(x + 9, 270 - h - 5, String(binFlips[i]), colorOf(binFlips[i]), 9.5, 700)
    s += dld44T(x + 9, 286, binWords[i], '#1e293b', 8, 600)
  }
  s += dld44T(280, 308, 'purple steps: 0111 → 1000 and 1111 → 0000 flip all 4 bits', '#64748b', 11)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 326" role="img" aria-label="The adjacency census as two bar charts. Top: the Gray cycle, where each of the sixteen steps from one word to its successor flips exactly one bit, sixteen green bars of height one. Bottom: the natural binary cycle, where the steps from 0000, 0010, 0100, 0110, 1000, 1010, 1100 and 1110 flip one bit, four steps flip two bits, two steps flip three bits, and the steps leaving 0111 and 1111 flip all four bits, drawn in purple." font-family="${DLD44_FONT}">${s}</svg>`
}

/* ===================================================================== */
/* FIRST THIRD — the opening and the BCD→excess-3 flagship.              */
/* ===================================================================== */

export const blocks44a: Block[] = [
  {
    kind: 'heading',
    text: 'One value, two codes — and the translator between them',
  },
  {
    kind: 'para',
    text: "Chapter 1 ended with a quiet fact about codes. Different machines often speak different binary languages for the very same information. One instrument writes each decimal digit in 8421 BCD. Its neighbor stores the same digit in excess-3. A shaft encoder reports its angle in Gray code. Three honest encodings. Three wire languages that do not match. So what happens when one machine's output must become another machine's input? The bits arrive speaking the wrong language. The fix is not to rebuild either machine. The fix is to insert a small translation circuit between them. That translator, and the design discipline it demands, is the first half of this lesson.",
  },
  {
    kind: 'para',
    text: "A code converter is a combinational circuit that makes two systems compatible even though each uses a different binary code for the same information. In five-year-old words: it is a little friend standing between two machines. One machine whispers in code A. The other listens only in code B. The friend hears A and repeats the message in B. To convert from code A to code B, the input lines carry the bit combinations of A, the output lines must generate the corresponding combinations of B, and gates in between perform the translation. Both of our headline decimal codes use four bits per digit. So the flagship converters have four inputs and four outputs — and that is the first structural surprise of this seat. The design procedure of section 4.1 was demonstrated there on circuits with one or two outputs. A converter asks us to simplify four output functions of the same four input variables at once, on four maps that share one don't-care set.",
  },
  {
    kind: 'para',
    text: "Say the six steps of 4.1 again, shaped for this seat. State the problem (translate code A into code B). Count the terminals (four in, four out). Assign symbols (A, B, C, D in; w, x, y, z out). Derive the truth table (from the code definitions, never by guesswork). Simplify each output separately. Draw the diagram. Nothing in the procedure changes because there are four outputs. But the work quadruples — and a new temptation arrives: the temptation to share gates between outputs. We will simplify each output on its own map and resist joint factoring, noting honestly where a shared gate would save silicon. The five practical constraints of 4.1 stay the scoreboard the whole way: fewest gates, fewest gate inputs, least propagation time, fewest interconnections, sane fan-out.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'code converter',
        def: "A translator circuit between two machines that speak different binary codes for the same information. It reads the input code's bit patterns and answers with the matching patterns of the output code, so the two machines can work together.",
      },
      {
        term: 'excess-3 code',
        def: "The four-bit decimal code that writes each digit d as the binary of d + 3, so its ten words run 0011…1100. It is self-complementing: flip every bit of a digit's word and you get the word of its 9's complement.",
      },
      {
        term: "don't-care rows",
        def: "Input combinations the specification promises will never occur. The design may answer 0 or 1 on those rows — whichever makes the covers cheaper. This is chapter 3's freedom, spent here six rows at a time.",
      },
      {
        term: 'multilevel circuit',
        def: "A gate network whose longest input-to-output path crosses three or more gates. That is beyond the two-level AND-OR and OR-AND shapes chapter 3's laws were built for. Multilevel shapes need the block diagram method of this lesson's second half.",
      },
    ],
  },
  {
    kind: 'para',
    text: "This lesson runs in two movements. The first designs code converters: the BCD→excess-3 flagship, then — as this book's own addition to the classic arc — the reverse excess-3→BCD converter with its different don't-care freedom, and finally the binary↔Gray converters, where four output functions collapse into chains of exclusive-OR gates. The second movement changes gate families: chapter 3's two-level NAND law is replaced by the general block diagram method for multilevel circuits, first for NAND, then dually for NOR. Why do the two movements belong together? Because they are the same craft — read a specification honestly, then redraw it in the dialect the silicon prefers.",
  },
  {
    kind: 'heading',
    text: 'The flagship: BCD to excess-3',
  },
  {
    kind: 'para',
    text: "Excess-3 earned its place in the chapter 1 catalogue through two properties. First, it is an offset code: each decimal digit d is written as the four-bit binary of d + 3. So the ten code words run from 0011 (digit 0) up to 1100 (digit 9). The addition of 3 is the entire code definition — which is why the converter's truth table can be copied almost mechanically. Second, it is self-complementing: flip every bit of a digit's word and you hold the word of its 9's complement. Watch it once: 0100 (digit 1) complements to 1011 (digit 8). That property made excess-3 the classic code for 9's-complement decimal arithmetic hardware. Neither property changes the design procedure. Both explain why anyone would want this translation at all.",
  },
  {
    kind: 'table',
    caption: 'The engine-pinned BCD→excess-3 truth table: ten care rows, each output word = digit + 3, output range 0011…1100.',
    head: ['A', 'B', 'C', 'D', 'digit', 'w', 'x', 'y', 'z'],
    rows: [
      ['0', '0', '0', '0', '0', '0', '0', '1', '1'],
      ['0', '0', '0', '1', '1', '0', '1', '0', '0'],
      ['0', '0', '1', '0', '2', '0', '1', '0', '1'],
      ['0', '0', '1', '1', '3', '0', '1', '1', '0'],
      ['0', '1', '0', '0', '4', '0', '1', '1', '1'],
      ['0', '1', '0', '1', '5', '1', '0', '0', '0'],
      ['0', '1', '1', '0', '6', '1', '0', '0', '1'],
      ['0', '1', '1', '1', '7', '1', '0', '1', '0'],
      ['1', '0', '0', '0', '8', '1', '0', '1', '1'],
      ['1', '0', '0', '1', '9', '1', '1', '0', '0'],
    ],
  },
  {
    kind: 'para',
    text: "Read the table the way the procedure dictates. Four input variables A, B, C, D (A the most significant bit) and four output variables w, x, y, z. Ten specified rows, because a decimal digit only ever takes ten values. The remaining six input words — 1010, 1011, 1100, 1101, 1110, 1111, minterms 10 through 15 — never occur, and the specification says so. Section 3.4 taught what such a promise is worth: those rows are don't-cares, free to be answered 0 or 1, whichever makes the covers cheaper. And section 4.1 built the perfect companion piece. Its guard circuit D = ab + ac, with the engine-pinned cover Σ(10, 11, 12, 13, 14, 15), fires on exactly these six words. The same six rows are freedom inside the converter and alarm conditions outside it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One set of rows, two roles',
    text: "The six words 1010…1111 play two roles at once. Inside the BCD→excess-3 design they are don't-care rows: the maps fill them with X, and every cover may answer arbitrarily there. Outside it they are illegal inputs. And 4.1's guard D = ab + ac — 2 terms, 4 literals, engine-pinned over Σ(10, 11, 12, 13, 14, 15) — exists to catch them. A careful system wires the guard's alarm alongside the converter, so a stray word is caught rather than silently mistranslated. Freedom and fault detection: the same six rows, seen from two directions.",
  },
  {
    kind: 'para',
    text: "With the table pinned, the output columns are read one at a time — chapter 2's minterm discipline, applied four times in parallel. Output w carries 1s at the BCD inputs [5, 6, 7, 8, 9]; x at [1, 2, 3, 4, 9]; y at [0, 3, 4, 7, 8]; z at [0, 2, 4, 6, 8]. Each list becomes one four-variable map. Each map carries the same six X's in its bottom rows. And the map method of chapter 3 reads each one. Figure 1 shows the quartet with its minimal groups drawn.",
  },
  {
    kind: 'figure',
    caption: "The BCD→excess-3 map quartet: four outputs of the same four inputs, one shared don't-care set (X) on rows 1010…1111. Group outlines are colored in term order — the first term of each cover in blue, the second in purple, the third in green. The literal census runs 5, 7, 4, 1: w = BD + BC + A, x = B′D + B′C + BC′D′, y = C′D′ + CD, z = D′.",
    svg: dld44ForwardMapsSvg(),
  },
  {
    kind: 'para',
    text: "The four maps deserve an honest, uneven reading. The z map is almost embarrassing: its ones sit at 0, 2, 4, 6, 8 — every care row whose D bit is 0. So the two D′ columns cover the whole story, and the engine's minimal form is the single literal z = D′. One inverter, done. The y map is the tidy equivalence shape: ones exactly where C and D agree. It reads C′D′ + CD at 4 literals — a form chapter 2 would call the complement of exclusive-OR, and one that seat 4.5 will reunite with its family. The w map reads three groups — BD, BC and the broad A block — for 5 literals. And x is the expensive one: 7 literals in three groups, B′D + B′C + BC′D′. Its ones scatter across the map, and the bottom-row don't-cares only partially rescue them.",
  },
  {
    kind: 'table',
    caption: "The forward converter's four outputs: engine-pinned ones lists, minimal covers and literal counts.",
    head: ['Output', 'Ones over BCD inputs', 'Engine-minimal cover', 'Literals'],
    rows: [
      ['w', '5, 6, 7, 8, 9', 'BD + BC + A', '5'],
      ['x', '1, 2, 3, 4, 9', 'B′D + B′C + BC′D′', '7'],
      ['y', '0, 3, 4, 7, 8', 'C′D′ + CD', '4'],
      ['z', '0, 2, 4, 6, 8', 'D′', '1'],
    ],
  },
  {
    kind: 'formula',
    name: 'BCD to excess-3: the four minimal covers',
    latex: "w = BD + BC + A \\qquad x = B'D + B'C + BC'D' \\qquad y = C'D' + CD \\qquad z = D'",
    note: "Engine-minimal over the ten care rows 0000…1001; the literal census runs 5 + 7 + 4 + 1, with the six don't-care words 1010…1111 spent as the maps chose.",
  },
  {
    kind: 'para',
    text: "Two remarks complete the reading. First, every cover here is a two-level sum of products, so chapter 3's implementation laws already suffice for the converter itself. The multilevel machinery of this lesson's second half is not needed yet — and we say so plainly. Second, the covers are engine-verified over the care rows: each matches its output column exactly on the ten specified rows, with the X's spent wherever the maps chose. The don't-cares were not decoration. Without the X at cell 12, x's third group BC′D′ could not exist — the group pairs care cell 4 with don't-care cell 12. A cover forbidden from that pairing would need the full four-literal minterm B·C′·D′ on its own.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. The BCD→excess-3 walkthrough: table, maps, forms',
    steps: [
      "Take the specification: four inputs A, B, C, D carrying a BCD digit, four outputs w, x, y, z carrying the same digit in excess-3 — and the code definition is simply digit + 3, so the output range is 0011…1100.",
      "So, copy the ten rows straight from the code definition: 0000→0011, 0001→0100, 0010→0101, 0011→0110, 0100→0111, 0101→1000, 0110→1001, 0111→1010, 1000→1011, 1001→1100 — and mark the six unlisted words 1010…1111 as don't-cares.",
      "Now, read each output's ones off its column: w at [5, 6, 7, 8, 9], x at [1, 2, 3, 4, 9], y at [0, 3, 4, 7, 8], z at [0, 2, 4, 6, 8] — four maps, six X's each, as in figure 1.",
      "Check the map readings against the engine's minimal covers: $w = BD + BC + A$, $x = B'D + B'C + BC'D'$, $y = C'D' + CD$, $z = D'$ — literal census 5, 7, 4, 1.",
      "Hence the circuit: three covers of ordinary two-level size and one bare wire-plus-inverter — z is a single NOT gate on D — and the whole converter prices at seventeen literals before any gate sharing.",
    ],
    answer: 'w = BD + BC + A, x = B′D + B′C + BC′D′, y = C′D′ + CD, z = D′ — census 5 + 7 + 4 + 1',
  },
  {
    kind: 'para',
    text: "One full row is worth tracing end to end, because it exercises all four covers at once. Feed the digit 7, word 0111. w's cover gives BD = 1·1 = 1, so w = 1. x's cover gives B′D = 0·1 = 0, B′C = 0·1 = 0 and BC′D′ = 1·0·0 = 0, so x = 0. y's cover gives C′D′ = 0·0 = 0 but CD = 1·1 = 1, so y = 1. And z = D′ = 0. The outputs read 1010 — ten, which is 7 + 3, exactly the row the pinned table promises. Walking one row is the cheapest simulation there is. It caught nothing, because the engine already walked all ten.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "The classic trap: filling in the don't-cares",
    text: "A truth table for a BCD-input device must never list outputs for rows 1010…1111 as if they were specified — those rows are the converter's freedom, not its specification. If a table shows all sixteen rows with X-free outputs, six answers have been silently invented, and the covers built on them are needlessly expensive or outright wrong. The discipline is short. Ten care rows in the table. X's in the six bottom map rows. Covers verified on the care rows only. That is exactly what the engine pins for all four outputs of this converter.",
  },
  {
    kind: 'para',
    text: "The circuit that follows from the four covers is a two-level AND-OR network: three product terms for w, three for x, two for y, and a single wire through an inverter for z. Inputs B, C and D fan out to several first-level gates. And y's C′D′ and CD terms reuse the very literals that x's groups consume, so a real drawing shares inverters rather than duplicating them — the honest multiple-output observation, even though we minimized each output alone. What the forward converter cannot do is run backwards. Feeding excess-3 words in and hoping for BCD out is a different specification, with a different truth table, a different freedom and — as we will now see — a strikingly similar invoice. Building that reverse converter is our next move.",
  },
]

// ==================== seat 44 — part-dld44-b.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part B: the MIDDLE third — the reverse excess-3→BCD converter (this
 * book's own addition), the binary↔Gray XOR chains, and the adjacency
 * census with its ring figure.
 * ===================================================================== */

export const blocks44b: Block[] = [
  {
    kind: 'heading',
    text: 'The reverse direction: excess-3 to BCD',
  },
  {
    kind: 'para',
    text: "Every converter begs a question the classic reference leaves unanswered: what does the translation look like in the other direction? A receiver that stores excess-3 and must display BCD, or hand BCD to a neighboring unit, needs the reverse map. And the honest answer is this: the reverse converter is not the same circuit read backwards. It is a fresh design with its own truth table, its own maps, and — the interesting part — its own don't-care freedom. The classic chapter works only the forward direction. This section works the reverse, because the comparison is where the understanding lives.",
  },
  {
    kind: 'para',
    text: "Write the reverse specification. The inputs are now the excess-3 word, carried on variables w, x, y, z (w the most significant bit). The outputs are the BCD digit A, B, C, D. In five-year-old words: the mirror design reads the same friendship from the other side — who speaks first and who listens just swap chairs. The care inputs are the ten legal excess-3 words 0011 through 1100 — minterms 3 through 12 — because those, and only those, are the words the code produces. The other six four-bit words are this design's don't-cares: 0000, 0001 and 0010 lie below the excess-3 range, and 1101, 1110, 1111 lie above it. Compare that with the forward design. Its don't-cares were 1010…1111 — a different six, overlapping the reverse set only in 1101, 1110 and 1111.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two codes, three fates for sixteen words',
    text: "Lay the two legality sets side by side. Seven words — 0011 through 1001 — are legal in both codes: they are at once BCD digits 3…9 and excess-3 digits 0…6, so they are care rows in both designs. Six words are legal in exactly one code: 0000, 0001, 0010 are BCD-only, and 1010, 1011, 1100 are excess-3-only — care rows in one converter, don't-cares in the other. The last three words — 1101, 1110, 1111 — are legal in neither code, don't-cares in both designs. Sixteen words, three fates. Draw the picture once and remember it.",
  },
  {
    kind: 'table',
    caption: 'The reverse table, engine-pinned row by row: each excess-3 input word maps to the BCD digit that is word − 3.',
    head: ['w', 'x', 'y', 'z', 'digit', 'A', 'B', 'C', 'D'],
    rows: [
      ['0', '0', '1', '1', '0', '0', '0', '0', '0'],
      ['0', '1', '0', '0', '1', '0', '0', '0', '1'],
      ['0', '1', '0', '1', '2', '0', '0', '1', '0'],
      ['0', '1', '1', '0', '3', '0', '0', '1', '1'],
      ['0', '1', '1', '1', '4', '0', '1', '0', '0'],
      ['1', '0', '0', '0', '5', '0', '1', '0', '1'],
      ['1', '0', '0', '1', '6', '0', '1', '1', '0'],
      ['1', '0', '1', '0', '7', '0', '1', '1', '1'],
      ['1', '0', '1', '1', '8', '1', '0', '0', '0'],
      ['1', '1', '0', '0', '9', '1', '0', '0', '1'],
    ],
  },
  {
    kind: 'para',
    text: "The reverse table is the forward table read upside down — input 0011 maps to output 0000, input 1100 to output 1001 — because excess-3 minus 3 is the digit. Reading the output columns gives four new ones lists: A carries 1s at the inputs [11, 12]; B at [7, 8, 9, 10]; C at [5, 6, 9, 10]; D at [4, 6, 8, 10, 12]. Four maps again. But now the X's sit in the top-left corner cells 0, 1, 2 and the bottom rows 13, 14, 15 — a visibly different freedom from the forward quartet's uniform bottom block. The proofs of it wait in the exercise set's map quartet.",
  },
  {
    kind: 'para',
    text: "The engine's minimal covers for the reverse direction: A = wyz + wx at 5 literals, B = x′z′ + x′y′ + xyz at 7, C = y′z + yz′ at 4, and D = z′ at 1 — every cover engine-verified over its care rows. And now the payoff. Hold the two censuses side by side. Forward w, x, y, z cost 5, 7, 4, 1 literals. Reverse A, B, C, D cost 5, 7, 4, 1. The same census, position by position. The two directions of translation price identically — which nobody would have dared to assume before checking.",
  },
  {
    kind: 'table',
    caption: "The reverse converter's four outputs: engine-pinned ones lists, minimal covers and literal counts — the forward census, exactly.",
    head: ['Output', 'Ones over excess-3 inputs', 'Engine-minimal cover', 'Literals'],
    rows: [
      ['A', '11, 12', 'wyz + wx', '5'],
      ['B', '7, 8, 9, 10', 'x′z′ + x′y′ + xyz', '7'],
      ['C', '5, 6, 9, 10', 'y′z + yz′', '4'],
      ['D', '4, 6, 8, 10, 12', 'z′', '1'],
    ],
  },
  {
    kind: 'formula',
    name: 'Excess-3 to BCD: the four minimal covers',
    latex: "A = wyz + wx \\qquad B = x'z' + x'y' + xyz \\qquad C = y'z + yz' \\qquad D = z'",
    note: "Engine-minimal over the ten care inputs 0011…1100; the literal census 5 + 7 + 4 + 1 mirrors the forward direction exactly.",
  },
  {
    kind: 'para',
    text: "The symmetry goes deeper than the count. The forward converter's cheapest output was z = D′ — the low input bit, complemented. The reverse converter's cheapest output is D = z′ — again the low input bit, complemented. Each direction's one-literal output is the complement of the other direction's low bit. The forward y = C′D′ + CD is the equivalence function of C and D. The reverse C = y′z + yz′ is the exclusive-OR of y and z — the two shapes that seat 4.5 will marry as a family. Even the expensive middles rhyme: x = B′D + B′C + BC′D′ forward, B = x′z′ + x′y′ + xyz reverse. Why does the mirror hold? Both converters translate between the same two sets of ten words, so their information content — and roughly their circuit prices — must agree.",
  },
  {
    kind: 'para',
    text: "One caution keeps the symmetry honest: identical literal censuses do not mean identical circuits. The forward x cover and the reverse B cover cost 7 literals each, but they group different cells on different maps. The wires do not rhyme — only the invoices. Multiple-output sharing could shift either price: a designer allowed to share terms between B and C might beat the 7 + 4 split. But the engine's per-output minimums are the honest baseline, and both directions stand on it. The mirror is a census symmetry, not a wiring identity. Saying that plainly is the difference between admiring a coincidence and understanding one.",
  },
  {
    kind: 'heading',
    text: 'Binary and Gray: the XOR chains',
  },
  {
    kind: 'para',
    text: "The BCD↔excess-3 converters are general-purpose designs: four arbitrary-looking output functions, four maps, no structural shortcut. The binary↔Gray converters are the opposite extreme. Why? The answer sits in chapter 1's definition of the Gray code: successive code words differ in exactly one bit position. That property cannot be an accident of a lucky word list. It must be built into the encoding rule — and the rule that builds it is a chain of exclusive-ORs. Chapter 2 introduced ⊕ as the complement-friendly odd function of two variables. Here it earns its keep as a machine instruction.",
  },
  {
    kind: 'para',
    text: "The binary-to-Gray rule, engine-verified on all 16 rows for four-bit words: G3 = B3, G2 = B3 ⊕ B2, G1 = B2 ⊕ B1, G0 = B1 ⊕ B0. In five-year-old words: the top bit walks straight across. Every other bit asks its left-hand neighbor one tiny question — are we different? Yes or no. The most significant Gray bit is simply passed through. Every other Gray bit compares a binary bit with its left-hand neighbor. Compactly: the Gray word of n is n ⊕ (n shifted right one place) — the same rule at any bit width. Three XOR gates and one wire convert a four-bit binary word to Gray. No maps, no covers, no don't-cares. Some functions are born factored, and the honest response is to not factor them further.",
  },
  {
    kind: 'formula',
    name: 'Binary to Gray (4-bit)',
    latex: "G_3 = B_3 \\qquad G_2 = B_3 \\oplus B_2 \\qquad G_1 = B_2 \\oplus B_1 \\qquad G_0 = B_1 \\oplus B_0",
    note: "Engine-verified on all 16 rows. Compactly, the Gray word of n is n XOR (n shifted right one place) — three XOR gates and a wire.",
  },
  {
    kind: 'table',
    caption: 'All sixteen binary↔Gray rows, engine-verified in both directions — read left to right for binary→Gray, right to left for Gray→binary.',
    head: ['Binary B3…B0', 'n', 'Gray G3…G0'],
    rows: [
      ['0000', '0', '0000'],
      ['0001', '1', '0001'],
      ['0010', '2', '0011'],
      ['0011', '3', '0010'],
      ['0100', '4', '0110'],
      ['0101', '5', '0111'],
      ['0110', '6', '0101'],
      ['0111', '7', '0100'],
      ['1000', '8', '1100'],
      ['1001', '9', '1101'],
      ['1010', '10', '1111'],
      ['1011', '11', '1110'],
      ['1100', '12', '1010'],
      ['1101', '13', '1011'],
      ['1110', '14', '1001'],
      ['1111', '15', '1000'],
    ],
  },
  {
    kind: 'para',
    text: "Reading the table left to right performs the forward conversion. Reading it right to left raises the reverse question — and the reverse chain is an accumulator: B3 = G3, B2 = B3 ⊕ G2, B1 = B2 ⊕ G1, B0 = B1 ⊕ G0. Each binary bit is the running XOR of the Gray bits from the top down. Recover the top bit. Then fold in one Gray bit at a time. The engine pins equality on all 16 rows, and the proof of correctness is a one-line unwinding: since G2 = B3 ⊕ B2, we have B2 = B3 ⊕ G2 once B3 is known. Likewise down the chain: each recovered bit unlocks the next.",
  },
  {
    kind: 'formula',
    name: 'Gray to binary (4-bit)',
    latex: "B_3 = G_3 \\qquad B_2 = B_3 \\oplus G_2 \\qquad B_1 = B_2 \\oplus G_1 \\qquad B_0 = B_1 \\oplus G_0",
    note: "The accumulator pattern: each binary bit folds in one more Gray bit from the top; engine-verified on all 16 rows.",
  },
  {
    kind: 'example',
    title: 'Illustration 2. Binary to Gray by the XOR chain',
    steps: [
      "Take the word $B = 1010$ and the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$.",
      "So, compute bit by bit: $G_3 = 1$, then $G_2 = 1 \\oplus 0 = 1$, then $G_1 = 0 \\oplus 1 = 1$, then $G_0 = 1 \\oplus 0 = 1$ — the Gray word is $1111$.",
      "Now, check it against the engine's 16-row table: the row $1010 \\to 1111$ is pinned there, so the chain and the table agree on this word as on all fifteen others.",
      "Check the neighbours too: in the Gray cycle the word $1111$ sits between $1101$ and $1110$, and each neighbour differs from it in exactly one bit — the adjacency property doing its job in the wild.",
      "Hence the whole converter is three XOR gates and a wire — $G_3$ is $B_3$ passed straight through — and the reverse direction is the same three gates re-chained as an accumulator.",
    ],
    answer: 'Gray(1010) = 1111, with cycle neighbours 1101 and 1110 at one bit each — three XORs and a wire',
  },
  {
    kind: 'para',
    text: "Why would anyone want this code? Count what a counter does. Step a four-bit register through natural binary from 0000 upward and watch the bits. Sixteen cyclic transitions, counting the wrap from 1111 back to 0000. The bits flip in mixed handfuls. The engine's census: only 8 of the 16 transitions flip exactly one bit — the even-to-odd steps. Four transitions flip two bits. Two flip three bits. And two flip all four: the step 0111→1000 and the wrap 1111→0000. Now picture a physical encoder — brushes on a commutator segment, optical slots on a disk — reading out raw binary. On those wide flips it would chatter through every intermediate combination, and a controller sampling mid-transition could read a word that belongs to neither endpoint.",
  },
  {
    kind: 'para',
    text: "Now count the Gray cycle. Order the sixteen words as the Gray column of the table reads them — 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000. Every one of the sixteen cyclic steps flips exactly one bit: the census is 16 of 16. That single-bit property is not a lucky inspection of sixteen pairs. It is a theorem of the XOR chain, and it deserves a proof rather than a spot check.",
  },
  {
    kind: 'table',
    caption: 'The adjacency census: bits flipped per cyclic step — Gray 16 of 16 single-bit; natural binary 8 of 16, with the two all-four transitions pinned.',
    head: ['Bits flipped per step', 'Cyclic steps (of 16)', 'Which binary steps'],
    rows: [
      ['exactly 1 bit', '8', '0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13, 14→15'],
      ['exactly 2 bits', '4', '1→2, 5→6, 9→10, 13→14'],
      ['exactly 3 bits', '2', '3→4, 11→12'],
      ['all 4 bits', '2', '0111→1000, and the wrap 1111→0000'],
    ],
  },
  {
    kind: 'derivation',
    title: 'Why the Gray chain steps exactly one bit',
    statement: 'Incrementing a binary word moves its Gray image by exactly one bit — including the 1111→0000 wrap.',
    steps: [
      {
        label: 'Where the flip lands',
        formula: 'n \\to n + 1',
        explanation: "When a binary word increments, let k be the position of its lowest 0-bit. Bits 0 through k−1 were all 1 and fall to 0. Bit k rises to 1. Every bit above k stands completely still.",
      },
      {
        label: 'Both or neither, below k',
        formula: "G_j = B_{j+1} \\oplus B_j \\quad (j < k)",
        explanation: "For every j below k, both operands $B_{j+1}$ and $B_j$ lie inside the flipped block, and XOR of two complemented bits keeps its value — $(x' \\oplus y') = x \\oplus y$ — so those Gray bits hold still.",
      },
      {
        label: 'The lone flip at k',
        formula: "G_k = B_{k+1} \\oplus B_k",
        explanation: "At position k the upper operand $B_{k+1}$ stands still while $B_k$ flips, so $G_k$ flips; and for every j above k neither operand moves at all. Exactly one Gray bit changes.",
      },
      {
        label: 'The wrap',
        formula: '1111 \\to 0000',
        explanation: "At the wrap every binary bit flips at once. $G_0$ through $G_2$ each see both operands flip and hold their value; $G_3 = B_3$ has no upper partner and flips alone — Gray 1000 steps to 0000, again one bit.",
      },
    ],
    result: 'Every cyclic step of the binary count — all sixteen of them, wrap included — moves the Gray word by exactly one bit: the 16-of-16 census, engine-verified.',
  },
  {
    kind: 'figure',
    caption: 'Two cycles of sixteen words. Left: the Gray cycle — every one of the 16 steps (edges) flips exactly one bit, so all edges are green. Right: the natural binary cycle — 8 of 16 steps flip one bit (green), four flip two (amber), two flip three (red), and the two purple steps flip all four: 0111→1000 and the wrap 1111→0000.',
    svg: dld44GrayRingsSvg(),
  },
  {
    kind: 'para',
    text: "The engineering story follows straight from the census. An encoder disk cut in Gray code presents its sensor array with words that never differ by more than one bit between neighboring positions. So a read taken mid-transition can be wrong in at most that one undecided bit — never garbled across four positions at once, as raw binary would be at the 0111→1000 boundary. That is why shaft encoders speak Gray. It is also why asynchronous interfaces that must cross clock domains hand over Gray-coded counters. And there is a quieter family tie: the Karnaugh maps of chapter 3 label their rows and columns in Gray order precisely so that adjacent cells differ in one variable. The map's whole grouping law is this adjacency property wearing a pedagogical hat.",
  },
  {
    kind: 'para',
    text: "The Gray converters also close an exclusive-OR family album that this chapter has been filling page by page. Chapter 2 built XOR from four NAND gates. Chapter 3's map cells owed their adjacency to Gray ordering. Seat 4.2's sum bits were XORs of the operand bits. Seat 4.3's Booth rule tested a bit pair with XOR logic. And now an entire converter family is three XOR gates and a wire. Seat 4.5 gathers the family properly — parity, the odd function, equality detection and the controlled inverter — and the Gray chain will sit in the reunion photograph. For now, note the census: XOR has stopped being a curiosity and started being a workload.",
  },
]

// ==================== seat 44 — part-dld44-c.ts ====================

/* =====================================================================
 * SEAT 4.4 — Code Converters and Multilevel Circuits (CS RUN 24)
 * Part C: the LAST third — multilevel NAND beyond the two-level law,
 * the mirror NOR discipline, the close, terms, the quiz (key
 * 1, 3, 2, 4, 0) and the exercises with three solution figures.
 * ===================================================================== */

export const blocks44c: Block[] = [
  {
    kind: 'heading',
    text: 'Multilevel NAND beyond the two-level law',
  },
  {
    kind: 'para',
    text: "Chapter 3's section 3.3 taught exactly one NAND law: a two-level AND-OR circuit for a sum of products becomes a NAND-NAND circuit, gate for gate, because the double inversion at the level boundary cancels. That law is complete for two-level circuits — and useless beyond them. A multilevel circuit has inversions scattered through its interior, not stacked at one boundary, and the two-level law has nothing to say about them. Real specifications keep producing multilevel shapes anyway: factored covers, product-of-sums wrappers, converter expressions with shared terms. What is needed is a method that converts any AND-OR-NOT drawing to NAND-only, level by level, without algebraic heroics.",
  },
  {
    kind: 'para',
    text: "The block diagram method is that procedure, and its steps are worth quoting almost verbatim, because they are the entire algorithm. In five-year-old words: it is a costume change for a drawing. Every gate swaps its costume for a NAND one. Then we snip the ribbons — the doubled inverters that cancel. First: draw the logic diagram with AND, OR and NOT gates, assuming both the normal and the complemented form of every input variable are available. Second: substitute the NAND equivalent for every gate. An AND gate becomes a NAND followed by an inverter. An OR gate becomes a NAND preceded by an inverter on each input. A NOT gate stays an inverter. Third: cancel. Remove any two cascaded inverters, since double inversion performs no logic. And remove any inverter sitting on a single external input by complementing that input variable instead. The substitutions are seat 2.4's universality identities wearing circuit clothes. The cancellations are nothing more than double negation.",
  },
  {
    kind: 'algorithm',
    title: 'The block diagram method (NAND form)',
    lines: [
      { code: '1  draw the AND-OR-NOT diagram; assume normal + complemented inputs', note: 'the baseline drawing, gates counted honestly' },
      { code: '2  substitute per gate: AND → NAND + inverter; OR → input inverters + NAND; NOT → inverter', note: 'each substitution is a De Morgan identity from seat 2.4' },
      { code: '3  cancel cascaded inverter pairs; absorb single-input inverters by complementing the variable', note: 'double inversion is not a logic function' },
    ],
    note: 'The mirror procedure — the same three steps with the dual substitutions — converts an AND-OR-NOT drawing to NOR-only form.',
  },
  {
    kind: 'para',
    text: "Our flagship is deliberately not the classic reference's worked function. Take F = (A + B′)(C + D) + AC′ — a factored, genuinely multilevel shape: a product of two sums, OR-ed with a third product. The engine pins its truth table as the Σ-list Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15) — eleven 1s out of sixteen words. Drawn in AND-OR-NOT form, the function costs 7 gates: two first-level ORs (for A + B′ and for C + D), two ANDs, one output OR, and two NOT gates manufacturing B′ and C′. The longest path — say from A through the first OR, the first AND and the output OR — crosses three gates. This is multilevel country by definition.",
  },
  {
    kind: 'example',
    title: 'Illustration 3. The NAND transformation of F = (A + B′)(C + D) + AC′',
    steps: [
      "Take the expression and draw it with AND, OR and NOT: OR(A, B′), OR(C, D), the AND of those two, AND(A, C′), and the output OR — plus two NOT gates for B′ and C′ — a census of 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates.",
      "So, substitute gate by gate: every OR becomes a NAND with inverted inputs, every AND becomes a NAND followed by an inverter, every NOT stays an inverter — and the drawing inflates to 9 NAND-family packages.",
      "Now, cancel the cascades: the two AND-output inverters die against the output stage's input inversions, and the B chain's NOT dies against its own input inversion — pairs of inversions in series, gone.",
      "Check the last law: every remaining inverter sits on a single external input, so complement the variable instead — A′, C′ and D′ ride in as complemented inputs, and B wires straight into its NAND because the B′ inversion cancelled.",
      "Hence five NANDs: $n_1 = (A'B)'$, $n_2 = (C'D')'$, $n_3 = (n_1 n_2)'$, $n_4 = (AC')'$ and $n_5 = (n_3 n_4)' = F$ — engine-simulated equal to the original net on all 16 rows.",
    ],
    answer: 'Census 7 → 9 → 5: n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′, n5 = (n3n4)′ = F',
  },
  {
    kind: 'figure',
    caption: 'The NAND transformation panel for F = (A + B′)(C + D) + AC′. Above: the 7-gate AND-OR-NOT drawing (2 OR + 2 AND + 1 OR + 2 NOT), with A and C fanning out and the two NOT gates making B′ and C′. Below: the 5-NAND net, wire for wire — n1 = NAND(A′, B) replaces the first OR, n2 = NAND(C′, D′) the second, n3 and n4 replace the two ANDs with their boundary inversions absorbed, and n5 replaces the output OR. The census runs 7 → 9 → 5, engine-equal on all 16 rows.',
    svg: dld44NandPanelSvg(),
  },
  {
    kind: 'para',
    text: "Walk the census once more, slowly, because the numbers are the method's advertisement. The AND-OR-NOT drawing: 7 gates. The mechanical substitution of step 2: each of the three ORs becomes one NAND with its input inversions riding the symbol as bubbles; each of the two ANDs becomes a NAND plus an output inverter; the two NOTs stay — 9 NAND-family packages in all. Step 3 then deletes four packages. The two AND-output inverters die against the output NAND's input bubbles. The B chain's NOT dies against its own input bubble. And the C chain's NOT is absorbed by declaring C′ an available input. Five NANDs remain, wired exactly as the figure's lower panel, with A′, C′ and D′ riding in as complemented inputs.",
  },
  {
    kind: 'para',
    text: "Notice what the census teaches in general. The final NAND count equals the number of AND and OR gates in the original drawing — five here — provided the complemented inputs really are available. The NOT gates and the substitution's inverters all vanish into the two cancellation laws. If only normal inputs arrive, each genuinely needed complement costs one more package wired as a one-input NAND, and the honest census says so. The engine simulates both nets across all 16 input rows and reports equality. That is the modern form of the oldest verification promise in this book: the drawing and the algebra agree, because both were checked against the same truth table.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two-level law is a special case, not the method',
    text: "Students who memorize only chapter 3's law try to flatten every function to a sum of products before converting. That is wasteful and sometimes backwards. The multilevel form F = (A + B′)(C + D) + AC′ is already factored; its 7-gate AND-OR-NOT drawing is cheaper than a flattened two-level realization; and the block method converts it without any algebra at all. Use the two-level law when the drawing is two-level. Use the block method when it is not. The tell is simple: if any input-to-output path crosses three or more gates, you are in multilevel country.",
  },
  {
    kind: 'heading',
    text: 'The mirror discipline: multilevel NOR',
  },
  {
    kind: 'para',
    text: "Every NAND rule has a dual NOR rule, because De Morgan's two theorems are themselves duals. The mirror block method runs the same three steps with the dual substitutions. An OR gate becomes a NOR followed by an inverter. An AND gate becomes a NOR preceded by an inverter on each input. A NOT gate stays an inverter. Then cancel cascaded pairs, and absorb single-input inverters by complementing variables. NOR is universal exactly as NAND is — seat 2.4 pinned that — so the procedure must terminate in a NOR-only net. The mirror flagship is again our own: G = (AB + C′)(A + D), engine-pinned at the Σ-list Σ(1, 5, 8, 9, 12, 13, 14, 15).",
  },
  {
    kind: 'para',
    text: "The AND-OR-NOT drawing of G counts 5 gates: one AND for AB, one NOT for C′, two ORs (for AB + C′ and for A + D), and the output AND. The NOR-only net the method delivers counts 4 NOR gates with A′, B′ and C′ as complemented inputs. In five-year-old words: NOR's party trick is opposite day — it says yes only when everyone says no. Hand it upside-down inputs and the trick turns the whole world right side up. That is why the complemented inputs work: o1 = NOR(A′, B′), which is (A′ + B′)′ = AB by De Morgan; o2 = NOR(o1, C′) = (AB + C′)′; o3 = NOR(A, D) = (A + D)′; and o4 = NOR(o2, o3), which expands as (o2 + o3)′ = (AB + C′)(A + D) = G. Why does the census fall from 5 to 4? Because the product-of-sums shape already speaks NOR's dialect — every OR the expression contains becomes one NOR, and the lone input AND collapses into complemented inputs.",
  },
  {
    kind: 'example',
    title: 'Illustration 4. The NOR transformation of G = (AB + C′)(A + D)',
    steps: [
      "Take the AND-OR-NOT drawing: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates.",
      "So, apply the mirror substitutions: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring C′ available; each OR becomes a NOR — $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
      "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes the job: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
      "Hence four NOR gates with A′, B′ and C′ as complemented inputs, engine-simulated equal to G on all 16 rows — the census falls 5 → 4, and the exercise set draws the panel wire for wire.",
    ],
    answer: 'o1 = (A′ + B′)′ = AB, o2 = (AB + C′)′, o3 = (A + D)′, o4 = (o2 + o3)′ = G — 4 NOR',
  },
  {
    kind: 'para',
    text: "The NOR mirror also explains a small asymmetry worth noticing. The NAND flagship needed its two NOT gates absorbed to reach five packages. The NOR flagship absorbs its single NOT the same way but also loses a gate outright: an AND over two literals becomes one NOR over complemented inputs, while the surrounding ORs map one-for-one. Neither family wins in general — the spec's shape decides. A factoring that leans sum-of-products favors NAND. A factoring that leans product-of-sums favors NOR. And chapter 3's original advice still rules the first decision, before any of this multilevel machinery is even reached: pick the gate family matching the cheaper canonical cover.",
  },
  {
    kind: 'heading',
    text: 'The close: the bridge to chapter 5',
  },
  {
    kind: 'para',
    text: "Stand back and the lesson's two halves are one idea: a specification becomes a truth table becomes silicon — through maps when the functions are arbitrary, through XOR chains when the structure is regular, through the block method when the silicon must be a single gate family. Chapter 5 industrializes exactly this pipeline. A decoder is a truth-table-line generator. A multiplexer is a truth table you program with wires. A ROM stores the whole table as bits. A PLA stores the covers themselves as product terms. Every converter of this lesson — both BCD↔excess-3 directions, both Gray directions — is two or three medium-scale packages in chapter 5's currency, and the programmable versions need no maps at all. What chapter 4 sells as craft, chapter 5 sells as product.",
  },
  {
    kind: 'para',
    text: "The examination lens is equally concrete. Code-converter problems — complete the table, exploit the don't-cares, read the maps, count the literals — and multilevel NAND or NOR transformations are staples of the GATE Digital Logic section and of university problem sets across this subject's orbit. They test precisely the two skills this lesson drilled: honest truth-table work and disciplined redrawing. Computer Organization and Architecture will meet the Gray code again in asynchronous interface pointers, and the excess-3 code's self-complementing property in decimal arithmetic units. The craft travels. The next seat gathers the exclusive-OR family that the Gray converters just promoted into a workload.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'block diagram method',
        def: "The three-step procedure that turns an AND-OR-NOT drawing into a NAND-only (or, dually, NOR-only) drawing. Draw it. Substitute per gate. Then cancel cascaded inverter pairs and absorb single-input inverters by complementing the input variables.",
      },
      {
        term: 'complemented input',
        def: "An input wire that arrives already inverted — A′ alongside A. The method's third step lets any inverter on a single external input be replaced by such a wire. That is why the final NAND census assumes both forms are available.",
      },
      {
        term: 'cascaded inverters',
        def: "Two NOT gates in series. They compute the identity, so the method deletes the pair wherever it appears — including a NOT gate feeding a gate input drawn with an inversion bubble.",
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The BCD→excess-3 converter receives the input ABCD = 0111. Its outputs wxyz are —',
        options: [
          '1001 — the excess-3 word is the digit plus 2',
          '1010 — the digit is 7, and 7 + 3 = 10, written 1010',
          '1011 — the excess-3 word is the digit plus 4',
          '0100 — excess-3 is the digit minus 3',
          '1100 — the largest excess-3 word, since 0111 is the largest BCD digit',
        ],
        answer: 1,
        explain: "The rule is pinned in the ten-row table: excess-3 writes digit + 3. So the digit 7 (word 0111) becomes 10, written 1010 — option 1. Option 0 adds 2 instead of 3 and lands on 9 = 1001. Option 2 adds 4 and lands on 11 = 1011. Option 3 subtracts — that is the reverse direction's arithmetic, not this one. Option 4 confuses 0111 with 1001: the largest BCD digit is 9, whose excess-3 word 1100 belongs to input 1001, not 0111.",
      },
      {
        q: "The reverse converter (excess-3→BCD) enjoys its own don't-care freedom. Which six input words are its don't-cares?",
        options: [
          '1010…1111 — the same six words as the forward design',
          'None — a converter must answer on all sixteen words',
          '0011…1100 — the ten excess-3 words themselves',
          '0000, 0001, 0010, 1101, 1110, 1111 — the six words outside the excess-3 range 0011…1100',
          'Whichever six words the chosen minimal cover happens to leave uncovered',
        ],
        answer: 3,
        explain: "The reverse design's care inputs are exactly the words the excess-3 code can produce — 0011 through 1100, minterms 3 through 12. So its don't-cares are the other six: 0000, 0001 and 0010 below the range, and 1101, 1110 and 1111 above it — option 3. Option 0 names the forward design's set, the words BCD never produces. Option 1 denies the freedom, but don't-cares come from the code's promise about what will never arrive. Option 2 names the care set, not the free set. Option 4 reverses the logic: a legal cover must answer on every care row, and the freedom is fixed by the code before any cover is chosen.",
      },
      {
        q: 'A four-bit counter steps from 0111 to its successor. In natural binary, how many flip-flop outputs change on that step?',
        options: [
          'Exactly one — every counting step changes a single bit',
          'Exactly two — the low pair swaps',
          'All four — 0111 → 1000 flips every bit, one of the two worst transitions in the census',
          'Exactly three — the carry ripples through the low three positions',
          'None — 0111 is the final word, so the counter wraps',
        ],
        answer: 2,
        explain: "Adding 1 to 0111 gives 1000: the low three 1s fall to 0 and the top 0 rises to 1, so all four positions flip — option 2. It is one of the two all-four transitions the engine pins; the other is the wrap 1111 → 0000. Option 0 describes Gray counting, where all sixteen cyclic steps flip exactly one bit. Option 1 names the two-bit steps (1→2, 5→6, 9→10, 13→14). Option 3 names the three-bit steps (3→4 and 11→12). Option 4 misreads the successor: 0111 is followed by 1000, and only 1111 wraps to 0000.",
      },
      {
        q: "The block method takes F = (A + B′)(C + D) + AC′ from its 7-gate AND-OR-NOT drawing through a 9-package NAND substitution. The two cancellation laws deliver —",
        options: [
          '7 NAND — each law removes exactly one gate',
          '6 NAND — one cascaded pair drops, but an inverter must stay to make B′',
          '4 NAND — one package per input variable',
          '9 NAND unchanged — the laws only relabel the gates',
          '5 NAND gates with A′, C′ and D′ as complemented inputs, engine-equal to F on all 16 rows',
        ],
        answer: 4,
        explain: "The engine counts 9 → 5. The cascaded-inverter law deletes the AND-output inverters against the output stage's input inversions. The single-input law absorbs the remaining inverters by complementing their variables. What remains is n1 = (A′B)′, n2 = (C′D′)′, n3 = (n1n2)′, n4 = (AC′)′ and n5 = (n3n4)′ = F, engine-equal on all 16 rows: option 4. Options 0 and 1 miscount the deletions. Option 2 invents a rule — the package count follows the AND and OR gate count, not the variable count. Option 3 is wrong because the laws genuinely remove packages: double inversion performs no logic. Note that B′ is not among the final complemented inputs — the B chain's double inversion cancelled, so B wires in directly.",
      },
      {
        q: 'The NOR flagship G = (AB + C′)(A + D) is converted by the mirror block method. The NOR-only net counts —',
        options: [
          '4 NOR gates with A′, B′ and C′ as complemented inputs — engine-equal to G on all 16 rows',
          '5 NOR — one per AND-OR-NOT gate, with no cancellation available',
          '3 NOR — the NOT gate and one of the ORs merge into a single package',
          '6 NOR — the mirror always costs one package more than the original drawing',
          'No NOR-only net exists — the product-of-sums shape forces an AND into the drawing',
        ],
        answer: 0,
        explain: "The mirror substitutions give o1 = NOR(A′, B′) = AB by De Morgan, o2 = NOR(o1, C′) = (AB + C′)′, o3 = NOR(A, D) = (A + D)′, and o4 = NOR(o2, o3) = (o2 + o3)′ = (AB + C′)(A + D) = G — four NORs with A′, B′ and C′ as complemented inputs, engine-simulated equal on all 16 rows: option 0. Option 1 misses that the census falls 5 → 4, with the NOT absorbed into the C′ input. Option 2 invents a merger; each original gate maps to at most one NOR. Option 3 invents a surcharge. Option 4 contradicts seat 2.4's universality census — NOR alone can build anything, and the product-of-sums shape is precisely the form NOR speaks natively.",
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
            q: 'A decimal instrument outputs the BCD words 0100 and then 1001. Give the excess-3 word for each, and confirm the one-literal law z = D′ on both rows.',
            solution: [
              "Take the two digits: BCD 0100 is the digit 4, and excess-3 writes digit + 3, so the output word is 7 = $0111$. BCD 1001 is the digit 9, and 9 + 3 = 12 = $1100$. Both rows sit verbatim in the engine-pinned ten-row table.",
              "Now, check the z column. For input 0100 the low bit is $D = 0$ and the output 0111 has $z = 1$. For input 1001 the low bit is $D = 1$ and the output 1100 has $z = 0$.",
              "Hence $z = D'$ holds on both rows — the engine's one-literal minimal cover for z, the cheapest of the four outputs and the one the whole map quartet is honest about.",
            ],
            answer: '0100 → 0111 and 1001 → 1100; z = D′ confirmed on both rows',
          },
          {
            q: 'Convert the binary word 1011 to Gray by the XOR chain, then bring the Gray word back to binary by the accumulator chain, showing every partial bit.',
            solution: [
              "Take the chain $G_3 = B_3$, $G_2 = B_3 \\oplus B_2$, $G_1 = B_2 \\oplus B_1$, $G_0 = B_1 \\oplus B_0$ on $B = 1011$: $G_3 = 1$, $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 1 = 0$.",
              "So, the Gray word is $G = 1110$ — the row 1011 → 1110 of the engine-pinned 16-row table.",
              "Now, run the accumulator chain $B_3 = G_3$, $B_2 = B_3 \\oplus G_2$, $B_1 = B_2 \\oplus G_1$, $B_0 = B_1 \\oplus G_0$ on $G = 1110$: $B_3 = 1$, $B_2 = 1 \\oplus 1 = 0$, $B_1 = 0 \\oplus 1 = 1$, $B_0 = 1 \\oplus 0 = 1$.",
              "Check the round trip: the recovered word is $1011$, the original. The two chains are inverse transformations, engine-verified on all 16 rows.",
            ],
            answer: 'Gray(1011) = 1110, and the accumulator chain returns 1011 — a clean round trip',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Derive the reverse converter's two cheapest outputs: write its ten care rows, collect the ones lists for D and C, then read the maps for the minimal forms D = z′ and C = y′z + yz′.",
            solution: [
              "Take the care inputs — the ten excess-3 words 0011 through 1100 — and invert the forward table row by row: 0011 → 0000, 0100 → 0001, 0101 → 0010, 0110 → 0011, 0111 → 0100, 1000 → 0101, 1001 → 0110, 1010 → 0111, 1011 → 1000, 1100 → 1001.",
              "So, collect the D column. D = 1 exactly at the inputs 0100, 0110, 1000, 1010 and 1100 — the pinned ones list [4, 6, 8, 10, 12]. Every one of them has z = 0. And every care input with z = 1 (0011, 0101, 0111, 1001, 1011) has D = 0.",
              "Hence $D = z'$: one literal, the exact mirror of the forward converter's $z = D'$.",
              "Now, the C column. C = 1 at the inputs 0101, 0110, 1001 and 1010 — the pinned list [5, 6, 9, 10]. On the map these pair into the column groups reading $y'z$ (covering 0101 and 1001) and $yz'$ (covering 0110 and 1010), each pair completed by don't-cares — four literals.",
              "Check against the engine: the covers $D = z'$ and $C = y'z + yz'$ match their care rows exactly, at literal counts 1 and 4, as the quartet below shows.",
            ],
            answer: 'D = z′ (1 literal, ones at 4, 6, 8, 10, 12) and C = y′z + yz′ (4 literals, ones at 5, 6, 9, 10)',
            figures: [
              {
                caption: "The reverse converter's map quartet: care rows 0011…1100, don't-cares at 0000, 0001, 0010, 1101, 1110, 1111. D collapses to the single literal z′ (the two z = 0 columns, blue); C pairs into y′z + yz′ (four literals); A and B price at 5 and 7 — the forward census exactly.",
                svg: dld44ReverseMapsSvg(),
              },
            ],
          },
          {
            q: "Show that the six never-occurring BCD input words are exactly the rows covered by 4.1's guard D = ab + ac, and explain what the guard buys the converter.",
            solution: [
              "Take the guard from seat 4.1: $D = ab + ac$ with the engine-pinned cover $\\Sigma(10, 11, 12, 13, 14, 15)$ — it fires on exactly the six words 1010 through 1111, at a minimal cost of 2 terms and 4 literals.",
              "So, compare the sets: the BCD→excess-3 design's don't-cares are the input rows 1010…1111 — the same six words, because a BCD digit only ever produces 0000…1001.",
              "Now, read the two roles. Inside the converter those rows are freedom, so the maps fill them with X and the covers may answer 0 or 1 there. Outside it they are errors, and the guard is the small second circuit whose whole job is to detect them.",
              "Hence the pairing: the guard flags exactly the words on which the converter is allowed to be arbitrary. A careful system wires the guard's alarm alongside the converter, so a stray word is caught rather than silently mistranslated.",
            ],
            answer: 'The guard covers Σ(10, 11, 12, 13, 14, 15) = the six don\'t-care rows 1010…1111 — it detects what the converter is free to ignore',
          },
          {
            q: 'Transform G = (AB + C′)(A + D) into a NOR-only net by the mirror block method, naming each gate\'s output, and give the census.',
            solution: [
              "Take the AND-OR-NOT drawing — 1 AND + 1 NOT + 2 OR + 1 AND = 5 gates: AND(A, B), NOT(C) making C′, OR(AB, C′), OR(A, D), and the output AND.",
              "So, substitute per the mirror rules: the input AND becomes a NOR over complemented inputs, $o_1 = (A' + B')' = AB$; the NOT is absorbed by declaring the complemented input C′ available; the two ORs become $o_2 = (AB + C')'$ and $o_3 = (A + D)'$.",
              "Now, the output AND becomes $o_4 = (o_2 + o_3)'$, and De Morgan finishes it: $(o_2 + o_3)' = (AB + C')(A + D) = G$, the cascaded inversions cancelling exactly as the third step promises.",
              "Check the census: 4 NOR gates with A′, B′ and C′ as complemented inputs — engine-simulated equal to G on all 16 rows, with the pinned Σ-list $\\Sigma(1, 5, 8, 9, 12, 13, 14, 15)$.",
            ],
            answer: 'o1 = NOR(A′, B′) = AB, o2 = NOR(o1, C′), o3 = NOR(A, D), o4 = NOR(o2, o3) = G — 4 NOR, engine-equal on all 16 rows',
            figures: [
              {
                caption: 'The NOR panel for G = (AB + C′)(A + D): above, the 5-gate AND-OR-NOT drawing with its lone NOT making C′; below, the 4-NOR net with complemented inputs A′, B′, C′ — the NOT gate absorbed, each OR mapped to one NOR, census 5 → 4.',
                svg: dld44NorPanelSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove the adjacency census: list the sixteen cyclic steps of the Gray cycle and count the single-bit transitions; then do the same for natural binary, naming the two all-four transitions.',
            solution: [
              "Take the Gray cycle in order: 0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000, and back to 0000.",
              "So, compare each word with its successor bit by bit: every one of the sixteen steps changes exactly one position. 0000→0001 flips the low bit. 0001→0011 flips the next. 0011→0010 flips the low bit again. And so on around the ring: the census is 16 of 16.",
              "Now, natural binary: the steps 0→1, 2→3, 4→5, 6→7, 8→9, 10→11, 12→13 and 14→15 each add one and flip exactly the low bit — 8 single-bit steps of sixteen. The steps 1→2, 5→6, 9→10 and 13→14 flip two bits. The steps 3→4 and 11→12 flip three.",
              "Hence the two worst: 0111→1000 and the wrap 1111→0000 flip all four bits — the engine-pinned worst transitions, and the entire reason Gray encoding exists for one-bit-per-step hardware.",
            ],
            answer: 'Gray: 16 of 16 steps single-bit; binary: 8 of 16 — with 0111→1000 and 1111→0000 flipping all four bits',
            figures: [
              {
                caption: 'The adjacency census as two step charts: above, the Gray cycle — every one of the 16 steps flips exactly one bit; below, natural binary — 8 steps of one bit, 4 of two, 2 of three, and the two purple all-four steps leaving 0111 and 1111.',
                svg: dld44AdjacencyChartSvg(),
              },
            ],
          },
          {
            q: 'Spot-check the NAND flagship\'s Σ-list: evaluate F = (A + B′)(C + D) + AC′ on the rows 0, 1, 8 and 12, confirming the membership of 1, 8 and 12 and the exclusion of 0.',
            solution: [
              "Take row 0, ABCD = 0000: $A + B' = 0 + 1 = 1$ but $C + D = 0 + 0 = 0$, so the product term dies; $AC' = 0 \\cdot 1 = 0$; therefore $F = 0$ — row 0 is excluded, just as the pinned list $\\Sigma(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)$ says.",
              "Now, row 1, ABCD = 0001: $A + B' = 1$ and $C + D = 0 + 1 = 1$, so the product term is 1 and $F = 1$ — minterm 1 is a member, the smallest index in the list.",
              "So, row 8, ABCD = 1000: $A + B' = 1$ but $C + D = 0$, so the product term dies again — while $AC' = 1 \\cdot 1 = 1$ carries the row, and $F = 1$: minterm 8 is a member.",
              "Check row 12, ABCD = 1100: $A + B' = 1$ and $C + D = 0 + 0 = 0$, so the OR term dies, while $AC' = 1 \\cdot 1 = 1$ again carries the row: minterm 12 is a member.",
              "Hence the pattern the net wires: the product-of-sums term owns the low block 1, 2, 3 and most of the top half, while the $AC'$ term rescues exactly the C = 0 rows 8, 9, 12 and 13. The engine's equality on all 16 rows is this same fact, counted wholesale.",
            ],
            answer: 'F(0000) = 0, while F(0001) = F(1000) = F(1100) = 1 — matching Σ(1, 2, 3, 8, 9, 10, 11, 12, 13, 14, 15)',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 4.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson44: Lesson = {
  id: 'dld-code-converters-multilevel',
  number: '4.4',
  title: 'Code Converters and Multilevel Circuits',
  concepts: ['code converters as compatibility circuits', 'BCD to excess-3 with don-t-care freedom', 'the reverse converter and its different freedom', 'binary to Gray and back', 'the adjacency census', 'multilevel NAND beyond the two-level law', 'the block-method steps', 'multilevel NOR'],
  objectives: ['tabulate a code converter and minimize every output over its care set', 'derive both XOR chains of the binary-Gray pair', 'explain why the two converter directions carry different don-t-cares', 'transform a multilevel AND-OR circuit to NAND-only or NOR-only with the block method'],
  prerequisites: ['dld-binary-codes-and-storage-registers', 'dld-nand-nor-implementation'],
  sources: ['cs-dld-mano-ch4', 'cs-dld-nptel-comb'],
  blocks: [...blocks44a, ...blocks44b, ...blocks44c],
}
