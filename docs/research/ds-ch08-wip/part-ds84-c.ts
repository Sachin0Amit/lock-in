import type { Block } from '../../../src/data/library/types'

/* Seat 8.4 — “Disjoint Sets: Union-Find”. Part C: the two solution
   builders — ds84PathCompressionSvg() (the concrete find: the five-hop
   chain Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane
   walked with numbered hop badges, then the same five stations
   flattened into a star at the root by path compression, the parent
   array printed after) and ds84ComponentCensusSvg() (the 2-component
   after-state as two census cards — the East pair, the West+North six,
   with station counts, roots and merge counts — above the parcels
   ledger that answers the evening question origin by origin) + the LAST
   third: the craft (the four-shape census of the naive union, path
   compression, union by rank, Illustration 4, the honest α(n) bound,
   the Kruskal doorstep), the GATE lens, the quiz (pinned key
   [3, 0, 2, 0, 4]) and the exercises (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE PATH-COMPRESSION PLATE — one concrete find, before and after.    */
/* Above: the chain the counter-discipline builds — five pointer hops  */
/* from Ambavane up to the root Fagane, the walk’s cost carried by     */
/* numbered hop badges. Below: the same five stations after           */
/* FIND(Ambavane) runs with path compression — every station on the    */
/* walked path re-pointed directly at the root, a star of one-hop     */
/* finds. The parent array prints the flatten, and the verdicts never  */
/* moved: six merges, Ambavane–Fagane refused, in either shape.        */
/* ------------------------------------------------------------------ */
function ds84PathCompressionSvg(): string {
  const W = 980
  const H = 560

  const row = [
    { ch: 'A', n: 'Ambavane', x: 120 },
    { ch: 'B', n: 'Bhorgiri', x: 268 },
    { ch: 'C', n: 'Cheladi', x: 416 },
    { ch: 'H', n: 'Hadshi', x: 564 },
    { ch: 'G', n: 'Ghodegoan', x: 712 },
    { ch: 'F', n: 'Fagane', x: 860 },
  ]
  const R = 16

  const head = (y: number): string => {
    let s = ''
    for (let i = 0; i < 5; i++) {
      const p = row[i]
      const q = row[i + 1]
      const mx = (p.x + q.x) / 2
      s +=
        '<line x1="' + (p.x + R + 2) + '" y1="' + y + '" x2="' + (q.x - R - 10) + '" y2="' + y + '" stroke="#2563eb" stroke-width="1.6"/>' +
        '<polygon points="' + (q.x - R - 2) + ',' + y + ' ' + (q.x - R - 10) + ',' + (y - 4.5) + ' ' + (q.x - R - 10) + ',' + (y + 4.5) + '" fill="#2563eb"/>' +
        '<circle cx="' + mx + '" cy="' + (y - 28) + '" r="11.5" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="' + mx + '" y="' + (y - 23.8) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'
    }
    row.forEach((s2) => {
      s +=
        '<circle cx="' + s2.x + '" cy="' + y + '" r="' + R + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="' + s2.x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s2.ch + '</text>'
    })
    row.forEach((s2, i) => {
      if (i < 5) {
        s += '<text x="' + s2.x + '" y="' + (y + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s2.n + '</text>'
      } else {
        s += '<text x="' + s2.x + '" y="' + (y + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s2.n + '</text>'
      }
    })
    return s
  }

  const topPanel =
    '<rect x="20" y="66" width="940" height="190" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="92" font-size="13" font-weight="700" fill="#1e293b">BEFORE — the chain the counter-discipline builds</text>' +
    '<text x="940" y="92" text-anchor="end" font-size="12" fill="#64748b">the FIND(Ambavane) walk: five numbered hops to the root</text>' +
    head(160) +
    '<text x="860" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the root</text>'

  /* the flattened star: every one of the five walked stations re-pointed
     directly at Fagane, drawn as fan-in arcs below the row */
  const fan = (() => {
    let s = ''
    const fy = 352
    const ex = 849
    const ey = 363
    const dips = [104, 94, 84, 68, 42]
    for (let i = 0; i < 5; i++) {
      const p = row[i]
      const cx = (p.x + ex) / 2
      const cy = fy + dips[i]
      const dx = ex - cx
      const dy = ey - cy
      const L = Math.sqrt(dx * dx + dy * dy)
      const ux = dx / L
      const uy = dy / L
      const bx = ex - ux * 9
      const by = ey - uy * 9
      const px = -uy
      const py = ux
      s +=
        '<path d="M ' + p.x + ' ' + (fy + R + 2) + ' Q ' + cx.toFixed(1) + ' ' + cy + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" fill="none" stroke="#059669" stroke-width="1.6"/>' +
        '<polygon points="' + ex + ',' + ey + ' ' + (bx + px * 4.5).toFixed(1) + ',' + (by + py * 4.5).toFixed(1) + ' ' + (bx - px * 4.5).toFixed(1) + ',' + (by - py * 4.5).toFixed(1) + '" fill="#059669"/>'
    }
    return s
  })()

  const bottomRow = (() => {
    let s = ''
    row.forEach((p) => {
      s +=
        '<circle cx="' + p.x + '" cy="352" r="' + R + '" fill="#e2e8f0" stroke="' + (p.ch === 'F' ? '#059669' : '#2563eb') + '" stroke-width="2"/>' +
        '<text x="' + p.x + '" y="' + (352 + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + p.ch + '</text>'
    })
    row.forEach((p) => {
      s += '<text x="' + p.x + '" y="' + (352 + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + p.n + '</text>'
    })
    return s
  })()

  const bottomPanel =
    '<rect x="20" y="268" width="940" height="280" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="294" font-size="13" font-weight="700" fill="#1e293b">AFTER — path compression re-points the walked path at the root</text>' +
    '<text x="940" y="294" text-anchor="end" font-size="12" fill="#64748b">the next FIND on any of the five costs one hop</text>' +
    fan +
    bottomRow +
    '<text x="860" y="326" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the root, unmoved by the find</text>' +
    '<text x="36" y="474" font-size="12" fill="#334155">the parent array after the compressed find: parent[Ambavane] = Fagane · parent[Bhorgiri] = Fagane · parent[Cheladi] = Fagane ·</text>' +
    '<text x="36" y="494" font-size="12" fill="#334155">parent[Hadshi] = Fagane · parent[Ghodegoan] = Fagane — and parent[Fagane] = Fagane, the root, unchanged</text>' +
    '<text x="36" y="524" font-size="12" fill="#334155">the shape changed, the verdicts did not — the craft prices the finds, never the census</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Path compression walked on one concrete find. Above: the chain the counter-discipline builds — six stations in a row, Ambavane pointing at Bhorgiri, who points at Cheladi, who points at Hadshi, who points at Ghodegoan, who points at Fagane, the root; the find of Ambavane walks five numbered hops to reach Fagane. Below: after the same find runs with path compression, every station on the walked path — Ambavane, Bhorgiri, Cheladi, Hadshi and Ghodegoan — is re-pointed directly at Fagane, drawn as five green arcs fanning into her, so the next find on any of them costs one hop; Fagane remains the root. The parent array after reads Fagane for all five, and the verdicts never changed." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">Path compression — the walked path re-pointed at the root</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the same find, paid once: five hops up the chain, then the chain flattened into a star</text>' +
    topPanel +
    bottomPanel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COMPONENT-CENSUS PLATE — the after-state as two census cards     */
/* above the parcels ledger. Card 1: the East pair — Dhamane the      */
/* root, Ekveera under him, their single surviving bond drawn, the     */
/* counts pillared (2 stations · root Dhamane · 1 merge). Card 2: the  */
/* West+North six — the stations listed, root Fagane, 5 merges over    */
/* 6 tracks. The ledger below answers the evening question origin by  */
/* origin: five ride through, the East pair is cut off.                */
/* ------------------------------------------------------------------ */
function ds84ComponentCensusSvg(): string {
  const W = 980
  const H = 580

  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 6.6 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const leftCard =
    '<rect x="20" y="72" width="460" height="250" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="36" y="98" font-size="13" font-weight="700" fill="#1e293b">Component 1 — the East pair, isolated</text>' +
    '<line x1="156" y1="190" x2="304" y2="190" stroke="#059669" stroke-width="1.8"/>' +
    '<path d="M 309 178 Q 226 150 163 176" fill="none" stroke="#d97706" stroke-width="1.6"/>' +
    '<polygon points="154,177 164,171 165,182" fill="#d97706"/>' +
    '<circle cx="140" cy="190" r="16" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="140" y="194.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">D</text>' +
    '<text x="140" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Dhamane</text>' +
    '<text x="140" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the root</text>' +
    '<circle cx="320" cy="190" r="16" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="320" y="194.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">E</text>' +
    '<text x="320" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Ekveera</text>' +
    '<text x="230" y="244" text-anchor="middle" font-size="12" fill="#64748b">their one bond: Dhamane–Ekveera, drawn green</text>' +
    '<text x="230" y="262" text-anchor="middle" font-size="12" fill="#64748b">the parent pointer: Ekveera → Dhamane</text>' +
    pill(36, 288, '2 stations', '#d97706') +
    pill(136, 288, 'root: Dhamane', '#d97706') +
    pill(248, 288, '1 merge — 1 track', '#059669')

  const six = [
    { ch: 'A', n: 'Ambavane', x: 560, y: 170 },
    { ch: 'B', n: 'Bhorgiri', x: 660, y: 170 },
    { ch: 'C', n: 'Cheladi', x: 760, y: 170 },
    { ch: 'F', n: 'Fagane', x: 610, y: 240 },
    { ch: 'G', n: 'Ghodegoan', x: 710, y: 240 },
    { ch: 'H', n: 'Hadshi', x: 810, y: 240 },
  ]
  let rightCardNodes = ''
  six.forEach((s) => {
    rightCardNodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="' + s.x + '" y="' + (s.y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.ch + '</text>' +
      '<text x="' + s.x + '" y="' + (s.y + 32) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s.n + '</text>'
  })
  const rightCard =
    '<rect x="500" y="72" width="460" height="250" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>' +
    '<text x="516" y="98" font-size="13" font-weight="700" fill="#1e293b">Component 2 — the West+North six, still one</text>' +
    '<text x="610" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">root: Fagane</text>' +
    rightCardNodes +
    pill(516, 288, '6 stations', '#2563eb') +
    pill(605, 288, 'root: Fagane', '#2563eb') +
    pill(720, 288, '5 merges · 6 tracks', '#059669')

  /* the parcels ledger — the evening question, origin by origin */
  const origins: { n: string; f: string; v: string; ok: boolean }[] = [
    { n: 'Bhorgiri', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Cheladi', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Fagane', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Ghodegoan', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Hadshi', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Dhamane', f: 'Dhamane', v: 'cut off — Dhamane ≠ Fagane, no rail route', ok: false },
    { n: 'Ekveera', f: 'Dhamane', v: 'cut off — rides under the pair’s root only', ok: false },
  ]
  let ledger = ''
  origins.forEach((o, i) => {
    const y = 408 + i * 19
    ledger +=
      '<text x="40" y="' + y + '" font-size="12" fill="#1e293b">' + o.n + '</text>' +
      '<text x="240" y="' + y + '" font-size="12" fill="#334155">' + o.f + '</text>' +
      '<text x="400" y="' + y + '" font-size="12" font-weight="700" fill="' + (o.ok ? '#059669' : '#dc2626') + '">' + o.v + '</text>'
  })

  const bottomPanel =
    '<rect x="20" y="340" width="940" height="190" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="366" font-size="13" font-weight="700" fill="#1e293b">THE PARCELS LEDGER — the evening question, origin by origin</text>' +
    '<text x="40" y="392" font-size="12" font-weight="700" fill="#64748b">origin · FIND(origin) · the verdict — against FIND(Ambavane) = Fagane on every row</text>' +
    ledger

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The component census after the flood, drawn as two census cards above a parcels ledger. Card one: the East pair — Dhamane as root with Ekveera pointing at him, their single surviving bond Dhamane to Ekveera drawn green, with pills reading two stations, root Dhamane, one merge. Card two: the West+North six — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi, root Fagane, six stations over six tracks, five merges. The parcels ledger lists the seven origins: Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi all return the root Fagane and ride through; Dhamane and Ekveera return the root Dhamane, which is not Fagane, and are cut off — five of the seven out-stations still reach the sorting office." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The component census — two components after the flood</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the parent array read as a partition: the East pair alone, the West+North six together — and the parcels answered per origin</text>' +
    leftCard +
    rightCard +
    bottomPanel +
    '<text x="20" y="556" font-size="12" fill="#334155">the census: 5 of 7 origins ride through · 2 cut off · 2 components on 8 stations · 6 merges + 1 refusal over 7 tracks</text>' +
    '</svg>'
  )
}

export const blocks84c: Block[] = [
  { kind: 'heading', text: 'The craft — path compression, union by rank, and the honest bound' },

  {
    kind: 'para',
    text: 'The survivor ledger ran on the naive UNION, and it was cheap — but read the ledger again and ask why. The deepest FIND any call ever paid was two hops: Bhorgiri’s and Cheladi’s after step 6, up to Ambavane and on to Fagane. That shallowness was not the rule’s doing; it was the register’s luck. The naive rule re-points one root at another with no regard for the shape it leaves behind, and the shape it leaves depends on two accidents the rule does not control: which flavor of re-pointing the implementer picked, and which order the tracks happened to arrive in. Luck is not a complexity class. Before building the two cures, price the luck honestly — walk the same seven survivors under both flavors and both orders, and watch the verdict column stay frozen while the bill swings.',
  },
  {
    kind: 'table',
    caption: 'Four shapes for the same seven verdicts — the naive UNION walked under both re-pointing flavors (the ledger’s “second root under the first” against “first root under the second”) and both arrival orders (the engine’s pinned order against the ring’s own order, the closing track read last in both). The verdicts never move; the deepest FIND swings from one hop to five.',
    head: ['Re-pointing rule', 'Arrival order', 'Root of the six', 'Deepest FIND paid in the walk', 'Verdicts'],
    rows: [
      ['second root under the first', 'the engine’s order', 'Fagane', '2 hops — Bhorgiri and Cheladi at step 7', '6 merges · Ambavane–Fagane refused'],
      ['second root under the first', 'the ring’s order', 'Ambavane', '1 hop — a flat star forms by accident', '6 merges · Ambavane–Fagane refused'],
      ['first root under the second', 'the engine’s order', 'Cheladi', '3 hops — Fagane’s walk at the refusal', '6 merges · Ambavane–Fagane refused'],
      ['first root under the second', 'the ring’s order', 'Fagane', '5 hops — Ambavane’s walk at the refusal', '6 merges · Ambavane–Fagane refused'],
    ],
  },
  {
    kind: 'para',
    text: 'Walk the worst row once, slowly, because it is the row that motivates everything below. The rule is “first root under the second”; the order is the ring’s own — Ambavane–Bhorgiri first, then the ring from Ambavane outward, the closing track last. Ambavane–Bhorgiri writes parent[Ambavane] = Bhorgiri — root Bhorgiri. Ambavane–Cheladi: FIND(Ambavane) = Bhorgiri, FIND(Cheladi) = Cheladi, so parent[Bhorgiri] = Cheladi — root Cheladi, and Ambavane now rides two hops down a growing chain. Cheladi–Hadshi: parent[Cheladi] = Hadshi — root Hadshi. Hadshi–Ghodegoan: parent[Hadshi] = Ghodegoan — root Ghodegoan. Ghodegoan–Fagane: parent[Ghodegoan] = Fagane — root Fagane, and the chain runs Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane, five hops from the first station to the last. Then the closing track arrives: FIND(Ambavane) climbs all five hops to reach Fagane, FIND(Fagane) returns Fagane, and the refusal is announced only after the longest walk the register can force. Nothing in the naive rule prevented this; nothing but the luck of naming.',
  },
  {
    kind: 'para',
    text: 'The first cure works on the FIND side, and it turns every expensive walk into the last expensive walk. **Path compression**: after FIND walks a chain to the root, re-point every station it visited directly at that root — the walked path, flattened. On the chain above, FIND(Ambavane) walks A → B → C → H → G → F, five hops; compression then writes parent[Ambavane] = Fagane, parent[Bhorgiri] = Fagane, parent[Cheladi] = Fagane, parent[Hadshi] = Fagane and parent[Ghodegoan] = Fagane, and the chain is a star. The walk is not wasted — it is paid once, and the paying is the flattening: every station on the path, not just the one asked about, comes out one hop from the root. The next FIND on any of the five costs one hop, and so does every find after that. The census never changed — six merges, the refusal at the closing track, two components — only the price of asking did.',
  },
  {
    kind: 'algorithm',
    title: 'FIND with path compression — the walked path re-pointed at the root',
    lines: [
      { code: 'FIND(x):', note: 'name x’s component — and flatten the road you took.' },
      { code: '  if parent[x] = x: return x', note: 'the root: the base case, pointing at itself.' },
      { code: '  parent[x] ← FIND(parent[x])', note: 'recurse upward; the returning call carries the root down, and every station on the way up is re-pointed at it.' },
      { code: '  return parent[x]', note: 'the root found — now also x’s direct parent.' },
    ],
    note: 'One line of craft inside the recursion does the whole trick: the assignment happens after the inner call returns, so the re-pointing ripples down the walked path rootward to stationward. An iterative version walks to the root first, then re-walks the path once, re-pointing — two passes, same star.',
  },
  {
    kind: 'para',
    text: 'The second cure works on the UNION side, and it prevents the chain from forming in the first place. **Union by rank**: keep a rank counter at each root — an upper bound on its tree’s height — and when two roots meet, re-point the shorter tree’s root at the taller one. Equal ranks: either root may win, and the winner’s rank climbs by one. Unequal ranks: the shorter rides under the taller, and neither rank changes — the merged tree is no taller than the taller one was. Why the counter is honest arithmetic: rank climbs only when two equal-rank trees merge, and such a merge at least doubles the station count a rank-r root commands — a tree of rank r holds at least $2^{r}$ stations, so on 8 stations rank can never exceed 3, because $2^{3} = 8$ is the whole register and $2^{4} = 16$ is beyond it. The rank is a log ceiling in disguise: FIND, without any compression at all, walks at most the height, and the height is held at $\\log_2 n$.',
  },
  {
    kind: 'algorithm',
    title: 'UNION by rank — the shorter tree under the taller',
    lines: [
      { code: 'UNION(u, v):', note: 'a track arrives; merge by shape, not by luck of naming.' },
      { code: '  ru ← FIND(u) · rv ← FIND(v)', note: 'name both ends’ components — the compression above rides inside these calls.' },
      { code: '  if ru = rv: return REFUSED', note: 'same root — redundant connectivity; the cycle is seen and no write happens.' },
      { code: '  if rank[ru] < rank[rv]: swap(ru, rv)', note: 'the shorter tree’s root becomes the one re-pointed.' },
      { code: '  parent[rv] ← ru', note: 'the shorter rides under the taller — the merged height is the taller height.' },
      { code: '  if rank[ru] = rank[rv]: rank[ru] ← rank[ru] + 1', note: 'equal ranks only: the winner’s rank climbs — the one way a tree grows in height.' },
      { code: '  return MERGED', note: 'the island count falls by one, and the shape barely changed.' },
    ],
    note: 'A tie between equal ranks is broken either way — the ledger below breaks it toward the first end’s root, and the six still end under Fagane, exactly as the naive walk left them. On this register the two disciplines coincide; on the four-shape census above they need not, and rank is the one that comes with a law attached.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The rank discipline on the survivor walk',
    steps: [
      'Take the six merging unions of the survivor ledger, every rank starting at 0 — union by rank changes only which root is re-pointed and when a counter climbs; the verdict column is untouched, since FIND still names both ends first.',
      'So, the singleton meetings — steps 1, 3 and 4: Ambavane–Bhorgiri, Dhamane–Ekveera and Fagane–Ghodegoan each join two rank-0 roots; the first end’s root wins each tie and climbs: rank[Ambavane] = 1, rank[Dhamane] = 1, rank[Fagane] = 1.',
      'Now, the one-sided meetings — steps 2 and 5: Ambavane–Cheladi seats rank-0 Cheladi under rank-1 Ambavane (no climb); Ghodegoan–Hadshi seats rank-0 Hadshi under rank-1 Fagane (no climb).',
      'Check the decisive meeting — step 6, Hadshi–Cheladi: FIND(Hadshi) = Fagane (rank 1) meets FIND(Cheladi) = Ambavane (rank 1); the walk’s only meeting of two rank-1 trees; the tie breaks toward the first end’s root — parent[Ambavane] = Fagane — and rank[Fagane] climbs to 2.',
      'Hence the final forest under rank: root Fagane, rank 2, the six beneath her at height 2 — Bhorgiri and Cheladi two hops down — beside root Dhamane, rank 1, with Ekveera; the witnessed ceiling is 2, and the register’s ceiling is 3, since a rank-3 tree needs at least $2^{3} = 8$ stations and no two rank-2 trees ever meet on the survivors.',
    ],
    answer: 'Ranks after the walk: Fagane 2 (the six, height 2), Dhamane 1 (the pair); the three singleton ties climb to 1, step 6’s rank-1 tie climbs to 2, and no rank reaches the register’s ceiling of 3.',
  },
  {
    kind: 'para',
    text: 'Both crafts on, the bound deserves to be named exactly, because it is one of the strangest honest numbers in this book. A run of $m$ FIND and UNION operations over $n$ stations costs $\\Theta(m \\cdot \\alpha(n))$ in total, amortized — each operation priced by dividing the whole run’s bill by the run’s length. The function $\\alpha$ is the **inverse Ackermann** — the growth rate turned upside down and slowed to a crawl: it grows more slowly than $\\log_2 n$, more slowly than $\\log_2 \\log_2 n$, more slowly than any fixed tower of iterated logs. Its honest reading: $\\alpha(n)$ is at most 4 for every $n$ up to $2^{65536}$ — a number whose own exponent runs to five digits, already beyond any memory a machine can address — so for any register an addressable machine can hold, $\\alpha(n) \\le 4$: effectively constant, and the whole run effectively linear. Two honesties fence the claim. It is not constant: a classical lower bound rules out any union-find that promises amortized $O(1)$ per operation — $\\alpha(n)$ is as close as the mathematics allows, and it is not 1. And the proof is not ours to give: the amortized argument is one of the Algorithms shelf’s classic analyses, and this book names its result and sends the reader across the shelf for the proof. One caution of notation, in passing: the Greek alpha also priced chapter 7’s load factor — same letter, different function, both the standard letters of their crafts; the table’s density and the union-find’s growth rate have nothing to do with each other.',
  },
  {
    kind: 'formula',
    name: 'The amortized union-find bound',
    latex: 'T(m, n) = \\Theta(m \\cdot \\alpha(n))',
    note: '$m$ FIND and UNION operations over $n$ stations with both crafts on — $\\alpha$ the inverse Ackermann function, at most 4 for every $n$ up to $2^{65536}$, beyond addressable memory: effectively linear in $m$, and honestly never $O(1)$.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HONEST BOUND — near-constant, named exactly',
    text: 'With path compression and union by rank together, no sequence of operations can keep a deep tree standing: every long walk flattens its own path, and every merge respects the rank ceiling, so the total cost of $m$ operations is $\\Theta(m \\cdot \\alpha(n))$ amortized — the inverse Ackermann $\\alpha(n)$, at most 4 for any addressable $n$. Read the two honesties together: never $O(1)$ — a classical lower bound forbids amortized-constant union-find — and never lazy — the naive structure can be forced to walk $n$ hops a call, and this register itself produced a five-hop walk from eight stations. The crafts sit between those poles, at the exact point the mathematics allows. The proof is a deep amortized analysis the Algorithms shelf owns; the book’s standing rule applies — cross-referenced, never duplicated.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Where the structure came from — names, equivalence, and the compilers',
    text: 'The union-find’s oldest recorded job is a compiler’s problem: early FORTRAN environments let a program declare two variable names equivalent — two spellings for one storage — and the compiler had to keep the equivalence classes current as declarations arrived, pair by pair, answering “are these two names the same storage?” without re-scanning everything. That is a partition under arrivals, exactly this lesson’s ledger with stations for names and tracks for declarations — one of the classic early motivations for the whole algorithm family. The structure has since become the standard engine wherever connectivity accumulates — networks, circuits, the percolation question of whether a fluid crosses a lattice — and its near-constant bound stands among the classic results of amortized analysis. The railway version is younger and no less real: a flood, a register, and a parcels desk that wants its answer in two FIND calls.',
  },
  {
    kind: 'para',
    text: 'And then the doorstep, which this book opens and does not walk through. The Algorithms book’s minimum-spanning-tree ride — Kruskal’s algorithm — is the survivor ledger with weights on the tracks: sort the tracks by cost, cheapest first, and feed them one by one to a union-find. Every merging union joins the growing tree; every refusal is a cycle dodged — the algorithm never closes a loop, because the loop is exactly what a refused union detected. The walk this lesson ran over the flood’s survivors is, stone for stone, the inner loop of that ride; the analysis — why the greedy order is safe, why the merges build a minimum tree — belongs to the Algorithms shelf, and this book cross-references it and stops at the threshold. The pattern is the shelf’s own rhythm: Dijkstra rode chapter 6’s priority queue, and Kruskal rides this lesson’s union-find — the structures book builds the engine, the algorithms book drives the train.',
  },
  {
    kind: 'para',
    text: 'The unit closes where it opened, with a network and a question. Lesson 8.1 made the drawing the data — eight stations, eleven tracks, one component, the vocabulary of vertices and edges earned on the valley’s own map. Lesson 8.2 stored the map twice and priced the storages — the matrix’s 64 cells against the lists’ 22 entries, the queries costed, the choice made arithmetic. Lesson 8.3 walked the map under two disciplines — the queue’s breadth and the stack’s depth, the same reach in two orders, both $\\Theta(V + E)$. And this lesson kept the answer without walking at all: a partition under two verbs, walked union by union, six merges and one refusal, two components standing after the flood, the parcels answered from two FIND calls — and the whole ledger held near-constant by two pieces of pointer craft with the most honest bound in the book. The review lesson that follows re-runs every witness on one plate, and the synthesis chapter waits beyond it with the structure map and the costs. The flood will be repaired; the union-find will not notice — one write per reopened track, and the census climbs back to one.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — after-state unions and the refused-union identification',
    text: 'Two standing families join the chapter’s register. The after-state census: given a sequence of unions over named stations, print the components, the roots and the station counts — the survivor ledger of this lesson is the template, and its traps are the root is not the hub (Fagane holds the six, not Ambavane — the root is a bookkeeping accident), the island count falls exactly one per merge, and the count after the walk is forced by the forest count: merges = n − components, refusals = tracks − merges. On the survivors: 8 − 2 = 6 merges, 7 − 6 = 1 refusal. The refused-union identification: which track is refused is the one whose two ends already share a root — on a ring, whichever ring track is read last; in the engine’s pinned order, Ambavane–Fagane. Its traps: “the last track” is not always the refused one — a track is refused only if its ends are already joined when it is read, and the count of refusals is a theorem while the name is a schedule; and the before-and-after re-pricing is examinable in reverse — Dhamane–Ekveera was refused on the full pre-flood register and is a merge on the survivors, because redundancy is relative to the register that remains.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The monsoon severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan. What survives, and what does the connectivity census print?',
        options: [
          'All 11 tracks survive — the monsoon closes tracks for maintenance only, and the census still prints one component of eight stations',
          '7 tracks survive, and the census still prints one component — the ring of five alone carries all eight stations',
          '7 tracks survive, and the census prints three components — the ring of five, Bhorgiri with Ambavane, and the East pair',
          '7 tracks survive — the ring of five whole, plus Ambavane–Bhorgiri and Dhamane–Ekveera — and the census prints two components: the East pair [Dhamane, Ekveera] and the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi]',
          '4 tracks survive — the four cross-zone tracks are the passable ones, and the census prints two components',
        ],
        answer: 3,
        explain:
          'The register falls 11 − 4 = 7: every severed track touches the East pair, the ring of five survives whole, Ambavane–Bhorgiri ties Bhorgiri to a ring station, and Dhamane–Ekveera bonds the pair to nothing else — so exactly two components stand, and the survivor walk confirms it with 6 merges and 1 refusal. Option 3. Option 0 denies the flood outright — the four named tracks are gone, and the census is read from the 7 that remain. Option 1 overrates the ring: its five stations do not include Dhamane or Ekveera, and no surviving track leaves the East — the ring alone carries five, not eight. Option 2 invents a third island: Bhorgiri’s only surviving track runs to Ambavane, who stands on the ring, so Bhorgiri belongs to the six — the census prints two components, not three. Option 4 inverts the list — the four named tracks are the severed ones; the survivors are the seven the register kept.',
      },
      {
        q: 'The desk walks the union-find over the seven surviving tracks in the engine’s pinned order. Which track is refused, and why?',
        options: [
          'Ambavane–Fagane, the ring’s closing track — by the time it is read, the ring’s other four tracks have already connected Fagane to Ambavane, so both FINDs return the same root',
          'Cheladi–Hadshi — a ring track, and ring tracks are always refused, since a ring is redundancy',
          'Dhamane–Ekveera — the East pair’s only surviving bond is redundant, both stations already sharing a component',
          'Ambavane–Bhorgiri — Bhorgiri ends the flood at degree 1, and a leaf station’s single track never merges',
          'Ghodegoan–Fagane — the last ring track processed before the closing track, and late tracks are always refused',
        ],
        answer: 0,
        explain:
          'In the engine’s pinned order the closing track is read last: by step 6, Ambavane–Cheladi (step 2), Ghodegoan–Fagane (step 4), Hadshi–Ghodegoan (step 5) and Cheladi–Hadshi (step 6) have all merged, the six stand under one root, and step 7’s two FINDs both return Fagane — the union is refused, the ring witnessed from inside the ledger. Option 0. Option 1 is half a truth turned into a falsehood: all four non-closing ring tracks merge in this very walk — a ring is redundant only track by track, against its neighbours, never as a whole. Option 2 misreads the register: Dhamane–Ekveera merges at step 3 as the pair’s only bond — it was refused in 8.1’s full pre-flood ledger, but the flood removed the tracks that had made it redundant. Option 3 invents a degree rule — the verdict comes from comparing roots, never from degrees, and Bhorgiri’s track is the walk’s first merge. Option 4 confuses lateness with refusal — Ghodegoan–Fagane merges at step 4 because Fagane was still her own root; only same-root is refused.',
      },
      {
        q: 'The counter-discipline walk — the five merging tracks of the six, re-pointed first-root-under-second in the ring’s own order — builds the chain Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane, with Fagane the root. FIND(Ambavane) now runs with path compression. What does the parent array look like after?',
        options: [
          'Unchanged — path compression only reads the pointers; changing them would corrupt the census',
          'Every station re-pointed at Bhorgiri, the first station the walk visits after Ambavane',
          'Ambavane, Bhorgiri, Cheladi, Hadshi and Ghodegoan each re-pointed directly at Fagane — the walked path flattened into a star, and the next FIND on any of the five costs one hop',
          'Only Ambavane re-pointed, and at Ghodegoan — compression moves the walker halfway to the root',
          'The chain reversed — Fagane re-pointed at Ambavane, so the root travels to the station the walk started from',
        ],
        answer: 2,
        explain:
          'Compression re-points every station on the walked path at the root the walk found: FIND(Ambavane) climbs A → B → C → H → G → F, and on the way back every visited station — Ambavane, Bhorgiri, Cheladi, Hadshi, Ghodegoan — is written directly under Fagane; the five-hop chain becomes a one-hop star, and the census never moved. Option 2. Option 0 has the direction of the craft backwards — the writing is the whole point; a read-only FIND would leave the five-hop bill standing. Option 1 aims at the wrong target: the re-pointing goes to the root found (Fagane), never to the first hop on the road — compression flattens toward the root, not toward the middle. Option 3 undercounts and misaims: every visited node is re-pointed, and always at the root, never at a halfway station. Option 4 invents a re-rooting — FIND never moves a root; it reads the set’s name and flattens the road to it, and Fagane stays the root of the six.',
      },
      {
        q: 'Union by rank is run over the seven surviving tracks in the engine’s pinned order. Which statement is honest?',
        options: [
          'Every merge puts the shorter tree under the taller; the walk’s only meeting of two rank-1 trees is Hadshi–Cheladi — Fagane’s tree absorbs Ambavane’s and Fagane’s rank climbs to 2 — and on 8 stations no rank can ever exceed 3',
          'Rank is the exact height of the tree — Fagane ends at rank 5, one per merge the walk performed',
          'Rank counts the component’s size — the six-station tree ends at rank 6, one per station beneath the root',
          'Union by rank is what refuses Ambavane–Fagane — the rank comparison is the redundancy test that identifies the refused track',
          'Union by rank compresses the paths as it merges — one craft alone buys the near-constant amortized bound',
        ],
        answer: 0,
        explain:
          'Rank is an upper bound on height that climbs only when two equal-rank trees merge, and such a merge at least doubles a root’s station count — a rank-r tree holds at least $2^{r}$ stations, so on 8 stations rank cannot exceed 3 ($2^{3} = 8$; $2^{4} = 16$ is beyond the register). The survivor walk’s only rank-1 meeting is step 6, Hadshi–Cheladi: Fagane absorbs Ambavane’s tree and climbs to rank 2, the witnessed ceiling — option 0. Option 1 mistakes the counter for the height: the six’s tree performed five merges but stands at height 2, and rank counts climbs, not merges. Option 2 confuses rank with the size-weighting cousin — attaching by station count is a different craft; rank is a height bound. Option 3 assigns the refusal to the wrong verb — the redundancy test is two FINDs returning the same root, and rank only decides which root wins a genuine merge. Option 4 merges the two crafts into one — rank shapes the merges, compression flattens the walks, and the near-constant bound needs both.',
      },
      {
        q: 'A long evening of m FIND and UNION calls runs over the flood’s survivors, both crafts on. What is the honest total cost?',
        options: [
          '$\\Theta(m \\log n)$ — path compression never changes the total; only the rank rule matters, and rank caps each walk at $\\log_2 n$ hops',
          '$\\Theta(m \\cdot n)$ — a chain can rebuild itself between compressions, so the worst evening pays a full walk per call',
          '$\\Theta(n \\log n)$ — the calls sort the stations into components before any merging can happen',
          '$\\Theta(m)$ — after the first compression every FIND is one hop, so the whole evening is constant per call, amortized or not',
          '$\\Theta(m \\cdot \\alpha(n))$ amortized — the inverse Ackermann $\\alpha(n)$ is at most 4 for any station count an addressable machine can hold, effectively constant; the proof is not this book’s to give',
        ],
        answer: 4,
        explain:
          'With both crafts on, no sequence can keep a deep tree standing: every long walk flattens its own path and every merge respects the rank ceiling, and the amortized total is $\\Theta(m \\cdot \\alpha(n))$ — the inverse Ackermann, at most 4 for every $n$ up to $2^{65536}$, beyond any addressable memory, so effectively $m$ times a small constant. Option 4. Option 0 is the rank-only bill: it is a true bound for a weaker craft, but compression buys below $\\log n$, and the option denies exactly that. Option 1 prices the naive structure the crafts exist to cure — this register’s own five-hop chain shows the danger is real, but with both crafts on, no evening can rebuild it call after call. Option 2 invents a sorting step — nothing in either verb sorts anything. Option 3 overclaims the honesty away: amortized constant per operation is ruled out by a classical lower bound, and $\\alpha(n)$ — barely growing, but growing — is the exact shape of what the mathematics allows.',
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
            q: 'The flood arithmetic, cold. (a) Name the four severed tracks and the seven survivors. (b) Compute the after-flood degree census and check the handshake. (c) Which three stations end the flood at degree 1, and why those three?',
            solution: [
              'Take the wounded register from the pins: severed — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan; surviving — the ring of five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane) plus Ambavane–Bhorgiri and Dhamane–Ekveera.',
              'So, strike eight sightings from the before-census — each severed track leaves a sighting at each end, four tracks, 22 − 8 = 14 — and the handshake on the survivors reads 2 × 7 = 14 exactly.',
              'Now, the station column: Ambavane 3 (untouched), Bhorgiri 1, Cheladi 2, Dhamane 1, Ekveera 1, Fagane 2, Ghodegoan 2, Hadshi 2 — Dhamane and Ekveera each lose two of three; Bhorgiri, Cheladi, Fagane and Ghodegoan each lose one; Ambavane and Hadshi lose none.',
              'Check the degree-1 trio: Bhorgiri, Dhamane and Ekveera — Bhorgiri keeps only Ambavane–Bhorgiri, while the East pair keeps only Dhamane–Ekveera, each other and no one else.',
              'Hence the shape the census will walk is already visible in the degrees: the East pair hangs by its single internal bond, and the six stations that keep Ambavane’s company all still hold the ring.',
            ],
            answer: 'Survivors: the ring of five + Ambavane–Bhorgiri + Dhamane–Ekveera; after-degrees 3, 1, 2, 1, 1, 2, 2, 2 summing to 14 = 2 × 7; the degree-1 stations are Bhorgiri, Dhamane and Ekveera.',
          },
          {
            q: 'The parcels, answered. The sorting office stands at Ambavane; parcels ride in from the seven out-stations. (a) What single comparison does the desk run for each origin? (b) Which origins still get through, and which are cut off? (c) What is the smallest repair that restores the one-component census, and why does it work?',
            solution: [
              'Take the desk’s test in its final form: connected exactly when FIND(origin) = FIND(Ambavane) — and after the survivor walk, FIND(Ambavane) = Fagane, the root the six stand under.',
              'So, run it on the five West+North origins — FIND(Bhorgiri) = Fagane, FIND(Cheladi) = Fagane, FIND(Fagane) = Fagane, FIND(Ghodegoan) = Fagane, FIND(Hadshi) = Fagane — five of seven ride through.',
              'Now, the East: FIND(Dhamane) = Dhamane and FIND(Ekveera) = Dhamane, the pair’s own root — Dhamane ≠ Fagane, so no rail route exists from either eastern station to the sorting office.',
              'Check the repair arithmetic: each of the four severed cross-zone tracks has one end in the pair and one in the six, and the pair holds only two stations — so any single reopened cross-zone track, say Bhorgiri–Dhamane, arrives as UNION with roots Dhamane and Fagane, merges all eight at once, and the census climbs 2 → 1.',
              'Hence the answer: five origins through, two cut off, and one reopened cross-zone track — any of the four — is the smallest repair that restores the one-component network.',
            ],
            answer: 'FIND(origin) = FIND(Ambavane) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — through; Dhamane and Ekveera return Dhamane — cut off; one reopened cross-zone track of the four restores the single component.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The survivor ledger, walked with roots named. Run the naive union (the second root re-pointed at the first) over the seven survivors in the engine’s pinned order. (a) Give each step’s two FIND results and the verdict. (b) Name the two final roots and the stations under each. (c) What is the deepest FIND the walk ever pays, and on which call?',
            solution: [
              'Take the order: Ambavane–Bhorgiri, Ambavane–Cheladi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi, Hadshi–Cheladi, Ambavane–Fagane — 8.1’s register with the four severed struck out.',
              'So, the writes in order: Bhorgiri under Ambavane; Cheladi under Ambavane; Ekveera under Dhamane; Ghodegoan under Fagane; Hadshi under Fagane (FIND(Ghodegoan) = Fagane); and at Hadshi–Cheladi, FIND(Hadshi) = Fagane meets FIND(Cheladi) = Ambavane — Ambavane’s whole tree rides under Fagane.',
              'Now, the seventh track: FIND(Ambavane) = Fagane — one hop, since Ambavane has pointed at Fagane since step 6 — and FIND(Fagane) = Fagane; the same root returns twice and the union is REFUSED.',
              'Check the final partition: root Fagane with Ghodegoan, Hadshi and Ambavane under her and Bhorgiri and Cheladi under Ambavane — the six; root Dhamane with Ekveera — the pair.',
              'Hence the deepest call in the whole walk is two hops, paid by FIND(Bhorgiri) and FIND(Cheladi) after step 6 — up to Ambavane, on to Fagane — the shallowness the next section prices as luck, not law.',
            ],
            answer: 'Six merges and one refusal; roots Fagane (the six, with Ambavane’s subtree beneath her) and Dhamane (the pair); the deepest FIND is two hops — Bhorgiri’s and Cheladi’s after step 6.',
          },
          {
            q: 'The chain, and the compression that flattens it. (a) Walk the five merging tracks of the six-station component — Ambavane–Bhorgiri first, then the ring in order: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane — with the first root re-pointed at the second; name each new root. (b) How many hops does FIND(Ambavane) pay at the refusal, and why is the refused track still Ambavane–Fagane? (c) Run FIND(Ambavane) with path compression and give the parent array after. (d) What does the second call cost?',
            solution: [
              'Take the first write: Ambavane–Bhorgiri re-points the first root at the second — parent[Ambavane] = Bhorgiri, root Bhorgiri.',
              'So, the ring follows: Ambavane–Cheladi puts Bhorgiri under Cheladi (root Cheladi); Cheladi–Hadshi puts Cheladi under Hadshi (root Hadshi); Hadshi–Ghodegoan puts Hadshi under Ghodegoan (root Ghodegoan); Ghodegoan–Fagane puts Ghodegoan under Fagane — root Fagane, and the chain runs Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane.',
              'Now, the refusal: FIND(Ambavane) climbs all five hops to Fagane while FIND(Fagane) returns Fagane — same root, refused; the closing track is still the refused one because it is read last, after the other four ring tracks have already connected its two ends.',
              'Check the compression: the walked path is re-pointed at the root — parent[Ambavane] = parent[Bhorgiri] = parent[Cheladi] = parent[Hadshi] = parent[Ghodegoan] = Fagane, and parent[Fagane] = Fagane still.',
              'Hence the second call: FIND(Ambavane) walks one hop — the chain paid five once, and the payment itself flattened it into a star.',
            ],
            answer: 'Roots in order: Bhorgiri, Cheladi, Hadshi, Ghodegoan, Fagane — a five-hop chain; the refusal pays FIND(Ambavane) at five hops; compression re-points all five visited stations at Fagane, and the second find costs one hop.',
            figures: [
              {
                caption:
                  'Path compression on the concrete find: above, the chain the counter-discipline builds — Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane — with the FIND(Ambavane) walk numbered hop by hop, five to the root; below, the same five stations after the compressed find, every one re-pointed directly at Fagane, the next find one hop, the root unmoved and the verdicts unchanged.',
                svg: ds84PathCompressionSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The before-and-after registers, re-walked. Lesson 8.1’s ledger walked all eleven tracks in the engine’s pinned order: 7 merges, 4 refusals, one component. (a) Name 8.1’s four refused tracks. (b) Which of them does the flood sever, and which two become load-bearing merges in the survivor walk? (c) Verify the forest count on both sides. (d) Why is redundancy relative to the register?',
            solution: [
              'Take 8.1’s refused column as pinned: Dhamane–Ekveera (step 5), Hadshi–Cheladi (step 9), Ambavane–Fagane (step 10) and Dhamane–Ghodegoan (step 11) — four refusals on the full register.',
              'So, set the flood beside it: the severed four are Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — of the refusals, only Dhamane–Ghodegoan is severed (a spare part, whose loss alone cost nothing); Dhamane–Ekveera and Cheladi–Hadshi survive and MERGE in the survivor walk, and Ambavane–Fagane survives and stays refused.',
              'Now, the forest counts: before the flood, 8 stations end at 1 component — merges = 8 − 1 = 7, refusals = 11 − 7 = 4, exactly 8.1’s ledger; after the flood, 8 stations end at 2 components — merges = 8 − 2 = 6, refusals = 7 − 6 = 1, exactly the survivor ledger.',
              'Check the tree law per component: the six spend 6 − 1 = 5 merges, the pair 2 − 1 = 1, and 5 + 1 = 6 — each component’s merge-set is a spanning tree inside it, chapter 5’s law returning one island at a time.',
              'Hence the relativity: a refusal prices a track only against its current neighbours — Dhamane–Ekveera was a spare while Bhorgiri–Dhamane and Cheladi–Ekveera stood, and the flood’s removal re-priced it from spare to spine.',
            ],
            answer: '8.1’s refusals: Dhamane–Ekveera, Cheladi–Hadshi, Ambavane–Fagane, Dhamane–Ghodegoan; the flood severs Dhamane–Ghodegoan among them, re-prices Dhamane–Ekveera and Cheladi–Hadshi into merges, and keeps Ambavane–Fagane refused; 7 + 4 before, 6 + 1 after — the forest count holds on both sides.',
            figures: [
              {
                caption:
                  'The component census after the flood: the East pair card — Dhamane the root, Ekveera under him, their single surviving bond, 2 stations over 1 merge — beside the West+North six card — root Fagane, 6 stations over 6 tracks, 5 merges — and the parcels ledger beneath: five origins ride through, Dhamane and Ekveera cut off.',
                svg: ds84ComponentCensusSvg(),
              },
            ],
          },
          {
            q: 'The rank discipline and the honest bound. (a) Run union by rank over the survivor walk and give the rank ledger. (b) Why can rank never exceed 3 on this network, and why does this walk stop at 2? (c) State the total cost of m operations with both crafts on, name the function honestly, and say why the proof is not ours to give. (d) What does the Kruskal doorstep cross-reference, and what part of it is this lesson’s own walk?',
            solution: [
              'Take the six merges with every rank at 0: steps 1, 3 and 4 (Ambavane–Bhorgiri, Dhamane–Ekveera, Fagane–Ghodegoan) each join two rank-0 roots — ties broken toward the first end’s root, and each winner climbs to rank 1.',
              'So, the one-sided steps: Ambavane–Cheladi seats rank-0 Cheladi under rank-1 Ambavane, and Ghodegoan–Hadshi seats rank-0 Hadshi under rank-1 Fagane — no climbs; then Hadshi–Cheladi, the walk’s only meeting of two rank-1 trees — Fagane absorbs Ambavane and climbs to rank 2.',
              'Now, the ceiling: rank climbs only on equal-rank merges, which at least double the winner’s station count — a rank-r tree holds at least $2^{r}$ stations — so on 8 stations rank cannot exceed 3 ($2^{3} = 8$, $2^{4} = 16$ beyond the register); this walk stops at 2 because only one rank-2 tree ever forms, and the pair’s rank-1 tree never meets it: no surviving track joins them.',
              'Check the bound statement: m FIND and UNION operations over n stations cost $\\Theta(m \\cdot \\alpha(n))$ amortized, with $\\alpha$ the inverse Ackermann function — at most 4 for every n up to $2^{65536}$, beyond addressable memory, effectively constant and honestly never $O(1)$; the proof is a deep amortized analysis the Algorithms shelf owns, and this book cross-references it rather than duplicating it.',
              'Hence the doorstep: Kruskal’s minimum-spanning-tree ride sorts the tracks by weight and feeds them to a union-find — the merging unions build the tree and every refusal dodges a cycle; this lesson’s survivor walk is exactly that inner loop, run on the flood’s register with the weights left unnamed.',
            ],
            answer: 'Rank ledger: three climbs to 1 at steps 1, 3 and 4, one climb to 2 at step 6 — final ranks Fagane 2 and Dhamane 1; ceiling 3 because a rank-r tree holds at least $2^{r}$ stations and $2^{3} = 8$; total cost $\\Theta(m \\cdot \\alpha(n))$ amortized, $\\alpha$ at most 4 for any addressable n; Kruskal cross-referenced — our walk is its inner loop.',
          },
        ],
      },
    ],
  },
]
