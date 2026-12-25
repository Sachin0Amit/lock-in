import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.1 part C — worked examples,   */
/*  terms, formula cards, the exercise ladder with solution figures,   */
/*  and the quiz on the seated key [4, 2, 0, 3, 2]. ORCHESTRATOR-      */
/*  WRITTEN (direct-write fallback). Pinned by pin_check_alg6.py.      */
/* ------------------------------------------------------------------ */

/* Solution figure — the BFS queue replay: queue snapshot per level. */
function alg61QueueReplaySvg(): string {
  let s = '<svg viewBox="0 0 1000 320" role="img" aria-label="The BFS queue replay from web on the service mesh: four snapshot rows, one per serve wave. Row one: serving web enqueues api, cdn. Row two: serving api enqueues auth, cache, db; serving cdn enqueues nothing. Row three: serving auth enqueues mail; serving db enqueues worker. Row four: serving mail and worker enqueues nothing and the queue empties. The level ledger reads 1, 2, 3, 2." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="272" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const row = (y: number, serve: string, enq: string, level: string) => {
    let r = '<text x="30" y="' + (y + 22) + '" font-size="12.5" font-weight="800" fill="#1e293b">' + serve + '</text>'
    r += '<text x="230" y="' + (y + 22) + '" font-size="12" fill="#2563eb" font-weight="700">enqueues: ' + enq + '</text>'
    r += '<text x="620" y="' + (y + 22) + '" font-size="12" fill="#64748b">' + level + '</text>'
    return r
  }
  s += row(24, 'serve web (d 0)', 'api, cdn', 'level 1 closes: 2 vertices')
  s += row(76, 'serve api (d 1)', 'auth, cache, db', 'level 2 gains 3')
  s += row(128, 'serve cdn (d 1)', 'nothing new', '—')
  s += row(180, 'serve auth, cache (d 2)', 'mail; then nothing', 'level 3 opens')
  s += row(232, 'serve db, mail, worker (d 2, d 3, d 3)', 'worker; then nothing', 'queue empties: 7 tree edges')
  s += '<text x="30" y="290" font-size="12" fill="#059669" font-weight="700">level ledger 1 / 2 / 3 / 2 — distances api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the cycle certification stack snapshot. */
function alg61CycleCertifySvg(): string {
  let s = '<svg viewBox="0 0 1000 300" role="img" aria-label="The cycle-certification stack snapshot for witness D2: when c3 discovers that its edge points back to c1, the GRAY stack holds c1, c2, c3 from bottom to top. The edge c3 to c1 strikes the stack bottom — the GRAY ancestor — and is stamped a back edge, certifying the cycle c1 to c2 to c3 to c1." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="252" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">the recursion stack at the moment c3 examines its edge</text>'
  s += '<rect x="60" y="140" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="105" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c1 · GRAY</text>'
  s += '<rect x="180" y="92" width="90" height="34" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="225" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">c2 · GRAY</text>'
  s += '<rect x="300" y="44" width="90" height="34" rx="8" fill="#dc2626" stroke="#334155" stroke-width="1.5"/>'
  s += '<text x="345" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">c3 · GRAY</text>'
  s += '<text x="60" y="196" font-size="11" fill="#64748b">stack bottom (discovered first)</text>'
  s += '<text x="300" y="26" font-size="11" fill="#64748b">stack top (exploring now)</text>'
  s += '<path d="M 345 78 C 430 60, 470 130, 158 140" fill="none" stroke="#dc2626" stroke-width="2"/>'
  s += '<polygon points="152,142 166,136 164,148" fill="#dc2626"/>'
  s += '<text x="470" y="110" font-size="12.5" fill="#dc2626" font-weight="700">c3 to c1: the target is GRAY — BACK EDGE</text>'
  s += '<text x="470" y="134" font-size="11.5" fill="#1e293b">the stack path c1 to c2 to c3 plus this edge closes the cycle</text>'
  s += '<text x="470" y="158" font-size="11.5" fill="#64748b">D2 ticks: c1 d 1, c2 d 2, c3 d 3, c3 f 4, c2 f 5, c4 d 6, c4 f 7, c1 f 8</text>'
  s += '<text x="30" y="288" font-size="12" fill="#059669" font-weight="700">verdict: D2 is cyclic — certified by one GRAY strike, no bookkeeping beyond the stack colours</text>'
  s += '</svg>'
  return s
}

export const blocks61c: Block[] = [
  {
    kind: 'heading',
    text: 'Worked illustrations',
  },
  {
    kind: 'example',
    title: 'Replay the BFS queue from web on U, level by level, and read the tree edges off the replay',
    steps: [
      'Setup: U has 8 vertices and 9 edges; the queue starts with web at distance 0, and every serve enqueues undiscovered neighbours in alphabetical order.',
      'Serve web: its neighbours api and cdn are undiscovered, so both enter at distance 1 — the queue holds api, cdn.',
      'Serve api: auth, cache, db enter at distance 2 (web is its parent already stamped); serve cdn: nothing new. The queue holds auth, cache, db.',
      'Serve auth: mail enters at distance 3. Serve cache: db is already stamped — a cross edge, not a discovery. Serve db: worker enters at distance 3.',
      'Serve mail and worker: all their neighbours are stamped; the queue empties with 7 discoveries — the 7 tree edges web-api, web-cdn, api-auth, api-cache, api-db, auth-mail, db-worker.',
      'Hence the level ledger is 1 / 2 / 3 / 2, the tree carries $|V| - 1 = 7$ edges, and the 2 non-tree edges (cache-db, mail-worker) are same-level cross edges.',
    ],
    answer: 'Distances api 1, auth 2, cache 2, cdn 1, db 2, mail 3, web 0, worker 3; BFS tree edges 7; cross edges 2.',
  },
  {
    kind: 'example',
    title: 'Stamp D1 with discovery and finish times and certify its acyclicity from the edge census',
    steps: [
      'Setup: D1\'s nine edges with the root loop and adjacency lists in alphabetical order; the clock starts at 1.',
      'The dive order is bundle 1, deploy 2 (f 3), bundle f 4, codegen 5 (f 6), docs 7, test 8 (f 9), docs f 10, fmt 11, types 12 (f 13), fmt f 14, lint 15 (f 16).',
      'Count the ticks: 8 discoveries plus 8 finishes = 16 = $2V$ — the clock always runs to $2V$ on a DAG.',
      'Classify the nine edges as each is examined: three strike WHITE targets (tree: bundle→deploy, docs→test, fmt→types) and six strike BLACK, earlier-finished targets (cross: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test).',
      'The census is 3 tree, 0 back, 0 forward, 6 cross — and the zero back-edge count is the certificate: no GRAY strike ever happened, so no cycle exists.',
      'Hence D1 is a DAG, and its topological order reads off the finish times: lint, fmt, types, docs, test, codegen, bundle, deploy.',
    ],
    answer: 'Stamps bundle 1/4, codegen 5/6, deploy 2/3, docs 7/10, fmt 11/14, lint 15/16, test 8/9, types 12/13; census 3 tree + 6 cross + 0 back = 9; the order is a valid topological order.',
  },
  {
    kind: 'example',
    title: 'Certify the cycle in D2 from the stack snapshot alone',
    steps: [
      'Setup: D2 has edges c1→c2, c2→c3, c3→c1, c1→c4; DFS from c1 with adjacency [c2, c4].',
      'The dive runs c1 (d 1) → c2 (d 2) → c3 (d 3); at that instant the recursion stack holds c1, c2, c3 — all GRAY.',
      'c3 examines its edge to c1: the target is GRAY — an ancestor still mid-life — so the edge is a BACK edge.',
      'The stack path c1→c2→c3 together with the back edge closes the walk c1→c2→c3→c1: a cycle, caught in the act.',
      'The remaining edges: c3 finishes (f 4), c2 finishes (f 5), c1 dives to c4 (d 6, f 7) and finishes (f 8).',
      'Hence D2 is cyclic — certified with no auxiliary bookkeeping beyond the stack colours.',
    ],
    answer: 'One back edge (c3→c1) certifies the cycle; D2\'s stamps run c1 1/8, c2 2/5, c3 3/4, c4 6/7.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'breadth-first search (BFS)', def: 'The queue-disciplined walk that discovers vertices in non-decreasing edge-distance from a source; its stamps are the true shortest edge-distances.' },
      { term: 'depth-first search (DFS)', def: 'The stack-disciplined walk that dives as deep as possible before retreating; its discovery/finish clock prices structure.' },
      { term: 'discovery and finish times', def: 'The two stamps DFS gives each vertex — d when first reached, f when every descendant is exhausted; 2V ticks total.' },
      { term: 'back edge', def: 'A DFS edge whose target is GRAY (on the recursion stack); it certifies a cycle in the directed case and is the only non-tree edge undirected DFS can find.' },
      { term: 'topological order', def: 'A listing of a DAG\'s vertices in which every edge points from earlier to later; computed by sorting on decreasing finish time.' },
      { term: 'cross edge', def: 'A DFS edge to a finished vertex that is not a descendant; common in directed graphs, impossible in undirected ones.' },
    ],
  },
  {
    kind: 'formula',
    name: 'Graph walk censuses (witness values)',
    latex: 'V + 2E = 26, \\quad V^2 = 64, \\quad |E_{\\text{tree}}| = |V| - 1 = 7',
    note: 'On U: full adjacency-list traversal touches V + 2E = 26 items; the matrix holds V² = 64 cells; any BFS/DFS tree of a connected V-vertex graph carries V − 1 edges.',
  },
  {
    kind: 'formula',
    name: 'The interval law',
    latex: 'd[u] < d[v] < f[v] < f[u] \\;\\Longleftrightarrow\\; v \\text{ is a descendant of } u',
    note: 'Descendants are exactly the nested intervals — the geometric fact behind topological sorting and the deeper census.',
  },
  {
    kind: 'formula',
    name: 'Topological order',
    latex: 'u \\to v \\in E \\;\\Rightarrow\\; f[v] < f[u]',
    note: 'Every DAG edge finishes its head first; sorting by decreasing finish time is therefore always a valid topological order.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner',
    text: 'GATE CSE\'s graph block opens exactly here: read d/f tables and classify edges, count BFS tree edges as V − 1, decide bipartiteness from same-level edges, and read topological orders off finish times — all 1-to-2-mark questions built on exactly the discipline this lesson pinned. The honest framing to remember: one BFS gives one source\'s distances, never the diameter; the diameter needs a BFS from every source.',
  },
  {
    kind: 'heading',
    text: 'Exercises',
  },
  {
    kind: 'exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Read the BFS distances from web on U for the four vertices api, cache, mail and worker.',
            solution: [
              'Take the level ledger 1 / 2 / 3 / 2 with the levels fixed by discovery order.',
              'api sits at level 1 (discovered by web), cache at level 2 (by api), mail at level 3 (by auth), worker at level 3 (by db).',
              'Hence the four distances are 1, 2, 3, 3.',
            ],
            answer: 'api 1, cache 2, mail 3, worker 3.',
          },
          {
            q: 'How many edges does the BFS tree of U from web carry, and why must the number be exactly that?',
            solution: [
              'The replay discovers 7 vertices beyond the source, each discovery through exactly one tree edge.',
              'A tree on 8 vertices carries $|V| - 1 = 7$ edges, and the BFS tree spans all 8.',
              'Hence 7 — and the number is forced by the spanning fact, not by the mesh\'s particular shape.',
            ],
            answer: '7 edges — every connected spanning tree on V = 8 vertices carries V − 1 = 7.',
          },
          {
            q: 'List D1\'s three tree arcs and six cross edges from the pinned census.',
            solution: [
              'The census runs 3 tree, 0 back, 0 forward, 6 cross.',
              'The tree arcs are the three WHITE strikes: bundle→deploy, docs→test, fmt→types.',
              'The cross edges are the six BLACK, earlier-finished strikes: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test.',
            ],
            answer: 'Tree: bundle→deploy, docs→test, fmt→types; cross: codegen→bundle, lint→docs, lint→types, test→bundle, types→codegen, types→test.',
          },
          {
            q: 'State the discovery and finish stamps of lint and types on D1.',
            solution: [
              'The alphabetical root loop reaches lint after fmt\'s subtree closes.',
              'lint is discovered at tick 15 and, both its edges striking finished targets, finishes at 16.',
              'types was discovered at 12 inside fmt\'s dive and finished at 13 — before lint was even discovered.',
            ],
            answer: 'lint d 15 f 16; types d 12 f 13.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Trace the queue snapshot after each of the first two serves in the BFS replay from web on U.',
            solution: [
              'The queue starts as [web].',
              'Serving web enqueues api, then cdn: the queue becomes [api, cdn].',
              'Serving api enqueues auth, cache, db behind cdn: the queue becomes [cdn, auth, cache, db].',
              'Hence the snapshots are [api, cdn] then [cdn, auth, cache, db] — the FIFO order that forces the level march.',
            ],
            figures: [
              {
                caption: 'The queue replay: one row per serve wave, the enqueues in blue, the ledger closing at 1/2/3/2.',
                svg: alg61QueueReplaySvg(),
              },
            ],
            answer: '[api, cdn] → [cdn, auth, cache, db].',
          },
          {
            q: 'Classify the edge lint→docs on D1 and justify the class from the stamps.',
            solution: [
              'When lint (d 15) examines docs, docs is BLACK: it finished at tick 10.',
              'A BLACK target is forward or cross by the interval test.',
              'Since $f[\\text{docs}] = 10 < d[\\text{lint}] = 15$, docs\'s life ended before lint\'s began — no nesting, so not forward.',
              'Hence the edge is a cross edge.',
            ],
            answer: 'Cross — docs finished (f 10) before lint was even discovered (d 15).',
          },
          {
            q: 'Write the topological order of D1 that the finish times produce, and check it against the edge types→test.',
            solution: [
              'Collect the finish times: lint 16, fmt 14, types 13, docs 10, test 9, codegen 6, bundle 4, deploy 3.',
              'Sort decreasing: lint, fmt, types, docs, test, codegen, bundle, deploy.',
              'Check types→test: types sits at position 3, test at position 5 — the edge points earlier to later, as required.',
              'Hence the order is valid; the engine verifies all nine edges the same way.',
            ],
            answer: 'lint, fmt, types, docs, test, codegen, bundle, deploy.',
          },
          {
            q: 'Verify the handshake identity on U from the degree census.',
            solution: [
              'The degrees in alphabetical order are api 4, auth 2, cache 2, cdn 1, db 3, mail 2, web 2, worker 2.',
              'Sum them: $4 + 2 + 2 + 1 + 3 + 2 + 2 + 2 = 18$.',
              'Each edge is counted twice by its two endpoints, so $|E| = 18 / 2 = 9$ — matching the witness.',
            ],
            answer: 'Sum of degrees 18 = 2 × 9 edges.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Prove that listing a DAG\'s vertices by decreasing finish time is always a valid topological order.',
            solution: [
              'Take any edge $u \\to v$; two cases cover when DFS examines it.',
              'Case one: v is WHITE at that moment — the walk dives u→v, making v a descendant, so $f[v] < f[u]$ by the interval law.',
              'Case two: v is already BLACK — it finished even earlier, and (on a DAG) it cannot be a GRAY strike because that would close a cycle; so again $f[v] < f[u]$.',
              'In both cases $f[v] < f[u]$, so decreasing-finish order places u before v — every edge satisfied.',
              'Hence the reading is a valid topological order; D1\'s ladder shows all nine edges pointing downward.',
            ],
            answer: 'Every edge satisfies f[v] < f[u], so decreasing-finish order is topological.',
          },
          {
            q: 'Explain why an undirected DFS can find no forward and no cross edges.',
            solution: [
              'In an undirected graph every edge is stored both ways, so the first endpoint to explore the other sees it WHITE or GRAY.',
              'If the second endpoint is WHITE, the edge becomes a tree edge — no classification question remains.',
              'If it is GRAY, it is an ancestor — a back edge.',
              'A BLACK target is impossible on first examination: the edge\'s two stored directions are examined consecutively from adjacent vertices, and finished-black vertices are never adjacent to an active explorer except through already-classified tree/back edges.',
              'Hence the undirected census is tree-plus-back only — U shows exactly 7 + 2 = 9.',
            ],
            figures: [
              {
                caption: 'The stack snapshot at the back-edge strike: c3 at the top, the red arrow to the stack bottom c1.',
                svg: alg61CycleCertifySvg(),
              },
            ],
            answer: 'Undirected DFS finds only tree edges (WHITE strikes) and back edges (GRAY strikes); forward/cross need finished targets, which first examination never supplies.',
          },
          {
            q: 'One BFS from web on U reports a worst distance of 3. A classmate calls 3 the mesh\'s diameter. Correct the claim honestly.',
            solution: [
              'BFS from one source prices distances from that source: the worst stamp is web\'s eccentricity, 3.',
              'The diameter is the maximum distance over ALL pairs, which needs a BFS from every source.',
              'The engine\'s all-pairs census finds dist(mail, cdn) = 4 — the walk mail to auth to api to web to cdn needs four edges.',
              'Hence the diameter is 4, not 3; ecc(web) = 3 was one vertex\'s horizon, and mail\'s and cdn\'s horizons reach 4.',
            ],
            answer: 'The diameter is 4 (pair mail–cdn); 3 was ecc(web), one source\'s eccentricity.',
          },
          {
            q: 'Argue that BFS on the adjacency lists touches each vertex once and each list entry at most twice, and price both representations on U.',
            solution: [
              'Discovery is irreversible: a vertex enters the queue only when first stamped WHITE, so each vertex is served exactly once.',
              'Serving a vertex scans its adjacency chain once; on undirected lists each edge appears in two chains, so all chains together hold 2E entries.',
              'On U that prices $V + 2E = 8 + 18 = 26$ touches for a full BFS or DFS.',
              'The matrix alternative scans all V² = 64 cells regardless of sparsity.',
              'Hence the walks are Θ(V + E) on lists and Θ(V²) on the matrix — the sparse case is exactly where the lists win.',
            ],
            answer: 'V + 2E = 26 touches on U\'s lists against V² = 64 matrix cells.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What single instrument separates BFS\'s behaviour from DFS\'s?',
        options: [
          'The recursion depth limit',
          'The adjacency representation chosen',
          'The number of vertices in the witness',
          'The clock stamping discipline',
          'The frontier: a FIFO queue versus a LIFO stack',
        ],
        answer: 4,
        explain: 'Both walks stamp, both price V + E; the whole behavioural difference is the frontier instrument — the queue marches level by level, the stack dives. Option A confuses DFS\'s implementation with its discipline; B prices storage, not behaviour; C is scale, not shape; D is DFS-only bookkeeping.',
      },
      {
        q: 'On D1, DFS stamps lint d 15 f 16. What does the census say about D1\'s back edges?',
        options: [
          'Exactly one, at lint→types',
          'Six, matching the cross edges',
          'Zero — their absence is the acyclicity certificate',
          'Nine, one per edge',
          'Cannot be told without running DFS again',
        ],
        answer: 2,
        explain: 'The pinned census is 3 tree, 0 back, 0 forward, 6 cross — a DAG strikes no GRAY ancestors. Option A misreads a cross edge as a back edge; B confuses classes; D counts edges, not classes; E denies the engine-pinned table.',
      },
      {
        q: 'Why does the topological order of D1 read lint, fmt, types, docs, test, codegen, bundle, deploy?',
        options: [
          'It is the finish order read right to left: 16, 14, 13, 10, 9, 6, 4, 3',
          'It is the alphabetical order with ties broken by degree',
          'It is the discovery order read forward',
          'It is the order of increasing edge count',
          'It is the BFS level order from lint',
        ],
        answer: 0,
        explain: 'Decreasing finish time is the theorem of the seat — and D1\'s finishes are exactly 16/14/13/10/9/6/4/3 in that vertex order. Option B is coincidence-dressing; C inverts the reading (discovery 1..15 is not topological); D and E name orders the clock does not produce.',
      },
      {
        q: 'U is NOT bipartite. What single structural fact certifies that?',
        options: [
          'Its diameter is 4, which exceeds two colour classes',
          'It has 9 edges, an odd number',
          'web has degree 2',
          'The triangle api-cache-db is an odd cycle',
          'Its BFS level ledger has four rows',
        ],
        answer: 3,
        explain: 'Two-colouring fails exactly on odd cycles; the engine\'s triangle census lists api-cache-db (api-cache, api-db, cache-db all present). Option A confuses distance with colouring; B confuses edge parity with cycle parity; C and E are incidental counts.',
      },
      {
        q: 'A BFS from web on U reports distances ending at 3. What does the engine\'s all-pairs census add?',
        options: [
          'Nothing — 3 is already the diameter',
          'The diameter is 9, one per edge',
          'The diameter is 4, held by the pair mail–cdn',
          'The diameter equals the level count 4 rows',
          'The diameter needs DFS instead of BFS',
        ],
        answer: 2,
        explain: 'One BFS prices one source; the all-pairs census (BFS from every vertex) finds dist(mail, cdn) = 4 via mail-auth-api-web-cdn, so the diameter is 4 and ecc(web) = 3 was only web\'s horizon. Option A is the exact overclaim the honest census corrects; B and D confuse counts with distances; E misattributes the instrument.',
      },
    ],
  },
]
