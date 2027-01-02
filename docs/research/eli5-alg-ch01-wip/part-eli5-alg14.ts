
// ---------------------------------------------------------------------------
// seat 14 part part-alg14-a.ts
// ---------------------------------------------------------------------------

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
    const tw = p.title.length * 9.2 + 18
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
    text: 'Picture a Saturday morning at home. You want pancakes. The recipe book does not file your wish under “Saturday”. It files it under pancakes — because that is what the wish really is. This chapter has been assembling its tools in public view. Seat 1.1 defined the algorithm — a well-defined computational procedure that takes input and produces output — and priced two shelf hunts against each other. Seat 1.2 disciplined the designer: loop invariants, induction, contradiction, and the small counterexample that humbles a plausible rule. Seat 1.3 made stories computable with the four approaches of computational thinking — decompose, recognise patterns, abstract, design the steps. Every one of those lessons leaned on the same quiet assumption. The problem had already been phrased in the machine’s terms. This seat owns the moment before that assumption. Before an algorithm can be designed, let alone proved correct, a story must be turned into a structure. And that turn is a craft with a name, a shelf and a method. Keep that little pancake scene in your pocket. This whole seat is about it.',
  },
  {
    kind: 'para',
    text: 'That name is **modelling** — saying your story in the words of problems that are already solved. Its classic statement belongs to Steven Skiena’s Algorithm Design Manual. Modelling, so stated, is the art of formulating an application in terms of precisely described, well-understood problems. The payoff can be total. A model built well enough can eliminate the need to design or even implement an algorithm, because relating your application to what has been done before is itself most of the solution. Why does the claim hold? Thousands of problems have already been formulated, analysed and solved by the community. The algorithms literature is a vast catalogue of answered questions. But the catalogue is not organised by costume. It is organised by structure — and your application arrives in costume.',
  },
  {
    kind: 'para',
    text: 'Real applications involve real-world objects. You might be routing traffic through a network, scheduling classrooms across a college week, or searching for patterns in a corporate database. Three honest jobs — and not one of them appears in any index. The algorithms themselves are written against rigorously defined abstract structures: **permutations** (orderings), **subsets** (selections), **graphs** (things joined by links), **sets** (plain memberships), and their kin. Skiena’s dry example is the **widget problem** — a made-up product nobody else sells. No catalogue carries a widget chapter, because nobody else’s widget farm ever phrased its optimisation the way yours did. To learn what is already known, you must first reformulate your widget question as a question about common structures. That reformulation is the modelling. This lesson is its drill.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Modelling — the definition',
    text: 'Modelling is the craft of formulating an application in terms of precisely described, well-understood problems — choosing the abstract structure whose known algorithms answer your story. In five-year-old words: it is matching your story to a problem that has already been solved, the way you match a puzzle piece to the shape printed on the box lid — right shape, right rules, done. The banked verdict from Skiena: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. The algorithm, very often, is the easy part. The model is the work.',
  },
  {
    kind: 'para',
    text: 'Seat 1.3 is the harness this seat wears. Pattern recognition, you will recall, looks in two directions. It looks inward at the repetition among your own subproblems. And it looks outward at problems already solved — which is modelling in miniature, because a shape met on a solved problem can be worn again only if someone sees that the fresh story wears it. Abstraction is the modelling move’s instrument: it strips a story down to the data the question actually reads. What seat 1.3 performed on one roster, this lesson performs on three whole stories — films, enrollments and a delivery round. Each will be carried from a planner’s sentence to a shelf structure, and the carrying is the visible, checkable work.',
  },
  {
    kind: 'para',
    text: 'The craft has small print too. Modelling reduces an application to one of a small number of existing problems, which is an inherently constraining act. The classic failure is not a wrong object. It is a premature claim that “our scheduling is special”. That print is read in full at this lesson’s close. The shelf comes first.',
  },

  { kind: 'heading', text: 'The modeller’s shelf: eight combinatorial objects' },

  {
    kind: 'para',
    text: 'Someone has very likely met your problem already. Odds are very good that someone has already stumbled upon your algorithmic problem — perhaps in a costume so different that neither of you noticed. The film festival below is a college projector on a hostel evening. The same object rules a broadcasting schedule, a printer’s job queue and a factory’s cutting plan. So the modeller keeps a shelf. How do you spot which object a story wears? You listen for its words. The shelf is the short list of standard structures about which the literature already knows the problems, the rules and the prices. Eight objects fill it. Each is a **combinatorial object** — one of a few standard shapes that any story can be pressed into. Each has a one-line essence. And each announces itself in stories by its own words — the **trigger words** a sentence uses when it is secretly wearing that object. Learn the objects with their triggers, and a problem statement begins to sound like a structure. Tour fires permutation. Committee fires subset. Clash fires graph. The examination boards drill exactly this detector — a described scenario, a named object, one mark. A mis-fire buries every later hour of design. The wrong object selects the wrong family of rules. And the wrong rules answer a question nobody asked.',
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
    text: 'Permutations and subsets sit at the shelf’s front, because they answer the two questions every selection story asks. A permutation is an arrangement — an ordering of items in which the order is the object. {1,4,3,2} and {4,3,2,1} are two distinct permutations of the same four integers. Swap any two positions, and you have written a new answer. A subset is a selection in which order does not matter. {1,3,4} and {4,3,1} are one and the same subset. But {1,3,4} and {2} are two different subsets of the same four integers. When the story wants an arrangement, a tour, an ordering or a sequence — the courier’s day, below — it wears a permutation. When it wants a cluster, a committee, a group or a selection — the film slate, below — it wears a subset.',
  },
  {
    kind: 'para',
    text: 'Graphs and trees model how things relate, and they are not interchangeable. A graph is a set of **vertices** — the things — together with a set of **edges**, each edge joining a pair of vertices. That is the structure of pairwise relations. A road network is the canonical picture: towns as vertices, roads as edges. The courier city of seat 1.2 wore exactly that shape. When a story speaks of a network, a circuit, a web or a relationship, the graph is the object. This lesson’s exam timetable is the canonical case, because a clash is precisely a pairwise fact: two subjects, one shared student, one edge. A **tree** is the graph’s disciplined cousin — connected, with no cycles, one root. It captures hierarchy: ancestors above descendants, a family tree, a file system. Dominance, taxonomy, ancestor and descendant are its words.',
  },
  {
    kind: 'para',
    text: 'The geometric pair and the textual pair close the shelf. **Points** fix positions in some geometric space — like dots on a map, each sitting in its own place. Every stop on the courier’s grid is a point: the depot T1 sits at (0,0) and the first bottom-row stop B1 at (4,3). Sites, positions, locations and records are its words. A **polygon** is a region bounded by straight sides — think of a cardboard fort’s flat wall. Shapes, regions, configurations and boundaries are its words. The census below will pin its smallest genuine case as the triangle. A **string** is a sequence of characters — letters lined up in a row, like beads on a thread. Every film title in the festival — Ashfall, Blue Umbrella, Crimson Tide — is a string. Text, characters, patterns and labels are its words. A set, last, is the members-only object — unordered, all distinct, no arrangement implied. The four subjects of the exam story form a set before any student forces a single edge between them.',
  },
  {
    kind: 'figure',
    caption:
      'The modeller’s shelf, drawn: eight labelled silhouettes. A permutation is its order — the two rows read {1,4,3,2} and {4,3,2,1}, the same four integers in two different arrangements. A subset selects — chips 1, 3 and 4 are in, and the order is immaterial. A tree descends from a single root. A graph joins four vertices pairwise. Points scatter. A polygon bounds a region. A string sequences its characters. A set holds its members, unordered. Each panel’s footnote words are the trigger words that announce the object in a story.',
    svg: alg14ObjectsShelfSvg(),
  },
  {
    kind: 'para',
    text: 'How does the shelf turn into a decision? You read it twice. Read the shelf once, left to right and top to bottom. Then read it again as a decision — because choosing the object is the modelling decision. Each object arrives with a family of known problems and known rules. So the choice decides three things at once: which rules you may lawfully use, which facts become visible, and how large the search itself must be. The same story often admits several objects. The craft is to ask which one the question actually reads. The courier’s day is a permutation of stops and, at the same time, a cloud of points with road distances. The festival is a set of **intervals** on a line — start-to-end stretches — and, if you insist on suffering, a sequence of titles. Skiena’s caution is the shelf’s small print: certain problems can be modelled in several different ways, some much better than others.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The shelf decides the price before the algorithm is chosen',
    text: 'In five-year-old words: picking the shelf box is picking the price. A subset of intervals on a line admits a one-sweep rule. A permutation of fifty stops prices the answer space beyond any machine. The modeller who names the object correctly has, in that single act, learned how hard the problem is — before a line of pseudocode exists. That is the sense of the banked verdict: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. Every later step inherits its difficulty from the model, not from the code.',
  },
  {
    kind: 'para',
    text: 'One property turns this shelf from a list into a working tool. Every object on it is **recursive** — a big one is built from smaller things of exactly the same type. A house is a set of rooms; take one room away, and what is left is still a house. Seat 1.2 met recursion as induction turned inward — a function that calls itself on a smaller instance. And it named the law that matters here. Every recursive description needs both **decomposition rules**, which say how a big object breaks into smaller same-type objects, and **basis cases**, the smallest objects at which the breaking stops. The shelf supplies both, for all eight objects, and the supply is short enough to see whole:',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Permutation — delete the first element. {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} remains — a permutation of the surviving three integers.',
      'Subset — delete the largest member if present. {1,3,4} drops its 4 and becomes {1,3}, a subset of the smaller base.',
      'Tree — delete the root, and a collection of smaller trees remains. Delete a leaf, and a slightly smaller tree remains.',
      'Graph — delete any vertex, and a smaller graph remains. Or split the vertices into two groups and cut the edges that span them: two smaller graphs and a handful of broken edges.',
      'Points — draw a line that separates the cloud into two smaller clouds.',
      'Polygon — insert a chord between two non-adjacent vertices, and the region splits into two smaller polygons.',
      'String — delete the first character, and a shorter string remains.',
      'Set — delete a member, and a smaller set remains.',
    ],
  },
  {
    kind: 'para',
    text: 'The census pins the basis cases. Permutations and subsets of zero things look like the empty set — there is exactly one way to arrange nothing, and one way to select nothing. The smallest interesting tree or graph is a single vertex. The smallest point cloud is a single point. Polygons are the tricky ones: the smallest genuine simple polygon is a triangle, because two sides cannot enclose a region. And the empty string has zero characters. Whether a basis case holds zero objects or one is a question of taste and convenience, not principle. What is never optional is having one — and knowing precisely where the decomposition stops.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'No basis case, no description',
    text: 'A recursive description without a basis case is not a description. It is an infinite regress — a story that never lands. In five-year-old words: every breaking game needs a smallest piece, or it never stops. Every decomposition rule on the shelf must be paired with the smallest object it cannot shrink. Otherwise the recursion never stops falling. Seat 1.2’s law, furnished by the census: permutations and subsets of nothing are the empty set; a single vertex is the smallest tree or graph; a triangle is the smallest polygon; the empty string has zero characters.',
  },
  {
    kind: 'para',
    text: 'The recursive view earns its place twice over. First, it makes the objects material rather than vocabulary — things you can hold, split and count. That is exactly how chapter 3’s divide-and-conquer designs will treat them: a decomposition rule executed as an algorithm. Second, it has one immediate job here. The count that closes this lesson’s third story — the courier’s — is a recursive fact about the permutation object, the same multiplication chain whose basis sits at the empty set. That is the quiet trick of this shelf: big things are little things, arranged. Three stories now arrive, each told twice — first as the teller tells it, then as the modeller re-tells it. Each closes by naming its object and reading what the naming forced: a four-film afternoon, a three-slot exam week, a 120-ordering delivery day.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Modelling',
        def: 'The craft of formulating an application in terms of precisely described, well-understood problems. It is the turn from a story to a shelf structure whose known algorithms answer it.',
      },
      {
        term: 'Combinatorial object',
        def: 'One of the eight standard structures on the modeller’s shelf — permutation, subset, tree, graph, points, polygon, string, set. The literature already knows these objects’ problems and their rules.',
      },
      {
        term: 'Trigger words',
        def: 'The story words that signal an object: arrangement and tour fire permutation; committee and selection fire subset; network and relationship fire graph; hierarchy fires tree; text and characters fire string.',
      },
      {
        term: 'Decomposition rule',
        def: 'The recursive move that shrinks an object to a smaller object of the same type: delete a permutation’s first element, a graph’s vertex, a string’s first character, or a subset’s largest member.',
      },
      {
        term: 'Basis case',
        def: 'The smallest object at which decomposition stops — the empty set for permutations and subsets of nothing, a single vertex for tree and graph, a triangle for polygon, the empty string for text.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-alg14-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg14TimelineStripSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const films = [
    { name: 'Ashfall (1–4)', s: 1, e: 4, pick: 0 },
    { name: 'Blue Umbrella (3–5)', s: 3, e: 5, pick: 2 },
    { name: 'Crimson Tide (0–2)', s: 0, e: 2, pick: 1 },
    { name: 'Dune Sea (5–7)', s: 5, e: 7, pick: 3 },
    { name: 'Echo Park (4–6)', s: 4, e: 6, pick: 0 },
    { name: 'Frost Line (6–9)', s: 6, e: 9, pick: 0 },
    { name: 'Granite Peak (2–8)', s: 2, e: 8, pick: 0 },
    { name: 'High Tide (8–10)', s: 8, e: 10, pick: 4 },
  ]
  const x = (h: number) => 170 + h * 68

  let s =
    `<svg viewBox="0 0 940 456" role="img" aria-label="The film timeline: eight films as bars on the 0-to-10 hour line — Ashfall 1 to 4, Blue Umbrella 3 to 5, Crimson Tide 0 to 2, Dune Sea 5 to 7, Echo Park 4 to 6, Frost Line 6 to 9, Granite Peak 2 to 8, High Tide 8 to 10 — with the four picks filled and numbered: Crimson Tide, Blue Umbrella, Dune Sea and High Tide." font-family="${font}">`
  s += `<rect x="20" y="14" width="900" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="470" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE FESTIVAL TIMELINE — eight films on the 0-to-10 hour line</text>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="64" x2="${x(h)}" y2="360" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>`
  }
  films.forEach((f, i) => {
    const y = 72 + i * 38
    s += `<text x="36" y="${y + 13.5}" font-size="12.5" font-weight="${f.pick ? '700' : '400'}" fill="#1e293b">${f.name}</text>`
    s += f.pick
      ? `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#059669"/>`
      : `<rect x="${x(f.s)}" y="${y}" width="${(f.e - f.s) * 68}" height="18" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    if (f.pick) {
      s += `<rect x="856" y="${y}" width="52" height="18" rx="9" fill="#059669"/>`
      s += `<text x="882" y="${y + 13}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">PICK ${f.pick}</text>`
    }
  })
  s += `<line x1="${x(0)}" y1="372" x2="${x(10)}" y2="372" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="372" x2="${x(h)}" y2="378" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="876" y="394" font-size="12" fill="#64748b">hour</text>`
  s += `<text x="470" y="416" text-anchor="middle" font-size="12" fill="#64748b">the picks chain along the line — each starts at or after the last end: the screen frees at 2, then 5, then 7, then 10</text>`
  s += `<text x="470" y="438" text-anchor="middle" font-size="12" fill="#64748b">Blue Umbrella ends at 5 exactly as Dune Sea begins — back-to-back is legal; Granite Peak, 6 hours, blocks four films at once</text>`
  s += '</svg>'
  return s
}

export function alg14ClashGraphSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const B: [number, number] = [250, 140]
  const C: [number, number] = [510, 140]
  const M: [number, number] = [250, 330]
  const P: [number, number] = [510, 330]
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const VR = 38
  const seg = (A: [number, number], Z: [number, number], stroke: string, sw: number, dash = false): string => {
    const d = Math.hypot(Z[0] - A[0], Z[1] - A[1])
    const ux = (Z[0] - A[0]) / d
    const uy = (Z[1] - A[1]) / d
    return `<line x1="${A[0] + ux * VR}" y1="${A[1] + uy * VR}" x2="${Z[0] - ux * VR}" y2="${Z[1] - uy * VR}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ''}/>`
  }
  const pull = (V: [number, number], G: [number, number]): string => {
    const d = Math.hypot(G[0] - V[0], G[1] - V[1])
    const ux = (G[0] - V[0]) / d
    const uy = (G[1] - V[1]) / d
    return `${V[0] + ux * VR},${V[1] + uy * VR}`
  }
  const G1: [number, number] = [(B[0] + C[0] + M[0]) / 3, (B[1] + C[1] + M[1]) / 3]
  const G2: [number, number] = [(B[0] + C[0] + P[0]) / 3, (B[1] + C[1] + P[1]) / 3]

  let s =
    `<svg viewBox="0 0 760 424" role="img" aria-label="The exam-clash graph: four subject vertices — Biology, Chemistry, Maths, Physics — joined by five student edges: Ada on Biology-Chemistry, Ben on Biology-Maths, Chen on Biology-Physics, Devi on Chemistry-Maths and Eshwar on Chemistry-Physics. Two shaded triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — force three colours, so the graph is not 2-colourable; the missing Maths-Physics edge is dashed, and the slot chips read Biology slot 1, Chemistry slot 2, Maths and Physics slot 3." font-family="${font}">`
  s += `<rect x="20" y="14" width="720" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="380" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE CLASH GRAPH — four subjects, five students as edges</text>`
  s += `<polygon points="${pull(B, G1)} ${pull(C, G1)} ${pull(M, G1)}" fill="#059669" fill-opacity="0.12"/>`
  s += `<polygon points="${pull(B, G2)} ${pull(C, G2)} ${pull(P, G2)}" fill="#7c3aed" fill-opacity="0.12"/>`
  s += seg(B, M, '#059669', 1.8)
  s += seg(C, M, '#059669', 1.8)
  s += seg(B, P, '#7c3aed', 1.8)
  s += seg(C, P, '#7c3aed', 1.8)
  s += seg(M, P, '#94a3b8', 1.4, true)
  s += seg(B, C, '#1e293b', 2)
  s += `<text x="380" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>Ada</text>`
  s += `<text x="238" y="239" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Ben</text>`
  s += `<text x="416" y="264" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Chen</text>`
  s += `<text x="344" y="264" text-anchor="end" font-size="12" font-weight="700" fill="#059669" ${halo}>Devi</text>`
  s += `<text x="522" y="239" text-anchor="start" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>Eshwar</text>`
  s += `<text x="310" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#059669" ${halo}>triangle 1</text>`
  s += `<text x="450" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>triangle 2</text>`
  const vertices = [
    { c: B, t: 'Biology' },
    { c: C, t: 'Chemistry' },
    { c: M, t: 'Maths' },
    { c: P, t: 'Physics' },
  ]
  for (const v of vertices) {
    s += `<circle cx="${v.c[0]}" cy="${v.c[1]}" r="38" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>`
    s += `<text x="${v.c[0]}" y="${v.c[1] + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">${v.t}</text>`
  }
  s += `<text x="380" y="356" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>no edge — no student takes both</text>`
  const chips = [
    { x: 250, y: 72, t: 'SLOT 1' },
    { x: 510, y: 72, t: 'SLOT 2' },
    { x: 250, y: 374, t: 'SLOT 3' },
    { x: 510, y: 374, t: 'SLOT 3' },
  ]
  for (const ch of chips) {
    s += `<rect x="${ch.x - 30}" y="${ch.y}" width="60" height="19" rx="9.5" fill="#2563eb"/>`
    s += `<text x="${ch.x}" y="${ch.y + 13.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${ch.t}</text>`
  }
  s += `<text x="380" y="410" text-anchor="middle" font-size="12.5" fill="#1e293b">a triangle cannot wear two colours — three slots forced; the missing edge lets Maths and Physics share slot 3</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Middle third — the film festival and the exam timetable             */
/* ------------------------------------------------------------------ */

export const blocks14b: Block[] = [
  { kind: 'heading', text: 'Story one — the film festival: intervals on a line' },

  {
    kind: 'para',
    text: 'The first story arrives the way real ones do: over tea, in the teller’s own words, with no object in sight. Here is the scene. A hostel is running a one-day festival on its single projector screen. The screen is open from hour 0 to hour 10. Eight films are shortlisted. Each is fixed on the clock — it starts on a whole hour and ends on a whole hour. The programmer’s friend wants to watch as many of the eight as she can. She may not watch two at once: the moment one film is still running, the next is a clash. Here is the shortlist, exactly as she reads it out. Ashfall from 1 to 4. Blue Umbrella from 3 to 5. Crimson Tide from 0 to 2. Dune Sea from 5 to 7. Echo Park from 4 to 6. Frost Line from 6 to 9. Granite Peak from 2 to 8. High Tide from 8 to 10. Her question, verbatim: “what is the biggest set of films I can watch?”',
  },
  {
    kind: 'table',
    caption: 'The festival as the programmer listed it — eight films on the 0-to-10 hour line. The length column is the end hour minus the start.',
    head: ['film', 'start', 'end', 'hours long'],
    rows: [
      ['Ashfall', '1', '4', '3'],
      ['Blue Umbrella', '3', '5', '2'],
      ['Crimson Tide', '0', '2', '2'],
      ['Dune Sea', '5', '7', '2'],
      ['Echo Park', '4', '6', '2'],
      ['Frost Line', '6', '9', '3'],
      ['Granite Peak', '2', '8', '6'],
      ['High Tide', '8', '10', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'Watch the seat 1.3 pass run on this story, because every part of it will be visible. You already own every tool it uses. What does the question read? Each film’s start and each film’s end — the two numbers that decide every clash — and nothing else. Not the director. Not the language. Not which friend has already seen half the list. Abstraction strips each film to a pair of hours. And a pair of hours on the day’s clock is an interval on a line — a start, an end, and the stretch between. What does the question ask for? “The biggest set” — a selection in which order does not matter, and the trigger word set fires on the shelf. The festival, modelled: choose the largest subset of non-overlapping intervals from the eight. The literature knows this object as **interval scheduling**. A story about a projector has become a question about a shelf object — and shelf objects come with rules.',
  },
  {
    kind: 'para',
    text: 'Because the object is known, a first rule is cheap to guess at — and the cheap guess here is a classic trap. The reasoning runs: the longest films are the centrepieces. Book the epic first, and fit the rest around it. Call it **longest-film-first**, stated as a sweep: sort the films by length, longest first, and take each film that can follow the last one taken. The sweep opens with Granite Peak — 6 hours, hour 2 to hour 8, the longest film by a factor of two. From that moment the screen is promised until hour 8. A sweep that has committed never looks back: every later film that starts before hour 8 is refused. Ashfall, Blue Umbrella, Crimson Tide, Dune Sea, Echo Park and Frost Line fall in a row — six refusals. High Tide, which starts exactly at 8, alone closes the day. The tally: 2 films of 8. The 6-hour epic ate the afternoon whole, and the trap rule has no way to notice. Seat 1.2’s discipline applies verbatim: a plausible rule deserves a small counterexample before it deserves your afternoon. This festival is one.',
  },
  {
    kind: 'para',
    text: 'The disciplined rule for this object is **earliest-end-first**: sort the films by the hour they end, sweep down that order, and take a film exactly when it starts at or after the end of the last film taken. Back-to-back is legal, because the projector needs no gap. The rule looks almost too weak to work. It never reads a film’s length at all. On this festival it picks 4 of the 8 films — double the trap’s count. Give the weak rule a chance; it will surprise you. And chapter 8 will prove, by the exchange argument, that no rule can do better on any festival of this shape. That proof is a named debt, not an unpaid one. This lesson’s job is the walk and the audit, which Illustration 1 now performs on the real eight films.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The festival picked — the earliest-end sweep',
    steps: [
      'Take the eight films sorted by end hour: Crimson Tide (0,2), Ashfall (1,4), Blue Umbrella (3,5), Echo Park (4,6), Dune Sea (5,7), Granite Peak (2,8), Frost Line (6,9), High Tide (8,10).',
      'So, open the slate with Crimson Tide — it ends first, at hour 2 — and the screen is next free at hour 2.',
      'Now, Ashfall starts at 1, before 2 — refused. Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at hour 5.',
      'Check the middle: Echo Park starts at 4, before 5 — refused. Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
      'Check the long tail: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused. High Tide starts at 8, at or after 7 — taken.',
      'Hence the slate closes at four films — Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s 2.',
    ],
    answer: 'The earliest-end-first rule picks Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of the 8 films.',
  },
  {
    kind: 'algorithm',
    title: 'The earliest-end sweep — the interval object’s rule',
    lines: [
      { code: 'EARLIEST-END-FIRST(F)', note: 'F holds the eight films, each a pair (start, end) of hours.' },
      { code: 'sort F by end hour, earliest first', note: 'the sweep’s order: the film that frees the screen soonest is considered first.' },
      { code: 'slate = the empty list' },
      { code: 'lastEnd = 0', note: 'the screen opens at hour 0.' },
      { code: 'for each film f in the sorted F', note: 'the sweep — one pass, never looking back.' },
      { code: '    if f.start ≥ lastEnd then', note: 'back-to-back is legal: starting exactly at lastEnd passes.' },
      { code: '        append f to slate', note: 'the take.' },
      { code: '        lastEnd = f.end', note: 'the screen is next free at f.end.' },
      { code: 'return slate', note: 'the engine’s census on this festival: 4 of 8 — Crimson Tide, Blue Umbrella, Dune Sea, High Tide.' },
    ],
    note: 'A skeleton in the chapter’s working style. Seat 1.5 owns the full pseudocode conventions. Chapter 8’s exchange argument proves no rule beats it; this seat walks and audits only.',
  },
  {
    kind: 'figure',
    caption:
      'The eight films as bars on the 0-to-10 hour line. The four picks — Crimson Tide (0,2), Blue Umbrella (3,5), Dune Sea (5,7), High Tide (8,10) — are filled and numbered in sweep order; the four refused films are hollow. The picks chain along the line, each starting at or after the previous end: 2, then 5, then 7, then 10 — the screen never idles inside a gap twice. Granite Peak, the 6-hour epic, spans the whole midday and blocks four films at once.',
    svg: alg14TimelineStripSvg(),
  },
  {
    kind: 'para',
    text: 'Read the figure for structure, not for taste in films. The four picked bars chain along the line. Crimson Tide runs 0 to 2, and Blue Umbrella begins at 3. Blue Umbrella ends at 5, and Dune Sea begins at exactly 5 — back-to-back, legal, seamless. Dune Sea ends at 7, and High Tide begins at 8. Can you see the chain? Follow the filled bars, one join at a time. Every refused bar overlaps that chain somewhere. Ashfall straddles the first join. Echo Park straddles the second. Granite Peak straddles all three at once. And that is why the trap failed structurally, not mechanically: longest-first optimised length, a number the question never asked to maximise. The question asks for count. Count rewards the film that frees the screen earliest, because an early end blocks the least of the afternoon. That last sentence is the seed of chapter 8’s proof.',
  },
  {
    kind: 'para',
    text: 'Recap the move itself, because it is this seat’s thesis in one pass. The story arrived as a friend’s sentence. Decomposition read it as eight films with two numbers each. Abstraction stripped each film to an interval. Pattern recognition matched the shape to the shelf — a subset of non-overlapping intervals. Algorithm design then chose among the object’s known rules, and the audit of the two candidate rules was the story’s answer. Nothing in it was about films. The examination boards rehearse exactly this recognition. A GATE or UGC NET item will describe talks, appointments or broadcasts on a timeline and ask either the object or the rule. The object is a subset of intervals on a line. The rule is earliest end first. And the trap they set is the longest-first booking, which on a day like this strands the whole afternoon behind a single epic.',
  },

  { kind: 'heading', text: 'Story two — the exam timetable: a clash graph' },

  {
    kind: 'para',
    text: 'Now the second story. It belongs to the examinations office, and it arrives as a list. Five students — Ada, Ben, Chen, Devi and Eshwar — are each enrolled in exactly two of the college’s four science subjects: Biology, Chemistry, Maths and Physics. Exam week must assign each subject a slot, one subject’s paper per slot. One iron constraint rules the week: no student may be made to sit two papers in the same slot. That means the two subjects a student studies must land in different slots. The office asks the question it asks every term: how few slots does this college need? The list, exactly as the office holds it:',
  },
  {
    kind: 'table',
    caption: 'The enrollment — five students, each in exactly two of the four subjects.',
    head: ['student', 'the two subjects'],
    rows: [
      ['Ada', 'Biology, Chemistry'],
      ['Ben', 'Biology, Maths'],
      ['Chen', 'Biology, Physics'],
      ['Devi', 'Chemistry, Maths'],
      ['Eshwar', 'Chemistry, Physics'],
    ],
  },
  {
    kind: 'para',
    text: 'Run the 1.3 pass again, and watch it fire on a different shelf. What does the question read? Pairwise facts, and only those. Ada forces Biology and Chemistry apart. Ben forces Biology and Maths apart. Chen, Devi and Eshwar each force their pair apart too. Nothing else is read — not the dates, not the rooms, not the paper lengths, not even the students’ names once their forcing is recorded. The trigger word is relationship, and the object is a graph. Build it from the office’s nouns. One vertex per subject — four vertices in all. One edge per student, joining the two subjects that student studies — five edges in all. Biology-Chemistry for Ada. Biology-Maths for Ben. Biology-Physics for Chen. Chemistry-Maths for Devi. Chemistry-Physics for Eshwar. The timetable story is now a structure — four vertices, five edges. And the office’s question has become the graph’s question: how few colours?',
  },
  {
    kind: 'para',
    text: 'The census reads straight off the graph, with almost no computing at all. Biology is the busiest vertex. Its **adjacency** — the list of the vertices it touches — is Chemistry, Maths and Physics, every other vertex in the graph. Maths and Physics, by contrast, share no edge: no student studies both, and the structure records that mercy. Hidden in the five edges are two **triangles** — three vertices pairwise joined. Biology-Chemistry-Maths is one: Ada, Ben and Devi supply its three edges. Biology-Chemistry-Physics is the other: Ada, Chen and Eshwar. Now translate the slots. Assigning each subject a slot is **colouring** the graph — one colour per vertex, adjacent vertices differently coloured, each colour a slot. A triangle can never wear two colours, because its three vertices are pairwise adjacent and pairwise different: three colours are forced on the triangle’s own three vertices alone. The clash graph is not 2-colourable — no two-colour assignment exists — so three exam slots are forced. Three also suffice: Maths and Physics, sharing no edge, may share a slot. The office has its answer, and the answer was read, not computed.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The clash graph coloured — three slots forced',
    steps: [
      'Take the four subjects as vertices and add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
      'So, colour Biology with slot 1. Its adjacency is Chemistry, Maths and Physics, so none of those three may take slot 1.',
      'Now, colour Chemistry with slot 2. Maths touches both Biology and Chemistry, so both colours used so far are forbidden to it — Maths takes slot 3.',
      'Check Physics: it touches Biology and Chemistry but not Maths — no edge joins Maths and Physics — so Physics may reuse slot 3.',
      'Hence the timetable: Biology slot 1, Chemistry slot 2, Maths and Physics slot 3. And the two triangles prove two slots impossible, since a triangle demands three colours on its own three vertices.',
    ],
    answer: 'Three exam slots: Biology in slot 1, Chemistry in slot 2, Maths and Physics together in slot 3.',
  },
  {
    kind: 'figure',
    caption:
      'The exam-clash graph: four subject vertices, five student edges. Biology’s adjacency is Chemistry, Maths and Physics. The two triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — are shaded, and each demands three colours, so the graph is not 2-colourable. The missing Maths-Physics edge is the modelled mercy: no student takes both, so they share slot 3. Each edge carries its student’s name — the enrollment table, worn as a graph.',
    svg: alg14ClashGraphSvg(),
  },
  {
    kind: 'para',
    text: 'Recap the move on this story, because the recap is where the object-choice shows its power. The enrollment table was honest — five students, four subjects, nothing hidden. But a table does not display triangles; you cannot see one in a table. The graph does. The adjacency of Biology, the two triangles, the missing Maths-Physics edge and the three slots it permits are all read off the drawing at a glance. That is what choosing the object does: it chooses what becomes visible. The machinery this story touched belongs onward. Graph colouring and the bipartite test — 2-colourability by another name — are chapter 6’s ground. The adjacency structures belong to the Data Structures book. The modelling seat’s job ends at the naming and the reading; the graph chapters begin there.',
  },
  {
    kind: 'para',
    text: 'One honesty note before the courier — about the models that were refused. As a sequence or a permutation the timetable is unread. The iron rule is pairwise, and nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics. A tree fails because no hierarchy is present — the subjects clash among equals. Only the graph wears a pairwise constraint comfortably, and the trigger word relationship is what tells you so. When a model is forced by the shape of the constraint rather than suggested by the nouns, the modelling is at its most secure — and its census, like the two triangles, is immediate.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-alg14-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — seat 1.4 · DLD slate palette only · computed strings */
/* ------------------------------------------------------------------ */

export function alg14TrapWalkSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows = [
    { name: 'Granite Peak · 6 h', s: 2, e: 8, taken: true },
    { name: 'Ashfall · 3 h', s: 1, e: 4, taken: false },
    { name: 'Frost Line · 3 h', s: 6, e: 9, taken: false },
    { name: 'Blue Umbrella · 2 h', s: 3, e: 5, taken: false },
    { name: 'Crimson Tide · 2 h', s: 0, e: 2, taken: false },
    { name: 'Dune Sea · 2 h', s: 5, e: 7, taken: false },
    { name: 'Echo Park · 2 h', s: 4, e: 6, taken: false },
    { name: 'High Tide · 2 h', s: 8, e: 10, taken: true },
  ]
  const x = (h: number) => 190 + h * 64

  let s =
    `<svg viewBox="0 0 904 436" role="img" aria-label="The longest-film-first trap walk: the eight films in rule order — Granite Peak taken first, then Ashfall, Frost Line, Blue Umbrella, Crimson Tide, Dune Sea and Echo Park refused in a row before the hour-8 gate, and High Tide alone taken at the end — closing at 2 of 8 films." font-family="${font}">`
  s += `<rect x="20" y="14" width="864" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="452" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE TRAP WALK — longest-film-first on the eight films</text>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="66" x2="${x(h)}" y2="368" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 4"/>`
  }
  s += `<line x1="${x(8)}" y1="60" x2="${x(8)}" y2="368" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 4"/>`
  s += `<text x="${x(8) + 10}" y="58" font-size="12" fill="#d97706">the hour-8 gate</text>`
  rows.forEach((r, i) => {
    const y = 78 + i * 38
    s += `<circle cx="30" cy="${y + 8}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
    s += `<text x="30" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${i + 1}</text>`
    s += `<text x="44" y="${y + 13}" font-size="12.5" font-weight="${r.taken ? '700' : '400'}" fill="#1e293b">${r.name}</text>`
    s += r.taken
      ? `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#059669"/>`
      : `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<rect x="832" y="${y - 1}" width="70" height="18" rx="9" fill="${r.taken ? '#059669' : '#dc2626'}"/>`
    s += `<text x="867" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.taken ? 'TAKEN' : 'REFUSED'}</text>`
  })
  s += `<line x1="${x(0)}" y1="374" x2="${x(10)}" y2="374" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="374" x2="${x(h)}" y2="380" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="850" y="394" font-size="12" fill="#64748b">hour</text>`
  s += `<text x="452" y="420" text-anchor="middle" font-size="12" fill="#64748b">the 6-hour epic eats the afternoon whole — only a film starting at or after hour 8 can follow</text>`
  s += '</svg>'
  return s
}

export function alg14OrderingExplosionSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  let dots = ''
  for (let c = 0; c < 12; c++) {
    for (let r = 0; r < 10; r++) {
      dots += `<circle cx="${59 + c * 22}" cy="${100 + r * 22}" r="3.5" fill="#059669"/>`
    }
  }
  const pill = (cx: number, label: string): string => {
    const w = label.length * 8.8 + 18
    return (
      `<rect x="${cx - w / 2}" y="56" width="${w}" height="24" rx="12" fill="#1e293b"/>` +
      `<text x="${cx}" y="72.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">${label}</text>`
    )
  }

  let s =
    `<svg viewBox="0 0 920 344" role="img" aria-label="The ordering explosion: at six places with the depot fixed, the 120 orderings are drawn as one dot each; at fifty stops the answer space is already 254,251,200 orderings — a solid block no page can draw dot by dot, hopeless before any algorithm is chosen." font-family="${font}">`
  s += `<rect x="20" y="10" width="880" height="30" rx="8" fill="#1e293b"/>`
  s += `<text x="460" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">THE ORDERING EXPLOSION — the courier’s answer space, priced at the naming</text>`
  s += `<rect x="28" y="48" width="340" height="288" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += pill(198, 'SIX PLACES · 120 ORDERINGS')
  s += dots
  s += `<text x="198" y="324" text-anchor="middle" font-size="12" fill="#64748b">5 × 4 × 3 × 2 × 1 = 120 — every one walked</text>`
  s += `<line x1="388" y1="200" x2="532" y2="200" stroke="#d97706" stroke-width="2"/>`
  s += `<polygon points="524,194 524,206 536,200" fill="#d97706"/>`
  s += `<text x="460" y="186" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">grow the day</text>`
  s += `<text x="460" y="222" text-anchor="middle" font-size="12" fill="#64748b">six stops → fifty stops</text>`
  s += `<rect x="552" y="48" width="356" height="288" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += pill(730, 'AT FIFTY STOPS')
  s += `<rect x="566" y="100" width="328" height="130" rx="8" fill="#2563eb"/>`
  s += `<text x="730" y="158" text-anchor="middle" font-size="14" font-weight="700" fill="#ffffff">254,251,200</text>`
  s += `<text x="730" y="182" text-anchor="middle" font-size="13" fill="#ffffff">orderings already</text>`
  s += `<text x="730" y="256" text-anchor="middle" font-size="12" fill="#64748b">no page draws this dot by dot</text>`
  s += `<text x="730" y="278" text-anchor="middle" font-size="12" fill="#64748b">no machine walks it in time</text>`
  s += `<text x="730" y="308" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">hopeless — priced at the naming, not the algorithm</text>`
  s += '</svg>'
  return s
}

/* ------------------------------------------------------------------ */
/* Last third — the courier story, the close, quiz and exercises        */
/* ------------------------------------------------------------------ */

export const blocks14c: Block[] = [
  { kind: 'heading', text: 'Story three — the courier: pricing a permutation space' },

  {
    kind: 'para',
    text: 'Now the third story. It is an old friend wearing a new question. Seat 1.2 met the grid city as a counterexample machine. Picture it: a courier van at the depot T1, stops T2 and T3 along the top row at (8,0) and (16,0), B1, B2 and B3 along the bottom at (4,3), (12,3) and (20,3), every distance measured in road blocks. The engine walked every tour that city allows and priced the best at 46 blocks — T1, T2, T3, B3, B2, B1, home. The plausible nearest-neighbour rule zigzagged its way to 58. That seat asked the rule-honesty question: does the pretender break? This seat asks the prior one: what, exactly, is the thing being searched? It answers by naming the object.',
  },
  {
    kind: 'para',
    text: 'A tour is an ordering. The depot stands first, always — the van starts there. The tour closes at home, always — the van ends there. Between those two fixed points, the five remaining stops may be visited in any order. Each order is, in general, a different tour with a different total. An ordering of distinct items is a permutation, and this story fires every one of its trigger words at once: tour, ordering, arrangement, sequence. The modelling move is a single sentence. A delivery day is a permutation of the stops, read from the fixed depot and priced by road distance. The sentence computes nothing. It does not need to: the story’s difficulty has already been decided by it, as the count will now show.',
  },
  {
    kind: 'equation',
    latex: '5 \\times 4 \\times 3 \\times 2 \\times 1 = 5! = 120',
    note: 'The orderings of the five non-depot stops, read from the fixed depot: five choices for the first stop, then four, then three, then two, then one. This is the courier census, engine-verified.',
  },
  {
    kind: 'para',
    text: 'Count the orderings the way a shelf-counter does. Five candidates for the first stop, four for the second, then three, two, one — 120 tours. At six places, **brute force** — the method that simply tries everything — is honest work: the engine walked all 120 tours in seat 1.2’s audit. Now grow the story to the courier firm’s real day: 50 stops. The answer space prices at 254,251,200 orderings already — past a quarter of a billion. No machine walks it before the parcels go stale. The price of the search was decided the moment the story was modelled as a permutation — before any algorithm was chosen. And that is the modelling seat’s deepest lesson: the object carries the difficulty.',
  },
  {
    kind: 'para',
    text: 'The least-cost tour problem wears a famous name: the **travelling-salesman problem** — visit every stop once, return to the start, minimise the road walked. It is one of the most studied questions in the field. Its full census — exact methods, heuristics, and the hardness that makes fifty stops hopeless for brute force — belongs to later chapters and later books in this library. This chapter names it and moves on. What stays in this seat is the pricing move itself. Name the object. Count the object. Only then ask what algorithm could possibly afford it. One grid city has thus served the chapter twice — as seat 1.2’s counterexample machine and as this seat’s modelling witness. One map, two lessons, both honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The courier priced — 120 walks, then none',
    steps: [
      'Take the delivery day as the object wears it: a permutation read from the fixed depot — T1 first, then the five remaining stops in some order, then the return home.',
      'So, count the orderings: five choices for the first stop, then four, then three, then two, then one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ tours.',
      'Check the price against the machine: at 120, brute force is honest. The engine walked every tour in seat 1.2 and priced the best at 46 blocks against nearest-neighbour’s 58.',
      'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience, and the delivery date will not wait.',
      'Hence the modelling verdict: the difficulty was priced by the object, at the naming, before any algorithm was chosen. The permutation counted the work before the work was designed.',
    ],
    answer: 'The six-place tour is a permutation question with 120 orderings — brute-forceable; at 50 stops the space is already 254,251,200 orderings, and brute force is hopeless.',
  },
  {
    kind: 'formula',
    name: 'The permutation count',
    latex: 'n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1',
    note: 'The orderings of n distinct items — at n = 5, the courier’s 120 tours. The same multiplication makes fifty stops hopeless.',
  },

  { kind: 'heading', text: 'The whole move: from story to structure' },

  {
    kind: 'para',
    text: 'Three stories, one move. The festival arrived as a friend’s wish and left as a subset of intervals on a line. Its answer: a four-film chain picked by the earliest-end sweep — 4 of 8 against the trap’s 2 of 8. The timetable arrived as an enrollment list and left as a graph of four vertices and five edges. Its answer: a colouring forced to three slots by two triangles. The courier’s day arrived as a delivery round and left as a permutation of stops read from a fixed depot. Its answer: a price — 120 orderings at six places, 254,251,200 already at fifty. The stories never changed. Only their names did. In each case the story named no object, and the modeller chose one. The choice did three things at once. It selected the family of known rules. It decided which facts became visible. And it priced the difficulty before a single algorithm was written.',
  },
  {
    kind: 'para',
    text: 'The move’s small print, once more, together. Modelling reduces an application to one of a small number of existing problems, and that is inherently constraining. Details that matter in the office — film titles a real programmer would fight for — may not fit the interval object at all. Certain problems model several ways, some much better than others. The courier’s day is both a permutation and a point cloud, and only one of those readings counts the tours. And the classic failure is not a wrong object but a premature uniqueness claim. “Our scheduling is special” is the sentence that keeps a team from the shelf item that would have solved them on Tuesday. Temporarily ignoring a detail that will not fit remains the honest experiment. And the festival’s answer — the titles were never read — is what a clean result looks like.',
  },
  {
    kind: 'para',
    text: 'This seat is the hinge of the whole book. Everything before it made computation honest: the definition, the proofs, the four approaches. Everything after it is the structure → algorithm walk this lesson set up. The sorted-run walk of seat 1.2 grows into chapter 4’s sorting census — and sorting, remember, outputs a permutation. The shelf’s decomposition rules become chapter 3’s divide-and-conquer designs. The clash graph becomes chapter 6’s graph algorithms. And the earliest-end rule becomes chapter 8’s greedy family with its exchange-argument proof — the debt this lesson named and did not pay. A reader who can perform the move of this lesson — story in, structure out, census read — is ready for the rest of the book.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Chapter 2 prices these walks: the festival sweep and the courier’s 120 tours become step counts, then asymptotics.',
      'Chapter 3 turns the shelf’s decomposition rules into divide-and-conquer designs — split, solve smaller, combine.',
      'Chapter 4’s sorting census is the permutation object’s own festival — seat 1.2’s sorted-run walk was its warm-up.',
      'Chapter 6 owns the graph algorithms — the colouring and bipartite machinery the clash story touched by name.',
      'Chapter 8 proves the earliest-end rule optimal by the exchange argument — the debt this lesson named.',
      'The Data Structures book owns the objects’ storage — the shelves, lists and adjacency carpentry the structures live on.',
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How the marks land',
    text: 'GATE CSE and UGC NET ask the recognition census directly. Given a described story — a tour to plan, a committee to pick, clashes to resolve — name the combinatorial object: permutation, subset, graph, tree, string, set. They ask the interval rule (earliest end first) and set its trap (the longest-first booking, which on our festival strands the afternoon behind a 6-hour epic). They ask why a triangle forces three colours — a triangle is not 2-colourable. And they know the travelling-salesman name for the least-cost tour, with 120 orderings at the courier’s six places and 254,251,200 already at fifty. Answer with the census wording — object, trigger words, rule — and the mark is a direct one.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Skiena’s banked verdict names which step as “the most important single step towards a solution”?',
        options: [
          'Writing fast, clean code for the algorithm',
          'Choosing the fastest available machine',
          'Proving the algorithm correct by induction',
          'Modelling the application in terms of well-defined structures and algorithms',
          'Drawing the flowchart before writing any pseudocode',
        ],
        answer: 3,
        explain:
          'Skiena’s banked verdict reads: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution. Why? The choice of object selects the rules. It decides what becomes visible. It prices the difficulty before any algorithm exists. Option A is the step the verdict demotes: once the object is named, the algorithm is often the easy part. Option B mistakes hardware for method — seat 1.1 already showed the method beating the machine by orders of magnitude. Option C audits the algorithm after it exists. That is seat 1.2’s work, and it is wasted if the model itself is wrong. Option D is seat 1.5’s expression layer — a way to write steps down, not a way to find the structure behind them.',
      },
      {
        q: 'A programmer must pick the largest set of films that can screen on one projector without overlaps. Which combinatorial object does the story wear?',
        options: [
          'A permutation — the films need an ordering',
          'A string — the titles are text',
          'A tree — the films form a hierarchy',
          'A graph — the films are pairwise related',
          'A subset — a selection of non-overlapping intervals',
        ],
        answer: 4,
        explain:
          'The question asks for the biggest set of films — a selection in which order does not matter. So the object is a subset, and each film abstracts to an interval on the hour line. This is exactly this lesson’s festival, where the earliest-end sweep picks 4 of 8. Option A fires the wrong trigger: “ordering” belongs to the courier’s tour, and a slate’s size does not depend on the order its films are listed in. Option B mistakes cargo for structure — the titles are indeed strings, but the question never reads the characters. Option C invents a hierarchy nobody described: no film stands above another. Option D has the right instinct but the wrong shelf item. No relation between arbitrary pairs is being stored — each film is an interval on a line. When the pairwise fact is the constraint’s whole content, as in the exam clashes, then the graph fires.',
      },
      {
        q: 'On the courier’s 6-stop grid map, how many orderings must a brute-force walk read, starting and ending at the fixed depot T1?',
        options: [
          '120',
          '720',
          '24',
          '6',
          '254,251,200',
        ],
        answer: 0,
        explain:
          'The depot is fixed at both ends. So a tour orders only the remaining five stops: 5 × 4 × 3 × 2 × 1 = 5! = 120 orderings — the census the engine walked in seat 1.2. Option B (720 = 6!) counts as if the depot itself could be shuffled into the middle. It cannot: the van starts and ends at home. Option C (24 = 4!) drops one stop too many. Option D counts the places on the map, not the orderings of the places. Option E (254,251,200) is the fifty-stop pricing — hopeless there; at six places the walk is honest work.',
      },
      {
        q: 'The festival’s longest-film-first trap books Granite Peak first. How many films does that rule’s slate hold when the day closes?',
        options: [
          '4 of 8 — it matches the earliest-end sweep',
          '3 of 8 — the epic plus two',
          '2 of 8 — Granite Peak and High Tide only',
          '1 of 8 — the epic alone',
          '8 of 8 — every film fits somehow',
        ],
        answer: 2,
        explain:
          'Granite Peak runs from hour 2 to hour 8 — the 6-hour epic, longest by a factor of two. A sweep that has committed to it only adds films starting at or after hour 8. So six films are refused in a row, and High Tide (8,10) alone closes the day at 2 of 8. Option A is the earliest-end sweep’s count — Crimson Tide, Blue Umbrella, Dune Sea, High Tide — earned by a rule that ignores lengths entirely. Option B overcounts by one: no third film escapes the epic’s shadow on this timetable. Option D forgets High Tide, which starts exactly at the epic’s end. Option E is impossible on any rule: the eight films overlap so heavily that no projector screens them all inside ten hours.',
      },
      {
        q: 'The exam-clash graph has four subject vertices and five student edges, including the two triangles Biology-Chemistry-Maths and Biology-Chemistry-Physics. What is the fewest exam slots the story allows?',
        options: [
          'Two slots — the graph is 2-colourable',
          'One slot — no two subjects share a student',
          'Four slots — one per subject, always safest',
          'Three slots — a triangle demands three colours',
          'Five slots — one per student',
        ],
        answer: 3,
        explain:
          'A slot assignment is a colouring. And a triangle — three vertices pairwise joined — can never wear two colours: every pair is adjacent, so three distinct colours are forced on the triangle’s own three vertices. With two triangles present, the clash graph is not 2-colourable, so three slots are forced. Three also suffice: Maths and Physics share no edge, so they may sit together in slot 3. Option A falls to either triangle. Option B falls to any edge at all — Ada studies both Biology and Chemistry, so they cannot share a slot. Option D pays for a slot nobody needs: the missing Maths-Physics edge lets four subjects fit in three. Option E confuses the students — who are the edges — with the subjects, which are the vertices being coloured.',
      },
    ],
  },

  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Name the combinatorial object each story wears, and quote the trigger word that fired. (a) A courier must plan a delivery round that visits every stop once and returns to the depot. (b) A hostel programmer picks the biggest set of non-overlapping films for one screen. (c) The examinations office must give subjects slots so that no student faces two papers at once.',
            solution: [
              'Take each story to the shelf. Listen for its trigger words before touching any rule.',
              'So, story (a): a delivery round is an ordering of the stops — the words tour and ordering fire — and the courier’s day is a permutation read from the fixed depot.',
              'Now, story (b): the biggest set of films is a selection — the words set and selection fire — and each film is an interval on the hour line. The object is a subset of non-overlapping intervals.',
              'Check story (c): the rule is pairwise — no two subjects sharing a student may clash. The word clash fires; subjects are vertices and students are edges: a graph.',
              'Hence the census reading: permutation, subset, graph — three objects off one shelf, and every story’s noun found its structure.',
            ],
            answer: '(a) permutation; (b) subset — of intervals on a line; (c) graph — vertices are subjects, edges are shared students.',
          },
          {
            q: 'State the decomposition rule and the basis case for: (a) permutations; (b) strings; (c) simple polygons.',
            solution: [
              'Take each object as the recursive view sees it: a big one made of smaller things of exactly the same type.',
              'So, permutations: delete the first element. {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} — and the basis case is the empty set: permutations of zero things.',
              'Now, strings: delete the first character and a shorter string remains, down to the basis case — the empty string, with zero characters.',
              'Check polygons: insert an internal chord between two non-adjacent vertices and the region splits into two smaller polygons, down to the smallest genuine simple polygon — the triangle.',
              'Hence the census closes: every recursive description needs both the decomposition rule and the basis case, and the shelf pins both for all eight objects.',
            ],
            answer: 'Permutations: delete the first element, renumbering; basis the empty set. Strings: delete the first character; basis the empty string. Polygons: split by an internal chord; basis the triangle.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Walk the longest-film-first trap on the festival’s eight films. Sort by length, longest first, and take each film that can follow the last one taken. Name every refusal and close with the count.',
            solution: [
              'Take the films sorted by length, longest first: Granite Peak (2,8) at 6 hours, then Ashfall (1,4) and Frost Line (6,9) at 3, then the five 2-hour films — Blue Umbrella (3,5), Crimson Tide (0,2), Dune Sea (5,7), Echo Park (4,6), High Tide (8,10).',
              'So, the sweep opens with Granite Peak: taken, and the screen is next free at hour 8.',
              'Now, the refusals: Ashfall starts at 1, Blue Umbrella at 3, Crimson Tide at 0, Dune Sea at 5, Echo Park at 4 and Frost Line at 6 — every one before hour 8. Six films refused in a row.',
              'Check the close: High Tide starts exactly at 8, at or after the epic’s end — taken, and the day is over at hour 10.',
              'Hence the trap’s slate: Granite Peak and High Tide — 2 of 8, against the earliest-end sweep’s 4 of 8 on the same eight films.',
            ],
            answer: 'The longest-first slate is Granite Peak and High Tide — 2 of 8 films.',
            figures: [
              {
                caption:
                  'The trap walk: the eight films in longest-first order — Granite Peak taken first, six films refused in a row before the hour-8 gate, and High Tide alone closing the day at 2 of 8.',
                svg: alg14TrapWalkSvg(),
              },
            ],
          },
          {
            q: 'Walk the earliest-end sweep on the same eight films, naming every pick and every refusal with the hour that decided it.',
            solution: [
              'Take the films sorted by end hour: Crimson Tide (0,2), Ashfall (1,4), Blue Umbrella (3,5), Echo Park (4,6), Dune Sea (5,7), Granite Peak (2,8), Frost Line (6,9), High Tide (8,10).',
              'So, Crimson Tide ends first — taken at hour 0, and the screen is next free at hour 2.',
              'Now, Ashfall starts at 1, before 2 — refused. Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at 5.',
              'Check the middle: Echo Park starts at 4, before 5 — refused. Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
              'Check again: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused. High Tide starts at 8, at or after 7 — taken.',
              'Hence the slate: Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s count on the same eight films.',
            ],
            answer: 'The earliest-end slate: Crimson Tide, Blue Umbrella, Dune Sea, High Tide — 4 of 8.',
          },
          {
            q: 'Build the exam-clash graph from the enrollment: Ada (Biology, Chemistry), Ben (Biology, Maths), Chen (Biology, Physics), Devi (Chemistry, Maths), Eshwar (Chemistry, Physics). Then read off Biology’s adjacency, both triangles, and the forced slot count.',
            solution: [
              'Take the four subjects as vertices: Biology, Chemistry, Maths, Physics.',
              'So, add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
              'Now, read the adjacency: Biology’s neighbours are Chemistry, Maths and Physics — the largest adjacency in the graph — while Maths and Physics alone share no edge.',
              'Check the triangles: Biology-Chemistry-Maths — Ada’s, Ben’s and Devi’s edges — and Biology-Chemistry-Physics — Ada’s, Chen’s and Eshwar’s. Each is three vertices pairwise joined.',
              'Hence the slots: a triangle cannot wear two colours, so the graph is not 2-colourable and three slots are forced. And three suffice: Biology in slot 1, Chemistry in slot 2, and Maths and Physics together in slot 3.',
            ],
            answer: 'Five edges; Biology’s adjacency is Chemistry, Maths, Physics; triangles Biology-Chemistry-Maths and Biology-Chemistry-Physics; three slots forced and sufficient.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the courier’s answer space at six places and at fifty. Then state exactly when the difficulty was decided.',
            solution: [
              'Take the delivery day as the object wears it: a permutation of the five non-depot stops, read from the fixed depot T1 and closed with the return home.',
              'So, count at six places: five choices for the first stop, then four, three, two, one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ orderings. The engine walked every one in seat 1.2, pricing the best tour at 46 blocks.',
              'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience before the parcels go stale.',
              'Check when the price was set: at the naming, not at the algorithm. The moment the story was modelled as a permutation, its search space was counted in principle, and no later rule choice changes it.',
              'Hence the modelling verdict: the object carries the difficulty — 120 is walked, 254,251,200 is not — and the travelling-salesman name owns the census that follows.',
            ],
            answer: '120 orderings at six places — brute-forceable; 254,251,200 already at fifty — hopeless; the difficulty was fixed by the object at the naming.',
            figures: [
              {
                caption:
                  'The ordering explosion: the 120 six-place orderings drawn as one dot each, and the 50-stop answer space as the solid block no page can draw — 254,251,200 orderings already.',
                svg: alg14OrderingExplosionSvg(),
              },
            ],
          },
          {
            q: 'The examinations office first proposed modelling the clash story as a permutation of the four subjects. Argue the object down. Why does the permutation model fail? And what does the graph model make visible that the enrollment table does not?',
            solution: [
              'Take the proposal seriously before refusing it: a permutation of Biology, Chemistry, Maths and Physics is a well-defined object, so the refusal must be about fit, not about existence.',
              'So, test it against the constraint. The office’s iron rule is pairwise — no two subjects sharing a student may share a slot. A permutation expresses one global order, not pairwise facts; nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics.',
              'Now, build the graph: vertices are subjects, edges are students — five edges — and the constraint becomes the colouring question directly.',
              'Check what became visible: Biology’s adjacency, the missing Maths-Physics edge, and above all the two triangles — Biology-Chemistry-Maths and Biology-Chemistry-Physics — none of which the enrollment table displays at a glance.',
              'Hence the triangles force three slots on the spot: the graph model does not merely store the story, it exhibits the census that answers it.',
            ],
            answer: 'A permutation carries no pairwise clash facts; the graph carries exactly those facts — and exhibits the two triangles that force three slots.',
          },
        ],
      },
    ],
  },
]
