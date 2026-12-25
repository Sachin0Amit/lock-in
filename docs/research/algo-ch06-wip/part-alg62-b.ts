import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.2 part B — Prim\'s growth,     */
/*  the two instruments agreeing, and the cut/cycle properties         */
/*  PROVED. ORCHESTRATOR-WRITTEN (direct-write fallback).              */
/* ------------------------------------------------------------------ */

/* Body figure — Prim\'s growth snapshots after rounds 3 and 7. */
function alg62PrimGrowthSvg(): string {
  let s = '<svg viewBox="0 0 1000 400" role="img" aria-label="Prim\'s growth snapshots on W from seed a. Left panel: after three extractions the tree holds a, b, c, d with edges a-b 1, a-c 3, c-d 2; the frontier keys are e 12, f and g and h unpriced at infinity. Right panel: after the seventh extraction all eight vertices are in, the seven edges matching Kruskal\'s roster exactly, cost 32." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="522" y="8" width="470" height="330" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="15" font-weight="800" fill="#1e293b">after 3 extractions: {a, b, c, d}</text>'
  s += '<text x="545" y="40" font-size="15" font-weight="800" fill="#1e293b">after 7 extractions: all 8 — cost 32</text>'
  const node = (x: number, y: number, n: string, inTree: boolean, key: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="22" fill="' + (inTree ? '#e2e8f0' : '#ffffff') + '" stroke="' + (inTree ? '#059669' : '#334155') + '" stroke-width="' + (inTree ? '2' : '1.5') + '"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + n + '</text>' +
    '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" font-size="10.5" fill="' + (inTree ? '#059669' : '#64748b') + '">' + key + '</text>'
  const line = (x1: number, y1: number, x2: number, y2: number, w: string, col: string) =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="2"/>' +
    '<text x="' + ((x1 + x2) / 2 + 10) + '" y="' + ((y1 + y2) / 2 - 6) + '" font-size="11" font-weight="700" fill="#1e293b">' + w + '</text>'
  // left panel: tree a,b,c,d
  s += node(120, 140, 'a', true, 'seed')
  s += node(280, 110, 'b', true, 'key 1')
  s += node(400, 150, 'c', true, 'key 3')
  s += node(240, 250, 'd', true, 'key 2')
  s += node(400, 280, 'e', false, 'key 12')
  s += line(142, 133, 258, 114, '1', '#059669')
  s += line(302, 118, 378, 145, '3', '#059669')
  s += line(262, 244, 378, 268, '2', '#059669')
  s += '<text x="30" y="322" font-size="11.5" fill="#64748b">frontier: e 12 (c-e); the rest unpriced</text>'
  // right panel: full tree
  s += node(600, 150, 'a', true, '')
  s += node(720, 110, 'b', true, '')
  s += node(840, 140, 'c', true, '')
  s += node(660, 250, 'd', true, '')
  s += node(820, 240, 'e', true, '')
  s += node(930, 190, 'f', true, '')
  s += node(740, 320, 'g', true, '')
  s += node(900, 310, 'h', true, '')
  s += line(622, 142, 698, 116, '1', '#059669')
  s += line(742, 116, 818, 136, '3', '#059669')
  s += line(676, 244, 830, 156, '2', '#059669')
  s += line(676, 256, 800, 250, '5', '#059669')
  s += line(836, 240, 916, 200, '7', '#059669')
  s += line(836, 250, 762, 308, '6', '#059669')
  s += line(762, 320, 878, 312, '8', '#059669')
  s += '<text x="545" y="322" font-size="11.5" fill="#059669" font-weight="700">extraction keys 1, 3, 2, 5, 7, 6, 8 — the same seven edges as Kruskal</text>'
  s += '</svg>'
  return s
}

/* Body figure — the cut property diagram. */
function alg62CutPropertySvg(): string {
  let s = '<svg viewBox="0 0 1000 330" role="img" aria-label="The cut property witness on W: the dashed frontier separates {a, b, c, d} from {e, f, g, h}. Exactly two edges cross the frontier: d-e with weight 5 and c-e with weight 12. The cheaper crossing edge, d-e at 5, belongs to the MST — and the ledger shows it taken." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="284" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<rect x="30" y="30" width="380" height="240" rx="14" fill="#e2e8f0" opacity="0.5" stroke="#334155" stroke-width="1.4" stroke-dasharray="7 5"/>'
  s += '<text x="60" y="60" font-size="13" font-weight="800" fill="#1e293b">S = {a, b, c, d}</text>'
  s += '<text x="700" y="60" font-size="13" font-weight="800" fill="#1e293b">complement {e, f, g, h}</text>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="21" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(110, 130, 'a'); s += node(250, 100, 'b'); s += node(330, 150, 'c'); s += node(210, 220, 'd')
  s += node(560, 150, 'e'); s += node(700, 130, 'f'); s += node(680, 240, 'g'); s += node(850, 210, 'h')
  s += '<line x1="132" y1="120" x2="228" y2="104" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="272" y1="106" x2="309" y2="140" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="231" y1="212" x2="310" y2="156" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="620" y1="140" x2="680" y2="132" stroke="#94a3b8" stroke-width="1.5"/>'
  s += '<line x1="718" y1="140" x2="724" y2="222" stroke="#94a3b8" stroke-width="1.5"/>'
  // crossing edges: d-e 5 (green, in MST), c-e 12 (dashed)
  s += '<line x1="232" y1="222" x2="540" y2="154" stroke="#059669" stroke-width="2.4"/>'
  s += '<circle cx="390" cy="180" r="13" fill="#059669"/>'
  s += '<text x="390" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">5</text>'
  s += '<line x1="352" y1="150" x2="540" y2="150" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6 4"/>'
  s += '<circle cx="450" cy="132" r="13" fill="#e2e8f0" stroke="#64748b"/>'
  s += '<text x="450" y="137" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">12</text>'
  s += '<text x="300" y="300" font-size="12.5" fill="#059669" font-weight="700">the minimum crossing edge d-e 5 is in the MST · c-e 12 crosses but loses</text>'
  s += '</svg>'
  return s
}

/* Body figure — the cycle property on the triangle. */
function alg62CyclePropertySvg(): string {
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="The cycle property witness: the triangle a, b, c with edges a-b 1, a-c 3 and b-c 4. The heaviest edge of the cycle, b-c at 4, is struck out in red — the other two already connect all three vertices more cheaply, so the cycle maximum can never belong to the MST. Kruskal\'s ledger refuses exactly this edge." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const node = (x: number, y: number, n: string) =>
    '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#ffffff" stroke="#334155" stroke-width="1.7"/>' +
    '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">' + n + '</text>'
  s += node(180, 130, 'a'); s += node(430, 90, 'b'); s += node(480, 190, 'c')
  s += '<line x1="204" y1="122" x2="406" y2="94" stroke="#059669" stroke-width="2.2"/>'
  s += '<text x="300" y="94" font-size="12" font-weight="800" fill="#059669">1 — in MST</text>'
  s += '<line x1="202" y1="140" x2="458" y2="184" stroke="#059669" stroke-width="2.2"/>'
  s += '<text x="310" y="180" font-size="12" font-weight="800" fill="#059669">3 — in MST</text>'
  s += '<line x1="444" y1="110" x2="472" y2="168" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="8 5"/>'
  s += '<text x="510" y="130" font-size="12.5" font-weight="800" fill="#dc2626">4 — the CYCLE MAXIMUM: refused</text>'
  s += '<text x="620" y="170" font-size="11.5" fill="#64748b">a-b 1 and a-c 3 already connect b and c</text>'
  s += '<text x="620" y="190" font-size="11.5" fill="#64748b">through a — paying 4 more buys nothing</text>'
  s += '<text x="30" y="252" font-size="12.5" fill="#1e293b" font-weight="700">the cycle property: the heaviest edge of any cycle belongs to NO MST — Kruskal\'s refusals are it happening live</text>'
  s += '</svg>'
  return s
}

export const blocks62b: Block[] = [
  {
    kind: 'heading',
    text: 'Prim: one tree, grown from a seed',
  },
  {
    kind: 'para',
    text: '**Prim\'s algorithm** grows a single tree instead of sorting a ledger. Start from a seed vertex (a, here). Maintain a **key** on every vertex outside the tree: the weight of the cheapest edge connecting it to the tree — unpriced at infinity if no such edge exists. Each round: extract the minimum-key vertex, admit it, and relax — re-key its neighbours that are still outside. Stop when all eight are in. The extraction order on W from a reads: **a (seed), b (key 1), c (key 3), d (key 2), e (key 5), f (key 7), g (key 6), h (key 8)** — seven extractions after the seed, seven admitted edges: a-b 1, a-c 3, c-d 2, d-e 5, e-f 7, f-g 6, g-h 8. The same seven edges as Kruskal\'s ledger; the same cost 32.',
  },
  {
    kind: 'figure',
    caption: 'Prim\'s growth on W from seed a: the tree after three extractions (frontier priced only at the boundary) and the finished tree — Kruskal\'s roster, edge for edge.',
    svg: alg62PrimGrowthSvg(),
  },
  {
    kind: 'para',
    text: 'The engine\'s round-by-round census prices the discipline as well as the answer. The per-round **improvement counts** — the number of times an extraction re-keys a frontier vertex — read **2, 1, 2, 1, 2, 2, 1**: eleven key improvements in total. The plain implementation rescans the full edge set each round: 7 rounds × 12 edges = **84 edge-scans** (a heap-backed version pays 8 extracts, 11 decreases and one adjacency pass per vertex instead — the same improvements, priced with better instruments). Note what the keys ARE: each extraction takes the cheapest edge across the cut (tree-so-far, rest-of-graph) — Prim is the **cut property applied greedily, one frontier at a time**, exactly as Kruskal is the cycle property applied greedily, one refusal at a time.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The cut property (PROVED)',
    text: 'For any cut of a weighted connected graph — any partition of V into S and its complement — the minimum-weight edge crossing the cut belongs to some MST. Proof by exchange: take an MST T; if the minimum crossing edge e is already in T, done. Otherwise T crosses the cut some other way, by some heavier edge f. Adding e to T forms a cycle that must cross the cut an even number of times — at least twice; removing f (the other crossing edge on that cycle) restores a spanning tree of weight w(T) − w(f) + w(e) ≤ w(T). With distinct weights the inequality is strict and the MST is unique, so e is in THE MST.',
  },
  {
    kind: 'figure',
    caption: 'The cut property witness: the frontier around {a, b, c, d} is crossed by d-e 5 (green, in the MST) and c-e 12 (dashed, loses). The minimum crossing edge wins the exchange.',
    svg: alg62CutPropertySvg(),
  },
  {
    kind: 'para',
    text: 'The exchange argument\'s bookkeeping deserves one careful look, because it is the seat\'s only real proof. Let $e$ be the minimum crossing edge of the cut $(S, V - S)$ and $T$ an MST not containing it. $T + e$ carries a cycle; that cycle crosses the cut at $e$ and must leave back again, so it carries a second crossing edge $f \\neq e$. Then $T + e - f$ is still spanning and still a tree (one edge added, one edge removed from the unique cycle), and its weight is $w(T) - w(f) + w(e) \\le w(T)$ because $w(e) \\le w(f)$ — $e$ was the crossing minimum. If the weights are distinct, $w(e) < w(f)$ strictly and the "MST" $T$ that lacked $e$ was beaten — contradiction with its minimality. On W: the cut $\\{a, b, c, d\\} \\mid \\{e, f, g, h\\}$ is crossed by d-e 5 and c-e 12; the property puts d-e 5 in the MST, and the ledger did. The second witness cut $\\{a, b\\} \\mid$ rest is crossed by a-c 3, b-c 4, b-d 9 — its minimum a-c 3 is in the MST too.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The cycle property (the dual)',
    text: 'The maximum-weight edge of any cycle belongs to no MST. Exchange in reverse: if T contained such an edge f, removing f splits T into two components; some strictly cheaper edge e of that cycle still reconnects them (the cycle meets both components), so T − f + e is a cheaper spanning tree — contradiction. On W: the triangle a-b-c carries weights 1, 3, 4; its maximum b-c 4 is refused by Kruskal exactly on this licence.',
  },
  {
    kind: 'figure',
    caption: 'The cycle property on the triangle a-b-c: the heaviest edge b-c 4 struck out — paying 4 more buys nothing when 1 and 3 already connect the triple.',
    svg: alg62CyclePropertySvg(),
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Uniqueness is the test harness',
    text: 'All-distinct weights make the MST unique: given two different spanning trees, one contains an edge the other lacks; walking their symmetric difference produces a cycle on which the exchange arguments force an inequality — with distinct weights, only one tree survives. Uniqueness turns Prim and Kruskal into mutual verifiers: two different greedy disciplines, one target, seven identical edges, cost 32 both ways. Any disagreement would be an engine bug — and the engine agrees.',
  },
  {
    kind: 'para',
    text: 'A heap-backed Prim prices the same growth with better instruments. Each extraction costs O(lg V), each improvement a decrease-key at O(lg V), and the total improvement count — eleven on W — bounds the heap work; the plain rescan variant pays 7 × 12 = 84 edge-scans instead but touches no heap. The honest comparison: on SPARSE graphs (lists) both variants sit at O(E lg V) with the heap version winning on constant factors; on DENSE graphs the rescan\'s O(V²) total beats heap overheads. Witness size decides the instrument — 12 edges made either honest here.',
  },
  {
    kind: 'algorithm',
    title: 'Prim (grow-one-tree from seed a, priced on W)',
    lines: [
      { code: 'PRIM(G, a):', note: 'seed a; keys price boundary edges' },
      { code: '  T = {a}; key[v] = INF for v != a', note: 'nothing touches the seed\'s complement yet' },
      { code: '  while |T| < |V|:', note: 'seven rounds on W' },
      { code: '    u = extract min key over frontier', note: 'the round\'s cut minimum' },
      { code: '    T.add(u) with the edge that priced key[u]', note: 'admit: a-c 3 prices c\'s entry' },
      { code: '    for (u, w) edges to v outside T:', note: 'relax: one adjacency scan' },
      { code: '      if w < key[v]: key[v] = w', note: 'an improvement — 11 across W\'s rounds' },
      { code: '  return T', note: 'keys 1, 3, 2, 5, 7, 6, 8; cost 32' },
    ],
    note: 'Improvement census [2, 1, 2, 1, 2, 2, 1]; heap variant: 7 extracts + 11 decrease-keys.',
  },
  {
    kind: 'derivation',
    title: 'The exchange preserves the spanning contract',
    statement: 'Why T + e − f is still a spanning tree whenever e crosses a cut and f is the second crossing edge of the cycle in T + e.',
    steps: [
      { label: 'Add', formula: 'T + e', explanation: 'Adding one edge to a tree creates exactly one cycle — the unique-path property: T\'s single path between e\'s endpoints plus e itself closes it.' },
      { label: 'Locate the second crossing', formula: 'f \neq e', explanation: 'That cycle contains e, which crosses the cut once, so it must leave the region and re-enter — an even number of crossings total; at least one further edge f of the cycle crosses too.' },
      { label: 'Remove f', formula: 'T + e - f', explanation: 'Deleting an edge of the unique cycle re-splits the vertex set exactly as T was split without e; the remaining cycle edges still connect both sides, so the result spans.' },
      { label: 'No cycle returns', formula: '|T + e - f| = |V| - 1', explanation: 'One edge in, one out keeps the count at |V| − 1 — and a connected graph on |V| vertices with exactly |V| − 1 edges is a tree.' },
      { label: 'Weigh', formula: 'w(T) - w(f) + w(e) \le w(T)', explanation: 'Because e was the crossing minimum, w(e) <= w(f); with distinct weights the inequality is strict, so any MST lacking the cut minimum was beatable — contradiction.' },
    ],
    result: 'Every cut minimum belongs to the MST — the licence Prim extracts with every round and Kruskal\'s sort honours with every take.',
  },
  {
    kind: 'para',
    text: 'Union-find earns its census line here. Each of Kruskal\'s 12 finds on W walks parent chains that the unions keep shallow — with union-by-rank and path compression the amortized cost per find is O(α(n)), the inverse Ackermann function, which for every n the universe will ever hold is at most 4. The whole ledger therefore runs at sort-plus-α: the E lg E sort dominates, the finds are effectively free, and the flood witness the Data Structures shelf banked (6 merges, 1 refused) prices identically. The MST register rides borrowed machinery — priced, not rebuilt.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Two trees, two questions',
    text: 'BFS\'s tree from 6.1 and Prim\'s tree here are BOTH spanning trees of their witnesses — and answer different questions. The BFS tree minimises HOPS from one source; the MST minimises TOTAL WEIGHT globally. On an unweighted graph they can coincide; on weighted W they generally cannot — a shortest-hop tree from a would take b-c 4\'s level-1 shortcut and pay for it later. Whenever the question changes from how far to how expensive, the greedy licence changes from levels to cuts.',
  },
  {
    kind: 'para',
    text: 'The two instruments also differ in what they can carry DURING the run, and the seat\'s honest census names it. Prim\'s keys are per-vertex values updated as the tree grows, so a heap gives a running cheapest-frontier report at every tick; Kruskal\'s ledger is a one-pass scan whose state is the union-find forest, cheaper per edge but blind until the sort completes. Parallel constructions favour Borůvka\'s round structure; distributed settings (each router knows only its own links) favour it too, because every component can nominate its cheapest edge WITHOUT global knowledge. The MST problem has three instruments because the SETTING changes what information exists when a decision must be made — the mathematics is one pair of properties.',
  },
  {
    kind: 'para',
    text: 'One more proof-reading pass at the exchange argument, at the level exams actually test. The subtle step is claiming the cycle in T + e crosses the cut an EVEN number of times. The cut is a partition; any closed walk — and a cycle is closed — must re-cross every boundary it departs across, so its crossing count is even. Since e crosses once, a second crossing edge f exists on the cycle, and f cannot be e. The swap then removes exactly the right edge: T + e − f stays spanning (the cycle\'s other edges still join what f joined) and acyclic (one edge removed from the unique cycle). On W\'s cut ({a, b, c, d} | rest) the second crossing edge is c-e 12, the swap saves 7, and the contradiction lands. Every MST question that says prove reduces to this paragraph wearing different numbers.',
  },
  {
    kind: 'para',
    text: 'The uniqueness proof earns the same second pass. The cheapest-symmetric-difference argument hides one detail worth surfacing: the cycle formed by adding e (in T1 only) to T2 must cross the T1/T2 boundary somewhere OTHER than e\'s own endpoints, because e\'s addition to T2 creates the cycle and T2 minus e still spans — so some edge f of that cycle lies in T2 but not T1, and the choice of e as the CHEAPEST symmetric-difference edge forces w(e) < w(f). The swap then beats T2 with its own edges plus a cheaper one. The detail matters because a lazy uniqueness proof forgets WHY such an f exists — it is the same even-crossing bookkeeping as the cut property, wearing the symmetric difference as its cut.',
  },
]
