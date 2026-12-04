import type { Block } from '../../../src/data/library/types'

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
  p.push(dld44T(280, 38, 'wire-for-wire — census 7 → 9 → 5, engine-equal on all 16 rows', '#64748b', 11))
  // ---------- panel A: AND-OR-NOT, 7 gates ----------
  p.push(dld44T(36, 64, 'AND-OR-NOT — 2 OR + 2 AND + 1 OR + 2 NOT = 7 gates', '#2563eb', 12, 600, 'start'))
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
    text: 'One circuit, two languages',
  },
  {
    kind: 'para',
    text: "Chapter 1 closed its survey of codes with a quiet engineering fact: different systems habitually speak different binary languages for the very same information. One instrument encodes each decimal digit in 8421 BCD, a neighboring unit stores the same digit in excess-3, and a shaft encoder reports angular position in Gray code — three honest encodings, three incompatible wire protocols. When the output of one system must become the input of another, the bit patterns arrive fluent in the wrong language. The fix is not to redesign either system; it is to insert a small translation circuit between them. That circuit, and the design discipline it demands, is the subject of this lesson's first half.",
  },
  {
    kind: 'para',
    text: "A code converter is a combinational circuit that makes two systems compatible even though each uses a different binary code for the same information. To convert from code A to code B, the input lines carry the bit combinations of A, the output lines must generate the corresponding combinations of B, and gates in between perform the translation. Both of our headline decimal codes use four bits per digit, so the flagship converters have four inputs and four outputs — and that is the first structural surprise of the seat. The design procedure of section 4.1 was demonstrated there on circuits with one or two outputs; a converter asks us to simplify four output functions of the same four input variables at once, on four maps that share one don't-care set.",
  },
  {
    kind: 'para',
    text: "Restate the six steps of 4.1 for this seat's shape: state the problem (translate code A into code B); count the terminals (four in, four out); assign symbols (A, B, C, D in; w, x, y, z out); derive the truth table (from the code definitions, never by guesswork); simplify each output separately; draw the diagram. Nothing in the procedure changes because there are four outputs — but the work quadruples, and a new temptation arrives: the temptation to share gates between outputs. We will simplify each output on its own map and resist joint factoring, noting honestly where a shared gate would save silicon. The five practical constraints of 4.1 — fewest gates, fewest gate inputs, least propagation time, fewest interconnections, sane fan-out — remain the scoreboard throughout.",
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'code converter',
        def: "A combinational circuit inserted between two systems that use different binary codes for the same information, translating the input code's bit combinations into the corresponding output code's combinations so the systems can cooperate.",
      },
      {
        term: 'excess-3 code',
        def: "The four-bit decimal code that writes each digit d as the binary of d + 3, so its ten words run 0011…1100; it is self-complementing, since the bitwise complement of a digit's word is the word of its 9's complement.",
      },
      {
        term: "don't-care rows",
        def: "Input combinations the specification promises will never occur; the design may answer 0 or 1 on those rows, whichever makes the minimal covers cheaper — chapter 3's freedom, spent here six rows at a time.",
      },
      {
        term: 'multilevel circuit',
        def: "A gate network whose longest input-to-output path crosses three or more gates, beyond the two-level AND-OR and OR-AND shapes chapter 3's laws were built for; multilevel shapes need the block diagram method of this lesson's second half.",
      },
    ],
  },
  {
    kind: 'para',
    text: "The lesson runs in two movements. The first designs code converters: the BCD→excess-3 flagship, then — as this book's own addition to the classic arc — the reverse excess-3→BCD converter with its different don't-care freedom, and finally the binary↔Gray converters, where four output functions collapse into chains of exclusive-OR gates. The second movement changes gate families: chapter 3's two-level NAND law is replaced by the general block diagram method for multilevel circuits, first for NAND, then dually for NOR. The two movements belong together because they are the same craft — read a specification honestly, then redraw it in the dialect the silicon prefers.",
  },
  {
    kind: 'heading',
    text: 'The flagship: BCD to excess-3',
  },
  {
    kind: 'para',
    text: "Excess-3 earned its place in the chapter 1 catalogue through two properties. First, it is an offset code: each decimal digit d is written as the four-bit binary of d + 3, so the ten code words run from 0011 (digit 0) up to 1100 (digit 9), and the addition of 3 is the entire code definition — which is why the converter's truth table can be copied almost mechanically. Second, it is self-complementing: the bitwise complement of a digit's word is the word of its 9's complement, as when 0100 (digit 1) complements to 1011 (digit 8). That property made excess-3 the classic code for 9's-complement decimal arithmetic hardware. Neither property changes the design procedure; both explain why anyone would want this translation at all.",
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
    text: "Read the table the way the procedure dictates. Four input variables A, B, C, D (A the most significant bit) and four output variables w, x, y, z; ten specified rows because a decimal digit only ever takes ten values. The remaining six input words — 1010, 1011, 1100, 1101, 1110, 1111, minterms 10 through 15 — never occur, and the specification says so. Section 3.4 taught what such a promise is worth: those rows are don't-cares, free to be answered 0 or 1, whichever makes the covers cheaper. Section 4.1 then built the perfect companion piece: its guard circuit D = ab + ac, with the engine-pinned cover Σ(10, 11, 12, 13, 14, 15), fires on exactly these six words — the same six rows are freedom inside the converter and alarm conditions outside it.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'One set of rows, two roles',
    text: "The six words 1010…1111 play two roles at once. Inside the BCD→excess-3 design they are don't-care rows: the maps fill them with X, and every cover may answer arbitrarily there. Outside it they are illegal inputs, and 4.1's guard D = ab + ac — 2 terms, 4 literals, engine-pinned over Σ(10, 11, 12, 13, 14, 15) — exists to detect them. A careful system wires the guard's alarm alongside the converter, so a stray word is caught rather than silently mistranslated. Freedom and fault detection are the same six rows viewed from two directions.",
  },
  {
    kind: 'para',
    text: "With the table pinned, the output columns are read one at a time — chapter 2's minterm discipline, applied four times in parallel. Output w carries 1s at the BCD inputs [5, 6, 7, 8, 9]; x at [1, 2, 3, 4, 9]; y at [0, 3, 4, 7, 8]; z at [0, 2, 4, 6, 8]. Each list becomes one four-variable map, each map carries the same six X's in its bottom rows, and the map method of chapter 3 reads each one. Figure 1 shows the quartet with its minimal groups drawn.",
  },
  {
    kind: 'figure',
    caption: "The BCD→excess-3 map quartet: four outputs of the same four inputs, one shared don't-care set (X) on rows 1010…1111. Group outlines are colored in term order — the first term of each cover in blue, the second in purple, the third in green. The literal census runs 5, 7, 4, 1: w = BD + BC + A, x = B′D + B′C + BC′D′, y = C′D′ + CD, z = D′.",
    svg: dld44ForwardMapsSvg(),
  },
  {
    kind: 'para',
    text: "The four maps deserve an honest, uneven reading. The z map is almost embarrassing: its ones sit at 0, 2, 4, 6, 8 — every care row whose D bit is 0 — so the two D′ columns cover the whole story, and the engine's minimal form is the single literal z = D′. One inverter, done. The y map is the tidy equivalence shape: ones exactly where C and D agree, read as C′D′ + CD at 4 literals — a form chapter 2 would call the complement of exclusive-OR, and one that seat 4.5 will reunite with its family. The w map reads three groups — BD, BC and the broad A block — for 5 literals. And x is the expensive one: 7 literals in three groups, B′D + B′C + BC′D′, because its ones scatter across the map and the bottom-row don't-cares only partially rescue them.",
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
    note: "Engine-minimal over the ten care rows 0000…1001; literal census 5 + 7 + 4 + 1, with the six don't-care words 1010…1111 spent as the maps chose.",
  },
  {
    kind: 'para',
    text: "Two remarks complete the reading. First, every cover here is a two-level sum of products, so chapter 3's implementation laws already suffice for the converter itself — the multilevel machinery of this lesson's second half is not needed yet, and we say so plainly. Second, the covers are engine-verified over the care rows: each matches its output column exactly on the ten specified rows, with the X's spent wherever the maps chose. The don't-cares were not decoration. Without the X at cell 12, x's third group BC′D′ could not exist — the group pairs care cell 4 with don't-care cell 12, and a cover forbidden from that pairing would need the full four-literal minterm B·C′·D′ on its own.",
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
    text: "One full row is worth tracing end to end, because it exercises all four covers at once. Feed the digit 7, word 0111: w's cover gives BD = 1·1 = 1, so w = 1; x's cover gives B′D = 0·1 = 0, B′C = 0·1 = 0 and BC′D′ = 1·0·0 = 0, so x = 0; y's cover gives C′D′ = 0·0 = 0 but CD = 1·1 = 1, so y = 1; and z = D′ = 0. The outputs read 1010 — ten, which is 7 + 3, exactly the row the pinned table promises. Walking one row is the cheapest simulation there is, and it caught nothing because the engine already walked all ten.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: "The classic trap: filling in the don't-cares",
    text: "A truth table for a BCD-input device must never list outputs for rows 1010…1111 as if they were specified — those rows are the converter's freedom, not its specification. If a table shows all sixteen rows with X-free outputs, six answers have been silently invented, and the covers built on them are needlessly expensive or outright wrong. The discipline: ten care rows in the table, X's in the six bottom map rows, covers verified on the care rows only. That is exactly what the engine pins for all four outputs of this converter.",
  },
  {
    kind: 'para',
    text: "The circuit that follows from the four covers is a two-level AND-OR network: three product terms for w, three for x, two for y, and a single wire through an inverter for z. Inputs B, C and D fan out to several first-level gates, and y's C′D′ and CD terms reuse the very literals that x's groups consume, so a real drawing shares inverters rather than duplicating them — the honest multiple-output observation, even though we minimized each output alone. What the forward converter cannot do is run backwards: feeding excess-3 words in and hoping for BCD out is a different specification with a different truth table, a different freedom and — as we will now see — a strikingly similar invoice. Building that reverse converter is our next move.",
  },
]
