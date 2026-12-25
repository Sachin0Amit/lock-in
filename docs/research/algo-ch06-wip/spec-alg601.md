# SPEC alg601 — seat 6.1 'BFS and DFS: the Discovery Discipline' (algorithms ch.6, seat X=1)

You are ONE authoring agent. Output files: `part-alg61-a.ts`, `part-alg61-b.ts`,
`part-alg61-c.ts` in `docs/research/algo-ch06-wip/` (per COMMON_SPEC.md — READ
IT FIRST). Lesson identity:
- id `alg-bfs-dfs-discovery-discipline`, number '6.1', title 'BFS and DFS: the Discovery Discipline'
- sources: ['cs-alg-clrs3e-ch22-26', 'cs-alg-sedgewick4e-ch4']
- prerequisites: [] (self-contained; callback ch.1-5 by name in prose)
- quiz key EXACTLY [4, 2, 0, 3, 2]

## The pinned register (engine 104/104 — copy EXACTLY)

DIRECTED WITNESS D1 (the build DAG; 8 vertices, 9 edges; adjacency and root
order ALPHABETICAL). Vertices: bundle, codegen, deploy, docs, fmt, lint, test,
types. Edges: bundle->deploy, codegen->bundle, docs->test, fmt->types,
lint->docs, lint->types, test->bundle, types->codegen, types->test.
- DFS ticks: 16 = 2V. Discovery by vertex (alphabetical order bundle, codegen,
  deploy, docs, fmt, lint, test, types): 1, 5, 2, 7, 11, 15, 8, 12.
  Finish: 4, 6, 3, 10, 14, 16, 9, 13.
- Edge classification: 3 tree (bundle->deploy, docs->test, fmt->types),
  0 back, 0 forward, 6 cross (codegen->bundle, lint->docs, lint->types,
  test->bundle, types->codegen, types->test). Sums to 9.
- The acyclicity theorem priced: a DAG's DFS finds NO back edges — and
  conversely a back edge certifies a cycle.
- Topological order = DECREASING finish time: lint (16), fmt (14), types (13),
  docs (10), test (9), codegen (6), bundle (4), deploy (3) — the string
  lint, fmt, types, docs, test, codegen, bundle, deploy; valid against all
  9 edges (every edge points earlier-finished to later-finished).

FORWARD-EDGE MINI-WITNESS D3 (3 vertices): a->b, b->c, a->c; DFS from a with
adjacency [b, c]: discovery a 1, b 2, c 3; finish c 4, b 5, a 6; classification
2 tree (a->b, b->c) + 1 FORWARD (a->c — c reached first through the tree path,
the direct edge meets it BLACK and later-finished... precisely: d[c]=3 > d[a]=1
and f[c]=4 < f[a]=6).

CYCLE WITNESS D2 (4 vertices): c1->c2, c2->c3, c3->c1, c1->c4; DFS from c1
with adjacency [c2, c4]: discovery c1 1, c2 2, c3 3, c4 6; finish c3 4, c2 5,
c4 7, c1 8; the back edge is c3->c1 (its target is GRAY — an ancestor on the
current stack); tree edges c1->c2, c2->c3, c1->c4.

UNDIRECTED WITNESS U (the service mesh; 8 vertices, 9 edges, alphabetical
adjacency): web-api, web-cdn, api-auth, api-db, api-cache, cache-db, worker-db,
worker-mail, auth-mail. Degrees in alphabetical vertex order (api, auth,
cache, cdn, db, mail, web, worker): 4, 2, 2, 1, 3, 2, 2, 2; handshake census
sum(deg) = 18 = 2|E|; |E| = 9.
- BFS from web: distances (alphabetical api, auth, cache, cdn, db, mail, web,
  worker): 1, 2, 2, 1, 2, 3, 0, 3. Level ledger sizes 1/2/3/2. BFS tree edges
  = V-1 = 7: api-auth, api-cache, api-db, auth-mail, db-worker, web-api,
  web-cdn. Cross edges = 2, both SAME-LEVEL: cache-db (level 2),
  mail-worker (level 3). ecc(web) = 3.
- The honest all-pairs census: the diameter is 4 (the pair mail-cdn, via
  mail-auth-api-web-cdn); ecc(mail) = 4 and ecc(cdn) = 4 — one BFS gives ONE
  source's distances, never the diameter.
- NOT bipartite: the triangle api-cache-db (api-cache, api-db, cache-db) is an
  odd cycle; two-colouring fails where same-level neighbours exist.
- DFS on U (root order alphabetical: api first): discovery api 1, auth 2,
  mail 3, worker 4, db 5, cache 6, web 12, cdn 13; finish cache 7, db 8,
  worker 9, mail 10, auth 11, cdn 14, web 15, api 16 (ticks 16 = 2V). Tree
  edges 7 + unique back edges 2 (api-cache, api-db) = 9. Undirected DFS makes
  ONLY tree and back edges — every back edge certifies the triangle cycle.

STORAGE CENSUS (boundary note; the ds sibling prices representations): U's
adjacency lists store 2E = 18 entries; a full list-traversal touches
V + 2E = 26; the adjacency matrix holds V² = 64 cells. Here the ALGORITHM
prices on top: BFS and DFS each touch every vertex once and every edge-entry
twice — the Θ(V+E) discipline — never the matrix's Θ(V²) unless dense.

## Figure plan (6 BODY builders + 2 SOLUTION SVGs; name each alg61XxxSvg)

1. `alg61DisciplineMapSvg` — the discovery discipline overview: two lanes
   (BFS: the queue, level rings 0/1/2/3; DFS: the stack, dive-and-retreat) as
   two panels with a small 6-node sketch each; label the frontier instrument
   in each (queue vs recursion stack).
2. `alg61BuildDagSvg` — D1 drawn to the register: 8 labelled discs, 9 directed
   arrows, laid out so the DFS tree arcs (bundle->deploy, docs->test,
   fmt->types) read as the spanning structure and the cross edges carry dashed
   styling; stamp discovery/finish as 'd/f' badges on each disc (bundle 1/4,
   codegen 5/6, deploy 2/3, docs 7/10, fmt 11/14, lint 15/16, test 8/9,
   types 12/13).
3. `alg61IntervalChartSvg` — the interval chart: one horizontal bar per vertex
   (alphabetical), scaled to [1, 16], discovery to finish; nested bars read as
   descendants; the topological order read off the bar ENDS right to left.
4. `alg61TopoLadderSvg` — the topological ladder: the 8 vertices on 8 rungs in
   the pinned order with the 9 edges as down-arrows; the finish-time reading
   noted on the side.
5. `alg61ServiceMeshBfsSvg` — U with BFS level rings around web (levels 0/1/2/3
   as concentric bands or columns), the 7 tree edges solid, the 2 same-level
   cross edges dashed, level ledger 1/2/3/2 stamped, the triangle api-cache-db
   marked as the odd cycle that kills bipartiteness.
6. `alg61EdgeClassDeckSvg` — the four-case edge deck (tree / forward / cross /
   back) with D3 and D2 mini-witnesses: tree and forward on the D3 triangle,
   cross on a D1 pair, back on the D2 cycle c3->c1 with the GRAY stack drawn.
- SOLUTION SVGs: (1) the BFS-replay exercise — the level rings for a source
  replay showing the queue snapshot per level; (2) the cycle-certify exercise —
  D2's stack snapshot when c3->c1 fires (c1 GRAY on the stack).

## Census (c-part)

- Exercises 12 = 4 L1 (read discovery/finish badges, distance reads, degree
  reads) + 4 L2 (trace-and-classify: classify the 6 cross edges, replay the
  queue, topological-sort readout, the handshake check) + 4 L3 (bound/theorem
  craft: why decreasing finish is a valid order, why undirected DFS has no
  cross edges, the one-BFS-vs-diameter honesty essay, the Θ(V+E) argument).
- Quiz 5 items on the pinned key [4, 2, 0, 3, 2].
- Seat 6.1 opens the chapter: open with the graph block's frame (storage was
  the ds shelf's business; the ALGORITHMS on the storage are ours), close with
  the forward pointer to 6.2 (the discovery tree is free; now weight the edges
  and ask for the cheapest connecting structure).
