# SPEC alg603 — seat 6.3 'Shortest Paths: Dijkstra Derived' (algorithms ch.6, seat X=3)

You are ONE authoring agent. Output files: `part-alg63-a.ts`, `part-alg63-b.ts`,
`part-alg63-c.ts` in `docs/research/algo-ch06-wip/` (per COMMON_SPEC.md — READ
IT FIRST). Lesson identity:
- id `alg-shortest-paths-dijkstra-derived`, number '6.3', title 'Shortest Paths: Dijkstra Derived'
- sources: ['cs-alg-clrs3e-ch22-26', 'cs-alg-gate-cse-graphs']
- prerequisites: ['alg-bfs-dfs-discovery-discipline']
- quiz key EXACTLY [3, 4, 0, 2, 1]

## The pinned register (engine 104/104 — copy EXACTLY)

MAIN WITNESS SP (directed, 6 vertices, 8 edges, non-negative):
src->hub2 2, src->hub1 4, hub1->hub3 5, hub2->hub1 1, hub2->hub3 8,
hub2->hub4 10, hub3->dst 3, hub4->dst 2.
- Dijkstra from src: distances src 0, hub2 2, hub1 3, hub3 8, hub4 12, dst 11.
- Extraction (settle) order: src 0, hub2 2, hub1 3, hub3 8, dst 11, hub4 12
  — each extraction selects the unsettled minimum key; settled vertices are
  NEVER re-relaxed.
- Improvement (decrease-key) census, 7 total: hub1 inf→4, hub2 inf→2,
  hub1 4→3, hub3 inf→10, hub4 inf→12, hub3 10→8, dst inf→11; edge scans = 8.
- The shortest route src→dst: src→hub2→hub1→hub3→dst = 2+1+5+3 = 11.
- BFS callback: 6.1's BFS solved the UNWEIGHTED case; Dijkstra is the greedy
  derivation when edges carry weights — the settle-minimum step IS the greedy
  move, and the proof duty is settled-key optimality (the no-negative-edge
  precondition is exactly what makes the settled key final).

NEGATIVE-EDGE FAILURE WITNESS SPN (the honesty core):
Edges: src->hub2 2, src->hub1 4, src->hub4 3, hub1->hub3 5, hub2->hub1 1,
hub2->hub3 8, hub3->dst 3, hub4->hub2 -8 (the ONE negative edge).
- Dijkstra settles hub2 (key 2) BEFORE hub4 (key 3); the true hub2 distance
  is -5 (via hub4->hub2 = 3 + (-8)) and it arrives TOO LATE — a settled
  vertex is never re-opened, so the correction is lost forever.
- Dijkstra's WRONG answers: hub2 2, hub1 3, hub3 8, dst 11.
- TRUE distances (Bellman-Ford): src 0, hub2 -5, hub1 -4, hub4 3, hub3 1,
  dst 4. EVERY Dijkstra answer is short by exactly 7 (the lost correction's
  gap: 2 - (-5) = 7).
- Bellman-Ford converges in 3 CHANGING passes (the -8 ripple spreads one hop
  downstream per pass): pass 1 hub2 → -5; pass 2 hub1 → -4 and hub3 → 3;
  pass 3 hub3 → 1 and dst → 4; pass 4 confirms no change. Budget: |V|-1 = 5
  passes; V·E = 48 relaxation slots in the worst case.

FLOYD-WARSHALL 4x4 (all-pairs, the closing named census):
Initial matrix (rows a, b, c, d): [0, 3, ∞, 7], [8, 0, 2, ∞], [5, ∞, 0, 1],
[2, ∞, ∞, 0].
- After k=1 (via a): [0, 3, ∞, 7], [8, 0, 2, 15], [5, 8, 0, 1], [2, 5, ∞, 0].
- After k=2 (via b): [0, 3, 5, 7], [8, 0, 2, 15], [5, 8, 0, 1], [2, 5, 7, 0].
- Final (after k=4): [0, 3, 5, 6], [5, 0, 2, 3], [3, 6, 0, 1], [2, 5, 7, 0].
- Priced improvements: a→d 7→6 at k=3 (via c); b→d 15→3 at k=2 (via c:
  2+1); b→a 8→5 at k=3 (via d: 3+2); c→a 5→3 at k=3 (via d: 1+2).
- Census: n³ cell visits — 48 for n = 4; the all-pairs contract vs the
  single-source contract (Dijkstra run from every source would price
  n × the per-source cost).

## Figure plan (6 BODY builders + 2 SOLUTION SVGs; name each alg63XxxSvg)

1. `alg63WitnessGraphSvg` — SP drawn to the register: 6 discs (src, hub1,
   hub2, hub3, hub4, dst), 8 directed arrows with weights stamped; layout:
   src left, hub2 top-center, hub1 center, hub3 right-center, hub4
   bottom-center, dst right; the winning route src→hub2→hub1→hub3→dst
   highlighted green.
2. `alg63SettleTimelineSvg` — the settle timeline: six stamps src 0 / hub2 2 /
   hub1 3 / hub3 8 / dst 11 / hub4 12 with the improvement counters (7 total)
   annotated under each settle.
3. `alg63NegativeTrapSvg` — SPN drawn to the register: the negative edge
   hub4→hub2 marked red -8; the Dijkstra settle order stamped; the LOST
   correction arrow (hub2's true -5) drawn as a dashed red arrow arriving
   after the settle seal on hub2.
4. `alg63RippleLedgerSvg` — Bellman-Ford's ripple ledger: four pass rows ×
   the six distance slots, showing -5 land at pass 1, hub1 -4 and hub3 3 at
   pass 2, hub3 1 and dst 4 at pass 3, and pass 4 as the confirming row.
5. `alg63FwMatrixSvg` — the 4×4 FW matrices side by side (initial, after k=2,
   final) as three grid panels with the four priced improvements circled.
6. `alg63PreconditionChartSvg` — the honest comparison strip: Dijkstra
   (greedy, needs non-negative, one settle per vertex, 7 improvements here)
   vs Bellman-Ford (no precondition, V-1 passes, 3 changing passes here) vs
   Floyd-Warshall (all pairs, n³ cells) — three labeled panels, NO table
   overlap.
- SOLUTION SVGs: (1) the SP replay of the settle of hub1 with the key table
  (hub1 3 vs 4 improvement arrow); (2) the SPN residual check — why hub2's
  -5 cannot be re-served after the settle (the settle seal drawn over hub2).

## Census (c-part)

- Exercises 12 = 4 L1 (distance reads, settle-order reads, edge-scan counts)
  + 4 L2 (trace: one Dijkstra round on a sub-register, one BF pass on SPN,
  the FW single-cell recompute, the improvement census) + 4 L3 (proof/honesty
  craft: WHY a settled key is final under non-negative weights (the
  any-later-path-is-no-cheaper argument), why ONE negative edge breaks the
  greedy contract (the lost-correction argument with 2 vs -5), the
  BF-ripple-per-pass essay, when all-pairs FW beats n runs of Dijkstra).
- Quiz 5 items on the pinned key [3, 4, 0, 2, 1].
- Chapter continuity: open from 6.2 (cheap connections are not quick routes —
  weighted edges change the question), close with the pointer to 6.4 (routes
  price movement; the next register prices CAPACITY).
