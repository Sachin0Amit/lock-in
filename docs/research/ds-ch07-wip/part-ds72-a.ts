import type { Block } from '../../../src/data/library/types'

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part A: the
   four builders — ds72ChainingSvg() (the seven-slot table with the chains
   drawn as linked lists, Kiran’s worst walk highlighted),
   ds72ProbeLedgerSvg() (the m = 31 probe ledger — linear against double,
   hop by hop, the two averages named), ds72ClusterSvg() (solution — the
   6-cluster drawn with Omkar’s five-probe walk over it) and
   ds72RefusalSvg() (solution — the eighth key probing forever on the full
   seven-slot ring) — plus the FIRST third of the lesson: the collision’s
   two answers named, SEPARATE CHAINING on the seven-slot table (pin B01:
   the worst search walks the chain of 3, the average 1 + α at α = 15/7 ≈
   2.14 — the over-full census tolerated honestly) and THE OPEN-ADDRESSING
   REFUSAL (pin B02: the seventh insert fills the table, the eighth probes
   forever — open addressing demands α < 1). */

/* ------------------------------------------------------------------ */
/* THE CHAINED SEVEN-SLOT TABLE — every slot owns a linked chain       */
/* threaded from its cell (the chapter 3 pointer craft). Slot 0 owns    */
/* Bhaskar → Chinmay → Kiran, slot 2 owns Esha → Harsh → Omkar, slot 6  */
/* owns Farid → Gauri → Indrayani; slots 3 and 5 own pairs, slots 1 and */
/* 4 own lone keys. Kiran’s node is amber — the worst search’s third    */
/* read — and the right panel carries the over-full register:          */
/* α = 15/7 ≈ 2.14, the average 1 + α ≈ 3.14, five of seven slots      */
/* colliding, chaining tolerating α > 1.                               */
/* ------------------------------------------------------------------ */
function ds72ChainingSvg(): string {
  const W = 1000
  const H = 660
  const rows: { slot: number; nodes: string[] }[] = [
    { slot: 0, nodes: ['Bhaskar 41538', 'Chinmay 42189', 'Kiran 47187'] },
    { slot: 1, nodes: ['Mandar 48469'] },
    { slot: 2, nodes: ['Esha 43311', 'Harsh 45264', 'Omkar 49751'] },
    { slot: 3, nodes: ['Divya 42640', 'Jayant 46546'] },
    { slot: 4, nodes: ['Lalita 47828'] },
    { slot: 5, nodes: ['Anaya 41207', 'Niraja 49110'] },
    { slot: 6, nodes: ['Farid 43952', 'Gauri 44603', 'Indrayani 45905'] },
  ]
  const nodeW = 124
  const nodeH = 30
  const slotW = 80
  const rowH = 62

  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'

  let strip = ''
  for (const r of rows) {
    const y0 = 84 + r.slot * rowH
    const long = r.nodes.length === 3
    strip +=
      '<rect x="24" y="' + y0 + '" width="' + slotW + '" height="32" rx="5" fill="#e2e8f0" stroke="' + (long ? '#2563eb' : '#94a3b8') + '" stroke-width="' + (long ? 1.8 : 1.1) + '"/>' +
      '<text x="' + (24 + slotW / 2) + '" y="' + (y0 + 21) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">slot ' + r.slot + '</text>'
    strip += arrow(24 + slotW + 4, 124 - 3, y0 + 16, long ? '#d97706' : '#64748b')
    for (let j = 0; j < r.nodes.length; j++) {
      const x = 124 + j * 138
      const isKiran = r.slot === 0 && j === 2
      strip +=
        '<rect x="' + x + '" y="' + (y0 + 1) + '" width="' + nodeW + '" height="' + nodeH + '" rx="5" fill="' + (isKiran ? '#d97706' : '#e2e8f0') + '" stroke="' + (isKiran ? '#d97706' : '#94a3b8') + '" stroke-width="' + (isKiran ? 1.8 : 1.1) + '"/>' +
        '<text x="' + (x + nodeW / 2) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" font-weight="' + (isKiran ? '700' : '400') + '" fill="' + (isKiran ? '#ffffff' : '#1e293b') + '">' + r.nodes[j] + '</text>'
      if (j < r.nodes.length - 1) strip += arrow(x + nodeW + 3, x + 138 - 3, y0 + 16, long ? '#d97706' : '#64748b')
    }
    const lastRight = 124 + (r.nodes.length - 1) * 138 + nodeW
    strip += '<text x="' + (lastRight + 12) + '" y="' + (y0 + 21) + '" font-size="13" fill="#64748b">∅</text>'
  }

  const census = [
    'slot 0 · length 3 · Bhaskar, Chinmay, Kiran',
    'slot 1 · length 1 · Mandar alone',
    'slot 2 · length 3 · Esha, Harsh, Omkar',
    'slot 3 · length 2 · Divya, Jayant',
    'slot 4 · length 1 · Lalita alone',
    'slot 5 · length 2 · Anaya, Niraja',
    'slot 6 · length 3 · Farid, Gauri, Indrayani',
  ]
  let panel =
    '<rect x="560" y="84" width="424" height="404" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="110" font-size="13" font-weight="700" fill="#1e293b">THE CHAIN CENSUS — 15 PASSENGERS, 7 SLOTS</text>'
  for (let s = 0; s < 7; s++) {
    panel += '<text x="576" y="' + (134 + s * 22) + '" font-size="12" fill="#334155">' + census[s] + '</text>'
  }
  panel +=
    '<line x1="576" y1="290" x2="968" y2="290" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="314" font-size="13" font-weight="700" fill="#d97706">THE OVER-FULL REGISTER</text>' +
    '<text x="576" y="338" font-size="12" fill="#334155">α = n/m = 15/7 ≈ 2.14 — over-full, and legal</text>' +
    '<text x="576" y="360" font-size="12.5" font-weight="700" fill="#1e293b">the average search walks 1 + α ≈ 3.14</text>' +
    '<text x="576" y="382" font-size="12" fill="#334155">the worst search: the chain of 3 — Kiran, third at slot 0</text>' +
    '<text x="576" y="404" font-size="12" font-weight="700" fill="#059669">chaining tolerates α > 1 — the chains live outside</text>' +
    '<text x="576" y="426" font-size="12" fill="#334155">5 of 7 slots collide; slots 1 and 4 hold lone keys</text>' +
    '<text x="576" y="448" font-size="12" fill="#334155">insert: one write at the head — no walk at all</text>'

  const box = (x: number, w: number, title: string, detail: string): string =>
    '<rect x="' + x + '" y="508" width="' + w + '" height="48" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="' + (x + 14) + '" y="528" font-size="12.5" font-weight="700" fill="#1e293b">' + title + '</text>' +
    '<text x="' + (x + 14) + '" y="546" font-size="12" fill="#64748b">' + detail + '</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The seven-slot chained hash table: each slot owns a linked chain threaded from its cell — slot 0 holds Bhaskar, Chinmay and Kiran; slot 2 holds Esha, Harsh and Omkar; slot 6 holds Farid, Gauri and Indrayani; slots 3 and 5 hold pairs; slots 1 and 4 hold lone keys — with Kiran highlighted as the worst search’s third node read, and the census panel naming five of seven slots colliding at α = 15/7 ≈ 2.14 with the average bill 1 + α ≈ 3.14." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The seven-slot chained table — h(k) = k mod 7, fifteen passengers</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Every slot owns a linked chain; the three chains of three set the worst walk at 3 nodes — Kiran, third at slot 0.</text>' +
    strip +
    panel +
    box(24, 296, 'THE HASH — one arithmetic', 'h(k) = k mod 7, computed once') +
    box(336, 300, 'THE WALK — the chain, node by node', 'Kiran’s worst: 3 node reads') +
    box(652, 332, 'THE BILL — 1 + α at α = 15/7', 'the average ≈ 3.14 · the worst 4') +
    arrow(322, 334, 532, '#64748b') +
    arrow(638, 650, 532, '#64748b') +
    '<text x="24" y="590" font-size="12" fill="#334155">Insertion hangs the newcomer at the chain’s head — one write, no walk; deletion unlinks the node and the chain closes around the gap.</text>' +
    '<text x="24" y="612" font-size="12" fill="#334155">Every slot owns at least one passenger — the table is fully used at α = 2.14, which no probed table could be.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE m = 31 PROBE LEDGER — the fifteen passengers in arrival order,  */
/* the linear walk (home + i) mod 31 hop by hop against the double     */
/* walk with its own step h₂(k) = 1 + (k mod 30); probe chips in blue   */
/* (linear) and emerald (double); Omkar’s five-probe wrap in warning   */
/* red; the two censuses named below — 30 probes, average 2.0,         */
/* against 23 probes, average ≈ 1.53.                                  */
/* ------------------------------------------------------------------ */
function ds72ProbeLedgerSvg(): string {
  const W = 1000
  const H = 720
  const names = [
    'Anaya', 'Bhaskar', 'Chinmay', 'Divya', 'Esha', 'Farid', 'Gauri', 'Harsh',
    'Indrayani', 'Jayant', 'Kiran', 'Lalita', 'Mandar', 'Niraja', 'Omkar',
  ]
  const pnrs = [
    41207, 41538, 42189, 42640, 43311, 43952, 44603, 45264,
    45905, 46546, 47187, 47828, 48469, 49110, 49751,
  ]
  const linWalk: number[][] = [
    [8], [29], [29, 30], [15], [4], [25], [25, 26], [4, 5],
    [25, 26, 27], [15, 16], [5, 6], [26, 27, 28], [16, 17], [6, 7], [27, 28, 29, 30, 0],
  ]
  const dblWalk: number[][] = [
    [8], [29], [29, 8, 18], [15], [4], [25], [25, 18, 11], [4, 29, 23],
    [25, 0], [15, 1], [5], [26], [16], [6], [27],
  ]
  const steps = [18, 19, 10, 11, 22, 3, 24, 25, 6, 17, 28, 9, 20, 1, 12]

  const chip = (cx: number, cy: number, label: string, fill: string): string => {
    const w = Math.max(30, label.length * 6.4 + 16)
    return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 9) + '" width="' + w + '" height="18" rx="9" fill="' + fill + '"/>' +
      '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
  }

  let body = ''
  for (let i = 0; i < 15; i++) {
    const y = 118 + i * 34
    const linText = linWalk[i].join(' → ')
    const dblText = dblWalk[i].join(' → ')
    const linColor = linWalk[i].length === 5 ? '#dc2626' : '#1e293b'
    const linBold = linWalk[i].length >= 3
    const dblBold = dblWalk[i].length >= 3
    body +=
      '<text x="20" y="' + y + '" font-size="12.5" font-weight="700" fill="#1e293b">' + names[i] + ' ' + pnrs[i] + '</text>' +
      '<text x="176" y="' + y + '" font-size="12" fill="#64748b">' + linWalk[i][0] + '</text>' +
      '<text x="216" y="' + y + '" font-size="12" font-weight="' + (linBold ? '700' : '400') + '" fill="' + linColor + '">' + linText + '</text>' +
      chip(468, y - 4, String(linWalk[i].length), '#2563eb') +
      '<text x="546" y="' + y + '" font-size="12" font-weight="' + (dblBold ? '700' : '400') + '" fill="#1e293b">' + dblText + '</text>' +
      '<text x="846" y="' + y + '" font-size="12" fill="#64748b">step ' + steps[i] + '</text>' +
      chip(936, y - 4, String(dblWalk[i].length), '#059669')
    if (i < 14) body += '<line x1="16" y1="' + (y + 11) + '" x2="984" y2="' + (y + 11) + '" stroke="#e2e8f0" stroke-width="1"/>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The m = 31 probe ledger: the fifteen passengers in arrival order, each row showing the linear probing walk hop by hop beside the double hashing walk with its own step — linear probing pays 30 probes for an average of 2.0 with Omkar’s five-probe wrap past the table edge, double hashing pays 23 probes for an average of about 1.53 with no passenger paying more than three." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The m = 31 probe ledger — linear against double, hop by hop</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The same fifteen passengers in arrival order: the linear walk steps +1 with wrap, the double walk steps by h₂(k) = 1 + (k mod 30).</text>' +
    '<text x="20" y="78" font-size="12" font-weight="700" fill="#64748b">PASSENGER</text>' +
    '<text x="176" y="78" font-size="12" font-weight="700" fill="#64748b">HOME</text>' +
    '<text x="216" y="78" font-size="12" font-weight="700" fill="#2563eb">THE LINEAR WALK · (home + i) mod 31</text>' +
    '<text x="468" y="78" font-size="12" font-weight="700" fill="#2563eb">P</text>' +
    '<text x="546" y="78" font-size="12" font-weight="700" fill="#059669">THE DOUBLE WALK · home, then + h₂(k)</text>' +
    '<text x="846" y="78" font-size="12" font-weight="700" fill="#059669">STEP h₂</text>' +
    '<text x="936" y="78" font-size="12" font-weight="700" fill="#059669">P</text>' +
    '<line x1="502" y1="66" x2="502" y2="612" stroke="#94a3b8" stroke-width="1"/>' +
    body +
    '<rect x="24" y="632" width="462" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="656" font-size="13" font-weight="700" fill="#2563eb">THE LINEAR CENSUS — 30 probes over 15 inserts</text>' +
    '<text x="40" y="678" font-size="12" fill="#334155">the average 2.0 · Omkar pays 5 of the 30 — the 6-cluster’s bill</text>' +
    '<rect x="514" y="632" width="462" height="70" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="530" y="656" font-size="13" font-weight="700" fill="#059669">THE DOUBLE CENSUS — 23 probes over 15 inserts</text>' +
    '<text x="530" y="678" font-size="12" fill="#334155">the average ≈ 1.53 · no passenger pays more than 3</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE PRIMARY CLUSTER (solution figure) — the linear table of 31      */
/* cells after the fifteen inserts: the occupied run of six at slots   */
/* 25 through 30 outlined in warning red, Omkar’s five-probe walk      */
/* drawn as amber badges over cells 27, 28, 29, 30 and 0 with the      */
/* dashed wrap arc past the table’s edge, and the run census           */
/* 1 · 5 · 3 · 6 named below.                                          */
/* ------------------------------------------------------------------ */
function ds72ClusterSvg(): string {
  const W = 1000
  const H = 440
  const cw = 30.9
  const stripY = 130
  const cellH = 46
  const who: string[] = [
    'Omkar', '', '', '', 'Esha', 'Harsh', 'Kiran', 'Niraja', 'Anaya', '',
    '', '', '', '', '', 'Divya', 'Jayant', 'Mandar', '', '',
    '', '', '', '', 'Farid', 'Gauri', 'Indrayani', 'Lalita', 'Bhaskar', 'Chinmay', '',
  ]

  let cells = ''
  for (let i = 0; i < 31; i++) {
    const x = 20 + i * cw
    const occ = who[i] !== ''
    cells +=
      '<rect x="' + x + '" y="' + stripY + '" width="' + (cw - 0.8) + '" height="' + cellH + '" fill="' + (occ ? '#2563eb' : '#e2e8f0') + '" stroke="' + (occ ? '#334155' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (x + cw / 2) + '" y="' + (stripY + 29) + '" text-anchor="middle" font-size="12" font-weight="' + (occ ? '700' : '400') + '" fill="' + (occ ? '#ffffff' : '#64748b') + '">' + i + '</text>'
  }

  const badge = (slot: number, num: number): string => {
    const cx = 20 + slot * cw + cw / 2
    return '<circle cx="' + cx + '" cy="100" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
      '<text x="' + cx + '" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'
  }
  let walk = ''
  for (let k = 0; k < 5; k++) walk += badge([27, 28, 29, 30, 0][k], k + 1)

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The primary cluster: the linear-probed table of thirty-one slots after the fifteen inserts, with the six consecutive occupied cells at slots 25 through 30 outlined in red, Omkar’s five-probe walk drawn as amber badges over cells 27, 28, 29, 30 and 0 with a dashed wrap arc past the table’s edge, and the run census of 1, 5, 3 and 6 named below." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The primary cluster — the linear table after the fifteen inserts</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The longest run of consecutive occupied cells runs six — slots 25 through 30; Omkar’s five-probe walk is that cluster’s bill.</text>' +
    '<path d="M 962 88 Q 500 44 36 88" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/>' +
    '<polygon points="34,88 46,82 44,94" fill="#d97706"/>' +
    '<text x="500" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">the wrap — (27 + 4) mod 31 = 0</text>' +
    walk +
    cells +
    '<rect x="789" y="126.5" width="192.4" height="53" rx="6" fill="none" stroke="#dc2626" stroke-width="2"/>' +
    '<text x="20" y="212" font-size="13" font-weight="700" fill="#1e293b">THE RUN CENSUS — 1 · 5 · 3 · 6 · the longest run 6, engine-verified</text>' +
    '<text x="20" y="236" font-size="12" fill="#334155">slot 0 — Omkar alone: the wrapped landing, a run of 1</text>' +
    '<text x="20" y="258" font-size="12" fill="#334155">slots 4 – 8 — Esha · Harsh · Kiran · Niraja · Anaya: a run of 5</text>' +
    '<text x="20" y="280" font-size="12" fill="#334155">slots 15 – 17 — Divya · Jayant · Mandar: a run of 3</text>' +
    '<text x="20" y="302" font-size="12" font-weight="700" fill="#dc2626">slots 25 – 30 — Farid · Gauri · Indrayani · Lalita · Bhaskar · Chinmay: the 6-cluster</text>' +
    '<rect x="20" y="320" width="964" height="100" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="346" font-size="13" font-weight="700" fill="#1e293b">THE MECHANISM — why runs grow</text>' +
    '<text x="36" y="368" font-size="12" fill="#334155">An empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m.</text>' +
    '<text x="36" y="390" font-size="12" fill="#334155">Runs absorb homes and grow faster than their share — Omkar’s home 27 sits inside the 6-cluster.</text>' +
    '<text x="36" y="412" font-size="12" font-weight="700" fill="#059669">At α = 0.48 the table is half full — the disease is geometry, not fullness.</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE REFUSAL (solution figure) — the full seven-slot table drawn     */
/* as a ring: Harsh 45264, the eighth arrival, walks his home slot 2   */
/* through every occupied cell clockwise — probe badges 1 to 7 — and  */
/* the dashed arc begins the second lap: no empty cell ever appears.  */
/* The side panel carries the fill ledger and the refusal census.     */
/* ------------------------------------------------------------------ */
function ds72RefusalSvg(): string {
  const W = 1000
  const H = 640
  const cx = 260
  const cy = 340
  const r = 148
  const cellNames = ['Bhaskar', 'Chinmay', 'Esha', 'Divya', 'Gauri', 'Anaya', 'Farid']
  const polar = (slot: number, rb: number): [number, number] => {
    const idx = (slot - 2 + 7) % 7
    const th = ((-90 + idx * (360 / 7)) * Math.PI) / 180
    return [cx + rb * Math.cos(th), cy + rb * Math.sin(th)]
  }
  const walkOrder = [2, 3, 4, 5, 6, 0, 1]

  let ring = ''
  for (const s of walkOrder) {
    const [px, py] = polar(s, r)
    const home = s === 2
    ring +=
      '<rect x="' + (px - 48) + '" y="' + (py - 19) + '" width="96" height="38" rx="6" fill="#e2e8f0" stroke="' + (home ? '#dc2626' : '#64748b') + '" stroke-width="' + (home ? 2 : 1.2) + '"/>' +
      '<text x="' + px + '" y="' + (py - 4) + '" text-anchor="middle" font-size="12" fill="#64748b">slot ' + s + '</text>' +
      '<text x="' + px + '" y="' + (py + 13) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (home ? '#dc2626' : '#1e293b') + '">' + cellNames[s] + '</text>'
  }

  for (let k = 0; k < 6; k++) {
    const a = walkOrder[k]
    const b = walkOrder[k + 1]
    const [ax, ay] = polar(a, r)
    const [bx, by] = polar(b, r)
    const dx = bx - ax
    const dy = by - ay
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const sx = ax + ux * 52
    const sy = ay + uy * 52
    const ex = bx - ux * 58
    const ey = by - uy * 58
    const nx = -uy
    const ny = ux
    ring +=
      '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="#2563eb" stroke-width="1.8"/>' +
      '<polygon points="' + ex + ',' + ey + ' ' + (ex - ux * 9 + nx * 4) + ',' + (ey - uy * 9 + ny * 4) + ' ' + (ex - ux * 9 - nx * 4) + ',' + (ey - uy * 9 - ny * 4) + '" fill="#2563eb"/>'
  }

  for (let k = 0; k < 7; k++) {
    const [bx, by] = polar(walkOrder[k], 192)
    ring +=
      '<circle cx="' + bx + '" cy="' + by + '" r="10.5" fill="#e2e8f0" stroke="' + (k === 0 ? '#dc2626' : '#2563eb') + '" stroke-width="2"/>' +
      '<text x="' + bx + '" y="' + (by + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (k + 1) + '</text>'
  }

  const [arcX1, arcY1] = polar(1, 215)
  const [arcX2, arcY2] = polar(2, 215)
  const dashed =
    '<path d="M ' + arcX1 + ' ' + arcY1 + ' A 215 215 0 0 1 ' + arcX2 + ' ' + arcY2 + '" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>' +
    '<text x="156" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">the lap repeats — probe 8, 9, 10 …</text>'

  const fillLedger = [
    'Anaya · home 5 · walk 5 · 1 probe',
    'Bhaskar · home 0 · walk 0 · 1 probe',
    'Chinmay · home 0 · walk 0 → 1 · 2 probes',
    'Divya · home 3 · walk 3 · 1 probe',
    'Esha · home 2 · walk 2 · 1 probe',
    'Farid · home 6 · walk 6 · 1 probe',
    'Gauri · home 6 · walk 6 → 0 → 1 → 2 → 3 → 4 · 6 probes',
  ]
  let panel =
    '<rect x="560" y="84" width="424" height="470" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="110" font-size="13" font-weight="700" fill="#1e293b">THE FILL LEDGER — HOW THE TABLE BECAME FULL</text>'
  for (let i = 0; i < 7; i++) {
    panel += '<text x="576" y="' + (134 + i * 24) + '" font-size="12" fill="#334155">' + fillLedger[i] + '</text>'
  }
  panel +=
    '<text x="576" y="298" font-size="12" font-weight="700" fill="#d97706">the seventh insert fills the last empty cell — α = 7/7 = 1</text>' +
    '<line x1="576" y1="318" x2="968" y2="318" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="342" font-size="13" font-weight="700" fill="#dc2626">THE REFUSAL — OPEN ADDRESSING DEMANDS α &lt; 1</text>' +
    '<text x="576" y="366" font-size="12" fill="#334155">the eighth insert demands an empty cell that does not exist</text>' +
    '<text x="576" y="388" font-size="12" fill="#334155">15 &gt; 7 — the discipline is impossible, not merely slow</text>' +
    '<text x="576" y="410" font-size="12" fill="#334155">the unguarded loop walks the table forever</text>' +
    '<text x="576" y="432" font-size="12" fill="#334155">the honest exit: grow the table — 7 → 31 (lesson 7.3)</text>' +
    '<text x="576" y="454" font-size="12" font-weight="700" fill="#059669">a chained table would simply have lengthened a chain</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The open-addressing refusal: the seven-slot table drawn as a ring with all seven cells occupied — Bhaskar at slot 0, Chinmay at 1, Esha at 2, Divya at 3, Gauri at 4, Anaya at 5, Farid at 6 — and Harsh’s walk drawn clockwise from his home slot 2 through every occupied cell with probe badges one to seven and a dashed arc beginning the second lap, beside the fill ledger of the seven inserts and the refusal that open addressing demands a load factor below one." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The open-addressing refusal — the eighth key probes forever</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Seven passengers fill the seven-slot table at the seventh insert; Harsh 45264, the eighth, walks every cell and starts the lap again.</text>' +
    ring +
    dashed +
    '<text x="' + cx + '" y="322" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Harsh 45264</text>' +
    '<text x="' + cx + '" y="344" text-anchor="middle" font-size="12" fill="#64748b">home h(k) = 45264 mod 7 = 2</text>' +
    '<text x="' + cx + '" y="366" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">7 probes per lap · no empty cell</text>' +
    panel +
    '<text x="24" y="596" font-size="12" fill="#334155">Every cell is occupied — the walk can only repeat: the refusal is arithmetic, not a routing problem.</text>' +
    '<text x="24" y="616" font-size="12" fill="#334155">The guard i &lt; m is what an honest implementation refuses without.</text>' +
    '</svg>'
  )
}

export const blocks72a: Block[] = [
  { kind: 'heading', text: 'The collision’s two answers — share the slot, or walk the table' },

  {
    kind: 'para',
    text: 'Lesson 7.1 ended with an honest discomfort. The division hash h(k) = k mod 7 seated the Amba Valley Railway’s fifteen waitlisted passengers into a seven-slot table, and the census was blunt: five of the seven slots collided. Slots 0, 2 and 6 each owned a crowd of three — Bhaskar, Chinmay and Kiran under slot 0; Esha, Harsh and Omkar under slot 2; Farid, Gauri and Indrayani under slot 6 — while slots 3 and 5 owned pairs, and only Mandar’s slot 1 and Lalita’s slot 4 held a single passenger apiece. The birthday census explained why this is not bad luck but arithmetic: twenty-three people among three hundred sixty-five days already share a birthday at 50.7%, and hashing fifteen keys into seven slots is the same arithmetic with worse odds. The collision, in other words, is a promise. This lesson is the desk’s answer to it.',
  },

  {
    kind: 'para',
    text: 'There are exactly two families of answer, and every hash table ever built chooses one of them. The first is **separate chaining**: let the slot keep a list. Colliding passengers do not fight for the cell; they queue inside it, as a linked chain threaded from the slot itself, and a search walks that chain node by node. The second is **open addressing**: abolish the lists entirely. Every passenger lives in the table proper, at most one passenger per cell, and a collision launches a walk — the probe sequence — that steps from cell to cell until it finds a free one. The two families price the one-probe promise differently, tolerate different load factors, and fail in different ways, and the whole lesson is the pricing of that difference on one fixed roster of fifteen passengers.',
  },

  {
    kind: 'para',
    text: 'The register demands witnesses, so here is the plan. First the chained seven-slot table, drawn and walked — its worst search, its honest average, and the over-full census that chaining quietly tolerates. Then the refusal: the same fifteen passengers attempt open addressing on the same seven slots, and the table itself says no. Then the grown table, m = 31, where open addressing becomes possible, and the two probing disciplines — linear and double — run their censuses hop by hop, with the clustering disease named where it appears. Throughout, the probe is the unit of cost: one probe is one cell read, and the complexity contract of chapter 1 rides underneath every count this lesson prints.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'separate chaining', def: 'The resolution discipline in which each slot owns a linked chain of all the keys that hash to it: an insert hangs the newcomer at the chain’s head, a search walks the chain node by node, and the slot itself holds only a pointer.' },
      { term: 'open addressing', def: 'The resolution discipline in which all keys live inside the table itself — at most one key per cell — so a collision launches a probe sequence through the table; it demands α < 1, because a full table has nowhere to walk.' },
      { term: 'probe', def: 'One cell read: the examination of one table cell during a search or an insert. The probe is this chapter’s unit of cost — every census in this lesson counts probes.' },
      { term: 'probe sequence', def: 'The ordered cells a key visits under open addressing: h(k, 0) first — the home — then h(k, 1), h(k, 2), …, the walk determined by the discipline: one step right per hop in linear probing, one step of h₂(k) per hop in double hashing.' },
      { term: 'home slot', def: 'The first cell of a key’s probe sequence — h(k), the division hash’s verdict before any walking begins. A key never changes its home; the discipline decides the rest of the walk.' },
      { term: 'primary clustering', def: 'The disease of linear probing: runs of consecutive occupied cells grow, because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m — long runs absorb more homes and so grow faster than their share.' },
      { term: 'secondary clustering', def: 'The milder disease of quadratic probing: two keys sharing a home share the whole walk, because the initial probe determines the entire sequence — the immediate neighbourhood is scattered, but the walkers from one home travel together.' },
      { term: 'double hashing', def: 'The probing discipline that hashes twice: h₁(k) fixes the home, and the second hash h₂(k) = 1 + (k mod (m − 1)) fixes the step, so each key walks its own arithmetic progression around the table.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two disciplines, stated once',
    text: 'Separate chaining: T[h(k)] owns a chain, every key with hash j lives in slot j’s chain, and the table holds n keys in m slots for any load factor α = n/m whatsoever. Open addressing: T[j] holds at most one key, and the keys with h(k) = j walk the probe sequence h(k, 0), h(k, 1), h(k, 2), … until a free cell appears — which demands that a free cell exist, that is, α < 1. Everything else in this lesson is the honest pricing of that one structural difference: where does the colliding passenger live?',
  },

  { kind: 'heading', text: 'Separate chaining — every slot owns a linked chain' },

  {
    kind: 'para',
    text: 'Return to the seven-slot table of lesson 7.1, because chaining changes nothing about the hashing and everything about the seating. The division hash still computes h(k) = k mod 7 for every PNR: Anaya 41207 hashes to slot 5, Bhaskar 41538 to slot 0, and so on down the roster. What changes is the cell itself. Under chaining, each slot does not hold a passenger but a pointer — the head of a linked chain, the same pointer craft chapter 3 built for the railway’s passenger lists. The three passengers whose hash says slot 0 do not queue for one berth; each owns a node, and the nodes are threaded into a chain that hangs from slot 0. The insert is the cheapest verb in the chapter: compute the hash, hang the newcomer at the chain’s head — one write, no walk, and no collision handling at all, because the collision has nowhere left to happen.',
  },

  {
    kind: 'para',
    text: 'The census, then, is lesson 7.1’s census read through new eyes. Slot 0 owns the chain Bhaskar → Chinmay → Kiran; slot 2 owns Esha → Harsh → Omkar; slot 6 owns Farid → Gauri → Indrayani; slot 3 owns the pair Divya → Jayant; slot 5 owns the pair Anaya → Niraja; and slots 1 and 4 own Mandar and Lalita alone. Every slot owns at least one passenger — the table is fully used — and five of the seven slots own more than one. The chains hold 3, 1, 3, 2, 1, 2 and 3 nodes from slot 0 to slot 6, and the figure draws all seven chains exactly as the engine computed them, null tails and all.',
  },

  {
    kind: 'figure',
    caption: 'The seven-slot chained table: each slot owns a linked chain threaded from its cell — slot 0 holds Bhaskar → Chinmay → Kiran, slot 2 holds Esha → Harsh → Omkar, slot 6 holds Farid → Gauri → Indrayani, slots 3 and 5 hold pairs, and slots 1 and 4 hold lone keys. Kiran’s node is highlighted as the worst search’s third read, and the census panel names the over-full register: α = 15/7 ≈ 2.14, the average bill 1 + α ≈ 3.14, and the tolerance of α > 1.',
    svg: ds72ChainingSvg(),
  },

  {
    kind: 'table',
    caption: 'The chain census — every slot, its chain in arrival order, and what a search for the last node of each chain pays. The worst walks are the three chains of three; the register names Kiran’s as the witnessed one.',
    head: ['Slot h(k)', 'The chain, in arrival order', 'Length', 'What the farthest search pays'],
    rows: [
      ['0', 'Bhaskar 41538 → Chinmay 42189 → Kiran 47187', '3', 'Kiran, third: the longest walk on the table'],
      ['1', 'Mandar 48469', '1', 'found at the first node'],
      ['2', 'Esha 43311 → Harsh 45264 → Omkar 49751', '3', 'Omkar, third: the second longest walk'],
      ['3', 'Divya 42640 → Jayant 46546', '2', 'Jayant, second'],
      ['4', 'Lalita 47828', '1', 'found at the first node'],
      ['5', 'Anaya 41207 → Niraja 49110', '2', 'Niraja, second'],
      ['6', 'Farid 43952 → Gauri 44603 → Indrayani 45905', '3', 'Indrayani, third: the third longest walk'],
    ],
  },

  {
    kind: 'para',
    text: 'A chained search is two verbs: hash, then walk. Kiran 47187 books late, and the desk looks her up: the hash says slot 0, the chain’s head is Bhaskar’s node — read, mismatch — then Chinmay’s node — read, mismatch — then Kiran’s own node — found. Three node reads, the longest chained walk this roster ever pays, and the figure’s amber node marks exactly that third read. The register prices the average chained search with one law: 1 + α probes, the leading 1 for the hash computation and α for the expected traffic of the chain that holds the key. On this table α = n/m = 15/7 ≈ 2.14, so the law bills an average search at 1 + 2.14 ≈ 3.14 — a number that deserves its honesty read aloud: Anaya, first in her chain, pays 2 in total (one hash, one node); Kiran, last in hers, pays 4; the law’s 3.14 sits between them, priced by the load factor alone.',
  },

  {
    kind: 'algorithm',
    title: 'CHAINED-INSERT and CHAINED-SEARCH — the two verbs',
    lines: [
      { code: 'CHAINED-INSERT(T, k)', note: 'T[h(k)] is a chain head, not a passenger' },
      { code: '  insert k at the head of the list T[h(k)]', note: 'one hash, one write — the collision is not even handled; it is absorbed' },
      { code: 'CHAINED-SEARCH(T, k)', note: 'two verbs: hash, then walk' },
      { code: '  x ← T[h(k)]', note: 'the chain head — Kiran’s walk starts at slot 0’s head' },
      { code: '  while x ≠ NIL and x.key ≠ k', note: 'walk node by node: Bhaskar’s node, then Chinmay’s, then Kiran’s' },
      { code: '    x ← x.next', note: 'the chapter 3 pointer hop — one probe per node' },
      { code: '  return x', note: 'NIL at the ∅ tail — the passenger is not on the roster' },
    ],
    note: 'The insert never walks; the search walks only its own chain. The worst of this roster is Kiran’s three hops at slot 0 — and the walk degrades toward O(n) only in the degenerate state where all fifteen keys share one home.',
  },

  {
    kind: 'derivation',
    title: 'The chain that holds a present key — why the law reads 1 + α',
    statement: 'A search for a key k that is present in a chained table of m slots holding n keys expects a chain of at most 1 + α nodes — the key itself plus its expected company.',
    steps: [
      {
        label: 'The company',
        formula: '\\frac{n-1}{m}',
        explanation: 'Each of the other n − 1 keys hashes to k’s slot with probability 1/m, so the expected number of fellow passengers riding k’s chain is (n − 1)/m.',
      },
      {
        label: 'The chain holding k',
        formula: '1 + \\frac{n-1}{m}',
        explanation: 'The chain that holds k contains k itself plus its company, so its expected length is 1 + (n − 1)/m.',
      },
      {
        label: 'Compare with α',
        formula: '1 + \\frac{n-1}{m} < 1 + \\alpha',
        explanation: 'Since (n − 1)/m < n/m = α, the expected length sits below 1 + α — the law’s honest ceiling, and the register’s working bill.',
      },
      {
        label: 'The roster’s numbers',
        formula: '1 + \\frac{14}{7} = 3 \\;<\\; 1 + \\frac{15}{7} \\approx 3.14',
        explanation: 'On the seven-slot table: fourteen fellow passengers spread among seven slots, expected company 14/7 = 2, so the chain holding a present key expects 3 nodes — under the 3.14 ceiling the register bills for the average search.',
      },
    ],
    result: 'The average chained search walks at most 1 + α: on the seven-slot census, 1 + 15/7 ≈ 3.14, with the worst walk the chain of 3 — Kiran, third at slot 0. The derivation never divided by anything that breaks at α > 1, which is exactly why chaining tolerates the over-full state.',
  },

  {
    kind: 'formula',
    name: 'The chained search’s price',
    latex: '1 + \\alpha \\text{ probes}, \\qquad \\alpha = \\frac{n}{m}',
    note: 'The leading 1 is the hash computation; α is the expected chain traffic. On the over-full seven-slot table α = 15/7 ≈ 2.14, so the bill is 1 + 2.14 ≈ 3.14 — and the law holds for α > 1, the tolerance that is chaining’s signature.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Kiran books late — the worst chained walk',
    steps: [
      'Take the roster as hashed: slot 0’s chain already holds Bhaskar 41538 and Chinmay 42189 when Kiran 47187 books, and the desk must find her PNR at the morning audit.',
      'So, the hash: 47187 mod 7 = 0, and the desk follows the chain head at slot 0 to Bhaskar’s node first.',
      'Now, the walk: Bhaskar 41538 is read and mismatched — one probe; Chinmay 42189 is read and mismatched — two probes; Kiran 47187 is read at the third node — found.',
      'Check the count against the census: three node reads, the longest chained walk on the roster — Kiran sits third in a chain of three, exactly the position lesson 7.1’s census printed for her.',
      'Hence the bill: one hash plus three node reads — 4 probes in the register’s counting, against the average law 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14. Had all fifteen passengers hashed to one slot, that chain would hold all fifteen and the walk would degrade to O(n) — the one-probe promise is an average, and α is its price tag.',
    ],
    answer: 'Kiran’s search hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the average law bills the table at 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why chaining tolerates α > 1',
    text: 'The seven-slot table holds fifteen passengers because the table proper holds only pointers: the passengers live in nodes outside the slots, and the load factor may exceed 1 without any discipline breaking. The price of that tolerance is the walk — the chains lengthen as α grows, and the average law 1 + α says so linearly. The over-full census is therefore honest, not lucky: α = 15/7 ≈ 2.14 is a legal state for a chained table and an impossible one for a probed table, as the next section witnesses. Chaining buys its tolerance with memory — one node and one pointer per passenger beyond the slot array — and with the cache-hostile fact that one chain’s nodes may live anywhere the allocator pleased. The probing family pays neither cost, and pays instead in walk length.',
  },

  { kind: 'heading', text: 'The open-addressing refusal — the eighth key probes forever' },

  {
    kind: 'para',
    text: 'Now abolish the chains and try the same fifteen passengers in the same seven slots, one passenger per cell. Open addressing is seductive on paper: no pointers, no memory outside the table, every passenger exactly one cell wide, the whole structure nothing but the array of chapter 2. A key’s home is still h(k) = k mod 7; but when the home is taken, the key does not queue — it walks. The probe sequence under linear probing is the simplest possible one: h(k, i) = (h(k) + i) mod m — try the home, then the next cell to the right, then the next, wrapping from cell 6 back to cell 0, until a free cell appears. The insert is a walk that ends at an empty cell; the search is the same walk that ends at the key or at an empty cell; and the deletion, which this chapter sets aside, is the one verb the discipline genuinely struggles with.',
  },

  {
    kind: 'para',
    text: 'Run the experiment honestly, arrival by arrival, and the table fills faster than intuition expects. Anaya 41207 hashes home to slot 5 — free, she lands at once. Bhaskar 41538 takes slot 0 at once. Chinmay 42189 also hashes to slot 0, finds Bhaskar there, and steps once: slot 1 is free, two probes. Divya 42640 lands on slot 3, Esha 43311 on slot 2, Farid 43952 on slot 6 — each at the first probe. Six arrivals, six occupied cells, one of them after a single-step walk. Then Gauri 44603 books: her hash is slot 6, Farid’s cell; she steps to 0 — Bhaskar; to 1 — Chinmay; to 2 — Esha; to 3 — Divya; to 4 — at last free. Six probes, and with her landing the table is full: seven passengers in seven slots, α = 7/7 = 1, not one empty cell left anywhere.',
  },

  {
    kind: 'table',
    caption: 'The seven-slot fill ledger — the open-addressing attempt on m = 7, insert by insert. The seventh insert spends six probes to find the last free cell; the eighth row is the refusal itself.',
    head: ['Insert', 'Home h(k) = k mod 7', 'The walk, hop by hop', 'Probes', 'Landing'],
    rows: [
      ['Anaya 41207', '5', '5', '1', 'slot 5'],
      ['Bhaskar 41538', '0', '0', '1', 'slot 0'],
      ['Chinmay 42189', '0', '0 → 1', '2', 'slot 1'],
      ['Divya 42640', '3', '3', '1', 'slot 3'],
      ['Esha 43311', '2', '2', '1', 'slot 2'],
      ['Farid 43952', '6', '6', '1', 'slot 6'],
      ['Gauri 44603', '6', '6 → 0 → 1 → 2 → 3 → 4', '6', 'slot 4 — the table is now full'],
      ['Harsh 45264', '2', '2 → 3 → 4 → 5 → 6 → 0 → 1 → 2 → …', 'never', 'refused'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Harsh arrives eighth — the refusal witnessed',
    steps: [
      'Take the table as Gauri left it: every cell occupied — slot 0 Bhaskar, slot 1 Chinmay, slot 2 Esha, slot 3 Divya, slot 4 Gauri, slot 5 Anaya, slot 6 Farid — and Harsh 45264 standing at the desk as the eighth arrival.',
      'So, the hash: 45264 mod 7 = 2, and slot 2 is Esha’s cell — occupied — so the walk begins where the home refused him.',
      'Now, hop by hop: 3 — Divya; 4 — Gauri; 5 — Anaya; 6 — Farid; the wrap — 0 — Bhaskar; 1 — Chinmay; seven probes, seven occupied cells, and the walk arrives back at slot 2.',
      'Check the arithmetic of the wrap: the probe sequence (2 + i) mod 7 visits 2, 3, 4, 5, 6, 0, 1 and then repeats — after m = 7 probes the sequence has visited every cell exactly once, and a full table offers the second lap nothing the first lap did not have.',
      'Hence the refusal: Harsh’s insert never terminates — the unguarded loop walks the table forever. With fifteen passengers and seven slots, open addressing is not slow; it is impossible: the discipline demands α < 1, and 15 > 7 is the refusal witnessed.',
    ],
    answer: 'The table fills at the seventh insert — Gauri’s six-probe walk takes the last free cell — and Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then the lap again, forever: open addressing demands α < 1.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The refusal is arithmetic, not slowness',
    text: 'Open addressing’s demand is not a performance guideline but an existence condition: the probe sequence is a permutation of the m cells, so the discipline can seat at most m passengers, and the (m + 1)-th insert has nowhere to land — the unguarded loop runs forever, which is why an honest implementation carries the guard and refuses. A chained table in the same state simply lengthens a chain. The desk’s honest exit is growth: grow the table to m = 31 — the move lesson 7.3 prices as the rehash — so that α falls to 15/31 ≈ 0.48 and every probe sequence has empty cells to find. The rest of this lesson runs the probing disciplines on that grown table.',
  },

  {
    kind: 'algorithm',
    title: 'OPEN-INSERT — the walk, and the guard that keeps it honest',
    lines: [
      { code: 'OPEN-INSERT(T, k)', note: 'the table itself must hold the passenger — no chains exist' },
      { code: '  i ← 0', note: 'the probe counter — the walk’s ledger' },
      { code: '  while i < m and T[(h(k) + i) mod m] is occupied', note: 'the honest guard: i < m — without it, Harsh’s loop never ends' },
      { code: '    i ← i + 1', note: 'the linear step: home, then one cell right, wrapping at the edge' },
      { code: '  if i = m: REFUSE — the table is full', note: 'seven passengers, seven cells, α = 1: the refusal witnessed' },
      { code: '  else T[(h(k) + i) mod m] ← k', note: 'the landing — Gauri’s insert took i = 5 and landed at slot 4' },
    ],
    note: 'The guard is the whole honesty of the block: a full table must refuse, and the caller must grow the table and re-seat — the rehash of lesson 7.3.',
  },

  {
    kind: 'para',
    text: 'The refusal, honestly read, is a boundary post rather than a verdict against probing: it says the probed table must stay below full, and the desk’s response is the grown table of m = 31 slots — fifteen passengers, α = 15/31 ≈ 0.48, the honest half-full register. On that table every probe sequence has empty cells to find, and the two probing disciplines can finally show their characters. The next section runs linear probing on the grown table, hop by hop, and finds both its cheapness and its disease.',
  },
]
