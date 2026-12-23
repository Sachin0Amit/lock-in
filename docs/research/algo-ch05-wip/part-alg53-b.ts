import type { Block } from '../../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 73 · algorithms ch.5 · seat 5.3 'Augmenting Structures:     */
/*  Order Statistics and Intervals' — part B: the select and rank      */
/*  walks on the OS witness (size carries as pinned), the rotation     */
/*  audit (two sizes re-derive, five untouched), and the interval      */
/*  tree (max-high augmentation, the four brute-forced overlap         */
/*  queries). DLD slate palette; raw '<' escaped as &lt; in SVG text.  */
/* ------------------------------------------------------------------ */

/* Body figure 3 — the select walks: the tree with the select(4) stop
   lit green at the root and the select(2) path dashed violet down to
   8, beside a chip panel carrying the two size-compare verdicts. */
function alg53SelectWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the select(2) path: root down-left to 8, dashed violet
  art += `<line x1="270" y1="120" x2="150" y2="240" stroke="#7c3aed" stroke-width="2.6" stroke-dasharray="6 4"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // select(4) stop: green double ring on the root
  art += `<circle cx="270" cy="120" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  // select(2) stop: violet ring on 8
  art += `<circle cx="150" cy="240" r="30" fill="none" stroke="#7c3aed" stroke-width="2.2"/>`
  // the verdict chip panel on the right
  art += `<rect x="560" y="66" width="440" height="128" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="580" y="94" font-size="13" font-weight="700" fill="#059669">select(4) — the walk stops at the root</text>`
  art += `<text x="580" y="120" font-size="12" fill="#334155">at 20: the left subtree carries size 3, so ranks 1-3 live left</text>`
  art += `<text x="580" y="142" font-size="12" fill="#334155">and rank 4 is the node itself: i = 4 = 3 + 1 → stop at 20</text>`
  art += `<text x="580" y="172" font-size="12.5" font-weight="700" fill="#1e293b">one node visited, one comparison made — select(4) = 20</text>`
  art += `<rect x="560" y="216" width="440" height="150" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="580" y="244" font-size="13" font-weight="700" fill="#7c3aed">select(2) — the verdict chip</text>`
  art += `<text x="580" y="270" font-size="12" fill="#334155">at 20: i = 2 is at most the left size 3 → descend left</text>`
  art += `<text x="580" y="292" font-size="12" fill="#334155">at 8: the left subtree carries 1 (node 3), and i = 2 = 1 + 1</text>`
  art += `<text x="580" y="314" font-size="12" fill="#334155">lands exactly on the stop case → the answer is 8 itself</text>`
  art += `<text x="580" y="346" font-size="12.5" font-weight="700" fill="#1e293b">two nodes visited, no subtraction needed — select(2) = 8</text>`
  art += `<text x="520" y="418" text-anchor="middle" font-size="11.5" fill="#64748b">green ring: the select(4) stop at the root · violet dashed: the select(2) path ending at 8 · blue chips: the size carries read at each stop</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The select walks on the OS witness tree. The select(4) walk stops immediately at the root 20, ringed in green, because the left subtree carries size 3 and the rank 4 equals 3 plus 1. The select(2) walk is drawn as a violet dashed path from the root to node 8, ringed in violet: at the root the rank 2 fits inside the left size 3, and at 8 the left subtree carries 1 so the rank 2 equals 1 plus 1, the stop case. The chip panels state both verdicts: select(4) equals 20 with one node visited, select(2) equals 8 with two nodes visited." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE SELECT WALKS — THE SIZE COMPARE DECIDES AT EVERY NODE</text>
  ${art}
</svg>`
}

/* Body figure 4 — the rank(23) walk: the accumulator chips drawn
   along the path (0 + 3 + 1 at the root going right; + 0 + 1 at 23). */
function alg53RankWalkSvg(): string {
  const nodes: { k: number; x: number; y: number; s: number }[] = [
    { k: 20, x: 270, y: 120, s: 7 },
    { k: 8, x: 150, y: 240, s: 3 },
    { k: 26, x: 400, y: 240, s: 3 },
    { k: 3, x: 80, y: 356, s: 1 },
    { k: 12, x: 225, y: 356, s: 1 },
    { k: 23, x: 330, y: 356, s: 1 },
    { k: 31, x: 470, y: 356, s: 1 },
  ]
  const edges: [number, number][] = [[20, 8], [20, 26], [8, 3], [8, 12], [26, 23], [26, 31]]
  let art = ''
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  // the rank(23) path: 20 -> 26 (right), 26 -> 23 (left)
  art += `<line x1="270" y1="120" x2="400" y2="240" stroke="#7c3aed" stroke-width="2.6"/>`
  art += `<line x1="400" y1="240" x2="330" y2="356" stroke="#7c3aed" stroke-width="2.6"/>`
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x - 26}" y="${n.y + 30}" width="52" height="22" rx="11" fill="#ffffff" stroke="#2563eb" stroke-width="1.3"/>`
    art += `<text x="${n.x}" y="${n.y + 45}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">s = ${n.s}</text>`
  }
  // accumulator chip at the root (step right)
  art += `<rect x="310" y="76" width="212" height="44" rx="9" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>`
  art += `<text x="416" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">at 20: 23 exceeds 20 → go right</text>`
  art += `<text x="416" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 0 + 3 + 1 = 4</text>`
  // chip at 26 (step left, add nothing)
  art += `<rect x="446" y="196" width="204" height="44" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>`
  art += `<text x="548" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">at 26: 23 sits left of 26</text>`
  art += `<text x="548" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">add nothing → acc stays 4</text>`
  // chip at 23 (the stop)
  art += `<circle cx="330" cy="356" r="30" fill="none" stroke="#059669" stroke-width="2.6"/>`
  art += `<rect x="376" y="316" width="212" height="44" rx="9" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="482" y="334" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">at 23: the keys match → stop</text>`
  art += `<text x="482" y="352" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">acc = 4 + 0 + 1 = 5</text>`
  // verdict panel
  art += `<rect x="700" y="66" width="320" height="112" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>`
  art += `<text x="720" y="94" font-size="13" font-weight="700" fill="#059669">rank(23) = 5</text>`
  art += `<text x="720" y="118" font-size="12" fill="#334155">five keys are at most 23: 3, 8, 12, 20, 23 —</text>`
  art += `<text x="720" y="138" font-size="12" fill="#334155">the four the walk charged (3 + 1 at the root,</text>`
  art += `<text x="720" y="158" font-size="12" fill="#334155">then 1 at 23) plus nothing for the left turn at 26</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 450" role="img" aria-label="The rank(23) walk on the OS witness tree with the accumulator drawn as chips along the violet path. At the root 20 the key 23 exceeds 20, so the walk adds the left subtree size 3 plus 1 for the root itself and the accumulator reads 4 while going right. At 26 the key 23 sits left, so nothing is added and the accumulator stays 4 while the path turns left. At 23 the keys match, the walk adds the empty left subtree plus 1, and the accumulator lands on 5, ringed green: rank(23) equals 5, the five keys 3, 8, 12, 20 and 23." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE RANK WALK — THE ACCUMULATOR CHARGES ONLY RIGHT TURNS</text>
  ${art}
</svg>`
}

/* Body figure 5 — the interval tree on low keys with the max-high
   augmentation stamped at every node, and the six witness intervals
   drawn as horizontal bars in a true-to-scale lane above. */
function alg53IntervalTreeSvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string }[] = [
    { lo: 1, hi: 6, y: 60, label: '[1, 6]' },
    { lo: 4, hi: 9, y: 88, label: '[4, 9]' },
    { lo: 8, hi: 12, y: 116, label: '[8, 12]' },
    { lo: 11, hi: 15, y: 144, label: '[11, 15]' },
    { lo: 16, hi: 21, y: 172, label: '[16, 21]' },
    { lo: 19, hi: 24, y: 200, label: '[19, 24]' },
  ]
  const X = (v: number) => 150 + v * 30
  const nodes: { k: number; x: number; y: number; m: number }[] = [
    { k: 8, x: 470, y: 330, m: 24 },
    { k: 4, x: 300, y: 442, m: 9 },
    { k: 1, x: 205, y: 534, m: 6 },
    { k: 16, x: 660, y: 442, m: 24 },
    { k: 11, x: 570, y: 534, m: 15 },
    { k: 19, x: 750, y: 534, m: 24 },
  ]
  const edges: [number, number][] = [[8, 4], [8, 16], [4, 1], [16, 11], [16, 19]]
  let art = ''
  // the bar lane, true to scale (lows 1..19, highs 6..24, axis 0..26)
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="#334155">${iv.label}</text>`
    art += `<text x="${X(iv.lo) - 8}" y="${iv.y + 15}" text-anchor="end" font-size="10.5" fill="#64748b">lo ${iv.lo}</text>`
  }
  for (const t of [0, 5, 10, 15, 20, 25]) {
    art += `<line x1="${X(t)}" y1="228" x2="${X(t)}" y2="236" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="252" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<line x1="${X(0)}" y1="228" x2="${X(26)}" y2="228" stroke="#94a3b8" stroke-width="1.3"/>`
  art += `<text x="${X(0)}" y="40" font-size="11.5" fill="#334155">the six witness intervals, drawn true to scale — lows 1 to 19, highs 6 to 24, max high over all = 24</text>`
  // the tree on lows with max-high chips
  for (const [p, c] of edges) {
    const P = nodes.find(n => n.k === p)!
    const C = nodes.find(n => n.k === c)!
    art += `<line x1="${P.x}" y1="${P.y}" x2="${C.x}" y2="${C.y}" stroke="#94a3b8" stroke-width="1.5"/>`
  }
  for (const n of nodes) {
    art += `<circle cx="${n.x}" cy="${n.y}" r="24" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    art += `<text x="${n.x}" y="${n.y + 5.5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">${n.k}</text>`
    art += `<rect x="${n.x + 28}" y="${n.y - 12}" width="86" height="24" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>`
    art += `<text x="${n.x + 71}" y="${n.y + 4}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">max ${n.m}</text>`
  }
  art += `<text x="470" y="290" text-anchor="middle" font-size="11.5" fill="#334155">the tree is keyed on the low endpoint; the blue chip stamps the max-high of the whole subtree</text>`
  art += `<text x="470" y="586" text-anchor="middle" font-size="11.5" fill="#64748b">low-key in-order: 1, 4, 8, 11, 16, 19 · the root's stamp 24 is the global max-high, and 16 re-derives max(21, 15, 24) = 24 over children 11 and 19</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 610" role="img" aria-label="The interval witness in two aligned views. Above, the six intervals 1 to 6, 4 to 9, 8 to 12, 11 to 15, 16 to 21 and 19 to 24 are drawn as horizontal bars true to scale on an axis from 0 to 26, with lows from 1 to 19 and highs from 6 to 24 and the maximum high over all equal to 24. Below, the interval tree is keyed on the low endpoints in a balanced arrangement rooted at 8 with children 4 and 16, node 4 holding left child 1, and node 16 holding children 11 and 19. Every node carries a blue max-high chip: node 1 stamps 6, node 4 stamps 9, node 11 stamps 15, node 19 stamps 24, node 16 re-derives max of 21, 15 and 24 to stamp 24, and the root 8 stamps 24, the global maximum." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE INTERVAL WITNESS — KEYED ON LOWS, STAMPED WITH SUBTREE MAX-HIGH</text>
  ${art}
</svg>`
}

/* Body figure 6 — the [13, 18] overlap query as a shaded band over the
   six true-to-scale bars, with the two hits [11, 15] and [16, 21]
   highlighted and the misses greyed. */
function alg53OverlapQuerySvg(): string {
  const ivs: { lo: number; hi: number; y: number; label: string; hit: boolean }[] = [
    { lo: 1, hi: 6, y: 78, label: '[1, 6]', hit: false },
    { lo: 4, hi: 9, y: 106, label: '[4, 9]', hit: false },
    { lo: 8, hi: 12, y: 134, label: '[8, 12]', hit: false },
    { lo: 11, hi: 15, y: 162, label: '[11, 15]', hit: true },
    { lo: 16, hi: 21, y: 190, label: '[16, 21]', hit: true },
    { lo: 19, hi: 24, y: 218, label: '[19, 24]', hit: false },
  ]
  const X = (v: number) => 150 + v * 30
  let art = ''
  // the query band [13, 18]
  art += `<rect x="${X(13)}" y="58" width="${X(18) - X(13)}" height="196" fill="#7c3aed" fill-opacity="0.14"/>`
  art += `<line x1="${X(13)}" y1="52" x2="${X(13)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<line x1="${X(18)}" y1="52" x2="${X(18)}" y2="260" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 4"/>`
  art += `<text x="${(X(13) + X(18)) / 2}" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">query [13, 18]</text>`
  // the bars, hits lit green, misses greyed
  for (const iv of ivs) {
    const x = X(iv.lo), w = 30 * (iv.hi - iv.lo)
    const stroke = iv.hit ? '#059669' : '#94a3b8'
    const label = iv.hit ? '#059669' : '#64748b'
    art += `<rect x="${x}" y="${iv.y}" width="${w}" height="20" rx="4" fill="${iv.hit ? '#ffffff' : '#e2e8f0'}" stroke="${stroke}" stroke-width="${iv.hit ? 2.4 : 1.3}"/>`
    art += `<text x="${x + w + 10}" y="${iv.y + 15}" font-size="11.5" font-weight="700" fill="${label}">${iv.label}${iv.hit ? '  — hit' : ''}</text>`
  }
  // the axis
  art += `<line x1="${X(0)}" y1="246" x2="${X(26)}" y2="246" stroke="#94a3b8" stroke-width="1.3"/>`
  for (const t of [0, 5, 10, 13, 18, 20, 25]) {
    art += `<line x1="${X(t)}" y1="246" x2="${X(t)}" y2="254" stroke="#94a3b8" stroke-width="1.3"/>`
    art += `<text x="${X(t)}" y="270" text-anchor="middle" font-size="10.5" fill="#64748b">${t}</text>`
  }
  art += `<text x="520" y="304" text-anchor="middle" font-size="11.5" fill="#334155">[11, 15] and [16, 21] pierce the window — the walk reports both · [4, 9] and [8, 12] stop short of 13 · [19, 24] starts at 19 · [1, 6] ends at 6</text>`
  art += `<text x="520" y="332" text-anchor="middle" font-size="11.5" fill="#64748b">the walk touched 8, 16, 11 and 19 — the subtree rooted at 4 was pruned whole by its max-high stamp 9, which never reaches the query low 13</text>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 360" role="img" aria-label="The overlap query [13, 18] drawn as a shaded violet band with dashed edges at 13 and 18 over the six witness bars, true to scale. The bars 11 to 15 and 16 to 21 pierce the window and are outlined green and marked as hits. The bars 4 to 9 and 8 to 12 stop short of 13, the bar 19 to 24 starts after the window closes at 18, and the bar 1 to 6 ends at 6, so all four are greyed as misses. The walk touched nodes 8, 16, 11 and 19 and pruned the subtree rooted at 4 whole, because its max-high stamp 9 never reaches the query low 13." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE [13, 18] QUERY AS A BAND — TWO HITS, FOUR MISSES</text>
  ${art}
</svg>`
}

export const blocks53b: Block[] = [
  {
    kind: 'heading',
    text: 'select: the i-th smallest, read off the sizes',
  },
  {
    kind: 'para',
    text: 'OS-SELECT($i$) asks for the $i$-th smallest key in the tree, counted from 1, and the size field answers it without ever building the sorted order. Stand at a node $x$ and read its left subtree\'s size $s$: the subtree under $x$ splits cleanly into $s$ keys smaller than $x$, the key $x$ itself, and everything larger. So the rank $i$ has exactly three possible relationships to what $x$ can see. If $i = s + 1$, the walk is finished — $x$ is itself the $i$-th smallest of its own subtree, and at the root that is the global answer. If $i \\le s$, the answer hides somewhere in the left subtree, and the walk descends left with $i$ unchanged, because ranks inside the left subtree are counted from its own left edge. Only if $i$ exceeds $s + 1$ does the walk go right, and going right means shedding evidence: the $s$ keys of the left subtree and the node $x$ itself are all smaller than everything on the right, so the walk subtracts $s + 1$ from $i$ and asks the right subtree for rank $i - (s + 1)$ of itself.',
  },
  {
    kind: 'derivation',
    title: 'OS-SELECT: the three cases at every visited node',
    statement: 'At a node x whose left subtree carries size s, an OS-SELECT walk carrying rank i compares i with s + 1 and takes exactly one of three actions.',
    steps: [
      { label: 'Case i = s + 1 — stop', explanation: 'The left subtree holds exactly the s keys smaller than x, so x is the (s + 1)-th smallest of its subtree; at the root of the walk this is the global i-th smallest, and the walk returns x.' },
      { label: 'Case i at most s — descend left', explanation: 'The target rank lies among the s smaller keys, so the walk recurses into the left subtree with i unchanged — the left subtree counts its ranks from its own smallest key, so no subtraction is due.' },
      { label: 'Case i beyond s + 1 — descend right, subtract', explanation: 'The first s + 1 ranks of x\'s subtree are spent on the left subtree and x itself, so the walk enters the right subtree carrying i − (s + 1): the target rank counted from the right subtree\'s own left edge.' },
    ],
    result: 'Every step consumes O(1) work, and the walk touches one root-to-leaf path — so OS-SELECT costs O(h), which seat 5.2\'s height contract turns into O(lg n).',
  },
  {
    kind: 'para',
    text: 'Run the walk on the witness for select(4) and watch how little it does. At the root 20 the left subtree carries size 3, so ranks 1 through 3 are committed to the left of the tree and the walk compares $i = 4$ with $s + 1 = 4$: equal — the stop case fires on the first node visited, and select(4) = 20, the root itself. No descent, no subtraction, no second comparison: the root\'s chip alone decided that the 4th smallest of seven keys is the key sitting on top of them. That is the pinned verdict of the witness, and it shows the field\'s payoff in its purest form — one size read answered a question that a plain tree would have charged a full $\\Theta(n)$ in-order walk to settle.',
  },
  {
    kind: 'figure',
    caption: 'The select walks on the witness: select(4) stops at the root in one comparison (left size 3, i = 4 = 3 + 1 — the green ring), and select(2) follows the violet dashed path to 8, where left size 1 makes i = 2 = 1 + 1 the stop case. The chip panels carry both pinned verdicts.',
    svg: alg53SelectWalkSvg(),
  },
  {
    kind: 'para',
    text: 'select(2) exercises the other two cases in one breath, and it carries a trap worth naming out loud. At the root the left subtree carries size 3 and $i = 2$ fits inside it, so the walk descends left with $i$ unchanged — no subtraction, because the left subtree counts ranks from its own edge. At 8 the left subtree carries size 1 (the leaf 3), and now $i = 2 = 1 + 1$: the stop case fires again, and the answer is 8 itself — the 2nd smallest of the subtree 8 roots is the node 8, because exactly one key (the leaf 3) sits smaller beneath it. The trap is the reflex to subtract on every step: the carry $i - (s + 1)$ is charged ONLY on right turns, where the walk discards whole keys it will never see again; a left turn discards nothing, because the abandoned right subtree held only keys too large to matter. A walk that subtracts on left turns drifts off the ranks and lands on garbage — the stop case $i = s + 1$ and the left case $i \\le s$ are the two guards that keep the arithmetic honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Two select walks with the size carries, step by step',
    steps: [
      'select(4), step 1: enter at the root 20, whose left subtree carries size 3; compare $i = 4$ with $3 + 1 = 4$ — equal, so the stop case returns the root, and select(4) = 20 with a single node visited.',
      'select(2), step 1: enter at the root with $i = 2$; the left size is 3 and $2 \\le 3$, so the walk descends left with $i$ unchanged — nothing is subtracted on a left turn.',
      'select(2), step 2: at node 8 the left subtree carries size 1 (the leaf 3); $i = 2 = 1 + 1$ hits the stop case exactly, so the walk returns 8 — select(2) = 8, two nodes visited.',
      'Cross-check both against the in-order list 3, 8, 12, 20, 23, 26, 31: the 4th entry is 20 and the 2nd is 8 — the size carries agree with the brute reading.',
      'Count the work: one and two nodes visited respectively, each with one size comparison — against the $\\Theta(n)$ in-order walk a plain tree charges, and the gap only widens as $n$ grows.',
    ],
    answer: 'select(4) = 20 — the root, decided by one comparison; select(2) = 8 — one left turn and the i = size(left) + 1 stop at 8.',
  },
  {
    kind: 'para',
    text: 'The cost reading deserves its own sentence. Both walks touched a single path — the root for select(4), the root and 8 for select(2) — and every path node did a constant amount of work: one chip read, one comparison, at most one subtraction. The deepest possible path in a red-black tree is bounded by seat 5.2\'s contract, $2\\lg(n+1)$ levels, so the worst case is priced at a small constant times $\\lg n$. Without the field, the honest alternative is the in-order traversal: emit the sorted order until position $i$ appears — $\\Theta(n)$ always, even when $i = 1$, because the plain tree simply does not know how many keys lurk in a subtree until it visits them all. The augmentation\'s entire value is that one integer per node converts a walk that must see everything into a walk that sees one path.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order-statistic cost law',
    text: 'OS-SELECT($i$) and OS-RANK($k$) each touch one root-to-leaf path and do O(1) work per node, so both cost O(h) — and by seat 5.2\'s red-black contract, $h \\le 2\\lg(n+1)$, so both are $O(\\lg n)$ on the trees the guarantee protects. The contrast is the point: on a plain BST the same questions cost Θ(n) via an in-order walk. This is also the sentence that closes the loop the seat opened with: the augmentation is worth installing precisely BECAUSE the logarithm was contracted first — a size field on an unbalanced chain would still answer, but the walks would cost O(n), and the field would have bought nothing.',
  },
  {
    kind: 'heading',
    text: 'rank: count the keys that come before',
  },
  {
    kind: 'para',
    text: 'OS-RANK($k$) is select\'s inverse question: how many keys are less than or equal to $k$ — which, for a key the tree stores, is exactly its 1-indexed position in the sorted order. The walk again descends one path, but now it drags an accumulator, and the accumulator\'s law mirrors select\'s three cases. At a node $x$: if $k$ is larger than $x$\'s key, the whole left subtree and the node itself rank before $k$, so the walk adds $\\text{size}(\\text{left}) + 1$ to the accumulator and descends right — a right turn is charged. If $k$ is smaller, the walk descends left and adds nothing, because everything abandoned on the left turn is larger than $k$ and belongs after it. If $k$ equals $x$\'s key, the walk adds $\\text{size}(\\text{left}) + 1$ — the node\'s own local rank inside its subtree — and stops: the accumulator now counts every key at most $k$, exactly the rank.',
  },
  {
    kind: 'figure',
    caption: 'The rank(23) walk with the accumulator drawn as chips along the violet path: at the root a right turn charges 3 + 1 (acc = 4), at 26 a left turn charges nothing, at 23 the match adds 0 + 1 and the walk stops — rank(23) = 5, the keys 3, 8, 12, 20, 23.',
    svg: alg53RankWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Walk rank(23) on the witness and watch the accumulator breathe. Enter at the root with the accumulator at 0: 23 exceeds 20, so the walk charges the root\'s left subtree plus the root itself — $3 + 1 = 4$ — and descends right. At 26, 23 is smaller, so the walk turns left and adds nothing — the keys abandoned on that left turn (31 and everything right of 26) are all larger than 23 and must not be counted. At 23 the keys match, so the walk adds 23\'s own left contribution, $0 + 1$, and stops. The accumulator reads $0 + 4 + 1 = 5$: rank(23) = 5, and the honest check is the set — exactly the five keys 3, 8, 12, 20, 23 are at most 23. The walk touched three nodes and made two charges; rank(12), which the exercise ladder traces in full, turns left at the root for free, charges $2$ at 8 and $1$ at 12, and lands on 3.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Two rank walks with the accumulator, step by step',
    steps: [
      'rank(23), step 1: at the root 20 with acc = 0, the key 23 exceeds 20 — add size(8) + 1 = 3 + 1 = 4 and descend right; the four keys 3, 8, 12, 20 are now correctly charged.',
      'rank(23), step 2: at 26 the key 23 is smaller — descend left and add nothing, because everything in 26\'s right subtree exceeds 23.',
      'rank(23), step 3: at 23 the keys match — add size(left) + 1 = 0 + 1 and stop; the accumulator reads 5, and rank(23) = 5.',
      'rank(31), step 1: at the root, 31 exceeds 20 — add 3 + 1 = 4 and go right; at 26, 31 exceeds 26 — add size(23) + 1 = 1 + 1 = 2 (acc = 6) and go right.',
      'rank(31), step 2: at 31 the keys match — add 0 + 1 and stop; the accumulator reads 7, and rank(31) = 7, the largest rank in the tree, as the rightmost key must carry.',
      'Check both against the in-order list 3, 8, 12, 20, 23, 26, 31: positions 5 and 7 are exactly 23 and 31 — the accumulators never double-count a left turn.',
    ],
    answer: 'rank(23) = 5 (charges 4 at the root, 1 at 23) and rank(31) = 7 (charges 4 at the root, 2 at 26, 1 at 31) — one path each, right turns charged, left turns free.',
  },
  {
    kind: 'para',
    text: 'Select and rank are inverses, and the witness says so numerically: select(5) = 23 and rank(23) = 5; select(7) = 31 and rank(31) = 7. Feed rank\'s answer to select and you return to the key you started with — $\\text{select}(\\text{rank}(k)) = k$ for every stored key — because both walks read the same size chips and measure the same in-order order from two directions. This is also where seat 5.1\'s deferred claims are finally delivered: seat 5.1 named rank and select as things a symbol table ought to answer and priced them honestly on a sorted array, but the BST of that seat could not answer them without an in-order walk. The size field is the missing piece — the same machinery, one integer deeper, and both claims land at $O(\\lg n)$ under the contract.',
  },
  {
    kind: 'heading',
    text: 'The rotation audit: two sizes re-derive, five are untouched',
  },
  {
    kind: 'para',
    text: 'Every walk so far trusted the chips absolutely, and the audit asks the question a skeptical reader must ask: what keeps them true while seat 5.2\'s insertion fixup is rotating the tree underneath them? A stale size is not a cosmetic error — it is a lie the walks will believe, and the exercise ladder constructs the failure explicitly: skip the bumps on ONE insert and select returns a wrong key with no crash, no warning, nothing but a quietly false rank. So the field\'s maintenance law is not bookkeeping hygiene; it is the correctness argument for everything the walks do. The law has two halves — the path bumps already walked in part A\'s illustration, and the rotation re-derivation, which is the half worth proving because rotations are exactly where intuition expects the field to break.',
  },
  {
    kind: 'para',
    text: 'Take a right rotation at $x$, the move that lifts $x$\'s left child $y$ over it, and count what actually moves. Three child pointers change: $x$\'s left slot takes $y$\'s old right subtree, $y$\'s right slot takes $x$, and $x$\'s parent\'s link switches from $x$ to $y$. Everything else — every node outside the pair, every subtree that was not $y$\'s old right child — keeps exactly the same node set it had before. So the size consequences are exactly two. The promoted $y$ now roots the subtree $x$ used to root: its size re-derives as the OLD $\\text{size}(x)$, a single field copy. The demoted $x$ re-derives from its new children: its left is $y$\'s old right subtree, its right is unchanged, so $\\text{size}(x) = \\text{size}(\\text{new left}) + \\text{size}(\\text{right}) + 1$. A left rotation is the mirror image with the same bill. Two re-derivations, each O(1), and no other size in the tree is even touched.',
  },
  {
    kind: 'derivation',
    title: 'The O(1) rotation re-derivation',
    statement: 'A rotation promotes one child over one parent and changes exactly three child pointers; no node outside the pair changes subtree membership — so only two size fields can become false, and both re-derive locally.',
    steps: [
      { label: 'Count the pointer changes', explanation: 'A right rotation at x lifts y = x.left: x\'s left slot takes y\'s old right subtree, y\'s right slot takes x, and x\'s parent\'s link switches to y — three writes, all within the pair\'s immediate links.' },
      { label: 'The promoted child inherits wholesale', explanation: 'y\'s new subtree is precisely x\'s old subtree — the same node set with a new root — so y\'s size re-derives as the old size(x); no arithmetic beyond the copy.' },
      { label: 'The demoted parent re-derives from children', explanation: 'x\'s new subtree is itself, plus the borrowed y-right subtree on its left, plus its old right subtree: size(x) = size(new left) + size(right) + 1 — one recurrence application, O(1).' },
      { label: 'Everyone else is untouched', explanation: 'Any node outside {x, y} keeps exactly its old children\'s subtrees, so its stored size was true before and is true after — the audit never needs to look at it.' },
    ],
    result: 'Every rotation re-derives exactly two size fields — the promoted child and the demoted parent — in O(1); insertion fixup with the field installed keeps its full O(lg n) bill, bumps and rotations together.',
  },
  {
    kind: 'para',
    text: 'Instantiate the audit on the witness and the O(1) claim becomes visible arithmetic. Rotate the root 20 right: 8 is promoted and takes the root, 20 becomes 8\'s right child, and 8\'s old right subtree — the leaf 12 — slides under 20 as its new left child. Two chips re-derive. Node 8 inherits the entire tree: its size becomes 7, the old root\'s chip, copied. Node 20 re-derives from its new children: itself, plus 12 (size 1), plus its untouched right subtree 26 (size 3) — $1 + 1 + 3 = 5$. And five chips stay exactly as they were: 3 carries 1, 12 carries 1, 23 carries 1, 26 carries 3, 31 carries 1. Seven sizes in the tree, two re-derived, five untouched — that ratio is the O(1) law stated as a witness, and the in-order sequence 3, 8, 12, 20, 23, 26, 31 is identical before and after, which is the rotation\'s own contract from seat 5.2.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The design law, stated twice',
    text: 'A field survives rebalancing for free exactly when it re-derives from the two children — the audit\'s two-node bill is the general price for ANY field with that locality, not a special favor to sizes. Subtree sums ride rotations at the same O(1); minima and maxima ride at the same O(1); the seat\'s second augmentation, max-high, is the same law wearing different clothes. The negative space matters as much: a field that depends on ancestors (depth) or on global structure (the tree\'s total count stored per node as a path-independent copy) fails the audit, and no cleverness rescues it. When you design an augmentation, write the recurrence FIRST and check that it reads only x\'s own key and the two children\'s fields — everything else about maintenance then follows from this audit.',
  },
  {
    kind: 'heading',
    text: 'The second augmentation: interval trees',
  },
  {
    kind: 'para',
    text: 'Now change what the tree stores. Let each key be an interval $[a, b]$ — a span with a low endpoint $a$ and a high endpoint $b$ — and change the question with it: given a query interval $[q_l, q_h]$, which stored intervals overlap it, meaning which share at least one point with it? Calendars, booking systems, genome spans, version ranges — wherever data comes as spans rather than points, this is the question, and none of the machinery so far can even pose it: a BST orders POINTS, and an interval is not a point. The interval tree\'s answer is a two-part trick that reuses everything this seat owns. Key the tree on the LOW endpoint, so the BST ordering is restored — the lows 1, 4, 8, 11, 16, 19 order the witness. Then augment with the field the overlap question actually needs: the max-high of each subtree, the largest $b$ anywhere at or below the node.',
  },
  {
    kind: 'formula',
    name: 'the overlap predicate',
    latex: '[a,\\, b] \\text{ and } [c,\\, d] \\text{ overlap} \\;\\Longleftrightarrow\\; a \\le d \\;\\text{ and }\\; c \\le b',
    note: 'Two intervals overlap exactly when neither begins after the other ends. Applied to a query [ql, qh], a stored interval [a, b] overlaps it when a ≤ qh and ql ≤ b — the two comparisons every visited node makes.',
  },
  {
    kind: 'para',
    text: 'The max-high field has the same locality that made sizes honest: at node $x$ it is the maximum of $x$\'s own high and the two children\'s max-highs, with the empty subtree contributing nothing. That is a recurrence over children, so the rotation audit applies unchanged — two re-derivations per rotation, five untouched on the witness-style trees, O(1). Insertion maintenance is the same one-path bump pattern re-derived bottom-up along the search path. Nothing about the red-black machinery from seat 5.2 changes; the augmentation principle\'s whole promise is that the SAME structural maintenance carries ANY subtree-local field, and max-high is the demonstration that the promise was not special to sizes.',
  },
  {
    kind: 'equation',
    latex: '\\text{maxhigh}(x) \\;=\\; \\max\\big(\\text{high}(x),\\; \\text{maxhigh}(\\text{left}(x)),\\; \\text{maxhigh}(\\text{right}(x))\\big) \\qquad \\text{with} \\qquad \\text{maxhigh}(\\text{empty}) \\;=\\; 0',
    note: 'The max-high recurrence: a subtree\'s stamp is the largest high anywhere inside it. Re-derivable from the two children\'s stamps plus the node\'s own high — the locality the rotation audit prices at two O(1) re-derivations.',
  },
  {
    kind: 'para',
    text: 'The interval witness is six intervals of our own: $[4, 9]$, $[1, 6]$, $[16, 21]$, $[8, 12]$, $[19, 24]$, $[11, 15]$. Ordered by low key they read 1, 4, 8, 11, 16, 19, and the tree is drawn balanced over those lows: root 8, left child 4 (holding left child 1), right child 16 (holding children 11 and 19) — height 2, the shape seat 5.2\'s contract aims every tree at, and any balanced arrangement over the same lows carries the same stamps\' logic and answers every query the same way. The stamps re-derive upward from the leaves: node 1 carries 6 (its own high alone), node 4 carries $\\max(9, 6) = 9$, leaf 11 carries 15, leaf 19 carries 24, node 16 re-derives $\\max(21, 15, 24) = 24$ — its own high 21 loses to the 24 stamped by its right child — and the root 8 re-derives $\\max(12, 9, 24) = 24$. The root\'s stamp equals 24, which is also the largest high in the whole set, as it must be: the root\'s subtree is everything.',
  },
  {
    kind: 'figure',
    caption: 'The interval witness in two aligned views: the six bars true to scale on an axis 0..26 (lows 1..19, highs 6..24, max high 24), and the tree keyed on lows — root 8 with children 4 and 16, 4 holding 1, 16 holding 11 and 19 — with every node\'s max-high chip stamped: 1 → 6, 4 → 9, 11 → 15, 19 → 24, 16 → 24, 8 → 24.',
    svg: alg53IntervalTreeSvg(),
  },
  {
    kind: 'para',
    text: 'The walk law is the augmentation\'s payoff, and it is one sentence with a proof inside it: at a node, if the left subtree\'s max-high is at least the query low, descend left FIRST — an overlap may hide there; otherwise the left subtree is provably clean and the walk goes right. The proof is the stamp\'s meaning: max-high is the largest $b$ in the subtree, so if even the largest high fails to reach the query\'s low, every interval inside begins before it could touch the window and none can overlap — the whole subtree is dismissed without entering. Descending left first is the safe order precisely because a left subtree\'s lows are all smaller: its intervals START earlier, so they are the ones that could straddle the query\'s left edge. After the left returns, the node itself is tested with the overlap predicate and reported on a hit, and the walk enters the right subtree — which the same stamp argument can also dismiss outright when its max-high falls below the query low.',
  },
  {
    kind: 'para',
    text: 'Walk the pinned query $[13, 18]$ on the witness and count what the stamps save. At the root 8: the node\'s interval $[8, 12]$ does not overlap (12 falls short of 13), and the left subtree stamps 9 — below the query low 13 — so the walk skips the whole subtree rooted at 4 without entering it: both $[4, 9]$ and $[1, 6]$ are dismissed by one integer. Right to 16: $[16, 21]$ overlaps ($16 \\le 18$ and $13 \\le 21$) — report it; the left child stamps 15, which reaches 13, so the walk descends left first as the law demands. At 11: $[11, 15]$ overlaps ($15 \\ge 13$ and $11 \\le 18$) — report it; no children, climb back. Last, right to 19: $[19, 24]$ begins after the window closes ($19$ exceeds $18$) — no overlap, no children, walk ends. Reported: $\\{[11, 15], [16, 21]\\}$ — the brute-forced answer exactly — from a walk that touched 8, 16, 11, 19 and never looked inside the pruned pair.',
  },
  {
    kind: 'figure',
    caption: 'The [13, 18] query as a band over the six true-to-scale bars: [11, 15] and [16, 21] pierce the window (green hits); [4, 9] and [8, 12] stop short of 13, [19, 24] starts at 19, [1, 6] ends at 6 — four misses. The walk pruned the subtree rooted at 4 by its stamp 9 without entering it.',
    svg: alg53OverlapQuerySvg(),
  },
  {
    kind: 'para',
    text: 'Reading the same query off the bar lane makes the algebra visible: the band spans 13 to 18, and a bar overlaps it exactly when the bar starts at or before 18 AND ends at or after 13 — the overlap predicate drawn as geometry. The two green bars pierce the band\'s interior; the four grey ones fail one side or the other. The remaining three pinned queries read off the same lane: $[7, 10]$ catches $[4, 9]$ and $[8, 12]$ (two bars crossing the early window, with $[1, 6]$ ending a unit short and the late bars starting past 10); the point query $[5, 5]$ catches $[1, 6]$ and $[4, 9]$; and $[22, 26]$ catches $[19, 24]$ alone. Every answer below was brute-forced against the six bars — the walk\'s job is to find them without reading all six.',
  },
  {
    kind: 'table',
    caption: 'The four pinned overlap queries on the six-interval witness, with the walk\'s visit census: how many nodes the pruned walk touched and which subtree the max-high stamps dismissed whole. The reported sets match the brute-force reads exactly.',
    head: ['query', 'reported overlaps', 'nodes visited', 'pruned without entering'],
    rows: [
      ['[7, 10]', '{[4, 9], [8, 12]}', '5 of 6 (8, 4, 16, 11, 19)', 'node 1 (stamp 6 falls short of 7)'],
      ['[13, 18]', '{[11, 15], [16, 21]}', '4 of 6 (8, 16, 11, 19)', 'subtree {4, 1} (stamp 9 falls short of 13)'],
      ['[5, 5] — a point', '{[1, 6], [4, 9]}', '6 of 6 — nothing prunable', '— every stamp reaches 5'],
      ['[22, 26]', '{[19, 24]}', '3 of 6 (8, 16, 19)', 'subtree {4, 1} (stamp 9) and node 11 (stamp 15)'],
    ],
  },
  {
    kind: 'para',
    text: 'The point query $[5, 5]$ deserves its own paragraph because degenerate intervals are where implementations quietly break. A point is an interval of width zero, and the overlap predicate handles it without special-casing: $[a, b]$ contains the point 5 exactly when $a \\le 5$ and $5 \\le b$, which is the general predicate with $q_l = q_h$. On the witness, $[1, 6]$ and $[4, 9]$ both contain 5 — the pinned answer — while $[8, 12]$ fails because 8 exceeds 5, and everything later fails harder. Notice the walk census for this query: all six nodes visited, nothing pruned, because every subtree\'s max-high reaches 5 (the root\'s stamp alone is 24). Pruning is not free magic — it pays exactly when the stamps are small relative to the query, and a low point-query threaded through high intervals is the honest worst case for the walk.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What max-high buys, and what it does not',
    text: 'The stamp buys DISMISSALS: any subtree whose max-high falls below the query low is skipped whole, which is how the [13, 18] walk dismissed {4, 1} and the [22, 26] walk dismissed both {4, 1} and node 11. Finding ONE overlap is the clean bill — a single pruned path, O(lg n) under the height contract. Enumerating ALL k overlaps visits more — the witness walks touch between three and six of six nodes — because reporting k hits genuinely costs k nodes, and the honest statement is that the augmentation saves the subtrees, not the reports. And the ground truth discipline stands: every answer on this six-interval witness was brute-forced by reading all six bars, which is exactly the scale at which a witness should be checkable by eye — the walk\'s results were verified against the brute read before the prose was written.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'interval tree', def: 'A balanced BST keyed on the low endpoints of stored intervals, augmented at every node with the max-high of its subtree. It answers "which stored intervals overlap the query [ql, qh]?" by a stamp-pruned walk that dismisses whole subtrees whose max-high never reaches the query low.' },
      { term: 'max-high augmentation', def: 'The field maxhigh(x) = max(high(x), maxhigh(left), maxhigh(right)) with the empty subtree contributing 0 — the largest high anywhere at or below x. Subtree-local like the size field, so the rotation audit prices it at two O(1) re-derivations, and the root\'s stamp is always the global maximum.' },
      { term: 'overlap', def: 'Intervals [a, b] and [c, d] overlap when a ≤ d and c ≤ b — neither begins after the other ends. For a query [ql, qh] the predicate reads a ≤ qh and ql ≤ b; a point query [p, p] collapses it to containment, a ≤ p and p ≤ b.' },
    ],
  },
  {
    kind: 'para',
    text: 'Two augmentations, one principle, one audit. The size field made the tree an order-statistic machine; the max-high field made it an interval machine; both re-derive from children, both ride seat 5.2\'s rotations at two O(1) repairs, and both turn questions that cost a full traversal into walks of one pruned path. The exercise ladder now runs the ladder itself: reads first — chips and stamps recited without walking — then full walk traces with the carries and charges shown, then the design arguments, including the one that breaks: a field allowed to go stale, and the wrong answer it returns in silence.',
  },
]
