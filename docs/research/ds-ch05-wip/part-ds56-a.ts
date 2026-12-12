import type { Block } from '../../../src/data/library/types'

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part A: the two BODY
   builders — ds56ArchiveFanoutSvg() (the 20-read binary spine beside the
   3-rung 100-way fan-out: the reservation archive’s probe census, 100³ =
   1,000,000 bookings reached in 3 block reads) and ds56BTreeCensusSvg() (a
   degree-t node with its t − 1 … 2t − 1 keys over t … 2t child lanes, plus
   the t = 2 census — the 2-3-4 tree: 1 … 3 keys, 2 … 4 children) + the
   FIRST third of the lesson — the disk demand (memory trees ride pointers,
   one cheap hop each; the disk reads BLOCKS, so the tree must fan out; the
   valley’s 1,000,000-booking archive; the binary spine’s ⌈log₂ 1,000,001⌉
   = 20 reads against the 100-way height 3) and the B-tree census (minimum
   degree t ≥ 2 — the node sized to fill a block, the split that
   manufactures the floor). */

/* ------------------------------------------------------------------ */
/* THE ARCHIVE PROBE CENSUS — two indexes over the same million        */
/* bookings. Left: the binary spine, one booking per block, twenty      */
/* levels deep (⌈log₂ 1,000,001⌉ = 20, bounded by 2¹⁹ = 524,288 and    */
/* 2²⁰ = 1,048,576) — one block read per level, twenty probes. Right:   */
/* the 100-way fan-out — the root block, 100 rung-2 blocks, 10,000      */
/* leaf blocks carrying 100 bookings each — each read buys a factor    */
/* of 100, and 100 × 100 × 100 = 100³ = 1,000,000 bookings stand       */
/* three reads tall: the 3-probe archive.                               */
/* ------------------------------------------------------------------ */
function ds56ArchiveFanoutSvg(): string {
  const W = 1000
  const H = 700

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  const DA = (x: number, y1: number, y2: number, color: string): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${color}" stroke-width="1.6"/><polygon points="${x},${y2} ${x - 4},${y2 - 8} ${x + 4},${y2 - 8}" fill="${color}"/>`

  /* LEFT — the binary spine: 20 zigzag nodes, one per level, reads 1 … 20 */
  let spine = ''
  let prevX = 250
  let prevY = 106
  for (let i = 0; i < 20; i++) {
    const cy = 106 + i * 23
    const cx = i % 2 === 0 ? 250 : 308
    if (i > 0) spine += L(prevX, prevY + 6, cx, cy - 6, '#dc2626', 1.4)
    spine +=
      `<circle cx="${cx}" cy="${cy}" r="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/>` +
      T(170, cy + 4, String(i + 1), i === 0 || i === 19 ? '#dc2626' : '#64748b', i === 0 || i === 19, 'end', 12)
    prevX = cx
    prevY = cy
  }

  const left =
    T(48, 78, 'THE BINARY SPINE — one booking per block', '#dc2626', true, 'start', 13) +
    spine +
    T(352, 110, 'read 1', '#dc2626', true) +
    T(352, 326, '…', '#dc2626', true) +
    T(352, 547, 'read 20', '#dc2626', true) +
    T(48, 584, 'the census: ⌈log₂ 1,000,001⌉ = 20 levels', '#dc2626', true, 'start', 13) +
    T(48, 606, '2¹⁹ = 524,288 falls short · 2²⁰ = 1,048,576 covers 1,000,001', '#334155', false, 'start', 12.5) +
    T(48, 628, 'each read buys a factor of 2 — the worst case pays 20 probes', '#334155', false, 'start', 12.5)

  /* RIGHT — the 100-way fan-out: three rungs, three reads */
  const right =
    T(524, 78, 'THE 100-WAY FAN-OUT — the 3-probe archive', '#059669', true, 'start', 13) +
    T(524, 111, 'read 1', '#059669', true) +
    R(580, 92, 356, 30, '#059669', '#059669', 1.5) +
    T(758, 111, 'rung 1 — the root block · 1 block', '#ffffff', true, 'middle', 12.5) +
    DA(758, 122, 146, '#334155') +
    T(524, 167, 'read 2', '#059669', true) +
    R(580, 148, 356, 30, '#e2e8f0', '#059669', 2) +
    T(758, 167, 'rung 2 — 100 blocks · each routes 100 ways', '#1e293b', true, 'middle', 12.5) +
    DA(758, 178, 202, '#334155') +
    T(524, 223, 'read 3', '#059669', true) +
    R(580, 204, 356, 30, '#e2e8f0', '#059669', 2) +
    T(758, 223, 'rung 3 — 10,000 leaf blocks · 100 bookings each', '#1e293b', true, 'middle', 12.5) +
    T(758, 262, 'each read buys a factor of 100', '#334155', false, 'middle', 12.5) +
    T(758, 286, '100 × 100 × 100 = 100³ = 1,000,000 bookings', '#059669', true, 'middle', 13.5) +
    R(524, 310, 452, 118, '#e2e8f0', '#94a3b8', 1) +
    T(540, 334, 'THE 3-PROBE ARCHIVE', '#059669', true, 'start', 13) +
    T(540, 356, 'read 1 — the root block: 100 ways down', '#1e293b', false, 'start', 12) +
    T(540, 376, 'read 2 — one rung-2 block: 100 ways down again', '#1e293b', false, 'start', 12) +
    T(540, 396, 'read 3 — one leaf block: its 100 bookings scanned in memory', '#1e293b', false, 'start', 12) +
    T(540, 416, 'the block arrives whole — the scan itself costs no probe', '#334155', false, 'start', 12) +
    R(524, 448, 452, 152, 'none', '#2563eb', 1.5) +
    T(540, 472, 'THE VERDICT — the same archive, the same disk', '#2563eb', true, 'start', 13) +
    T(540, 496, 'the binary spine: 20 probes — one per level', '#1e293b', false, 'start', 12.5) +
    T(540, 518, 'the 100-way archive: 3 probes — one per rung', '#1e293b', false, 'start', 12.5) +
    T(540, 540, 'both trees balanced; the bookings never moved', '#334155', false, 'start', 12) +
    T(540, 562, 'the difference is the fan-out: 2 against 100', '#334155', false, 'start', 12) +
    T(540, 584, 'the tree that fits the block wins the disk', '#2563eb', true, 'start', 12.5)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The archive’s probe census in two panels. Left: the binary spine, twenty levels of one booking per block, numbered read one through read twenty down a red zigzag, with the census that the height is the ceiling of log base two of 1,000,001, which is 20, because 524,288 falls short and 1,048,576 covers it — the worst case pays twenty block reads. Right: the 100-way fan-out — the root block at rung one, one hundred blocks at rung two, ten thousand leaf blocks carrying one hundred bookings each at rung three — each read buys a factor of one hundred, so one hundred times one hundred times one hundred equals one million bookings reached in three block reads: the 3-probe archive." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The archive’s probe census — twenty reads against three', '#1e293b', true, 'start', 14) +
    T(16, 46, 'One million bookings, two indexes: the binary spine pays one block read per level of twenty; the 100-way archive pays one read per rung of three.', '#64748b', false, 'start', 12) +
    L(498, 70, 498, 648, '#94a3b8', 1) +
    left +
    right +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE B-TREE CENSUS PLATE — above, one degree-t node drawn wide:      */
/* key cells k₁ … k₂ₜ₋₁, sorted, over child lanes c₀ … c₂ₜ, keys       */
/* always one fewer than children, the routing law stated beneath.    */
/* Below, the t = 2 census as three mini-nodes: the 2-node (1 key,     */
/* 2 children), the 3-node (2 keys, 3 children) and the 4-node (3      */
/* keys, 4 children) — the 2-3-4 tree. The bottom panel carries the     */
/* full contract: degree at least 2, the bands, the root exemption,    */
/* the same-rung leaves, and the split that manufactures the floor.    */
/* ------------------------------------------------------------------ */
function ds56BTreeCensusSvg(): string {
  const W = 1000
  const H = 620

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  /* the degree-t node: five key-cell slots (1, 2, ellipsis, 2t−2, 2t−1) */
  const cellXs = [256, 356, 456, 556, 656]
  let cells = ''
  for (let i = 0; i < 5; i++) {
    const x = cellXs[i]
    if (i === 2) {
      cells += T(x + 44, 128, '…', '#64748b', true, 'middle', 13)
    } else {
      const label = i === 0 ? 'k₁' : i === 1 ? 'k₂' : i === 3 ? 'k₂ₜ₋₂' : 'k₂ₜ₋₁'
      cells += R(x, 108, 88, 30, '#ffffff', '#2563eb', 1.3, 6) + T(x + 44, 128, label, '#1e293b', true, 'middle', 12.5)
    }
  }

  /* the child lanes: six slots c₀ … c₂ₜ, hanging below the node */
  const laneXs = [273, 351, 429, 507, 585, 663]
  let lanes = ''
  for (let i = 0; i < 6; i++) {
    const x = laneXs[i]
    if (i === 3) {
      lanes += T(x + 32, 214, '…', '#64748b', true, 'middle', 13)
    } else {
      const label = i === 0 ? 'c₀' : i === 1 ? 'c₁' : i === 2 ? 'c₂' : i === 4 ? 'c₂ₜ₋₁' : 'c₂ₜ'
      lanes += L(x + 32, 162, x + 32, 196, '#94a3b8', 1.2) + R(x, 196, 64, 24, '#e2e8f0', '#2563eb', 1.3, 6) + T(x + 32, 213, label, '#1e293b', true, 'middle', 12)
    }
  }

  /* the t = 2 strip: 2-node, 3-node, 4-node */
  const mini = (bx: number, keys: number, keyLabels: string[], laneLabels: string[]): string => {
    let s = R(bx, 312, 216, 40, '#e2e8f0', '#7c3aed', 1.6)
    const kw = keys === 1 ? 72 : keys === 2 ? 72 : 64
    const kx0 = bx + 108 - (keys * kw + (keys - 1) * 10) / 2
    for (let i = 0; i < keys; i++) {
      const x = kx0 + i * (kw + 10)
      s += R(x, 319, kw, 26, '#ffffff', '#7c3aed', 1.2, 6) + T(x + kw / 2, 337, keyLabels[i], '#1e293b', true, 'middle', 12.5)
    }
    const lw = 30
    const lx0 = bx + 108 - (laneLabels.length * lw + (laneLabels.length - 1) * 14) / 2
    for (let i = 0; i < laneLabels.length; i++) {
      const x = lx0 + i * (lw + 14)
      s += L(x + lw / 2, 352, x + lw / 2, 368, '#94a3b8', 1.2) + R(x, 368, lw, 20, '#e2e8f0', '#7c3aed', 1.1, 5) + T(x + lw / 2, 382, laneLabels[i], '#334155', false, 'middle', 12)
    }
    return s
  }

  const strip =
    mini(96, 1, ['k₁'], ['c₀', 'c₁']) +
    mini(392, 2, ['k₁', 'k₂'], ['c₀', 'c₁', 'c₂']) +
    mini(688, 3, ['k₁', 'k₂', 'k₃'], ['c₀', 'c₁', 'c₂', 'c₃']) +
    T(204, 412, '1 key · 2 children — the floor', '#334155', false, 'middle', 12) +
    T(500, 412, '2 keys · 3 children', '#334155', false, 'middle', 12) +
    T(796, 412, '3 keys · 4 children — the ceiling', '#334155', false, 'middle', 12) +
    T(204, 432, 'the 2-node', '#7c3aed', true, 'middle', 12.5) +
    T(500, 432, 'the 3-node', '#7c3aed', true, 'middle', 12.5) +
    T(796, 432, 'the 4-node', '#7c3aed', true, 'middle', 12.5) +
    T(500, 462, 'THE t = 2 CENSUS — the 2-3-4 tree: 1 … 3 keys, 2 … 4 children', '#7c3aed', true, 'middle', 13)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The B-tree census. Above, one degree-t node drawn wide: sorted key cells k one through k two t minus one, over child lanes c zero through c two t — every non-root node holds between t minus one and two t minus one keys, every non-root internal node owns between t and two t children, keys always one fewer than children, and key k i stands over the boundary between lane c i minus one and lane c i. Below, the t equals two census: a 2-node with one key and two children, a 3-node with two keys and three children, and a 4-node with three keys and four children — the 2-3-4 census of one to three keys and two to four children. A bottom panel states the contract: minimum degree at least two, the root exempt from the floors, every leaf on the same rung, and the split around the median paying out two legal minimum nodes." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The B-tree census — a node the size of a block', '#1e293b', true, 'start', 14) +
    T(16, 46, 'A degree-t node holds t − 1 … 2t − 1 sorted keys over t … 2t child lanes; at t = 2 the census is the 2-3-4 tree.', '#64748b', false, 'start', 12) +
    T(500, 74, 'every non-root node: t − 1 … 2t − 1 keys, sorted', '#2563eb', true, 'middle', 12.5) +
    R(90, 84, 820, 78, '#e2e8f0', '#2563eb', 1.8, 10) +
    cells +
    lanes +
    T(500, 248, 'every non-root internal node: t … 2t children — keys always one fewer', '#2563eb', true, 'middle', 12.5) +
    T(500, 268, 'key kᵢ separates lane cᵢ₋₁ from lane cᵢ — smaller keys below it left, larger below it right', '#64748b', false, 'middle', 12) +
    strip +
    R(24, 486, 952, 118, '#e2e8f0', '#94a3b8', 1) +
    T(40, 510, 'THE B-TREE CENSUS — the contract every node signs', '#1e293b', true, 'start', 13) +
    T(40, 532, 'minimum degree t ≥ 2 · every non-root node: t − 1 … 2t − 1 keys · every non-root internal: t … 2t children', '#334155', false, 'start', 12.5) +
    T(40, 552, 'the root is exempt — as little as one key between two children', '#334155', false, 'start', 12) +
    T(40, 572, 'every leaf on the same rung — every descent pays the same probe count', '#334155', false, 'start', 12) +
    T(40, 592, 'a full node splits around its median — (t − 1) + 1 + (t − 1) = 2t − 1 — the split manufactures the floor', '#334155', false, 'start', 12) +
    '</svg>'
  )
}

export const blocks56a: Block[] = [
  { kind: 'heading', text: 'The disk demand — the tree leaves the memory chip' },

  {
    kind: 'para',
    text: 'Lesson 5.5 ended with the threaded tree — a binary search tree whose empty child lanes carry threads to predecessor and successor, so a full walk across the roster needs no stack and no recursion. It was the last tree this book builds on the memory chip, and it is worth naming the assumption every tree from 5.1 to 5.5 quietly rode: to visit a child, follow a pointer. In memory that hop is among the cheapest things a processor does — the plain search tree of 5.3, the AVL rotations of 5.4 and the threads of 5.5 all spend hops the way a ledger spends ink, never counting them. This lesson takes the tree off the memory chip and puts it on the disk, and the hop — free until now — turns out to be the only cost worth counting.',
  },

  {
    kind: 'para',
    text: 'The reason is the disk’s unit of trade. Memory answers a request for one word at a time; a disk never does. A disk reads **blocks** — the **block**, or **page**, is the fixed-size unit of transfer, and every read moves a whole block whether the query wanted one booking from it or all of it. One read also outlasts many thousands of memory hops: the arm must seek, the platter must spin, and only then does the block arrive — whole — in a small region of memory the database calls its **buffer**. So the cost unit of this lesson is not the comparison but the **disk probe**: one probe is one block read, and once a block has arrived, scanning any part of it is free. A structure for the disk is judged by a single question, asked in this currency: how many probes does a lookup pay?',
  },

  {
    kind: 'para',
    text: 'Notice what the block does to every structure this book has already built. The linked list of chapter 3, the stack and the queue of chapter 4, the search trees of this chapter — in memory they were judged by comparisons and pointer hops, both nearly free. On disk the same shapes are judged by probes: a linked-list walk across a million records is a million probes, one block at a time, and the binary spine, as the next paragraph counts, is twenty. The lesson for the designer is blunt: on disk, width is worth more than cleverness. A structure that touches fewer blocks wins, even when it does more arithmetic inside each one — because the arithmetic happens in the buffer, on a block that has already been paid for.',
  },

  {
    kind: 'para',
    text: 'The valley’s reservation archive makes the question urgent. The archive holds 1,000,000 bookings — years of the Amba Valley Railway’s ticketing history — and it lives on the disk. Index it with the balanced binary search tree of 5.3 and 5.4, one node per block, and the arithmetic of the spine is unforgiving: a binary tree over 1,000,000 keys runs ⌈log₂ 1,000,001⌉ = 20 levels tall. The bounding powers show why the ceiling lands there: 2¹⁹ = 524,288 falls short of 1,000,001, and 2²⁰ = 1,048,576 covers it — nineteen levels cannot hold a million and one keys, twenty can. Every level of a worst-case descent sits in its own block, each read buys a factor of 2, and the spine pays twenty probes to find one booking. On an archive queried all day long, that is a census the railway cannot afford.',
  },

  {
    kind: 'para',
    text: 'The repair is not a cleverer balance — the binary spine is already perfectly balanced — it is the **fan-out**. A binary node spends an entire block to separate two ways down, and a block is roomy: the waste, not the balance, is the problem. Size the node to the block instead. Let one node hold not one key but a sorted run of keys, and not two children but a whole family of child lanes, and a single read buys not a factor of 2 but a factor of a hundred. The census then writes itself, and it is the census this lesson pins: the archive’s index stands three rungs tall — a root block, then 100 blocks, then 10,000 leaf blocks carrying 100 bookings each — and behind it stand 100 × 100 × 100 = 100³ = 1,000,000 booking slots. A lookup reads one block per rung: the **3-probe archive**. Twenty probes became three, and not one booking moved.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'external memory', def: 'Storage beyond the memory chip — the disk. Its unit of trade is the block, and its cost unit is the probe; every structure in this lesson is priced in probes.' },
      { term: 'block (page)', def: 'The fixed-size unit of disk transfer. A read moves a whole block into the buffer, whether one booking or a hundred was wanted from it.' },
      { term: 'disk probe', def: 'One block read — the census unit of external work. Scanning inside an arrived block is memory-speed and costs no further probe.' },
      { term: 'buffer', def: 'The region of memory where an arrived block is held; all comparisons and scans happen here, on blocks already paid for.' },
      { term: 'fan-out', def: 'The number of children a node offers a descent — 2 for the binary node, 100 for the archive’s node. Each probe buys one factor of the fan-out.' },
      { term: 'multiway node', def: 'A node holding many sorted keys over many child lanes — the node sized to fill a block, so every probe buys a whole block’s worth of narrowing.' },
    ],
  },

  {
    kind: 'figure',
    caption: 'The archive’s probe census. Left: the binary spine — one booking per block, ⌈log₂ 1,000,001⌉ = 20 levels, bounded by 2¹⁹ = 524,288 and 2²⁰ = 1,048,576 — a worst-case lookup reads one block per level: twenty probes. Right: the 100-way fan-out — the root block, 100 rung-2 blocks, 10,000 leaf blocks carrying 100 bookings each — each read buys a factor of 100, and 100 × 100 × 100 = 100³ = 1,000,000 bookings stand three reads tall: the 3-probe archive.',
    svg: ds56ArchiveFanoutSvg(),
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The probe census — comparisons are free, block reads are priced',
    text: 'Balance in memory was about comparison counts: the AVL rotations of 5.4 saved comparisons by keeping the height near the logarithm of n. On disk the comparison count barely matters, because a block that has arrived is scanned in the buffer at no probe cost. What matters is the height measured in block reads — the number of rungs a descent must touch. The whole external-balance project of this lesson is one sentence: make every probe buy as much narrowing as a block can hold. The binary node buys a factor of 2 with a whole block; the archive’s node buys a factor of 100 with the same block; the tree that fits the block wins the disk.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Walk the archive’s probe census',
    steps: [
      'Take the binary spine first: the archive holds 1,000,000 bookings, one node per block, so the tree needs levels enough for 1,000,001 keys — and the bounding powers settle the height: 2¹⁹ = 524,288 falls short, 2²⁰ = 1,048,576 covers, so the height is ⌈log₂ 1,000,001⌉ = 20 levels, each in its own block.',
      'So, a worst-case lookup reads one block per level — twenty probes — because every hop crosses a block boundary and the disk sells nothing smaller than a block.',
      'Now, take the 100-way archive: rung 1 is one root block, rung 2 holds 100 blocks, rung 3 holds 10,000 leaf blocks carrying 100 bookings each — and the capacity census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
      'Check the descent: read the root — one probe, a hundred ways down; read one rung-2 block — a second probe, a hundred ways down again; read one leaf block — the third probe — and its hundred bookings scan in the buffer at no further read.',
      'Hence the census: twenty probes against three on the same million bookings — the fan-out, not the balance, is what the disk pays for.',
    ],
    answer: 'Binary spine: height ⌈log₂ 1,000,001⌉ = 20 levels, one read per level — 20 probes. The 100-way archive: three rungs, one read per rung — 3 probes, with capacity census 100³ = 1,000,000.',
  },

  { kind: 'heading', text: 'The B-tree census — a node the size of a block' },

  {
    kind: 'para',
    text: 'The structure that formalises the fan-out is the **B-tree**, and its whole discipline is a census — a band of fullness every node must live inside. Fix one number, the **minimum degree** t ≥ 2. Every node except the root holds between t − 1 and 2t − 1 keys, sorted within the node. Every internal node except the root owns between t and 2t children. The root is exempt from the floors — it may hold as little as a single key — and every leaf sits on the same rung, so every descent is the same length whatever it seeks. Between the keys sit the child lanes, one more lane than there are keys: a node holding k keys owns k + 1 lanes, and key kᵢ routes the descent — everything in the lane before it is smaller than kᵢ, everything in the lane after it is larger. The search law of 5.3 arrives intact; only the arity has changed.',
  },

  {
    kind: 'para',
    text: 'The smallest legal degree is already instructive, and the census has a name for it. At t = 2 every non-root node holds between 1 and 3 keys, and every non-root internal node owns between 2 and 4 children — the children count names the shape: the **2-3-4 tree**, whose nodes are 2-nodes, 3-nodes and 4-nodes. This is the narrowest tree the law permits, and it is already twice as wide as the binary node. The census has no t = 1: a degree-1 band would run from t − 1 = 0 keys to 2t − 1 = 1 key, letting a node go empty while buying a factor of barely two with its block — the law refuses both. At the archive’s end, t = 100: every non-root node holds between 99 and 199 keys and routes among 100 to 200 lanes. A block that can carry 199 sorted keys of routing is a roomy block, and that room is the entire design — the node is sized to fill the block, so every probe buys a whole block’s worth of narrowing.',
  },

  {
    kind: 'para',
    text: 'Both edges of the band are earned, and both are block arithmetic. The ceiling exists because a node must fit its block: pack a node past 2t − 1 keys and it no longer fits the page it lives on — the census simply forbids the overpacking. The floor exists because of the **split**. When a descent meets a full node — 2t − 1 keys — it splits the node before asking it to absorb anything: the median key, the t-th, moves up to the parent, and the two sides land with t − 1 keys each. Count the payout: (t − 1) + 1 + (t − 1) = 2t − 1 — the full node’s census exactly redistributed into two legal minimum nodes and one promoted key. The floor is not an arbitrary kindness; it is precisely what a split manufactures, which is why the tree can promise it forever. The full mechanics of splits, borrows and merges on insert and delete are the database’s daily business, and this lesson hands them over with the index itself — the census and the promise are ours, the maintenance schedule is not.',
  },

  {
    kind: 'figure',
    caption: 'The B-tree census. Above: a degree-t node — sorted key cells k₁ … k₂ₜ₋₁ over child lanes c₀ … c₂ₜ; every non-root node holds t − 1 … 2t − 1 keys, every non-root internal owns t … 2t children, keys always one fewer than children, and key kᵢ separates lane cᵢ₋₁ from lane cᵢ. Below: the t = 2 census — the 2-node, the 3-node and the 4-node of the 2-3-4 tree: 1 … 3 keys, 2 … 4 children. The panel carries the contract: degree at least 2, the root exempt, every leaf on the same rung, the split that manufactures the floor.',
    svg: ds56BTreeCensusSvg(),
  },

  {
    kind: 'terms',
    items: [
      { term: 'B-tree', def: 'The multiway search tree of the census: every non-root node holds t − 1 … 2t − 1 sorted keys, every non-root internal owns t … 2t children, and every leaf sits on the same rung.' },
      { term: 'minimum degree', def: 'The number t ≥ 2 that pins a tree’s band: floors of t − 1 keys and t children, ceilings of 2t − 1 keys and 2t children, for every node but the root.' },
      { term: '2-3-4 tree', def: 'The B-tree at t = 2 — every non-root node holds 1 … 3 keys and every non-root internal owns 2 … 4 children; the nodes are 2-nodes, 3-nodes and 4-nodes.' },
      { term: 'root exemption', def: 'The root owes no floor: it may hold a single key between two children while every other node obeys the band.' },
      { term: 'split', def: 'The move that manufactures the floor: a full node’s median key moves up, and the two sides land at t − 1 keys each — (t − 1) + 1 + (t − 1) = 2t − 1.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B-TREE CENSUS — the contract every node signs',
    text: 'Minimum degree t ≥ 2, fixed once for the whole tree. Keys sorted within every node. Every non-root node: at least t − 1 and at most 2t − 1 keys. Every non-root internal node: at least t and at most 2t children — keys always one fewer than children. The root: exempt from the floors, as little as one key between two children. Every leaf: the same rung, so every descent pays the same probe count. And the routing law inside every node: key kᵢ stands over the boundary between lane cᵢ₋₁ and lane cᵢ — smaller keys live below it left, larger below it right. Six clauses, one contract — and the height law of the next section is the wage the contract pays.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Run the census at t = 2 and t = 100',
    steps: [
      'Take t = 2 first: the key band runs t − 1 = 1 to 2t − 1 = 3, and the children band runs t = 2 to 2t = 4 — every non-root node holds 1 … 3 keys, every non-root internal node owns 2 … 4 children: the 2-3-4 census.',
      'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, the maximum 3 = 4 − 1 — a node holding k keys always owns k + 1 lanes.',
      'Now, take t = 100, the archive’s degree: the key band runs 99 to 199 and the children band 100 to 200 — and again 99 = 100 − 1 and 199 = 200 − 1, the same law at the top of the band.',
      'Check the block budget behind it: a full archive node routes among 200 lanes with 199 keys, and a block that carries 199 sorted keys of routing is the roominess the whole design spends — at the floor, even a sparse node still routes 100 ways.',
      'Hence the census at both degrees: t = 2 — 1 … 3 keys over 2 … 4 children; t = 100 — 99 … 199 keys over 100 … 200 children; the band slides with t, the law never changes.',
    ],
    answer: 'At t = 2: 1 … 3 keys, 2 … 4 children — the 2-3-4 census. At t = 100: 99 … 199 keys, 100 … 200 children. Keys = children − 1 at every edge of both bands; the root owes no floor.',
  },

  {
    kind: 'table',
    caption: 'The degree census — the band every node lives in, at the three degrees this lesson carries. Keys are one fewer than children at every edge; the root is exempt from the floors; the band slides with t while the law stands still.',
    head: ['Degree', 'Keys · minimum', 'Keys · maximum', 'Children · minimum', 'Children · maximum', 'The census name'],
    rows: [
      ['t = 2', 't − 1 = 1', '2t − 1 = 3', 't = 2', '2t = 4', 'the 2-3-4 tree — 2-, 3- and 4-nodes'],
      ['t = 3', 't − 1 = 2', '2t − 1 = 5', 't = 3', '2t = 6', 'nodes of 3 … 6 children'],
      ['t = 100', 't − 1 = 99', '2t − 1 = 199', 't = 100', '2t = 200', 'the archive’s degree — the 3-probe index'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the census as a promise and the archive’s arithmetic begins to close by itself. A degree-100 node routes among at least 100 lanes — the sparsest legal node still buys a factor of a hundred — so even the emptiest archive the law permits fans out fast, rung after rung. The chapter’s standing question, asked now in probes, follows at once: how tall can a million-key tree of degree 100 possibly be? The answer is a closed formula — the height law — and proving it is the next section’s first work. Before that, one piece of housekeeping: the search itself, which on disk becomes the simplest possible loop — read a block, scan it in the buffer, follow one lane, repeat — and whose whole cost is the rung count.',
  },
]
