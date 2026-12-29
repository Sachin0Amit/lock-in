import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 7.1 ended with an honest worry. The division hash h(k) = k mod 7 seated the Amba Valley Railway’s fifteen waitlisted passengers at a seven-slot table. Then the census was blunt. Five of the seven slots collided. Can you guess where the crowds fell? Slots 0, 2 and 6 each owned a crowd of three. Slot 0 held Bhaskar, Chinmay and Kiran. Slot 2 held Esha, Harsh and Omkar. Slot 6 held Farid, Gauri and Indrayani. Slots 3 and 5 owned a pair each. Only Mandar’s slot 1 and Lalita’s slot 4 held a single passenger apiece. And this is not bad luck. It is arithmetic. The birthday census explained why. Twenty-three people among three hundred sixty-five days already share a birthday at 50.7%. And hashing fifteen keys into seven slots is the same arithmetic, with worse odds. So a collision is a promise. It will happen. This lesson is the desk’s answer to that promise. Two answers are coming. Both are honest.',
  },

  {
    kind: 'para',
    text: 'How many families of answer are there? Exactly two, and every hash table ever built picks one of them. The first is **separate chaining** — let the slot keep a little list. Picture a tea-stall line at one counter. Colliding passengers do not fight for the cell. They queue inside it, as a linked chain hung from the slot itself, and a search walks that chain node by node. The second is **open addressing** — throw the lists away entirely. Every passenger lives in the table itself, at most one passenger per cell. A collision launches a walk — the **probe sequence**, the ordered cells a key visits one after another. The walk steps from cell to cell until it finds a free one. The two families price the one-probe promise differently. They tolerate different load factors. They fail in different ways too. The whole lesson is the pricing of that difference, on one fixed roster of fifteen passengers. Keep both pictures in mind — the queue and the walk. The rest of the lesson walks through both.',
  },

  {
    kind: 'para',
    text: 'The register demands witnesses, so here is the plan. First the chained seven-slot table, drawn and walked. We will meet its worst search. We will meet its honest average. We will meet the over-full census that chaining quietly tolerates. Then the refusal: the same fifteen passengers attempt open addressing on the same seven slots, and the table itself says no. Then the grown table, m = 31, where open addressing becomes possible. The two probing disciplines — linear and double — run their censuses hop by hop. And the clustering disease is named right where it appears. And one word rules every count this lesson prints: the **probe**. One probe is one cell read — one look inside one cell. It is this chapter’s unit of cost, and the complexity contract of chapter 1 rides underneath every count. Keep your probe counter in hand. We will need it.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'separate chaining', def: 'The rule where each slot owns a linked chain of all the keys that hash to it. An insert hangs the newcomer at the chain’s head. A search walks the chain node by node. And the slot itself holds only a pointer.' },
      { term: 'open addressing', def: 'The rule where all keys live inside the table itself — at most one key per cell. A collision launches a probe sequence through the table. It demands α < 1, because a full table has nowhere left to walk.' },
      { term: 'probe', def: 'One cell read: one look inside a single table cell during a search or an insert. The probe is this chapter’s unit of cost — every census in this lesson counts probes.' },
      { term: 'probe sequence', def: 'The ordered cells a key visits under open addressing: h(k, 0) first — the home — then h(k, 1), h(k, 2), …, the walk fixed by the discipline. Linear probing steps one cell right per hop; double hashing steps by h₂(k) per hop.' },
      { term: 'home slot', def: 'The first cell of a key’s probe sequence — h(k), the division hash’s verdict before any walking begins. A key never changes its home. The discipline decides the rest of the walk.' },
      { term: 'primary clustering', def: 'The disease of linear probing. Runs of consecutive occupied cells grow, because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. Long runs absorb more homes, so they grow faster than their share.' },
      { term: 'secondary clustering', def: 'The milder disease of quadratic probing. Two keys sharing a home share the whole walk, because the initial probe fixes the entire sequence. The immediate neighbourhood is scattered, but the walkers from one home travel together.' },
      { term: 'double hashing', def: 'The probing discipline that hashes twice. h₁(k) fixes the home, and the second hash h₂(k) = 1 + (k mod (m − 1)) fixes the step. So each key walks its own arithmetic progression around the table.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two disciplines, stated once',
    text: 'Separate chaining: T[h(k)] owns a chain, every key with hash j lives in slot j’s chain, and the table holds n keys in m slots for any load factor α = n/m whatsoever. Open addressing: T[j] holds at most one key, and the keys with h(k) = j walk the probe sequence h(k, 0), h(k, 1), h(k, 2), … until a free cell appears — which demands that a free cell exist, that is, α < 1. Everything else in this lesson is the honest pricing of that one structural difference: where does the colliding passenger live? In five-year-old words: chaining lets every slot hang a little train of nodes behind it, so any crowd fits, however big. Open addressing seats one passenger per cell, so a free cell must always exist — α < 1 — or the walk has nowhere to end. Underneath everything sits one question: where does the colliding passenger live?',
  },

  { kind: 'heading', text: 'Separate chaining — every slot owns a linked chain' },

  {
    kind: 'para',
    text: 'Return to the seven-slot table of lesson 7.1. Chaining changes nothing about the hashing. It changes everything about the seating. The division hash still computes h(k) = k mod 7 for every PNR. Anaya 41207 hashes to slot 5. Bhaskar 41538 hashes to slot 0. And so on down the roster. What changes is the cell itself. Under chaining, a slot does not hold a passenger. It holds a pointer — the head of a linked chain, the same pointer craft chapter 3 built for the railway’s passenger lists. The three passengers whose hash says slot 0 do not fight over one berth. Each owns a node. The nodes are threaded into a chain that hangs from slot 0. And the insert is the cheapest verb in the chapter. Compute the hash. Hang the newcomer at the chain’s head. One write, no walk, and no collision handling at all — because the collision has nowhere left to happen. That is the whole insert. Really.',
  },

  {
    kind: 'para',
    text: 'The census, then, is lesson 7.1’s census read through new eyes. Slot 0 owns the chain Bhaskar → Chinmay → Kiran. Slot 2 owns Esha → Harsh → Omkar. Slot 6 owns Farid → Gauri → Indrayani. Slot 3 owns the pair Divya → Jayant. Slot 5 owns the pair Anaya → Niraja. And slots 1 and 4 own Mandar and Lalita alone. Every slot owns at least one passenger — the table is fully used. Five of the seven slots own more than one. From slot 0 to slot 6 the chains hold 3, 1, 3, 2, 1, 2 and 3 nodes. The figure draws all seven chains exactly as the engine computed them, null tails and all. Count the nodes if you like. The figure never lies.',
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
    text: 'A chained search is two verbs: hash, then walk. Kiran 47187 books late, and the desk looks her up. The hash says slot 0. The chain’s head is Bhaskar’s node — read, mismatch. Then Chinmay’s node — read, mismatch. Then Kiran’s own node — found. Three node reads. Can you see the pattern? Hash, then follow the thread. That is the longest chained walk this roster ever pays, and the figure’s amber node marks exactly that third read. Now the register prices the average chained search with one law: 1 + α probes. The leading 1 pays for the hash computation. The α pays for the expected traffic of the chain that holds the key. On this table α = n/m = 15/7 ≈ 2.14. So the law bills an average search at 1 + 2.14 ≈ 3.14 — and that number deserves its honesty read aloud. Anaya, first in her chain, pays 2 in total (one hash, one node). Kiran, last in hers, pays 4. The law’s 3.14 sits between them, priced by the load factor alone.',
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
        explanation: 'Each of the other n − 1 keys lands on k’s slot with probability 1/m. So the expected number of fellow passengers riding k’s chain is (n − 1)/m.',
      },
      {
        label: 'The chain holding k',
        formula: '1 + \\frac{n-1}{m}',
        explanation: 'The chain that holds k carries k itself plus that company. So its expected length is 1 + (n − 1)/m.',
      },
      {
        label: 'Compare with α',
        formula: '1 + \\frac{n-1}{m} < 1 + \\alpha',
        explanation: 'Now (n − 1)/m < n/m = α. So the expected length sits below 1 + α — the law’s honest ceiling, and the register’s working bill.',
      },
      {
        label: 'The roster’s numbers',
        formula: '1 + \\frac{14}{7} = 3 \\;<\\; 1 + \\frac{15}{7} \\approx 3.14',
        explanation: 'On the seven-slot table: fourteen fellow passengers spread among seven slots, so the expected company is 14/7 = 2. The chain holding a present key therefore expects 3 nodes — under the 3.14 ceiling the register bills for the average search.',
      },
    ],
    result: 'The average chained search walks at most 1 + α. On the seven-slot census that is 1 + 15/7 ≈ 3.14, with the worst walk the chain of 3 — Kiran, third at slot 0. And the derivation never divided by anything that breaks at α > 1. That is exactly why chaining tolerates the over-full state.',
  },

  {
    kind: 'formula',
    name: 'The chained search’s price',
    latex: '1 + \\alpha \\text{ probes}, \\qquad \\alpha = \\frac{n}{m}',
    note: 'The leading 1 pays the hash computation. The α is the expected chain traffic. On the over-full seven-slot table α = 15/7 ≈ 2.14, so the bill is 1 + 2.14 ≈ 3.14. And the law still holds for α > 1 — that tolerance is chaining’s signature.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Kiran books late — the worst chained walk',
    steps: [
      'Take the roster as hashed. Slot 0’s chain already holds Bhaskar 41538 and Chinmay 42189 when Kiran 47187 books, and the desk must find her PNR at the morning audit.',
      'So, the hash: 47187 mod 7 = 0. The desk follows the chain head at slot 0, and the first node it meets is Bhaskar’s.',
      'Now, the walk: Bhaskar 41538 is read and mismatched — one probe. Chinmay 42189 is read and mismatched — two probes. Kiran 47187 is read at the third node — found.',
      'Check the count against the census: three node reads, the longest chained walk on the roster. Kiran sits third in a chain of three — exactly the position lesson 7.1’s census printed for her.',
      'Hence the bill: one hash plus three node reads — 4 probes in the register’s counting, against the average law 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14. Had all fifteen passengers hashed to one slot, that chain would hold all fifteen and the walk would degrade to O(n). The one-probe promise is an average, and α is its price tag.',
    ],
    answer: 'Kiran’s search hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the average law bills the table at 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why chaining tolerates α > 1',
    text: 'How can the seven-slot table hold fifteen passengers? Because the table proper holds only pointers. The passengers live in nodes outside the slots, and the load factor may exceed 1 without any discipline breaking. But the tolerance has a price: the walk. The chains lengthen as α grows, and the average law 1 + α says so in a straight line. So the over-full census is honest, not lucky. α = 15/7 ≈ 2.14 is a legal state for a chained table. For a probed table it is impossible — the next section witnesses that. Chaining buys its tolerance with memory: one node and one pointer per passenger beyond the slot array. It also buys a cache-hostile fact — one chain’s nodes may live anywhere the allocator pleased. The probing family pays neither cost. It pays instead in walk length.',
  },

  { kind: 'heading', text: 'The open-addressing refusal — the eighth key probes forever' },

  {
    kind: 'para',
    text: 'Now throw the chains away. Try the same fifteen passengers in the same seven slots, one passenger per cell. Open addressing looks lovely on paper. No pointers. No memory outside the table. Every passenger exactly one cell wide. The whole structure is nothing but the array of chapter 2. A key’s **home slot** — the first cell the hash names, before any walking begins — is still h(k) = k mod 7. But when the home is taken, the key does not queue. It walks, one cell at a time. Under **linear probing** the probe sequence is the simplest possible one: h(k, i) = (h(k) + i) mod m. Try the home. Then the next cell to the right. Then the next, wrapping from cell 6 back to cell 0, until a free cell appears. The insert is a walk that ends at an empty cell. The search is the same walk, ending at the key or at an empty cell. And deletion — which this chapter sets aside — is the one verb the discipline genuinely struggles with.',
  },

  {
    kind: 'para',
    text: 'Run the experiment honestly, arrival by arrival. The table fills faster than you would guess. Anaya 41207 hashes home to slot 5 — free, she lands at once. Bhaskar 41538 takes slot 0 at once. Chinmay 42189 also hashes to slot 0. He finds Bhaskar there and steps once: slot 1 is free, two probes. Divya 42640 lands on slot 3. Esha 43311 lands on slot 2. Farid 43952 lands on slot 6 — each at the first probe. Six arrivals, six occupied cells, one of them after a single-step walk. Then Gauri 44603 books. Her hash is slot 6, Farid’s cell. She steps to 0 — Bhaskar. To 1 — Chinmay. To 2 — Esha. To 3 — Divya. To 4 — at last free. Six probes. And with her landing the table is full: seven passengers in seven slots, α = 7/7 = 1, not one empty cell left anywhere. What happens when arrival number eight steps up? The table will answer.',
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
      'Take the table as Gauri left it: every cell occupied. Slot 0 holds Bhaskar, slot 1 Chinmay, slot 2 Esha, slot 3 Divya, slot 4 Gauri, slot 5 Anaya, slot 6 Farid. And Harsh 45264 stands at the desk as the eighth arrival.',
      'So, the hash: 45264 mod 7 = 2, and slot 2 is Esha’s cell — occupied — so the walk begins where the home refused him.',
      'Now, hop by hop: 3 — Divya; 4 — Gauri; 5 — Anaya; 6 — Farid; the wrap — 0 — Bhaskar; 1 — Chinmay. Seven probes, seven occupied cells, and the walk arrives back at slot 2.',
      'Check the arithmetic of the wrap: the probe sequence (2 + i) mod 7 visits 2, 3, 4, 5, 6, 0, 1 and then repeats. After m = 7 probes the sequence has visited every cell exactly once. A full table offers the second lap nothing the first lap did not have.',
      'Hence the refusal: Harsh’s insert never terminates — the unguarded loop walks the table forever. With fifteen passengers and seven slots, open addressing is not slow. It is impossible. The discipline demands α < 1, and 15 > 7 is the refusal witnessed.',
    ],
    answer: 'The table fills at the seventh insert — Gauri’s six-probe walk takes the last free cell — and Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then the lap again, forever: open addressing demands α < 1.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'The refusal is arithmetic, not slowness',
    text: 'Open addressing’s demand is not a speed guideline. It is an existence condition. The probe sequence is a permutation of the m cells — it visits each cell once and no more. So the discipline can seat at most m passengers. The (m + 1)-th insert has nowhere to land. The unguarded loop runs forever, which is why an honest implementation carries the guard and refuses. A chained table in the same state simply lengthens a chain. The desk’s honest exit is growth: grow the table to m = 31 — the move lesson 7.3 prices as the rehash — so that α falls to 15/31 ≈ 0.48. Then every probe sequence has empty cells to find. The rest of this lesson runs the probing disciplines on that grown table.',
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
    text: 'Read the refusal honestly. It is a boundary post, not a verdict against probing. It says only this: the probed table must stay below full. The desk’s response is the grown table of m = 31 slots — fifteen passengers, α = 15/31 ≈ 0.48, the honest half-full register. On that table every probe sequence has empty cells to find, and the two probing disciplines can finally show their characters. The next section runs linear probing on the grown table, hop by hop. It finds both the cheapness and the disease.',
  },
]

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part B: the
   MIDDLE third — LINEAR PROBING on the grown table m = 31 (pin B03: the
   engine’s probe census Anaya 1 … Omkar 5, the average 2.0), THE PRIMARY
   CLUSTER (pin B04: the longest run of consecutive occupied cells is 6 —
   Omkar’s 5-probe walk is the cluster’s bill), QUADRATIC PROBING named
   honestly (pin B05: the c·i + d·i² step scatters the neighbourhood but
   leaves the second clustering), and DOUBLE HASHING (pin B06: the census
   Anaya 1, Chinmay 3, Gauri 3, Harsh 3, Indrayani 2, Jayant 2 and ten
   first-probe landings — the average 1.53; the step 1 + k mod 30). */

export const blocks72b: Block[] = [
  { kind: 'heading', text: 'Linear probing on the grown table — the census of 2.0 and the cluster it builds' },

  {
    kind: 'para',
    text: 'The grown table keeps the division hash’s shape. It only changes the modulus: h(k) = k mod 31. Why thirty-one? It is prime — lesson 7.1’s good-modulus honesty, with no power of two eating the PNRs’ leading digits. Fifteen passengers in thirty-one slots price the register at α = 15/31 ≈ 0.48, the honest half-full state. Linear probing runs the same walk the seven-slot refusal began: h(k, i) = (h(k) + i) mod 31. The home first. Then one cell to the right. Then the next, wrapping past slot 30 to slot 0. The arithmetic never forgets the modulus. A walk off the right edge re-enters at the left edge, because the cells of a hash table form a ring, not a line. Remember that ring — the census below will make Omkar pay for it.',
  },

  {
    kind: 'para',
    text: 'The engine seated the fifteen passengers in arrival order. Here is the census, walked hop by hop. Anaya 41207 hashes to slot 8 and lands at once. Bhaskar 41538 hashes to slot 29 and lands at once. Chinmay 42189 also hashes to 29. He finds Bhaskar there and steps once to 30: two probes. Divya 42640 lands on 15. Esha 43311 lands on 4. Farid 43952 lands on 25. Each at the first probe. Gauri 44603 hashes to Farid’s 25 and steps once to 26. Harsh 45264 hashes to Esha’s 4 and steps once to 5. Indrayani 45905 hashes to 25 and walks 25 → 26 → 27 — three probes. Jayant 46546 finds Divya at 15 and steps to 16. Kiran 47187 finds Harsh at 5 and steps to 6. Lalita 47828 finds Gauri at 26 and walks 26 → 27 → 28. Mandar 48469 finds Jayant at 16 and steps to 17. Niraja 49110 finds Kiran at 6 and steps to 7. Then Omkar 49751, home 27, pays the census’s longest bill: 27 → 28 → 29 → 30 → 0. Four occupied cells and the wrap. He lands at slot 0 on the fifth probe. Remember that walk — it matters in a moment.',
  },

  {
    kind: 'table',
    caption: 'THE LINEAR PROBE LEDGER on m = 31 — every insert’s walk named hop by hop, the home first, then the landing. Sum the last column: 30 probes over 15 inserts, the average exactly 2.0.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '29 → 30', 'slot 30', '2'],
      ['Divya', '42640', '15', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '25 → 26', 'slot 26', '2'],
      ['Harsh', '45264', '4', '4 → 5', 'slot 5', '2'],
      ['Indrayani', '45905', '25', '25 → 26 → 27', 'slot 27', '3'],
      ['Jayant', '46546', '15', '15 → 16', 'slot 16', '2'],
      ['Kiran', '47187', '5', '5 → 6', 'slot 6', '2'],
      ['Lalita', '47828', '26', '26 → 27 → 28', 'slot 28', '3'],
      ['Mandar', '48469', '16', '16 → 17', 'slot 17', '2'],
      ['Niraja', '49110', '6', '6 → 7', 'slot 7', '2'],
      ['Omkar', '49751', '27', '27 → 28 → 29 → 30 → 0', 'slot 0', '5'],
    ],
  },

  {
    kind: 'figure',
    caption: 'The m = 31 probe ledger: the fifteen passengers in arrival order, the linear walk in the left column against the double walk in the right, hop by hop, with each walk’s probe count in its chip. The linear census pays 30 probes for the average 2.0 — Omkar’s five-probe wrap in warning red is the cluster’s bill — while the double census pays 23 for the average ≈ 1.53, no passenger above 3.',
    svg: ds72ProbeLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'Now sum the ledger. The census lands on a suspiciously round number: 30 probes across 15 inserts, an average of exactly 2.0. Next, meet the uniform-hashing ideal. That is the assumption that a key’s probe sequence is as good as a random permutation of the cells. The ideal prices an insert at no more than 1/(1 − α) ≈ 1.94 probes at α = 0.48. Lesson 7.3 derives that bound as the load-factor law. The linear census rides a hair above the ideal’s cap. And that hair is not noise. Linear probing is not uniform hashing. Its walks are consecutive runs. Its collisions become adjacencies. The geometry that follows keeps the census above the ideal. The disease has a name, and this section names it with the engine’s own witness.',
  },

  {
    kind: 'formula',
    name: 'The linear walk',
    latex: 'h(k, i) = (h(k) + i) \\bmod m',
    note: 'Home first (i = 0), then one cell right per hop. The modulus wraps the walk past slot 30 back to slot 0. Omkar’s landing is (27 + 4) mod 31 = 0 — the fifth probe.',
  },

  {
    kind: 'algorithm',
    title: 'LINEAR-INSERT — one step right, forever honest about the guard',
    lines: [
      { code: 'LINEAR-INSERT(T, k)', note: 'the grown table, m = 31, α < 1' },
      { code: '  i ← 0', note: 'the probe counter — the ledger’s row' },
      { code: '  while T[(h(k) + i) mod m] is occupied', note: 'the walk: home, then right — the modulus keeps the walk on the ring' },
      { code: '    i ← i + 1', note: 'the step is always 1 — the discipline’s whole personality, and its whole disease' },
      { code: '  T[(h(k) + i) mod m] ← k', note: 'the landing — Indrayani’s took i = 2 (25 → 26 → 27); Omkar’s took i = 4' },
    ],
    note: 'The guard of OPEN-INSERT still applies underneath: α < 1 is what keeps this loop finite. On the fifteen-key census the loop ran at most 5 times — because the table was only half full, not because the walk was short.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Omkar’s walk — the census’s longest bill',
    steps: [
      'Take the table as the fourteen earlier arrivals left it. Cells 25, 26 and 27 hold Farid, Gauri and Indrayani. Cell 28 holds Lalita. Cells 29 and 30 hold Bhaskar and Chinmay. Meanwhile slot 0 still sits free on the far side of the wrap.',
      'So, the hash: 49751 mod 31 = 27, Indrayani’s cell — the walk begins inside occupied territory.',
      'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the wrap — (27 + 4) mod 31 = 0 — free at last, on the fifth probe.',
      'Check the census: five probes, the longest bill any passenger pays on the linear table. And every cell Omkar walked through — 27, 28, 29, 30 — belongs to one run of consecutive occupied cells at the table’s right edge.',
      'Hence the reading: Omkar’s home sits inside the run, his bill is the run’s bill, and his landing at slot 0 founds a new occupied cell on the far side of the wrap. The walk is lawful and cheap by array standards — and it is a symptom, which the next section names.',
    ],
    answer: 'Omkar walks 27 → 28 → 29 → 30 → 0: five probes, the linear census’s longest, wrapping past the table’s edge — his home sits inside the run of six.',
  },

  {
    kind: 'para',
    text: 'Lay the fifteen landings on the strip. Now read the runs of consecutive occupied cells — the little traffic jams. The census: slot 0 alone — Omkar’s wrapped landing, a run of 1. Slots 4 through 8 — Esha, Harsh, Kiran, Niraja, Anaya — a run of 5. Slots 15 through 17 — Divya, Jayant, Mandar — a run of 3. And slots 25 through 30 — Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay — the longest run, 6. The engine verifies it. After the fifteen inserts, the longest run of consecutive occupied cells on the linear table is 6. That run is **primary clustering** — the disease of linear probing made visible on the register.',
  },

  {
    kind: 'table',
    caption: 'The run census — the four runs of consecutive occupied cells after the fifteen linear inserts. The runs sum to 15 passengers; the longest, the primary cluster at slots 25 – 30, is Omkar’s five-probe bill drawn as one block.',
    head: ['The run', 'Slots', 'The passengers, in cell order', 'Length'],
    rows: [
      ['the wrapped landing', '0', 'Omkar', '1'],
      ['the morning run', '4 – 8', 'Esha · Harsh · Kiran · Niraja · Anaya', '5'],
      ['the pair run', '15 – 17', 'Divya · Jayant · Mandar', '3'],
      ['THE PRIMARY CLUSTER', '25 – 30', 'Farid · Gauri · Indrayani · Lalita · Bhaskar · Chinmay', '6'],
    ],
  },

  {
    kind: 'para',
    text: 'Why do runs grow? Because a run absorbs homes. An insert lands in the first empty cell at or after its home. So an empty cell preceded by i occupied cells receives the next landing whenever the newcomer’s home is any of those i cells, or the cell itself. That is a probability of (i + 1)/m. A run of length L therefore collects a share (L + 1)/m of all future landings. The longer the run, the larger its share. The rich get richer, and the average search climbs with every absorption. And this roster caught the mechanism in the act. The home-25 trio — Farid, Gauri, Indrayani — stacked into 25, 26, 27. Lalita’s home 26 then fed the run a fourth cell. Bhaskar’s and Chinmay’s homes at 29 sat beside it. By Omkar’s arrival the run of six owned the whole right edge of the table.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Primary clustering, named',
    text: 'Long runs of occupied cells build up, and they raise the average search time. Why? An empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. So runs grow faster than their share of the table, and the average climbs with every absorption. The engine’s witness: the run of six at slots 25 – 30, and Omkar’s five-probe walk through it. The discipline’s second structural fact sharpens the disease. The initial probe determines the entire sequence. A linear table owns only m = 31 distinct probe sequences — one per home. So every home-25 key walks the same cells in the same order.',
  },

  {
    kind: 'para',
    text: 'Notice what the cluster is not. It is not fullness. At α = 0.48 the table is barely half occupied — sixteen empty cells. And still Omkar walked five probes. Why? His home sat inside a run that consecutive homes had stacked. The disease is geometric. Linear probing converts every collision into adjacency, and adjacency compounds. A repair that only grows the table would thin the cluster. But it would keep the geometry that builds it. The repair must change the shape of the walk itself. The register names two such repairs — one partial, one thorough. Let us meet them both.',
  },

  {
    kind: 'para',
    text: 'The partial repair is **quadratic probing**. Replace the step of 1 with a step that grows with the probe number: h(k, i) = (h(k) + c·i + d·i²) mod m, with c and d positive constants. The idea is exactly to scatter the immediate neighbourhood. A colliding key no longer shadows the cluster’s edge. Its first hop jumps c + d cells. Its second jumps 2c + 4d. Its third jumps 3c + 9d. The offsets grow quadratically, and the walk leaves home’s vicinity almost at once. But the honest trade is the one the register refuses to hide. The initial probe still determines the entire sequence. Two keys sharing a home share the whole walk — h(k, 0) equal implies h(k, i) equal for every i. They ride the same quadratic ladder in the same order. That is **secondary clustering**, the second disease. It is milder than the primary disease, since the shared walk at least leaves the neighbourhood. But it is real, and on a crowded table it stacks walkers exactly as the linear walk stacks neighbours.',
  },

  {
    kind: 'equation',
    latex: 'h(k, i) = (h(k) + c \\cdot i + d \\cdot i^2) \\bmod m',
    note: 'Quadratic probing: c and d positive constants. The growing step scatters the immediate neighbourhood. But the initial probe still determines the entire sequence — the second clustering, keys sharing a home sharing the whole walk.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Linear probing — the step is 1: the cheapest arithmetic, the worst geometry; collisions become adjacencies, adjacencies become clusters, and the run of six is the census’s receipt.',
      'Quadratic probing — the step is c·i + d·i²: the neighbourhood is scattered, but the home determines the whole walk, so the second clustering remains: only m distinct probe sequences.',
      'Double hashing — the step is a second hash h₂(k): the home and the step both depend on the key, so walkers from one home travel apart, and the probe sequences number m(m − 1) = 930 on this table.',
      'The shared law — all three are permutations of the m cells when the arithmetic is kept honest, so all three can seat at most m passengers and demand α < 1: the refusal of the seven-slot table belongs to the family, not to one member.',
    ],
  },

  { kind: 'heading', text: 'Double hashing — the second hash spreads the walk' },

  {
    kind: 'para',
    text: 'The thorough repair gives each key its own stride — its own step size. **Double hashing** probes with h(k, i) = (h₁(k) + i · h₂(k)) mod m. Here h₁(k) = k mod 31 is the familiar division hash — the home. And h₂(k) = 1 + (k mod 30) is a second, independent verdict: the offset that every hop adds. Two keys may share a home and still walk apart, because their steps differ. A key’s walk is its own arithmetic progression around the ring — not a shared queue, and not a shared ladder. One condition keeps the walk lawful: the step must be coprime to m. Otherwise the walk cycles through a subset of cells and misses the empty ones. Here the prime modulus pays its second dividend. Every step from 1 to 30 is coprime to 31. So no key can be trapped short of a free cell. Now watch the same fifteen keys walk it.',
  },

  {
    kind: 'para',
    text: 'The engine ran the same fifteen keys, in the same arrival order, on the same table. The census is startlingly cleaner. Ten of the fifteen land at the first probe: Anaya (home 8), Bhaskar (29), Divya (15), Esha (4), Farid (25), Kiran (5), Lalita (26), Mandar (16), Niraja (6) and Omkar (27) all find their homes free. Now the five who walk. Chinmay 42189, home 29 behind Bhaskar, steps by his own stride 10: 29 → 8 — Anaya — → 18. He lands at slot 18 on the third probe, far from home. Gauri 44603, home 25 behind Farid, steps by 24: 25 → 18 — Chinmay’s landing — → 11. Three probes. Harsh 45264, home 4 behind Esha, steps by 25: 4 → 29 — Bhaskar — → 23. Three probes. Indrayani 45905, home 25, steps by 6: 25 → 0. Two probes. Jayant 46546, home 15, steps by 17: 15 → 1. Two probes. The sum: 23 probes over 15 inserts, an average of 23/15 ≈ 1.53 — against linear’s 30 and 2.0 on the identical roster. Same table. Same keys. Very different bills.',
  },

  {
    kind: 'table',
    caption: 'THE DOUBLE-HASH LEDGER on m = 31 — the same roster, the second hash’s step named per key, every walk hop by hop. Ten first-probe landings, three 3-probe walks scattered far from their homes, two 2-probe walks: 23 probes, the average ≈ 1.53.',
    head: ['Passenger', 'PNR', 'Home k mod 31', 'Step 1 + (k mod 30)', 'The walk, hop by hop', 'Lands', 'Probes'],
    rows: [
      ['Anaya', '41207', '8', '18', '8', 'slot 8', '1'],
      ['Bhaskar', '41538', '29', '19', '29', 'slot 29', '1'],
      ['Chinmay', '42189', '29', '10', '29 → 8 → 18', 'slot 18', '3'],
      ['Divya', '42640', '15', '11', '15', 'slot 15', '1'],
      ['Esha', '43311', '4', '22', '4', 'slot 4', '1'],
      ['Farid', '43952', '25', '3', '25', 'slot 25', '1'],
      ['Gauri', '44603', '25', '24', '25 → 18 → 11', 'slot 11', '3'],
      ['Harsh', '45264', '4', '25', '4 → 29 → 23', 'slot 23', '3'],
      ['Indrayani', '45905', '25', '6', '25 → 0', 'slot 0', '2'],
      ['Jayant', '46546', '15', '17', '15 → 1', 'slot 1', '2'],
      ['Kiran', '47187', '5', '28', '5', 'slot 5', '1'],
      ['Lalita', '47828', '26', '9', '26', 'slot 26', '1'],
      ['Mandar', '48469', '16', '20', '16', 'slot 16', '1'],
      ['Niraja', '49110', '6', '1', '6', 'slot 6', '1'],
      ['Omkar', '49751', '27', '12', '27', 'slot 27', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the two censuses side by side, right where the cluster lived. Linear probing seated the home-25 trio Farid, Gauri and Indrayani at 25, 26, 27 — three keys in three consecutive cells. The run grew from there into the six that Omkar paid for. Double hashing seats the same trio at 25, 11 and 0. The same three homes, scattered into three regions of the table. Why? Gauri strides 24 and Indrayani strides 6. Neither follows the other’s footprints. And Omkar himself — the linear census’s longest bill at five probes — lands at his home 27 at the first probe in the double table. The walkers who would have stacked beside him were scattered away before he arrived. The step does not shrink the table. It does not shrink the load. It changes the geometry of every collision after the first — and the cluster never forms.',
  },

  {
    kind: 'formula',
    name: 'The double-hash walk',
    latex: 'h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m, \\qquad h_2(k) = 1 + (k \\bmod (m - 1))',
    note: 'On m = 31 the steps run from 1 to 30, all coprime to the prime modulus. So every walk can reach every cell. The engine’s census: 23 probes over 15 inserts, an average of ≈ 1.53 — against linear’s 2.0 with the 6-cluster.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Chinmay walks by his own stride — the step witnessed',
    steps: [
      'Take the double table as the engine built it. Chinmay 42189 arrives third — after Anaya, seated at slot 8, and Bhaskar, seated at slot 29.',
      'So, the two hashes: h₁ = 42189 mod 31 = 29 — Bhaskar’s occupied cell — and the stride h₂ = 1 + (42189 mod 30) = 1 + 9 = 10.',
      'Now, the walk: (29 + 10) mod 31 = 8 — Anaya’s cell, occupied. Then (8 + 10) mod 31 = 18 — free. Chinmay lands at slot 18 on the third probe.',
      'Check the honesty against the other discipline. Three probes is Chinmay’s bill under double hashing. Under linear probing he paid two, walking 29 → 30 and stacking the cluster’s edge. Double hashing does not make every key cheaper; it removes the stacking — and the averages tell that story: 2.0 falls to ≈ 1.53.',
      'Hence the scatter: Chinmay’s landing sits 11 cells from his home, in a region no other walker of that neighbourhood visits. He and Bhaskar share exactly one cell of their walks — the home — and nothing after it.',
    ],
    answer: 'Chinmay hashes home to 29 and strides by 10: 29 → 8 → 18, landing at slot 18 on the third probe — his walk shares only the home with Bhaskar’s.',
  },

  {
    kind: 'para',
    text: 'One more structural fact earns the discipline its name in the register. A linear table owns exactly m = 31 distinct probe sequences — one per home, the initial probe determining everything. A quadratic table owns the same count. A double-hashed table pairs each of the 31 homes with each of the 30 strides. That is m(m − 1) = 930 distinct walks. Two keys share a whole walk only when they share both hash verdicts — a coincidence the birthday arithmetic prices as rare. That is why the register treats double hashing as the closest practical cousin of the ideal uniform hashing the 1.94 bound assumes. Not because any single walk is shorter. Because the walks refuse to coincide. The price of the stride is a second hash computation per walk — cheap arithmetic against the cluster’s compounding bill. And the same α < 1 refusal stays, which no member of the probing family escapes.',
  },

  {
    kind: 'para',
    text: 'So: the same roster, one grown table, three disciplines — and the plate is set for the comparison. Chaining seated all fifteen in seven slots and billed the average at 1 + α ≈ 3.14 in its over-full honesty. Linear probing seated them in thirty-one slots and billed 2.0, with a cluster of six. Double hashing seated them again and billed ≈ 1.53, with no walk above three. One roster, three very different stories. The last third of the lesson sets the three side by side — and hands the whole arithmetic to the load-factor laws of lesson 7.3.',
  },
]

/* Seat 7.2 — “Collision Resolution: Chaining versus Probing”. Part C: the
   LAST third — THE COMPARISON PLATE (pin B07: chaining with its chains of 3
   on the seven-slot table, linear probing with the average 2.0 and the
   6-cluster, double hashing with the average 1.53 — one roster, three
   disciplines) and the GATE S4 lens (pin B08: probe-sequence traces — where
   a named key lands after each discipline) — plus the quiz (pinned key
   [1, 2, 0, 4, 0]) and the exercises (6 questions across L1/L2/L3) with the
   two SOLUTION builders from part A: ds72ClusterSvg() (the 6-cluster
   drawn) and ds72RefusalSvg() (the eighth key probing forever). */

export const blocks72c: Block[] = [
  { kind: 'heading', text: 'The comparison plate — one roster, three disciplines' },

  {
    kind: 'para',
    text: 'Set the three disciplines side by side on the one roster that tested them all. How did each one fare? Separate chaining on the seven-slot table: α = 15/7 ≈ 2.14, the over-full state. It seated all fifteen passengers in chains of at most 3. It billed the average search at 1 + α ≈ 3.14. And it never refused an arrival — because the passengers live in nodes outside the slots. Linear probing on the grown table: α = 15/31 ≈ 0.48. The average insert paid 2.0 probes. The worst walk paid 5. And the table’s right edge carries the run of six. Double hashing on the same grown table: the same fifteen homes, the average ≈ 1.53, no walk above 3. The scatter meant the cluster never formed at all. And that is the whole plate, honestly.',
  },

  {
    kind: 'table',
    caption: 'The comparison census on one plate — the same fifteen passengers under chaining, linear probing and double hashing. The first row prices the over-full state only chaining can occupy; the last three share the grown table and its α = 0.48.',
    head: ['Discipline', 'Table', 'Load factor α', 'The worst witness', 'The average bill'],
    rows: [
      ['Separate chaining', 'm = 7', '15/7 ≈ 2.14', 'the chain of 3 — Kiran, third at slot 0', '1 + α ≈ 3.14'],
      ['Separate chaining, grown', 'm = 31', '15/31 ≈ 0.48', 'the longest chain still runs 3 — lesson 7.3’s rehash census', '1 + α ≈ 1.48'],
      ['Linear probing', 'm = 31', '15/31 ≈ 0.48', 'Omkar — 5 probes into the 6-cluster at slots 25 – 30', '2.0'],
      ['Double hashing', 'm = 31', '15/31 ≈ 0.48', 'Chinmay, Gauri and Harsh — 3 probes each, scattered landings', '≈ 1.53'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate honestly, because the numbers do not sit on one axis. The chained 3.14 was paid on the over-full table — a state the probing family cannot enter at all, as the refusal witnessed. On the same thirty-one-slot table the chaining law bills 1 + 0.48 ≈ 1.48. That is cheaper per search than either probing discipline on this register. But the chained table pays a node and a pointer for every passenger beyond the array. The probed table pays nothing but the array itself. Memory against probes is the family trade. And every number on the plate is an average with a birthday honesty underneath. Lesson 7.3’s rehash census finds the longest direct-hash chain still running 3 even on the grown table. The guarantees are on average, not per slot.',
  },

  {
    kind: 'para',
    text: 'The examiner’s favourite form draws one named key through the whole plate. It is the probe-sequence trace: where does this passenger land after each discipline? Omkar 49751 is the register’s chosen witness. Under chaining he rides third in slot 2’s chain, Esha → Harsh → Omkar, and his search walks three nodes. Under linear probing he hashes to 27 and walks 27 → 28 → 29 → 30 → 0. He lands at slot 0 on the fifth probe — the wrap, the cluster’s bill. Under double hashing he hashes home to 27 with stride 12 and finds it free. The earlier walkers were scattered away from his neighbourhood. He lands at the first probe. One passenger, three landings, three bills: 3, 5 and 1 probes. Chinmay 42189 is the honest counterweight. He is third in no chain at all — he sits second in slot 0’s chain under chaining. He pays 2 under linear probing (29 → 30) but 3 under double hashing (29 → 8 → 18). A reminder: the disciplines are averages, and the single key can pay either way.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. One passenger, three landings — Omkar traced under every discipline',
    steps: [
      'Take Omkar 49751 and the three tables as the engine built them: the chained seven-slot census, the linear thirty-one-slot census, and the double thirty-one-slot census.',
      'So, chaining first: 49751 mod 7 = 2, and slot 2’s chain reads Esha → Harsh → Omkar — Omkar rides third, and his audit search walks three nodes.',
      'Now, linear probing: 49751 mod 31 = 27, and the walk runs 27 → 28 → 29 → 30 → 0 — five probes, wrapping past the table’s right edge, the 6-cluster’s bill.',
      'Check, double hashing: h₁ = 27 and the stride h₂ = 1 + (49751 mod 30) = 1 + 11 = 12. Slot 27 sits empty in the double table — Indrayani walked to 0, Gauri to 11 — so Omkar lands at home on the first probe.',
      'Hence the trace family the register demands: the same passenger is seated at slot 2 (third of a chain), at slot 0 (after a five-probe walk) and at slot 27 (at once) — three landings for one key, and each walk named hop by hop: the home, then the walk, then the landing.',
    ],
    answer: 'Omkar lands third in slot 2’s chain under chaining, at slot 0 after the five-probe wrap under linear probing, and at his home 27 on the first probe under double hashing — the same key, three landings.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE lens: probe-sequence traces',
    text: 'Standing families in the Section 4 register: given the hash, the modulus and the discipline, trace a named key’s landing. Name the home, then the walk, then the landing, hop by hop. The traps are structural. Trap one: forgetting the wrap. Omkar’s linear landing is 0, not 31 — the walk is (h + i) mod m, and the cells form a ring. Trap two: assuming the linear step inside double hashing. The stride is h₂(k), key-dependent — Chinmay strides 10 while Bhaskar strides 19, and that is the whole point of the second hash. Trap three: forgetting the refusal. Asked whether the fifteenth key can be inserted into a seven-slot probed table, the answer is that it cannot — the table fills at the seventh insert, and open addressing demands α < 1.',
  },

  {
    kind: 'para',
    text: 'The lesson’s censuses all reduce, in the end, to one variable. The chaining average 1 + α. The probing bound 1/(1 − α) ≈ 1.94 at α = 0.48. The growth decision that moved the roster from the refused seven slots to the honest half-full thirty-one. These are the laws of α, and they belong to lesson 7.3. That lesson derives them, pays the rehash census, and closes the unit’s honest account: the one-probe promise, priced. What this lesson owns is the mechanism underneath every one of those laws. Where does the colliding passenger live? In a chain that tolerates any crowd, or on a walk whose shape decides whether the table clusters. The next lesson prices it all.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The desk tries open addressing on the seven-slot table with the full fifteen-passenger roster. What honestly happens?',
        options: [
          'All fifteen land — the probe walk makes over-filling legal, because an occupied cell simply passes the key along to the next.',
          'The seventh insert — Gauri, walking 6 → 0 → 1 → 2 → 3 → 4 to find the last free cell — fills the table, and the eighth, Harsh, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: a full table owns no empty cell, and open addressing demands α < 1.',
          'The eighth key overwrites the oldest passenger — the table stays at seven and the hash quietly recycles Anaya’s berth.',
          'The table grows to fifteen slots as part of the insert itself — the refusal never happens, because growth is built into the probe loop.',
          'The eighth key is hashed again with a second modulus until it fits — the double-hash escape from over-fullness.',
        ],
        answer: 1,
        explain:
          'Option 1 is the refusal witnessed. Gauri’s six-probe walk takes the last free cell at the seventh insert. Harsh’s walk then visits all seven occupied cells before repeating the lap. The discipline can seat at most m = 7 passengers, so 15 > 7 is impossible, not merely slow. Option 0 claims chaining’s privilege for probing. A walk can pass a key along occupied cells, but it cannot create a cell to pass to — the probe sequence is a permutation of the m cells and nothing more. Option 2 loses a passenger outright. No resolution discipline overwrites, because the table’s first duty is to find every seated key again. Option 3 names the honest fix but hides it in the wrong place: growth is the desk’s separate decision — the rehash of lesson 7.3 — not a step the probe loop takes by itself. Option 4 confuses the stride with a rescue. Re-hashing changes the walk’s shape, but with all seven cells occupied, every walk of every stride finds only occupied cells. The refusal is arithmetic, not routing.',
      },
      {
        q: 'On the seven-slot chained table — fifteen passengers, α = 15/7 ≈ 2.14 — what is the honest bill: the average law and the worst walk?',
        options: [
          'The chained table refuses too: fifteen passengers cannot share seven slots in any discipline.',
          'Every search pays exactly one probe — the chain is part of the slot, so the load factor never matters.',
          'The average search walks 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic — while the worst search walks the longest chain of 3: chaining tolerates α > 1, and the seven-slot table holds all fifteen honestly.',
          'The average search walks 15 probes — a chain is a list, and searching a list is a linear scan of every passenger.',
          'The average is exactly 2.14 — the leading 1 of the law is paid only when a slot sits empty.',
        ],
        answer: 2,
        explain:
          'Option 2 is the register’s law. The average chained search bills 1 + α — the leading 1 for the hash, α for the expected traffic of the chain holding the key. So the bill is 1 + 2.14 ≈ 3.14, and the worst walk is the chain of 3, Kiran third at slot 0. The over-full state is legal because the passengers live in nodes outside the table. Option 0 projects the probing family’s existence condition onto chaining. Chaining has none — it is exactly the discipline that tolerates α > 1. Option 1 forgets the walk entirely. The slot is found in one hash, but the passenger sits in a chain that must be walked node by node. Option 3 prices the degenerate case as the average. Only if all fifteen shared one home would a search scan the whole roster — the birthday arithmetic makes that far end improbable, while the law prices the honest middle. Option 4 mangles the law’s bookkeeping. The leading 1 is the hash computation, paid on every search regardless of empty slots; α alone is the traffic term.',
      },
      {
        q: 'Omkar 49751 books onto the linear-probed table of m = 31 after the fourteen earlier arrivals. Name his home, his walk and his landing.',
        options: [
          'Home h(k) = 49751 mod 31 = 27; the walk runs 27 → 28 → 29 → 30, then wraps — (27 + 4) mod 31 = 0 — and he lands at slot 0 on the fifth probe: the 6-cluster’s bill.',
          'Home 27, and the walk ends there — the cluster never touches the last arrival; 1 probe.',
          'Home 27 → 28: the second cell is free, so he lands at 28 on the second probe.',
          'Home 27 → 26 → 25: the walk runs downward from the home and lands at 25 on the third probe.',
          'Home 27 → 28 → 29: he lands at 29 on the third probe, at the first cell whose passenger has left.',
        ],
        answer: 0,
        explain:
          'Option 0 is the census’s longest bill, walked lawfully. The home is 49751 mod 31 = 27. Cells 28, 29 and 30 hold Lalita, Bhaskar and Chinmay. The fifth hop wraps past the right edge by (27 + 4) mod 31 = 0, and slot 0 — free — is the landing. Option 1 denies the census: slot 27 holds Indrayani, whose home-25 walk stacked the very cluster Omkar now pays for. Option 2 stops the walk a hop early — 28 holds Lalita, so the walk must continue. Option 3 reverses the discipline. Linear probing steps right, (h + i) mod m, never left — a downward walk is not among the family’s moves. Option 4 invents a departure. Nothing in an insert-only census leaves the table, and cell 29 holds Bhaskar in any case.',
      },
      {
        q: 'The register names quadratic probing honestly. Which statement is the true one?',
        options: [
          'Quadratic probing eliminates clustering — the c·i + d·i² step scatters every walk, so no runs ever build.',
          'Quadratic probing owns more distinct probe sequences than double hashing — the quadratic step beats the second hash at its own game.',
          'Its second clustering arises when two keys with different homes nonetheless walk the same cells.',
          'Quadratic probing demands α > 1 — it is the over-full specialist of the probing family.',
          'The c·i + d·i² step scatters the immediate neighbourhood, but two keys sharing a home share the whole walk — the second clustering — so only m distinct probe sequences exist, exactly as in linear probing.',
        ],
        answer: 4,
        explain:
          'Option 4 states the honest trade. The growing step carries a colliding key out of the home’s vicinity — the first hop jumps c + d cells, the second 2c + 4d. But the initial probe still determines the entire sequence: h(k, 0) equal implies h(k, i) equal for every i. So home-sharers walk together, and the count of distinct sequences stays at m. Option 0 overclaims. The second clustering is precisely the residual disease the step cannot touch. Option 1 inverts the register: the quadratic table owns m probe sequences, one per home, while the double-hashed table pairs m homes with m − 1 strides — 930 on this table. Option 2 misstates the mechanism. Home-sharers, not different-homers, are the ones who coincide — different homes give different ladders from the very first hop. Option 3 confuses the families. Every probing discipline demands α < 1 — the refusal belongs to the family — and tolerating over-fullness is chaining’s distinction alone.',
      },
      {
        q: 'Chinmay 42189 walks by double hashing on m = 31. Name his home, his stride and his landing.',
        options: [
          'Home h₁(k) = 42189 mod 31 = 29; stride h₂(k) = 1 + (42189 mod 30) = 10; the walk 29 → 8 → 18 lands at slot 18 on the third probe.',
          'Home 29; stride 1 — the smallest stride keeps him near home; he lands at 30 on the second probe.',
          'Home 29; stride 19 — Bhaskar’s stride, since the two share a home and must share a walk; he lands at 8 on the second probe.',
          'Home 8 — the second hash replaces the first whenever the first collides; stride 10; he lands at 18 on the second probe.',
          'Home 29; stride 10; the walk 29 → 30 → 0 wraps the table’s edge and lands at 0 on the third probe.',
        ],
        answer: 0,
        explain:
          'Option 0 is the engine’s trace. The home is 42189 mod 31 = 29, Bhaskar’s occupied cell. The stride is 1 + (42189 mod 30) = 1 + 9 = 10, Chinmay’s own second verdict. The hops run (29 + 10) mod 31 = 8 — Anaya’s cell — and (8 + 10) mod 31 = 18, free, the landing on the third probe. Option 1 invents a minimum-stride rule. The stride is a hash, not a choice, and it is key-dependent. Option 2 is linear thinking. Sharing a home does not mean sharing a stride: Bhaskar’s stride 19 belongs to Bhaskar alone, and home-sharers walking apart is the whole point of the second hash. Option 3 demotes the second hash to a fallback. Both hashes are computed before any walk begins, and the home stays 29. Option 4 borrows linear probing’s step. The walk advances by h₂ = 10 per hop, not by 1, so it never touches 30 or 0.',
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
            q: 'The chained audit. Go back to the seven-slot chained table of lesson 7.1’s census. The desk searches Kiran 47187. Name her hash, her chain in order, and the node reads her search pays. Then name the two numbers the register attaches to this table: the worst chained walk and the law’s average 1 + α.',
            solution: [
              'Take the chained table as the census printed it: slot 0 owns the chain Bhaskar → Chinmay → Kiran, and Kiran books third in that chain of three.',
              'So, the hash: 47187 mod 7 = 0 — the desk follows slot 0’s chain head.',
              'Now, the walk: Bhaskar’s node is read and mismatched (1). Chinmay’s node is read and mismatched (2). Kiran’s node is read and found (3). Three node reads — the roster’s worst chained walk.',
              'Check the average law: α = n/m = 15/7 ≈ 2.14. So the register bills the average search at 1 + α ≈ 3.14 — the hash’s leading 1 plus the chain traffic.',
              'Hence the two numbers the register attaches. The worst walk is the chain of 3 — Kiran, third at slot 0. And the average bill is 1 + α ≈ 3.14 at α = 2.14 — a state chaining tolerates and open addressing cannot.',
            ],
            answer:
              'Kiran hashes to slot 0 and walks three nodes — Bhaskar, then Chinmay, then Kiran — the roster’s worst chained walk; the table’s average bill is 1 + α ≈ 3.14 at α = 15/7 ≈ 2.14.',
          },
          {
            q: 'The refusal, witnessed end to end. The desk tries open addressing with the fifteen-passenger roster on the seven-slot table. Name which insert fills the table, the walk that insert pays, and what the eighth arrival does. Then state the law the experiment witnesses.',
            solution: [
              'Take the seven-slot table empty, with the roster arriving in order: Anaya home 5, Bhaskar home 0, Chinmay home 0, Divya home 3, Esha home 2, Farid home 6. Six arrivals and six occupied cells — after Chinmay’s single-step walk to slot 1.',
              'So, the seventh insert. Gauri 44603 hashes home to 6 — Farid’s cell — and walks 6 → 0 → 1 → 2 → 3 → 4. Six probes. She lands at slot 4, the last empty cell on the table: α = 7/7 = 1.',
              'Now, the eighth arrival. Harsh 45264 hashes to 2 — Esha’s cell — and walks 2 → 3 → 4 → 5 → 6 → 0 → 1. Seven probes. Every cell is occupied.',
              'Check the wrap: the sequence (2 + i) mod 7 has now visited every cell exactly once. The second lap repeats the first. No empty cell exists for the walk to find, so the unguarded loop never ends.',
              'Hence the law the experiment witnesses: open addressing demands α < 1, and 15 > 7 is the refusal. The table must grow to m = 31 (lesson 7.3’s rehash) before the probing family can seat this roster at all.',
            ],
            answer:
              'Gauri’s six-probe walk — 6 → 0 → 1 → 2 → 3 → 4 — fills the last cell at the seventh insert; Harsh, the eighth, walks 2 → 3 → 4 → 5 → 6 → 0 → 1 and then repeats the lap forever: open addressing demands α < 1.',
            figures: [
              {
                caption:
                  'The refusal for this solution: the full seven-slot table drawn as a ring, every cell occupied after Gauri’s sixth-probe walk, with Harsh’s walk traced clockwise from his home slot 2 through every occupied cell — probe badges one to seven — and the dashed arc beginning the second lap; the fill ledger of the seven inserts and the refusal census fill the right panel.',
                svg: ds72RefusalSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The wrap, traced. On the linear-probed m = 31 table, after the fourteen earlier inserts, Omkar 49751 books. Name his home, each hop with its occupant, the arithmetic of the wrap, and his landing. Then set his bill against the census average.',
            solution: [
              'Take the table’s right edge as the fourteen inserts left it: 25 Farid, 26 Gauri, 27 Indrayani, 28 Lalita, 29 Bhaskar, 30 Chinmay — and slot 0 free across the wrap.',
              'So, the hash: 49751 mod 31 = 27 — Indrayani’s occupied cell, and the walk begins inside occupied territory.',
              'Now, hop by hop: 28 — Lalita; 29 — Bhaskar; 30 — Chinmay; the next hop is (27 + 4) mod 31 = 0, which re-enters at the table’s left edge — free, and Omkar lands at slot 0.',
              'Check the bill: 5 probes, the census’s longest, against the average of 30/15 = 2.0. Omkar pays two and a half times the average insert of his own roster.',
              'Hence the reading: his home 27 sits inside the run of six at slots 25 – 30, and the walk he pays is that cluster’s bill — the disease the next discipline must cure.',
            ],
            answer:
              'Omkar hashes to 27 and walks 27 → 28 → 29 → 30 → 0 — five probes, the wrap arithmetic (27 + 4) mod 31 = 0 — against the census average of 2.0: the 6-cluster’s bill.',
          },
          {
            q: 'The stride witnessed, twice. Under double hashing on m = 31, Gauri 44603 and Indrayani 45905 both hash home to slot 25 — Farid’s cell. Name each one’s stride, walk and landing, and say what the two landings did to the cluster that linear probing built.',
            solution: [
              'Take the double table at their arrivals: Farid landed at 25 on his first probe; Chinmay, earlier, had landed at 18; Anaya at 8; Bhaskar at 29.',
              'So, Gauri: h₁ = 44603 mod 31 = 25, occupied by Farid; her stride is h₂ = 1 + (44603 mod 30) = 1 + 23 = 24.',
              'Now, her walk: (25 + 24) mod 31 = 18 — occupied by Chinmay; (18 + 24) mod 31 = 42 mod 31 = 11 — free, and Gauri lands at slot 11 on the third probe.',
              'Check Indrayani: the same home h₁ = 25, but her stride is h₂ = 1 + (45905 mod 30) = 1 + 5 = 6; the walk (25 + 6) mod 31 = 0 — free — and she lands at slot 0 on the second probe.',
              'Hence the scatter: the same three homes that linear probing stacked at 25, 26 and 27 land at 25, 11 and 0 under double hashing. The run never forms. Omkar’s later home 27 sits free for his first-probe landing. And the table’s average falls to 23/15 ≈ 1.53, with no walker above 3 probes.',
            ],
            answer:
              'Gauri strides 24: 25 → 18 → 11, three probes; Indrayani strides 6: 25 → 0, two probes — the home-25 trio scatters to 25, 11 and 0, and the cluster never forms.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The cluster audit. After the fifteen linear inserts on m = 31, give the census of runs of consecutive occupied cells. Name the longest run and its members. Price Omkar’s walk as its bill. And state the mechanism that makes runs grow.',
            solution: [
              'Take the occupied cells as the ledger left them: 0; 4 through 8; 15 through 17; 25 through 30 — fifteen passengers in four runs.',
              'So, the census of runs: a run of 1 (slot 0, Omkar’s wrapped landing), a run of 5 (slots 4 – 8: Esha, Harsh, Kiran, Niraja, Anaya), a run of 3 (slots 15 – 17: Divya, Jayant, Mandar) and the run of 6 (slots 25 – 30: Farid, Gauri, Indrayani, Lalita, Bhaskar, Chinmay) — and 1 + 5 + 3 + 6 = 15 accounts for every passenger.',
              'Now, the longest run: 6, the primary cluster. Omkar’s home 27 sits inside it. His walk 27 → 28 → 29 → 30 → 0 pays 5 probes, the census’s longest bill — which is why the register calls his walk the cluster’s bill.',
              'Check the mechanism: an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m. The run of 6 collects 7/31 of all future homes. So it grows faster than its share of the table.',
              'Hence the diagnosis: at α = 0.48 the table is half empty. The cluster is not fullness but geometry — collisions converted into adjacency. And the repair must change the walk’s shape, which double hashing’s stride does: average ≈ 1.53 and no run of six.',
            ],
            answer:
              'The runs are 1, 5, 3 and 6 — the longest at slots 25 – 30, Farid through Chinmay — and Omkar’s five-probe walk is its bill; runs grow because an empty cell preceded by i occupied cells receives the next landing with probability (i + 1)/m.',
            figures: [
              {
                caption:
                  'The primary cluster for this solution: the thirty-one-cell strip after the fifteen linear inserts with the six-cell run at slots 25 – 30 outlined in warning red, Omkar’s five-probe walk drawn as amber badges over cells 27, 28, 29, 30 and the wrapped landing at 0, and the run census 1 · 5 · 3 · 6 with the (i + 1)/m mechanism named below.',
                svg: ds72ClusterSvg(),
              },
            ],
          },
          {
            q: 'The comparison plate, written out. For the same fifteen-passenger roster, give the average search bill under chaining on the seven-slot table, under chaining on the grown table, under linear probing, and under double hashing on the grown table. Then state honestly which of the four numbers are comparable and which are not.',
            solution: [
              'Take the four states. The chained seven-slot table sits at α = 15/7 ≈ 2.14. The chained thirty-one-slot table sits at α = 15/31 ≈ 0.48. And the linear- and double-probed thirty-one-slot tables both sit at α = 0.48.',
              'So, the chained bills. The law is 1 + α. The seven-slot table bills 1 + 2.14 ≈ 3.14 — the honest over-full price. The grown chained table bills 1 + 0.48 ≈ 1.48.',
              'Now, the probed bills. Linear probing pays 30 probes over 15 inserts — an average of 2.0, with the 6-cluster’s disease. Double hashing pays 23 — an average of ≈ 1.53, no walk above three probes.',
              'Check the comparability. The two probing bills and the grown chained bill sit on the same table and the same α = 0.48 — 1.48 against 2.0 against 1.53. The 3.14 belongs to the over-full state that only chaining can occupy at all.',
              'Hence the honest reading. On the same table chaining bills the least on average, but it pays a node and a pointer per passenger outside the array. Double hashing bills ≈ 1.53, with no auxiliary memory and no cluster. Linear probing bills 2.0, with the cheapest arithmetic of the three. The plate is a trade, not a winner — and the α laws of lesson 7.3 are its derivation.',
            ],
            answer:
              'Chaining: 1 + α ≈ 3.14 on the over-full seven-slot table and ≈ 1.48 on the grown table; linear probing: 2.0 with the 6-cluster; double hashing: ≈ 1.53 — the last three share α = 0.48, while the 3.14 prices the over-full state only chaining tolerates.',
          },
        ],
      },
    ],
  },
]


export const lesson72: Lesson = {
  id: 'ds-collision-resolution-chaining-probing',
  number: '7.2',
  title: 'Collision Resolution: Chaining versus Probing',
  concepts: [
          'SEPARATE CHAINING on the seven-slot table — the worst walk 3, the average 1 + α',
          'THE OPEN-ADDRESSING REFUSAL: the eighth key probes forever — the α < 1 law witnessed',
          'LINEAR PROBING on m = 31 — the probe census averaging 2.0 with Omkar’s 5-probe bill',
          'THE PRIMARY CLUSTER of 6 — the clustering disease named; quadratic probing named honestly',
          'DOUBLE HASHING on the same table — the census averaging 1.53',
  ],
  objectives: [
          'Walk the chains on the seven-slot table: Kiran’s worst-case 3-probe walk',
          'Witness the refusal: 15 keys into 7 slots — the eighth probes forever',
          'Trace the linear probe ledger on m = 31: the census, the cluster, the bill',
          'Trace the double-hash ledger: the same keys averaging 1.53',
          'Compare the disciplines on one plate: chaining, linear, double',
  ],
  prerequisites: ['ds-hash-functions-direct-address'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks72a,
    ...blocks72b,
    ...blocks72c,
  ],
}
