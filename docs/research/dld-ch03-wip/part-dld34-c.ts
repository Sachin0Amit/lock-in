import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Seat 3.4 — Don't-Cares and the Tabulation Method                   */
/* part c: QM Run 2 (Illustration 3); why tabulation scales; the      */
/* unit arc; the quiz; the exercises                                  */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* SVG builders — self-contained, house palette, no cross-file imports */
/* ------------------------------------------------------------------ */

/** Body figure 3: the Run 2 prime implicant chart — 3 PI rows × 10 */
/* obligation columns, essential columns shaded, the dc column set apart. */
export function dld34QmRun2ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', WAR = '#d97706', SUC = '#059669'

  const cols = [0, 1, 2, 3, 4, 6, 8, 9, 10, 14]
  const essential = new Set([1, 3, 4, 6, 7, 9]) // column indices with a single cross
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'w'", cov: 'covers 0, 2, 4, 6', marks: [0, 2, 4, 5] },
    { term: "zw'", cov: 'covers 2, 6, 10, 14', marks: [2, 5, 8, 9] },
    { term: "y'", cov: 'covers 0–3, 8–11', marks: [0, 1, 2, 3, 6, 7, 8] },
  ]
  const x0 = 150, y0 = 62, cw = 44, rh = 44

  let g = ''
  g += `<text x="345" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>Run 2 — the prime implicant chart</text>`
  g += `<text x="345" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>F = Σ(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11) — three PI rows, ten obligation columns</text>`

  for (let i = 0; i < cols.length; i++) {
    const cx = x0 + i * cw + cw / 2
    if (essential.has(i))
      g += `<rect x="${x0 + i * cw}" y="${y0}" width="${cw}" height="${3 * rh}" fill="${WAR}" fill-opacity="0.12"/>`
    g += `<text x="${cx}" y="56" font-size="12" font-weight="600" fill="${essential.has(i) ? WAR : MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  }
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + 19}" font-size="13.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + 35}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  // grid lines
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 3 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 10 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${10 * cw}" height="${3 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`

  // the dc column, set apart
  const dx = 614
  g += `<rect x="${dx}" y="${y0}" width="46" height="${3 * rh}" fill="${WAR}" fill-opacity="0.06" stroke="${WAR}" stroke-width="1.4" stroke-dasharray="5 3"/>`
  g += `<text x="${dx + 23}" y="56" font-size="12" font-weight="600" fill="${WAR}" text-anchor="middle" ${halo}>m11</text>`
  g += `<text x="${dx + 23}" y="${y0 + 2 * rh + rh / 2 + 5}" font-size="15" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 18}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>dc — no</text>`
  g += `<text x="${dx + 23}" y="${y0 + 3 * rh + 32}" font-size="10.5" fill="${WAR}" text-anchor="middle" ${halo}>obligation</text>`

  g += `<text x="345" y="240" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>shaded columns carry a single cross — each names an essential prime implicant</text>`
  g += `<text x="345" y="258" font-size="12" fill="${INK}" text-anchor="middle" ${halo}>m1, m3, m8, m9 → y' · m4 → x'w' · m14 → zw'</text>`
  g += `<text x="345" y="278" font-size="12.5" font-weight="600" fill="${SUC}" text-anchor="middle" ${halo}>all three rows essential → the cover is forced: F = x'w' + zw' + y' (5 literals)</text>`
  g += `<text x="345" y="296" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>the dashed dc column is set apart: stage I spent it as a 1, stage II owes it nothing</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 308" role="img" aria-label="The Run 2 prime implicant chart: rows x-prime-w-prime covering minterms 0, 2, 4 and 6; z-w-prime covering 2, 6, 10 and 14; y-prime covering 0, 1, 2, 3, 8, 9 and 10. Columns m1, m3, m4, m8, m9 and m14 are shaded and carry a single cross each, naming all three rows essential and forcing the cover x-prime-w-prime plus z-w-prime plus y-prime at five literals. A dashed column for the don't-care minterm 11 sits apart, crossed only by y-prime, with no obligation." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the cyclic chart of Run 1 — six PI rows × six minterm */
/** columns, two crosses per column, the two tied covers listed below. */
export function dld34Run1ChartSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed'

  const cols = [0, 1, 2, 5, 6, 7]
  const rows: { term: string; cov: string; marks: number[] }[] = [
    { term: "x'y'", cov: '0, 1', marks: [0, 1] },
    { term: "x'z'", cov: '0, 2', marks: [0, 2] },
    { term: "y'z", cov: '1, 5', marks: [1, 3] },
    { term: "yz'", cov: '2, 6', marks: [2, 4] },
    { term: 'xz', cov: '5, 7', marks: [3, 5] },
    { term: 'xy', cov: '6, 7', marks: [4, 5] },
  ]
  const x0 = 150, y0 = 62, cw = 48, rh = 36

  let g = ''
  g += `<text x="280" y="22" font-size="14" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The cyclic chart — F = Σ(0, 1, 2, 5, 6, 7)</text>`
  g += `<text x="280" y="40" font-size="12" fill="${MUT}" text-anchor="middle" ${halo}>six prime implicants against six minterms — two crosses in every column</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="56" font-size="12" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>m${cols[i]}</text>`
  for (let r = 0; r < rows.length; r++) {
    const y = y0 + r * rh
    g += `<text x="142" y="${y + rh / 2 + 2}" font-size="12.5" font-weight="700" fill="${INK}" text-anchor="end" ${halo}>${rows[r].term}</text>`
    g += `<text x="142" y="${y + rh / 2 + 15}" font-size="10" fill="${MUT}" text-anchor="end" ${halo}>covers ${rows[r].cov}</text>`
    for (const m of rows[r].marks)
      g += `<text x="${x0 + m * cw + cw / 2}" y="${y + rh / 2 + 5}" font-size="14" font-weight="700" fill="${INK}" text-anchor="middle" ${halo}>X</text>`
  }
  for (let i = 0; i <= cols.length; i++)
    g += `<line x1="${x0 + i * cw}" y1="${y0}" x2="${x0 + i * cw}" y2="${y0 + 6 * rh}" stroke="${MUT}" stroke-width="1"/>`
  for (let r = 0; r <= rows.length; r++)
    g += `<line x1="${x0}" y1="${y0 + r * rh}" x2="${x0 + 6 * cw}" y2="${y0 + r * rh}" stroke="${MUT}" stroke-width="1"/>`
  g += `<rect x="${x0}" y="${y0}" width="${6 * cw}" height="${6 * rh}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  g += `<text x="142" y="${y0 + 6 * rh + 18}" font-size="10.5" fill="${MUT}" text-anchor="end" ${halo}>crosses per column:</text>`
  for (let i = 0; i < cols.length; i++)
    g += `<text x="${x0 + i * cw + cw / 2}" y="${y0 + 6 * rh + 18}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>2</text>`
  g += `<text x="280" y="${y0 + 6 * rh + 44}" font-size="12.5" fill="${INK}" text-anchor="middle" ${halo}>no single-cross column → no essential prime implicant — the chart is cyclic</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 56}" width="10" height="10" rx="2" fill="${ACC}" fill-opacity="0.18" stroke="${ACC}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 65}" font-size="12" fill="${INK}" ${halo}>cover A: x'y' + yz' + xz — 6 literals, engine-verified</text>`
  g += `<rect x="42" y="${y0 + 6 * rh + 74}" width="10" height="10" rx="2" fill="${AC2}" fill-opacity="0.18" stroke="${AC2}" stroke-width="1.4"/>`
  g += `<text x="58" y="${y0 + 6 * rh + 83}" font-size="12" fill="${INK}" ${halo}>cover B: x'z' + y'z + xy — 6 literals, engine-verified</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 372" role="img" aria-label="The cyclic prime implicant chart for F equals Sigma of 0, 1, 2, 5, 6, 7: six rows x-prime-y-prime, x-prime-z-prime, y-prime-z, y-z-prime, x-z and x-y against columns m0 through m7 of the ones list; every column carries exactly two crosses, shown by a count of 2 under each column, so no row is essential; two tied covers of three terms each close the chart at six literals." font-family="${F}">
${g}
</svg>`
}

/** Solution figure: the don't-care map walk for the BCD flagship — the */
/** 1s and Xs placed, the octet and two quads outlined, the ledger at right. */
export function dld34DcWalkSvg(): string {
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const INK = '#1e293b', MUT = '#64748b', ACC = '#2563eb', AC2 = '#7c3aed', SUC = '#059669', WAR = '#d97706'

  const rowsG = ['00', '01', '11', '10']
  const colsG = ['00', '01', '11', '10']
  const cw = 40, ch = 32, gx = 48, gy = 54
  const midOf = (r: number, c: number) => parseInt(rowsG[r] + colsG[c], 2)
  const valOf = (m: number) => (m >= 5 && m <= 9 ? '1' : m >= 10 ? 'X' : '0')

  let g = ''
  g += `<text x="250" y="20" font-size="13.5" font-weight="600" fill="${INK}" text-anchor="middle" ${halo}>The don't-care walk — F = Σ(5, 6, 7, 8, 9) + d(10, …, 15)</text>`
  g += `<text x="250" y="36" font-size="11.5" fill="${MUT}" text-anchor="middle" ${halo}>place the 1s and Xs, then grow every pair to the biggest group the Xs permit</text>`
  for (let c = 0; c < 4; c++)
    g += `<text x="${gx + c * cw + cw / 2}" y="${gy - 6}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="middle" ${halo}>${colsG[c]}</text>`
  g += `<text x="${gx + 4 * cw + 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" ${halo}>B1B0</text>`
  for (let r = 0; r < 4; r++)
    g += `<text x="${gx - 8}" y="${gy + r * ch + ch / 2 + 4}" font-size="11.5" font-weight="600" fill="${MUT}" text-anchor="end" ${halo}>${rowsG[r]}</text>`
  g += `<text x="${gx - 8}" y="${gy - 6}" font-size="11.5" fill="${MUT}" text-anchor="end" ${halo}>B3B2</text>`
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const m = midOf(r, c)
      const x = gx + c * cw, y = gy + r * ch
      const v = valOf(m)
      g += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${MUT}" stroke-width="1"/>`
      g += `<text x="${x + 4}" y="${y + 12}" font-size="10" fill="${MUT}">${m}</text>`
      const vf = v === '1' ? INK : v === 'X' ? WAR : MUT
      g += `<text x="${x + cw / 2}" y="${y + 26}" font-size="13.5" font-weight="${v === '0' ? '400' : '700'}" fill="${vf}" text-anchor="middle" ${halo}>${v}</text>`
    }
  g += `<rect x="${gx}" y="${gy}" width="${4 * cw}" height="${4 * ch}" fill="none" stroke="${INK}" stroke-width="1.5"/>`
  // octet B3: rows '11' and '10' (the two bottom rows), all four columns
  g += `<rect x="${gx - 3}" y="${gy + 2 * ch - 3}" width="${4 * cw + 6}" height="${2 * ch + 6}" rx="7" fill="none" stroke="${ACC}" stroke-width="2"/>`
  // quad B2B1: rows '01','11', cols '11','10'
  g += `<rect x="${gx + 2 * cw + 6}" y="${gy + ch + 6}" width="${2 * cw - 12}" height="${2 * ch - 12}" rx="6" fill="none" stroke="${AC2}" stroke-width="2"/>`
  // quad B2B0: rows '01','11', cols '01','11'
  g += `<rect x="${gx + cw + 11}" y="${gy + ch + 11}" width="${2 * cw - 22}" height="${2 * ch - 22}" rx="6" fill="none" stroke="${SUC}" stroke-width="2"/>`

  // ledger rail
  const rx = 226
  g += `<text x="${rx}" y="74" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>the purchases</text>`
  const entry = (y: number, color: string, l1: string, l2: string) => {
    let s = `<rect x="${rx}" y="${y - 9}" width="10" height="10" rx="2" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="1.4"/>`
    s += `<text x="${rx + 16}" y="${y}" font-size="11.5" fill="${INK}" ${halo}>${l1}</text>`
    s += `<text x="${rx + 16}" y="${y + 15}" font-size="10.5" fill="${MUT}" ${halo}>${l2}</text>`
    return s
  }
  g += entry(98, ACC, 'pair {8, 9} + all six Xs → octet B3', '1 literal — the pair xy' + "'" + 'z' + "'" + ' was 3')
  g += entry(134, AC2, 'pair {5, 7} + d13, d15 → quad B2B0', "2 literals — the pair x'yw was 3")
  g += entry(170, SUC, 'pair {6, 7} + d14, d15 → quad B2B1', "2 literals — the pair x'yz was 3")
  g += `<text x="${rx}" y="208" font-size="12.5" font-weight="600" fill="${INK}" ${halo}>cover: B3 + B2B1 + B2B0 = 5 literals</text>`
  g += `<text x="${rx}" y="228" font-size="11.5" font-weight="600" fill="${WAR}" ${halo}>all six Xs spent as 1s — none refused</text>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 252" role="img" aria-label="The don't-care walk for the BCD threshold detector: a four-variable map with 1s at minterms 5 through 9, X at 10 through 15 and 0s at 0 through 4; the octet B3 outlines the two bottom rows and sweeps all six X cells; the quads B2B1 and B2B0 double the pairs 6-7 and 5-7; the ledger lists the three purchases, the 5-literal cover and the census that every X is spent as 1." font-family="${F}">
${g}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 3.4 — part c: Run 2 with a don't-care inside the algorithm; */
/* why tabulation scales; the unit arc; quiz; exercises               */
/* ------------------------------------------------------------------ */

export const blocks34c: Block[] = [
  { kind: 'heading', text: "Run 2: A Don't-Care Inside the Algorithm" },

  {
    kind: 'para',
    text: "Run 1 was pure obligation — no X cells, the chart doing the map's honest work on an honest function. Run 2 adds one don't-care and scales to four variables, and it is built so that the single X cell decides the answer: $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ on the inputs $x\\,y\\,z\\,w$. Ten specified 1s, one freedom, and — as the walk will show — an octet that exists only because that freedom is spent. Every table below is the engine's output, transcribed in the engine's own order; nothing is rearranged, nothing pruned.",
  },

  {
    kind: 'para',
    text: "Stage I opens by listing the ten 1-minterms and the don't-care together — eleven words — sorted into 1-count groups. The groups run from zero ones up to three; no word with four 1s appears, because 1111 is neither a 1 nor a don't-care here. Notice which group swallows the dc: 1011 carries three 1s, so $m_{11}$ rides in the 3-ones group alongside $m_{14} = 1110$, indistinguishable from any obligation. That anonymity is the whole trick: to stage I, material is material.",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I: eleven words — ten obligations and one don't-care — grouped by 1-count",
    head: ['Group (1-count)', 'Words', 'Minterms'],
    rows: [
      ['0 ones', '0000', '$m_0$'],
      ['1 one', '0001, 0010, 0100, 1000', '$m_1, m_2, m_4, m_8$'],
      ['2 ones', '0011, 0110, 1001, 1010', '$m_3, m_6, m_9, m_{10}$'],
      ['3 ones', '1011, 1110', "$m_{11}$ (dc), $m_{14}$"],
    ],
  },

  {
    kind: 'para',
    text: "The first round of comparisons produces seventeen merges. The pattern is worth reading before the list: the all-zero word 0000 pairs with all four one-bit words — 0001, 0010, 0100, 1000 — each one-bit word then pairs upward with its own one-flip neighbours among the two-bit words, and the ladder climbs on. Every merged term ticks both its parents, and the dc word 1011 participates three times — with 0011, with 1001 and with 1010 — exactly as an obligation would. The engine's seventeen combines, in the engine's order:",
  },

  {
    kind: 'table',
    caption: "Run 2, stage I, round one: the engine's seventeen first-level combines",
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z'w' + x'y'z'w$", "$x'y'z'$", '{0, 1}'],
      ["$x'y'z'w' + x'y'zw'$", "$x'y'w'$", '{0, 2}'],
      ["$x'y'z'w' + x'yz'w'$", "$x'z'w'$", '{0, 4}'],
      ["$x'y'z'w' + xy'z'w'$", "$y'z'w'$", '{0, 8}'],
      ["$x'y'z'w + x'y'zw$", "$x'y'w$", '{1, 3}'],
      ["$x'y'z'w + xy'z'w$", "$y'z'w$", '{1, 9}'],
      ["$x'y'zw' + x'y'zw$", "$x'y'z$", '{2, 3}'],
      ["$x'y'zw' + x'yzw'$", "$x'zw'$", '{2, 6}'],
      ["$x'y'zw' + xy'zw'$", "$y'zw'$", '{2, 10}'],
      ["$x'y'zw + xy'zw$", "$y'zw$", '{3, 11}'],
      ["$x'yz'w' + x'yzw'$", "$x'yw'$", '{4, 6}'],
      ["$x'yzw' + xyzw'$", "$yzw'$", '{6, 14}'],
      ["$xy'z'w' + xy'z'w$", "$xy'z'$", '{8, 9}'],
      ["$xy'z'w' + xy'zw'$", "$xy'w'$", '{8, 10}'],
      ["$xy'z'w + xy'zw$", "$xy'w$", '{9, 11}'],
      ["$xy'zw' + xy'zw$", "$xy'z$", '{10, 11}'],
      ["$xy'zw' + xyzw'$", "$xzw'$", '{10, 14}'],
    ],
  },

  {
    kind: 'para',
    text: "Round two merges the pairs into quads, and the dash rule now does real work: only terms dashing the same variable can merge, and the engine finds eight quads. The pairs $x'y'z'$ and $x'y'z$ — both dashing $w$ — fuse into $x'y'$ over $\\{0, 1, 2, 3\\}$; $x'y'w'$ and $x'yw'$ fuse into $x'w'$ over $\\{0, 2, 4, 6\\}$; and so on through the engine's list of eight. Round three then delivers the climax: the quads $x'y'$ and $xy'$ differ in exactly one literal, the $x$, so they fuse into the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$ — a one-literal term, the biggest prize the method can hand out. Pause on what that octet contains: the eight cells with $y = 0$, and among them cell 11 — the don't-care.",
  },

  {
    kind: 'table',
    caption: 'Run 2, stage I, rounds two and three: eight quads, then one octet',
    head: ['Combine', 'Merged term', 'Covers'],
    rows: [
      ["$x'y'z' + x'y'z$", "$x'y'$", '{0, 1, 2, 3}'],
      ["$x'y'z' + xy'z'$", "$y'z'$", '{0, 1, 8, 9}'],
      ["$x'y'w' + x'yw'$", "$x'w'$", '{0, 2, 4, 6}'],
      ["$x'y'w' + xy'w'$", "$y'w'$", '{0, 2, 8, 10}'],
      ["$x'y'w + xy'w$", "$y'w$", '{1, 3, 9, 11}'],
      ["$x'y'z + xy'z$", "$y'z$", '{2, 3, 10, 11}'],
      ["$x'zw' + xzw'$", "$zw'$", '{2, 6, 10, 14}'],
      ["$xy'z' + xy'z$", "$xy'$", '{8, 9, 10, 11}'],
      ["$x'y' + xy'$ (the octet)", "$y'$", '{0, 1, 2, 3, 8, 9, 10, 11}'],
    ],
  },

  {
    kind: 'para',
    text: "Now tick everything that merged and read off the survivors. Of the twenty-six combined terms — seventeen pairs, eight quads, one octet — twenty-three were absorbed by something bigger, and the engine's prime implicant list holds exactly three names. $x'w'$ covers $\\{0, 2, 4, 6\\}$ and was never contained in a larger legal term; $zw'$ covers $\\{2, 6, 10, 14\\}$; and $y'$ — the dc-extended octet — covers $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$. Every other term in the two tables above folds into one of these three: $x'z'w'$ and $x'yw'$ fold into $x'w'$; $yzw'$ and $xzw'$ fold into $zw'$; and the entire $y$-family — $y'z'$, $y'w'$, $y'w$, $y'z$, $xy'$ and the rest — folds into $y'$.",
  },

  {
    kind: 'para',
    text: "The three survivors deserve one more look, because two of them are ordinary and one is a purchase. $x'w'$ and $zw'$ cover nothing but specified 1s — they would stand prime even if the d-list were empty. $y'$ is different: its eight cells include the don't-care $m_{11}$, and the term is legal only because stage I spent that cell as a 1. Take the spending away — demand a 0 at 11, or simply refuse to let groups touch it — and the octet collapses: the pairs $\\{3, 11\\}$, $\\{9, 11\\}$ and $\\{10, 11\\}$ vanish from round one, the quads $y'w$, $y'z$ and $xy'$ vanish from round two, and the one-literal term is gone. One X cell bought an entire octet; that is the purchasing power of a don't-care inside an algorithm.",
  },

  {
    kind: 'para',
    text: "Stage II now separates the material from the obligation, and this is where the don't-care exits the story. The chart's rows are the three prime implicants; its columns are the ten specified 1s, $m_0$ through $m_{14}$ in the engine's order — the dc minterm gets no column, because no obligation attaches to it. Crossing covers gives each row its pattern: $x'w'$ crosses $m_0, m_2, m_4, m_6$; $zw'$ crosses $m_2, m_6, m_{10}, m_{14}$; $y'$ crosses $m_0, m_1, m_2, m_3, m_8, m_9, m_{10}$. Printed as strings, the engine's chart rows read “X.X.XX....”, “..X..X..XX” and “XXXX..XXX.” — ten columns each, dc excluded.",
  },

  {
    kind: 'figure',
    caption:
      "The Run 2 prime implicant chart: three PI rows against the ten specified 1s, with the don't-care column set apart at the right (dashed, crossed only by y', owed nothing). Six shaded columns carry a single cross — m1, m3, m8, m9 belong to y' alone, m4 to x'w' alone, m14 to zw' alone — so all three rows are essential and the minimum cover is forced: x'w' + zw' + y', five literals.",
    svg: dld34QmRun2ChartSvg(),
  },

  {
    kind: 'table',
    caption: "Run 2, stage II: the chart — six single-cross columns make all three prime implicants essential",
    head: ['PI', '$m_0$', '$m_1$', '$m_2$', '$m_3$', '$m_4$', '$m_6$', '$m_8$', '$m_9$', '$m_{10}$', '$m_{14}$'],
    rows: [
      ["$x'w'$ (0, 2, 4, 6)", 'X', '.', 'X', '.', 'X', 'X', '.', '.', '.', '.'],
      ["$zw'$ (2, 6, 10, 14)", '.', '.', 'X', '.', '.', 'X', '.', '.', 'X', 'X'],
      ["$y'$ (0–3, 8–11)", 'X', 'X', 'X', 'X', '.', '.', 'X', 'X', 'X', '.'],
    ],
  },

  {
    kind: 'para',
    text: "Now count the crosses column by column, the way the engine does. $m_1$, $m_3$, $m_8$ and $m_9$ each carry exactly one cross, and every one of them belongs to $y'$; $m_4$'s single cross belongs to $x'w'$; $m_{14}$'s single cross belongs to $zw'$. Six single-cross columns, and together they name all three prime implicants — every one of them essential. There is nothing left to choose: the essentials already cross the doubly-covered columns $m_0, m_2, m_6$ and $m_{10}$ as well, so the minimum cover is $x'w' + zw' + y'$, unique and forced, at $2 + 2 + 1 = 5$ literals. The engine verified the shipped answer on all sixteen rows: it equals $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the ten obligations plus the spent dc, exactly as the census predicted.",
  },

  {
    kind: 'example',
    title: "Illustration 3. Close Run 2's chart: essentials first, then the forced cover",
    steps: [
      "Take the three-row chart of $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$ and count crosses column by column, ignoring the dc — it has no column.",
      "So, read off the single-cross columns: $m_1, m_3, m_8, m_9$ name $y'$; $m_4$ names $x'w'$; $m_{14}$ names $zw'$ — all three prime implicants are essential, and all three enter the answer.",
      "Check completeness: the essentials also cover $m_0, m_2, m_6$ and $m_{10}$ (each doubly crossed), so every column is crossed and no choice remains.",
      "Hence the minimum is forced: $F = x'w' + zw' + y'$ at $2 + 2 + 1 = 5$ literals, unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$ — the spent dc included among the covered cells.",
    ],
    answer:
      "All three PIs are essential; the unique minimum cover is $x'w' + zw' + y'$ — 5 literals, forced by the chart.",
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'One X cell, one octet',
    text: "Set the two purchases side by side. The BCD flagship spent six X cells and bought four literals, 9 down to 5; Run 2 spent a single X cell and bought the octet $y'$ — refuse $d(11)$ and the one-literal term is gone, the pairs and quads that fed it illegal. In both cases the spending happens invisibly, inside stage I, where dc words sit shoulder to shoulder with obligations; the chart never mentions them again. That division of labour is the algorithm's answer to the map's X discipline: material in, obligation out.",
  },

  { kind: 'heading', text: 'Why Tabulation Scales — and the Unit Arc' },

  {
    kind: 'para',
    text: "Compare the two instruments on the axis that matters: size. The map's power is perception, and perception saturates — comfortable at four variables, strained at five, where lesson 3.2 needed two layered maps and a rule for merging across them, and gone at six, where the groups live four layers deep and nobody honestly sees rectangles any more. The tabulation method's power is bookkeeping: sort words into groups, compare neighbours, tick the absorbed — and bookkeeping does not saturate, which is why computers run the combine loop at ten variables and beyond, where a Karnaugh map would be an unreadable wall of $2^{10} = 1{,}024$ cells. Nothing in stage I requires judgment: two words either differ in one bit or they do not. Stage II reduces what remains to a plain set-cover problem — cross columns, find the single-cross essentials, close the rest as cheaply as possible — and set-cover is exactly the kind of work machines are good at.",
  },

  {
    kind: 'para',
    text: "The honest costs, though, are real, and the method's own history acknowledges them. Stage I can explode: the number of prime implicants can grow exponentially with the variable count — the classic worst case — so enumerating all of them, which is precisely the method's guarantee of completeness, is sometimes the most expensive thing a minimizer can do. Industrial logic synthesis therefore runs the method's descendants rather than the plain algorithm: ESPRESSO-style tools generate and prune implicant covers heuristically, trading the guarantee of a true minimum for speed at hundreds of inputs. For the scales that examinations ask about — three and four variables, with at most a handful of don't-cares — the full method runs comfortably by hand, which is why GATE's Digital Logic papers keep returning to minimization with and without d-lists. The map and the table are not rivals; they are the same mathematics at two scales, and knowing when to switch instruments is itself part of the skill.",
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'What GATE asks of this lesson',
    text: "Three question shapes recur. Spending: given $F = \\Sigma(\\dots) + d(\\dots)$ on a four-variable map, find the minimum SOP — the d-list is there to be spent, and the answer usually contains a group that exists only because of an X, with the BCD flagship as the template. Charts: given a small prime implicant chart, identify the essentials by their single-cross columns and close the cover, exactly as Run 2 forced its answer. Census: which X cells did the chosen cover spend as 1s — answered by evaluating the shipped form at the dc rows, the same audit the engine ran on the BCD detector. What is never asked is anything that requires inventing a number: every answer is pinned by the specification.",
  },

  {
    kind: 'para',
    text: "Step back and the unit reads as one arc. Chapter 2 built the algebra — the identities, De Morgan's theorems, the minterm bookkeeping behind every Σ-list — and lessons 3.1 and 3.2 turned that algebra into seeing: Gray-coded maps on which the biggest legal group is simply the biggest visible rectangle. Lesson 3.3 wired the minimal forms into two-level NAND and NOR networks, and this lesson added the two freedoms real design lives with: the don't-cares that specifications leave behind, and the algorithms that outlast the human eye. Simplification is now a solved problem at every scale this book will ask of you — by eye where the eye suffices, by table where it does not. Chapter 4 picks these minimal forms up and builds real circuits from them — adders, multiplexers, decoders and the combinational blocks of every processor, each leaning on the literal counts this unit fought to reduce.",
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'In the specification $F = \\Sigma(5, 6, 7, 8, 9) + d(10, 11, 12, 13, 14, 15)$, what does the d-list require of the circuit?',
        options: [
          'The output must be 1 at the minterms 10 through 15.',
          'The output must be 0 at the minterms 10 through 15.',
          'The output must hold its previous value at the minterms 10 through 15 — those rows are frozen.',
          'Nothing — the output may be 0 or 1 at each of those minterms, whichever the minimization finds cheaper.',
          'The d-minterms are removed from the input space, so the circuit needs fewer input pins.',
        ],
        answer: 3,
        explain:
          "A d-list names minterms at which no output value is demanded: the circuit may answer 0 or 1, and a good minimization spends each X where it buys a literal — the BCD flagship's octet spends all six as 1s. Option 0 confuses the d-list with the Σ-list, which alone carries the obligation to answer 1. Option 1 describes the refuse-everything choice — legal, but it is a choice, not a requirement, and it cost the flagship four literals. Option 2 invents a memory the circuit does not have: a gate outputs a definite voltage at every row, frozen or not. Option 4 confuses the specification with the packaging — the four input pins exist regardless, and the wasted words are simply the six d-cells.",
      },
      {
        q: 'A decimal digit arrives in the 2421 code of lesson 1.6. Which input combinations are don\'t-cares for a circuit that reads it?',
        options: [
          '$\\{10, 11, 12, 13, 14, 15\\}$ — the same six as BCD, since both encode decimal digits.',
          '$\\{5, 6, 7, 8, 9, 10\\}$ — the middle band; the valid 2421 words are $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$.',
          '$\\{0, 1, 2, 13, 14, 15\\}$ — the two extreme triplets, as in excess-3.',
          '$\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$ — exactly the valid words of the code.',
          'None — the 2421 code uses all sixteen words.',
        ],
        answer: 1,
        explain:
          'The engine census pins the 2421 valid set at $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$, so its never-occur set — the d-list — is the complement, the middle band $\\{5, 6, 7, 8, 9, 10\\}$ (option 1). Option 0 imports BCD\'s d-list: every four-bit decimal code wastes six words, but which six is a fingerprint of the code. Option 2 is excess-3\'s list — digits 3 through 12 occupy the middle, leaving the extremes free. Option 3 lists the VALID words, answering the opposite question. Option 4 is impossible: ten digits cannot fill sixteen words.',
      },
      {
        q: 'In stage I of the tabulation method, two terms from the combined list may be merged when —',
        options: [
          'their binary words differ in exactly one bit position, with all dashes aligned.',
          'their minterm numbers differ by exactly 1.',
          'they sit in the same 1-count group.',
          'they share at least one literal.',
          'both have already been ticked in a previous round.',
        ],
        answer: 0,
        explain:
          "The merge is the theorem $ab + ab' = a$: two words differing in exactly one position, dashes matching, drop that variable and gain a dash — 000 with 001 gives 00–, which is $m_0 + m_1 \\to x'y'$. Option 1 is the classic trap: minterm numbers differing by 1 can differ in several bits, and $m_1 = 001$ versus $m_2 = 010$ differs in two positions, so the two never merge. Option 2 is impossible — a one-bit flip always changes the 1-count by exactly one, so partners sit in adjacent groups, never the same one. Option 3 is far too weak: $x'y'z'$ and $x'yz$ share the literal $x'$ yet differ in two bits and never merge. Option 4 inverts the meaning of the tick — ticked terms have already been absorbed and are finished.",
      },
      {
        q: "Run 2's chart has three rows — $x'w'$, $zw'$, $y'$ — and ten columns. A prime implicant is called essential when —",
        options: [
          'it covers the largest number of columns in the chart.',
          'it has the fewest literals among the prime implicants.',
          'some column carries its cross and no other — a specified 1 that no other prime implicant covers.',
          'it survived every round of stage I combining unticked.',
          'it covers at least one don\'t-care cell.',
        ],
        answer: 2,
        explain:
          "Essentiality is private ownership: a column whose single cross belongs to row $r$ forces $r$ into every cover, because no other term reaches that 1 — in Run 2, $m_4$'s lone cross forces $x'w'$, $m_{14}$'s forces $zw'$, and four lone crosses force $y'$. Option 0 confuses essential with big: $y'$ does cover the most columns here, but a large term whose columns are all doubly covered is never essential, while a small term with one private column always is. Option 1 confuses essential with cheap — $y'$ happens to be both, but literal count has nothing to do with compulsion. Option 3 defines prime, not essential: surviving stage I makes a term a candidate, and a private column makes it compulsory. Option 4 inverts the dc rule — don't-cares carry no obligation, so covering one proves nothing.",
      },
      {
        q: 'Where do the don\'t-care minterms enter the tabulation method?',
        options: [
          'Nowhere — they are discarded before stage I begins.',
          'Into stage I as building material, and into the chart as columns that must be crossed.',
          'Into stage I only, and the final answer must cover every one of them.',
          'Into the chart only, as columns the cover is free to ignore.',
          'Into stage I as building material — they merge like 1s — but never into the chart: no column, no obligation.',
        ],
        answer: 4,
        explain:
          "Stage I treats dc words exactly like 1s — Run 2's $m_{11}$ rode in the 3-ones group and merged three times, completing the octet $y'$ — while stage II's chart carries columns only for the specified 1s, because the cover is graded on obligations alone. Option 0 wastes the d-list entirely and would have forfeited $y'$. Option 1 gets stage I right but fabricates obligations: a dc column would falsely make covering 11 compulsory. Option 2 adds a different false obligation — the cover may cover a dc, as $y'$ covers 11, but is never required to. Option 3 keeps the useless half and discards the useful one: without dc material in stage I, the octet never forms.",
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
            q: 'Write the d-list that a decimal-digit circuit enjoys under each of the three four-bit codes of lesson 1.6 — BCD, excess-3 and 2421 — and state how many free cells each provides.',
            solution: [
              "Take the engine's code census: BCD's valid words are $m_0$ through $m_9$, so its never-occur set is $\\{10, 11, 12, 13, 14, 15\\}$.",
              'So, excess-3 shifts every digit up by three: its valid words run $m_3$ through $m_{12}$, leaving the two extreme triplets $\\{0, 1, 2\\}$ and $\\{13, 14, 15\\}$ never-occurring.',
              'Now, 2421 validates $\\{0, 1, 2, 3, 4, 11, 12, 13, 14, 15\\}$, so its never-occur set is the middle band $\\{5, 6, 7, 8, 9, 10\\}$.',
              'Check the count: each code uses ten of the sixteen words, so each d-list holds $16 - 10 = 6$ cells — the same budget, three different maps.',
              'Hence the d-lists: BCD $d(10, \\dots, 15)$; excess-3 $d(0, 1, 2, 13, 14, 15)$; 2421 $d(5, \\dots, 10)$.',
            ],
            answer: 'BCD d(10–15); excess-3 d(0, 1, 2, 13, 14, 15); 2421 d(5–10) — six free cells each',
          },
          {
            q: 'Place $F = \\Sigma(5, 6, 7, 8, 9) + d(10, \\dots, 15)$ on the four-variable map, grow the cheapest groups, and audit which X cells your cover spends.',
            solution: [
              'Take the four-variable map with rows $B_3B_2$ and columns $B_1B_0$ in Gray order: place 1s at $m_5, m_6, m_7, m_8, m_9$, 0s at $m_0$ through $m_4$, and X at $m_{10}$ through $m_{15}$.',
              'So, grow from the pairs: $\\{5, 7\\}$ doubles into the quad $B_2B_0 = \\{5, 7, 13, 15\\}$; $\\{6, 7\\}$ doubles into $B_2B_1 = \\{6, 7, 14, 15\\}$; and $\\{8, 9\\}$ joins all six X cells in the octet $B_3 = \\{8, \\dots, 15\\}$.',
              'Now, read the cover: $F = B_3 + B_2B_1 + B_2B_0$, three terms costing $1 + 2 + 2 = 5$ literals, engine-verified on all ten digits 0 through 9.',
              'Check the spending: the row-by-row evaluation reads {10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1} — the octet spends all six X cells as 1s, the quads lean on 13, 14 and 15, and cells 10, 11 and 12 ride with the octet alone.',
              "Hence the audit: no X is spent as 0 in the cheapest cover; refusing all six returns the 9-literal pure form $x'yw + x'yz + xy'z'$.",
            ],
            answer:
              'F = B3 + B2B1 + B2B0 at 5 literals; all six Xs spent as 1s (the octet alone reaches 10, 11, 12); refusing them costs 9 literals',
            figures: [
              {
                caption:
                  "The don't-care walk: 1s at 5–9, X at 10–15; the octet B3 (blue) sweeps the two B3 = 1 rows and all six X cells, the quads B2B1 and B2B0 (violet, green) double the pairs {6,7} and {5,7}; the ledger prices each purchase and the census — every X spent as 1.",
                svg: dld34DcWalkSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: "Build the stage-II chart for the cyclic flagship $F = \\Sigma(0, 1, 2, 5, 6, 7)$ from its six pinned prime implicants, prove that no essential exists, and exhibit both minimum covers.",
            solution: [
              "Take the six prime implicants with their engine covers: $x'y'$ over $\\{0, 1\\}$, $x'z'$ over $\\{0, 2\\}$, $y'z$ over $\\{1, 5\\}$, $yz'$ over $\\{2, 6\\}$, $xz$ over $\\{5, 7\\}$, $xy$ over $\\{6, 7\\}$.",
              'So, lay six columns — $m_0, m_1, m_2, m_5, m_6, m_7$ — and cross each row where it covers: the row patterns are “XX....”, “X.X...”, “.X.X..”, “..X.X.”, “...X.X” and “....XX”.',
              'Now, count the columns: every one carries exactly two crosses — the census $\\{0{:}\\,2, 1{:}\\,2, 2{:}\\,2, 5{:}\\,2, 6{:}\\,2, 7{:}\\,2\\}$ — so no single-cross column exists and no prime implicant is essential: the cyclic chart.',
              'Check the floor: each row crosses two columns and six columns need crossing, so at least three rows are required, and three 2-literal rows cost 6 literals.',
              "Hence the two minimum covers: $\\{x'y', yz', xz\\}$ and $\\{x'z', y'z, xy\\}$ — both cross all six columns, both cost 6 literals, and both are engine-verified on all 8 rows.",
            ],
            answer:
              "no essential PI (two crosses in every column); the tied covers are x'y' + yz' + xz and x'z' + y'z + xy at 6 literals each",
            figures: [
              {
                caption:
                  "The cyclic chart of Run 1: six prime implicants against six minterms, two crosses per column (counted beneath the grid), no essential row — and the two tied covers that close it, 6 literals either way.",
                svg: dld34Run1ChartSvg(),
              },
            ],
          },
          {
            q: "Run 2 refuses its don't-care. List every stage-I combine of Run 2 that touches the dc cell $m_{11}$, and name the prime implicants that disappear when the designer refuses to spend $d(11)$ as a 1.",
            solution: [
              "Take the engine's combine tables and pick out every term whose cover set contains 11: the first-level pairs $\\{3, 11\\}$ ($y'zw$), $\\{9, 11\\}$ ($xy'w$) and $\\{10, 11\\}$ ($xy'z$).",
              "So, follow them upward: those pairs feed the second-level quads $y'w = \\{1, 3, 9, 11\\}$, $y'z = \\{2, 3, 10, 11\\}$ and $xy' = \\{8, 9, 10, 11\\}$, and the quads feed the octet $y' = \\{0, 1, 2, 3, 8, 9, 10, 11\\}$.",
              'Now, refuse the spending: with $d(11)$ answered 0, every one of those six terms becomes illegal — each would output 1 at a cell now fixed to 0 — so the octet and the three quads vanish.',
              "Check the survivors: $x'w' = \\{0, 2, 4, 6\\}$ and $zw' = \\{2, 6, 10, 14\\}$ touch no dc cell and stand unchanged.",
              'Hence the dc purchased exactly the octet: one X cell made the difference between a one-literal prime implicant and its absence.',
            ],
            answer:
              "combines touching m11: the pairs {3,11}, {9,11}, {10,11}, then the quads y'w, y'z, xy' and the octet y' — all illegal once d(11) is spent as 0; x'w' and zw' survive untouched",
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the complete tabulation method on $F = \\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 14) + d(11)$: the 1-count groups, the shape of the combine rounds, the surviving prime implicants, the essential census, and the final cover.',
            solution: [
              'Take the eleven words — the ten 1s and the dc — and group by 1-count: 0 ones $\\{0000\\}$; 1 one $\\{0001, 0010, 0100, 1000\\}$; 2 ones $\\{0011, 0110, 1001, 1010\\}$; 3 ones $\\{1011, 1110\\}$.',
              'So, run the rounds: seventeen first-level pairs merge, eight second-level quads merge, and one octet — $x\'y\' + xy\' \\to y\'$ — closes stage I.',
              'Now, tick the absorbed: twenty-six terms were formed and twenty-three were contained in larger ones, leaving exactly three prime implicants — $x\'w\'$ over $\\{0, 2, 4, 6\\}$, $zw\'$ over $\\{2, 6, 10, 14\\}$, and the dc-extended $y\'$ over $\\{0, 1, 2, 3, 8, 9, 10, 11\\}$.',
              'Check the chart: three rows, ten columns; the single-cross columns are $m_1, m_3, m_8, m_9$ (all $y\'$), $m_4$ ($x\'w\'$) and $m_{14}$ ($zw\'$), so all three prime implicants are essential.',
              'Hence the cover is forced: $F = x\'w\' + zw\' + y\'$ at $2 + 2 + 1 = 5$ literals — unique, and engine-verified on all 16 rows as $\\Sigma(0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 14)$.',
            ],
            answer: "prime implicants x'w', zw', y' — all three essential; the unique minimum is x'w' + zw' + y' (5 literals)",
          },
          {
            q: 'A classmate argues: "The Karnaugh map is the professional tool for six-variable minimization — with practice, all the groups are visible." Refute the claim in two sentences, naming the instrument that replaces the map and what it does with don\'t-cares.',
            solution: [
              'Take the geometry: a six-variable map is four layered four-variable grids whose adjacencies run through a third dimension — lesson 3.2 already needed an act of faith at five variables with two layers, and no amount of practice makes 64 cells in four layers visible as rectangles.',
              'So, hand the job to the tabulation method: stage I\'s sort-and-combine loop finds every prime implicant by comparing binary words — don\'t-cares included, as free merging material — and stage II\'s chart turns the choice into set-cover, running mechanically at ten variables and beyond where the map is decoration.',
            ],
            answer:
              'maps die as instruments at about six variables; Quine–McCluskey replaces them — dc words enter stage I as material, never the chart as obligation — and scales to 10+ variables',
          },
        ],
      },
    ],
  },
]
