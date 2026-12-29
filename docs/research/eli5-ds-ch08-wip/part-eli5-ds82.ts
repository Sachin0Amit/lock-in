import type { Lesson } from '../../src/data/library/types'
/* Seat 8.2 — “Representations: Matrix versus List”. Part A: the FOUR
   builders — ds82MatrixSvg() (the 8 × 8 adjacency matrix: 64 cells, the
   22 non-zero symmetric pairs in blue, the 42 zeros grey, the empty
   diagonal dashed amber, the one-track-two-cells pair (A, F)/(F, A)
   outlined, degree chips at the rows’ right edge), ds82ListSvg() (the
   eight adjacency chains drawn with chapter 3’s pointer craft — heads,
   nodes, arrows, null tails — with length chips 3 · 2 · 3 · 3 · 3 · 3 ·
   3 · 2 and the 22-entry census), ds82SpacePriceSvg() (solution — the
   64-cell square beside the 8-heads-plus-22-entries plate, the sparse
   win 30 against 64 and the dense counterfactual’s tie 8 + 56 = 64)
   and ds82QuerySvg() (solution — the two queries priced: the matrix’s
   one-cell edge read against the list’s three-read walk, the failed
   query’s full degree, and the degree query’s one-read length against
   the 8-cell row walk) — plus the FIRST third of the lesson: the
   representation question (one map, two storages) and THE MATRIX (pin
   B01: 64 cells, 22 non-zero, 42 zero, the diagonal empty). */

/* ------------------------------------------------------------------ */
/* THE ADJACENCY MATRIX — the maintenance map in one square. Rows and  */
/* columns in the fixed alphabetical order A through H; every one of   */
/* the 11 tracks writes its symmetric pair of 1s (2 × 11 = 22 non-    */
/* zero cells); the other 42 cells read 0, the diagonal’s eight        */
/* dashed-amber cells empty because no station tracks to itself; the  */
/* amber-outlined pair (A, F) and (F, A) witnesses one track, two     */
/* cells; the row-sum chips carry the degree census 3 · 2 · 3 · 3 ·   */
/* 3 · 3 · 3 · 2 at the square’s right edge (B01).                    */
/* ------------------------------------------------------------------ */
function ds82MatrixSvg(): string {
  const W = 1000
  const H = 656
  const gx = 150
  const gy = 108
  const C = 52
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))
  const init = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const deg = [3, 2, 3, 3, 3, 3, 3, 2]

  let grid = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = gx + j * C
      const y = gy + i * C
      const one = on(i, j)
      const diag = i === j
      const pair = (i === 0 && j === 5) || (i === 5 && j === 0)
      grid +=
        '<rect x="' + x + '" y="' + y + '" width="' + (C - 2) + '" height="' + (C - 2) + '" rx="3" fill="' +
        (one ? '#2563eb' : '#e2e8f0') + '" stroke="' + (pair ? '#d97706' : '#94a3b8') + '" stroke-width="' + (pair ? 2 : 1) + '"' +
        (diag ? ' stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"' : '') + '/>' +
        '<text x="' + (x + C / 2 - 1) + '" y="' + (y + C / 2 + 5) + '" text-anchor="middle" font-size="' + (one ? 14 : 12) +
        '" font-weight="' + (one ? '700' : '400') + '" fill="' + (one ? '#ffffff' : diag ? '#94a3b8' : '#64748b') + '">' +
        (one ? '1' : '0') + '</text>'
    }
  }

  let labels = ''
  for (let k = 0; k < 8; k++) {
    labels +=
      '<text x="' + (gx - 14) + '" y="' + (gy + k * C + C / 2 + 5) + '" text-anchor="end" font-size="12.5" font-weight="700" fill="#334155">' + init[k] + '</text>' +
      '<text x="' + (gx + k * C + C / 2 - 1) + '" y="' + (gy - 12) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">' + init[k] + '</text>' +
      '<rect x="' + (gx + 8 * C + 12) + '" y="' + (gy + k * C + 16) + '" width="24" height="20" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (gx + 8 * C + 24) + '" y="' + (gy + k * C + 30.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + deg[k] + '</text>'
  }

  const legend =
    '<text x="150" y="556" font-size="12" fill="#64748b">A · Ambavane</text>' +
    '<text x="310" y="556" font-size="12" fill="#64748b">B · Bhorgiri</text>' +
    '<text x="470" y="556" font-size="12" fill="#64748b">C · Cheladi</text>' +
    '<text x="630" y="556" font-size="12" fill="#64748b">D · Dhamane</text>' +
    '<text x="150" y="576" font-size="12" fill="#64748b">E · Ekveera</text>' +
    '<text x="310" y="576" font-size="12" fill="#64748b">F · Fagane</text>' +
    '<text x="470" y="576" font-size="12" fill="#64748b">G · Ghodegoan</text>' +
    '<text x="630" y="576" font-size="12" fill="#64748b">H · Hadshi</text>' +
    '<text x="590" y="94" text-anchor="middle" font-size="12" fill="#64748b">deg</text>'

  const panel =
    '<rect x="618" y="108" width="366" height="416" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="134" font-size="13" font-weight="700" fill="#1e293b">THE CELL CENSUS — the square in numbers</text>' +
    '<text x="634" y="160" font-size="12.5" font-weight="700" fill="#1e293b">64 cells — 8 × 8, the whole map</text>' +
    '<text x="634" y="182" font-size="12" fill="#334155">22 non-zero — 2 × 11, the symmetric pairs</text>' +
    '<text x="634" y="204" font-size="12" fill="#334155">42 zero — the trackless pairs, stored all the same</text>' +
    '<text x="634" y="226" font-size="12" font-weight="700" fill="#d97706">the diagonal empty — 8 cells of 0: no self-tracks</text>' +
    '<line x1="634" y1="244" x2="968" y2="244" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="270" font-size="12.5" font-weight="700" fill="#2563eb">M[i][j] = M[j][i] — everywhere</text>' +
    '<text x="634" y="292" font-size="12" fill="#334155">the symmetry IS the undirectedness, stored twice</text>' +
    '<text x="634" y="314" font-size="12" fill="#334155">the amber pair (A, F) · (F, A): one track, two cells</text>' +
    '<line x1="634" y1="336" x2="968" y2="336" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="362" font-size="12.5" font-weight="700" fill="#1e293b">the row sums — the degree census, stored for free</text>' +
    '<text x="634" y="384" font-size="12" fill="#334155">3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the row chips</text>' +
    '<text x="634" y="406" font-size="12" fill="#334155">the sum over all rows: 22 = 2 × 11 — the handshake</text>' +
    '<text x="634" y="428" font-size="12" fill="#334155">of lesson 8.1, re-derived from the square itself</text>' +
    '<text x="634" y="452" font-size="12" font-weight="700" fill="#059669">every cell accounted: 22 + 42 = 64</text>' +
    '<text x="634" y="480" font-size="12" fill="#334155">28 possible pairs · 11 tracked · 17 trackless —</text>' +
    '<text x="634" y="502" font-size="12" fill="#334155">2 × 17 = 34 off-diagonal zeros + the 8 diagonal = 42</text>'

  const strip =
    '<rect x="16" y="596" width="968" height="44" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="616" font-size="12.5" font-weight="700" fill="#1e293b">THE READ — any cell by two indices: cell (i, j) at the row-major address i × 8 + j — one multiply, one add, one fetch.</text>' +
    '<text x="32" y="634" font-size="12" fill="#334155">The square is chapter 2’s two-dimensional array: 64 cells in one contiguous line, no geometry needed to answer any pair’s question.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The 8 by 8 adjacency matrix of the maintenance map: rows and columns labelled A through H in station order, with 22 blue cells reading 1 — the symmetric pairs of the 11 tracks — and 42 grey cells reading 0, the eight diagonal cells dashed amber to mark the empty diagonal of no self-tracks; the pair (A, F) and (F, A) is outlined amber as the one-track-two-cells witness; degree chips at the rows’ right edge read 3, 2, 3, 3, 3, 3, 3, 2, and the census panel accounts all 64 cells as 22 non-zero plus 42 zero." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The adjacency matrix — the maintenance map in one 8 × 8 square</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Rows and columns in the station order A through H; each of the 11 tracks writes its symmetric pair of 1s; the diagonal stays empty — no self-tracks.</text>' +
    grid +
    labels +
    legend +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ADJACENCY LIST — eight heads, twenty-two entries. One head     */
/* box per station in the fixed order; each head owns the linked       */
/* chain of its neighbours — chapter 3’s nodes, arrows and null      */
/* tails. Ambavane owns Bhorgiri → Cheladi → Fagane, Bhorgiri owns    */
/* Ambavane → Dhamane, and so on through Hadshi’s pair; the length    */
/* chips read 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the degree census —     */
/* and the entries total 22 = 11 × 2, the undirected doubling         */
/* named honestly (B02).                                              */
/* ------------------------------------------------------------------ */
function ds82ListSvg(): string {
  const W = 1000
  const H = 664
  const lists: { name: string; adj: string[] }[] = [
    { name: 'Ambavane', adj: ['Bhorgiri', 'Cheladi', 'Fagane'] },
    { name: 'Bhorgiri', adj: ['Ambavane', 'Dhamane'] },
    { name: 'Cheladi', adj: ['Ambavane', 'Ekveera', 'Hadshi'] },
    { name: 'Dhamane', adj: ['Bhorgiri', 'Ekveera', 'Ghodegoan'] },
    { name: 'Ekveera', adj: ['Cheladi', 'Dhamane', 'Fagane'] },
    { name: 'Fagane', adj: ['Ambavane', 'Ekveera', 'Ghodegoan'] },
    { name: 'Ghodegoan', adj: ['Dhamane', 'Fagane', 'Hadshi'] },
    { name: 'Hadshi', adj: ['Cheladi', 'Ghodegoan'] },
  ]
  const nodeW = 108
  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'

  let body = ''
  lists.forEach((r, i) => {
    const y0 = 96 + i * 62
    body +=
      '<rect x="24" y="' + y0 + '" width="118" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
      '<text x="83" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + r.name + '</text>'
    body += arrow(146, 153, y0 + 15, '#64748b')
    let lastRight = 0
    r.adj.forEach((n, j) => {
      const x = 154 + j * 142
      lastRight = x + nodeW
      body +=
        '<rect x="' + x + '" y="' + (y0 + 1) + '" width="' + nodeW + '" height="28" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<text x="' + (x + nodeW / 2) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + n + '</text>'
      if (j < r.adj.length - 1) body += arrow(x + nodeW + 3, x + 142 - 4, y0 + 15, '#64748b')
    })
    body += '<text x="' + (lastRight + 14) + '" y="' + (y0 + 20) + '" font-size="13" fill="#64748b">∅</text>'
    const chipLabel = 'len ' + r.adj.length
    const cw = chipLabel.length * 6.4 + 16
    body +=
      '<rect x="' + (lastRight + 34) + '" y="' + (y0 + 6) + '" width="' + cw.toFixed(1) + '" height="19" rx="9.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (lastRight + 34 + cw / 2).toFixed(1) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + chipLabel + '</text>'
  })

  const panel =
    '<rect x="660" y="96" width="324" height="464" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="122" font-size="13" font-weight="700" fill="#1e293b">THE ENTRY CENSUS — eight chains</text>' +
    '<text x="676" y="148" font-size="12.5" font-weight="700" fill="#1e293b">22 entries — 11 tracks × 2 directions</text>' +
    '<text x="676" y="170" font-size="12" fill="#334155">undirected storage, doubled and named honestly:</text>' +
    '<text x="676" y="192" font-size="12" fill="#334155">every track lives at both its ends</text>' +
    '<line x1="676" y1="212" x2="968" y2="212" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="238" font-size="12.5" font-weight="700" fill="#2563eb">the length IS the degree</text>' +
    '<text x="676" y="260" font-size="12" fill="#334155">3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the chips on the left</text>' +
    '<text x="676" y="282" font-size="12" fill="#334155">the lengths sum: 22 = 2 × 11 — the handshake</text>' +
    '<line x1="676" y1="302" x2="968" y2="302" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="328" font-size="12.5" font-weight="700" fill="#1e293b">the order: alphabetical — the fixed convention</text>' +
    '<text x="676" y="350" font-size="12" fill="#334155">8.3’s walks read exactly these chains, in</text>' +
    '<text x="676" y="372" font-size="12" fill="#334155">this order — reproducibility’s payoff</text>' +
    '<line x1="676" y1="392" x2="968" y2="392" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="418" font-size="12.5" font-weight="700" fill="#1e293b">the craft — chapter 3 riding</text>' +
    '<text x="676" y="440" font-size="12" fill="#334155">8 heads in one contiguous array — chapter 2</text>' +
    '<text x="676" y="462" font-size="12" fill="#334155">the chains: nodes and pointers wherever the</text>' +
    '<text x="676" y="484" font-size="12" fill="#334155">allocator pleased — a trail of reads</text>' +
    '<text x="676" y="506" font-size="12" font-weight="700" fill="#059669">a new track: two head inserts — O(1) each</text>' +
    '<text x="676" y="530" font-size="12" fill="#334155">a severed track: two walks to find and unlink</text>'

  const strip =
    '<rect x="16" y="580" width="968" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="602" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST DOUBLING — the undirected map stores every track twice: Ambavane–Fagane lives in Ambavane’s chain and again in Fagane’s.</text>' +
    '<text x="32" y="622" font-size="12" fill="#334155">22 entries, not 11 — the storage pays the same 2E the handshake counts; forgetting the doubling misprices the space census of the next section.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The adjacency list of the maintenance map: eight station head boxes — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — each owning a linked chain of neighbour nodes with pointer arrows and null tails: Ambavane’s chain Bhorgiri, Cheladi, Fagane; Bhorgiri’s Ambavane, Dhamane; Cheladi’s Ambavane, Ekveera, Hadshi; Dhamane’s Bhorgiri, Ekveera, Ghodegoan; Ekveera’s Cheladi, Dhamane, Fagane; Fagane’s Ambavane, Ekveera, Ghodegoan; Ghodegoan’s Dhamane, Fagane, Hadshi; Hadshi’s Cheladi, Ghodegoan — with length chips reading 3, 2, 3, 3, 3, 3, 3, 2 and the entry census 22 = 11 tracks × 2 directions." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The adjacency list — eight heads, twenty-two entries</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One head per station in the fixed order; each head owns the chain of its neighbours — chapter 3’s pointer craft doing graph work, lengths carrying the degree census.</text>' +
    '<text x="24" y="80" font-size="12" fill="#64748b">STATION</text>' +
    '<text x="154" y="80" font-size="12" fill="#64748b">its chain of neighbours — each node one entry, the null tail closing the chain</text>' +
    body +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SPACE PRICE (solution figure) — the 64-cell square beside the  */
/* list plate of 8 amber heads and 22 blue entry chips; the census    */
/* lines price the maintenance map (64 cells against 30, or 22        */
/* entries alone) and name the sparse regime — 11 of the 28 possible  */
/* pairs tracked; the bottom strip runs the dense counterfactual —    */
/* every pair tracked, 28 tracks, 56 non-zero cells, and the list’s   */
/* 8 + 56 = 64: the tie (B03).                                        */
/* ------------------------------------------------------------------ */
function ds82SpacePriceSvg(): string {
  const W = 1000
  const H = 480
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))
  const init = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const adjIdx: number[][] = [
    [1, 2, 5], [0, 3], [0, 4, 7], [1, 4, 6], [2, 3, 5], [0, 4, 6], [3, 5, 7], [2, 6],
  ]
  const deg = [3, 2, 3, 3, 3, 3, 3, 2]

  let mini = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = 60 + j * 20
      const y = 100 + i * 20
      const one = on(i, j)
      const diag = i === j
      mini +=
        '<rect x="' + x + '" y="' + y + '" width="18" height="18" fill="' + (one ? '#2563eb' : '#e2e8f0') +
        '" stroke="' + (diag ? '#d97706' : '#94a3b8') + '" stroke-width="1"' + (diag ? ' stroke-dasharray="3 2"' : '') + '/>'
      if (one) mini += '<text x="' + (x + 9) + '" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>'
    }
  }

  let listPlate = ''
  for (let i = 0; i < 8; i++) {
    const y = 100 + i * 20
    listPlate +=
      '<rect x="300" y="' + y + '" width="26" height="18" rx="3" fill="#d97706"/>' +
      '<text x="313" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + init[i] + '</text>'
    for (let j = 0; j < deg[i]; j++) {
      const x = 332 + j * 46
      listPlate +=
        '<rect x="' + x + '" y="' + y + '" width="42" height="18" rx="3" fill="#2563eb"/>' +
        '<text x="' + (x + 21) + '" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + init[adjIdx[i][j]] + '</text>'
    }
  }

  const panel =
    '<rect x="560" y="72" width="424" height="244" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="98" font-size="13" font-weight="700" fill="#1e293b">THE SPACE CENSUS ON THE MAINTENANCE MAP</text>' +
    '<text x="576" y="124" font-size="12" fill="#334155">the matrix: 64 cells — the 42 zeros stored like the 22 ones</text>' +
    '<text x="576" y="146" font-size="12" fill="#334155">the list: V + 2E = 8 + 22 = 30 — 22 of them entries</text>' +
    '<text x="576" y="168" font-size="12" fill="#334155">the register tracks 11 of the 28 possible pairs — sparse</text>' +
    '<text x="576" y="192" font-size="12.5" font-weight="700" fill="#059669">the list’s win: 30 against 64; in entries alone, 22 against 64</text>' +
    '<line x1="576" y1="210" x2="968" y2="210" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="236" font-size="12" fill="#334155">the unit honesty: a matrix cell is one bit; a list entry</text>' +
    '<text x="576" y="258" font-size="12" fill="#334155">is a reference and a pointer — heavier per unit, fewer</text>' +
    '<text x="576" y="280" font-size="12" fill="#334155">of them: the census names its units before comparing.</text>' +
    '<text x="576" y="304" font-size="12" font-weight="700" fill="#d97706">the empty diagonal is dashed — no self-tracks, either map</text>'

  const strip =
    '<rect x="16" y="340" width="968" height="116" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="366" font-size="13" font-weight="700" fill="#1e293b">THE DENSE COUNTERFACTUAL — every pair tracked: 28 = C(8, 2) = 8 × 7 / 2 tracks</text>' +
    '<text x="32" y="390" font-size="12" fill="#334155">the matrix’s 64 cells carry 56 non-zero — 2 × 28 — with only the 8 diagonal zeros left: honest structure</text>' +
    '<text x="32" y="412" font-size="12" fill="#334155">the list’s entries rise to 2E = 56; with its 8 heads the census reads 8 + 56 = 64 — the tie</text>' +
    '<text x="32" y="434" font-size="12" font-weight="700" fill="#d97706">the sparse win was sparsity, not the list’s birthright — the gap closes by two entries per added track</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The space price plate: on the left the 64-cell adjacency matrix with its 22 blue non-zero cells and grey zeros, priced by the stations alone; beside it the adjacency list as eight amber heads with 22 blue entry chips, 8 plus 22 = 30 in all; the census panel names the sparse win of 30 against 64 on a map tracking 11 of 28 possible pairs; the bottom strip runs the dense counterfactual of 28 tracks, where the matrix carries 56 non-zero cells and the list ties it at 8 plus 56 = 64." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The space price — 64 cells against 22 entries</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The matrix is sized by the stations alone; the list rides the tracks. The maintenance map is sparse — and the dense counterfactual closes the gap to a tie.</text>' +
    '<text x="60" y="88" font-size="13" font-weight="700" fill="#1e293b">THE MATRIX — V² = 64 cells</text>' +
    mini +
    '<text x="60" y="288" font-size="12" fill="#334155">22 non-zero (blue) · 42 zero (grey) — all 64 stored</text>' +
    '<text x="60" y="308" font-size="12" fill="#334155">priced by the 8 stations alone, whatever the tracks</text>' +
    '<text x="300" y="88" font-size="13" font-weight="700" fill="#1e293b">THE LIST — V + 2E = 8 + 22 = 30</text>' +
    listPlate +
    '<text x="300" y="288" font-size="12" fill="#334155">8 heads (amber) + 22 entries (blue) — riding the tracks</text>' +
    '<text x="300" y="308" font-size="12" fill="#334155">sever every track and only the 8 empty heads remain</text>' +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TWO QUERIES PRICED (solution figure) — the edge query above:   */
/* the matrix’s single amber cell (A, F) = 1, one fetch, against the   */
/* list’s three-read walk of Ambavane’s chain (read badges 1, 2, 3,   */
/* the hit on Fagane amber); the failed query Ekveera–Ghodegoan in    */
/* the red strip — one cell read against the full degree 3; the       */
/* degree query below: the matrix’s 8-cell row walk with read badges   */
/* 1 through 8 and 3 hits against the list’s one-read length field    */
/* “len 3” (B04, B05).                                                */
/* ------------------------------------------------------------------ */
function ds82QuerySvg(): string {
  const W = 1000
  const H = 640
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))

  let mini = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = 60 + j * 18
      const y = 100 + i * 18
      const one = on(i, j)
      const hit = i === 0 && j === 5
      mini +=
        '<rect x="' + x + '" y="' + y + '" width="16" height="16" fill="' + (hit ? '#d97706' : one ? '#2563eb' : '#e2e8f0') +
        '" stroke="' + (hit ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>'
      if (hit) mini += '<text x="' + (x + 8) + '" y="' + (y + 12.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>'
    }
  }

  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'
  const badge = (cx: number, cy: number, n: number, hot: boolean): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="' + (hot ? '#d97706' : '#94a3b8') + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'

  let walk = ''
  walk += arrow(390, 427, 145, '#64748b')
  walk += arrow(553, 577, 145, '#64748b')
  walk += arrow(703, 727, 145, '#64748b')
  walk +=
    '<rect x="280" y="130" width="110" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
    '<text x="335" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Ambavane</text>'
  const nodes = [
    { x: 430, n: 'Bhorgiri', hit: false },
    { x: 580, n: 'Cheladi', hit: false },
    { x: 730, n: 'Fagane', hit: true },
  ]
  nodes.forEach((nd, j) => {
    walk +=
      '<rect x="' + nd.x + '" y="131" width="120" height="28" rx="5" fill="' + (nd.hit ? '#d97706' : '#e2e8f0') + '" stroke="' + (nd.hit ? '#d97706' : '#94a3b8') + '" stroke-width="' + (nd.hit ? 2 : 1.1) + '"/>' +
      '<text x="' + (nd.x + 60) + '" y="' + 150 + '" text-anchor="middle" font-size="12" font-weight="' + (nd.hit ? '700' : '400') + '" fill="' + (nd.hit ? '#ffffff' : '#1e293b') + '">' + nd.n + '</text>'
    walk += badge(nd.x + 60, 112, j + 1, nd.hit)
  })

  const failedFixed =
    '<rect x="16" y="306" width="968" height="62" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="32" y="328" font-size="12.5" font-weight="700" fill="#dc2626">THE FAILED QUERY — “is there a track Ekveera–Ghodegoan?” — no such track exists</text>' +
    '<text x="32" y="348" font-size="12" fill="#334155">the matrix: the same single read — cell (E, G) = 0 — failure-proof, O(1); the list: Ekveera’s whole chain walked, Cheladi · Dhamane · Fagane,</text>' +
    '<text x="32" y="360" font-size="12" fill="#334155">all 3 entries read before the ∅ tail can say no — a failed query always pays the full degree.</text>'

  let rowWalk = ''
  const rowVals = [0, 1, 1, 0, 0, 1, 0, 0]
  for (let j = 0; j < 8; j++) {
    const x = 60 + j * 60
    const one = rowVals[j] === 1
    rowWalk +=
      '<rect x="' + x + '" y="422" width="56" height="38" rx="4" fill="' + (one ? '#2563eb' : '#e2e8f0') + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 28) + '" y="' + 446 + '" text-anchor="middle" font-size="' + (one ? 13 : 12) + '" font-weight="' + (one ? '700' : '400') + '" fill="' + (one ? '#ffffff' : '#64748b') + '">' + rowVals[j] + '</text>' +
      badge(x + 28, 408, j + 1, one)
  }

  const degList =
    '<rect x="640" y="422" width="120" height="38" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
    '<text x="700" y="446" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Ambavane</text>' +
    '<rect x="760" y="422" width="86" height="38" rx="5" fill="#d97706"/>' +
    '<text x="803" y="446" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">len 3</text>'

  const strip =
    '<rect x="16" y="548" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE CHOICE IN ONE LINE — the edge test belongs to the matrix: one cell, O(1), failure-proof; the degree belongs to the list: the length, O(1).</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">And the enumeration — naming u’s neighbours, the verb lesson 8.3 rides — walks the chain in O(deg) reads against the matrix’s O(V) row scan.</text>' +
    '<text x="32" y="608" font-size="12" font-weight="700" fill="#059669">On this map: 1 read against 3 on membership · 1 against 8 on counting · 3 against 8 on enumeration.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two queries priced: the edge query “is there a track Ambavane–Fagane?” — the matrix answers with one amber cell (A, F) reading 1 in a single fetch, O(1), while the list walks Ambavane’s chain Bhorgiri, Cheladi, Fagane with read badges one, two and three, the hit on the third read, O(degree) = 3; the failed query Ekveera–Ghodegoan costs the matrix the same single read of cell (E, G) = 0 while the list reads Ekveera’s full chain of three before the null tail says no; and the degree query — the matrix walks Ambavane’s row with read badges one through eight, three hits, O(V), against the list’s one read of its length field, len 3, O(1)." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two queries priced — one cell against one walk</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The edge query asks membership; the degree query asks the count. The matrix owns the first, the list the second — the census either way.</text>' +
    '<text x="16" y="76" font-size="13" font-weight="700" fill="#1e293b">THE EDGE QUERY — “is there a track Ambavane–Fagane?”</text>' +
    '<text x="52" y="112" text-anchor="end" font-size="12" font-weight="700" fill="#d97706">A</text>' +
    '<text x="158" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">F</text>' +
    mini +
    '<text x="60" y="268" font-size="12" font-weight="700" fill="#1e293b">the matrix: one cell — M[A][F] = 1 — O(1)</text>' +
    '<text x="60" y="288" font-size="12" fill="#334155">the address: 0 × 8 + 5 — one fetch, found or not</text>' +
    walk +
    '<text x="280" y="196" font-size="12" fill="#334155">the list: walk the chain — Bhorgiri (no) · Cheladi (no) · Fagane (yes — the third read)</text>' +
    '<text x="280" y="216" font-size="12" font-weight="700" fill="#1e293b">three node reads — O(deg(A)) = O(3): the walk is the degree</text>' +
    failedFixed +
    '<text x="16" y="404" font-size="13" font-weight="700" fill="#1e293b">THE DEGREE QUERY — “how many tracks touch Ambavane?”</text>' +
    rowWalk +
    '<text x="60" y="486" font-size="12" font-weight="700" fill="#1e293b">8 cells read, 3 hits — the degree is the row’s sum: O(V)</text>' +
    '<text x="60" y="506" font-size="12" fill="#334155">the square stores pairs, not counts — the answer must be computed by walking</text>' +
    degList +
    '<text x="640" y="486" font-size="12" font-weight="700" fill="#1e293b">the list: the count IS the length — one read at the head: O(1)</text>' +
    '<text x="640" y="506" font-size="12" fill="#334155">the chain itself is never entered to answer the counting question</text>' +
    strip +
    '</svg>'
  )
}

export const blocks82a: Block[] = [
  { kind: 'heading', text: 'One map, two homes — the storage question' },

  {
    kind: 'para',
    text: 'Lesson 8.1 ended at a door. All the words were on the table — vertices, edges, degrees, adjacency, components. Behind the door waited the chapter’s first engineering question. The maintenance map was already drawn and counted: 8 stations, 11 tracks, one component, and a degree census summing to 22 = 2 × 11. But here is the trouble. A drawing is a picture, not a storage. A paper timetable can show every train, true. But you cannot ask a paper timetable a question and get an answer. Paper can hold a picture; a machine cannot put a finger on ink. Picture the desk at seven in the morning, asking “is there a track Ambavane–Fagane?” Nobody can touch ink to answer that. The network must live in cells a machine can read, write and count. And the way those cells are laid out decides what every future question will cost. Lesson 8.1 even booked an appointment for us: the empty diagonal of the map’s square-table storage, promised as a fact to be met again. This lesson keeps that appointment.',
  },

  {
    kind: 'para',
    text: 'How many ways are there to store a graph? Exactly two, and they are the classics. Nearly all of graph engineering is written on one or the other: the traversals of lesson 8.3, the union-find of lesson 8.4, and every ride the Algorithms book takes on them. The first is the **adjacency matrix** — a big square grid of cells, one cell for every ordered pair of stations. Picture the seating chart of a huge wedding hall: one box for every pair of guests. A track runs there? The cell holds a 1. No track? It holds a 0. The maintenance map becomes an 8 × 8 square of 64 cells. The second is the **adjacency list** — one linked chain per station, and each chain names that station’s neighbours, one node at a time. The map becomes 8 chains holding 22 entries between them. Chapter 3’s pointer craft rides here exactly as it did for the railway’s passenger lists. Does either storage add anything new? No. Neither says anything the map does not already say. Each says it in a different shape. And the shape sets the bills.',
  },

  {
    kind: 'para',
    text: 'The method is the chapter’s old friend: census first, price second, choose third. First we build the two storages and count them — the square cell by cell, the chains entry by entry — and print the two censuses side by side. Then comes the space price. The square pays V² = 64 cells, whatever the tracks. The list pays V + 2E = 8 + 22 = 30, because it rides the register. The sparse maintenance map and a dense counterfactual will disagree on that census. Then the two standing queries are priced under both storages, and the choice falls out as arithmetic rather than taste. One thing first, though. Before any price is quoted, the verbs — the things the desk actually does — deserve their names. Can you price a verb nobody has named? Not honestly. Prices without verbs are numbers floating in a vacuum:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The **edge query** — “is there a track u–v?” — the membership question every routing decision asks first.',
      'The **degree query** — “how many tracks touch u?” — the counting question the maintenance planner asks before sending crews.',
      '**Enumeration** — naming every neighbour of u, one after another: the verb the traversals of lesson 8.3 are made of.',
      '**Insert and sever** — adding a track after the monsoon repairs, cutting one when the flood comes: the maintenance verbs of lesson 8.4.',
      'The **space census** — what the storage costs to hold at all, priced before any verb is asked.',
    ],
  },

  {
    kind: 'terms',
    items: [
      { term: 'adjacency matrix', def: 'The storage that lays the whole graph in a V × V square of cells — think of a giant chessboard. Cell (i, j) holds 1 when a track joins station i to station j, and 0 when none does. The maintenance map’s matrix is 8 × 8 = 64 cells: 22 of them non-zero, 42 of them zero.' },
      { term: 'adjacency list', def: 'The storage that gives each station a linked chain naming its neighbours. It is an array of V heads, one per station. Each head owns the chain of stations joined to it by a track. The maintenance map’s lists hold 22 entries in 8 chains — 11 tracks stored twice, once at each end.' },
      { term: 'symmetric matrix', def: 'A matrix with M[i][j] = M[j][i] for every pair of indices — the square mirrors itself. An undirected graph’s adjacency matrix is always symmetric: one track, two mirrored cells. That is why the map’s 11 tracks write 22 non-zero cells, never 11.' },
      { term: 'the diagonal', def: 'The cells (i, i) of the square — the ones where a row meets its own column. A diagonal cell reads 1 only for a self-track, a track from a station to itself. The maintenance map holds none, so all 8 diagonal cells read 0. This is the empty diagonal lesson 8.1 promised.' },
      { term: 'sparse graph', def: 'Picture a nearly-empty register: many possible pairs, few real tracks. A graph whose edge count sits far below the maximum — only a few of the possible pairs are tracked. The maintenance map tracks 11 of the 28 possible pairs. On sparse maps the list’s price rides far below the square’s, because the entries are few.' },
      { term: 'dense graph', def: 'Picture the register full: almost every possible pair is a real track. A graph whose edge count approaches the maximum C(V, 2) — on 8 stations, 28 tracks, every pair joined. On dense maps the square stops being waste. Nearly every cell is answering a real question.' },
      { term: 'edge query', def: 'The membership question “is there a track u–v?”. The matrix answers with one cell read, O(1), whether the answer is yes or no. The list answers by walking u’s chain, O(deg(u)) — and a failure pays the full degree. This is the query the matrix owns.' },
      { term: 'degree query', def: 'The counting question “how many tracks touch u?”. The list answers by its length — the count IS the length, one read at the head, O(1). The matrix answers by walking u’s row, O(V). This is the query the list owns.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two storages, stated once',
    text: 'Adjacency matrix: M is a V × V array with M[u][v] = 1 exactly when some track joins u and v, else 0 — for the maintenance map, 64 cells, 22 ones, 42 zeros, the diagonal empty. Adjacency list: Adj is an array of V heads, and Adj[u] is the chain of u’s neighbours in the chapter’s fixed order — 8 heads, 22 entries, the track u–v stored in both Adj[u] and Adj[v]. One map, two geometries: a square that answers “which pairs?” by position, and a bundle of chains that answers “who stands next to me?” by walking. In five-year-old words: the matrix is one big board of little boxes. Every pair of stations gets its own box, and the box says 1 (a track) or 0 (no track). The list is one little string of name beads per station — each bead a neighbour’s name. The board answers by pointing at a box. The strings answer by walking the beads. Same map, two ways to keep it — that is the whole lesson.',
  },

  { kind: 'heading', text: 'The adjacency matrix — the whole map in one big square' },

  {
    kind: 'para',
    text: 'Let us build the square honestly, cell by cell. First fix the order. The chapter reads the stations alphabetically — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — and gives them the initials A through H, the initials every census in this chapter reuses. Is that order a law? No. It is a convention. Any fixed order builds a legal matrix, but one fixed convention makes every census reproducible, and the alphabetical one is the chapter’s. The square is then 8 rows by 8 columns: 64 cells, one for every ordered pair of stations. Each cell is a tiny box that holds one number. Every one of them is born 0. Now walk the register of 11 tracks and write. The track Ambavane–Bhorgiri writes a 1 at (A, B) and a 1 at (B, A) — the symmetric pair. The track Ambavane–Cheladi writes (A, C) and (C, A). And so on through all eleven. Each track writes two cells, its mirror image. And no track ever touches the diagonal, because no track joins a station to itself.',
  },

  {
    kind: 'para',
    text: 'The census of the square is three numbers and one law. Count with me. 64 cells in all — 8 × 8, the whole map and nothing but the map. 22 non-zero — exactly 2 × 11, the symmetric pairs, no more and no fewer. 42 zero — the trackless pairs, stored exactly as faithfully as the tracked ones. And the law: the diagonal, the eight cells (A, A) through (H, H), is empty. Why? Because the map holds no self-tracks. No station is its own neighbour. That is the fact lesson 8.1 defined and left on deposit for exactly this paragraph. The square is also symmetric: M[i][j] = M[j][i] at every position. That symmetry is the matrix’s way of saying the network is undirected. A track from Ambavane to Fagane is a track from Fagane to Ambavane, and the square stores that one fact twice, once in each cell of the pair. Undirectedness is not an afterthought of the storage. It is the storage’s most visible feature. Count the boxes once, and every box is counted — that is the square’s honesty.',
  },

  {
    kind: 'figure',
    caption: 'The 8 × 8 adjacency matrix of the maintenance map: rows and columns in the station order A through H; the 22 non-zero cells in blue — 2 × 11, the symmetric pairs — and the 42 zeros in grey; the empty diagonal dashed amber, the stored fact that no station tracks to itself. The amber-outlined pair (A, F) and (F, A) witnesses one track, two cells: the ring’s closing track Ambavane–Fagane. The row-sum chips at the square’s right edge carry the degree census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2.',
    svg: ds82MatrixSvg(),
  },

  {
    kind: 'table',
    caption: 'The row-by-row census of the square: every row’s non-zero cells written out, and the row sum read beside. The column census is this same table transposed — the symmetry does the work.',
    head: ['Row (station)', 'The row’s non-zero cells', 'Row sum — the degree'],
    rows: [
      ['A · Ambavane', '(A, B) · (A, C) · (A, F)', '3'],
      ['B · Bhorgiri', '(B, A) · (B, D)', '2'],
      ['C · Cheladi', '(C, A) · (C, E) · (C, H)', '3'],
      ['D · Dhamane', '(D, B) · (D, E) · (D, G)', '3'],
      ['E · Ekveera', '(E, C) · (E, D) · (E, F)', '3'],
      ['F · Fagane', '(F, A) · (F, E) · (F, G)', '3'],
      ['G · Ghodegoan', '(G, D) · (G, F) · (G, H)', '3'],
      ['H · Hadshi', '(H, C) · (H, G)', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Read any row, and lesson 8.1’s degree census falls out for free. Ambavane’s row sums to 3 — the census said degree 3. Bhorgiri’s sums to 2, and Hadshi’s sums to 2. The six other stations’ rows sum to 3 apiece. Add all eight row sums: 22 = 2 × 11. That is the handshake lemma, re-derived straight from the square. Every track wrote two cells, so the square’s ones count the register exactly twice. The matrix also inherits the oldest craft in the book. It is chapter 2’s two-dimensional array — a contiguous line of cells in memory — and any cell (i, j) is reached by one multiply and one add: the row-major address i × 8 + j. The cell (A, F) sits at address 0 × 8 + 5 = 5. Its mirror (F, A) sits at 5 × 8 + 0 = 40. Every such read is one arithmetic and one fetch — the O(1) that the query pricing of this lesson’s final section will call the matrix’s signature.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-MATRIX — the register written into the square',
    lines: [
      { code: 'BUILD-MATRIX(V, E)', note: 'V stations in the fixed order, E the track register' },
      { code: '  M[0..V-1][0..V-1] ← 0 everywhere', note: '64 cells born zero — the square is paid in full before a track is read' },
      { code: '  for each track {u, v} in E:', note: 'eleven walks — the register read once, as a ledger' },
      { code: '    M[u][v] ← 1', note: 'the cell (A, F) at the address 0 × 8 + 5' },
      { code: '    M[v][u] ← 1', note: 'the mirror (F, A) at 5 × 8 + 0 — one track, two cells' },
      { code: '  return M', note: '22 ones · 42 zeros · the diagonal never touched' },
    ],
    note: 'The build never writes the diagonal, because no self-track exists to write it. The register is read once and the square is written twice per track — the doubling the census counts, and the same doubling the handshake counted on lesson 8.1’s degree plate.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Ambavane’s row, written one cell at a time',
    steps: [
      'Take the square as it is born: 64 zeros, with the register of 11 tracks waiting. Now write the top row — row A, Ambavane’s row.',
      'So, walk the register and look for tracks touching Ambavane. It names three: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane — the last of them the ring of five’s closing track.',
      'Now, write the cells: (A, B) ← 1, (A, C) ← 1, (A, F) ← 1. The other five cells of the row stay 0: (A, D), (A, E), (A, G), (A, H), because no track runs there — and (A, A), because no self-track exists at all.',
      'Check the row as it reads: 0 1 1 0 0 1 0 0 — three 1s among eight cells. And the column census reads the same three down column A: cell (A, B) is mirrored by (B, A), and so on. That is the symmetry at work.',
      'Hence the row’s sum is 3 — Ambavane’s degree, read off the square with no other information. And the eight rows together sum to 22 = 2 × 11: the handshake, stored in a geometry of cells.',
    ],
    answer: 'Row A reads 0 1 1 0 0 1 0 0 — ones at B, C and F, sum 3: the degree census stored as a row, and the whole square’s rows summing to 22 = 2 × 11.',
  },

  {
    kind: 'derivation',
    title: 'The 64-cell audit — every cell accounted',
    statement: 'The 8 × 8 square’s 64 cells split exactly into the empty diagonal, the tracked pairs and the trackless pairs — nothing else exists, and the three counts close.',
    steps: [
      {
        label: 'The diagonal',
        formula: '8',
        explanation: 'The cells (i, i), one per station. All of them read 0, because the map holds no self-tracks. The empty diagonal is a stored fact, not an accident of layout.',
      },
      {
        label: 'The off-diagonal',
        formula: '64 - 8 = 56 = 2 \\times 28',
        explanation: 'The remaining cells come in symmetric pairs, one pair for every unordered pair of stations. There are C(8, 2) = 8 × 7 / 2 = 28 possible pairs, two cells each.',
      },
      {
        label: 'The tracked pairs',
        formula: '2 \\times 11 = 22',
        explanation: 'Eleven tracks, and each one writes its symmetric pair of 1s. That gives 22 non-zero cells — the census the figure prints in blue.',
      },
      {
        label: 'The trackless pairs',
        formula: '56 - 22 = 34 = 2 \\times 17',
        explanation: 'The off-diagonal zeros: seventeen pairs of stations share no track, two cells each. Add the diagonal, and 34 + 8 = 42 zero cells. The audit closes: 22 + 42 = 64.',
      },
    ],
    result: 'Every one of the 64 cells is accounted: 22 non-zero (2 × 11), 42 zero (34 off-diagonal plus the 8-cell empty diagonal), and 22 + 42 = 64. The audit also fixes the pairing arithmetic the examiner reuses: 28 possible pairs, 11 tracked, 17 trackless.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The square is the map’s whole ledger — waste included',
    text: 'The matrix does not store the tracks themselves. It stores the answer to “is there a track between i and j?” for every ordered pair, all at once. That completeness is its power. No question about any pair can surprise it, because every pair already owns its cell. And that completeness is also its bill: the 42 zeros are stored as faithfully as the 22 ones, and the square would hold 64 cells even if every track were severed tonight. In the square, position is meaning. The pair (Ekveera, Ghodegoan) owns its cell whether or not a track runs there, and reading that one cell answers the question without walking anything at all. The final section prices exactly this power — the edge query, answered in one read, failure-proof. The space section prices exactly this bill.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. One track, two cells — the ring’s closing track, stored twice',
    steps: [
      'Take the track the ring of five owns as its closing move: Ambavane–Fagane. The walk Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane ends by riding it home.',
      'So, its life inside the matrix: BUILD-MATRIX meets it in the register and writes two cells — (A, F) and (F, A). The first sits at the row-major address 0 × 8 + 5 = 5. The second sits at 5 × 8 + 0 = 40.',
      'Now, the honest question: why two? Because the square looks directed while the map is not. Cell (A, F) answers “asked at Ambavane, is Fagane one hop away?” And cell (F, A) answers the same question asked at Fagane. One track, two questions, two cells.',
      'Check the census: neither cell could be spared. Drop one, and its question becomes unreadable in one step. Keep one and derive the other, and you are leaning on the symmetry M[i][j] = M[j][i] — which is exactly the doubling, stored honestly rather than assumed.',
      'Hence the 22: eleven tracks × two cells each. It is the same 2E the handshake counted as degrees — now counted as a storage census.',
    ],
    answer: 'The track Ambavane–Fagane lives at (A, F) and (F, A) — addresses 5 and 40 — one track, two cells; eleven such tracks give the square its 22 non-zero cells.',
  },

  {
    kind: 'para',
    text: 'The square now stands: complete, symmetric, 64 cells. 22 of them carry information the map has, and 42 carry information the map has not. Both kinds are answers — that is why the zeros are stored at all. But the square is not the only shape. It is not even the shape the rest of this chapter will ride. The same register can be stored without ever naming a trackless pair. No zero anywhere. No cell for any pair that lacks a track. That storage is the list, and it is chapter 3’s craft from the first pointer to the last null tail.',
  },
]

/* Seat 8.2 — “Representations: Matrix versus List”. Part B: the MIDDLE
   third — THE LIST (pin B02: the adjacency list’s 22 entries, 11 tracks
   × 2 directions, the undirected storage doubled and named honestly —
   Ambavane’s [Bhorgiri, Cheladi, Fagane] and the rest of the census,
   chapter 3’s pointer craft riding, the alphabetical order convention
   that 8.3’s walks read) and THE SPACE PRICE (pin B03: the dense
   matrix V² = 64 cells whatever the tracks against the sparse list’s
   V + 2E = 30 — 22 entries riding the register; the sparse maintenance
   map’s census 22 against 64; the dense counterfactual’s 28 tracks,
   56 non-zero cells and the tie 8 + 56 = 64, the matrix’s zeros become
   honest structure). */

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'The adjacency list — chapter 3’s pointer craft rides again' },

  {
    kind: 'para',
    text: 'The other storage begins from the other side of the question. The square answers “which pairs?” by position. The list answers “who stands next to me?” by naming — and it never names a neighbour that does not exist. Build it with me. Picture each station master keeping his own little list of the stations he can reach in one hop. Make an array of V = 8 heads, one per station, in the same fixed alphabetical order as the square’s rows. Each head owns a linked chain, and the chain’s nodes name, one node per entry, every station joined to it by a track. Ambavane’s head owns the chain Bhorgiri → Cheladi → Fagane. Bhorgiri’s owns Ambavane → Dhamane. Hadshi’s owns Cheladi → Ghodegoan. This is chapter 3’s pointer craft exactly — the same node, the same next arrow, the same null tail — now doing graph work. The chains ARE the map’s adjacency, stored as “reachable from here”. Not one cell anywhere is spent on a pair that lacks a track.',
  },

  {
    kind: 'para',
    text: 'Before anything else, the doubling must be named, because it is the list’s signature fact: an undirected graph’s list stores every track twice. The track Ambavane–Fagane lives as the node Fagane in Ambavane’s chain. It also lives as the node Ambavane in Fagane’s chain. Eleven tracks × two directions each = 22 entries — the undirected storage doubled, and named honestly. Here is the full census, head by head. Ambavane’s chain holds 3 entries. Bhorgiri’s holds 2. Cheladi’s holds 3, Dhamane’s 3, Ekveera’s 3, Fagane’s 3, Ghodegoan’s 3, Hadshi’s 2. The sum is 22 = 2 × 11 — the handshake lemma again, now a chain-length census. And the order inside each chain is alphabetical. That is the convention this chapter fixes. Any order is a legal list, but the fixed convention is what makes the censuses reproducible. Lesson 8.3’s breadth-first walk from Ambavane meets the neighbours as Bhorgiri, Cheladi, Fagane precisely because that is this chain’s order. The whole traversal discipline is reproducible off the page for exactly that reason.',
  },

  {
    kind: 'figure',
    caption: 'The adjacency list of the maintenance map: eight head boxes — one per station, in the fixed order — each owning the linked chain of its neighbours, drawn with chapter 3’s pointer craft: node, arrow, null tail. The length chips read 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the degree census — and the entries total 22 = 11 tracks × 2 directions, the undirected doubling the panel names honestly.',
    svg: ds82ListSvg(),
  },

  {
    kind: 'table',
    caption: 'The list census: every head, its chain of neighbours in the chapter’s alphabetical order, and its length. The lengths are the degree census; their sum is 22 = 2 × 11 — the same handshake the square’s rows counted.',
    head: ['Head (station)', 'Its chain of neighbours', 'Length — the degree'],
    rows: [
      ['Ambavane', 'Bhorgiri → Cheladi → Fagane', '3'],
      ['Bhorgiri', 'Ambavane → Dhamane', '2'],
      ['Cheladi', 'Ambavane → Ekveera → Hadshi', '3'],
      ['Dhamane', 'Bhorgiri → Ekveera → Ghodegoan', '3'],
      ['Ekveera', 'Cheladi → Dhamane → Fagane', '3'],
      ['Fagane', 'Ambavane → Ekveera → Ghodegoan', '3'],
      ['Ghodegoan', 'Dhamane → Fagane → Hadshi', '3'],
      ['Hadshi', 'Cheladi → Ghodegoan', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Two censuses, one register. The square’s row sums and the chains’ lengths are the same eight numbers — 3, 2, 3, 3, 3, 3, 3, 2. Why? Both count the same incidences: the station-touches-a-track pairs of lesson 8.1’s handshake plate. The square counts them in cells. The list counts them in nodes. Neither can disagree with the other without disagreeing with the map. What differs is access — how you reach the number you want. In the square, Ambavane’s degree is stored nowhere. It must be walked out of the row, eight cells read one after another. In the list, the degree IS the chain’s length — the count lives at the head, one read away, the way a length lives at the head of chapter 3’s lists. That single difference is one of the two query prices of the final section. Hold the contrast now, in one sentence: the square stores pairs and leaves degrees to be computed; the list stores neighbours and gives degrees away.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-LIST — the register written into the chains',
    lines: [
      { code: 'BUILD-LIST(V, E)', note: 'the same register, the other geometry' },
      { code: '  Adj[0..V-1] ← empty head, length 0', note: 'eight heads born empty — nothing paid ahead of the tracks' },
      { code: '  for each track {u, v} in E:', note: 'the register read once, as in the square’s build' },
      { code: '    insert v at the head of Adj[u]', note: 'one node, one pointer write — chapter 3’s head insert' },
      { code: '    insert u at the head of Adj[v]', note: 'the same track’s second home — the doubling, honest' },
      { code: '  return Adj', note: '8 heads · 22 entries · no cell ever names a trackless pair' },
    ],
    note: 'Head-insertion lands each newcomer at the chain’s front, so the arrival order is reversed inside the chain; the chapter’s alphabetical convention is one ordering pass away — the price of censuses that reproduce, and lesson 8.3’s walks ride the result.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Dhamane’s chain, built one entry at a time',
    steps: [
      'Take Dhamane’s head, born empty. Walk the register for tracks touching Dhamane: it names three — Bhorgiri–Dhamane, Dhamane–Ekveera, Dhamane–Ghodegoan.',
      'So, the entries, in the chapter’s order: Bhorgiri, from the track Bhorgiri–Dhamane; Ekveera, from Dhamane–Ekveera; Ghodegoan, from Dhamane–Ghodegoan. Three nodes, each a name and a pointer, threaded onto one chain: Bhorgiri → Ekveera → Ghodegoan → ∅.',
      'Now, the mirrors: each entry has a twin. Dhamane’s node sits in Bhorgiri’s chain, in Ekveera’s chain, and in Ghodegoan’s chain. Dhamane’s three tracks contribute six entries in all: three here, three at their far ends.',
      'Check the length: 3 entries = Dhamane’s degree 3. The census’s number is now read as a chain length rather than a row sum — the same number the square’s row D walked eight cells to compute.',
      'Hence the arithmetic either way: Dhamane contributes 3 to the entry census, and the eight stations’ contributions sum to 22 = 2 × 11. Every track has been counted at both its ends — exactly what the handshake demands of any honest storage.',
    ],
    answer: 'Dhamane’s chain reads Bhorgiri → Ekveera → Ghodegoan — three entries, Dhamane’s degree 3 — and its three tracks contribute six entries in all: three on this chain, three on the chains of their far ends.',
  },

  {
    kind: 'para',
    text: 'Where does chapter 3’s craft live on, concretely? The head array is contiguous — chapter 2 again — so reaching station u’s chain is one indexed read, the same arithmetic the square used to find a cell. But the chains themselves are nodes joined by pointers, and the nodes live wherever the allocator pleased. A chain is not a row of adjacent cells. It is a trail of reads, one pointer-hop at a time — exactly the trade chapter 3 priced between arrays and linked lists. The verbs price out accordingly. A new track after the monsoon repairs is two head-inserts on the list — O(1) each, no walking — against two cell-writes on the square, also O(1). Insertion is a tie. Severing a track is different: the flood of lesson 8.4 will sever four. On the list, each sever is two walks, O(deg) each, to find and unlink the node. On the square it is two plain cell-writes. Deletion favours the square. And enumeration — naming every neighbour of u, the verb the traversals ride — walks the chain in deg(u) reads, against the square’s full V = 8 row scan. Enumeration favours the list, and lesson 8.3 is built on that verb.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doubling is the design, not a mistake',
    text: 'A directed one-way system would store each track once — 11 entries for this map. The undirected map stores 22. Why? Every track must be findable from either end, and each head answers “who stands next to me?” with no one else’s help. Here is the examiner’s version of the trap: “the map holds 11 tracks, so the list holds 11 entries.” No — it holds 22, the same 2E the handshake counts on the degree plate. The doubling also prices the space census honestly, before the next section states it: 2E entries plus the V heads — 22 + 8 = 30 on this map — against the square’s fixed 64. And when the flood severs a track, both of its entries must go: one unlink per end, or the storage stops agreeing with the register.',
  },

  { kind: 'heading', text: 'The space price — 64 cells against 22 entries' },

  {
    kind: 'para',
    text: 'Now price the two storages as memory. The first honest observation is the asymmetry: the two prices depend on different things. Think of two storerooms. One is sized by the stations alone. The other grows only when a new track is laid. The square’s price is V² = 64 cells. Full stop. There is no dependence on the register at all. The station count alone sizes it: the square exists because the 8 stations exist. It would hold its 64 cells if the register were empty. It would hold them with the current 11 tracks. It would hold them with all 28 possible pairs. The tracks decide only which cells read 1. The list’s price is V + 2E = 8 + 22 = 30 — the heads plus the entries — and it rides the register. Sever every track, and the list holds its 8 empty heads and nothing else. Add a track, and the entries grow by two. On the maintenance map the list wins the census before the heads are even charged: 22 entries against 64 cells. With the heads charged, the census reads 30 against 64 — a win of more than half.',
  },

  {
    kind: 'formula',
    name: 'The two space prices',
    latex: '\\text{matrix: } V^2 = 8^2 = 64 \\;\\text{cells} \\qquad \\text{list: } V + 2E = 8 + 22 = 30 \\;\\text{heads and entries}',
    note: 'The matrix’s price is the square of the station count. The list’s price rides the register. The chapter counts cells and entries, and it names its units: a matrix cell is one bit; a list entry is a reference and a pointer — heavier per unit, fewer of them. The census is honest only while its units are named with it.',
  },

  {
    kind: 'derivation',
    title: 'Why the square pays V² whatever the tracks',
    statement: 'The matrix’s storage bill is fixed by V alone, independent of E — and the reason is structural, not implementational.',
    steps: [
      {
        label: 'What a cell is',
        formula: '(i, j) \\;\\text{for every ordered pair}',
        explanation: 'The square must own a cell for every ordered pair of stations. Its one verb is “read the cell (i, j)”, so the answer must have an address — whether or not a track runs there.',
      },
      {
        label: 'Count the pairs',
        formula: 'V^2 = 8 \\times 8 = 64',
        explanation: 'Eight stations in the fixed order give 8 × 8 = 64 ordered pairs. That is 64 cells — the bill in full, decided the moment the station list is fixed.',
      },
      {
        label: 'The tracks only paint',
        formula: '22 + 42 = 64',
        explanation: 'The register decides which cells read 1 — 22 of them. But painting a cell costs nothing beside owning it: the 42 zeros are stored exactly like the 22 ones, and emptying a cell does not unpay it.',
      },
      {
        label: 'The list’s contrast',
        formula: 'V + 2E = 30',
        explanation: 'The list owns only what exists: 8 heads, because 8 stations exist; 22 entries, because 11 tracks × 2 directions exist. Trackless pairs are simply absent — never stored, never paid for.',
      },
    ],
    result: 'The square pays V² = 64 whatever the register holds; the list pays V + 2E = 30, growing and shrinking with the tracks. On the maintenance map the difference is the census of waste: 42 cells the map never uses, against a storage that skipped them all.',
  },

  {
    kind: 'table',
    caption: 'The space census on the maintenance map. The matrix’s 64 cells are decided by the 8 stations alone; the list’s 30 ride the 11 tracks. The map tracks 11 of the 28 possible pairs — the sparse regime, where the list’s win is largest.',
    head: ['Storage', 'What is stored', 'The price on this map', 'What the price depends on'],
    rows: [
      ['The adjacency matrix', 'every ordered pair of stations — 64 cells: 22 ones, 42 zeros, the diagonal empty', '64 cells', 'V alone — 8²'],
      ['The adjacency list', 'the heads and the neighbour entries — 8 heads, 22 entries, nothing for trackless pairs', '30 (22 in entries alone)', 'V and E — 8 + 2E'],
    ],
  },

  {
    kind: 'para',
    text: 'The honest engineer immediately asks the counterfactual: what if the map were dense? Picture it. The valley doubles its fleet and tracks every possible pair — C(8, 2) = 8 × 7 / 2 = 28 tracks. The busiest possible register: every station joined to every other. The square would then carry 56 non-zero cells — 2 × 28 — and only its 8 diagonal cells would read 0. That is the empty diagonal: honest structure, the only zeros left in the square, saying truthfully that no station tracks to itself. The list’s entries would rise to 2E = 56, and with its 8 heads the census would read 8 + 56 = 64 — the tie, exact to the cell. So the list’s win on the maintenance map — 30 against 64 — was never a law about lists. It was a fact about this map’s sparsity: the 11 of 28 possible pairs it actually tracks. As the register fills toward the maximum, the two storages converge. The square’s completeness stops looking like waste. When nearly every pair is tracked, nearly every cell is answering a real question — and the zeros that remain are the diagonal’s honest “no self-tracks”.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: '“The list is smaller” — true on this map, not a law',
    text: 'The standing error is to memorise “lists are smaller” as if it were the representation’s definition. It is not. The honest law has two clauses. Clause one: in the census of units, the list never loses. A simple network can hold at most C(V, 2) tracks, so V + 2E can never exceed V + 2 × C(V, 2) = V². On eight stations that reads 8 + 56 = 64 = 8² — the exact tie of the dense counterfactual. Clause two: in real memory, the units are not equal. A matrix cell is a single bit, while a list entry is a reference and a pointer — a machine word or two of storage apiece. So the dense square’s 64 light cells and the dense list’s 56 heavy entries are not the same purchase, and the hardware census can favour the square well before the counting tie. Say what you mean. The list wins on sparse maps because the entries are few. The square wins on dense maps because its cells are light and all of them work. “Smaller” is a census with named units, not a birthright.',
  },

  {
    kind: 'para',
    text: 'Space, though, is only half the bill. On the sparse maintenance map it is even the less interesting half, because the list’s win there is comfortable and uncontested. The contested ground is the queries. The two storages answer the network’s two standing questions at prices that point in opposite directions. And the two maintenance verbs — inserting a track, severing one — price differently as well. So which storage should the valley’s desk choose? That depends entirely on which questions the desk asks more often. Pricing the questions, one read at a time, is the business of the final section.',
  },
]

/* Seat 8.2 — “Representations: Matrix versus List”. Part C: the LAST
   third — THE QUERIES PRICED (pins B04, B05: the edge query — the
   matrix’s one-cell read O(1), failure-proof, against the list’s chain
   walk O(deg), the failed query Ekveera–Ghodegoan paying the full
   degree 3; the degree query — the list’s one-read length O(1) against
   the matrix’s 8-cell row walk with 3 hits), the CHOICE TABLE on one
   plate (pin B06) and the door to lesson 8.3’s traversals — plus the
   quiz (pinned key [1, 3, 0, 4, 0]) and the exercises (7 questions
   across L1/L2/L3) with the two SOLUTION builders from part A:
   ds82SpacePriceSvg() (the 64-vs-22 census) and ds82QuerySvg() (the
   two queries priced). */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'The queries priced — one cell read against one walk' },

  {
    kind: 'para',
    text: 'Two questions dominate the desk’s day, and every network application asks them at scale. The first is the edge query — “is there a track u–v?” — the membership question. The parcels desk asks it before routing anything anywhere. It is also the first question any algorithm touching the network asks. The second is the degree query — “how many tracks touch u?” — the counting question. The maintenance planner asks it before sending crews. Any algorithm that budgets work by station asks it as well. Price both questions under both storages, and the choice stops being taste and becomes arithmetic. Four numbers, two winners, one plate.',
  },

  {
    kind: 'para',
    text: 'Under the square, the edge query is one read. Ask it: “Is there a track Ambavane–Fagane?” The machine computes the address 0 × 8 + 5, fetches cell (A, F), and reads 1. Yes — one arithmetic, one fetch, O(1). The failure case prices identically, and this is the square’s quiet strength. Ask “is there a track Ekveera–Ghodegoan?” The machine reads cell (E, G), finds 0, and answers no in the same single read. The square cannot be made to walk, because the answer’s address exists before the question is asked — whatever the answer turns out to be. Under the list, the same query is a walk. Ambavane’s chain is read node by node. Bhorgiri — not Fagane. Cheladi — not Fagane. Fagane — yes, on the third read: O(deg(A)) = 3. And the failure case prices the walk’s worst. Ekveera’s chain holds Cheladi, Dhamane and Fagane. All three are read. None is Ghodegoan. Only the null tail can say no. A failed membership query always pays the full degree — every entry, every time.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. “Is there a track Ambavane–Fagane?” — the price both ways',
    steps: [
      'Take the query as the parcels desk asks it, and price the square first. The address of (A, F) is 0 × 8 + 5 = 5 — one multiply, one add.',
      'So, the read: cell 5 of the row-major line holds 1. The answer is yes, in one fetch, O(1). The mirror (F, A) at address 40 was never needed, because the question was asked at Ambavane.',
      'Now, the same query under the list. Ambavane’s head is read, and the chain is walked: Bhorgiri, read, not Fagane (1); Cheladi, read, not Fagane (2); Fagane, read — yes (3).',
      'Check the count: three node reads against one cell read — O(deg(A)) = 3 against O(1). The walk could only have been longer for a station of higher degree. On this map the maximum degree is 3, so three reads is the worst the list can pay.',
      'Hence the first price of the choice plate: the edge query belongs to the square — one cell, found or not. The list pays its own degree for every membership question, and would pay it even to answer yes.',
    ],
    answer: 'The square answers in one read — cell (A, F) = 1, O(1); the list walks Ambavane’s three entries — Bhorgiri, Cheladi, Fagane — and answers yes on the third read, O(deg(A)) = 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The failed query — Ekveera–Ghodegoan pays the full degree',
    steps: [
      'Take the negative question. No track joins Ekveera and Ghodegoan. The two stations sit two hops apart through Dhamane — Ekveera → Dhamane → Ghodegoan — but no single track runs between them.',
      'So, the square prices it. The cell (E, G) sits at the address 4 × 8 + 6 = 38. One fetch reads 0, and the answer is no. The failure cost exactly what a success would have cost: one read.',
      'Now, the list prices it. Ekveera’s chain is walked: Cheladi, read, not Ghodegoan (1); Dhamane, read, not Ghodegoan (2); Fagane, read, not Ghodegoan (3); the null tail, read — no.',
      'Check the arithmetic of the failure: all 3 entries read — the full degree, deg(Ekveera) = 3 — because nothing but the tail can end the walk. A failed membership query cannot stop early, ever.',
      'Hence the honest asymmetry. The square’s O(1) is failure-proof: the cell’s address never depended on the answer. The list’s failure is its worst case — the degree paid in full. On this map that is 3 reads against 1. On a hub of degree d it is d against 1, the price the walk cannot refuse.',
    ],
    answer: 'The failed query costs the square one read — cell (E, G) = 0, O(1) — and the list its full degree: all three of Ekveera’s entries read before the null tail can say no.',
  },

  {
    kind: 'algorithm',
    title: 'THE TWO QUERIES UNDER BOTH STORAGES — four verbs, four prices',
    lines: [
      { code: 'EDGE-MATRIX(M, u, v): return M[u][v]', note: 'one address, one fetch — O(1), found or not' },
      { code: 'EDGE-LIST(Adj, u, v):', note: 'the walk — the list’s only way to membership' },
      { code: '  x ← Adj[u].head', note: 'Bhorgiri’s node first, for Ambavane’s query' },
      { code: '  while x ≠ NIL and x.neighbour ≠ v:', note: 'read, mismatch, hop — the pointer craft of chapter 3' },
      { code: '    x ← x.next', note: 'Cheladi, then Fagane — three reads when v is Fagane' },
      { code: '  return x ≠ NIL', note: 'the tail is the only “no” — a failure pays the full degree' },
      { code: 'DEG-MATRIX(M, u): count ← 0', note: 'no cell holds the degree — it must be computed' },
      { code: '  for j in 0..V-1: count ← count + M[u][j]', note: 'the row walk — 8 cells read, 3 hits, O(V)' },
      { code: 'DEG-LIST(Adj, u): return Adj[u].length', note: 'the count IS the length — one read at the head, O(1)' },
    ],
    note: 'The four prices on one plate: the square owns membership — one cell either way; the list owns the degree — its length field. A bare chain with no length field still answers the degree in O(deg(u)) reads, under the square’s O(V) on this map, but the census keeps the field and the O(1).',
  },

  {
    kind: 'para',
    text: 'The degree query reverses the ownership. Under the list, the count IS the length. The desk reads Ambavane’s head, and the length field answers 3 — one read, O(1), with the chain itself never entered. Under the square, no cell holds the degree. Why? The square stores pairs, not counts. The degree is the row’s sum, and summing means reading. The count is hiding in the row, and reading is the only way to find it. Ambavane’s row is scanned cell by cell — (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0. Eight cells read, three hits counted, O(V). The census is exact on this map: 1 read against 8. And the square’s bill grows with the station count — V reads for every degree question, on any map whatever — while the list’s stays at one read whatever the map.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. Ambavane’s degree — the price both ways',
    steps: [
      'Take the counting question, and price the list first. The desk reads Ambavane’s head, and the length field answers 3 — one read, O(1). The chain of Bhorgiri, Cheladi and Fagane is never entered.',
      'So, the square’s turn. No cell holds the answer — the degree is the row sum. So the desk reads row A cell by cell: (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0.',
      'Now, the count: eight cells read, three 1s found. It is the census’s degree 3 — but paid in 8 reads, O(V).',
      'Check the contrast at the map’s quietest station. Hadshi’s degree 2 costs the list the same single read of its length field. It costs the square the same 8-cell scan of row H. The square’s degree bill is V reads whatever the degree; the list’s is one read whatever the degree.',
      'Hence the second price of the choice plate: the degree query belongs to the list, and it is not a close call. The square computes what the list stores.',
    ],
    answer: 'The list answers 3 in one read — the length IS the degree; the square reads all eight cells of row A and counts 3 hits — one read against eight, O(1) against O(V).',
  },

  {
    kind: 'table',
    caption: 'The choice plate: the census of prices on the maintenance map. The square owns the membership question; the list owns the degree and the neighbourhood; the traversal door — the verb lesson 8.3 rides — prices the whole map at O(V + E) on the list against O(V²) on the square.',
    head: ['The verb', 'The adjacency matrix', 'The adjacency list'],
    rows: [
      ['Space', 'V² = 64 cells, whatever the tracks', 'V + 2E = 30 — 22 entries + 8 heads'],
      ['The edge query (“track u–v?”)', 'one cell read — O(1), failure-proof', 'the chain walk — O(deg(u)); a failure pays the full degree'],
      ['The degree query (“tracks touching u?”)', 'the row walk — O(V): 8 cells read for 3 hits', 'the length at the head — O(1): the count IS the length'],
      ['Enumerating u’s neighbours', 'scan the row — O(V) per station', 'walk the chain — O(deg(u)) reads'],
      ['The traversal door (8.3)', 'every enumeration is V cells — O(V²) over the map', 'every entry once — O(V + E): 8 + 11 = 19 touches'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate the way a desk reads it — by workload, not by taste. Ask one question first: what does this desk do all day? A membership-heavy desk buys the square. It routes parcels, and every label asks “track u–v?” before anything else. It buys the square even on the sparse map, because the O(1) edge test does not care how empty the register is. A walk-heavy desk buys the list. It plans inspection rounds that name neighbourhood after neighbourhood, and every enumeration walks deg(u) entries against the square’s full row of V. And the traversal door settles the chapter’s own choice. The walks of lesson 8.3 live on the lists, where the whole map is enumerated in V + E = 19 touches. On the square, the same reach would cost V² = 64 cell scans. So the maintenance desk — sparse map, walk-dominated work — chooses the list. A dense parcel hub with a membership-heavy day would choose the square. Neither choice is a law, and the plate is the reason.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the representation census',
    text: 'The Section 4 register carries this whole lesson as standing families, and every member is census arithmetic. The cell census: an undirected network’s matrix holds twice the register in non-zero cells — 22 non-zero means 11 tracks — and a diagonal 1 means a self-track. This map’s diagonal is empty: none exist. The space census: V² against V + 2E. Know both prices, and know which variable each depends on. The dense tie V + 2 × C(V, 2) = V² is a favourite, and on 8 stations it reads 8 + 56 = 64. The query census: which storage answers the edge test in O(1)? The matrix. Which answers the degree in O(1)? The list, at its head. Swapping the two owners is the standing trap. The traversal census: a walk over the list costs O(V + E); over the square, O(V²). Price the storage before choosing the algorithm. And the after-state census: a severed track is two cell-writes on the square, two unlinks on the list — the flood family of lesson 8.4, priced here.',
  },

  { kind: 'heading', text: 'The choice — and the door to the walks' },

  {
    kind: 'para',
    text: 'The lesson’s censuses assemble into one paragraph. The same register of 8 stations and 11 tracks stores twice. Once as a 64-cell square: 22 ones, 42 zeros, the diagonal empty. Once as 8 chains holding 22 entries — the undirected doubling, named honestly. The space census: 64 cells whatever the tracks, against 30 heads-and-entries riding the tracks. That is the list’s win on the sparse map, and the exact tie on the dense one: 8 + 56 = 64. The query census: the square’s one-cell edge test, failure-proof; the list’s one-read degree — the count IS the length; enumeration walking the chain while the square scans its row. Neither storage wins outright. Each owns one verb and rents the other, and the engineering choice is a workload question the plate prices. One honest footnote completes the picture. A third storage exists between the two: an adjacency set per row — chapter 7’s hash, answering membership without the square’s space. The trade it makes is exactly this lesson’s trade, priced on the same two queries. The chapter prices the two canonical storages and leaves the hybrid as a named door.',
  },

  {
    kind: 'para',
    text: 'The chapter’s road runs on from here along the list. Lesson 8.3 asks the walk question — reach, and in what order. Its two disciplines read exactly the chains of this lesson, in exactly their alphabetical order. The queue’s breadth-first frontier and the stack’s depth-first dive both enumerate neighbours by walking the lists. That is why the whole traversal prices at O(V + E): every head read once, every entry walked once — 19 touches on this map. The square would pay V² = 64 cell scans for the same reachability. Lesson 8.4 asks the resilience question: which islands stand after the monsoon severs the four cross-zone tracks? Its union-find needs no storage beyond the register itself. But its after-state is priced by this lesson’s arithmetic. The severing is two unlinks per track on the list, two cell-writes on the square. And the survivors’ census — 14 non-zero cells, 50 zeros, 14 entries — is this lesson’s audit run on the flood. Beyond the book, the Algorithms shelf’s graph families — the spanning-tree ride on the union-find, the shortest-path ride on the priority queue of 6.3 — all begin by assuming one of this lesson’s two storages underneath. The representation is the first engineering decision every graph algorithm inherits. And now it has a price tag.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine builds the maintenance map’s adjacency matrix. What is the square’s honest census?',
        options: [
          '64 cells, 11 non-zero — one cell per track, the square storing the register once over.',
          '64 cells, 22 non-zero — each of the 11 tracks writes its symmetric pair of 1s, 2 × 11 in all — and the other 42 cells read 0, with the 8 diagonal cells empty because no station tracks to itself.',
          '64 cells, 42 non-zero — the zeros are the rare exception on this sparse map.',
          '64 cells, 56 non-zero — every off-diagonal pair of stations shares a track on the maintenance map.',
          '64 cells, 28 non-zero — one cell for each unordered pair of stations that shares a track.',
        ],
        answer: 1,
        explain:
          'Option 1 is the engine’s census: 8 × 8 = 64 cells; the register’s 11 tracks each write two cells — (u, v) and (v, u) — giving 22 non-zero, the symmetric pairs; the remaining 42 cells read 0; and the diagonal’s 8 cells are empty, because the map holds no self-tracks. Option 0 stores the register once — the doubling error. An undirected graph’s square writes each track twice, which is why the census is 22, not 11. Option 2 swaps the roles: 42 is the zero count. The non-zero cells are the rare ones on this sparse map, and there are 22 of them. Option 3 quotes the dense counterfactual: 56 non-zero is what every-pair-tracked would write (2 × 28); this map tracks 11 of the 28 possible pairs. Option 4 counts unordered pairs — 28 is the number of possible pairs, and 11 of them are tracked — but the square owns a cell for every ordered pair, and a tracked pair occupies two cells, not one.',
      },
      {
        q: 'The space census on the maintenance map: in the chapter’s counting of cells and entries, what do the two storages pay?',
        options: [
          'The matrix pays 11 cells — one per track — and the list pays 22 entries: the list loses.',
          'Both pay the same — the matrix’s 64 cells and the list’s total balance exactly on this map.',
          'The matrix pays only its 22 non-zero cells — the 42 zeros are not stored, since a 0 is the absence of a track and absences are free.',
          'The matrix pays 64 cells whatever the tracks; the list pays 2E = 22 entries — 30 with its 8 heads — so the list wins the sparse map’s census.',
          'The matrix pays 64 cells and the list pays 8 entries — one per station head, the chains being free.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: the square is sized by the station count alone — 8² = 64, stored in full, zeros included — while the list rides the register: 2E = 22 entries plus the V = 8 heads, 30 in all. On a map tracking only 11 of 28 possible pairs, 30 against 64 is the sparse win. Option 0 shrinks the square to one cell per track. The square never stores a register “once over” — every ordered pair owns a cell, whether or not a track runs there. Option 1 awards the dense tie to the sparse map: 30 equals 64 only when every pair is tracked, 2E = 56 and 8 + 56 = 64. Option 2 is the classic “zeros are free” error. A cell reading 0 is stored exactly like a cell reading 1, and the square’s price is 64 cells, not 22. Option 4 forgets the cargo: the heads are only the starting points, and the 22 neighbour entries are the list’s actual freight — the doubling the handshake counts.',
      },
      {
        q: 'The parcels desk asks the edge query: “is there a track Ambavane–Fagane?” How does each storage answer, and at what price?',
        options: [
          'The matrix computes the address of (A, F) — 0 × 8 + 5 — and reads 1 in a single fetch, O(1); the list walks Ambavane’s chain — Bhorgiri (read 1), Cheladi (read 2), Fagane (read 3, yes) — paying O(deg(A)) = 3 reads.',
          'The matrix walks row A cell by cell until Fagane’s column appears, O(V); the list reads the length field at Ambavane’s head, O(1).',
          'Both answer in O(1): the matrix by its one cell, the list by the head’s length field — the count answers membership too.',
          'The matrix must read the symmetric pair (A, F) and (F, A) before answering — two reads — while the list finds Fagane at Ambavane’s head in one read.',
          'The matrix answers from the row sum — 3 tracks touch Ambavane, so yes — while the list must walk the whole register of 11 tracks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the priced plate: the square’s edge test is one arithmetic and one fetch — cell (A, F) = 1, found in O(1). The list’s test is a chain walk: three node reads for Ambavane, O(deg(A)) = 3, with the hit landing on the third read, because the chapter’s chain order is alphabetical. Option 1 swaps the two queries’ owners. The row walk is the degree query’s price on the matrix, and the length field answers counts, never membership. Option 2 awards the list an O(1) it does not own. The length says how many neighbours, never which — membership demands the walk. Option 3 double-fetches: the square reads one cell, and the symmetry guarantees the mirror’s value. Reading both is redundant, not required. Option 4 invents a degree-to-membership inference — knowing Ambavane has 3 tracks says nothing about which 3 — and the list never touches the register; it walks one chain only.',
      },
      {
        q: 'The maintenance planner asks the degree query: “how many tracks touch Ambavane?” Price both storages honestly.',
        options: [
          'Both answer in O(1): the matrix reads a degree field stored beside the row, and the list reads its length field.',
          'The matrix answers in O(1) — the row’s sum is stored with it — while the list must walk its chain to count it, O(deg).',
          'The matrix walks its row of 8 cells and counts 3 hits, O(V); the list must also walk its chain of 3 entries to count them, O(deg) — the query is a tie on this map.',
          'The list answers by walking every other station’s chain to see who names Ambavane — O(V + E) — while the matrix reads one cell.',
          'The list answers by the length at the head — the count IS the length, one read, O(1); the matrix has no degree cell and must walk row A: 8 cells read, 3 hits, O(V).',
        ],
        answer: 4,
        explain:
          'Option 4 is the honest plate: the list stores the count as the chain’s length — one read at the head, O(1) — while the square stores pairs, not degrees, and computes the answer by scanning row A cell by cell: eight reads, three 1s, O(V). Option 0 invents a degree field for the matrix. No such cell exists; the degree is the row’s sum, not a stored value. Option 1 hands the stored field to the wrong storage, and then underprices the list. Even a bare chain without a length field counts itself in deg(u) = 3 reads, never the row’s 8. Option 2 calls it a tie. But 3 reads against 8 is the list’s win even without the length field — and with the field it is 1 against 8. Option 3 prices a census nobody asked for: scanning every chain to count one station’s tracks is O(V + E) work that the head’s length field settles in one read. And the matrix reads one cell only when the question is membership, not counting.',
      },
      {
        q: 'The counterfactual census: suppose the valley tracked every possible pair — the dense map. What does the space census read then?',
        options: [
          '28 tracks — C(8, 2) = 8 × 7 / 2; the square’s 64 cells carry 56 non-zero (2 × 28) with only the 8 diagonal zeros left — honest structure — and the list’s entries rise to 56, so 8 + 56 = 64: the tie.',
          'The list keeps its sparse win: 22 entries against 64 cells — the doubling stays at 2 × 11 whatever the register holds.',
          'The square’s census doubles too: 128 cells for 28 tracks, so the matrix loses the dense map as well.',
          '28 tracks write 28 non-zero cells — one per track — and the list pays 28 entries: a second tie, at 28.',
          'The dense map favours the list more than the sparse one — more entries to store means the list pulls further ahead.',
        ],
        answer: 0,
        explain:
          'Option 0 is the dense census: every pair tracked means C(8, 2) = 28 tracks. The square writes 2 × 28 = 56 non-zero cells, leaving only its empty diagonal — 8 honest zeros, the no-self-track law. The list’s entries rise to 2E = 56, and the head-inclusive census reads 8 + 56 = 64 = 8²: the exact tie, the sparse win gone. Option 1 freezes the sparse numbers — 22 entries is 2 × 11, and the dense register holds 28 tracks, not 11. Option 2 invents a second square. The station count still fixes 64 cells; density paints cells, it does not resize the square. Option 3 makes the doubling error twice over: undirected storage writes 56 entries and 56 non-zero cells, never one per track. Option 4 reverses the census. The list wins by scarcity, and the more of the square the register fills, the less there is to skip — at the maximum the two storages meet at 64.',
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
            q: 'Ambavane’s row and Ambavane’s chain. Write the matrix row A and the list Adj[A] from the register. Read the degree off each. Then name each storage’s price for that counting question.',
            solution: [
              'Take the register’s tracks touching Ambavane: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane — the ring of five’s closing track among them.',
              'So, the row: cells (A, B), (A, C) and (A, F) read 1. The other five — (A, A), (A, D), (A, E), (A, G), (A, H) — read 0. The row is 0 1 1 0 0 1 0 0, with the diagonal cell (A, A) empty because no self-track exists.',
              'Now, the chain: Adj[A] reads Bhorgiri → Cheladi → Fagane, in the chapter’s alphabetical order. Three entries, three nodes of chapter 3’s craft, with the null tail closing the chain.',
              'Check the degree both ways. The row sums to 3 — eight cells read, three hits, O(V). The chain’s length field says 3 in one read, O(1): the count IS the length.',
              'Hence the same number, two prices: the square computes its degree by an 8-cell row walk, and the list stores it as a length. The degree query belongs to the list — and this exercise has walked both bills.',
            ],
            answer: 'Row A is 0 1 1 0 0 1 0 0 and Adj[A] is Bhorgiri → Cheladi → Fagane; the degree is 3 either way — but the square pays an 8-cell row walk, O(V), against the list’s single length read, O(1).',
          },
          {
            q: 'The 64-cell audit. From V = 8 and E = 11 alone, count the square’s non-zero cells, its zero cells, and the trackless pairs. Then verify that the whole census closes.',
            solution: [
              'Take the two inputs the register gives — 8 stations in the fixed order, 11 tracks — plus the map’s two standing laws: no self-tracks, and no parallel tracks.',
              'So, the square: 8 × 8 = 64 cells. Each of the 11 tracks writes its symmetric pair — 2 × 11 = 22 non-zero cells, no more, no fewer.',
              'Now, the zeros: 64 − 22 = 42 in all. The diagonal holds 8 of them (no self-tracks), leaving 34 off-diagonal zeros — 17 trackless pairs at two cells each.',
              'Check the pair arithmetic: C(8, 2) = 8 × 7 / 2 = 28 possible pairs, 11 tracked, so 28 − 11 = 17 trackless. And 8 + 2 × 17 = 42 closes the zero census exactly.',
              'Hence the full audit: 22 non-zero + 42 zero = 64, every cell accounted. Nothing beyond V, E and the map’s two laws was needed to write it.',
            ],
            answer: '22 non-zero (2 × 11), 42 zero (8 diagonal + 2 × 17 trackless), 17 trackless pairs of the 28 possible — and 22 + 42 = 64 closes the audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The failed query, priced twice. The desk asks “is there a track Ekveera–Ghodegoan?” — no such track exists. Price the failure under both storages. Then state the law about failures that the pricing witnesses.',
            solution: [
              'Take the failure under the square first. The address of (E, G) is 4 × 8 + 6 = 38. One fetch reads 0, and the answer is no — at the same price a yes would have cost.',
              'So, the failure under the list. Ekveera’s chain is walked: Cheladi, read, not Ghodegoan; Dhamane, read, not Ghodegoan; Fagane, read, not Ghodegoan — and the null tail ends the walk.',
              'Now, the count: three node reads, deg(Ekveera) = 3 — the full degree, every entry. Only the tail can say no: a failed membership query cannot stop early.',
              'Check the asymmetry the two prices witness. The square’s O(1) is failure-proof: the cell’s address existed before the question was asked, whatever the answer. The list’s failure is its worst case — the degree paid in full.',
              'Hence the law: on this map the failure costs 1 read against 3 — in general, O(1) against O(deg(u)). A membership-heavy desk on a network of high-degree hubs buys the square for exactly this reason.',
            ],
            answer: 'The square pays one read — cell (E, G) = 0 — and the list pays its full degree: Cheladi, Dhamane and Fagane all read before the null tail can say no. Failures are failure-proof only on the square; on the list, a failure always costs deg(u).',
            figures: [
              {
                caption:
                  'The two queries priced for this solution: the edge query — the matrix’s single amber cell (A, F) = 1 against the list’s three-read walk of Ambavane’s chain — and the failed query Ekveera–Ghodegoan, where the matrix still reads one cell while the list walks Ekveera’s full chain of three before the null tail can say no; the degree query closes the plate with the list’s one-read length field against the matrix’s 8-cell row walk.',
                svg: ds82QuerySvg(),
              },
            ],
          },
          {
            q: 'The flood’s after-state, repriced. The monsoon severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — leaving 7. Give the after-state census of both storages: the square’s non-zero and zero cells, and the lists’ new lengths. Then name the one station whose storage never changed at all.',
            solution: [
              'Take the survivors: 11 − 4 = 7 tracks — Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, Cheladi–Hadshi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi.',
              'So, the square’s after-census: each survivor writes its symmetric pair — 2 × 7 = 14 non-zero cells. And 64 − 14 = 50 cells read 0, with the diagonal still empty.',
              'Now, the lists, head by head: Ambavane [Bhorgiri, Cheladi, Fagane] (3); Bhorgiri [Ambavane] (1); Cheladi [Ambavane, Hadshi] (2); Dhamane [Ekveera] (1); Ekveera [Dhamane] (1); Fagane [Ambavane, Ghodegoan] (2); Ghodegoan [Fagane, Hadshi] (2); Hadshi [Cheladi, Ghodegoan] (2).',
              'Check the entry census: 3 + 1 + 2 + 1 + 1 + 2 + 2 + 2 = 14 = 2 × 7 — the handshake on the after-state. The square’s 14 non-zero cells and the list’s 14 entries are the same 14 sightings, one for one.',
              'Hence the unchanged station: Ambavane. None of its three tracks was severed, so its row and its chain read exactly as before the flood, while the other seven stations all shrank. The after-state’s components are lesson 8.4’s business. This exercise prices only the storage, and the storage says 14 and 50.',
            ],
            answer: 'The after-square holds 14 non-zero cells and 50 zeros; the after-lists hold 14 entries with lengths 3, 1, 2, 1, 1, 2, 2, 2; and Ambavane alone is unchanged — all three of its tracks survived the flood.',
          },
          {
            q: 'The space census on one plate. Price the two storages on the maintenance map. Then price them again on the dense counterfactual. And state exactly where the maintenance map sits between the two censuses.',
            solution: [
              'Take the maintenance map’s register: V = 8 stations, E = 11 tracks — 11 of the 28 possible pairs tracked, the sparse regime.',
              'So, the prices on the map: the square pays V² = 64 cells, whatever the register. The list pays V + 2E = 8 + 22 = 30, of which 22 are entries — and 30 against 64 is the list’s win.',
              'Now, the dense counterfactual: every pair tracked means C(8, 2) = 28 tracks. The square still pays 64 — now with 56 non-zero cells and only the 8 diagonal zeros, honest structure. The list pays 8 + 56 = 64: the exact tie.',
              'Check the placement: the maintenance map’s 2E = 22 entries sit far below the dense line’s 56. The register holds 11 of 28 possible pairs, so the list stores 22 of the 56 entries it would carry when full. And the win 30 against 64 narrows by two entries per added track.',
              'Hence the honest sentence: the list wins the space census on this map because this map is sparse — and the win disappears only at the maximum, where both storages read 64.',
            ],
            answer: 'The maintenance map: 64 cells against 30 heads-and-entries, 22 in entries alone; the dense map: 64 against 64 — the tie; the map sits at 11 of 28 possible pairs, 22 of the 56 full-register entries — the sparse regime, and the list’s win is its census.',
            figures: [
              {
                caption:
                  'The space price plate for this solution: the 64-cell square with its 22 blue non-zero cells beside the list’s 8 amber heads and 22 blue entries; the census lines price 30 against 64 on the maintenance map, and the dense counterfactual strip closes the gap to the tie 8 + 56 = 64.',
                svg: ds82SpacePriceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The four queries on one plate. Price these under both storages: the successful edge query Ambavane–Fagane, the failed edge query Ekveera–Ghodegoan, the degree query at Ambavane, and the enumeration of Ambavane’s neighbours. Then say which storage owns which verb — and what the enumeration price decides for lesson 8.3.',
            solution: [
              'Take the four verbs one at a time, with prices from the censuses this lesson printed.',
              'So, the successful edge query: the square reads cell (A, F) = 1 in one fetch, O(1). The list walks Bhorgiri, Cheladi, Fagane — three reads, O(deg(A)) = 3. This one is the square’s verb.',
              'Now, the failed edge query: the square reads cell (E, G) = 0, the same one fetch, O(1) — failure-proof. The list reads Ekveera’s whole chain — Cheladi, Dhamane, Fagane, then the tail — the full degree 3, its worst case.',
              'Check the degree and the enumeration: the degree reads the list’s length field, 3, in one read, O(1), against the square’s row walk — 8 cells, 3 hits, O(V). The enumeration of Ambavane’s neighbours walks the chain’s 3 entries, O(deg), against the square’s 8-cell row scan, O(V). Both are the list’s verbs.',
              'Hence the ownership: the square owns membership — one cell, found or not. The list owns counting and the neighbourhood — the length and the walk. And the enumeration price is why 8.3’s traversals ride the lists: the whole map enumerates in V + E = 19 touches, against the square’s V² = 64 cell scans.',
            ],
            answer: 'Edge query: 1 read on the square against 3 on the list — and the failure prices 1 against the full degree 3; degree query: 1 read on the list against 8 on the square; enumeration: 3 reads on the list against 8 on the square. The square owns membership; the list owns the neighbourhood — and the traversals of 8.3 follow the enumeration to the list.',
          },
          {
            q: 'The examiner’s reverse census. An undirected network on 8 stations has an adjacency matrix with 22 non-zero cells, none on the diagonal. Recover the track count and the trackless-pair count. Verify the handshake from the row sums 3, 2, 3, 3, 3, 3, 3, 2. And price the dense completion: how many non-zero cells the square gains, and what the list’s census would then read.',
            solution: [
              'Take the given matrix: 8 × 8 = 64 cells, 22 non-zero, the diagonal all zero. So every non-zero cell is one half of a symmetric pair, and no self-track exists to complicate the count.',
              'So, the track count: 22 / 2 = 11 tracks. The square stores each undirected track twice, and 2 × 11 = 22 recovers the register from the cells alone.',
              'Now, the trackless pairs: C(8, 2) = 28 possible pairs, 11 tracked, so 17 pairs share no track — 34 off-diagonal zeros. With the 8 diagonal zeros the zero census is 42: 22 + 42 = 64, the audit closed.',
              'Check the handshake: the row sums 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11. The degrees are exactly the row sums; their total is exactly the non-zero census; and one law has now been counted three ways — ends, cells, entries.',
              'Hence the dense completion: tracking the 17 missing pairs adds 2 × 17 = 34 non-zero cells — 56 in all, only the diagonal left zero. The list would carry 2 × 28 = 56 entries, so with its heads the census reads 8 + 56 = 64: the tie, and the examiner’s answer complete.',
            ],
            answer: '11 tracks, 17 trackless pairs (34 off-diagonal zeros plus the 8 diagonal = 42 zeros; 22 + 42 = 64); the row sums verify 22 = 2 × 11; the dense completion adds 34 non-zero cells for 56, and the list reads 8 + 56 = 64 — the tie.',
          },
        ],
      },
    ],
  },
]


export const lesson82: Lesson = {
  id: 'ds-representations-matrix-list',
  number: '8.2',
  title: 'Representations: Matrix versus List',
  concepts: [
          'THE MATRIX: the 8 × 8 adjacency matrix — 64 cells, 22 non-zero, 42 zero, the diagonal empty',
          'THE LIST: the adjacency list — 22 entries, the eight pinned chains, ch.3’s pointer craft riding',
          'THE SPACE PRICE: the dense V² = 64 against the sparse V + 2E = 30 — the list wins on the sparse map',
          'THE QUERIES PRICED: the edge query one cell read against the degree walk; the degree query the list’s length',
          'The choice table: the two storages priced on space and both queries',
  ],
  objectives: [
          'Build the matrix cell by cell: 64 cells, 22 non-zero mirrored pairs',
          'Build the lists entry by entry: the eight pinned chains totalling 22',
          'Price the space: 64 against 30 on the sparse map, the tie on the dense counterfactual',
          'Price the edge query: one cell read against the 3-entry walk',
          'Choose the storage from the workload with the one-plate table',
  ],
  prerequisites: ['ds-graph-idea-vocabulary'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks82a,
    ...blocks82b,
    ...blocks82c,
  ],
}
