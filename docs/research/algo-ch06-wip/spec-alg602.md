# SPEC alg602 — seat 6.2 'Minimum Spanning Trees: Prim and Kruskal' (algorithms ch.6, seat X=2)

You are ONE authoring agent. Output files: `part-alg62-a.ts`, `part-alg62-b.ts`,
`part-alg62-c.ts` in `docs/research/algo-ch06-wip/` (per COMMON_SPEC.md — READ
IT FIRST). Lesson identity:
- id `alg-mst-prim-kruskal`, number '6.2', title 'Minimum Spanning Trees: Prim and Kruskal'
- sources: ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4']
- prerequisites: ['alg-bfs-dfs-discovery-discipline']
- quiz key EXACTLY [2, 1, 0, 1, 4]

## The pinned register (engine 104/104 — copy EXACTLY)

MST WITNESS W (8 vertices a..h, 12 edges, weights ALL DISTINCT 1..12):
a-b 1, b-c 4, a-c 3, c-d 2, d-e 5, e-f 7, f-g 6, g-h 8, b-d 9, e-g 10,
f-h 11, c-e 12. |V| = 8, |E| = 12.

KRUSKAL (edges ascending, union-find accept/refuse):
- takes in weight order: a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8
  (7 edges = V-1); MST cost = 1+2+3+5+6+7+8 = 32.
- refusals in weight order: b-c 4 (cycle a-b-c-a), b-d 9, e-g 10, f-h 11,
  c-e 12 — 5 refusals; census 7 merges + 5 refusals = 12 finds.

PRIM (from a; key = cheapest edge into the tree):
- extraction order: a, b, c, d, e, f, g, h; extraction keys 1, 3, 2, 5, 7,
  6, 8; per-round improvement census [2, 1, 2, 1, 2, 2, 1] — total 11 key
  improvements; the plain scan does 7 rounds x 12 edges = 84 edge-scans.
- Prim's MST roster == Kruskal's roster; cost 32 BOTH ways — two instruments,
  one answer.

CUT PROPERTY (the theorem the seat PROVES): for ANY cut, the minimum-weight
crossing edge belongs to some MST (with distinct weights, to THE MST).
- Cut ({a,b,c,d} | {e,f,g,h}): crossing edges d-e 5 and c-e 12; the minimum
  crossing edge d-e 5 IS in the MST.
- Cut ({a,b} | rest): crossing edges a-c 3, b-c 4, b-d 9; the minimum a-c 3
  IS in the MST.

CYCLE PROPERTY (the dual): the maximum-weight edge on any cycle belongs to NO
MST — b-c 4 is the heaviest edge of the triangle a-b-c (weights 1, 3, 4) and
Kruskal refuses it.

UNIQUENESS: all 12 weights distinct ⇒ exactly one MST ⇒ Prim and Kruskal
MUST agree — the witness shows them agreeing edge for edge.

## Figure plan (6 BODY builders + 2 SOLUTION SVGs; name each alg62XxxSvg)

1. `alg62WitnessGraphSvg` — W drawn to the register: 8 discs, 12 weighted
   edges, weights stamped beside each edge; layout spread so no two weights
   overlap (e.g. a top-left, b top-middle, c top-right, d mid-left, e center,
   f mid-right, g bottom-left, h bottom-right).
2. `alg62KruskalLedgerSvg` — the Kruskal ledger: 12 rows in weight order with
   take/refuse verdict chips (green TAKE / red REFUSE) and the union-find
   merge count running down the side (7 takes, 5 refuses).
3. `alg62PrimGrowthSvg` — Prim's growth snapshot strip: the tree after the
   3rd and 7th extractions (a,b,c,d then all 8) with the frontier keyed and
   the next chosen edge highlighted.
4. `alg62CutPropertySvg` — the cut diagram: the dashed frontier ({a,b,c,d} |
   rest) crossing ONLY d-e 5 and c-e 12, minimum stamped and marked in-MST.
5. `alg62CyclePropertySvg` — the triangle a-b-c with weights 1/3/4 and b-c 4
   struck out as the cycle maximum.
6. `alg62CostRaceSvg` — a small cost race chart: MST cost 32 vs the two
   naive connecting costs (star through a: a-b 1 + a-c 3 + c-d 2 + d-e 5 +
   e-g 10 + e-f 7 + g-h 8 = 36; sorted-chain b-c-d-e-f-g-h with a-c 3:
   b-c 4 + c-d 2 + d-e 5 + e-f 7 + f-g 6 + g-h 8 + a-b 1 = 33) — MST 32 wins;
   label the two bars honestly as OUR illustrative alternatives.
- SOLUTION SVGs: (1) the union-find replay for the refusal of b-c 4 (roots
  shown before/after the refused merge); (2) the Prim replay of round 4 (key
  table d=2, e=12 → d extracted).

## Census (c-part)

- Exercises 12 = 4 L1 (cost reads, roster reads, degree/key reads) + 4 L2
  (trace: run Kruskal on a sub-register, run one Prim round, classify a cut's
  crossing edges, spot the cycle maximum) + 4 L3 (proof craft: the exchange
  argument for the cut property written out, why distinct weights force
  uniqueness, the union-find cost census essay, why BFS's tree is NOT the MST
  on a weighted witness — BFS tree cost from 6.1's U is 1+1+2+2+2+3+3? no —
  keep it on OUR W: the BFS-style cheapest-hop tree on W from a costs
  1+3+2+5+7+6+8 = 32 here — instead make the L3 the honest one: explain why
  Prim's frontier key is a cut-minimum application at every step).
- Quiz 5 items on the pinned key [2, 1, 0, 1, 4].
- Chapter continuity: open from 6.1 (the discovery tree is free; edges now
  carry weights and the question becomes the CHEAPEST connecting structure),
  close with the pointer to 6.3 (connecting cheaply is not moving quickly —
  the shortest-path register is next).
