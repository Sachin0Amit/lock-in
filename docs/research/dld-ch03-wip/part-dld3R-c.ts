import type { Block } from '../../../src/data/library/types'

// part-dld3R-c.ts — seat 3.R 'Unit 3 Completion Review', chunk c (RUN 22).
// LAST THIRD: rung four of the skills ladder — freedom and the algorithm (the
// BCD > 4 detector at 5 vs 9 literals, QM Run 1's cyclic chart, QM Run 2's
// forced cover, Illustration 3 spending d(11) so the octet y' appears); the
// cross-seat connections table; the bridge to chapter 4's design procedure; the
// unit close; then the quiz (key [4,0,3,1,2] per the pin census) and the
// exercises, which ARE the whole-unit self-test — ten drills, L1/L2/L3, three
// solution figures (the H zeros-to-NOR-NOR combo, the BCD detector map, the
// full worked QM chart). Every number is pinned in pins-dld3.txt or derived
// from it in one step.

/* ------------------------------------------------------------------ */
/* Solution-figure builders (house palette, thin lines, halo text)     */
/* ------------------------------------------------------------------ */

/** L2 solution figure: H's map of zeros with both 0-quads + the NOR-NOR net. */
function dld3RZerosNorSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent2 = '#7c3aed'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const L = (x1: number, y1: number, x2: number, y2: number, c: string, w = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`
  const p: string[] = []
  p.push(T(14, 24, 'H — group the zeros, read the POS, re-wire to NOR-NOR', ink, '700', 13.5, 'start'))
  // ---- left: the four-variable map, the seven 0s shaded and bold
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 88, y0 = 58, cw = 44, ch = 44
  const ones = [4, 6, 7, 8, 10, 11, 12, 14, 15]
  p.push(T(x0, 40, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 50, gray[c], muted, '600', 11))
  p.push(T(60, 84, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      const on = ones.includes(m)
      if (!on) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent2}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 11, `${m}`, muted, '400', 9, 'start'))
      p.push(T(cx + 26, cy + 31, on ? '1' : '0', on ? ink : accent2, on ? '400' : '700', 13))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(L(x0 + cw * k, y0, x0 + cw * k, y0 + ch * 4, muted, 0.8))
    p.push(L(x0, y0 + ch * k, x0 + cw * 4, y0 + ch * k, muted, 0.8))
  }
  // the two 0-quads: the top row (solid) and the zw = 01 column (dashed)
  p.push(`<rect x="${x0 + 3}" y="${y0 + 3}" width="${cw * 4 - 6}" height="${ch - 6}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 7}" y="${y0 + 7}" width="${cw - 14}" height="${ch * 4 - 14}" fill="none" stroke="${accent2}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  p.push(T(x0, 256, "0-quads: top row x'y' (solid) + column z'w (dashed), sharing m1", accent2, '600', 11, 'start'))
  p.push(T(x0, 276, "H' = x'y' + z'w   →   H = (x + y)(z + w')", ink, '700', 12.5, 'start'))
  p.push(T(x0, 296, "POS 4 literals · the 1s' best SOP costs 8 (yw' + yz + xw' + xz)", muted, '400', 10.5, 'start'))
  // ---- right: the NOR-NOR net, gate for gate
  p.push(T(505, 44, 'OR-AND → NOR-NOR, gate for gate', muted, '600', 11.5))
  p.push(T(336, 116, 'x', ink, '600', 11.5, 'end'))
  p.push(T(336, 136, 'y', ink, '600', 11.5, 'end'))
  p.push(L(340, 112, 372, 112, ink))
  p.push(L(340, 132, 372, 132, ink))
  p.push(`<rect x="372" y="100" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 126, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="122" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 122, 480, 158, ink))
  p.push(T(336, 212, 'z', ink, '600', 11.5, 'end'))
  p.push(T(328, 232, 'w', ink, '600', 11.5, 'end'))
  p.push(L(340, 208, 372, 208, ink))
  p.push(L(332, 228, 336, 228, ink))
  p.push(`<polygon points="336,221 336,235 348,228" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(`<circle cx="351.5" cy="228" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(355, 228, 372, 228, ink))
  p.push(T(363, 222, "w'", muted, '600', 10, 'end'))
  p.push(`<rect x="372" y="196" width="46" height="44" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(395, 222, 'NOR', ink, '600', 10.5))
  p.push(`<circle cx="423.5" cy="218" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(427, 218, 480, 182, ink))
  p.push(`<rect x="480" y="146" width="50" height="48" rx="4" fill="#ffffff" fill-opacity="0" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(T(505, 174, 'NOR', ink, '600', 11))
  p.push(`<circle cx="533.5" cy="170" r="3.5" fill="none" stroke="${ink}" stroke-width="1.4"/>`)
  p.push(L(537, 170, 566, 170, ink, 1.4))
  p.push(T(574, 175, 'H', ink, '700', 13, 'start'))
  p.push(T(440, 228, "((x+y)' + (z+w')')'  =  (x+y)(z+w')", ink, '400', 11, 'start'))
  p.push(T(440, 250, 'census: 3 NOR2 + 1 inverter (NOR as NOT)', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="H from zeros to NOR-NOR: on the left the four-variable map with ones at 4, 6, 7, 8, 10, 11, 12, 14, 15 and the seven zeros shaded, the top-row quad x-prime y-prime outlined solid and the zw equals 01 column quad z-prime w outlined dashed, the two quads sharing m1, so H prime equals x-prime y-prime plus z-prime w and H equals (x plus y)(z plus w-prime) at four literals against the ones' best SOP of eight; on the right the OR-AND winner re-wired gate for gate as NOR of x and y and NOR of z and w-prime feeding an output NOR, with one inverter manufacturing w-prime, census three two-input NORs plus one inverter." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the BCD greater-than-4 detector map with its three groups. */
function dld3RBcdSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', accent2 = '#7c3aed', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'The BCD greater-than-4 detector — six X cells buy four literals', ink, '700', 13.5, 'start'))
  const rowVals = [[0, 1, 3, 2], [4, 5, 7, 6], [12, 13, 15, 14], [8, 9, 11, 10]]
  const gray = ['00', '01', '11', '10']
  const x0 = 90, y0 = 64, cw = 52, ch = 52
  p.push(T(x0, 44, 'zw', muted, '600', 10, 'start'))
  for (let c = 0; c < 4; c++) p.push(T(x0 + cw * c + cw / 2, 56, gray[c], muted, '600', 11))
  p.push(T(62, 94, 'xy', muted, '600', 10, 'end'))
  for (let r = 0; r < 4; r++) p.push(T(x0 - 8, y0 + ch * r + ch / 2 + 4, gray[r], muted, '600', 11, 'end'))
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const m = rowVals[r][c]
      const cx = x0 + cw * c, cy = y0 + ch * r
      if (m >= 10) p.push(`<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${warn}" fill-opacity="0.12"/>`)
      p.push(T(cx + 4, cy + 12, `${m}`, muted, '400', 9, 'start'))
      if (m >= 10) p.push(T(cx + 26, cy + 35, 'X', warn, '700', 14))
      else if (m > 4) p.push(T(cx + 26, cy + 35, '1', ink, '700', 14))
      else p.push(T(cx + 26, cy + 35, '0', muted, '400', 14))
    }
  }
  p.push(`<rect x="${x0}" y="${y0}" width="${cw * 4}" height="${ch * 4}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 4; k++) {
    p.push(`<line x1="${x0 + cw * k}" y1="${y0}" x2="${x0 + cw * k}" y2="${y0 + ch * 4}" stroke="${muted}" stroke-width="0.8"/>`)
    p.push(`<line x1="${x0}" y1="${y0 + ch * k}" x2="${x0 + cw * 4}" y2="${y0 + ch * k}" stroke="${muted}" stroke-width="0.8"/>`)
  }
  // the three groups: B3 octet (both bottom rows), B2B1 quad, B2B0 quad
  p.push(`<rect x="${x0 + 4}" y="${y0 + 2 * ch + 4}" width="${cw * 4 - 8}" height="${2 * ch - 8}" fill="none" stroke="${accent}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + 2 * cw + 8}" y="${y0 + ch + 8}" width="${2 * cw - 16}" height="${2 * ch - 16}" fill="none" stroke="${accent2}" stroke-width="1.8"/>`)
  p.push(`<rect x="${x0 + cw + 12}" y="${y0 + ch + 12}" width="${2 * cw - 24}" height="${2 * ch - 24}" fill="none" stroke="${success}" stroke-width="1.8" stroke-dasharray="5 3"/>`)
  // legend
  p.push(`<line x1="330" y1="74" x2="354" y2="74" stroke="${accent}" stroke-width="2"/>`)
  p.push(T(360, 78, 'B3 — the octet {8–15} on the B3 = 1 rows, sweeping dc 10–15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="100" x2="354" y2="100" stroke="${accent2}" stroke-width="2"/>`)
  p.push(T(360, 104, 'B2B1 — the quad {6, 7, 14, 15}, leaning on dc 14 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="126" x2="354" y2="126" stroke="${success}" stroke-width="2"/>`)
  p.push(T(360, 130, 'B2B0 — the quad {5, 7, 13, 15}, leaning on dc 13 and 15', ink, '400', 11, 'start'))
  p.push(`<line x1="330" y1="148" x2="660" y2="148" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(T(330, 172, 'with the freedom: B3 + B2B1 + B2B0 — 5 literals (1 + 2 + 2)', ink, '700', 12, 'start'))
  p.push(T(330, 196, "without: x'yw + x'yz + xy'z' — 9 literals over Σ(5,6,7,8,9)", ink, '400', 11.5, 'start'))
  p.push(T(330, 220, 'the freedom is worth 9 − 5 = 4 literals; digits 0–9 all verify', success, '600', 11.5, 'start'))
  p.push(T(330, 244, 'the X cells are choices, not obligations — spend, never force', warn, '600', 11, 'start'))
  p.push(T(14, 296, 'valid digits 0–9 · the six cells 10–15 never occur in BCD, so each may answer 0 or 1', muted, '400', 10.5, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 306" role="img" aria-label="The BCD greater-than-4 detector on the sixteen-cell map: digits 5 through 9 carry 1, digits 0 through 4 carry 0, and the six never-occur cells 10 through 15 carry X; the B3 octet in blue sweeps both B3 equals 1 rows including all six dc cells, the B2B1 quad in violet covers 6, 7, 14 and 15 leaning on dc 14 and 15, and the B2B0 quad in green dashed covers 5, 7, 13 and 15 leaning on dc 13 and 15; the cover B3 plus B2B1 plus B2B0 costs 5 literals against the pure SOP's 9, a saving of four literals, with all ten digits 0 through 9 still verifying." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

/** L3 solution figure: the full Quine-McCluskey chart of Run 2, dc column apart. */
function dld3RQmChartSvg(): string {
  const ink = '#1e293b', muted = '#64748b', success = '#059669', warn = '#d97706'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const T = (x: number, y: number, body: string, fill: string, weight = 'normal', size = 12, anchor = 'middle'): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${body}</text>`
  const p: string[] = []
  p.push(T(14, 24, 'QM Run 2 — the chart that forces its own answer', ink, '700', 13.5, 'start'))
  p.push(T(290, 42, 'rows = prime implicants · columns = the ten real 1s', muted, '400', 10.5))
  const cols = ['0', '1', '2', '3', '4', '6', '8', '9', '10', '14']
  const gx = 110, gy = 64, cw = 36, rh = 34
  for (let j = 0; j < 10; j++) p.push(T(gx + cw * j + cw / 2, 54, cols[j], ink, '600', 10.5))
  p.push(T(510, 54, '11', warn, '700', 10.5))
  const essential = [1, 3, 4, 6, 7, 9]
  for (const j of essential) p.push(`<rect x="${gx + cw * j}" y="${gy}" width="${cw}" height="${rh * 3}" fill="${success}" fill-opacity="0.14"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="${warn}" fill-opacity="0.08"/>`)
  p.push(`<rect x="${gx}" y="${gy}" width="${cw * 10}" height="${rh * 3}" fill="none" stroke="${ink}" stroke-width="1.3"/>`)
  for (let k = 1; k < 10; k++) p.push(`<line x1="${gx + cw * k}" y1="${gy}" x2="${gx + cw * k}" y2="${gy + rh * 3}" stroke="${muted}" stroke-width="0.8"/>`)
  for (let k = 1; k < 3; k++) p.push(`<line x1="${gx}" y1="${gy + rh * k}" x2="${gx + cw * 10}" y2="${gy + rh * k}" stroke="${muted}" stroke-width="0.8"/>`)
  p.push(`<rect x="492" y="${gy}" width="${cw}" height="${rh * 3}" fill="none" stroke="${warn}" stroke-width="1.2"/>`)
  const rowY = [0, 1, 2].map((r) => gy + rh * r + rh / 2 + 4)
  const rows = ["x'w'", "zw'", "y'"]
  for (let r = 0; r < 3; r++) p.push(T(gx - 8, rowY[r], rows[r], ink, '600', 11, 'end'))
  const X = (j: number, r: number): string => T(gx + cw * j + cw / 2, rowY[r], 'X', ink, '700', 12)
  for (const j of [0, 2, 4, 5]) p.push(X(j, 0))
  for (const j of [2, 5, 8, 9]) p.push(X(j, 1))
  for (const j of [0, 1, 2, 3, 6, 7, 8]) p.push(X(j, 2))
  p.push(T(510, rowY[2], 'X', warn, '700', 12))
  const cov = ['covers {0, 2, 4, 6}', 'covers {2, 6, 10, 14}', 'covers {0,1,2,3,8,9,10,11}']
  for (let r = 0; r < 3; r++) p.push(T(544, rowY[r], cov[r], muted, '400', 10.5, 'start'))
  p.push(T(510, 186, 'dc — never an obligation', warn, '600', 10.5))
  p.push(T(14, 186, "single-X columns: m1, m3, m8, m9 (only y') · m4 (only x'w') · m14 (only zw')", ink, '400', 11, 'start'))
  p.push(T(14, 210, 'all three prime implicants are essential — and the essentials alone cover every real 1', ink, '600', 11.5, 'start'))
  p.push(T(14, 234, "forced minimum cover: x'w' + zw' + y' — 5 literals, engine-verified", success, '700', 12, 'start'))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 248" role="img" aria-label="The full Quine-McCluskey chart of Run 2: rows x-prime w-prime, z w-prime and y-prime against the ten real one-columns 0, 1, 2, 3, 4, 6, 8, 9, 10 and 14, with the six single-X columns for minterms 1, 3, 4, 8, 9 and 14 shaded green — minterm 4 is reached only by x-prime w-prime, minterm 14 only by z w-prime, and minterms 1, 3, 8 and 9 only by y-prime; the dc column 11 stands apart in amber, never an obligation, so all three prime implicants are essential and the forced cover x-prime w-prime plus z w-prime plus y-prime costs five literals." font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</svg>`
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'Rung Four: Freedom and the Algorithm' },

  {
    kind: 'para',
    text: "Rung four breaks the assumption that every input combination promises an output. A decimal digit encoded as $B_3B_2B_1B_0$ uses only the ten cells 0–9; the six combinations 10–15 can never occur, so the specification is silent there — and silence is freedom, because the designer may answer 0 or 1 in each forbidden cell, whichever buys the cheaper circuit. Seat 1.6's code census — BCD, excess-3, 2421 — becomes, in this unit, a catalog of freedom maps: each code forbids exactly six combinations, and each forbids different ones, so the don't-cares are a property of the code, not of the function. The designer therefore reads the code before reading the function.",
  },

  {
    kind: 'para',
    text: "The greater-than-4 detector prices the freedom exactly. Without the don't-cares, the five real 1s — the digits 5, 6, 7, 8, 9 — minimize to the pure SOP $x'yw + x'yz + xy'z'$, engine-verified equal to $\\Sigma(5,6,7,8,9)$ at three terms of three literals, nine in all. Spend the six X cells where the groups grow and the answer collapses to $B_3 + B_2B_1 + B_2B_0$ — five literals, priced 1 + 2 + 2 — engine-verified on all ten digits 0 through 9. The chosen form answers 1 on all six forbidden rows: the $B_3$ octet sweeps the whole band 10–15, while the $B_2B_1$ and $B_2B_0$ quads lean on the cells 13, 14 and 15. Four literals saved — 9 down to 5 — for the price of reading the code.",
  },

  {
    kind: 'equation',
    latex: "F_{>4} \\;=\\; B_3 + B_2B_1 + B_2B_0 \\quad (1 + 2 + 2 = 5 \\text{ literals}) \\qquad \\text{vs} \\qquad x'yw + x'yz + xy'z' \\quad (3 \\times 3 = 9)",
    note: "The same detector with and without the don't-cares: the five-literal form is engine-verified on the digits 0–9, the nine-literal pure SOP as $\\Sigma(5,6,7,8,9)$ on all 16 rows, and the freedom is worth exactly four literals here — bought by reading the code, not by cleverness with the function.",
  },

  {
    kind: 'table',
    caption: "The never-occur census of the three decimal codes, engine-counted — each code plants a different freedom map, so the don't-cares are a property of the code, not of the function.",
    head: ['code', 'valid digit cells', 'never-occur (the dc set)', 'size'],
    rows: [
      ['BCD (8421)', '0–9', '{10, 11, 12, 13, 14, 15}', '6 combos'],
      ['excess-3', '3–12', '{0, 1, 2, 13, 14, 15}', '6 combos'],
      ['2421', '0–4 and 11–15', '{5, 6, 7, 8, 9, 10}', '6 combos'],
    ],
  },

  {
    kind: 'para',
    text: "The discipline that keeps freedom honest is one sentence: an X may join any group or none, but a group may never require a cell the specification forbids — spend a don't-care, never force one. A cover that includes a dc cell is choosing that cell's answer; a design that needed a dc cell to reach a real 1 would be an error, because the forbidden input never arrives to deliver it. In the detector, the $B_3$ group spends cells 10–15 as 1s by choice — the function is merely allowed to answer 1 there — while the ten real digits remain the only obligations. The chart method below makes the same distinction structural: dc columns are drawn apart, because they are never cover obligations.",
  },

  {
    kind: 'para',
    text: "The tabulation method — Quine's combine loop of 1952 and McCluskey's chart of 1956 — is the map's algorithmic twin: stage one generates every prime implicant by systematic combination, stage two selects a minimum cover by chart bookkeeping. Run 1 proved the kinship on the unit's own flagship: $F = \\Sigma(0,1,2,5,6,7)$ sorts into 1-count groups — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111 — and the combine loop produces exactly the map's six pairs, $x'y'$, $x'z'$, $y'z$, $yz'$, $xz$, $xy$, with no second-level combines, so all six are prime. The chart then reproduces the tie: every minterm column carries exactly two X's, no essential exists, and the engine's minimum covers are the same two three-pair selections the map found — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way. The cyclic map and the cyclic chart are one object in two notations.",
  },

  {
    kind: 'algorithm',
    title: 'The tabulation method — two stages, one algorithm',
    lines: [
      { code: 'STAGE I — sort the 1s (plus any spent X cells) into groups by 1-count', note: 'only groups in adjacent counts can differ by one bit, so the sort prunes the search' },
      { code: 'combine each cross-group pair differing in one bit; tick both parents', note: 'the combined term inherits a dash where the bit differed — one literal has dropped' },
      { code: 'recurse on the combined lists until nothing combines', note: 'second-level combines build quads, then octets — the map does this by eye' },
      { code: 'collect every un-ticked term: these are the prime implicants', note: 'a term nobody absorbed is maximal — prime by construction' },
      { code: 'STAGE II — chart: rows = PIs, columns = the real 1s only', note: "dc columns are drawn apart; a don't-care is never a cover obligation" },
      { code: 'mark X wherever a PI covers a column', note: 'the chart is a set-cover matrix in disguise' },
      { code: 'every single-X column makes its PI essential — take all essentials', note: 'Run 2 found six single-X columns; Run 1 found none' },
      { code: 'cover any remaining columns with the fewest PIs; ties may remain', note: "Run 1's tie: two 6-literal covers — the cyclic chart" },
    ],
    note: "The map does stage I by eye and stage II by instinct; the algorithm does both by bookkeeping, which is why it scales past the eye's ceiling. Run 1 reproduces the cyclic flagship exactly; Run 2 forces a unique cover.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Spend d(11) and watch the octet $y'$ appear (QM Run 2)",
    steps: [
      "Take Run 2's specification: $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$ — ten real 1s and one free cell, the exercise-scale witness of seat 3.4.",
      "So, run stage I: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — among them $x'y' = \\{0,1,2,3\\}$, $xy' = \\{8,9,10,11\\}$, $x'w' = \\{0,2,4,6\\}$ and $zw' = \\{2,6,10,14\\}$ — and the ladder ends in one octet.",
      "Now, the dc question: cell 11 (1011) is a don't-care, and spending it as a 1 makes the quads $x'y'$ and $xy'$ differ only in $x$ — so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$, dropping $x$ and $x'$ together.",
      "Check the counterfactual: without d(11) — or spending it as a 0 — cell 11 is dead, $xy'$ collapses back to $\\{8,9,10\\}$, the octet $y'$ cannot exist, and the chart loses its strongest row.",
      "So, three terms survive uncombined: $x'w'$ covering $\\{0,2,4,6\\}$, $zw'$ covering $\\{2,6,10,14\\}$, and $y'$ covering $\\{0,1,2,3,8,9,10,11\\}$ — stage I done, all three engine-pinned.",
      "Now, stage II: chart the ten real 1s with the dc column drawn apart, and hunt single-X columns — m1, m3, m8 and m9 are reached only by $y'$; m4 only by $x'w'$; m14 only by $zw'$.",
      "Hence all three prime implicants are essential, and the essentials alone cover every real 1: the minimum cover $x'w' + zw' + y'$ is forced at 5 literals, engine-verified on all 16 rows — one spent X bought an octet and a forced answer.",
    ],
    answer: "Spending d(11) as a 1 lets $x'y'$ and $xy'$ merge into the octet $y'$; the three PIs $x'w'$, $zw'$, $y'$ are all essential, and the forced cover $x'w' + zw' + y'$ costs 5 literals.",
  },

  {
    kind: 'para',
    text: "Why bother, when the map already works? Because the combine loop is mechanical — sort, pair, tick — and the chart is a set-cover computation, so a computer runs the method past ten variables, where maps die at five or six. The honest costs: the prime-implicant set itself can grow exponentially in the worst case, which is why industrial synthesis tools extend the method with heuristic simplifiers rather than enumerating blindly. And the examination floor stays human: GATE's Digital Logic section asks the three- and four-variable cases by hand, which is exactly the scale this unit's witnesses live at.",
  },

  {
    kind: 'para',
    text: "Rung four, certified: freedom is priced by the code, spent by the map or the chart, and never allowed to force an answer the specification forbids. The ladder now stands complete — placement, four-variable geometry, wiring, freedom — and each rung was recomputed cold from its pinned witness in this review. What remains is the review's second movement: connecting the seats to each other and to the neighbours outside this unit, which is what the cross-seat table and the self-test below are for.",
  },

  { kind: 'heading', text: 'The Cross-Seat Connections' },

  {
    kind: 'para',
    text: "A unit is a pipeline, not a playlist, and the connections are where examinations live. Every seat of this unit consumes something an earlier seat produced and produces something a later seat consumes; the table below names each link and the law that carries it. Read a row as a directed edge: the *from* column is the supply, the *to* column is the customer, and the middle column is the wire between them. The self-test at the end spends exactly these seams, so a missed connection here is a dropped mark there.",
  },

  {
    kind: 'table',
    caption: 'The cross-seat connections — every arrow engine-pinned somewhere in this unit, and each one re-walked by a drill of the self-test.',
    head: ['from', 'to', 'what travels (the law or object)', 'where this review spends it'],
    rows: [
      ['ch. 2 seat 2.3 — Σ-lists', 'every map placement (3.1, 3.2)', 'the minterm number names the cell — $\\Sigma(0,1,2,5,6,7)$ fills six cells before any geometry starts', 'Illustration 1; self-test L1'],
      ['ch. 2 seat 2.2 — De Morgan', 'every NAND/NOR re-wire (3.3)', "$(ab)' = a' + b'$ — one bar turns AND-OR into NAND-NAND and OR-AND into NOR-NOR", 'Illustration 2; self-test L2'],
      ['ch. 2 seat 2.4 — NAND universality', "3.3's two-level law", 'a board of one gate type can realize anything — the two-level laws say how, gate for gate', "the cyclic cover's net census"],
      ['ch. 1 seat 1.6 — BCD and excess-3 codes', "3.4's don't-care sets", "each code's six never-occur cells are its freedom map — BCD, excess-3 and 2421 forbid different cells", 'the > 4 detector: 9 vs 5 literals'],
      ["3.1's prime implicants", "3.4's chart rows", "the map's maximal groups are the tabulation method's un-combined terms — one object, two notations", 'QM Run 1 reproduces the cyclic tie'],
      ["3.2's POS winner", "3.3's NOR-NOR customer", "$H = (x + y)(z + w')$ at 4 literals re-wires into three NORs and an inverter", 'Illustration 2'],
      ["3.4's minimal forms", "ch. 4's design inputs", 'the minimal SOP or POS is what chapter 4 wires into adders, code converters and multiplexers', 'the bridge section below'],
    ],
  },

  {
    kind: 'para',
    text: "Three of these edges point backward into chapter 2 and chapter 1, one points forward into chapter 4, and the rest are the unit's internal seams. The backward edges are the supplies — Σ-lists, De Morgan, universality, the codes — and they explain why this unit could move so fast: the gifts were already banked. The internal seams are the ladder itself: the prime implicant crossing from map to chart, and the POS winner crossing from reading to wiring, are the two moves a mixed examination question loves to join. The single forward edge hands every minimal form to chapter 4, and it deserves its own section.",
  },

  { kind: 'heading', text: 'The Bridge to Chapter 4: Where Simplification Sits' },

  {
    kind: 'para',
    text: "Combinational design runs a four-step procedure: specification, truth table, simplification, circuit. The specification states the problem in words; the truth table enumerates every input combination and its required output; simplification turns that table into the cheapest expression this unit knows how to find; the circuit realizes the expression in the gate family of choice. Chapter 3 owns exactly one arrow of that pipeline — truth table to simplification — but it is the arrow every later step stands on, because an unreduced table makes an unwireable circuit. Chapter 4 will own the whole pipeline end to end, and this unit is the middle it is built on.",
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Specification — state the job in words: add two bits, convert BCD to excess-3, route one of four inputs to a single output.',
      'Truth table — enumerate every input combination and write the required output: the Σ-lists of seat 2.3 are born on this step.',
      "Simplification — this unit's whole craft: place the map, group biggest-first, ship the essentials, spend the don't-cares, and price SOP against POS before committing.",
      'Circuit — draw the two-level net for the winner and re-wire it to the family of choice: NAND-NAND for SOP shapes, NOR-NOR for POS shapes.',
    ],
  },

  {
    kind: 'para',
    text: "Chapter 4 walks that procedure for the classic blocks: the half and full adders, the code converters, the multiplexers and decoders. Each of those designs begins exactly where this unit ends — a truth table waiting to be simplified — and two of this review's witnesses are previews of its customers. The greater-than-4 detector is a code converter's flag bit in miniature, don't-cares and all; H's POS-to-NOR chain is the wiring stage of any POS-shaped specification. When chapter 4 asks how an adder's carry is built or how a converter's outputs minimize, the answer will be a map, a chart, or a re-wire from this unit.",
  },

  {
    kind: 'para',
    text: "So the unit closes where it opened: chapter 2 gave the algebra, and chapter 3 taught us to see it, wire it, and spend its freedoms. The seeing is the map — Gray geometry, wraparound, the biggest legal group; the wiring is De Morgan — two-level laws, bubbles paired, one gate type; the freedom is the code — don't-cares spent, never forced, and the tabulation method when the eye gives out. The review's method has been to recompute each flagship cold and then connect it, because a chain you can recompute is a chain you own. The self-test below is the certificate: work it without scrolling back, and Unit 3 is yours.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The unit in one sentence — and why examinations keep asking it',
    text: "Place the list, group biggest-first, ship the essentials, price both populations, spend the freedom, and re-wire the winner — that is the whole unit in one breath. Minimization is the most-asked skill in GATE's Digital Logic section, and the pinned witnesses of this unit are exactly its drill set: the cyclic tie, the corner quad, the POS-by-zeros, the NAND-NAND census, the don't-care discount, and the forced chart. Every one of them has been recomputed cold in this review, and the self-test below re-runs them without a net.",
  },

  {
    kind: 'para',
    text: "The self-test is deliberately bigger than a usual seat's: ten drills across three levels, every one set on an engine-pinned witness. Work the L1 placements cold first, then the L2 chains that cross seats — POS to re-wiring — and finally the L3 freedoms, ending with a full tabulation run. If a drill sends you scrolling back, the ladder panel names the rung to re-climb; if none does, Unit 3 is yours and chapter 4 is open.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'On the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$, the essentiality census — pairs per minterm — reads:',
        options: [
          'every count is 1, so all six pairs are essential',
          'm0 and m7 have count 1; the rest have count 2',
          'every count is 3, so no pair is prime',
          'the counts alternate 1 and 2 around the map',
          'every count is 2 — no essential exists, and two 6-literal covers tie',
        ],
        answer: 4,
        explain: "The engine census is $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$ — every 1 sits in exactly two pairs, so no prime implicant owns a private minterm and none is essential; the two engine-verified minimum covers, $x'y' + yz' + xz$ and $x'z' + y'z + xy$, tie at six literals. The all-counts-1 option would make every pair essential — a different map's behaviour, not this one's. The m0-and-m7 option invents private owners where the census says 2. The all-counts-3 option confuses this map with $G = \\Sigma(1,3,4,5,7)$, where m5 alone sits in three pairs. The alternating option is fiction — the census is uniform.",
      },
      {
        q: 'The four corner cells of a four-variable map form one legal quad because —',
        options: [
          "both axes wrap, so the corners share $y = 0$ and $w = 0$ and read $y'w'$",
          'the corners are adjacent to the cells at the map\u2019s centre',
          'diagonal cells are always adjacent on a Gray-coded map',
          'the corners share $x = 0$ and $z = 0$',
          'any four 1s on the map may be grouped into one term',
        ],
        answer: 0,
        explain: "Rows and columns both wrap, so $\\{m_0, m_2, m_8, m_{10}\\}$ are mutual neighbours; inside that quad $x$ and $z$ each take both values while $y = 0$ and $w = 0$ hold throughout, so it reads $y'w'$ — engine-pinned on this unit's witnesses $F$ and $E$. The centre-cells option is geometry fiction: corners touch no centre cell. The diagonal option is the classic error — adjacency means differing in exactly one bit, which diagonal cells never do. The $x = 0$, $z = 0$ option fails because the four corners realize all four $xz$ combinations. The any-four-1s option forgets the $2^k$-rectangle law: only legal Gray-space rectangles group.",
      },
      {
        q: "Grouping the zeros of the POS witness $H$ gives $H' = x'y' + z'w$. One De Morgan crossing then yields —",
        options: [
          "$x'y' + z'w$ — the zero reading is already the answer",
          "$(x' + y')(z' + w)$",
          "$x'y'z'w$",
          "$(x + y)(z + w')$",
          "$(x + y')(z + w)$",
        ],
        answer: 3,
        explain: "Complementing the zero reading gives $H = (H')' = (x'y' + z'w)' = (x'y')'(z'w)' = (x + y)(z + w')$ — the complement of a sum is the product of the complements, and each product flips literal by literal — engine-verified against H's ones-list on all 16 rows at 4 literals. The first option forgets the complement entirely and returns $H'$, not $H$. The second pushes the bar in but never flips the literals. The third multiplies the groups together, which is neither De Morgan nor any law of this unit. The fifth flips the wrong variable in each factor — the complement of $x'y'$ is $(x + y)$, not $(x + y')$.",
      },
      {
        q: "The BCD greater-than-4 detector costs 9 literals as a pure SOP. Spending the six don't-cares brings the price to —",
        options: [
          '8 — one literal saved per forbidden cell',
          '5: $B_3 + B_2B_1 + B_2B_0$, priced 1 + 2 + 2',
          '6 — the six dc cells each save one literal',
          '3 — one per term',
          '9 — the dc cells cannot change the minimum',
        ],
        answer: 1,
        explain: "With the freedom spent, the engine-pinned answer is $B_3 + B_2B_1 + B_2B_0$ — five literals at 1 + 2 + 2, verified on all ten digits 0 through 9 — against the pure SOP $x'yw + x'yz + xy'z'$ at three terms of three literals, 9 in all. The 8 option counts cells instead of literals and misses the saving. The 6 option quotes the number of dc cells; the actual saving is 9 − 5 = 4. The 3 option counts terms, not literals. The 9 option denies the pinned four-literal discount that don't-cares exist to deliver.",
      },
      {
        q: "In the tabulation run on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$, spending d(11) as a 1 lets the quads $x'y'$ and $xy'$ merge into —",
        options: [
          "the quad $y'z$, covering $\\{2,3,10,11\\}$",
          "the octet $z'w'$, covering the $z = 0, w = 0$ cells",
          "the octet $y'$, covering $\\{0,1,2,3,8,9,10,11\\}$",
          "the octet $x'$, covering the $x = 0$ layer",
          "nothing — a don't-care never changes the prime implicants",
        ],
        answer: 2,
        explain: "The two quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$ — the engine's pinned combine, and the strongest row of the chart that follows. The $y'z$ option is a different pinned quad, built from $x'y'z + xy'z$, not the merger of the two named groups. The $z'w'$ option is not even an implicant here: it would need cell 12, which is a 0. The $x'$ option would need cells 5 and 7, both 0s on this function. The nothing option is backwards — d(11) exists precisely to complete $xy'$, which is why the cell is spent, never ignored.",
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Whole-Unit Self-Test',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Place $F = \\Sigma(0,2,4,6)$ on the three-variable map and read the simplest form. Name the law that legalizes your group.',
            solution: [
              'Take the Σ-list onto the Gray columns: the 1s land in the $yz = 00$ column ($m_0$, $m_4$) and the $yz = 10$ column ($m_2$, $m_6$) — the two end columns of the map.',
              'So, invoke the wraparound law: the end columns both carry $y = 0$ and are therefore adjacent, so the four 1s form ONE legal quad spanning both.',
              'Now, read the constants: $z = 0$ inside the whole group, while $x$ takes both values across the rows and $y$ takes both values across the end columns.',
              'Check the price: the quad keeps a single literal, where the same cells read as two separate column pairs would keep four — two pairs × two literals.',
              "Hence $F = z'$ — engine-verified on all 8 rows; the wraparound law turned two columns into one group.",
            ],
            answer: "$F = z'$ (the wraparound quad — one literal; two separate pairs would cost 4)",
          },
          {
            q: 'A three-variable map shows 1s exactly on the quad $\\{1,3,5,7\\}$ and the pair $\\{6,7\\}$. Write $F$ in simplest form and price it.',
            solution: [
              'Take the quad first: cells 1, 3, 5 and 7 all carry $z = 1$, with $x$ and $y$ each taking both values inside — the engine-pinned quad reading $z$.',
              'So, take the pair: $m_6$ and $m_7$ share $x = 1$ and $y = 1$, differing only in $z$ — the engine-pinned pair reading $xy$.',
              'Now, assemble: $F = z + xy$, and the two groups share $m_7$ — a legal overlap, since groups may intersect.',
              'Check the census from the pinned adjacency table: the neighbours of $m_6$ are $\\{2, 4, 7\\}$ and only $m_7$ is a 1, so the pair is forced; and the only quad through $m_1$ is $\\{1,3,5,7\\}$ itself.',
              'Hence $F = z + xy$ at $1 + 2 = 3$ literals — a pinned quad plus a pinned pair.',
            ],
            answer: '$F = z + xy$ — 3 literals (the quad $z$ plus the pair $xy$, sharing $m_7$)',
          },
          {
            q: "Expand $F = x'z + y'z$ to its Σ-list, place the 1s, and certify whether the given form is already minimal.",
            solution: [
              "Take each product to its minterms: $x'z$ fixes $x = 0$, $z = 1$ with $y$ free, so $x'z = \\Sigma(1,3)$; $y'z$ fixes $y = 0$, $z = 1$ with $x$ free, so $y'z = \\Sigma(1,5)$.",
              'So the union list is $F = \\Sigma(1,3,5)$ — 2.3\u2019s expansion law turned into a placement.',
              "Now, hunt pairs inside the 1s: $\{1,3\} = x'z$ and $\{1,5\} = y'z$; $m_3$ and $m_5$ have no other 1-neighbour, so no quad can form.",
              'Check the owner census: $m_3$ sits in exactly one pair and $m_5$ in exactly one — both pairs essential, with $m_1$ legally shared.',
              "Hence $F = x'z + y'z$ at 4 literals — the given expression was already minimal, and the census is the certificate.",
            ],
            answer: "$F = \\Sigma(1,3,5) = x'z + y'z$ — already minimal (both pairs essential), 4 literals",
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Read $E = \\Sigma(0,2,3,6,7,8,10,11,14,15)$ off the four-variable map: name the two groups, and prove that the corner quad is essential.',
            solution: [
              'Take the placement: the $z = 1$ columns fill as the octet $\\{2,3,6,7,10,11,14,15\\}$, engine-pinned to read $z$ in a single literal.',
              "So, the corners $\\{0,2,8,10\\}$ carry the remaining 1s at $m_0$ and $m_8$ — with $m_2$ and $m_{10}$ already covered, since overlap is legal — and form the wraparound quad $y'w'$.",
              "Now, the essentiality proof: $m_0$'s only pairs are $\\{0,2\\} = x'y'w'$ and $\\{0,8\\} = y'z'w'$, and both are subsumed by the corner quad — so the quad is $m_0$'s only prime implicant, and the same holds at $m_8$.",
              "Check the price of ignoring it: pairing m0–m2 and m8–m10 separately costs $x'y'w' + xy'w' = 6$ literals against the quad’s 2.",
              "Hence $E = z + y'w'$ — one octet plus one essential corner quad, engine-verified on all 16 rows.",
            ],
            answer: "$E = z + y'w'$ — the octet $z$ plus the essential corner quad $y'w'$",
          },
          {
            q: 'Take $H$ — ones at $\\Sigma(4,6,7,8,10,11,12,14,15)$ — from its zeros to a NOR-NOR net: group the zeros, cross to the POS, price both populations, and give the net census.',
            solution: [
              'Take the two populations: nine 1s against seven 0s — the zeros are sparser, so they take the grouping.',
              "So, group the zeros: the top row $xy = 00$ is the quad $\{0,1,2,3\} = x'y'$, and the column $zw = 01$ is the quad $\{1,5,9,13\} = z'w$ — sharing $m_1$ legally.",
              "Now, read the complement and cross one bar: $H' = x'y' + z'w$, so $H = (x'y' + z'w)' = (x + y)(z + w')$ — engine-verified on all 16 rows.",
              "Check the price both ways: the POS costs 2 × 2 = 4 literals, while the engine's minimum SOP of the ones is $yw' + yz + xw' + xz$ at 8 — the POS wins this function.",
              "So, re-wire the winner by the two-level law: OR-AND becomes NOR-NOR gate for gate — $\\mathrm{NOR}(x, y)$ and $\\mathrm{NOR}(z, w')$ into an output NOR, with one inverter manufacturing $w'$.",
              'Hence the census: three 2-input NORs plus one inverter — four gates of a single type, every bubble paired.',
            ],
            answer: "$H = (x + y)(z + w')$ — POS 4 literals against the SOP's 8, wired as 3 NOR2 + 1 inverter",
            figures: [
              {
                caption:
                  "H from zeros to NOR-NOR in one picture: the seven 0s shaded with both 0-quads outlined — the top row x'y' (solid) and the zw = 01 column z'w (dashed), sharing m1 — giving H' = x'y' + z'w and H = (x + y)(z + w') at 4 literals; on the right the OR-AND winner re-wired gate for gate into NOR(x, y) and NOR(z, w') feeding an output NOR, one inverter for w', census 3 two-input NORs + 1 inverter.",
                svg: dld3RZerosNorSvg(),
              },
            ],
          },
          {
            q: "Re-wire the cyclic cover $A = x'y' + yz' + xz$ as a NAND-NAND net, give the complete gate census, and name the law that certifies the conversion.",
            solution: [
              'Take cover A — one of the two engine-verified 6-literal minima of the cyclic flagship $\\Sigma(0,1,2,5,6,7)$.',
              'So, apply the two-level NAND law: complement the whole SOP once and push the bar inward — the OR of products becomes a NAND of NANDs, gate for gate.',
              "Now, build it: three two-input NANDs compute $(x'y')'$, $(yz')'$ and $(xz)'$, and one three-input NAND combines them: $\\big((x'y')' \\cdot (yz')' \\cdot (xz)'\\big)' = x'y' + yz' + xz$.",
              "Check the census: the complemented literals $x'$ and $z'$ cost two input inverters (tied-input NANDs), so the net is 2 NOT + 3 two-input NAND + 1 three-input NAND — engine-simulated equal to $F$ on all 8 rows.",
              "Hence six gates, one gate type, certified by De Morgan — $(ab)' = a' + b'$ on all four rows — with every bubble paired at every hop.",
            ],
            answer: 'census: 2 NOT + 3 two-input NAND + 1 three-input NAND — one gate type, certified by De Morgan',
          },
          {
            q: 'On the five-variable witness $K_2 = \\Sigma(0,3,4,7,8,12,16,20,24,28)$: which group merges across the two layers, which term keeps its layer literal, and why?',
            solution: [
              'Take the layer split: layer $A = 0$ carries ones at $\\{0,3,4,7,8,12\\}$ and layer $A = 1$ at $\\{16,20,24,28\\}$ — engine-pinned.',
              "So, hunt mirror images: the $z = 0$, $w = 0$ quad exists on both layers, so the two quads merge into the octet $z'w'$ and the layer variable $A$ drops out.",
              "Now, the lone-layer case: the pair $\\{3,7\\}$ lives only on layer $A = 0$; a cross-layer pair $\\{3,19\\}$ would drop $A$, but $m_{19}$ is a 0 — so the pair must carry $A'$.",
              "Check the result: $K_2 = z'w' + A'x'zw$, engine-verified on all 32 rows.",
              "Hence the layer law: same cell on both layers — merge and drop $A$; single layer only — keep the layer literal.",
            ],
            answer: "$K_2 = z'w' + A'x'zw$ — the $z'w'$ octet merges across layers; the pair $\\{3,7\\}$ keeps $A'$ because $m_{19}$ is a 0",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Design the BCD greater-than-4 detector twice — once ignoring the don't-cares, once spending them — and account for the cover's answers on the six forbidden cells.",
            solution: [
              "Take the specification: $F = 1$ for the digits 5–9 of a BCD digit $B_3B_2B_1B_0$; the six combinations 10–15 never occur, so they are don't-cares.",
              "So, first pass without the freedom: the pure SOP over the real 1s is $x'yw + x'yz + xy'z' = \\Sigma(5,6,7,8,9)$ — three terms of three literals, 9 in all, engine-pinned.",
              'Now, spend the freedom where groups grow: the $B_3$ octet sweeps the whole forbidden band, $B_2B_1$ leans on cells 14 and 15, $B_2B_0$ leans on 13 and 15 — and the cover collapses to $B_3 + B_2B_1 + B_2B_0$.',
              'Check the ledger: the chosen form answers 1 on all six forbidden rows — a free choice, since those inputs never arrive — and verifies on all ten real digits 0–9.',
              'Hence the price: 5 literals (1 + 2 + 2) against 9 — the freedom is worth exactly four literals on this function.',
            ],
            answer: "with dc: $B_3 + B_2B_1 + B_2B_0$ (5 literals); without: $x'yw + x'yz + xy'z'$ (9) — dc saves 4",
            figures: [
              {
                caption:
                  'The BCD greater-than-4 detector on the sixteen-cell map: digits 5–9 carry 1, digits 0–4 carry 0, and the six never-occur cells 10–15 carry X; the B3 octet (blue) sweeps the whole forbidden band, the B2B1 quad {6, 7, 14, 15} (violet) leans on dc 14 and 15, and the B2B0 quad {5, 7, 13, 15} (green, dashed) leans on dc 13 and 15 — B3 + B2B1 + B2B0 at 5 literals against the pure SOP\u2019s 9.',
                svg: dld3RBcdSvg(),
              },
            ],
          },
          {
            q: 'Run the tabulation method on the cyclic flagship $F = \\Sigma(0,1,2,5,6,7)$: give the 1-count groups, the prime implicants, and the chart verdict.',
            solution: [
              'Take stage I: sort by 1-count — zero ones: 000; one one: 001, 010; two ones: 101, 110; three ones: 111.',
              "So, combine across adjacent groups: every combine is a pair — $x'y'$ over $\\{0,1\\}$, $x'z'$ over $\\{0,2\\}$, $y'z$ over $\\{1,5\\}$, $yz'$ over $\\{2,6\\}$, $xz$ over $\\{5,7\\}$, $xy$ over $\\{6,7\\}$.",
              'Now, recurse: nothing combines at the second level, so all six pairs are prime implicants — the map\u2019s verdict, reproduced by bookkeeping.',
              'Check stage II: chart the six PIs against the six 1s — every column carries exactly two X\u2019s, the census $\\{0{:}2, 1{:}2, 2{:}2, 5{:}2, 6{:}2, 7{:}2\\}$, so no single-X column exists and no PI is essential.',
              "Hence the engine's two minimum covers — $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$, six literals either way: the cyclic chart, exactly the cyclic map.",
            ],
            answer: "six PIs, no essential (every column two X's); minimum covers $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ at 6 literals",
          },
          {
            q: 'Run the tabulation method on $F = \\Sigma(0,1,2,3,4,6,8,9,10,14) + d(11)$: find the prime implicants, read the essential columns, and state the forced cover.',
            solution: [
              "Take stage I with $d(11)$ spent as a 1: the 1-count groups combine into 17 first-level pairs, those into 8 second-level quads — and the quads $x'y' = \\{0,1,2,3\\}$ and $xy' = \\{8,9,10,11\\}$ differ only in $x$, so they merge into the octet $y' = \\{0,1,2,3,8,9,10,11\\}$.",
              "So, three terms survive uncombined: $x'w'$ over $\\{0,2,4,6\\}$, $zw'$ over $\\{2,6,10,14\\}$, and $y'$ — the three prime implicants, engine-pinned.",
              "Now, stage II: chart the rows against the ten real 1s with the dc column drawn apart, and hunt single-X columns — $m_1$, $m_3$, $m_8$ and $m_9$ are reached only by $y'$; $m_4$ only by $x'w'$; $m_{14}$ only by $zw'$.",
              'Check the cover: all three PIs are essential, and the essentials alone already cover every real 1 — nothing remains to choose.',
              "Hence the forced minimum cover $x'w' + zw' + y'$ at 5 literals, engine-verified on all 16 rows — one spent don't-care bought an octet and a unique answer.",
            ],
            answer: "PIs $x'w'$, $zw'$, $y'$ — all essential; forced cover $x'w' + zw' + y'$, 5 literals",
            figures: [
              {
                caption:
                  "The full Quine-McCluskey chart of Run 2: rows x'w', zw' and y' against the ten real 1-columns, with the six single-X columns (m1, m3, m4, m8, m9, m14) shaded — m4 is reached only by x'w', m14 only by zw', and m1, m3, m8, m9 only by y'; the dc column 11 stands apart (never an obligation), all three prime implicants are essential, and the forced cover x'w' + zw' + y' costs 5 literals.",
                svg: dld3RQmChartSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
