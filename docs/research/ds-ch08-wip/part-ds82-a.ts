import type { Block } from '../../../src/data/library/types'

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
  { kind: 'heading', text: 'The representation question — one map, two storages' },

  {
    kind: 'para',
    text: 'Lesson 8.1 closed at the engineering door: the vocabulary was on the table — vertices, edges, degrees, adjacency, components — and the chapter’s first engineering question was waiting behind it. The maintenance map had been drawn and counted: 8 stations, 11 tracks, one component, the degree census summing to 22 = 2 × 11. But a drawing is an argument, not a storage. Paper can hold a picture; a machine cannot finger one. The desk that asks “is there a track Ambavane–Fagane?” at seven in the morning cannot put a fingertip on ink — the network must live in cells that can be read, written and counted, and the way those cells are laid out decides what every future question will cost. Lesson 8.1 even booked the appointment: the empty diagonal of the map’s square-table storage, promised as a fact to be met again. This lesson keeps that appointment.',
  },

  {
    kind: 'para',
    text: 'There are exactly two canonical storages, and nearly all of graph engineering — the traversals of lesson 8.3, the union-find of lesson 8.4, and every ride the Algorithms book takes on them — is written on one or the other. The first is the **adjacency matrix**: a V × V square of cells, one for every ordered pair of stations, holding a 1 where a track runs and a 0 where none does — the maintenance map becomes an 8 × 8 square of 64 cells. The second is the **adjacency list**: one linked chain per station, each chain naming that station’s neighbours one node at a time — the map becomes 8 chains holding 22 entries between them, the pointer craft of chapter 3 riding exactly as it did for the railway’s passenger lists. Neither storage adds anything the map does not already say; each says it in a different geometry, and the geometry sets the bills.',
  },

  {
    kind: 'para',
    text: 'The method is the chapter’s standing method: census first, price second, choose third. First the two storages are built and counted — the square cell by cell, the chains entry by entry — and their censuses are printed side by side. Then the space price: the square pays V² = 64 cells whatever the tracks; the list pays V + 2E = 8 + 22 = 30 and rides the register — a census on which the sparse maintenance map and a dense counterfactual will disagree. Then the two standing queries are priced under both storages, and the choice falls out as arithmetic rather than taste. The verbs the desk actually needs, though, deserve naming before any price is quoted, because prices without verbs are numbers in a vacuum:',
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
      { term: 'adjacency matrix', def: 'The storage that lays the whole graph in a V × V square of cells: entry (i, j) holds 1 when a track joins station i to station j, and 0 when none does. The maintenance map’s matrix is 8 × 8 = 64 cells, 22 of them non-zero, 42 of them zero.' },
      { term: 'adjacency list', def: 'The storage that gives each station a linked chain naming its neighbours: an array of V heads, one per station, each owning the chain of stations joined to it by a track. The maintenance map’s lists hold 22 entries in 8 chains — 11 tracks stored twice, once at each end.' },
      { term: 'symmetric matrix', def: 'A matrix with M[i][j] = M[j][i] for every pair of indices. An undirected graph’s adjacency matrix is always symmetric — one track, two mirrored cells — which is why the map’s 11 tracks write 22 non-zero cells, never 11.' },
      { term: 'the diagonal', def: 'The cells (i, i) of the square, where a row meets its own column. A diagonal cell reads 1 only for a self-track, a track from a station to itself; the maintenance map holds none, so all 8 diagonal cells read 0 — the empty diagonal lesson 8.1 promised.' },
      { term: 'sparse graph', def: 'A graph whose edge count sits far below the maximum: the maintenance map tracks 11 of the 28 possible pairs. On sparse maps the list’s price rides far below the square’s, because the entries are few.' },
      { term: 'dense graph', def: 'A graph whose edge count approaches the maximum C(V, 2) — on 8 stations, 28 tracks, every pair joined. On dense maps the square stops being waste: nearly every cell is answering a real question.' },
      { term: 'edge query', def: 'The membership question “is there a track u–v?”. The matrix answers in one cell read, O(1), whether the answer is yes or no; the list answers by walking u’s chain, O(deg(u)) — and a failure pays the full degree. The query the matrix owns.' },
      { term: 'degree query', def: 'The counting question “how many tracks touch u?”. The list answers by its length — the count IS the length, one read at the head, O(1); the matrix answers by walking u’s row, O(V). The query the list owns.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two storages, stated once',
    text: 'Adjacency matrix: M is a V × V array with M[u][v] = 1 exactly when some track joins u and v, else 0 — for the maintenance map, 64 cells, 22 ones, 42 zeros, the diagonal empty. Adjacency list: Adj is an array of V heads, and Adj[u] is the chain of u’s neighbours in the chapter’s fixed order — 8 heads, 22 entries, the track u–v stored in both Adj[u] and Adj[v]. One map, two geometries: a square that answers “which pairs?” by position, and a bundle of chains that answers “who stands next to me?” by walking.',
  },

  { kind: 'heading', text: 'The adjacency matrix — the whole map in one square' },

  {
    kind: 'para',
    text: 'Build the square honestly, cell by cell. First fix the order: the chapter reads the stations alphabetically — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — and gives them the initials A through H that every census in this chapter reuses. The order is a convention, not a law; any fixed order builds a legal matrix, but a fixed convention makes censuses reproducible, and the alphabetical one is the chapter’s. The square is then 8 rows by 8 columns: 64 cells, one for every ordered pair of stations, and every one of them is born 0. Now walk the register of 11 tracks and write. The track Ambavane–Bhorgiri writes a 1 at (A, B) and a 1 at (B, A) — the symmetric pair. The track Ambavane–Cheladi writes (A, C) and (C, A). And so on through all eleven: each track writes two cells, its mirror image, and no track ever touches the diagonal, because no track joins a station to itself.',
  },

  {
    kind: 'para',
    text: 'The census of the square is three numbers and one law. 64 cells in all — 8 × 8, the whole map and nothing but the map. 22 non-zero — exactly 2 × 11, the symmetric pairs, no more and no fewer. 42 zero — the trackless pairs, stored exactly as faithfully as the tracked ones. And the law: the diagonal, the eight cells (A, A) through (H, H), is empty, because the map holds no self-tracks — no station is its own neighbour, the fact lesson 8.1 defined and left on deposit for exactly this paragraph. The square is also symmetric, M[i][j] = M[j][i] at every position: that symmetry is the matrix’s way of saying the network is undirected — a track from Ambavane to Fagane is a track from Fagane to Ambavane, and the square stores that one fact twice, once in each cell of the pair. Undirectedness is not an afterthought of the storage; it is the storage’s most visible feature.',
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
    text: 'Read any row and lesson 8.1’s degree census falls out for free. Ambavane’s row sums to 3 — the census said degree 3. Bhorgiri’s sums to 2, Hadshi’s to 2, and the six other stations’ rows to 3 apiece; summing all eight row sums gives 22 = 2 × 11, the handshake lemma re-derived from the square: every track wrote two cells, so the square’s ones count the register exactly twice. The matrix also inherits the oldest craft in the book — it is chapter 2’s two-dimensional array, a contiguous line of cells in memory, and any cell (i, j) is reached by one multiply and one add: the row-major address i × 8 + j. The cell (A, F) sits at address 0 × 8 + 5 = 5; its mirror (F, A) at 5 × 8 + 0 = 40; and every such read is one arithmetic and one fetch — the O(1) that the query pricing of this lesson’s final section will call the matrix’s signature.',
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
    title: 'Illustration 1. Ambavane’s row, written cell by cell',
    steps: [
      'Take the square as it is born — 64 zeros, the register of 11 tracks waiting — and write the top row, row A, Ambavane’s row.',
      'So, walk the register for tracks touching Ambavane: it names three — Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, the last of them the ring of five’s closing track.',
      'Now, write the cells: (A, B) ← 1, (A, C) ← 1, (A, F) ← 1 — and the other five cells of the row stay 0: (A, D), (A, E), (A, G), (A, H) because no track runs there, and (A, A) because no self-track exists at all.',
      'Check the row as it reads: 0 1 1 0 0 1 0 0 — three 1s among eight cells, and the column census reads the same three down column A, cell (A, B) mirrored by (B, A) and so on: the symmetry at work.',
      'Hence the row’s sum is 3 — Ambavane’s degree, read off the square with no other information; and the eight rows together sum to 22 = 2 × 11, the handshake stored in a geometry of cells.',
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
        explanation: 'The cells (i, i), one per station — all read 0, because the map holds no self-tracks. The empty diagonal is a stored fact, not an accident of layout.',
      },
      {
        label: 'The off-diagonal',
        formula: '64 - 8 = 56 = 2 \\times 28',
        explanation: 'The remaining cells come in symmetric pairs, one per unordered pair of stations: C(8, 2) = 8 × 7 / 2 = 28 possible pairs, two cells each.',
      },
      {
        label: 'The tracked pairs',
        formula: '2 \\times 11 = 22',
        explanation: 'Eleven tracks, each writing its symmetric pair of 1s — 22 non-zero cells, the census the figure prints in blue.',
      },
      {
        label: 'The trackless pairs',
        formula: '56 - 22 = 34 = 2 \\times 17',
        explanation: 'The off-diagonal zeros: seventeen pairs of stations share no track, two cells each. With the diagonal, 34 + 8 = 42 zero cells — and the audit closes: 22 + 42 = 64.',
      },
    ],
    result: 'Every one of the 64 cells is accounted: 22 non-zero (2 × 11), 42 zero (34 off-diagonal plus the 8-cell empty diagonal), and 22 + 42 = 64. The audit also fixes the pairing arithmetic the examiner reuses: 28 possible pairs, 11 tracked, 17 trackless.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The square is the map’s complete ledger — waste included',
    text: 'The matrix does not store the tracks; it stores the answer to “is there a track between i and j?” for every ordered pair at once. That completeness is its power — no question about any pair can surprise it, because every pair already owns its cell — and its bill: the 42 zeros are stored as faithfully as the 22 ones, and the square would hold 64 cells even if every track were severed tonight. Position is meaning in the square: the pair (Ekveera, Ghodegoan) owns its cell whether or not a track runs there, and reading that one cell answers the question without walking anything at all. The final section prices exactly this power — the edge query the square answers in one read, failure-proof — and the space section prices exactly this bill.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. One track, two cells — the ring’s closing track stored twice',
    steps: [
      'Take the track the ring of five owns as its closing move: Ambavane–Fagane — the walk Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane ends by riding it home.',
      'So, its matrix life: BUILD-MATRIX meets it in the register and writes two cells — (A, F) and (F, A). The first sits at the row-major address 0 × 8 + 5 = 5; the second at 5 × 8 + 0 = 40.',
      'Now, the honest question: why two? Because the square is directed-looking while the map is not — cell (A, F) answers “asked at Ambavane, is Fagane one hop away?” and cell (F, A) answers the same question asked at Fagane. One track, two questions, two cells.',
      'Check the census: neither cell could be spared. Dropping one would leave its question unreadable in one step; keeping one and deriving the other leans on the symmetry M[i][j] = M[j][i] — which is exactly the doubling, stored honestly rather than assumed.',
      'Hence the 22: eleven tracks × two cells each — the same 2E the handshake counted as degrees, now counted as a storage census.',
    ],
    answer: 'The track Ambavane–Fagane lives at (A, F) and (F, A) — addresses 5 and 40 — one track, two cells; eleven such tracks give the square its 22 non-zero cells.',
  },

  {
    kind: 'para',
    text: 'The square now stands: complete, symmetric, 64 cells of which 22 carry information the map has and 42 carry information the map has not — and both kinds are answers, which is why the zeros are stored at all. But the square is not the only geometry, and it is not even the geometry the rest of this chapter will ride. The same register can be stored without ever naming a trackless pair — no zero anywhere, no cell for any pair that lacks a track. That storage is the list, and it is chapter 3’s craft from the first pointer to the last null tail.',
  },
]
