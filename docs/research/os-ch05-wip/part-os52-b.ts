import type { Block } from '../../../src/data/library/types'

function os52WaitForProjectionSvg(): string {
  return `<svg viewBox="0 0 780 336" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three steps of the projection: first the resource-allocation graph with single-instance resources R1 and R2; second, the resource nodes are deleted and each request edge is re-pointed at the holder of the resource it names; third, the wait-for graph shows only P1 and P2 with the two-cycle P1 to P2 and P2 to P1." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52w-req" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52w-asg" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#d97706"/></marker>
</defs>
<text x="110" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">1 · the RAG</text>
<text x="330" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">2 · delete, then re-route</text>
<text x="570" y="24" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f766e">3 · the wait-for graph</text>
<line x1="688" y1="18" x2="708" y2="18" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="714" y="22" font-size="12" fill="#0f766e">request</text>
<line x1="688" y1="33" x2="708" y2="33" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<text x="714" y="37" font-size="12" fill="#0f766e">assign</text>
<line x1="225" y1="40" x2="225" y2="310" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="470" y1="40" x2="470" y2="310" stroke="#fcd34d" stroke-width="1" stroke-dasharray="4 4"/>
<rect x="82" y="56" width="56" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="94" cy="73" r="3.5" fill="#d97706"/>
<text x="117" y="78" text-anchor="middle" font-size="12" fill="#166534">R1</text>
<circle cx="53" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="53" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<rect x="82" y="246" width="56" height="34" rx="3" fill="#ffedd5" stroke="#16a34a" stroke-width="2"/>
<circle cx="94" cy="263" r="3.5" fill="#d97706"/>
<text x="117" y="268" text-anchor="middle" font-size="12" fill="#166534">R2</text>
<circle cx="167" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="167" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<line x1="86" y1="92" x2="65" y2="154" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="66" y1="197" x2="84" y2="242" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<line x1="134" y1="242" x2="152" y2="198" stroke="#d97706" stroke-width="2" marker-end="url(#os52w-asg)"/>
<line x1="154" y1="154" x2="136" y2="92" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="110" y="306" text-anchor="middle" font-size="12" fill="#0d9488">one instance each</text>
<rect x="302" y="56" width="56" height="34" rx="3" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="73" r="3.5" fill="#5eead4"/>
<text x="337" y="78" text-anchor="middle" font-size="12" fill="#5eead4">R1</text>
<rect x="302" y="246" width="56" height="34" rx="3" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="314" cy="263" r="3.5" fill="#5eead4"/>
<text x="337" y="268" text-anchor="middle" font-size="12" fill="#5eead4">R2</text>
<circle cx="280" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="280" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<circle cx="380" cy="175" r="22" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="380" y="179.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<path d="M 296,191 C 302,272 358,272 364,191" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 364,159 C 358,60 302,60 296,159" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="330" y="300" text-anchor="middle" font-size="12" fill="#0d9488">resource nodes dropped</text>
<text x="330" y="316" text-anchor="middle" font-size="12" fill="#0d9488">requests re-pointed at holders</text>
<circle cx="545" cy="165" r="24" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="545" y="169.5" text-anchor="middle" font-size="12.5" fill="#166534">P1</text>
<circle cx="640" cy="165" r="24" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="169.5" text-anchor="middle" font-size="12.5" fill="#166534">P2</text>
<path d="M 561,146 C 575,104 610,104 624,146" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<path d="M 624,184 C 610,226 575,226 561,184" fill="none" stroke="#ea580c" stroke-width="2" marker-end="url(#os52w-req)"/>
<text x="593" y="96" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 waits for P2</text>
<text x="593" y="242" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">P2 waits for P1</text>
<text x="592.5" y="169.5" text-anchor="middle" font-size="12" font-weight="600" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">2-cycle</text>
<text x="570" y="306" text-anchor="middle" font-size="12" fill="#0d9488">cycle check runs here</text>
</svg>`
}

function os52DfsWalkSvg(): string {
  return `<svg viewBox="0 0 780 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Depth-first cycle detection on a wait-for graph: a ring P1 to P2 to P3 back to P1, with P4 off to the side waiting for nobody; the walk marks P1, P2, P3 in visit order and the closing edge returns to the marked P1, finding the cycle, while P4 stands outside every ring — hungry, not deadlocked." font-family="ui-sans-serif, system-ui, sans-serif">
<defs>
<marker id="os52d-w" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#ea580c"/></marker>
<marker id="os52d-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker>
</defs>
<text x="390" y="26" text-anchor="middle" font-size="13" font-weight="600" fill="#0f766e">the depth-first walk on the wait-for ring</text>
<circle cx="250" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="250" y="105" text-anchor="middle" font-size="13" fill="#166534">P1</text>
<circle cx="450" cy="100" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="450" y="105" text-anchor="middle" font-size="13" fill="#166534">P2</text>
<circle cx="350" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="350" y="249" text-anchor="middle" font-size="13" fill="#166534">P3</text>
<line x1="278" y1="100" x2="420" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="434" y1="122" x2="367" y2="221" stroke="#ea580c" stroke-width="2" marker-end="url(#os52d-w)"/>
<line x1="336" y1="222" x2="268" y2="123" stroke="#dc2626" stroke-width="2" marker-end="url(#os52d-c)"/>
<circle cx="212" cy="66" r="10" fill="#d97706"/>
<text x="212" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">1</text>
<circle cx="488" cy="66" r="10" fill="#d97706"/>
<text x="488" y="70" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">2</text>
<circle cx="394" cy="262" r="10" fill="#d97706"/>
<text x="394" y="266" text-anchor="middle" font-size="12" font-weight="600" fill="#ffffff">3</text>
<text x="350" y="170" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">P1 → P2 → P3 → P1</text>
<text x="350" y="192" text-anchor="middle" font-size="12" fill="#65a30d" paint-order="stroke" stroke="#ffffff" stroke-width="3">the ring closes — cycle</text>
<circle cx="640" cy="244" r="26" fill="#fef3c7" stroke="#16a34a" stroke-width="2"/>
<text x="640" y="249" text-anchor="middle" font-size="13" fill="#166534">P4</text>
<text x="640" y="294" text-anchor="middle" font-size="12" fill="#0d9488">waits for nobody</text>
<line x1="60" y1="322" x2="720" y2="322" stroke="#fcd34d" stroke-width="1"/>
<text x="390" y="344" text-anchor="middle" font-size="12" fill="#166534" paint-order="stroke" stroke="#ffffff" stroke-width="3">walk from P1: mark P1, then P2, then P3 — the closing edge finds P1 marked: cycle</text>
<text x="390" y="362" text-anchor="middle" font-size="12" fill="#0f766e" paint-order="stroke" stroke="#ffffff" stroke-width="3">P4 never joins the ring — it waits for nobody: hungry, not deadlocked</text>
</svg>`
}

export const blocks52b: Block[] = [
  {
    kind: 'heading',
    text: 'The Wait-For Projection',
  },
  {
    kind: 'para',
    text: 'The resource-allocation graph carries a lot of furniture for a single question. When all we want is rings, the rectangles are scaffolding: a request edge Pi → Rk and the matching assignment edge Rk → Pj say, together, one simple thing — Pi waits for Pj. The **wait-for graph** is the resource-allocation graph with the resource nodes deleted: only the circles remain, and a single edge Pi → Pj is drawn exactly when Pi waits for a resource that Pj holds. The **projection** is the act of performing this deletion: drop every rectangle, then re-point each request edge at the holder of the resource it names. What survives is the pure sociology of blocking — who is stuck on whom.',
  },
  {
    kind: 'para',
    text: 'Why is the deletion honest? Because in a system where every resource type has a single instance, each rectangle carries at most one assignment edge — the holder, when there is one, is unique. A request through Rk therefore has exactly one possible target, and re-pointing it loses no information. Walk the pinned pair to see the whole construction at once: P1’s request P1 → R2 combines with R2’s assignment R2 → P2 to give the edge P1 → P2; P2’s request P2 → R1 combines with R1’s assignment R1 → P1 to give P2 → P1. Two circles and two arrows are the entire wait-for graph, and the two-cycle P1 → P2 → P1 stands there in the open — the same ring the resource-allocation graph showed, with the rectangles filed away.',
  },
  {
    kind: 'figure',
    caption: 'The wait-for projection in three steps, on the pinned pair. Left: the resource-allocation graph, single instances. Middle: the resource nodes are deleted (dashed ghosts) and each request edge is re-pointed at the holder of the resource it names — the wants are routed around the deleted rectangles. Right: the wait-for graph — two circles, two edges, the two-cycle P1 → P2 → P1, which is where the cycle check runs.',
    svg: os52WaitForProjectionSvg(),
  },
  {
    kind: 'para',
    text: 'The trade is honesty about cost, and it must be stated exactly. The wait-for graph has only as many nodes as there are processes — no rectangles — so cycle checks run on a smaller graph, and a check that runs often wants to be small. When to run the check — on every unsatisfied request, or on a timer — is a policy question that lesson 5.4 prices. But the shortcut is truthful only in the single-instance world, and for a reason worth stating precisely: the projection forgets the dot-count. The multi-instance honesty of the last section lived entirely in the number of dots — the same ring shape, two different verdicts — and a graph with no rectangles cannot carry that number. Worse, with several instances “the holder” is no longer one node: a request might be satisfiable by any instance, held by anyone. The projection inherits the honesty gap and hides the tell at the same time — use it where every resource has one instance, and only there.',
  },
  {
    kind: 'equation',
    latex: 'P_i \\to P_j \\;\\iff\\; \\exists\\, R_k : (P_i \\to R_k) \\;\\wedge\\; (R_k \\to P_j)',
    note: 'The wait-for edge rule: Pi points at Pj exactly when some request of Pi meets the assignment of Rk to Pj — well-defined only when each Rk has a single instance, so its holder is unique.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A projection is honest only when its key is unique',
    text: 'Deleting the resource nodes loses nothing exactly because a single-instance resource has exactly one holder — the request’s target is unambiguous. The moment instances multiply, “the holder” is no longer a single node, and the projection would have to choose — erasing the dot-count that the honesty of the last section depended on. The shortcut and the honesty gap are two faces of the same dot.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'wait-for graph', def: 'The single-instance projection of the resource-allocation graph: resource nodes deleted, with an edge Pi → Pj exactly when Pi waits for a resource instance that Pj holds.' },
      { term: 'projection', def: 'The act of building a wait-for graph: drop every resource node, then re-point each request edge at the holder of the resource it names.' },
      { term: 'cycle', def: 'A directed walk that returns to its starting node; in a wait-for graph, a candidate deadlock ring.' },
      { term: 'current path', def: 'The chain of marked nodes the depth-first walk is inside at a given moment — an edge back into it is a cycle.' },
      { term: 'finished node', def: 'A node the walk has fully explored and unmarked; every path out of it was already walked without closing a ring, so edges into it are harmless.' },
    ],
  },
  {
    kind: 'para',
    text: 'In practice the wait-for graph is exactly where the detection question is asked, and lesson 5.4 returns to it with the full arithmetic for the multiple-instance world — the detection walk that reads allocation and request tables instead of shapes. What this seat contributes is the shortcut’s geometry and its price tag. The recipe, in four moves:',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Delete every resource node — the rectangles vanish, the circles remain.',
      'For each request edge Pi → Rk, find Rk’s assignment edge Rk → Pj.',
      'Draw the process-to-process edge Pi → Pj — Pi now points at the holder it waits on.',
      'Search for cycles among the circles only — a ring there is the deadlock candidate.',
    ],
  },
  {
    kind: 'heading',
    text: 'Walking the Graph: Depth-First Cycle Detection',
  },
  {
    kind: 'para',
    text: 'A verdict now needs a procedure: given a wait-for graph, does it contain a cycle, and if so, which processes sit on one? The classical answer is a **depth-first walk** — the same walk you met on trees, promoted to general graphs — with one discipline added: bookkeeping about the walk’s own past. The walk keeps three states per node. A node is unmarked before the walk has ever touched it. A node is marked while the walk is inside its subtree — marked means on the current path. And a node becomes finished when the walk leaves it after exploring everything reachable from it; the leaving step is the unmark. Mark, recurse, unmark: the pins’ three verbs are the entire algorithm.',
  },
  {
    kind: 'para',
    text: 'The ring-detector is one sentence: if the walk ever follows an edge into a marked node — a node on its own current path — then the segment of the path from that node around to this edge is a cycle. Everything else is the discipline that makes the sentence true. An edge into an unmarked node is just exploration: recurse. An edge into a finished node is harmless — and this is the subtlety — because when the walk finished that node it had already walked every path out of it; if a ring passed through it, the walk would have closed that ring during its own exploration. Only the marked state convicts.',
  },
  {
    kind: 'algorithm',
    title: 'Depth-first cycle walk on the wait-for graph',
    lines: [
      { code: 'procedure Visit(Pi):', note: 'One call per node the walk enters.' },
      { code: '  mark Pi and push it on the current path', note: 'Marked means on the path — the walk is inside this node’s subtree.' },
      { code: '  for each edge Pi → Pj:', note: 'Follow the waits, one at a time.' },
      { code: '    if Pj is on the current path: report the ring and halt', note: 'An edge back into the walk’s own path is a cycle — the deadlock candidate.' },
      { code: '    else if Pj is unmarked: Visit(Pj)', note: 'Recurse into nodes never seen before.' },
      { code: '  pop Pi and record it as finished', note: 'The unmark: every path out of Pi has now been walked without a ring.' },
      { code: 'for each process Pi:', note: 'The outer sweep starts a walk from every never-visited node.' },
      { code: '  if Pi is unmarked: Visit(Pi)', note: 'Rings can hide from bad starts; the sweep misses nothing.' },
      { code: 'report: no ring found', note: 'Every node finished cleanly — the wait-for graph is acyclic.' },
    ],
    note: 'Cost: each node is visited once and each edge followed at most once — O(V + E) with adjacency lists, O(n²) with a matrix over the n process nodes. The unmark is what keeps finished nodes from being mistaken for rings.',
  },
  {
    kind: 'para',
    text: 'Run it on the pinned three-process ring with the hungry outsider. The wait-for graph: P1 waits for P2, P2 waits for P3, P3 waits for P1 — and P4 waits for nobody. Start the walk at P1: mark P1, follow its edge to P2, mark P2, follow on to P3, mark P3 — and now follow P3’s edge, which returns to P1. P1 is marked and on the current path, so the walk has closed the ring P1 → P2 → P3 → P1, and the deadlock candidate is exactly the set {P1, P2, P3}. Then unwind — unmark P3, unmark P2, unmark P1, all finished — and let the outer sweep continue: it visits P4, marks it, finds no outgoing edges at all, and unmarks it. No ring ever touches P4, and the census the engine verified falls out of the walk: deadlocked {P1, P2, P3}, P4 merely hungry.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. Trace the depth-first walk on the ring',
    steps: [
      'Take the wait-for graph exactly as the pins fix it: P1 waits for P2, P2 for P3, P3 for P1 — a three-ring — and P4 waits for nobody.',
      'So, start the walk at P1: mark P1 and push it on the current path, which now reads P1.',
      'Now, follow P1’s only edge to P2: P2 is unmarked, so mark it and recurse; the path reads P1 · P2.',
      'Now, follow P2’s only edge to P3: unmarked again — mark it; the path reads P1 · P2 · P3.',
      'Check the next edge: P3 → P1, and P1 is marked and on the current path, not merely finished.',
      'So, the walk closes the ring P1 → P2 → P3 → P1 — the deadlocked set is {P1, P2, P3}.',
      'Now, unwind: pop and unmark P3, then P2, then P1 — each is finished, and no later ring can pass through a finished node, because every path out of it was already walked.',
      'Hence the outer sweep reaches P4 last: marked, no outgoing edges, unmarked — it sits on no ring, and the census reads: deadlocked {P1, P2, P3}, P4 merely hungry.',
    ],
    answer: 'The walk closes P1 → P2 → P3 → P1 — deadlocked set {P1, P2, P3}; P4 waits for nobody and is only hungry.',
    figures: [
      {
        caption: 'The annotated walk — the three marks in visit order, the closing edge returning to a marked node, and P4 standing outside every ring.',
        svg: os52DfsWalkSvg(),
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The walk on the pinned ring, step by step.',
    head: ['Step', 'The walk', 'Marks on the current path', 'What it proves'],
    rows: [
      ['1', 'visit P1 — mark it', 'P1', 'the walk is inside P1’s subtree'],
      ['2', 'follow P1 → P2 — unmarked, visit', 'P1 · P2', 'the path grows'],
      ['3', 'follow P2 → P3 — unmarked, visit', 'P1 · P2 · P3', 'the path grows again'],
      ['4', 'follow P3 → P1 — P1 is on the path', 'P1 · P2 · P3', 'ring: P1 → P2 → P3 → P1'],
      ['5', 'unwind: pop P3, P2, P1 — finished', '—', 'no new ring can pass through them'],
      ['6', 'outer sweep visits P4 — no out-edges', 'P4', 'P4 sits on no ring'],
      ['7', 'verdict', '—', 'deadlocked set {P1, P2, P3}; P4 merely hungry'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'On the path is not the same as seen before',
    text: 'The walk’s mark means “on my current path”, not merely “visited”. An edge into a marked node closes a ring; an edge into a finished node — one the walk has fully explored and unmarked — is harmless. If you never unmark, the two states blur and the walk reports phantom cycles. The unmark is not bookkeeping: it is the difference between a ring and a memory.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the frozen set is exactly the ring',
    text: 'Every member of a wait-for cycle is blocked, and every wake-up it waits for would have to arrive from inside the ring — so the ring is frozen forever. A process outside every ring may wait a long time, but the releases it waits for can still come from outside: it is hungry, not deadlocked, in exactly 5.1’s sense. The walk’s verdict therefore splits the snapshot cleanly: rings convict, non-rings merely pity.',
  },
  {
    kind: 'para',
    text: 'The unmark is also why the walk never misses a real ring. The outer sweep starts a walk from every never-visited node, so if a ring exists, some walk starts inside it — and from any member, the ring’s own edges carry the walk all the way around home. Conversely, if no ring exists, every branch of every walk must eventually end — the graph is finite — and every ending node is unmarked and finished cleanly. So the walk reports a ring exactly when one exists, which is the correctness claim a diagnostician needs before trusting the tool.',
  },
  {
    kind: 'para',
    text: 'The walk’s cost is a single sweep. Each node is visited once and each edge followed at most once, so with adjacency lists the walk runs in O(V + E); with an adjacency matrix over the n process nodes it runs in O(n²). And n counts circles only — the projection already deleted the rectangles, so the walk’s input is as small as the single-instance world allows. That is the payoff chain of the whole seat: tables become a graph, the graph shrinks to circles, and the circles are swept once for rings.',
  },
]
