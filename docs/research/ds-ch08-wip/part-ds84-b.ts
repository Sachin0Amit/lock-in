import type { Block } from '../../../src/data/library/types'

/* Seat 8.4 — “Disjoint Sets: Union-Find”. Part B: the builder
   ds84UnionFindSvg() (the forest before and after the walk: 8 rooted
   singletons with self-loop pointers against the two-tree after-state —
   Fagane’s six-station tree with Ambavane under her and Bhorgiri and
   Cheladi under Ambavane, Dhamane’s East pair — the refused ring track
   Ambavane–Fagane drawn as a dashed warning arc beside the pointer it
   would have duplicated) + the MIDDLE third: THE CONNECTIVITY WITNESS
   (the survivor ledger table walked union by union with every root
   named, the forest figure, Illustration 2 — why the ring’s closing
   track is the refused one, the refusal-as-cycle insight, the forest
   count derivation) and THE COMPONENT CENSUS (the two-component
   after-state table, Illustration 3 — the parcels answered station by
   station, the before-and-after register contrast, the redundancy
   callout, the repair story). */

/* ------------------------------------------------------------------ */
/* THE UNION-FIND FOREST — before and after the survivor walk. Left:   */
/* the partition before any track is read — eight stations, each its   */
/* own root (parent[x] = x), drawn with self-loop pointers. Right:     */
/* the partition after the seventh verdict — two trees. The six:      */
/* root Fagane with Ghodegoan, Hadshi and Ambavane under her, and     */
/* Bhorgiri and Cheladi under Ambavane (the naive walk’s step 6 put   */
/* Ambavane’s tree under Fagane’s). The pair: root Dhamane with        */
/* Ekveera. The refused union — Ambavane–Fagane, the ring’s closing    */
/* track — is the dashed warning arc: both ends already stand in one   */
/* tree, and the track would have duplicated a pointer that already   */
/* exists.                                                            */
/* ------------------------------------------------------------------ */
function ds84UnionFindSvg(): string {
  const W = 1000
  const H = 600
  const R = 16

  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 6.6 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* a child → parent pointer: a line into the parent’s circle with a
     small arrowhead at the target */
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    const sx = x1 + ux * (R + 2)
    const sy = y1 + uy * (R + 2)
    const tx = x2 - ux * (R + 4)
    const ty = y2 - uy * (R + 4)
    const bx = tx - ux * 9
    const by = ty - uy * 9
    const px = -uy
    const py = ux
    return (
      '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + c + '" stroke-width="1.6"/>' +
      '<polygon points="' + tx.toFixed(1) + ',' + ty.toFixed(1) + ' ' + (bx + px * 4.5).toFixed(1) + ',' + (by + py * 4.5).toFixed(1) + ' ' + (bx - px * 4.5).toFixed(1) + ',' + (by - py * 4.5).toFixed(1) + '" fill="' + c + '"/>'
    )
  }

  const node = (x: number, y: number, ch: string, stroke: string): string =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + ch + '</text>'

  /* LEFT — the before state: eight roots, each with a self-loop */
  let left = ''
  const before: { x: number; y: number; ch: string }[] = [
    { x: 65, y: 170, ch: 'A' },
    { x: 130, y: 170, ch: 'B' },
    { x: 195, y: 170, ch: 'C' },
    { x: 260, y: 170, ch: 'D' },
    { x: 65, y: 290, ch: 'E' },
    { x: 130, y: 290, ch: 'F' },
    { x: 195, y: 290, ch: 'G' },
    { x: 260, y: 290, ch: 'H' },
  ]
  before.forEach((s) => {
    left +=
      '<path d="M ' + (s.x - 9) + ' ' + (s.y - 15) + ' Q ' + s.x + ' ' + (s.y - 32) + ' ' + (s.x + 9) + ' ' + (s.y - 15) + '" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
      '<polygon points="' + (s.x + 9) + ',' + (s.y - 15) + ' ' + (s.x + 2) + ',' + (s.y - 19) + ' ' + (s.x + 3) + ',' + (s.y - 9) + '" fill="#64748b"/>' +
      node(s.x, s.y, s.ch, '#334155')
  })
  const leftPanel =
    '<rect x="20" y="72" width="280" height="316" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="98" font-size="13" font-weight="700" fill="#1e293b">BEFORE the walk — 8 roots</text>' +
    left +
    '<text x="160" y="345" text-anchor="middle" font-size="12" fill="#64748b">parent[x] = x for every station</text>' +
    '<text x="160" y="366" text-anchor="middle" font-size="12" fill="#64748b">eight singleton sets — the island count at 8</text>'

  /* RIGHT — the after state: two trees, and the refused track */
  const sixC = '#2563eb'
  const pairC = '#d97706'
  const rightPanel =
    '<rect x="320" y="72" width="660" height="316" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="336" y="98" font-size="13" font-weight="700" fill="#1e293b">AFTER the seventh verdict — 2 roots, 2 components</text>' +
    arrow(545, 230, 665, 150, sixC) +
    arrow(645, 230, 665, 150, sixC) +
    arrow(790, 230, 665, 150, sixC) +
    arrow(730, 315, 790, 230, sixC) +
    arrow(865, 315, 790, 230, sixC) +
    arrow(400, 280, 400, 180, pairC) +
    node(665, 150, 'F', sixC) +
    node(545, 230, 'G', sixC) +
    node(645, 230, 'H', sixC) +
    node(790, 230, 'A', sixC) +
    node(730, 315, 'B', sixC) +
    node(865, 315, 'C', sixC) +
    node(400, 180, 'D', pairC) +
    node(400, 280, 'E', pairC) +
    '<text x="665" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">root Fagane — the six</text>' +
    '<text x="400" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">root Dhamane</text>' +
    '<text x="400" y="312" text-anchor="middle" font-size="12" fill="#64748b">the East pair</text>' +
    '<path d="M 690 138 Q 812 148 806 212" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
    '<text x="820" y="170" font-size="12.5" font-weight="700" fill="#dc2626">REFUSED</text>' +
    '<text x="820" y="188" font-size="12" fill="#dc2626">Ambavane–Fagane —</text>' +
    '<text x="820" y="204" font-size="12" fill="#dc2626">the ring’s closing track:</text>' +
    '<text x="820" y="220" font-size="12" fill="#dc2626">FIND(Ambavane) = Fagane</text>' +
    '<text x="820" y="236" font-size="12" fill="#dc2626">= FIND(Fagane): no write</text>'

  const legend =
    '<text x="20" y="545" font-size="12" fill="#64748b">A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi — the parent array’s index view</text>'

  const note =
    '<text x="20" y="572" font-size="12" fill="#334155">the root of the six is Fagane, not Ambavane — the root is the set’s name, an accident of the walk order, not the component’s hub: any station can hold it</text>'

  let verdict = ''
  let vx = 20
  const vp: { t: string; c: string }[] = [
    { t: '6 merged — the count falls 8 → 2', c: '#059669' },
    { t: '1 refused — Ambavane–Fagane', c: '#dc2626' },
    { t: '2 roots stand: Fagane · Dhamane', c: '#2563eb' },
  ]
  vp.forEach((p) => {
    const s = pill(vx, 476, p.t, p.c)
    verdict += s
    vx += p.t.length * 6.6 + 40
  })

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The union-find forest before and after the survivor walk. Left panel: before the walk, eight stations each drawn as a node with a self-loop pointer — parent of x equals x — eight singleton sets, the island count at eight. Right panel: after the seventh verdict, two trees remain. The six-station component has root Fagane, with Ghodegoan, Hadshi and Ambavane pointing at her and Bhorgiri and Cheladi pointing at Ambavane; the East pair has root Dhamane with Ekveera pointing at him. A dashed red arc labelled REFUSED runs from Fagane to Ambavane — the ring’s closing track Ambavane to Fagane, whose two FINDs both return Fagane, so no write happens. Verdict pills read: six merged, the island count falls from eight to two; one refused, Ambavane to Fagane; two roots stand, Fagane and Dhamane. A note names the root of the six as Fagane — the set’s name, an accident of the walk order, not the component’s hub." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The union-find forest — eight roots in, two roots out</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the parent array’s two snapshots: every station its own root before the register is read — two trees after the seven surviving tracks have voted</text>' +
    leftPanel +
    rightPanel +
    '<text x="20" y="424" font-size="12" fill="#334155">The refusal in one line: FIND(Ambavane) returns Fagane and FIND(Fagane) returns Fagane — the two ends already share a root, the write is skipped,</text>' +
    '<text x="20" y="444" font-size="12" fill="#334155">and the seventh track is recorded as redundant connectivity: the ring of five, closed from inside the ledger.</text>' +
    '<text x="20" y="462" font-size="13" font-weight="700" fill="#1e293b">THE WALK’S VERDICT COLUMN</text>' +
    verdict +
    legend +
    note +
    '</svg>'
  )
}

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'The connectivity witness — six unions and one refusal' },

  {
    kind: 'para',
    text: 'The desk’s rule for the walk is the one 8.1 established: read the register in the engine’s pinned order, every track in its turn. The flood amends the register, not the order — the four severed tracks are struck out, and the seven survivors keep their places: Ambavane–Bhorgiri, Ambavane–Cheladi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi, Hadshi–Cheladi, Ambavane–Fagane. Each track is fed to UNION exactly as written: name both ends’ components with FIND, and either merge or refuse. The ledger below is the whole walk, every FIND named, every write named — the chapter’s walk law, kept to the letter on the wounded register.',
  },
  {
    kind: 'table',
    caption: 'The survivor ledger — the 7 surviving tracks walked in the engine’s pinned order, every FIND and every root named. Six unions merge, the island count falling 8 → 2; the seventh track — the ring’s closing track, Ambavane–Fagane — is REFUSED: both ends already share the root Fagane.',
    head: ['Step', 'Track (engine’s order)', 'The two FINDs return', 'Verdict — the write', 'Component after', 'Islands'],
    rows: [
      ['1', 'Ambavane–Bhorgiri', 'Ambavane · Bhorgiri', 'merge — Bhorgiri under Ambavane', '{Ambavane, Bhorgiri}, root Ambavane', '7'],
      ['2', 'Ambavane–Cheladi', 'Ambavane · Cheladi', 'merge — Cheladi under Ambavane', '{Ambavane, Bhorgiri, Cheladi}, root Ambavane', '6'],
      ['3', 'Dhamane–Ekveera', 'Dhamane · Ekveera', 'merge — Ekveera under Dhamane', '{Dhamane, Ekveera}, root Dhamane', '5'],
      ['4', 'Fagane–Ghodegoan', 'Fagane · Ghodegoan', 'merge — Ghodegoan under Fagane', '{Fagane, Ghodegoan}, root Fagane', '4'],
      ['5', 'Ghodegoan–Hadshi', 'Fagane · Hadshi', 'merge — Hadshi under Fagane', '{Fagane, Ghodegoan, Hadshi}, root Fagane', '3'],
      ['6', 'Hadshi–Cheladi', 'Fagane · Ambavane', 'merge — Ambavane under Fagane', 'the six {Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi}, root Fagane', '2'],
      ['7', 'Ambavane–Fagane', 'Fagane · Fagane', 'REFUSED — same root, no write', 'unchanged — two components stand', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger twice, once for its arithmetic and once for its drama. The arithmetic: the island count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 across the six merges and holds at 2 through the refusal — exactly the fall the flood made possible, and exactly where it stops, because the seventh track has nothing left to join. The drama is in step 6, the one merge whose two FINDs both walk: Hadshi–Cheladi arrives with Hadshi riding under Fagane and Cheladi under Ambavane, and the write re-points Ambavane’s whole tree — Bhorgiri and Cheladi still hanging beneath him — under Fagane. From that write on, all six West+North stations share one root; the two ends of the last track are already one component before the track is read. Step 7, then, is a verdict looking for a merge that cannot happen: Ambavane–Fagane is announced, both FINDs return Fagane, and the union is refused.',
  },
  {
    kind: 'figure',
    caption: 'The union-find forest: on the left, the partition before the walk — eight stations, each its own root, parent[x] = x. On the right, the partition after the seventh verdict — Fagane’s six-station tree (Ghodegoan, Hadshi and Ambavane under her; Bhorgiri and Cheladi under Ambavane) beside Dhamane’s East pair. The dashed red arc is the refused union — Ambavane–Fagane, the ring’s closing track — which would have duplicated a pointer that already exists.',
    svg: ds84UnionFindSvg(),
  },
  {
    kind: 'para',
    text: 'The figure carries one honest surprise worth slowing on: the root of the six-station component is Fagane, not Ambavane. Nothing in the valley made Fagane a hub — she is not the sorting office, not the source of 8.3’s walks, not even the first station the ledger touched. She is simply the root that step 6’s write left standing, because the naive rule re-pointed the second end’s root under the first’s and Hadshi happened to sit on Fagane’s side of the track. The lesson to take is structural: the root is the set’s name, not its master. FIND(Ambavane) returns Fagane, and all that means is “the component whose current label is Fagane” — the label is bookkeeping, and bookkeeping is allowed to be arbitrary as long as it is consistent. The census in the next section will lean on exactly this: no station is privileged, and any station can hold the name.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Why the ring’s closing track is the refused one',
    steps: [
      'Take the five ring tracks among the survivors: the ring of five survived the flood whole — Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane and Fagane–Ambavane, the loop 8.1 named as the walk the tree forbids.',
      'So, watch the four non-closing ones in the walk order: Ambavane–Cheladi merges at step 2 (root Ambavane); Ghodegoan–Fagane merges at step 4 (root Fagane); Hadshi–Ghodegoan merges at step 5 (Hadshi rides under Fagane); and Cheladi–Hadshi merges at step 6, welding Ambavane’s three onto Fagane’s three — the six stand together.',
      'Now, check what that means for the last track: by the end of step 6 the ring path Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane already runs between the two ends of Fagane–Ambavane — four ring tracks connect what the fifth would join.',
      'Check step 7 against the ledger: Ambavane–Fagane arrives; FIND(Ambavane) = Fagane (one hop — Ambavane has pointed at Fagane since step 6) and FIND(Fagane) = Fagane; the same root returns twice, and the union is REFUSED.',
      'Hence the refusal identifies the cycle: the fifth track of a ring whose other four already connect its ends — 8.1’s ring witnessed from inside the ledger, without the union-find ever walking the ring to see it.',
    ],
    answer: 'The four non-closing ring tracks all merge — steps 2, 4, 5 and 6 — so Fagane and Ambavane already share the root Fagane when the closing track arrives at step 7; the refusal is the ring of five, seen from inside the partition.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A refused union is a cycle, seen from inside',
    text: 'The refusal is not an error state — it is a theorem wearing a return code. Both FINDs returning the same root means exactly: some path already joins the two ends. Adding the track anyway would create a second path between them, and a second path is a closed loop — a cycle. So the union-find refuses exactly the tracks that close cycles, and the refusal count is a redundancy census: on the full pre-flood register, 8.1’s ledger refused 4 of 11 tracks — the network’s four independent loops, each witnessed; on the flood’s survivors, only 1 of 7 is refused. The structure doubles as a cycle detector, and that doubling is not a curiosity — it is the exact property the Kruskal doorstep at the lesson’s end will cash in.',
  },
  {
    kind: 'derivation',
    title: 'The forest count — why six merges and one refusal were forced',
    statement: 'The ledger’s verdict column looks like luck — did the closing track simply happen to arrive last? No: the counts are forced. Whatever order the seven survivors arrive in, the number of merges and refusals is fixed by the components alone.',
    steps: [
      { label: 'Take the island count before', formula: 'k = 8', explanation: 'Every station begins as its own singleton set — eight components before any track is read, exactly where 8.1’s full-register ledger also began.' },
      { label: 'Price the two verdicts', formula: 'k \\to k - 1 \\quad \\text{(merge)}', explanation: 'A merge re-points one root at another, so two components become one — the count falls by exactly 1. A refusal writes nothing; the count holds. No verdict does anything else.' },
      { label: 'Solve for the merges', formula: '8 - m = k', explanation: 'After all seven survivors are read, k islands stand, so exactly m = 8 − k of the tracks merged — the rest were refused.' },
      { label: 'Read the remainder', formula: 'r = 7 - m', explanation: 'The survivors split into merges and refusals, and the refusal count is what is left: r = 7 − (8 − k) = k − 1.' },
    ],
    result: 'After the flood k = 2 components stand, so m = 8 − 2 = 6 merges and r = 2 − 1 = 1 refusal — forced, whatever the order. Before the flood k = 1 gave m = 7 and r = 11 − 7 = 4, exactly 8.1’s ledger. And the merges build a spanning tree inside each component — the tree law n − 1 returns, one tree per island: the six spend 6 − 1 = 5 merges, the pair 2 − 1 = 1, and 5 + 1 = 6. The graph of the valley contains, after the flood, exactly two of chapter 5’s trees.',
  },
  {
    kind: 'para',
    text: 'One more honest word before the census, because the ledger invites a misread: the refusal is order-fortunate but not order-dependent in its count. Which track gets refused does depend on the walk — the refused one is whichever redundant track arrives after its ends are already joined — but how many are refused depends only on the components. On the survivors, any ordering of the seven tracks refuses exactly one; in the engine’s pinned order, the one refused happens to be the ring’s closing track Ambavane–Fagane, because every other candidate for redundancy (the tracks 8.1 refused) is either severed or arrives while its ends are still two. The count is a theorem; the name is a schedule.',
  },

  { kind: 'heading', text: 'The component census — two components, and the parcels answered' },

  {
    kind: 'para',
    text: 'After the seventh verdict, the parent array is the answer, and the census is read straight off it: two roots stand — Fagane and Dhamane. Follow every station to its root and the partition prints itself. Under Dhamane: Ekveera and no one else — the East pair, two stations joined by their one surviving bond. Under Fagane: Ambavane, Bhorgiri, Cheladi, Ghodegoan and Hadshi — the West+North six, the ring of five plus the western spur, still one component. The flood cut the network into exactly two islands, and the table below is the whole after-state, the answer the desk will read every morning until the gangs rebuild.',
  },
  {
    kind: 'table',
    caption: 'The component census after the flood — the partition the parent array holds after the survivor walk. Two components on eight stations: the East pair isolated, the West+North six still one.',
    head: ['Component', 'Stations', 'Size', 'Root', 'Merges spent', 'Tracks inside'],
    rows: [
      ['the East pair — the eastern valley', 'Dhamane, Ekveera', '2', 'Dhamane', '1', '1 — Dhamane–Ekveera'],
      ['the West+North six', 'Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi', '6', 'Fagane', '5', '6'],
      ['the census', '8 stations, 2 components', '8', 'Fagane · Dhamane', '6', '7 tracks = 6 merges + 1 refusal'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. The parcels answered, station by station',
    steps: [
      'Take the desk’s test in its final form: an origin’s parcels can still reach Ambavane exactly when FIND(origin) = FIND(Ambavane) — and after the walk, FIND(Ambavane) = Fagane.',
      'So, the five West+North origins: FIND(Bhorgiri) = Fagane, FIND(Cheladi) = Fagane, FIND(Fagane) = Fagane, FIND(Ghodegoan) = Fagane, FIND(Hadshi) = Fagane — five of the seven out-stations still ride through, every one by the root they share with the sorting office.',
      'Now, the two eastern origins: FIND(Dhamane) = Dhamane and FIND(Ekveera) = Dhamane — the pair’s own root, and Dhamane is not Fagane, so no path exists: the parcels of the East pair cannot reach Ambavane by rail.',
      'Check the verdict against the map, not just the ledger: every route out of the eastern valley ran over one of the four severed cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the flood took all four at once.',
      'Hence the census answer to the morning’s question: five origins ride through — Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and two are cut off until a cross-zone track is rebuilt; two FIND calls per origin, and not one track walked.',
    ],
    answer: 'FIND(origin) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi — through; FIND = Dhamane for Dhamane and Ekveera — cut off. The parcels still reach Ambavane from five of the seven out-stations; the East pair waits for a repair.',
  },
  {
    kind: 'para',
    text: 'Set the after-state beside the before-state, because the contrast teaches more than either census alone. Before the flood, 8.1’s full-register ledger ended at one component of eight stations, having spent 7 merges and refused 4. The flood severed four tracks — and look at what they had been: Bhorgiri–Dhamane, Cheladi–Ekveera and Ekveera–Fagane were pre-flood merges, load-bearing; Dhamane–Ghodegoan was a pre-flood refusal, a spare part whose loss alone would have cost the network nothing. Meanwhile two of the four pre-flood refusals survived the flood and were re-priced into merges: Dhamane–Ekveera, refused at 8.1’s step 5 as redundant, is now the East pair’s only bond; Cheladi–Hadshi, refused at 8.1’s step 9, is now the sixth merge that welds the West+North six into one. Only Ambavane–Fagane kept its verdict — refused before the flood, refused after it, the ring’s closing track in both registers.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Redundancy is relative to the register — never call a refusal useless',
    text: 'A refusal says “redundant against the tracks already read”, not “useless”. Dhamane–Ekveera was refused in 8.1’s ledger — with Bhorgiri–Dhamane and Cheladi–Ekveera standing, the pair’s bond was a spare. The flood removed those two, and the spare became the spine: the same track, unchanged, now carries the East pair’s entire connectivity. The lesson is a design principle: a network’s redundancy census is a property of the whole register, not of any single track, and the union-find’s refusal column prices each track only against its current neighbours. When an examination asks “which edges can be removed without disconnecting the graph”, it is asking for the refusal column of some ordering — and the honest answer always begins: “depends on which other edges remain”.',
  },
  {
    kind: 'para',
    text: 'The last census question is the repair question, and it shows the structure in its natural rhythm: the ledger is arrival-driven. As the gangs reopen tracks through the autumn, each reopening is one more UNION fed to the structure, and the census updates in one write — no re-walking, no rebuild. The arithmetic of the repairs is remarkable on this register: any one of the four cross-zone tracks, reopened alone, restores the one-component census. Each of the four has one end in the East pair and one in the West+North six, and the pair has only two stations — so whichever track reopens first, the whole pair rides in with it, and eight stations stand together again. Honesty compels the other half of the story too: the union-find does not un-merge. When the flood struck, the desk did not edit the old ledger — it struck the four severed tracks from the register and rebuilt the partition from the seven survivors, seven fresh unions, the walk above. Deletion is a harder game than arrival, and this structure plays only the arrival side; that limit is not a defect to hide but a boundary to name.',
  },
  {
    kind: 'para',
    text: 'So the witness stands: six unions and one refusal, two components, five origins through and two cut off — every number counted from the seven survivors, every root named. What remains is the craft. The walk above ran on the naive UNION, and it happened to be cheap — no FIND in it walked more than two hops. That cheapness was luck, and luck is not a complexity class. The next section builds the two disciplines that make the cheapness a law: path compression on the FIND side and union by rank on the UNION side, and then names the near-constant bound honestly.',
  },
]
