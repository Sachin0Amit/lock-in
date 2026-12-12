import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* SVG builder — seat 1.4 · DLD slate palette only · computed strings  */
/* ------------------------------------------------------------------ */

export function alg14ObjectsShelfSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const panels = [
    { x: 20, y: 56, title: 'PERMUTATION', trigger: 'arrangement · tour · ordering' },
    { x: 262, y: 56, title: 'SUBSET', trigger: 'cluster · committee · selection' },
    { x: 504, y: 56, title: 'TREE', trigger: 'hierarchy · taxonomy · dominance' },
    { x: 746, y: 56, title: 'GRAPH', trigger: 'network · web · relationship' },
    { x: 20, y: 252, title: 'POINTS', trigger: 'site · position · location' },
    { x: 262, y: 252, title: 'POLYGON', trigger: 'region · shape · boundary' },
    { x: 504, y: 252, title: 'STRING', trigger: 'text · characters · pattern' },
    { x: 746, y: 252, title: 'SET', trigger: 'members · unordered · distinct' },
  ]

  let s =
    `<svg viewBox="0 0 984 472" role="img" aria-label="The modeller’s shelf: eight labelled silhouettes. A permutation is two rows of ordered squares reading 1, 4, 3, 2 and 4, 3, 2, 1 — the same four integers in two different orders; a subset selects chips 1, 3 and 4 of four candidates; a tree descends from one root; a graph joins four vertices pairwise; points scatter; a polygon bounds a region; a string sequences the characters f, i, l, m; and a set holds the unordered members 3, 1 and 2." font-family="${font}">`
  s += `<rect x="20" y="14" width="944" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="492" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE MODELLER’S SHELF — EIGHT COMBINATORIAL OBJECTS</text>`
  for (const p of panels) {
    const cx = p.x + 109
    s += `<rect x="${p.x}" y="${p.y}" width="218" height="180" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
    const tw = p.title.length * 7.4 + 16
    s += `<rect x="${cx - tw / 2}" y="${p.y + 8}" width="${tw}" height="22" rx="11" fill="#1e293b"/>`
    s += `<text x="${cx}" y="${p.y + 23.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${p.title}</text>`
    s += `<text x="${cx}" y="${p.y + 166}" text-anchor="middle" font-size="12" fill="#64748b">${p.trigger}</text>`
  }
  const permRows = [
    { y: 96, cells: ['1', '4', '3', '2'] },
    { y: 148, cells: ['4', '3', '2', '1'] },
  ]
  for (const row of permRows) {
    for (let i = 0; i < 4; i++) {
      const x = 76 + i * 28
      s += `<rect x="${x}" y="${row.y}" width="22" height="22" rx="3" fill="#2563eb"/>`
      s += `<text x="${x + 11}" y="${row.y + 16}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${row.cells[i]}</text>`
    }
  }
  s += `<text x="129" y="140" text-anchor="middle" font-size="12" fill="#334155">same integers — different order</text>`
  const chipVals = ['1', '2', '3', '4']
  s += `<text x="371" y="102" text-anchor="middle" font-size="12" fill="#64748b">four candidates</text>`
  for (let i = 0; i < 4; i++) {
    const x = 318 + i * 28
    const on = i !== 1
    s += on
      ? `<rect x="${x}" y="112" width="22" height="22" rx="3" fill="#059669"/>`
      : `<rect x="${x}" y="112" width="22" height="22" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 11}" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="${on ? '#ffffff' : '#1e293b'}">${chipVals[i]}</text>`
  }
  s += `<text x="371" y="166" text-anchor="middle" font-size="12" fill="#334155">the selection {1, 3, 4}</text>`
  const treeLines = [
    [613, 100, 571, 144],
    [613, 100, 655, 144],
    [571, 144, 549, 188],
    [571, 144, 591, 188],
    [655, 144, 637, 188],
    [655, 144, 679, 188],
  ]
  for (const l of treeLines) {
    s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#7c3aed" stroke-width="1.5"/>`
  }
  s += `<circle cx="613" cy="100" r="9" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  const treeNodes = [
    [571, 144, 8],
    [655, 144, 8],
    [549, 188, 7],
    [591, 188, 7],
    [637, 188, 7],
    [679, 188, 7],
  ]
  for (const c of treeNodes) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  }
  const graphEdges = [
    [792, 108, 918, 108],
    [792, 108, 818, 186],
    [918, 108, 894, 186],
    [818, 186, 894, 186],
    [792, 108, 894, 186],
  ]
  for (const l of graphEdges) {
    s += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#334155" stroke-width="1.5"/>`
  }
  const graphNodes = [
    [792, 108],
    [918, 108],
    [818, 186],
    [894, 186],
  ]
  for (const c of graphNodes) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
  }
  const pointCloud = [
    [80, 306],
    [142, 296],
    [112, 338],
    [172, 326],
    [90, 370],
    [152, 382],
    [178, 364],
  ]
  for (const c of pointCloud) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#2563eb"/>`
  }
  s += `<path d="M 371 298 L 416 331 L 399 385 L 343 385 L 326 331 Z" fill="none" stroke="#059669" stroke-width="1.8" stroke-linejoin="round"/>`
  const polyDots = [
    [371, 298],
    [416, 331],
    [399, 385],
    [343, 385],
    [326, 331],
  ]
  for (const c of polyDots) {
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="3.5" fill="#059669"/>`
  }
  const chars = ['f', 'i', 'l', 'm']
  for (let i = 0; i < 4; i++) {
    const x = 553 + i * 32
    s += `<rect x="${x}" y="316" width="24" height="24" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<text x="${x + 12}" y="333" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${chars[i]}</text>`
  }
  s += `<text x="613" y="368" text-anchor="middle" font-size="12" fill="#334155">a sequence of characters</text>`
  s += `<rect x="783" y="300" width="144" height="90" rx="20" fill="none" stroke="#334155" stroke-width="1.6"/>`
  s += `<text x="820" y="342" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">3</text>`
  s += `<text x="890" y="334" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">1</text>`
  s += `<text x="852" y="378" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">2</text>`
  s += `<rect x="20" y="238" width="944" height="6" rx="3" fill="#334155"/>`
  s += `<rect x="20" y="438" width="944" height="6" rx="3" fill="#334155"/>`
  s += `<text x="492" y="462" text-anchor="middle" font-size="12.5" fill="#64748b">choosing the object is the modelling decision — each panel’s footnote words are the story signals</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* First third — the modelling discipline and the objects census       */
/* ------------------------------------------------------------------ */

export const blocks14a: Block[] = [
  { kind: 'heading', text: 'The algorithm is the easy part' },

  {
    kind: 'para',
    text: 'This chapter has been assembling its tools in public view. Seat 1.1 defined the algorithm — a well-defined computational procedure that takes input and produces output — and priced two shelf hunts against each other. Seat 1.2 disciplined the designer: loop invariants, induction, contradiction, and the small counterexample that humbles a plausible rule. Seat 1.3 made stories computable with the four approaches of computational thinking — decompose, recognise patterns, abstract, design the steps. Every one of those lessons leaned on the same quiet assumption: that the problem had already been phrased in the machine’s terms. This seat owns the moment before the assumption. Before an algorithm can be designed, let alone proved correct, a story must be turned into a structure — and that turn is a craft with a name, a shelf and a method.',
  },
  {
    kind: 'para',
    text: 'The name is modelling, and its classic statement belongs to Steven Skiena’s Algorithm Design Manual. Modelling, so stated, is the art of formulating an application in terms of precisely described, well-understood problems — and the payoff can be total: a model built well enough can eliminate the need to design or even implement an algorithm, because relating your application to what has been done before is itself most of the solution. The economy behind that claim is simple once it is seen. Thousands of problems have already been formulated, analysed and solved by the community, and the algorithms literature is a vast catalogue of answered questions. But the catalogue is not organised by costume. It is organised by structure — and your application arrives in costume.',
  },
  {
    kind: 'para',
    text: 'Real applications involve real-world objects. You might be routing traffic through a network, scheduling classrooms across a college week, or searching for patterns in a corporate database — three honest jobs, and not one of them appears in any index. The algorithms themselves are written against rigorously defined abstract structures: permutations, subsets, graphs, sets, and their kin. Skiena’s dry example is the widget problem: no catalogue carries a widget chapter, because nobody else’s widget farm ever phrased its optimisation the way yours did. To learn what is already known, you must first reformulate your widget question as a question about common structures. That reformulation is the modelling, and this lesson is its drill.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Modelling — the definition',
    text: 'Modelling is the craft of formulating an application in terms of precisely described, well-understood problems — choosing the abstract structure whose known algorithms answer your story. The banked verdict from Skiena: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. The algorithm, very often, is the easy part; the model is the work.',
  },
  {
    kind: 'para',
    text: 'Seat 1.3 is the harness this seat wears. Pattern recognition, you will recall, looks in two directions: inward at the repetition among your own subproblems, and outward at problems already solved — and the outward look is modelling in miniature, because a shape met on a solved problem can be worn again only if someone sees that the fresh story wears it. Abstraction is the modelling move’s instrument: it strips a story down to the data the question actually reads. What seat 1.3 performed on one roster, this lesson performs on three whole stories — films, enrollments and a delivery round — and the carrying of each from a planner’s sentence to a shelf structure will be the visible, checkable work.',
  },
  {
    kind: 'para',
    text: 'The craft has small print too — modelling reduces an application to one of a small number of existing problems, which is an inherently constraining act, and the classic failure is not a wrong object but a premature claim that “our scheduling is special”. That print is read in full at this lesson’s close; the shelf comes first.',
  },

  { kind: 'heading', text: 'The modeller’s shelf: eight combinatorial objects' },

  {
    kind: 'para',
    text: 'Odds are very good that someone has already stumbled upon your algorithmic problem — perhaps in a costume so different that neither of you noticed. The film festival below is a college projector on a hostel evening; the same object rules a broadcasting schedule, a printer’s job queue and a factory’s cutting plan. So the modeller keeps a shelf: the short list of standard structures about which the literature already knows the problems, the rules and the prices. Eight objects fill it. Each has a one-line essence, and each announces itself in stories by its own words — the trigger words a sentence uses when it is secretly wearing that object. Learn the objects with their triggers, and a problem statement begins to sound like a structure: tour fires permutation, committee fires subset, clash fires graph. The examination boards drill exactly this detector — a described scenario, a named object, one mark — and a mis-fire buries every later hour of design, because the wrong object selects the wrong family of rules, and the wrong rules answer a question nobody asked.',
  },
  {
    kind: 'table',
    caption: 'The combinatorial-objects census — the modeller’s shelf.',
    head: ['object', 'what it is', 'story words that signal it'],
    rows: [
      ['permutation', 'an arrangement — an ordering of items', 'arrangement · tour · ordering · sequence'],
      ['subset', 'a selection — order does not matter', 'cluster · committee · group · selection'],
      ['tree', 'a hierarchy between items', 'hierarchy · dominance · ancestor · taxonomy'],
      ['graph', 'relations between arbitrary pairs of items', 'network · circuit · web · relationship'],
      ['points', 'positions in some geometric space', 'site · position · location · record'],
      ['polygon', 'a region bounded by straight sides', 'shape · region · configuration · boundary'],
      ['string', 'a sequence of characters', 'text · characters · pattern · label'],
      ['set', 'members — unordered, all distinct', 'members · distinct · unordered'],
    ],
  },
  {
    kind: 'para',
    text: 'Permutations and subsets sit at the shelf’s front because they answer the two questions every selection story asks. A permutation is an arrangement — an ordering of items in which the order is the object: {1,4,3,2} and {4,3,2,1} are two distinct permutations of the same four integers, and swapping any two positions makes a new answer. A subset is a selection in which order does not matter: {1,3,4} and {4,3,1} are one and the same subset, while {1,3,4} and {2} are two different subsets of the same four integers. When the story wants an arrangement, a tour, an ordering or a sequence — the courier’s day, below — it wears a permutation. When it wants a cluster, a committee, a group or a selection — the film slate, below — it wears a subset.',
  },
  {
    kind: 'para',
    text: 'Graphs and trees model how things relate, and they are not interchangeable. A graph is a set of vertices — the things — together with a set of edges, each edge joining a pair of vertices: the structure of pairwise relations. A road network is the canonical picture, towns as vertices and roads as edges, and the courier city of seat 1.2 wore exactly that shape. When a story speaks of a network, a circuit, a web or a relationship, the graph is the object — and this lesson’s exam timetable is the canonical case, because a clash is precisely a pairwise fact: two subjects, one shared student, one edge. A tree is the graph’s disciplined cousin — connected, with no cycles, one root — and it captures hierarchy: ancestors above descendants, a family tree, a file system. Dominance, taxonomy, ancestor and descendant are its words.',
  },
  {
    kind: 'para',
    text: 'The geometric pair and the textual pair close the shelf. Points fix positions in some geometric space: every stop on the courier’s grid is a point — the depot T1 sits at (0,0) and the first bottom-row stop B1 at (4,3) — and sites, positions, locations and records are its words. A polygon is a region bounded by straight sides: shapes, regions, configurations, boundaries; the census below will pin its smallest genuine case as the triangle. A string is a sequence of characters: every film title in the festival — Ashfall, Blue Umbrella, Crimson Tide — is a string, and text, characters, patterns and labels are its words. A set, last, is the members-only object — unordered, all distinct, no arrangement implied: the four subjects of the exam story form a set before any student forces a single edge between them.',
  },
  {
    kind: 'figure',
    caption:
      'The modeller’s shelf: eight labelled silhouettes. A permutation is its order — the two rows read {1,4,3,2} and {4,3,2,1}, the same four integers in two different arrangements. A subset selects — chips 1, 3 and 4 are in, order immaterial. A tree descends from a single root; a graph joins four vertices pairwise; points scatter; a polygon bounds; a string sequences its characters; a set holds its members unordered. Each panel’s footnote words are the trigger words that announce the object in a story.',
    svg: alg14ObjectsShelfSvg(),
  },
  {
    kind: 'para',
    text: 'Read the shelf once left to right, top to bottom, and then read it again as a decision, because choosing the object is the modelling decision. Each object arrives with a family of known problems and known rules, so the choice decides three things at once: which rules you may lawfully use, which facts become visible, and how large the search itself must be. The same story often admits several objects, and the craft is to ask which one the question actually reads: the courier’s day is a permutation of stops and, simultaneously, a cloud of points with road distances; the festival is a set of intervals on a line and, if you insist on suffering, a sequence of titles. Skiena’s caution is the shelf’s small print: certain problems can be modelled in several different ways, some much better than others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The shelf decides the price before the algorithm is chosen',
    text: 'A subset of intervals on a line admits a one-sweep rule; a permutation of fifty stops prices the answer space beyond any machine. The modeller who names the object correctly has, in that single act, learned how hard the problem is — before a line of pseudocode exists. That is the sense of the banked verdict: modelling is the most important single step towards a solution, because every later step inherits its difficulty from the model, not from the code.',
  },
  {
    kind: 'para',
    text: 'One property turns this shelf from a list into a working tool: every object on it is recursive — a big one is built from smaller things of exactly the same type, the way a house is a set of rooms and removing a room leaves a house behind. Seat 1.2 met recursion as induction turned inward — a function that calls itself on a smaller instance — and it named the law that matters here: every recursive description needs both decomposition rules, which say how a big object breaks into smaller same-type objects, and basis cases, the smallest objects at which the breaking stops. The shelf supplies both, for all eight objects, and the supply is short enough to see whole:',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Permutation — delete the first element: {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} remains — a permutation of the surviving three integers.',
      'Subset — delete the largest member if present: {1,3,4} drops its 4 and becomes {1,3}, a subset of the smaller base.',
      'Tree — delete the root and a collection of smaller trees remains; delete a leaf and a slightly smaller tree remains.',
      'Graph — delete any vertex and a smaller graph remains; or split the vertices into two groups and cut the edges that span them: two smaller graphs and a handful of broken edges.',
      'Points — draw a line that separates the cloud into two smaller clouds.',
      'Polygon — insert a chord between two non-adjacent vertices and the region splits into two smaller polygons.',
      'String — delete the first character and a shorter string remains.',
      'Set — delete a member and a smaller set remains.',
    ],
  },
  {
    kind: 'para',
    text: 'The basis cases are pinned by the census. Permutations and subsets of zero things look like the empty set — there is exactly one way to arrange nothing, and one way to select nothing. The smallest interesting tree or graph is a single vertex; the smallest point cloud is a single point. Polygons are the tricky ones: the smallest genuine simple polygon is a triangle, because two sides cannot enclose a region. And the empty string has zero characters. Whether a basis case holds zero objects or one is a question of taste and convenience rather than principle — what is never optional is having one, and knowing precisely where the decomposition stops.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No basis case, no description',
    text: 'A recursive description without a basis case is not a description; it is an infinite regress. Every decomposition rule on the shelf must be paired with the smallest object it cannot shrink, or the recursion never lands — seat 1.2’s law, furnished by the census: permutations and subsets of nothing are the empty set, a single vertex is the smallest tree or graph, a triangle is the smallest polygon, the empty string has zero characters.',
  },
  {
    kind: 'para',
    text: 'The recursive view earns its place twice over. It makes the objects material rather than vocabulary — things that can be held, split and counted — which is exactly how chapter 3’s divide-and-conquer designs will treat them: a decomposition rule executed as an algorithm. And it has one immediate job here: the count that closes this lesson’s third story — the courier’s — is a recursive fact about the permutation object, the same multiplication chain whose basis sits at the empty set. Three stories now arrive, each told twice — first as the teller tells it, then as the modeller re-tells it — and each closes by naming its object and reading what the naming forced: a four-film afternoon, a three-slot exam week, a 120-ordering delivery day.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Modelling',
        def: 'The craft of formulating an application in terms of precisely described, well-understood problems; the turn from a story to a shelf structure whose known algorithms answer it.',
      },
      {
        term: 'Combinatorial object',
        def: 'One of the eight standard structures on the modeller’s shelf — permutation, subset, tree, graph, points, polygon, string, set — about which the literature already knows the problems and the rules.',
      },
      {
        term: 'Trigger words',
        def: 'The story words that signal an object: arrangement and tour fire permutation; committee and selection fire subset; network and relationship fire graph; hierarchy fires tree; text and characters fire string.',
      },
      {
        term: 'Decomposition rule',
        def: 'The recursive move that shrinks an object to a smaller object of the same type: delete a permutation’s first element, a graph’s vertex, a string’s first character, a subset’s largest member.',
      },
      {
        term: 'Basis case',
        def: 'The smallest object at which decomposition stops — the empty set for permutations and subsets of nothing, a single vertex for tree and graph, a triangle for polygon, the empty string for text.',
      },
    ],
  },
]
