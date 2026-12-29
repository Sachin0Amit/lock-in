import type { Lesson } from '../../src/data/library/types'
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
    text: 'Lesson 5.5 gave us the threaded tree — a binary search tree whose empty child lanes carry threads to predecessor and successor, so a full walk across the roster needs no stack and no recursion. That was the last tree this book builds on the memory chip. Now pause and notice a quiet assumption. Every tree from 5.1 to 5.5 rode it without saying so: to visit a child, follow a pointer. In memory, that little hop is among the cheapest things a processor does. The plain search tree of 5.3, the AVL rotations of 5.4 and the threads of 5.5 all spent hops the way a tea-stall ledger spends ink — nobody counted them. This lesson takes the tree off the memory chip and puts it on the disk. And the hop, free until now, turns out to be the only cost worth counting. That one swap — memory chip for disk — is the whole story of this lesson.',
  },

  {
    kind: 'para',
    text: 'Here is the reason: the disk has its own unit of trade. Memory answers a request for one word at a time. A disk never does. A disk reads **blocks** — the **block**, or **page**, is the fixed-size unit of transfer, and every read moves a whole block, whether the query wanted one booking from it or all of it. Think of a thali plate: the kitchen always sends the whole plate, and you take what you like. The disk is the same. You ask for one booking. It sends the whole block. But here is the good news: once the block is home, everything inside it is yours to read for free. One read also outlasts many thousands of memory hops. The arm must seek. The platter must spin. Only then does the block arrive — whole — in a small region of memory the database calls its **buffer**. So the cost unit of this lesson is not the comparison but the **disk probe**: one probe is one block read. And once a block has arrived, scanning any part of it is free. A structure for the disk is judged by a single question, asked in this currency: how many probes does a lookup pay?',
  },

  {
    kind: 'para',
    text: 'Notice what the block does to every structure this book has already built. The linked list of chapter 3. The stack and the queue of chapter 4. The search trees of this chapter. In memory, they were judged by comparisons and pointer hops, and both were nearly free. On disk, the same shapes are judged by probes. A linked-list walk across a million records is a million probes, one block at a time. The binary spine, as the next paragraph counts, is twenty. The lesson for the designer is blunt: on disk, width is worth more than cleverness. A structure that touches fewer blocks wins — even when it does more arithmetic inside each one. Why? Because the arithmetic happens in the buffer, on a block that has already been paid for.',
  },

  {
    kind: 'para',
    text: 'The valley’s reservation archive makes the question urgent. The archive holds 1,000,000 bookings — years of the Amba Valley Railway’s ticketing history — and it lives on the disk. Now index it with the balanced binary search tree of 5.3 and 5.4, one node per block. The arithmetic of the spine is unforgiving: a binary tree over 1,000,000 keys runs ⌈log₂ 1,000,001⌉ = 20 levels tall. The bounding powers show why the ceiling lands there. 2¹⁹ = 524,288 falls short of 1,000,001. 2²⁰ = 1,048,576 covers it. Nineteen levels cannot hold a million and one keys; twenty can. Try it yourself: keep doubling from 1, and you cross a million only at the twentieth step. Every level of a worst-case descent sits in its own block. Each read buys a factor of 2. So the spine pays twenty probes to find one booking. On an archive queried all day long, that is a census the railway cannot afford.',
  },

  {
    kind: 'para',
    text: 'The repair is not a cleverer balance. The binary spine is already perfectly balanced. The repair is the **fan-out** — how many ways down one node offers. A binary node spends an entire block to separate just two ways down. And a block is roomy. So the waste, not the balance, is the problem. Size the node to the block instead. Let one node hold not one key but a sorted run of keys. Let it hold not two children but a whole family of child lanes. Then a single read buys not a factor of 2 but a factor of a hundred. The census then writes itself, and it is the census this lesson pins. The archive’s index stands three rungs tall: a root block, then 100 blocks, then 10,000 leaf blocks carrying 100 bookings each. Read the census slowly. One block at the top. One hundred below it. Ten thousand at the bottom. Behind it stand 100 × 100 × 100 = 100³ = 1,000,000 booking slots. A lookup reads one block per rung. That is the **3-probe archive**. Twenty probes became three, and not one booking moved.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'external memory', def: 'Storage beyond the memory chip — the disk, where the archive lives. Its unit of trade is the block, and its cost unit is the probe; every structure in this lesson is priced in probes.' },
      { term: 'block (page)', def: 'The fixed-size unit of disk transfer. A read moves a whole block into the buffer, whether one booking or a hundred was wanted from it. The plate always arrives full.' },
      { term: 'disk probe', def: 'One block read — the unit that counts external work. Scanning inside an arrived block runs at memory speed and costs no further probe.' },
      { term: 'buffer', def: 'The region of memory where an arrived block is held. All comparisons and scans happen here, on blocks already paid for.' },
      { term: 'fan-out', def: 'The number of children a node offers a descent — 2 for the binary node, 100 for the archive’s node. Each probe buys one factor of the fan-out, like one step of the ladder.' },
      { term: 'multiway node', def: 'A node holding many sorted keys over many child lanes. It is the node sized to fill a block, so every probe buys a whole block’s worth of narrowing.' },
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
    text: 'In memory, balance was about comparison counts: the AVL rotations of 5.4 saved comparisons by keeping the height near the logarithm of n. On disk, the comparison count barely matters. A block that has arrived is scanned in the buffer at no probe cost. What matters is the height measured in block reads — the number of rungs a descent must touch. So the whole external-balance project of this lesson is one sentence: make every probe buy as much narrowing as a block can hold. In five-year-old words: the trip to the disk is the only thing you pay for. Once the block is home, the comparisons inside it are free. The binary node buys a factor of 2 with a whole block. The archive’s node buys a factor of 100 with the same block. The tree that fits the block wins the disk.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Count the archive’s probes',
    steps: [
      'Take the binary spine first. The archive holds 1,000,000 bookings, one node per block, so the tree needs levels enough for 1,000,001 keys. The bounding powers settle the height: 2¹⁹ = 524,288 falls short, 2²⁰ = 1,048,576 covers, so the height is ⌈log₂ 1,000,001⌉ = 20 levels, each in its own block.',
      'So, a worst-case lookup reads one block per level — twenty probes. Every hop crosses a block boundary, and the disk sells nothing smaller than a block.',
      'Now, take the 100-way archive. Rung 1 is one root block. Rung 2 holds 100 blocks. Rung 3 holds 10,000 leaf blocks carrying 100 bookings each. The capacity census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
      'Check the descent. Read the root — one probe, a hundred ways down. Read one rung-2 block — a second probe, a hundred ways down again. Read one leaf block — the third probe — and its hundred bookings scan in the buffer at no further read.',
      'Hence the census: twenty probes against three, on the same million bookings. The fan-out, not the balance, is what the disk pays for.',
    ],
    answer: 'Binary spine: height ⌈log₂ 1,000,001⌉ = 20 levels, one read per level — 20 probes. The 100-way archive: three rungs, one read per rung — 3 probes, with capacity census 100³ = 1,000,000.',
  },

  { kind: 'heading', text: 'The B-tree census — a node the size of a block' },

  {
    kind: 'para',
    text: 'The structure that formalises the fan-out is the **B-tree**. Think of a station board that lists many trains, not just two. Its whole discipline is a census — a band of fullness every node must live inside. Fix one number, the **minimum degree** t ≥ 2. Now the rules. Every node except the root holds between t − 1 and 2t − 1 keys, sorted within the node. Every internal node except the root owns between t and 2t children. The root is exempt from the floors — it may hold as little as a single key. And every leaf sits on the same rung, so every descent is the same length, whatever it seeks. Between the keys sit the child lanes. There is always one more lane than there are keys: a node holding k keys owns k + 1 lanes. And key kᵢ routes the descent. Everything in the lane before it is smaller than kᵢ. Everything in the lane after it is larger. The search law of 5.3 arrives intact. Only the arity — how many children a node may own — has changed. So a B-tree is the binary search tree, taught to carry a hundred keys instead of one.',
  },

  {
    kind: 'para',
    text: 'The smallest legal degree is already instructive, and the census has a name for it. At t = 2, every non-root node holds between 1 and 3 keys. Every non-root internal node owns between 2 and 4 children. The children count names the shape: the **2-3-4 tree**, whose nodes are 2-nodes, 3-nodes and 4-nodes. This is the narrowest tree the law permits. It is already twice as wide as the binary node. The census has no t = 1. A degree-1 band would run from t − 1 = 0 keys to 2t − 1 = 1 key. That would let a node go empty while buying a factor of barely two with its block — the law refuses both. A node that empty could promise nothing. At the archive’s end, t = 100: every non-root node holds between 99 and 199 keys and routes among 100 to 200 lanes. A block that can carry 199 sorted keys of routing is a roomy block. That room is the entire design. The node is sized to fill the block, so every probe buys a whole block’s worth of narrowing.',
  },

  {
    kind: 'para',
    text: 'Why does the band have edges? Both edges are earned, and both are block arithmetic. The ceiling exists because a node must fit its block. Pack a node past 2t − 1 keys and it no longer fits the page it lives on. The census simply forbids the overpacking. The floor exists because of the **split** — the move that cuts one full node in two. When a descent meets a full node — 2t − 1 keys — it splits the node before asking it to absorb anything. The median key, the t-th, moves up to the parent. The two sides land with t − 1 keys each. Now count the payout: (t − 1) + 1 + (t − 1) = 2t − 1 — the full node’s census, exactly redistributed into two legal minimum nodes and one promoted key. The floor is not an arbitrary kindness. It is precisely what a split manufactures, which is why the tree can promise it forever. The full mechanics of splits, borrows and merges on insert and delete are the database’s daily business. This lesson hands them over with the index itself. The census and the promise are ours; the maintenance schedule is not.',
  },

  {
    kind: 'figure',
    caption: 'The B-tree census. Above: a degree-t node — sorted key cells k₁ … k₂ₜ₋₁ over child lanes c₀ … c₂ₜ; every non-root node holds t − 1 … 2t − 1 keys, every non-root internal owns t … 2t children, keys always one fewer than children, and key kᵢ separates lane cᵢ₋₁ from lane cᵢ. Below: the t = 2 census — the 2-node, the 3-node and the 4-node of the 2-3-4 tree: 1 … 3 keys, 2 … 4 children. The panel carries the contract: degree at least 2, the root exempt, every leaf on the same rung, the split that manufactures the floor.',
    svg: ds56BTreeCensusSvg(),
  },

  {
    kind: 'terms',
    items: [
      { term: 'B-tree', def: 'The multiway search tree of the census. Every non-root node holds t − 1 … 2t − 1 sorted keys; every non-root internal owns t … 2t children; and every leaf sits on the same rung.' },
      { term: 'minimum degree', def: 'The number t ≥ 2 that pins a tree’s band. It sets the floors — t − 1 keys and t children — and the ceilings — 2t − 1 keys and 2t children — for every node but the root.' },
      { term: '2-3-4 tree', def: 'The B-tree at t = 2. Every non-root node holds 1 … 3 keys, and every non-root internal owns 2 … 4 children; the nodes are 2-nodes, 3-nodes and 4-nodes.' },
      { term: 'root exemption', def: 'The root owes no floor. It may hold a single key between two children, while every other node obeys the band.' },
      { term: 'split', def: 'The move that manufactures the floor. A full node’s median key moves up, and the two sides land at t − 1 keys each — (t − 1) + 1 + (t − 1) = 2t − 1.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B-TREE CENSUS — the contract every node signs',
    text: 'Minimum degree t ≥ 2, fixed once for the whole tree. Keys sorted within every node. Every non-root node: at least t − 1 and at most 2t − 1 keys. Every non-root internal node: at least t and at most 2t children — keys always one fewer than children. The root: exempt from the floors, as little as one key between two children. Every leaf: the same rung, so every descent pays the same probe count. And the routing law inside every node: key kᵢ stands over the boundary between lane cᵢ₋₁ and lane cᵢ — smaller keys live below it left, larger below it right. Six clauses, one contract — and the height law of the next section is the wage the contract pays. In five-year-old words: every box but the top one keeps a fair number of keys — never too empty, never too full for its block. The top box may be small. All the leaves stand on the same floor, so every search climbs the same number of steps. And each key in a box is a signpost: smaller things live to its left, bigger things to its right.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. Read the census at t = 2 and t = 100',
    steps: [
      'Take t = 2 first. The key band runs t − 1 = 1 to 2t − 1 = 3. The children band runs t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children: the 2-3-4 census.',
      'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, and the maximum 3 = 4 − 1. A node holding k keys always owns k + 1 lanes.',
      'Now, take t = 100, the archive’s degree. The key band runs 99 to 199, and the children band 100 to 200. Again 99 = 100 − 1 and 199 = 200 − 1 — the same law at the top of the band.',
      'Check the block budget behind it. A full archive node routes among 200 lanes with 199 keys. A block that carries 199 sorted keys of routing is the roominess the whole design spends. And at the floor, even a sparse node still routes 100 ways.',
      'Hence the census at both degrees. t = 2 — 1 … 3 keys over 2 … 4 children. t = 100 — 99 … 199 keys over 100 … 200 children. The band slides with t; the law never changes.',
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
    text: 'Read the census as a promise, and the archive’s arithmetic begins to close by itself. A degree-100 node routes among at least 100 lanes. Even the sparsest legal node still buys a factor of a hundred. So even the emptiest archive the law permits fans out fast, rung after rung. The chapter’s standing question, asked now in probes, follows at once: how tall can a million-key tree of degree 100 possibly be? The answer is a closed formula — the height law. Proving it is the next section’s first work. Before that, one piece of housekeeping: the search itself. On disk it becomes the simplest possible loop. Read a block. Scan it in the buffer. Follow one lane. Repeat. Its whole cost is the rung count.',
  },
]

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part B: the MIDDLE
   third — B-TREE-SEARCH (one probe per rung, the algorithm block), THE
   HEIGHT LAW (the sparsest census n ≥ 2tʰ⁻¹ − 1 walked to h ≤
   ⌈logₜ((n + 1)/2)⌉; the archive evaluated: ⌈log₁₀₀ 500,000.5⌉ = 3; the
   sandwich — 19,999 keys fit in three reads, 1,999,999 would be needed
   to force four; the fullest census (2t)ʰ − 1) and THE B+ VARIANT (the
   pure index, all data in the leaves, the leaf chain — the sequential
   set; the between-dates walk 3 + 2 = 5 against 3 × 3 = 9; the B+-RANGE-
   WALK algorithm; the variant census table). */

export const blocks56b: Block[] = [
  { kind: 'heading', text: 'The height law — the 3-probe archive walked' },

  {
    kind: 'para',
    text: 'The search on a B-tree is the binary search of chapter 1 wearing blocks. It is worth writing down before the law, because the law prices exactly this loop. Read the root block. It arrives whole in the buffer. Finding the first key at or past the target inside it costs no probe — memory-speed work on a block already paid for. If that key equals the target, the booking is found. If the node is a leaf, the archive holds no such booking — a miss, honestly priced. Otherwise follow the one lane the keys point to, read that block, and repeat. One probe per rung, and nothing else. Try it in your head. Read a block. Scan it. Step down. That is the whole loop. The loop’s whole cost is the rung count. And the rung count is exactly what the height law bounds.',
  },

  {
    kind: 'algorithm',
    title: 'B-TREE-SEARCH — one probe per rung',
    lines: [
      { code: 'read the root block x', note: 'probe 1 — the block arrives whole in the buffer' },
      { code: 'find the least i with key[i] >= k', note: 'the scan runs in memory — no probe' },
      { code: 'if key[i] = k: return the booking', note: 'found — the descent stops here' },
      { code: 'if x is a leaf: report no such booking', note: 'the bottom rung — a miss, honestly priced' },
      { code: 'x ← child[i]; read block x', note: 'the next probe — one rung down' },
      { code: 'repeat the scan', note: 'h probes on a tree h rungs tall' },
    ],
    note: 'The loop’s cost is the rung count and nothing else — comparisons are free inside an arrived block. On the archive’s index the count is 3; on the binary spine it is 20.',
  },

  {
    kind: 'para',
    text: 'Now the law, stated plainly. A B-tree of n keys and minimum degree t stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall. Rungs are counted in block reads, the root’s block included. This is the census this chapter has used since the zone tree of 5.1: the height is the length of the longest descent. The reservation archive evaluates the law on the spot. With n = 1,000,000 and t = 100, the law reads ⌈log₁₀₀ 500,000.5⌉, because (n + 1)/2 = 500,000.5. The bounding powers settle the ceiling. 100² = 10,000 falls short of 500,000.5. 100³ = 1,000,000 covers it. So the logarithm sits strictly between 2 and 3, and its ceiling is 3. Even the emptiest legal degree-100 tree over a million keys is three reads tall. The 3-probe archive is not a lucky drawing. It is a theorem.',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HEIGHT LAW — the sparsest census pays the bound',
    text: 'Count the sparsest tree the census allows. The root sits at its exempt minimum of 1 key and 2 children. Every node past the root sits at its floor of t − 1 keys and t children. Rung 2 then holds at least 2 nodes. Rung 3 holds at least 2t. Rung i holds at least 2tⁱ⁻². The geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall. Solve for h and take the whole-block ceiling: h ≤ ⌈logₜ((n + 1)/2)⌉. At the archive, t = 100 and n = 1,000,000. The argument (n + 1)/2 = 500,000.5 sits between 100² = 10,000 and 100³ = 1,000,000. So the law reads ⌈log₁₀₀ 500,000.5⌉ = 3 — three reads, even for the emptiest legal shape. In five-year-old words: even the emptiest legal tree is short, because every box on the way down offers at least t doors.',
  },

  {
    kind: 'derivation',
    title: 'The height law — why a million keys never need a fourth read',
    statement: 'The reservation archive holds n = 1,000,000 bookings at minimum degree t = 100. Bound h, the height — the number of block reads a worst-case descent pays.',
    steps: [
      {
        label: 'The sparsest census',
        formula: 'n \\ge 2t^{h-1} - 1',
        explanation: 'The root holds its exempt minimum — 1 key, 2 children. Every node past the root holds its floor: t − 1 keys, t children. Rung 2 carries at least 2 nodes. Rung 3 carries at least 2t. Rung i carries at least 2tⁱ⁻² nodes. The geometric sum of all the floors is 2tʰ⁻¹ − 1 keys, even in the emptiest legal shape.',
      },
      {
        label: 'Solve for the height',
        formula: 't^{h-1} \\le \\frac{n+1}{2}',
        explanation: 'Rearrange the sparsest census. The h − 1 rungs of t-fold fan-out must reach at least (n + 1)/2 keys’ worth of room. So tʰ⁻¹ cannot exceed (n + 1)/2. The 2 that divides is the sparsest root’s two children. The census counts the tree as one key on top and two sparse families below.',
      },
      {
        label: 'The whole-block ceiling',
        formula: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
        explanation: 'The height is a whole number of block reads. The tight whole-number reading of the inequality is the pinned law: take the ceiling of the logarithm. The archive’s own arithmetic below will confirm the form.',
      },
      {
        label: 'The archive walked',
        formula: '\\lceil \\log_{100} 500{,}000.5 \\rceil = 3',
        explanation: 'With (n + 1)/2 = 500,000.5: the base-100 ladder reads 100² = 10,000 below it, and 100³ = 1,000,000 above it. So the logarithm sits strictly between 2 and 3 — and its ceiling is 3.',
      },
    ],
    result: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3 — even the sparsest degree-100 archive over 1,000,000 keys stands three reads tall: the 3-probe archive, now a theorem.',
  },

  {
    kind: 'formula',
    name: 'The B-tree height law',
    latex: 'h \\le \\lceil \\log_t \\frac{n+1}{2} \\rceil',
    note: 'A B-tree of n keys and minimum degree t ≥ 2 stands at most ⌈logₜ((n + 1)/2)⌉ rungs tall — rungs counted in block reads, the root’s block included. The archive: ⌈log₁₀₀ 500,000.5⌉ = 3.',
  },

  {
    kind: 'formula',
    name: 'The fullest census',
    latex: 'n \\le (2t)^h - 1',
    note: 'A degree-t tree h rungs tall holds at most (2t)ʰ − 1 keys — every node packed at 2t − 1 keys, every lane filled. At t = 2, h = 2, that is 4² − 1 = 15 keys: a root of 3 over 4 leaves of 3. The archive’s million sits far under its ceiling.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The archive’s height, walked and checked',
    steps: [
      'Take the law’s argument first: (n + 1)/2 = (1,000,000 + 1)/2 = 500,000.5. The 2 divides because the sparsest root owns 2 children. The census counts the tree as one key on top and two sparse families below, each carrying its half.',
      'So, place the argument on the base-100 ladder. 100² = 10,000 falls short of 500,000.5. 100³ = 1,000,000 covers it. The logarithm sits strictly between 2 and 3, so its ceiling is 3.',
      'Now, check the sandwich from below. The sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys. The archive’s 1,000,000 fits with room to spare. Three reads always suffice.',
      'Check the sandwich from above. The sparsest 4-read tree holds at least 2 × 100³ − 1 = 1,999,999 keys. That is more than the archive owns, so a fourth read can never be forced on a million keys.',
      'Hence the height census closes. Every degree-100 B-tree over a million bookings — the emptiest legal shape included — stands three reads tall. The valley’s archive is exactly that: the 3-probe archive, walked.',
    ],
    answer: 'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3. The sparsest 3-read tree holds at least 19,999 keys — a million fits; the sparsest 4-read tree needs at least 1,999,999 — never forceable. The archive stands three reads tall.',
  },

  {
    kind: 'para',
    text: 'Two readings of the law deserve a pause, because both are examiners’ favourites. First, the bound is a worst case over the sparsest legal shape. A tree kept fuller stands only shallower, never taller, than the bound. The law prices the emptiest archive the census permits, and still returns 3. Second, the dividing 2 is not decoration. The census counts the sparsest root’s two children. That halving turns a plain logarithm of n into a logarithm of (n + 1)/2. It is worth exactly one read at the narrow degrees: at t = 2 over the same million keys, the law pins 19 reads, where the balanced binary spine needs 20 levels. Forget the halving and you will answer 20 where the law pins 19 — one whole read, invented from nothing.',
  },

  { kind: 'heading', text: 'The B+ variant — a pure index over a chain of leaves' },

  {
    kind: 'para',
    text: 'The B-tree serves a single lookup perfectly. But the railway asks a second question, and the plain B-tree answers it badly: the between-dates query. The fare archive must return every fare revision whose date falls between two given dates. That is not one booking. It is a run of them, packed leaf to leaf in date order. Say the dates aloud: from April to December. The archive must fetch every fare in that window, in order, leaf by leaf. A plain B-tree can serve the run. But each new leaf it finds demands a fresh descent from the root: three probes, three probes, three probes again. And all for leaf blocks that were sitting side by side on the disk all along. The waste is structural — the tree has no way down except from the top. The **B+ tree** fixes it with two changes. Both are worth pinning precisely.',
  },

  {
    kind: 'para',
    text: 'First, the internal nodes become a **pure index** — a signpost store that carries no records of its own. No fare record rides an internal key. The internals hold route markers only: copies of keys that also live down below. And **all the data sits in the leaves**. Second, the leaves are chained. Each leaf block carries a pointer to its right neighbour, leaf to leaf in key order. So the whole bottom rung becomes one walkable sequence — the **leaf chain**. The database’s own name for it is the sequential set. Everything else survives from the census unchanged: the key band, the children band, the same-rung leaves, the height law as derived. The B+ tree is the B census, with the data evicted from the floors above and the ground floor sewn together.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B+ tree', def: 'The B census rearranged. The internals are a pure index, all data sits in the leaves, and the leaves are chained in key order — the database’s index of practice.' },
      { term: 'pure index', def: 'An internal store of route markers only. Its keys are copied from below and carry no records; the leaves hold every record.' },
      { term: 'leaf chain', def: 'The pointer from each leaf block to its right neighbour. The whole leaf rung becomes one walkable sequence — the sequential set.' },
      { term: 'sequential set', def: 'The database’s name for the chained leaves: the level where records live in key order, and you can walk it end to end in one pass.' },
    ],
  },

  {
    kind: 'para',
    text: 'Now the between-dates walk. Descend once — three probes on the archive’s discipline — to the first leaf whose dates meet the range. Scan it in the buffer. Then follow the chain. Each further leaf costs exactly one probe. One hop per new leaf — like walking coach to coach along one platform, not climbing the stairs again. The walk stops at the first leaf past the upper date. A range spanning three leaf blocks costs 3 + 2 = 5 probes. A plain B-tree pays a fresh descent per leaf: 3 × 3 = 9. And the gap only grows with the range. A span of m leaves costs 3 + (m − 1) with the chain, against 3m without. The chain reads each in-range leaf exactly once. It never re-reads the spine above it. The walk is the algorithm block below, and its census is the whole argument for the variant.',
  },

  {
    kind: 'algorithm',
    title: 'B+-RANGE-WALK — the between-dates query',
    lines: [
      { code: 'descend to the first leaf meeting the date range', note: 'one descent — 3 probes on the archive’s index' },
      { code: 'scan the leaf in the buffer; collect the fares in range', note: 'the block arrived whole — no probe' },
      { code: 'while the next leaf’s first date ≤ the upper date:', note: 'the chain decides — one comparison' },
      { code: '    read the next leaf along the chain', note: 'one probe per further leaf — never a re-descent' },
      { code: 'stop past the upper date; return the collected fares', note: 'every in-range leaf read exactly once' },
    ],
    note: 'The census: 3 + (m − 1) probes for m in-range leaves, against 3m for a plain B-tree re-descending per leaf. The pure index above never changes while the chain is walked.',
  },

  {
    kind: 'para',
    text: 'The pure index has one honest cost, and it should be named. A B-tree search may stop early: the record rides the key, so a hit at an internal node ends the descent. A B+ search never stops early. Every lookup runs to a leaf, because only leaves carry records. But the census prices this fairly. The leaves sit on the rung every full descent was heading for anyway. So the B+ lookup pays the same probe count as a B-tree miss. And the higher fan-out above repays the missing shortcut with a shallower spine — internal blocks freed of records pack more route keys into the same page. The examiner’s version of the trade: the B+ gives up the early exit and buys the leaf chain. A workload of point lookups barely notices. A workload of range queries cannot live without it.',
  },

  {
    kind: 'table',
    caption: 'The variant census — the B-tree against the B+ tree, property by property. The internals’ role is the whole difference: route-and-carry against pure route; the leaf chain is the whole argument for it.',
    head: ['Property', 'The B-tree', 'The B+ tree'],
    rows: [
      ['Where the data lives', 'in every node — each key is a record', 'only in the leaves — the internals carry none'],
      ['The internal keys', 'the records themselves', 'route markers — copies, reappearing at the leaves'],
      ['The leaves', 'unlinked', 'chained in key order — the sequential set'],
      ['A single-key lookup', 'one descent — may stop early at an internal hit', 'one descent, always to the leaf'],
      ['A range query', 'a fresh descent per leaf found', 'one descent, then the chain — each leaf once'],
      ['Why the disk likes it', 'one structure carries all', 'the index above stays small; the data sits packed in order'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the pure index earns its keep',
    text: 'A B+ internal node that carries no records packs more route keys into the same block. That is a higher fan-out for the same block budget, and a shallower tree for the same archive. The leaves, freed of routing duty, pack records in date order. That is exactly the order the between-dates query wants. The price is honesty about duplication: a key can appear in an index block and again in a leaf. The census calls the index keys copies, and the leaf is always the truth. One more dividend falls out for free. Because the internals carry no data, the index above can be rebuilt or re-balanced without moving a single fare record below it.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Count the between-dates probes',
    steps: [
      'Take the query: every fare revision from April through December. The fare archive rides the same 100-way, 3-probe discipline. Suppose the in-range run fills three leaf blocks, L₂, L₃ and L₄ on the chain.',
      'So, pay the descent once: root block, one index block, the first in-range leaf L₂ — three probes. L₂ scans whole in the buffer.',
      'Now, walk the chain: L₃ is one probe, and L₄ is one more. Each leaf block is read exactly once. The walk stops at L₅’s first date, which sits past the upper date: 3 + 2 = 5 probes.',
      'Check the census against the plain B-tree on the same range. It must re-descend for each in-range leaf — L₂, L₃, L₄ at 3 probes apiece — 3 × 3 = 9 probes for the same three blocks.',
      'Hence the arithmetic of the chain: 5 against 9. And the wider the range, the wider the gap. The chain pays one probe per further leaf, while the re-descent pays a full spine per leaf.',
    ],
    answer: 'The B+ walk: 3 + 2 = 5 probes for three in-range leaves. The plain B-tree: 3 × 3 = 9. The chain reads each in-range leaf exactly once, and the margin grows a leaf at a time.',
  },

  {
    kind: 'para',
    text: 'The B+ tree is the disk index of practice — the database default. It is worth saying plainly what this book owns and what it hands over. The shape, the census and the walks above are ours: the data structures book built them from the block up. The running of them at scale — page layouts, buffer management, concurrency on a hot index, bulk loading — belongs to the shelf’s Database Management Systems volume. The hand-off is the last section’s business. First, the census has one more honesty to deliver: how full a node must be kept, and the B* answer that tightens it.',
  },
]

/* Seat 5.6 — “External Balance: B, B+ and B* Trees”. Part C: the LAST
   third — the B* variant (the 2/3 floor against the B-tree’s 1/2; the
   2-into-3 split at t = 2: 3 + 3 + the arriving key = 4t − 1 = 7 keys
   spread 2, 2, 3; the variant census table), THE DBMS HAND-OFF (the B+
   index cross-referenced to the shelf’s Database Management Systems
   volume — never duplicated), the historical note (Bayer and McCreight,
   Boeing, 1972), the GATE S4 lens (order ↔ degree, the height family,
   the node-count census), the close, the quiz (pinned key [4, 2, 3, 1,
   1]) and the exercises (6 questions across L1/L2/L3) — plus the two
   SOLUTION builders: ds56BPlusChainSvg() (the B+ archive: pure-index
   internals, all fares in the linked leaves, the between-dates range
   walk) and ds56HeightLawSvg() (the height-law plate: the sparsest
   census stack, the base-100 log ladder, the sandwich). */

/* ------------------------------------------------------------------ */
/* THE B+ ARCHIVE (solution figure) — the root index block and three    */
/* internal index blocks carry route keys only, no data; five leaf     */
/* blocks below hold every fare record in date order and are chained   */
/* left to right by next pointers — the sequential set. Three leaves    */
/* (L₂ Apr–Jun, L₃ Jul–Sep, L₄ Oct–Dec) are highlighted in amber for   */
/* the between-dates range Apr … Dec: the walk descends once — root,   */
/* one index block, the first in-range leaf L₂: reads 1–3 — then       */
/* follows the chain, one probe per further leaf: reads 4–5. Census    */
/* panel: 3 + 2 = 5 probes against the plain B-tree’s 3 × 3 = 9.       */
/* ------------------------------------------------------------------ */
function ds56BPlusChainSvg(): string {
  const W = 1000
  const H = 580

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  const RA = (x1: number, x2: number, y: number, color: string): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${color}" stroke-width="1.6"/><polygon points="${x2},${y} ${x2 - 8},${y - 4} ${x2 - 8},${y + 4}" fill="${color}"/>`

  /* the internals: a pure index — route keys only */
  const internals =
    L(500, 108, 230, 150, '#94a3b8') +
    L(500, 108, 500, 150, '#94a3b8') +
    L(500, 108, 770, 150, '#94a3b8') +
    L(500, 108, 230, 150, '#2563eb', 2) +
    R(140, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    R(410, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    R(680, 150, 180, 32, '#e2e8f0', '#2563eb', 1.4) +
    T(230, 170, 'index block · route keys', '#1e293b', false, 'middle', 12) +
    T(500, 170, 'index block · route keys', '#1e293b', false, 'middle', 12) +
    T(770, 170, 'index block · route keys', '#1e293b', false, 'middle', 12)

  /* the five leaves, chained; L2–L4 highlighted for the range Apr … Dec */
  const leafXs = [48, 246, 444, 642, 840]
  const leafTitles = ['leaf · Jan … Mar', 'leaf · Apr … Jun', 'leaf · Jul … Sep', 'leaf · Oct … Dec', 'leaf · next year']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const x = leafXs[i]
    const hot = i === 1 || i === 2 || i === 3
    leaves +=
      R(x, 268, 150, 64, '#e2e8f0', hot ? '#d97706' : '#94a3b8', hot ? 2 : 1.2) +
      T(x + 75, 288, leafTitles[i], hot ? '#d97706' : '#1e293b', true, 'middle', 12) +
      L(x + 16, 302, x + 134, 302, '#94a3b8', 1) +
      L(x + 16, 314, x + 134, 314, '#94a3b8', 1) +
      L(x + 16, 326, x + 134, 326, '#94a3b8', 1)
  }

  /* internal-to-leaf edges; the descent path (root → first index → L₂) in blue */
  const edges =
    L(230, 182, 123, 268, '#94a3b8') +
    L(230, 182, 321, 268, '#94a3b8') +
    L(500, 182, 519, 268, '#94a3b8') +
    L(770, 182, 717, 268, '#94a3b8') +
    L(770, 182, 915, 268, '#94a3b8') +
    L(230, 182, 321, 268, '#2563eb', 2)

  /* the chain: next pointers leaf to leaf, plus the amber walk bracket */
  const chain =
    RA(204, 240, 300, '#059669') +
    RA(402, 438, 300, '#059669') +
    RA(600, 636, 300, '#059669') +
    RA(798, 834, 300, '#059669') +
    L(321, 250, 717, 250, '#d97706', 1.5) +
    L(321, 244, 321, 256, '#d97706', 1.5) +
    L(717, 244, 717, 256, '#d97706', 1.5) +
    T(519, 240, 'the between-dates walk: L₂ → L₃ → L₄', '#d97706', true, 'middle', 12.5) +
    T(519, 356, 'the leaf chain — each leaf points to its right neighbour: the sequential set', '#059669', true, 'middle', 12.5)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="A B+ tree for the between-dates fare query. A root index block and three internal index blocks carry route keys only, with no data; five leaf blocks below hold all the fare records in date order and are chained left to right by next pointers — the sequential set. Three leaves, covering April through June, July through September, and October through December, are highlighted in amber for a range covering April through December: the walk reads the root, one index block, and the first in-range leaf — three probes — then follows the chain at one probe per further leaf. The census panel totals five probes for the three in-range leaves against the nine a plain B-tree pays by re-descending per leaf." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The B+ archive — pure index above, the leaf chain below', '#1e293b', true, 'start', 14) +
    T(16, 46, 'The internals carry route keys only; every fare record lives in a leaf, and the leaves are chained in date order — the sequential set.', '#64748b', false, 'start', 12) +
    R(400, 74, 200, 34, '#2563eb', '#2563eb', 1.5, 9) +
    T(500, 95, 'index root — route keys only', '#ffffff', true, 'middle', 12) +
    internals +
    edges +
    leaves +
    chain +
    R(24, 384, 952, 130, '#e2e8f0', '#94a3b8', 1) +
    T(40, 408, 'THE BETWEEN-DATES WALK — fares Apr … Dec, three in-range leaves', '#d97706', true, 'start', 13) +
    T(40, 432, 'reads 1–3 — the descent: root block, one index block, the first in-range leaf L₂', '#1e293b', false, 'start', 12.5) +
    T(40, 454, 'reads 4–5 — the chain: L₃, then L₄ — one probe per further leaf, no re-descent', '#1e293b', false, 'start', 12.5) +
    T(40, 476, 'the census: 3 + 2 = 5 probes — a plain B-tree would re-descend per leaf: 3 × 3 = 9', '#334155', false, 'start', 12.5) +
    T(40, 498, 'the internals are pure index — their keys are route markers; every fare record lives in a leaf', '#334155', false, 'start', 12) +
    T(500, 548, 'range queries walk the chain once — each in-range leaf read exactly once, the spine never re-read', '#334155', false, 'middle', 12.5) +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE HEIGHT-LAW PLATE (solution figure) — left, the sparsest legal   */
/* census stacked rung by rung: 1 node, 2, 2t, 2t², … down to 2tʰ⁻²     */
/* nodes on rung h, summing to n ≥ 2tʰ⁻¹ − 1. Right, the base-100 log   */
/* ladder with ticks at 1, 100 = t, 10,000 = 100² and 1,000,000 = 100³; */
/* the archive’s argument (n + 1)/2 = 500,000.5 sits between 100² and  */
/* 100³, so its logarithm sits between 2 and 3 — the ceiling is 3. The  */
/* sandwich panel: 19,999 keys fit in three reads; 1,999,999 would be  */
/* needed to force a fourth.                                            */
/* ------------------------------------------------------------------ */
function ds56HeightLawSvg(): string {
  const W = 1000
  const H = 540

  const T = (x: number, y: number, s: string, fill: string, bold = false, anchor = 'start', size = 12.5): string =>
    `<text x="${x}" y="${y}" font-size="${size}"${bold ? ' font-weight="700"' : ''} fill="${fill}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}>${s}</text>`

  const R = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.2, rx = 8): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

  const L = (x1: number, y1: number, x2: number, y2: number, stroke: string, sw = 1.2): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`

  /* the sparsest census, rung by rung */
  const rows: { w: number; label: string }[] = [
    { w: 22, label: '1 node · the root — 1 key, 2 children' },
    { w: 44, label: '2 nodes · t − 1 keys, t children each' },
    { w: 88, label: '2t nodes' },
    { w: 176, label: '2t² nodes' },
    { w: 330, label: '2tʰ⁻² nodes — the leaf rung' },
  ]
  const rowYs = [116, 148, 180, 212, 276]
  let stack = ''
  for (let i = 0; i < rows.length; i++) {
    const cy = rowYs[i]
    const rung = i === 4 ? 'rung h' : `rung ${i + 1}`
    stack +=
      T(88, cy + 4, rung, '#334155', true, 'end', 12) +
      R(100, cy - 11, rows[i].w, 22, '#e2e8f0', '#2563eb', 1.4) +
      T(100 + rows[i].w + 12, cy + 4, rows[i].label, '#334155', false, 'start', 12)
  }
  stack += T(88, 244 + 4, '…', '#64748b', true, 'end', 12) + T(134, 248, '…', '#64748b', true, 'start', 13)

  const ladder =
    T(560, 96, 'the law: h ≤ ⌈logₜ((n + 1)/2)⌉', '#2563eb', true, 'start', 13) +
    T(560, 120, 'the archive: ⌈log₁₀₀ 500,000.5⌉ = 3', '#1e293b', true, 'start', 12.5) +
    T(560, 142, '100² = 10,000 falls short · 100³ = 1,000,000 covers 500,000.5', '#334155', false, 'start', 12.5) +
    R(760, 156, 200, 32, '#d97706', '#d97706', 1.5) +
    T(860, 176, 'the ceiling is 3', '#ffffff', true, 'middle', 13) +
    T(860, 208, 'the log sits strictly between 2 and 3', '#7c3aed', true, 'middle', 12.5) +
    L(800, 220, 920, 220, '#7c3aed', 1.5) +
    L(800, 214, 800, 226, '#7c3aed', 1.5) +
    L(920, 214, 920, 226, '#7c3aed', 1.5) +
    T(902, 258, '(n + 1)/2', '#d97706', false, 'middle', 12) +
    T(902, 276, '500,000.5', '#d97706', true, 'middle', 12.5) +
    `<circle cx="902" cy="300" r="5.5" fill="#d97706" stroke="#d97706" stroke-width="1.2"/>` +
    L(560, 300, 944, 300, '#334155', 1.6) +
    `<polygon points="944,300 936,296 936,304" fill="#334155"/>` +
    L(560, 292, 560, 308, '#334155', 1.4) +
    L(680, 292, 680, 308, '#334155', 1.4) +
    L(800, 292, 800, 308, '#334155', 1.4) +
    L(920, 292, 920, 308, '#334155', 1.4) +
    T(560, 326, '1', '#334155', false, 'middle', 12) +
    T(680, 326, '100 = t', '#334155', false, 'middle', 12) +
    T(800, 326, '10,000 = 100²', '#334155', false, 'middle', 12) +
    T(920, 326, '1,000,000 = 100³', '#334155', false, 'middle', 12) +
    T(752, 352, 'the base-100 log ladder — each step right multiplies by 100', '#64748b', false, 'middle', 12)

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The height-law plate. Left: the sparsest legal census stacked rung by rung — rung one holds one node, the root with one key and two children; rung two at least two nodes with t minus one keys each; rung three at least two t nodes; rung four at least two t squared nodes; down to rung h at least two t to the h minus two nodes — summing to n at least two t to the h minus one, minus one. Right: a base-one-hundred log ladder with ticks at one, one hundred, ten thousand and one million; the archive’s argument five hundred thousand point five sits between ten thousand and one million, so its logarithm sits between two and three and the ceiling is three. The sandwich panel: the sparsest three-read tree holds at least nineteen thousand nine hundred ninety-nine keys, so a million fits; the sparsest four-read tree would need one million nine hundred ninety-nine thousand nine hundred ninety-nine, so a fourth read is never forced." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    T(16, 26, 'The height law — the sparsest archive is three reads tall', '#1e293b', true, 'start', 14) +
    T(16, 46, 'The sparsest census pays out to n ≥ 2tʰ⁻¹ − 1; the archive’s argument 500,000.5 sits between 100² and 100³ on the log ladder.', '#64748b', false, 'start', 12) +
    stack +
    T(36, 316, 'the key census of the sparsest shape:', '#1e293b', true, 'start', 12.5) +
    T(36, 338, 'n ≥ 1 + (t − 1)(2 + 2t + 2t² + … + 2tʰ⁻²)', '#2563eb', true, 'start', 12.5) +
    T(36, 360, 'n ≥ 2tʰ⁻¹ − 1', '#2563eb', true, 'start', 13) +
    ladder +
    R(24, 396, 952, 118, '#e2e8f0', '#94a3b8', 1) +
    T(40, 420, 'THE SANDWICH — why three reads always suffice', '#1e293b', true, 'start', 13) +
    T(40, 444, 'the sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys — the archive’s 1,000,000 fits with room to spare', '#334155', false, 'start', 12.5) +
    T(40, 466, 'the sparsest 4-read tree needs at least 2 × 100³ − 1 = 1,999,999 keys — 1,000,000 can never force a fourth read', '#334155', false, 'start', 12.5) +
    T(40, 488, 'hence every degree-100 archive of a million keys stands three reads tall — the 3-probe archive', '#059669', true, 'start', 12.5) +
    '</svg>'
  )
}

export const blocks56c: Block[] = [
  { kind: 'heading', text: 'The B* variant — the census of fill' },

  {
    kind: 'para',
    text: 'The B-tree census pins a floor of t − 1 keys per node. In the children census, that floor reads as exactly half: a node owns at least t children of at most 2t, and t of 2t is 1/2. Half full, always. That is the deal the split manufactures — two legal minimum nodes from one full one — and it is the honest standing statement of B-tree occupancy. The **B* tree** tightens the deal. A B* node is kept at least 2/3 full, against the B-tree’s 1/2. The arithmetic of the tighter floor shows up in the split. Where the B-tree splits one full node into two, the B* splits two full siblings into three. Count it at t = 2, the smallest legal degree. Two full siblings hold 3 + 3 = 6 keys. The arriving key makes the working set 4t − 1 = 7. Three nodes carrying 2, 2 and 3 keys hold all seven. Say it as one line: 3 + 3 + the arriving key = 7, shared as 2, 2 and 3. Every node sits at or past the 2/3 floor of a 3-key capacity, which is 2 keys. The split pays for the floor, and the floor pays for the tree.',
  },

  {
    kind: 'para',
    text: 'Why bother? Because fill is height in disguise. A node kept two-thirds full carries more keys per block, rung after rung, than a node allowed to sink to half. So the same million bookings pack into fewer blocks. Fewer blocks mean fewer rungs. Fewer rungs mean fewer probes between the root and any leaf. The tree stands shallower, and shallower is the only currency the disk respects. The price is paid at insert time. Keeping nodes two-thirds full demands redistribution across siblings before any split is allowed: borrow from a neighbour. Only when two nodes together cannot absorb does the 2-into-3 split fire. So the bookkeeping is heavier precisely so the tree can be shorter. The census names the trade honestly: fuller nodes, fewer of them, costlier rebalancing to keep them full. And one candid footnote belongs here. At t = 2 the keys census would call the B floor 1 of 3. The standing “half full” is the children census — and it is the children the descent buys. That is the trade in one line: pay more work at insert time, climb fewer steps forever after.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B* FLOOR — at least two-thirds full',
    text: 'A B-tree node is at least half full — t children of a 2t maximum, a ratio of 1/2 the ordinary split manufactures. The B* floor is 2/3: nodes are kept at least two-thirds full, and the split that enforces it is 2-into-3, not 1-into-2. At t = 2 the arithmetic is small enough to hold: capacity 2t − 1 = 3 keys, B floor t − 1 = 1 key, B* floor 2/3 × 3 = 2 keys — and the 2-into-3 split of 4t − 1 = 7 keys lands 2, 2, 3, every node past the floor. Fuller nodes mean more keys per block, fewer blocks, a shallower tree — bought with heavier insert-time rebalancing. In five-year-old words: a B-tree box promises to stay at least half full; a B* box promises more — at least two-thirds full. Fuller boxes need fewer boxes in all, and fewer boxes make a shorter climb.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B* tree', def: 'The B census with the tighter floor. Nodes are kept at least 2/3 full, enforced by 2-into-3 splits of two full siblings — shallower trees, heavier rebalancing.' },
      { term: 'occupancy (fill factor)', def: 'The fraction of a node’s capacity in use — how full the box is. The B census holds it at 1/2 or better; the B* census holds it at 2/3 or better.' },
      { term: 'index', def: 'The DBMS sense: a disk tree built over a table’s column, so lookups and ranges need not scan the whole table — this chapter’s B+ tree, run by the database.' },
    ],
  },

  {
    kind: 'table',
    caption: 'The three variants side by side — the census this chapter ships to the database. The B row is the law; the B+ row is the index of practice; the B* row is the tighter fill. The rows are honest about what each variant changes and nothing else.',
    head: ['Census question', 'The B-tree', 'The B+ tree', 'The B* tree'],
    rows: [
      ['Where the data lives', 'in every node', 'only in the leaves', 'in every node'],
      ['The node fill floor', 'at least 1/2', 'at least 1/2', 'at least 2/3'],
      ['The split', 'one full node into two', 'one full node into two', 'two full siblings into three'],
      ['The leaf chain', 'none', 'the sequential set', 'not its business — it tightens the fill'],
      ['The standing use', 'the general law', 'the database index of practice', 'the tighter, shallower variant'],
    ],
  },

  { kind: 'heading', text: 'The DBMS hand-off — the index becomes a subject' },

  {
    kind: 'para',
    text: 'Here the data structures book stops, and it stops on purpose. Everything above — the block-sized node, the census, the height law, the leaf chain — is the structure. The structure ships. What a running database does with that structure is another book’s work, and this shelf owns that book: Database Management Systems. There the B+ tree returns as the index of practice. Its rooms are worth naming from the doorway, so you know what is being handed over and what is not. The census of this lesson — the bands, the 3-read descent over a million keys, the chained leaves — arrives complete. Everything below is the database’s daily work on top of it.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'page layout and record formats — how a leaf block actually packs its bookings',
      'the buffer pool — which hot blocks stay in memory, and for how long',
      'concurrency control — a crowd of descents sharing one root without corrupting it',
      'bulk loading — building a fresh index over 1,000,000 keys without re-reading',
      'the logging of splits and merges — the index’s own ledger of its rebalancings',
    ],
  },

  {
    kind: 'callout',
    tone: 'historical',
    title: 'The B in B-tree',
    text: 'Rudolf Bayer and Edward McCreight built the tree at Boeing’s research labs and published it in 1972. They never pinned what the B stands for. Boeing, balanced, broad, bushy, Bayer — every reading has been offered, and none was blessed by the authors. The honest census is that the letter was left open on purpose. What was not left open was the shape. The 1972 tree is recognisably today’s: block-sized nodes, the sorted key band, the same-rung leaves. Half a century of database engineering has refined rather than replaced it. The AVL of 5.4 promised its height for memory. The B-tree promises it for the disk. Both promises are the same idea: a tree that answers for its height before anyone asks.',
  },

  {
    kind: 'para',
    text: 'The examiner’s eye on this family is arithmetical. Its questions come in three standing shapes. The first is the order translation. An order-m B-tree is one of at most m children per node, which in the degree census is m = 2t. So order 4 is t = 2 by another name: at most 4 children and 3 keys, at least ⌈4/2⌉ = 2 children and 1 key in every non-root node — the 2-3-4 census complete. The second is the height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys and t = 100, three reads. The third is the node-count census. The fullest degree-t tree h rungs tall holds (2t)ʰ − 1 keys — every node packed at 2t − 1, every lane filled. At t = 2, h = 2, that is 4² − 1 = 15 keys: a root of 3 keys over 4 leaves of 3. Given any two of n, t and h, the examiner asks for the third. Every version is one of the three laws above wearing a badge.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the order and height family',
    text: 'Drill the translations until they are reflexes. Order m to degree: m = 2t. So order 4 is t = 2 — 1 … 3 keys, 2 … 4 children. And order 200 is t = 100 — 99 … 199 keys, 100 … 200 children, the archive’s own census. Height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys, t = 100 gives 3. Fullest census: (2t)ʰ − 1 keys at h rungs — 15 at t = 2, h = 2. The archive’s million sits far under its ceiling. The distractors the examination plants: plugging n where the law carries (n + 1)/2; forgetting the root’s exemption; swapping the keys band for the children band. The census above answers every one of them before the paper is turned over.',
  },

  {
    kind: 'para',
    text: 'This lesson ends the chapter’s journey, and the journey deserves its census. Lesson 5.1 drew the tree itself — one root, one parent each, n − 1 edges. Lesson 5.2 narrowed it to two children and named the walks. Lesson 5.3 ordered the keys into a search tree. Lesson 5.4 balanced it for memory. Lesson 5.5 threaded it. And this lesson moved it to the disk and let it fan out. What did the journey give us? The binary spine’s twenty reads against the archive’s three. The census of keys that fills a block. The height law that makes three a theorem. The leaf chain that walks a range. And the two-thirds floor that keeps the blocks full. The unit review gathers the six stations next. And the doorstep forward stays open: the shelf’s Database Management Systems volume takes the B+ index exactly where this chapter leaves it — a shape with laws, standing on the disk, waiting for a database.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The reservation archive holds 1,000,000 bookings on disk. The index is a balanced binary search tree, one node per block. What does a worst-case lookup pay, and why?',
        options: [
          'About 10 reads — every read halves what remains, and ten halvings of a million leave one booking',
          'A million reads in the worst case — a degenerate spine can lean into a linked list, and the archive must plan for the lean',
          'Two hundred reads — the tree doubles at every level, and the archive doubles with it: 2 × 100 = 200',
          'About 19 reads — the root’s block stays in the buffer, so the descent pays only the levels below the root',
          'About 20 reads — the height is ⌈log₂ 1,000,001⌉ = 20 levels, because 2¹⁹ = 524,288 falls short of 1,000,001 and 2²⁰ = 1,048,576 covers it, and the descent pays one block read per level',
        ],
        answer: 4,
        explain:
          'Count the levels with the bounding powers, as the illustration walked them. 2¹⁹ = 524,288 cannot hold 1,000,001 keys. 2²⁰ = 1,048,576 can. So the balanced binary tree stands ⌈log₂ 1,000,001⌉ = 20 levels tall. And with one node per block, the worst-case descent reads one block per level: about twenty probes, option 4. Option 0 is a thousand-fold short of the arithmetic. Ten halvings leave about 977 bookings standing, because 2¹⁰ = 1,024, not a million. Option 1 prices the degenerate tree, not the balanced one. The rotations of 5.4 exist precisely to forbid that lean, and this spine is balanced by hypothesis. Option 2 invents a doubling of the archive that never happens. The tree narrows as it descends; nothing doubles. Option 3 may be roughly the buffer-adjusted count, but the census of this lesson counts the spine’s levels — twenty. The pinned arithmetic is the ceiling, not the buffer’s charity.',
      },
      {
        q: 'The archive is re-indexed as a 100-way B-tree. How do three block reads reach any one of 1,000,000 bookings?',
        options: [
          'The root block holds the whole archive — a single read returns any booking from it',
          'The archive keeps three copies of every booking, one per rung, so whichever copy is read answers the query',
          'Each read buys a factor of 100 — the census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots — and the descent reads one block per rung: three probes',
          'The disk returns ten blocks per probe, so three probes deliver thirty blocks — enough to hold any booking',
          'Three probes is the B+ tree’s census only — a plain B-tree pays one probe per key compared',
        ],
        answer: 2,
        explain:
          'Walk the rungs. The root block routes among 100 ways down — probe 1. One rung-2 block routes among 100 more — probe 2. One leaf block carries 100 bookings and scans whole in the buffer — probe 3. The capacity census behind it: 100 × 100 × 100 = 100³ = 1,000,000 booking slots, option 2. Option 0 breaks the block law. A block is a page, and a million bookings do not fit one; the whole design exists because they do not. Option 1 invents replication the census never asked for. The archive holds each booking once, in a leaf. Option 3 invents a ten-block probe. One probe is one block, by definition — the disk sells nothing in bundles. Option 4 misplaces the census. The 3-read descent belongs to the B-tree and the B+ tree alike — the variant changes where the data sits, not the probe count of a descent. And no tree pays one probe per key compared, for comparisons happen inside arrived blocks, free.',
      },
      {
        q: 'A B-tree of minimum degree t = 2 — the 2-3-4 tree. What does the census pin for every non-root node?',
        options: [
          'Between 2 and 4 keys, and every non-root internal node between 1 and 3 children — the two bands swap their places',
          'Exactly 2 keys per node — the minimum degree is a fixed degree, not a floor',
          'Between 1 and 4 keys — the floor of the children band and the ceiling of the key band, blended into one band',
          'Between 1 and 3 keys — t − 1 to 2t − 1 — and every non-root internal node between 2 and 4 children — t to 2t',
          'At least 3 keys per node — the census holds every node two-thirds full from the start',
        ],
        answer: 3,
        explain:
          'Substitute t = 2 into the bands. Keys run t − 1 = 1 to 2t − 1 = 3. Children run t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children: the 2-3-4 census, option 3, with keys always one fewer than children at both edges. Option 0 swaps the bands. A 4-key node would own 5 lanes, past the census ceiling; the keys band is the narrower one. Option 1 mistakes the minimum degree for a fixed degree. t is a floor, not a count — a 2-node holds a single key lawfully. Option 2 blends the bands. No legal t = 2 node holds 4 keys; the key ceiling is 3 and the children ceiling is 4, and the two are never mixed. Option 4 confuses the B* occupancy floor with the census floor. Two-thirds full is the B* deal (2 of 3 keys at t = 2); the ordinary B floor is t − 1 = 1 key.',
      },
      {
        q: 'The archive’s index: n = 1,000,000 bookings at minimum degree t = 100. What does the height law pin?',
        options: [
          'h ≤ ⌈log₁₀₀ 1,000,000⌉ = 3 — the law’s argument is n itself, since 100³ = 1,000,000',
          'h ≤ ⌈log₁₀₀((n + 1)/2)⌉ = ⌈log₁₀₀ 500,000.5⌉ = 3 — because 100² = 10,000 falls short of 500,000.5 and 100³ = 1,000,000 covers it',
          'h ≤ ⌈log₂ 500,000.5⌉ = 19 — the law’s base is 2 whatever the degree',
          'h ≤ 100² = 10,000 — the height is at most the square of the degree',
          'h ≤ 3 only when every node is full — a sparse archive may stand taller',
        ],
        answer: 1,
        explain:
          'The law’s argument is (n + 1)/2, from the sparsest census n ≥ 2tʰ⁻¹ − 1. The 2 that divides is the sparsest root’s two children. So with n = 1,000,000, the argument is 500,000.5. Since 100² = 10,000 falls short of it while 100³ = 1,000,000 covers it, the logarithm sits strictly between 2 and 3, and the ceiling is 3: option 1. Option 0 plugs n where the law carries (n + 1)/2. It lands on 3 here only because 100³ = n exactly — a coincidence of this archive, not the law. On the narrow degrees the omission costs a whole read. Option 2 keeps the base of the binary spine. The law’s base is the degree t — 100 here — and the base-2 census, 19, belongs to t = 2, not t = 100. Option 3 is dimensionally lost: the height is logarithmic in n, not quadratic in t. Option 4 reads the law backwards. The bound is taken over the sparsest legal shape, so fuller trees stand only shallower, never taller.',
      },
      {
        q: 'The fare archive’s between-dates query, and the B* floor. Which statement is honest?',
        options: [
          'The B+ moves all the data into the internal nodes so the leaves stay light, and the B* caps every tree at three reads',
          'The B+ keeps the internals a pure index — all data in the linked leaves, the between-dates walk descends once and then follows the chain — and the B* keeps nodes at least 2/3 full against the B-tree’s 1/2',
          'The B+ chains the internal nodes and leaves the data where it falls, while the B* doubles the minimum degree',
          'The B+ is the binary tree moved to disk — two children per block — and the B* is its AVL rebalancing',
          'The B+ needs no leaves at all — the root block carries the chain — and the B* sorts each node two-thirds by key count',
        ],
        answer: 1,
        explain:
          'Two changes define the B+ tree, and the walk prices them. The internals become a pure index — route markers only, every record in a leaf. And the leaves are chained in key order. So the between-dates query pays one descent (3 probes on the archive’s discipline) plus one probe per further leaf, never a re-descent: option 1. The B* census is the fill floor: at least 2/3 full, against the B-tree’s 1/2 — enforced by 2-into-3 splits. Option 0 inverts the B+. It is the internals that are emptied, not the leaves. And the B* tightens fill — it caps nothing at three reads. Option 2 chains the wrong level. Chaining internals leaves the range query re-seeking leaves; the chain belongs to the ground floor. Option 3 walks back two chapters. The two-children-per-block shape is the binary spine this lesson retired, and AVL is its memory-scale answer. Option 4 abolishes the leaves — the one level that holds the data — and invents a sort. The chain imposes the order once, at build time.',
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
            q: 'The census arithmetic. Write the key and children bands for minimum degree t = 2, then for t = 100. Verify keys = children − 1 at every edge of both bands. And justify the 2-3-4 name from the children band.',
            solution: [
              'Take t = 2. The key band runs t − 1 = 1 to 2t − 1 = 3. The children band runs t = 2 to 2t = 4. So every non-root node holds 1 … 3 keys, and every non-root internal node owns 2 … 4 children.',
              'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, and the maximum 3 = 4 − 1. A node holding k keys always owns k + 1 child lanes.',
              'Now, take t = 100, the archive’s degree. The key band runs 99 to 199, and the children band 100 to 200. Again 99 = 100 − 1 and 199 = 200 − 1 — the same law at the top of the band.',
              'Check the name. At t = 2 the children band is 2, 3 or 4 — a 2-node, a 3-node or a 4-node. That is the census the name 2-3-4 tree carries.',
              'Hence both bands. t = 2 — 1 … 3 keys over 2 … 4 children. t = 100 — 99 … 199 keys over 100 … 200 children. Keys are one fewer than children at every edge, and the root is exempt from the floors.',
            ],
            answer:
              't = 2: 1 … 3 keys, 2 … 4 children — the 2-3-4 census. t = 100: 99 … 199 keys, 100 … 200 children. Keys = children − 1 at every edge of both bands.',
          },
          {
            q: 'The probe census. The archive holds 1,000,000 bookings. Show that the balanced binary spine’s worst case is 20 block reads — justify the ceiling with the bounding powers. Then show the 100-way archive’s census 100³ = 1,000,000, with its 3 probes.',
            solution: [
              'Take the binary spine first. One node per block, so the tree needs levels enough for 1,000,001 keys. The bounding powers settle it: 2¹⁹ = 524,288 falls short of 1,000,001, and 2²⁰ = 1,048,576 covers it. So the height is ⌈log₂ 1,000,001⌉ = 20 levels.',
              'So, the worst-case descent touches one block per level — twenty probes. The disk sells nothing smaller than a block, and every hop crosses one.',
              'Now, the 100-way archive. Rung 1 is the root block. Rung 2 holds 100 blocks. Rung 3 holds 10,000 leaf blocks carrying 100 bookings each. The capacity census is 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
              'Check the descent against it. Read the root — probe 1, a hundred ways down. Read one rung-2 block — probe 2, a hundred ways down again. Read one leaf block — probe 3 — and its 100 bookings scan in the buffer at no further read.',
              'Hence the census: twenty reads against three, on the same million bookings. Each read buys a factor of 2 on the spine, a factor of 100 on the archive.',
            ],
            answer:
              'Binary spine: ⌈log₂ 1,000,001⌉ = 20 levels, one read per level — 20 probes. The 100-way archive: 100³ = 1,000,000 booking slots, one read per rung — 3 probes.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The height law, walked. Bound the archive’s height — n = 1,000,000 bookings at minimum degree t = 100. Walk the sparsest census n ≥ 2tʰ⁻¹ − 1 to the law. Evaluate the ceiling. And confirm the answer with the sandwich: the sparsest 3-read tree against the sparsest 4-read tree.',
            solution: [
              'Take the sparsest census. The root holds its exempt minimum — 1 key, 2 children. Every node past the root holds its floor: t − 1 = 99 keys and t = 100 children. Rung 2 carries at least 2 nodes. Rung 3 carries at least 2t = 200. Rung i carries at least 2tⁱ⁻². The geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall.',
              'So, solve for the height: tʰ⁻¹ ≤ (n + 1)/2. With whole block reads, the ceiling form is the law — h ≤ ⌈logₜ((n + 1)/2)⌉.',
              'Now, evaluate at the archive. (n + 1)/2 = 500,000.5. The base-100 ladder reads 100² = 10,000 below it, and 100³ = 1,000,000 above it. The log sits strictly between 2 and 3, so ⌈log₁₀₀ 500,000.5⌉ = 3.',
              'Check the sandwich from below. The sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys. The archive’s 1,000,000 fits — three reads suffice.',
              'Hence, check it from above. The sparsest 4-read tree needs at least 2 × 100³ − 1 = 1,999,999 keys, more than the archive owns. A fourth read can never be forced, and the height census closes at 3.',
            ],
            answer:
              'h ≤ ⌈log₁₀₀ 500,000.5⌉ = 3, for 100² = 10,000 falls short of 500,000.5 and 100³ = 1,000,000 covers it. The sparsest 3-read tree holds at least 19,999 keys — a million fits; the sparsest 4-read tree needs 1,999,999 — never forceable. The archive stands three reads tall.',
            figures: [
              {
                caption:
                  'The height-law plate for this solution: the sparsest census stacks 1, 2, 2t, 2t², … nodes per rung and pays out to n ≥ 2tʰ⁻¹ − 1; the archive’s argument (n + 1)/2 = 500,000.5 sits between 100² = 10,000 and 100³ = 1,000,000 on the base-100 log ladder, so the ceiling is 3 — and the sandwich confirms it: 19,999 keys fit in three reads, 1,999,999 would be needed to force four.',
                svg: ds56HeightLawSvg(),
              },
            ],
          },
          {
            q: 'The between-dates chain. A fare range spans 4 leaf blocks of the B+ fare archive, which rides the same 3-probe descent. Count the block reads for the B+ walk — one descent, then the chain — against a plain B-tree’s fresh descent per leaf. Then give the general census for a range spanning m leaves, and say why the gap grows with the range.',
            solution: [
              'Take the descent first: root block, one index block, the first in-range leaf — 3 probes, paid once. That is exactly the archive’s own census.',
              'So, walk the chain: the second, third and fourth in-range leaves each cost one probe — 3 further reads. That makes 3 + 3 = 6 probes in all.',
              'Now, price the plain B-tree on the same range. Each of the 4 leaves demands its own descent at 3 probes apiece — 4 × 3 = 12 probes, re-reading the same spine four times.',
              'Check the general census: m in-range leaves cost 3 + (m − 1) with the chain, against 3m without. The chain pays one probe per further leaf; the re-descent pays a full spine per leaf.',
              'Hence the gap grows a leaf at a time. At m = 4 it is 6 against 12, and every further leaf widens it by two probes. The chain reads each in-range leaf exactly once, and it never re-reads what it has already walked.',
            ],
            answer:
              'The B+ walk: 3 + 3 = 6 probes. The plain B-tree: 4 × 3 = 12. General census: 3 + (m − 1) against 3m for m in-range leaves — the chain wins, and the margin grows a leaf at a time.',
            figures: [
              {
                caption:
                  'The B+ archive for this solution: pure-index internals above, all fares in the chained leaves below; the between-dates walk descends once — 3 probes — then follows the chain at one probe per further leaf. The drawn range covers three leaves: 3 + 2 = 5 probes against the 3 × 3 = 9 a re-descending B-tree pays; the exercise’s four-leaf range reads 3 + 3 = 6 against 4 × 3 = 12.',
                svg: ds56BPlusChainSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The census of fill. Show that the B-tree’s floor is exactly half by the children count — t of 2t. Then find the B* floor 2/3 at t = 2: capacity 3 keys, floor 2 of them. Then run the 2-into-3 split census: two full siblings at 3 + 3 = 6 keys, the arriving key making 4t − 1 = 7, spread across three nodes as 2, 2 and 3. And close with why fuller nodes buy a shallower tree.',
            solution: [
              'Take the B floor by the children census. A non-root internal node owns at least t children of at most 2t — and t of 2t is exactly 1/2. That is the half-full law the ordinary split manufactures with every 1-into-2.',
              'So, the B* floor at t = 2. A node’s capacity is 2t − 1 = 3 keys, and two-thirds full is 2/3 × 3 = 2 keys. That is one key more than the B census’s floor of t − 1 = 1.',
              'Now, the 2-into-3 split. Two full siblings hold 3 + 3 = 6 keys. The arriving key makes the working set 4t − 1 = 7. Three nodes carrying 2, 2 and 3 keys hold all seven — each at or past the 2-key floor.',
              'Check the contrast with the B-tree’s own split. One full node at 2t − 1 = 3 keys splits around its median into two nodes of 1 key each — t − 1 apiece, exactly the floor. The B* split lands every node at two-thirds or better.',
              'Hence the shallower tree. A node kept two-thirds full carries more keys per block, rung after rung. So the same million bookings pack into fewer blocks — fewer blocks, fewer rungs, fewer probes. Fill is height in disguise.',
            ],
            answer:
              'B floor: t of 2t = 1/2. B* floor at t = 2: 2/3 × 3 = 2 keys of a 3-key capacity, against the B floor of 1. The 2-into-3 split: 3 + 3 + the arriving key = 4t − 1 = 7 keys spread 2, 2, 3 — every node past the floor — and fuller nodes mean fewer blocks and a shallower tree.',
          },
          {
            q: 'The examiner’s family. An examiner states: “a B-tree of order 4 over 1,000,000 records stands at most ⌈log₂ 500,000.5⌉ = 19 reads tall.” Translate order 4 into the minimum degree. Verify the bound against the height law with the bounding powers. Explain why the answer is 19 where the balanced binary spine needs 20 levels. And name the shelf volume that owns the disk-scale running of these indexes.',
            solution: [
              'Take the translation. Order m is the maximum children count, and m = 2t in the degree census. So order 4 is t = 2: at most 4 children and 2t − 1 = 3 keys, at least ⌈4/2⌉ = 2 children and t − 1 = 1 key in every non-root node — the 2-3-4 census complete.',
              'So, run the law at t = 2: h ≤ ⌈log₂((n + 1)/2)⌉ = ⌈log₂ 500,000.5⌉. The bounding powers settle it: 2¹⁸ = 262,144 falls short of 500,000.5, and 2¹⁹ = 524,288 covers it. So the logarithm sits strictly between 18 and 19, and its ceiling is 19: the examiner’s bound is right.',
              'Now, explain the 19 against the spine’s 20. The binary node holds one key, so a read buys a factor of 2, and the spine needs ⌈log₂ 1,000,001⌉ = 20 levels. But the t = 2 census forbids the single-child lean outright — every non-root internal node owns at least 2 children. So the sparsest legal shape doubles every rung and holds 2ʰ − 1 keys at h reads: a million keys never force a twentieth.',
              'Check the census against the archive’s own. At t = 100 the law gave 3 — the wider node buys the shallower tree. That is the whole external-balance project in one line: the degree sets the divisor, and the divisor sets the height.',
              'Hence the hand-off. The disk-scale running of these indexes — page layout, buffer pools, concurrency, bulk loading — belongs to the shelf’s Database Management Systems volume. This chapter ships the census and the law, and the database picks them up.',
            ],
            answer:
              'Order 4 is t = 2 — the 2-3-4 census: 1 … 3 keys, 2 … 4 children per non-root node. The bound holds: ⌈log₂ 500,000.5⌉ = 19, for 2¹⁸ = 262,144 falls short and 2¹⁹ = 524,288 covers it. The 19 against the spine’s 20: the census floor forbids the single-child lean, so the sparsest legal shape doubles every rung — 2ʰ − 1 keys at h reads. The disk-scale running belongs to Database Management Systems.',
          },
        ],
      },
    ],
  },
]


export const lesson56: Lesson = {
  id: 'ds-external-balance-b-trees',
  number: '5.6',
  title: 'External Balance: B, B+ and B* Trees',
  concepts: [
          'The disk demand: disk reads blocks, the tree must fan out (the 3-probe archive)',
          'The B-tree census: degree t, t−1..2t−1 keys, t..2t children per node',
          'The height law: height at most ⌈logₜ((n+1)/2)⌉',
          'The B+ variant: all data in the linked leaves, pure-index internals',
          'The B* variant: nodes at least 2/3 full — shallower trees',
          'The DBMS hand-off: B+ trees as indexes are the DBMS book’s subject',
  ],
  objectives: [
          'Price the binary tree on disk: 1,000,000 bookings ≈ 20 reads',
          'Price the 100-way B-tree: height 3 (100³ = 1,000,000)',
          'Run the t-census: t = 2 is the 2-3-4 tree (1-3 keys, 2-4 children)',
          'Walk the between-dates query along the B+ leaf chain once',
          'Do the order/height arithmetic the GATE register demands',
  ],
  prerequisites: ['ds-threaded-binary-tree'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks56a,
    ...blocks56b,
    ...blocks56c,
  ],
}
