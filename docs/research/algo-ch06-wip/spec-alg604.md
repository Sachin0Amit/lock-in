# SPEC alg604 — seat 6.4 'Maximum Flow, Named' (algorithms ch.6, seat X=4)

You are ONE authoring agent. Output files: `part-alg64-a.ts`, `part-alg64-b.ts`,
`part-alg64-c.ts` in `docs/research/algo-ch06-wip/` (per COMMON_SPEC.md — READ
IT FIRST). Lesson identity:
- id `alg-maximum-flow-named`, number '6.4', title 'Maximum Flow, Named'
- sources: ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4']
- prerequisites: ['alg-bfs-dfs-discovery-discipline', 'alg-shortest-paths-dijkstra-derived']
- quiz key EXACTLY [0, 4, 1, 2, 3]

## The pinned register (engine 104/104 — copy EXACTLY)

FLOW NETWORK N (directed, 5 vertices s, a, b, c, t; 7 edges with capacities):
s->a 12, s->b 8, a->b 5, a->c 6, b->c 9, b->t 7, c->t 10.
- Bounds: s's out-capacity = 12 + 8 = 20 (upper bound); the sink's in-capacity
  = c->t 10 + b->t 7 = 17 (upper bound).
- Flow conservation at every intermediate vertex: in = out.

EDMONDS-KARP TRACE (BFS shortest-augmenting-path; 4 augmenting paths):
1. s→b→t, bottleneck min(8, 7) = 7.
2. s→a→c→t, bottleneck min(12, 6, 10) = 6.
3. s→b→c→t, bottleneck min(1, 9, 4) = 1 (s→b has 1 residual left).
4. s→a→b→c→t, bottleneck min(6, 5, 8, 4) = 3.
Total = 7 + 6 + 1 + 3 = 17.
FINAL FLOW ROSTER: s→a 9/12 (NOT saturated), s→b 8/8 (SATURATED — the
min-cut frontier edge), a→b 3/5, a→c 6/6 (saturated), b→c 4/9, b→t 7/7
(saturated), c→t 10/10 (saturated).
- Conservation checks: s out 9+8 = 17; a in 9, out 3+6 = 9; b in 8+3 = 11,
  out 4+7 = 11; c in 6+4 = 10, out 10. Flow value = 17.
- The terminating certificate: at 17 the RESIDUAL graph has no s→t path —
  that is the algorithm's stopping condition and the certificate of optimality.

CUT CENSUS (all 8 cuts enumerated; a cut is any vertex subset S containing s
and excluding t; capacity = the total capacity of edges from S to its
complement):
- {s,a,b,c} | {t}: b→t 7 + c→t 10 = 17 ← THE UNIQUE MINIMUM CUT.
- {s,a} | {b,c,t}: 8 + 5 + 6 = 19.
- {s} | {a,b,c,t}: 12 + 8 = 20.
- {s,a,b} | {c,t}: 6 + 9 + 7 = 22.
- {s,a,c} | {b,t}: 8 + 5 + 10 = 23.
- {s,b} | {a,c,t}: 12 + 9 + 7 = 28.
- {s,b,c} | {a,t}: 12 + 7 + 10 = 29.
- {s,c} | {a,b,t}: 12 + 10 = 30.
- MAX-FLOW == MIN-CUT: 17 = 17 — the theorem priced on the full enumeration.
- The min cut's edges are EXACTLY the saturated ones (b→t and c→t full); every
  edge across a minimum cut runs saturated, every edge back across it runs
  empty.

NAMED CENSUS (the seat names, does not fully develop): the residual graph as
the one instrument behind both augmenting and terminating; the bipartite
matching reduction (super-source/sink with unit capacities — matching rides
the flow); integrality; the min-cut as the bottleneck certificate for
reliability/capacity questions. Ford-Fulkerson as the method, Edmonds-Karp as
the termination guarantee (BFS shortest-first ⇒ O(V·E) augmentations).

## Figure plan (6 BODY builders + 2 SOLUTION SVGs; name each alg64XxxSvg)

1. `alg64NetworkSvg` — N drawn to the register: 5 discs (s, a, b, c, t), 7
   directed arrows each stamped 'cap/flow' (e.g. '12/9' on s→a), saturated
   edges in red, the flow value 17 stamped at t; layout: s left, a top-center,
   b bottom-center, c right-center, t far right.
2. `alg64AugmentStripSvg` — the four augmenting paths as four horizontal
   strips, each path's route drawn with its bottleneck value stamped and the
   running total 7 → 13 → 14 → 17.
3. `alg64ResidualSvg` — the residual graph at 17: forward residuals (the
   unsaturated slack) and BACK residuals (the flow's undo arrows) drawn
   distinctly, with the no-s-to-t-path verdict stamped.
4. `alg64CutEnumerationSvg` — the 8-cut census as a compact bar chart of the
   8 capacities (17/19/20/22/23/28/29/30) with the minimum bar marked and the
   two saturated edges named.
5. `alg64MinCutSvg` — the winning cut: the dashed frontier around {s,a,b,c}
   crossing exactly b→t 7 and c→t 10, both stamped SATURATED.
6. `alg64MatchingRideSvg` — the bipartite-matching reduction sketch:
   super-source → left column (3 unit edges), the bipartite wish edges,
   right column → super-sink; the maximum matching read as the max flow —
   named, schematic (no full development).
- SOLUTION SVGs: (1) the conservation replay at b (in 8+3 = 11, out 4+7 = 11
  as a balanced ledger); (2) the bottleneck hunt for augmenting path 4
  (min of 6, 5, 8, 4 = 3 highlighted on the route).

## Census (c-part)

- Exercises 12 = 4 L1 (capacity/flow reads, conservation checks, bound reads)
  + 4 L2 (trace: replay augmenting path 2, compute one cut's capacity, find
  the residual slack of one edge, re-derive the running total) + 4 L3 (craft:
  why max-flow == min-cut argued from the residual certificate (saturated
  across / empty back), why BFS shortest-first guarantees termination, the
  sink-bound vs source-bound vs flow-value reconciliation, the matching
  reduction essay).
- Quiz 5 items on the pinned key [0, 4, 1, 2, 3].
- Chapter continuity: open from 6.3 (routes price movement; capacity prices
  throughput), close the CHAPTER: the graph block's map (discovery discipline
  → cheapest connection → quickest route → most throughput) as the closing
  pointer, with the honest census of what rides deeper (matching, integrality,
  min-cut applications) and the doorway to ch.7 dynamic programming.
