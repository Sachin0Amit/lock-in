import type { Block } from '../../../src/data/library/types'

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
    text: 'The B-tree census pins a floor of t − 1 keys per node — and the floor reads, in the children census, as exactly half: a node owns at least t children of at most 2t, and t of 2t is 1/2. Half full, always — that is the deal the split manufactures, two legal minimum nodes from one full one, and it is the honest standing statement of B-tree occupancy. The **B* tree** tightens the deal. A B* node is kept at least 2/3 full — against the B-tree’s 1/2 — and the arithmetic of the tighter floor shows up in the split: where the B-tree splits one full node into two, the B* splits two full siblings into three. Count it at t = 2, the smallest legal degree: two full siblings hold 3 + 3 = 6 keys; the arriving key makes the working set 4t − 1 = 7; three nodes carrying 2, 2 and 3 keys hold all seven — every node at or past the 2/3 floor of a 3-key capacity, which is 2 keys. The split pays for the floor, and the floor pays for the tree.',
  },

  {
    kind: 'para',
    text: 'Why bother? Because fill is height in disguise. A node kept two-thirds full carries, rung after rung, more keys per block than a node allowed to sink to half — the same million bookings pack into fewer blocks, fewer blocks mean fewer rungs, and fewer rungs mean fewer probes between the root and any leaf. The tree stands shallower, which is the only currency the disk respects. The price is paid at insert time: keeping nodes two-thirds full demands redistribution across siblings before any split is allowed — borrow from a neighbour, and only when two nodes together cannot absorb does the 2-into-3 split fire — so the bookkeeping is heavier precisely so the tree can be shorter. The census names the trade honestly: fuller nodes, fewer of them, costlier rebalancing to keep them full. And one candid footnote belongs here: at t = 2 the keys census would call the B floor 1 of 3 — the standing “half full” is the children census, and it is the children the descent buys.',
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE B* FLOOR — at least two-thirds full',
    text: 'A B-tree node is at least half full — t children of a 2t maximum, a ratio of 1/2 the ordinary split manufactures. The B* floor is 2/3: nodes are kept at least two-thirds full, and the split that enforces it is 2-into-3, not 1-into-2. At t = 2 the arithmetic is small enough to hold: capacity 2t − 1 = 3 keys, B floor t − 1 = 1 key, B* floor 2/3 × 3 = 2 keys — and the 2-into-3 split of 4t − 1 = 7 keys lands 2, 2, 3, every node past the floor. Fuller nodes mean more keys per block, fewer blocks, a shallower tree — bought with heavier insert-time rebalancing.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'B* tree', def: 'The B census with the tighter floor: nodes kept at least 2/3 full, enforced by 2-into-3 splits of two full siblings — shallower trees, heavier rebalancing.' },
      { term: 'occupancy (fill factor)', def: 'The fraction of a node’s capacity in use. The B census holds it at 1/2 or better; the B* census holds it at 2/3 or better.' },
      { term: 'index', def: 'The DBMS sense: a disk tree built over a table’s column so lookups and ranges need not scan the table — this chapter’s B+ tree, run by the database.' },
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
    text: 'Here the data structures book stops, deliberately. Everything above — the block-sized node, the census, the height law, the leaf chain — is the structure, and the structure ships. What a running database does with that structure is another book’s work, and this shelf owns that book: Database Management Systems. There the B+ tree returns as the index of practice, and its rooms are worth naming from the doorway so the reader knows what is being handed over and what is not. The census of this lesson — the bands, the 3-read descent over a million keys, the chained leaves — arrives complete; everything below is the database’s daily work on top of it.',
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
    text: 'Rudolf Bayer and Edward McCreight built the tree at Boeing’s research labs and published it in 1972, and they never pinned what the B stands for — Boeing, balanced, broad, bushy, Bayer: every reading has been offered, and none was blessed by the authors. The honest census is that the letter was left open on purpose. What was not left open was the shape: the 1972 tree is recognisably today’s — block-sized nodes, the sorted key band, the same-rung leaves — and half a century of database engineering has refined rather than replaced it. The AVL of 5.4 promised its height for memory; the B-tree promises it for the disk, and both promises are the same idea: a tree that answers for its height before anyone asks.',
  },

  {
    kind: 'para',
    text: 'The examiner’s eye on this family is arithmetical, and its questions come in three standing shapes. The first is the order translation: an order-m B-tree is one of at most m children per node, which in the degree census is m = 2t — so order 4 is t = 2 by another name: at most 4 children and 3 keys, at least ⌈4/2⌉ = 2 children and 1 key in every non-root node — the 2-3-4 census complete. The second is the height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys and t = 100, three reads. The third is the node-count census: the fullest degree-t tree h rungs tall holds (2t)ʰ − 1 keys — every node packed at 2t − 1, every lane filled — which at t = 2, h = 2 is 4² − 1 = 15 keys: a root of 3 keys over 4 leaves of 3. Given any two of n, t and h, the examiner asks for the third, and every version is one of the three laws above wearing a badge.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 lens — the order and height family',
    text: 'Drill the translations until they are reflexes. Order m to degree: m = 2t, so order 4 is t = 2 — 1 … 3 keys, 2 … 4 children; order 200 is t = 100 — 99 … 199 keys, 100 … 200 children, the archive’s own census. Height bound: h ≤ ⌈logₜ((n + 1)/2)⌉ — at a million keys, t = 100 gives 3. Fullest census: (2t)ʰ − 1 keys at h rungs — 15 at t = 2, h = 2; the archive’s million sits far under its ceiling. The distractors the examination plants: plugging n where the law carries (n + 1)/2; forgetting the root’s exemption; swapping the keys band for the children band. The census above answers every one of them before the paper is turned over.',
  },

  {
    kind: 'para',
    text: 'This lesson ends the chapter’s journey, and the journey deserves its census. Lesson 5.1 drew the tree itself — one root, one parent each, n − 1 edges. Lesson 5.2 narrowed it to two children and named the walks. Lesson 5.3 ordered the keys into a search tree; 5.4 balanced it for memory; 5.5 threaded it; and this lesson moved it to the disk and let it fan out — the binary spine’s twenty reads against the archive’s three, the census of keys that fills a block, the height law that makes three a theorem, the leaf chain that walks a range, and the two-thirds floor that keeps the blocks full. The unit review gathers the six stations next. And the doorstep forward stays open: the shelf’s Database Management Systems volume takes the B+ index exactly where this chapter leaves it — a shape with laws, standing on the disk, waiting for a database.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The reservation archive holds 1,000,000 bookings on disk, indexed by a balanced binary search tree with one node per block. What does a worst-case lookup pay, and why?',
        options: [
          'About 10 reads — every read halves what remains, and ten halvings of a million leave one booking',
          'A million reads in the worst case — a degenerate spine can lean into a linked list, and the archive must plan for the lean',
          'Two hundred reads — the tree doubles at every level, and the archive doubles with it: 2 × 100 = 200',
          'About 19 reads — the root’s block stays in the buffer, so the descent pays only the levels below the root',
          'About 20 reads — the height is ⌈log₂ 1,000,001⌉ = 20 levels, because 2¹⁹ = 524,288 falls short of 1,000,001 and 2²⁰ = 1,048,576 covers it, and the descent pays one block read per level',
        ],
        answer: 4,
        explain:
          'Count the levels with the bounding powers, as the illustration walked them: 2¹⁹ = 524,288 cannot hold 1,000,001 keys, 2²⁰ = 1,048,576 can, so the balanced binary tree stands ⌈log₂ 1,000,001⌉ = 20 levels tall — and with one node per block, the worst-case descent reads one block per level: about twenty probes, option 4. Option 0 is a thousand-fold short of the arithmetic: ten halvings leave about 977 bookings standing, because 2¹⁰ = 1,024, not a million. Option 1 prices the degenerate tree, not the balanced one — the rotations of 5.4 exist precisely to forbid that lean, and this spine is balanced by hypothesis. Option 2 invents a doubling of the archive that never happens: the tree narrows as it descends; nothing doubles. Option 3 may be roughly the buffer-adjusted count, but the census of this lesson counts the spine’s levels — twenty — and the pinned arithmetic is the ceiling, not the buffer’s charity.',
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
          'Walk the rungs: the root block routes among 100 ways down — probe 1; one rung-2 block routes among 100 more — probe 2; one leaf block carries 100 bookings and scans whole in the buffer — probe 3. The capacity census behind it: 100 × 100 × 100 = 100³ = 1,000,000 booking slots, option 2. Option 0 breaks the block law — a block is a page, and a million bookings do not fit one; the whole design exists because they do not. Option 1 invents replication the census never asked for — the archive holds each booking once, in a leaf. Option 3 invents a ten-block probe: one probe is one block, by definition — the disk sells nothing in bundles. Option 4 misplaces the census: the 3-read descent belongs to the B-tree and the B+ tree alike — the variant changes where the data sits, not the probe count of a descent — and no tree pays one probe per key compared, for comparisons happen inside arrived blocks, free.',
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
          'Substitute t = 2 into the bands: keys run t − 1 = 1 to 2t − 1 = 3, and children run t = 2 to 2t = 4 — every non-root node holds 1 … 3 keys, every non-root internal node owns 2 … 4 children: the 2-3-4 census, option 3, with keys always one fewer than children at both edges. Option 0 swaps the bands — a 4-key node would own 5 lanes, past the census ceiling; the keys band is the narrower one. Option 1 mistakes the minimum degree for a fixed degree: t is a floor, not a count — a 2-node holds a single key lawfully. Option 2 blends the bands: no legal t = 2 node holds 4 keys; the key ceiling is 3 and the children ceiling is 4, and the two are never mixed. Option 4 confuses the B* occupancy floor with the census floor — two-thirds full is the B* deal (2 of 3 keys at t = 2); the ordinary B floor is t − 1 = 1 key.',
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
          'The law’s argument is (n + 1)/2, from the sparsest census n ≥ 2tʰ⁻¹ − 1: the 2 that divides is the sparsest root’s two children, so with n = 1,000,000 the argument is 500,000.5 — and since 100² = 10,000 falls short of it while 100³ = 1,000,000 covers it, the logarithm sits strictly between 2 and 3 and the ceiling is 3: option 1. Option 0 plugs n where the law carries (n + 1)/2 — it lands on 3 here only because 100³ = n exactly, a coincidence of this archive, not the law; on the narrow degrees the omission costs a whole read. Option 2 keeps the base of the binary spine: the law’s base is the degree t — 100 here — and the base-2 census, 19, belongs to t = 2, not t = 100. Option 3 is dimensionally lost: the height is logarithmic in n, not quadratic in t. Option 4 reads the law backwards — the bound is taken over the sparsest legal shape, so fuller trees stand only shallower, never taller.',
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
          'Two changes define the B+ tree, and the walk prices them: the internals become a pure index — route markers only, every record in a leaf — and the leaves are chained in key order, so the between-dates query pays one descent (3 probes on the archive’s discipline) plus one probe per further leaf, never a re-descent: option 1. The B* census is the fill floor: at least 2/3 full, against the B-tree’s 1/2 — enforced by 2-into-3 splits. Option 0 inverts the B+: it is the internals that are emptied, not the leaves, and the B* tightens fill — it caps nothing at three reads. Option 2 chains the wrong level: chaining internals leaves the range query re-seeking leaves; the chain belongs to the ground floor. Option 3 walks back two chapters — the two-children-per-block shape is the binary spine this lesson retired, and AVL is its memory-scale answer. Option 4 abolishes the leaves — the one level that holds the data — and invents a sort: the chain imposes the order once, at build time.',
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
            q: 'The census arithmetic. Write the key and children bands for minimum degree t = 2 and for t = 100; verify keys = children − 1 at every edge of both bands; and justify the 2-3-4 name from the children band.',
            solution: [
              'Take t = 2: the key band runs t − 1 = 1 to 2t − 1 = 3, and the children band runs t = 2 to 2t = 4 — every non-root node holds 1 … 3 keys, every non-root internal node owns 2 … 4 children.',
              'So, check the keys-children law at both edges: the minimum 1 = 2 − 1, the maximum 3 = 4 − 1 — a node holding k keys always owns k + 1 child lanes.',
              'Now, take t = 100, the archive’s degree: the key band runs 99 to 199 and the children band 100 to 200 — and again 99 = 100 − 1 and 199 = 200 − 1, the same law at the top of the band.',
              'Check the name: at t = 2 the children band is 2, 3 or 4 — a 2-node, a 3-node or a 4-node — which is the census the name 2-3-4 tree carries.',
              'Hence both bands: t = 2 — 1 … 3 keys over 2 … 4 children; t = 100 — 99 … 199 keys over 100 … 200 children; keys one fewer than children at every edge, the root exempt from the floors.',
            ],
            answer:
              't = 2: 1 … 3 keys, 2 … 4 children — the 2-3-4 census. t = 100: 99 … 199 keys, 100 … 200 children. Keys = children − 1 at every edge of both bands.',
          },
          {
            q: 'The probe census. The archive holds 1,000,000 bookings. Show that the balanced binary spine’s worst case is 20 block reads — justify the ceiling with the bounding powers — and then show the 100-way archive’s census 100³ = 1,000,000 with its 3 probes.',
            solution: [
              'Take the binary spine first: one node per block, so the tree needs levels enough for 1,000,001 keys — and the bounding powers settle it: 2¹⁹ = 524,288 falls short of 1,000,001, and 2²⁰ = 1,048,576 covers it, so the height is ⌈log₂ 1,000,001⌉ = 20 levels.',
              'So, the worst-case descent touches one block per level — twenty probes — for the disk sells nothing smaller than a block and every hop crosses one.',
              'Now, the 100-way archive: rung 1 is the root block, rung 2 holds 100 blocks, rung 3 holds 10,000 leaf blocks carrying 100 bookings each — the capacity census 100 × 100 × 100 = 100³ = 1,000,000 booking slots.',
              'Check the descent against it: read the root — probe 1, a hundred ways down; read one rung-2 block — probe 2, a hundred ways down again; read one leaf block — probe 3 — and its 100 bookings scan in the buffer at no further read.',
              'Hence the census: twenty reads against three on the same million bookings — each read buys a factor of 2 on the spine, a factor of 100 on the archive.',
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
            q: 'The height law, walked. Bound the archive’s height — n = 1,000,000 bookings at minimum degree t = 100 — by walking the sparsest census n ≥ 2tʰ⁻¹ − 1 to the law, evaluating the ceiling, and confirming the answer with the sandwich: the sparsest 3-read tree against the sparsest 4-read tree.',
            solution: [
              'Take the sparsest census: the root holds its exempt minimum — 1 key, 2 children — and every node past the root holds its floor, t − 1 = 99 keys and t = 100 children. Rung 2 carries at least 2 nodes, rung 3 at least 2t = 200, rung i at least 2tⁱ⁻² — and the geometric sum pays out to n ≥ 2tʰ⁻¹ − 1 for a tree h rungs tall.',
              'So, solve for the height: tʰ⁻¹ ≤ (n + 1)/2, and with whole block reads the ceiling form is the law — h ≤ ⌈logₜ((n + 1)/2)⌉.',
              'Now, evaluate at the archive: (n + 1)/2 = 500,000.5, and the base-100 ladder reads 100² = 10,000 below it and 100³ = 1,000,000 above it — the log sits strictly between 2 and 3, so ⌈log₁₀₀ 500,000.5⌉ = 3.',
              'Check the sandwich from below: the sparsest 3-read tree holds at least 2 × 100² − 1 = 19,999 keys, and the archive’s 1,000,000 fits — three reads suffice.',
              'Hence, check it from above: the sparsest 4-read tree needs at least 2 × 100³ − 1 = 1,999,999 keys, more than the archive owns — a fourth read can never be forced, and the height census closes at 3.',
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
            q: 'The between-dates chain. A fare range spans 4 leaf blocks of the B+ fare archive, which rides the same 3-probe descent. Count the block reads for the B+ walk — one descent, then the chain — against a plain B-tree’s fresh descent per leaf; then give the general census for a range spanning m leaves, and say why the gap grows with the range.',
            solution: [
              'Take the descent first: root block, one index block, the first in-range leaf — 3 probes, paid once, exactly the archive’s own census.',
              'So, walk the chain: the second, third and fourth in-range leaves each cost one probe — 3 further reads — for 3 + 3 = 6 probes in all.',
              'Now, price the plain B-tree on the same range: each of the 4 leaves demands its own descent at 3 probes apiece — 4 × 3 = 12 probes, re-reading the same spine four times.',
              'Check the general census: m in-range leaves cost 3 + (m − 1) with the chain against 3m without — the chain pays one probe per further leaf, the re-descent a full spine per leaf.',
              'Hence the gap grows a leaf at a time: at m = 4 it is 6 against 12, and every further leaf widens it by two probes — the chain reads each in-range leaf exactly once and never re-reads what it has already walked.',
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
            q: 'The census of fill. Show that the B-tree’s floor is exactly half by the children count — t of 2t; then the B* floor 2/3 at t = 2 — capacity 3 keys, floor 2 of them; then the 2-into-3 split census: two full siblings at 3 + 3 = 6 keys, the arriving key making 4t − 1 = 7, spread across three nodes as 2, 2 and 3; and close with why fuller nodes buy a shallower tree.',
            solution: [
              'Take the B floor by the children census: a non-root internal node owns at least t children of at most 2t — and t of 2t is exactly 1/2, the half-full law the ordinary split manufactures with every 1-into-2.',
              'So, the B* floor at t = 2: a node’s capacity is 2t − 1 = 3 keys, and two-thirds full is 2/3 × 3 = 2 keys — one key more than the B census’s floor of t − 1 = 1.',
              'Now, the 2-into-3 split: two full siblings hold 3 + 3 = 6 keys, the arriving key makes the working set 4t − 1 = 7, and three nodes carrying 2, 2 and 3 keys hold all seven — each at or past the 2-key floor.',
              'Check the contrast with the B-tree’s own split: one full node at 2t − 1 = 3 keys splits around its median into two nodes of 1 key each — t − 1 apiece, exactly the floor; the B* split lands every node at two-thirds or better.',
              'Hence the shallower tree: a node kept two-thirds full carries more keys per block, rung after rung, so the same million bookings pack into fewer blocks — fewer blocks, fewer rungs, fewer probes: fill is height in disguise.',
            ],
            answer:
              'B floor: t of 2t = 1/2. B* floor at t = 2: 2/3 × 3 = 2 keys of a 3-key capacity, against the B floor of 1. The 2-into-3 split: 3 + 3 + the arriving key = 4t − 1 = 7 keys spread 2, 2, 3 — every node past the floor — and fuller nodes mean fewer blocks and a shallower tree.',
          },
          {
            q: 'The examiner’s family. An examiner states: “a B-tree of order 4 over 1,000,000 records stands at most ⌈log₂ 500,000.5⌉ = 19 reads tall.” Translate order 4 into the minimum degree; verify the bound against the height law with the bounding powers; explain why the answer is 19 where the balanced binary spine needs 20 levels; and name the shelf volume that owns the disk-scale running of these indexes.',
            solution: [
              'Take the translation: order m is the maximum children count, and m = 2t in the degree census — so order 4 is t = 2: at most 4 children and 2t − 1 = 3 keys, at least ⌈4/2⌉ = 2 children and t − 1 = 1 key in every non-root node — the 2-3-4 census complete.',
              'So, run the law at t = 2: h ≤ ⌈log₂((n + 1)/2)⌉ = ⌈log₂ 500,000.5⌉ — and the bounding powers settle it: 2¹⁸ = 262,144 falls short of 500,000.5, and 2¹⁹ = 524,288 covers it, so the logarithm sits strictly between 18 and 19 and its ceiling is 19: the examiner’s bound is right.',
              'Now, explain the 19 against the spine’s 20: the binary node holds one key, so a read buys a factor of 2 and the spine needs ⌈log₂ 1,000,001⌉ = 20 levels — while the t = 2 census forbids the single-child lean outright (every non-root internal node owns at least 2 children), so the sparsest legal shape doubles every rung and holds 2ʰ − 1 keys at h reads: a million keys never force a twentieth.',
              'Check the census against the archive’s own: at t = 100 the law gave 3 — the wider node buys the shallower tree, which is the whole external-balance project in one line: the degree sets the divisor, the divisor sets the height.',
              'Hence the hand-off: the disk-scale running of these indexes — page layout, buffer pools, concurrency, bulk loading — belongs to the shelf’s Database Management Systems volume; this chapter ships the census and the law, and the database picks them up.',
            ],
            answer:
              'Order 4 is t = 2 — the 2-3-4 census: 1 … 3 keys, 2 … 4 children per non-root node. The bound holds: ⌈log₂ 500,000.5⌉ = 19, for 2¹⁸ = 262,144 falls short and 2¹⁹ = 524,288 covers it. The 19 against the spine’s 20: the census floor forbids the single-child lean, so the sparsest legal shape doubles every rung — 2ʰ − 1 keys at h reads. The disk-scale running belongs to Database Management Systems.',
          },
        ],
      },
    ],
  },
]
