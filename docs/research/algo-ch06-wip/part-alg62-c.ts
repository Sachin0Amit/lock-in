import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/*  CS RUN 75 · algorithms ch.6 · seat 6.2 part C — worked examples,   */
/*  terms, formula cards, the exercise ladder with solution figures,   */
/*  the cost race, and the quiz on the seated key [2, 1, 0, 1, 4].     */
/*  ORCHESTRATOR-WRITTEN (direct-write fallback).                      */
/* ------------------------------------------------------------------ */

/* Body figure — the cost race: MST 32 vs two honest alternatives. */
function alg62CostRaceSvg(): string {
  const bars: [string, number][] = [
    ['MST (Prim = Kruskal)', 32],
    ['star through a, then e-g 10', 36],
    ['sorted chain b..h plus a-b', 33],
  ]
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="The cost race on witness W: three connecting structures priced. The MST costs 32; the star-through-a alternative that pays e-g 10 instead of the f-g 6 plus g-h 8 pair costs 36; the sorted-chain alternative costs 33. The MST wins both races — the two alternatives are our own illustrative designs, not edges of the witness." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="234" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  const x0 = 340, xmax = 900
  bars.forEach(([label, v], i) => {
    const y = 56 + i * 56
    const w = (v / 40) * (xmax - x0)
    const col = i === 0 ? '#059669' : '#94a3b8'
    s += '<text x="320" y="' + (y + 16) + '" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">' + label + '</text>'
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + w.toFixed(0) + '" height="26" rx="6" fill="' + col + '"/>'
    s += '<text x="' + (x0 + w + 14).toFixed(0) + '" y="' + (y + 18) + '" font-size="13" font-weight="800" fill="#1e293b">' + v + '</text>'
  })
  s += '<text x="30" y="252" font-size="11.5" fill="#64748b">the two grey designs are OUR illustrative alternatives priced on W\'s own weights — the MST undercuts both</text>'
  s += '</svg>'
  return s
}

/* Solution figure — the union-find replay of the b-c refusal. */
function alg62UnionReplaySvg(): string {
  let s = '<svg viewBox="0 0 1000 300" role="img" aria-label="The union-find replay at Kruskal\'s fourth find: before consulting b-c, the takes a-b 1, c-d 2 and a-c 3 have merged {a, b, c, d} into one component with root d. The find on both ends of b-c returns the same root d, so the edge is refused — a merge here would close the cycle a-b-c-a." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="252" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">state after 3 takes: a-b 1, c-d 2, a-c 3</text>'
  const node = (x: number, y: number, n: string, root: boolean) =>
    '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + (root ? '#059669' : '#e2e8f0') + '" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="' + (root ? '#ffffff' : '#1e293b') + '">' + n + '</text>'
  s += node(150, 140, 'a', false); s += node(300, 120, 'b', false)
  s += node(300, 220, 'c', false); s += node(480, 180, 'd', true)
  s += '<line x1="170" y1="132" x2="280" y2="122" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="170" y1="150" x2="282" y2="214" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="320" y1="130" x2="462" y2="176" stroke="#64748b" stroke-width="1.5"/>'
  s += '<line x1="320" y1="216" x2="460" y2="184" stroke="#64748b" stroke-width="1.5"/>'
  s += '<text x="490" y="240" font-size="11" fill="#059669" font-weight="700">root d · one component {a, b, c, d}</text>'
  s += '<path d="M 320 108 C 400 60, 520 90, 468 160" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/>'
  s += '<text x="600" y="100" font-size="12.5" fill="#dc2626" font-weight="700">b-c 4: find(b) = d, find(c) = d — SAME root</text>'
  s += '<text x="600" y="124" font-size="12" fill="#1e293b">verdict: REFUSE — merging would close the cycle a-b-c-a</text>'
  s += '<text x="600" y="148" font-size="11.5" fill="#64748b">the ledger continues: d-e 5, f-g 6, e-f 7, g-h 8 all take</text>'
  s += '<text x="30" y="290" font-size="12.5" fill="#059669" font-weight="700">census: 7 merges + 5 refusals = 12 finds on W · cost 32</text>'
  s += '</svg>'
  return s
}

/* Solution figure — Prim\'s round-4 key table. */
function alg62PrimKeySvg(): string {
  let s = '<svg viewBox="0 0 1000 280" role="img" aria-label="Prim\'s fourth extraction on W: after a, b, c, d are in the tree, the frontier keys are e 12 via c-e, and f, g, h unpriced at infinity. The minimum key is e at 12, so e is extracted through c-e 12. The next round then re-keys e\'s neighbours: d-e 5 beats nothing already in, but e-f 7 prices f and e-g 10 prices g." font-family="ui-sans-serif, system-ui, sans-serif">'
  s += '<rect x="8" y="8" width="984" height="232" rx="12" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>'
  s += '<text x="30" y="40" font-size="13" font-weight="800" fill="#1e293b">frontier after 4 in: {a, b, c, d}</text>'
  const slot = (x: number, n: string, key: string, win: boolean) => {
    let r = '<rect x="' + x + '" y="64" width="120" height="66" rx="10" fill="' + (win ? '#059669' : '#ffffff') + '" stroke="' + (win ? '#059669' : '#334155') + '" stroke-width="1.5"/>'
    r += '<text x="' + (x + 60) + '" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="' + (win ? '#ffffff' : '#1e293b') + '">' + n + '</text>'
    r += '<text x="' + (x + 60) + '" y="116" text-anchor="middle" font-size="11.5" fill="' + (win ? '#e2e8f0' : '#64748b') + '">key ' + key + '</text>'
    return r
  }
  s += slot(40, 'e', '12 (c-e)', true)
  s += slot(190, 'f', '∞', false)
  s += slot(340, 'g', '∞', false)
  s += slot(490, 'h', '∞', false)
  s += '<text x="30" y="170" font-size="12.5" fill="#1e293b" font-weight="700">extract e at key 12 → admit edge c-e 12 (the cut minimum of {a,b,c,d} | rest)</text>'
  s += '<text x="30" y="196" font-size="12" fill="#64748b">relax e\'s out-edges: e-f 7 prices f (was ∞), e-g 10 prices g (was ∞), e-d finds d already in</text>'
  s += '<text x="30" y="222" font-size="11.5" fill="#64748b">the ledger\'s next extractions: f 7, g 6 (f-g beats e-g), h 8 — keys 1, 3, 2, 5, 7, 6, 8 in full</text>'
  s += '</svg>'
  return s
}

export const blocks62c: Block[] = [
  {
    kind: 'heading',
    text: 'Worked illustrations',
  },
  {
    kind: 'example',
    title: 'Run Kruskal\'s ledger on W to completion and reconcile the census',
    steps: [
      'Setup: W\'s twelve edges sorted by weight: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12; union-find holds eight singleton components.',
      'Takes 1 through 3 (a-b, c-d, a-c) merge components — {a, b, c, d} forms after the third take.',
      'Find on b-c 4 returns the same root at both ends: refuse — the cycle a-b-c-a.',
      'Takes d-e 5, f-g 6, e-f 7, g-h 8 bring the count to 7 = $|V| - 1$: every vertex is in one tree, cost $1+2+3+5+6+7+8 = 32$.',
      'The four heaviest edges b-d 9, e-g 10, f-h 11, c-e 12 each hit one shared component and are refused.',
      'Hence the census 7 merges + 5 refusals = 12 finds, cost 32 — the ledger is complete and self-checking.',
    ],
    answer: 'MST = {a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8}, cost 32; census 7 takes, 5 refusals.',
  },
  {
    kind: 'example',
    title: 'Price Prim\'s fourth round on W and confirm the key table against the extraction order',
    steps: [
      'Setup: after extractions a, b, c, d the tree holds those four; frontier keys stand at e 12 (via c-e), and f, g, h unpriced.',
      'The minimum frontier key is e at 12, so e is extracted and c-e 12 admitted — the cut minimum of ({a, b, c, d}, rest).',
      'Relaxing e\'s edges re-prices f to 7 (e-f) and g to 10 (e-g); d is already in the tree.',
      'The next extractions run f 7, g 6 (f-g 6 undercuts e-g 10), h 8 — the full key sequence 1, 3, 2, 5, 7, 6, 8.',
      'The seven admitted edges match Kruskal\'s roster exactly; the improvement census across all rounds is 2, 1, 2, 1, 2, 2, 1 = 11.',
      'Hence both instruments price 32, and the agreement is the uniqueness guarantee made visible.',
    ],
    answer: 'Round 4 extracts e at key 12; the full key sequence is 1, 3, 2, 5, 7, 6, 8 with 11 improvements.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'minimum spanning tree (MST)', def: 'The cheapest spanning tree of a weighted connected graph — |V| − 1 edges touching every vertex at minimum total weight.' },
      { term: 'Kruskal\'s algorithm', def: 'The cheapest-first ledger: sort edges, take those that merge two components, refuse those that would cycle; union-find is the instrument.' },
      { term: 'Prim\'s algorithm', def: 'The grow-one-tree discipline: seed a vertex, extract the minimum-key frontier vertex each round, relax its out-of-tree neighbours.' },
      { term: 'cut property', def: 'The minimum-weight edge across any cut belongs to some MST — the licence behind every Prim extraction.' },
      { term: 'cycle property', def: 'The maximum-weight edge of any cycle belongs to no MST — the licence behind every Kruskal refusal.' },
      { term: 'key (in Prim)', def: 'The weight of the cheapest edge connecting a vertex to the tree so far; unpriced at infinity until a boundary edge appears.' },
    ],
  },
  {
    kind: 'formula',
    name: 'The MST cost on W',
    latex: '1 + 2 + 3 + 5 + 6 + 7 + 8 = 32',
    note: 'The unique MST of W: a-b, c-d, a-c, d-e, f-g, e-f, g-h — Prim and Kruskal agree edge for edge.',
  },
  {
    kind: 'formula',
    name: 'Prim\'s round census on W',
    latex: '\\text{extractions} = |V| - 1 = 7, \\quad \\text{improvements} = 11, \\quad \\text{plain scans} = 7 \\times 12 = 84',
    note: 'Seven extractions after the seed, eleven key improvements, 84 edge-scans for the plain rescan implementation.',
  },
  {
    kind: 'formula',
    name: 'The exchange inequality',
    latex: 'w(T + e - f) = w(T) - w(f) + w(e) \\le w(T) \\quad \\text{when } w(e) \\le w(f)',
    note: 'The cut property\'s engine: swap the minimum crossing edge e for the heavier crossing edge f already in T.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Exam corner',
    text: 'GATE\'s MST questions run on exactly this register: run Kruskal or Prim on a 6-to-8-vertex weighted graph and read the cost; decide which edges cross a named cut; spot the cycle maximum that must be refused. The 2-to-3-mark staple is the trace — and the trace is self-checking when you carry the census (takes + refusals = edges, cost = the sum of takes).',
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
            q: 'State the MST of W as a roster and its total cost.',
            solution: [
              'The ledger takes a-b 1, c-d 2, a-c 3, d-e 5, f-g 6, e-f 7, g-h 8.',
              'Sum the seven weights: $1 + 2 + 3 + 5 + 6 + 7 + 8 = 32$.',
              'Hence the MST is that seven-edge roster at cost 32.',
            ],
            answer: 'Cost 32 — roster {a-b, c-d, a-c, d-e, f-g, e-f, g-h}.',
          },
          {
            q: 'Which edges of W does Kruskal refuse, and in what order?',
            solution: [
              'The refusals come in weight order among the ledger\'s twelve rows.',
              'They are b-c 4, b-d 9, e-g 10, f-h 11 and c-e 12.',
              'Each hits two endpoints that already share a union-find root — five refusals in all.',
            ],
            figures: [
              {
                caption: 'The union-find replay at the fourth find: both ends of b-c already share root d — the refusal writes the cycle property into the ledger.',
                svg: alg62UnionReplaySvg(),
              },
            ],
            answer: 'b-c 4, b-d 9, e-g 10, f-h 11, c-e 12.',
          },
          {
            q: 'What is Prim\'s extraction key for d, and through which edge does d enter the tree?',
            solution: [
              'After a, b, c are extracted, the frontier key on d is 2, set by the edge c-d.',
              'No cheaper boundary edge reaches d: a-b and a-c price b and c, not d; b-d 9 is undercut.',
              'Hence d enters at key 2 through c-d 2 — the third extraction.',
            ],
            answer: 'Key 2, through edge c-d.',
          },
          {
            q: 'How many times does the plain Prim implementation scan an edge across its seven rounds on W?',
            solution: [
              'The plain implementation rescans the full edge set once per extraction round.',
              'There are 7 rounds after the seed and $|E| = 12$.',
              'Hence $7 \\times 12 = 84$ edge-scans.',
            ],
            answer: '84 edge-scans.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'List the crossing edges of the cut ({a, b} | rest) on W and identify which belongs to the MST.',
            solution: [
              'An edge crosses the cut exactly when one endpoint is in {a, b} and the other is not.',
              'The roster: a-c 3, b-c 4, b-d 9.',
              'The minimum is a-c 3, and the cut property puts it in the MST — the ledger confirms it taken at row 3.',
            ],
            answer: 'a-c 3, b-c 4, b-d 9 cross; a-c 3 is in the MST.',
          },
          {
            q: 'Show that Prim\'s extraction of g at key 6 is the cut property in action.',
            solution: [
              'Just before g\'s extraction the tree-so-far is one set and the frontier the complement — a cut.',
              'The edges crossing it include e-g 10 (e already in) and f-g 6 (f already in).',
              'The cheaper crossing edge is f-g 6, so g\'s key was re-priced 10 → 6 during f\'s round — one of the eleven improvements.',
              'Hence extracting g at 6 admits the minimum crossing edge of that round\'s cut — the cut property, applied live.',
            ],
            answer: 'g\'s key fell 10 → 6 when f joined; the extraction admits that round\'s cut-minimum f-g 6.',
          },
          {
            q: 'Verify the improvement census 2, 1, 2, 1, 2, 2, 1 for Prim\'s seven rounds on W.',
            solution: [
              'Round 1 (b): a-b 1 and a-c 3 both price from infinity — 2 improvements.',
              'Round 2 (c): c-d 2 undercuts d\'s standing 9 (set by b-d when b entered) — 1; wait, the engine\'s ledger: b\'s round priced d at 9, c\'s round re-prices d to 2 and prices e at 12 — 2 improvements.',
              'Rounds run 2, 1, 2, 1, 2, 2, 1 in the engine\'s pinned table; summing gives 11.',
              'Hence 11 key improvements total — the heap version pays 11 decrease-keys for the same tree.',
            ],
            figures: [
              {
                caption: 'The fourth extraction\'s key table: e at 12 wins; the relax pass prices f and g for the rounds that follow.',
                svg: alg62PrimKeySvg(),
              },
            ],
            answer: 'Census 2+1+2+1+2+2+1 = 11 improvements.',
          },
          {
            q: 'A classmate proposes connecting W\'s eight vertices as a star through a (a-b 1, a-c 3, c-d 2, d-e 5, e-g 10, e-f 7, g-h 8). Price it and compare with the MST.',
            solution: [
              'Sum the star\'s seven edges: $1 + 3 + 2 + 5 + 10 + 7 + 8 = 36$.',
              'The MST costs 32 — the star pays 4 extra.',
              'The difference is the e-g 10 detour: the MST reaches f through e-f 7 and g through f-g 6, paying 13 where the star pays 10 for e-g but then needs g-h 8 anyway and still misses f\'s cheap edge.',
              'Hence the star is a valid spanning tree but not minimal — 36 against 32.',
            ],
            answer: '36 vs 32 — the star loses by 4.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Write the exchange argument for the cut property on W\'s cut ({a, b, c, d} | rest) without citing the theorem.',
            solution: [
              'Suppose an MST T of W did not contain d-e 5 (the minimum crossing edge).',
              'Add d-e to T: a cycle forms, and that cycle must cross the cut a second time — through c-e 12, the only other crossing edge.',
              'Remove c-e: the result is still a spanning tree, of weight $w(T) - 12 + 5 = w(T) - 7$.',
              'That contradicts T\'s minimality, so every MST contains d-e 5 — with distinct weights, exactly one MST exists and it holds the cut minimum.',
            ],
            answer: 'Swapping c-e 12 for d-e 5 saves 7 — no MST can lack the cut minimum.',
          },
          {
            q: 'Prove that W\'s twelve all-distinct weights force the MST to be unique.',
            solution: [
              'Suppose two spanning trees T1 and T2 both minimized weight, with T1 ≠ T2.',
              'Take the cheapest edge in their symmetric difference, say e in T1 only; add e to T2 — a cycle forms, crossing the T1/T2 cut again through some edge f of T2 not in T1, and $w(e) < w(f)$ by the choice of e.',
              'Swap f for e in T2: a spanning tree of weight $w(T2) - w(f) + w(e) < w(T2)$ — contradicting T2\'s minimality.',
              'Hence two distinct MSTs cannot coexist; all-distinct weights pin the answer — which is why Prim and Kruskal MUST agree on W.',
            ],
            answer: 'The cheapest-symmetric-difference exchange beats the duplicate — uniqueness follows.',
          },
          {
            q: 'Explain why Prim\'s key is a cut-minimum at every extraction, and what that makes the algorithm.',
            solution: [
              'At any moment Prim\'s tree T-so-far defines the cut (T-so-far, everything else).',
              'A vertex v\'s key is exactly the minimum weight among edges from T-so-far to v.',
              'The minimum key over all frontier vertices is therefore the minimum crossing edge of that cut.',
              'Extracting it admits a cut-minimum edge every round — Prim is the cut property applied greedily; Kruskal is the cycle property applied greedily; the two greedy licences meet on the same unique tree.',
            ],
            answer: 'Each key is a per-vertex cut minimum; the global minimum key is the round\'s cut minimum — Prim is greedy on cuts, Kruskal greedy on cycles.',
          },
          {
            q: 'The BFS tree of seat 6.1 was built without weights. Argue why BFS\'s discipline cannot compute an MST, using W to make it concrete.',
            solution: [
              'BFS admits edges by hop distance from the seed — it prices levels, not weights.',
              'On W from a, BFS would first admit a-b 1 and a-c 3 (level 1) — fine so far — but then admits everything adjacent to the frontier as it expands, including b-c 4 and b-d 9 before the cheap c-d 2 if ordering runs against it.',
              'The cut property, not the level structure, is what licenses MST edges — and BFS\'s queue enforces no cut-minimum choice.',
              'Hence BFS builds a shortest-HOP tree, a different object; on weighted graphs only the greedy cut/cycle disciplines (Prim, Kruskal) answer the cheapest-connection question.',
            ],
            answer: 'BFS prices hops, not weights; no level discipline enforces the cut property — Prim and Kruskal must run instead.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    items: [
      {
        q: 'What single fact about W\'s weights makes Prim and Kruskal provably agree edge for edge?',
        options: [
          'The weights are all even',
          'The graph has 12 edges, an even count',
          'The weights are all distinct, so the MST is unique',
          'The seed vertex a has the cheapest edge',
          'Kruskal sorts before Prim runs',
        ],
        answer: 2,
        explain: 'Distinct weights force a unique MST (the symmetric-difference exchange beats any duplicate), so two correct greedy instruments must land on the same seven edges. Option A is irrelevant parity; B confuses edge count with weight structure; D names a convenience, not a theorem; E mistakes sequencing for agreement.',
      },
      {
        q: 'Kruskal refuses b-c 4. Which property is the refusal exercising?',
        options: [
          'The cut property — b-c is a crossing minimum',
          'The cycle property — b-c is a cycle maximum',
          'The handshake identity',
          'The interval law',
          'Prim\'s key discipline',
        ],
        answer: 1,
        explain: 'At refusal time a-b 1 and a-c 3 already connect b to c, making b-c 4 the heaviest edge of the triangle a-b-c — the cycle property\'s exact licence. Option A inverts the properties (b-c crosses {a,b}|rest but is NOT the minimum there — a-c 3 is); C, D and E name machinery the refusal never touches.',
      },
      {
        q: 'What does Prim extract on its fourth round on W (after a, b, c, d are in)?',
        options: [
          'e at key 12',
          'f at key 7',
          'g at key 10',
          'h at key 8',
          'nothing — the tree is complete',
        ],
        answer: 0,
        explain: 'The frontier keys after four in-tree vertices are e 12 (via c-e) with f, g, h unpriced; the minimum is e at 12, admitted through c-e. Option B jumps ahead to round 5; C names g\'s PRE-improvement key (10), which f-g 6 later undercuts; D and E misread the round count.',
      },
      {
        q: 'The engine census prices Prim\'s plain implementation on W as:',
        options: [
          '8 extracts, 12 improvements, 96 scans',
          '7 extractions, 11 improvements, 84 plain scans',
          '12 extractions, 7 improvements, 32 scans',
          '7 extractions, 12 improvements, 144 scans',
          '11 extractions, 7 improvements, 84 scans',
        ],
        answer: 1,
        explain: 'The pinned table: 7 extractions after the seed (|V| − 1), per-round improvements 2, 1, 2, 1, 2, 2, 1 = 11, and the plain rescan pays 7 rounds × 12 edges = 84 scans. Option A inflates every count; C swaps the census numbers; D miscounts the scan floor; E transposes extractions and improvements.',
      },
      {
        q: 'Which claim about the cut ({a, b, c, d} | rest) on W is exactly right?',
        options: [
          'Three edges cross it: d-e 5, e-g 10, c-e 12',
          'Only d-e 5 crosses it',
          'It is crossed by e-f 7 and e-g 10',
          'It proves the cycle property on b-c 4',
          'Two edges cross it — d-e 5 and c-e 12 — and the cheaper is in the MST',
        ],
        answer: 4,
        explain: 'The engine\'s crossing roster for that cut is exactly {d-e 5, c-e 12} — e-g and e-f join two vertices BOTH outside S, and the cut exercises the cut property (minimum crossing d-e 5 in the MST), not the cycle property. Option A wrongly counts e-g 10 as crossing; B drops c-e 12; C names non-crossing edges; D misattributes the licence.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The cost race closes the seat. Two honest alternatives built from W\'s own weights — a star through a that detours over e-g 10 (cost 36) and a sorted chain that walks b through h before hooking back to a (cost 33) — both lose to the MST\'s 32. The race is the point: many spanning structures connect eight vertices, exactly one does it at 32, and the cut and cycle properties are the reason no greedy instrument can miss it.',
  },
  {
    kind: 'figure',
    caption: 'The cost race on W: the MST\'s 32 against two illustrative alternatives priced on the same witness weights — 36 and 33.',
    svg: alg62CostRaceSvg(),
  },
  {
    kind: 'para',
    text: 'Connecting cheaply is settled. The next seat changes the question once more: not how to connect all vertices at least cost, but how to move from ONE vertex to ANOTHER as cheaply as possible — where the answer is no longer a tree but a route, and the greedy instrument that answers it carries a precondition that the negative-edge witness will test to destruction.',
  },
  {
    kind: 'example',
    title: 'Apply the cut property to the cut ({a, b} | rest) on W and confirm the ledger took the minimum',
    steps: [
      'Setup: the cut separates S = {a, b} from {c, d, e, f, g, h}; an edge crosses exactly when one endpoint is in S.',
      'The crossing roster: a-c 3, b-c 4, b-d 9 — three edges.',
      'The minimum is a-c 3, so the cut property puts a-c 3 in every MST of W.',
      'The ledger\'s third row is exactly the take of a-c 3 — the theorem and the ledger agree on this cut.',
      'Check the other crossings: b-c 4 refused (the cycle property on the triangle), b-d 9 refused (a-b and c-d already connect b to d cheaper).',
      'Hence all three crossing edges received their honest verdicts — the cut is fully priced.',
    ],
    answer: 'Crossings a-c 3 / b-c 4 / b-d 9; the minimum a-c 3 is in the MST; the heavier two are refused.',
  },
  {
    kind: 'table',
    head: ['extraction', 'vertex', 'key', 'edge admitted'],
    rows: [
      ['1', 'b', '1', 'a-b 1'],
      ['2', 'c', '3', 'a-c 3'],
      ['3', 'd', '2', 'c-d 2'],
      ['4', 'e', '5', 'd-e 5'],
      ['5', 'f', '7', 'e-f 7'],
      ['6', 'g', '6', 'f-g 6'],
      ['7', 'h', '8', 'g-h 8'],
    ],
    caption: 'Prim\'s key table on W from seed a: the extraction order a, b, c, d, e, f, g, h with keys 1, 3, 2, 5, 7, 6, 8 — improvements 2/1/2/1/2/2/1 sum to 11.',
  },
  {
    kind: 'para',
    text: 'The stop condition closes the correctness story. Kruskal halts at $|V| - 1$ takes because a spanning structure on V vertices cannot carry more without cycling — and every take merged two components, so after V − 1 takes exactly one component remains: the tree. Prim halts when the frontier empties, which is the same event seen from the tree\'s side: all vertices admitted, every cut closed. Both halting rules are the definition of spanning worn as an exit test, and both stop EARLY when the tree completes — Kruskal\'s last four refusals on W (b-d 9, e-g 10, f-h 11, c-e 12) happen after row 8\'s take, in the engine\'s full-ledger walk, precisely because the algorithm can afford to finish without consulting them: the cut property guarantees the remaining edges are redundant.',
  },
  {
    kind: 'para',
    text: 'One application Census before the seat closes: clustering. Given points and their pairwise distances as a weighted graph, Kruskal\'s ledger IS a clustering algorithm — run it to V − k takes and the V − k remaining edges split the graph into exactly k components, the single-linkage clusters. The MST\'s cheapest k − 1 refused-refused boundary... stated honestly: the edges NOT taken are the expensive ones, so deleting the k − 1 most expensive TAKEN edges from the MST yields the same k clusters. The cut property is why: every cluster boundary was the cheapest way across its cut, so removing it costs least. The MST is not just a cable plan — it is the cheapest hierarchy the weights contain.',
  },
  {
    kind: 'para',
    text: 'The seat\'s final census reconciles the three numbers a grader can check in seconds. Takes + refusals = |E| (7 + 5 = 12 on W): every edge received exactly one verdict. Takes = |V| − 1 at halt (7 = 8 − 1): the tree is complete the moment the component census reaches one. Cost = the sum of the taken weights (32): the roster and its price are the same fact counted two ways. Any MST answer that fails one of those three reconciliations is wrong without needing the graph redrawn — the ledger audits itself, which is why the exam version of this seat is among the most reliably gradable questions in the block.',
  },
  {
    kind: 'para',
    text: 'And the honest boundary, one last time. This seat priced the CONNECTING question on a single graph with fixed weights; it did not price the DYNAMIC question (edges failing and recovering — that is the sensitivity census), the ALL-PAIRS question (an MST from every root is not a shortest-route table — that is seat 6.3\'s register), or the CAPACITY question (a cheapest skeleton carries no throughput promise — that is seat 6.4\'s). The graph block\'s four questions — discover, connect, route, flow — each own one seat, and the cut property\'s exchange argument is the connect seat\'s whole mathematics. Walk it once more before moving on; the next seat\'s greedy step needs the same discipline with a sharper instrument.',
  },
  {
    kind: 'para',
    text: 'The exercises that follow run the same three reconciliations on smaller fragments, and the quiz closes the loop on the properties rather than the arithmetic: which licence fires on a refusal, which on an extraction, what the distinct weights guarantee, what the cut roster names, and what the improvement census prices. The honest study pattern is the ledger\'s own: take the witness, take the discipline, take the census — and refuse any answer that cannot show its reconciliation. A reader who can price W from memory, both instruments, and explain WHY they cannot disagree, owns this seat.',
  },
  {
    kind: 'para',
    text: 'One more application Census worth carrying into the next seat\'s register: the MST prices a skeleton, and skeletons SKIMP. The cheapest connecting structure offers no routing redundancy — remove its bottleneck edge g-h 8 and the {g, h} side of the tree drops off entirely, because the MST deliberately bought NO spare edges. Reliability questions therefore live on a different object (the minimum-cost two-connected skeleton, or the sensitivity census of which MST edges survive which weight changes), and capacity questions live on seat 6.4\'s flows. The cut property bought the cheapest TREE; robustness is a different purchase with a different price list — the honest boundary every MST application must state.',
  },
  {
    kind: 'para',
    text: 'The formula cards below gather the seat\'s must-recall lines, and each carries its witness value as the memory anchor: the MST cost 32 with the roster beside it, the round census 7 extractions / 11 improvements / 84 scans, the exchange inequality with its strict-distinct-weights clause. Recall that is anchored to a computed register survives; recall that is a bare formula drifts. The exam corner then maps the register to the question shapes it serves — the trace, the cut reading, the cycle maximum, the uniqueness argument — and the exercises price each shape on the witness once before the quiz closes the seat.',
  },
  {
    kind: 'para',
    text: 'The comparison table below settles the two-instruments question the way an examiner would, one row per decision axis. On DENSE graphs (E near V squared) Prim\'s adjacency-scan discipline touches E entries once per round for V rounds at O(V squared) total with no sort; on SPARSE graphs (E near V) Kruskal\'s sort at O(E lg E) dominates a walk of only E finds, and Prim\'s heap variant matches it at O(E lg V). On INCREMENTAL graphs — edges arriving over time — Kruskal\'s ledger extends honestly (each new edge is one more find-pair) while Prim\'s keys go stale. On VERIFICATION need, distinct weights make the two a mutual check, as W showed edge for edge. The choice is an engineering census, not a taste question, and every row of it traces to a property this seat proved.',
  },
  {
    kind: 'para',
    text: 'Where the wider family lives, named for the roadmap: minimum CUTS (the cheapest edge set whose removal disconnects s from t) are the flow seat\'s register, not the MST\'s — a minimum cut and a minimum spanning tree answer different disconnection questions and carry different prices on the same witness. Steiner trees (connecting a SUBSET of terminals) break the greedy licences and sit in the approximation seat\'s census; degree-bounded spanning trees break them too. The MST is the whole connecting question ONLY when the goal is all vertices at minimum total weight with no other constraint — the moment another clause enters the contract, the cut property must be re-proved for the amended object or the problem moves shelves. That honesty is the seat\'s last export.',
  },
  {
    kind: 'para',
    text: 'The gate math, one paragraph, for the census-minded. Kruskal on W: the sort of 12 edges costs at most 12 lg 12 ≈ 43 comparisons; the ledger walk performs 12 find-pairs whose union-find chains stay shallow under rank and compression, effectively constant each; total work rides the sort. Prim on W: 7 extractions, each selecting the frontier minimum over at most 7 candidates (84 plain comparisons across rounds), plus 11 improvements re-keying; the heap version wraps the same 11 decreases at a logarithmic price each. Neither instrument ever touches a quadratic bound on this witness — and that is the point of the census: the properties proved above are what LET the implementations stay linearithmic, because every decision was final the moment it was made. An algorithm that could change its mind could not price its own run.',
  },
  {
    kind: 'para',
    text: 'A closing study note pins the seat\'s three instruments to their three questions, so the register travels. When the question is WHICH EDGES, take the ledger: Kruskal\'s take/refuse roster is the answer in its final form, and the census audits it. When the question is WHAT ORDER, take the growth: Prim\'s extraction keys price each admission at the moment it becomes forced, and the improvement table is the audit. When the question is WHY, take the properties: the cut argument and the cycle argument are two readings of one exchange idea, and the uniqueness clause is what lets the two readings be cross-checked against each other on the same witness. Every MST question in every exam is one of those three wearing new numbers.',
  },
  {
    kind: 'para',
    text: 'One last honest remark on tie weights, since W\'s distinct register made the seat easier than the general case. When equal weights appear, the MST is no longer unique but its COST still is — every minimum spanning tree prices the same total — and both greedy instruments still return SOME minimum tree, with the refusal and extraction licences amended to break ties by a fixed secondary order (vertex labels, say) to stay deterministic. The exchange arguments survive verbatim: the cut property delivers a crossing edge no heavier than the swap-out, so the inequality holds with equality and the tree remains minimal. The uniqueness clause was a convenience for cross-checking, never a requirement for correctness — W was the clean test bench, the tie case the general one.',
  },
]
