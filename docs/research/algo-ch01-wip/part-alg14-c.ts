import type { Block } from '../../../src/data/library/types'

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
  s += `<text x="${x(8) + 10}" y="64" font-size="12" fill="#d97706">the hour-8 gate</text>`
  rows.forEach((r, i) => {
    const y = 78 + i * 38
    s += `<circle cx="30" cy="${y + 8}" r="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/>`
    s += `<text x="30" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${i + 1}</text>`
    s += `<text x="44" y="${y + 13}" font-size="12.5" font-weight="${r.taken ? '700' : '400'}" fill="#1e293b">${r.name}</text>`
    s += r.taken
      ? `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#059669"/>`
      : `<rect x="${x(r.s)}" y="${y}" width="${(r.e - r.s) * 64}" height="16" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`
    s += `<rect x="838" y="${y - 1}" width="58" height="18" rx="9" fill="${r.taken ? '#059669' : '#dc2626'}"/>`
    s += `<text x="867" y="${y + 12}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">${r.taken ? 'TAKEN' : 'REFUSED'}</text>`
  })
  s += `<line x1="${x(0)}" y1="374" x2="${x(10)}" y2="374" stroke="#1e293b" stroke-width="1.6"/>`
  for (let h = 0; h <= 10; h++) {
    s += `<line x1="${x(h)}" y1="374" x2="${x(h)}" y2="380" stroke="#1e293b" stroke-width="1.2"/>`
    s += `<text x="${x(h)}" y="394" text-anchor="middle" font-size="12" fill="#64748b">${h}</text>`
  }
  s += `<text x="878" y="394" font-size="12" fill="#64748b">hour</text>`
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
    const w = label.length * 7.2 + 16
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
    text: 'The third story is an old friend wearing a new question. Seat 1.2 met the grid city as a counterexample machine: a courier van at the depot T1, stops T2 and T3 along the top row at (8,0) and (16,0), B1, B2 and B3 along the bottom at (4,3), (12,3) and (20,3), every distance measured in road blocks. The engine walked every tour that city allows and priced the best at 46 blocks — T1, T2, T3, B3, B2, B1, home — while the plausible nearest-neighbour rule zigzagged its way to 58. That seat asked the rule-honesty question: does the pretender break? This seat asks the prior one: what, exactly, is the thing being searched? — and answers it by naming the object.',
  },
  {
    kind: 'para',
    text: 'A tour is an ordering. The depot stands first, always — the van starts there; and the tour closes at home, always — the van ends there. Between those two fixed points, the five remaining stops may be visited in any order, and each order is, in general, a different tour with a different total. An ordering of distinct items is a permutation, and this story fires every one of its trigger words at once: tour, ordering, arrangement, sequence. The modelling move is a single sentence — a delivery day is a permutation of the stops, read from the fixed depot and priced by road distance — and the sentence computes nothing. It does not need to: the story’s difficulty has already been decided by it, as the count will now show.',
  },
  {
    kind: 'equation',
    latex: '5 \\times 4 \\times 3 \\times 2 \\times 1 = 5! = 120',
    note: 'The orderings of the five non-depot stops, read from the fixed depot: five choices for the first stop, then four, then three, then two, then one — the courier census, engine-verified.',
  },
  {
    kind: 'para',
    text: 'Count the orderings the way a shelf-counter does: five candidates for the first stop, four for the second, then three, two, one — 120 tours. At six places, brute force — the method that simply tries everything — is honest work: the engine walked all 120 tours in seat 1.2’s audit. Now grow the story to the courier firm’s real day: 50 stops. The answer space prices at 254,251,200 orderings already — past a quarter of a billion — and no machine walks it before the parcels go stale. The price of the search was decided the moment the story was modelled as a permutation — before any algorithm was chosen — and that is the modelling seat’s deepest lesson: the object carries the difficulty.',
  },
  {
    kind: 'para',
    text: 'The least-cost tour problem wears a famous name: the travelling-salesman problem — visit every stop once, return to the start, minimise the road walked. It is one of the most studied questions in the field, and its full census — exact methods, heuristics, and the hardness that makes fifty stops hopeless for brute force — belongs to later chapters and later books in this library; this chapter names it and moves on. What stays in this seat is the pricing move itself: name the object, count the object, and only then ask what algorithm could possibly afford it. One grid city has thus served the chapter twice — as seat 1.2’s counterexample machine and as this seat’s modelling witness: one map, two lessons, both honest.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The courier priced — 120 walks, then none',
    steps: [
      'Take the delivery day as the object wears it: a permutation read from the fixed depot — T1 first, then the five remaining stops in some order, then the return home.',
      'So, count the orderings: five choices for the first stop, then four, then three, then two, then one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ tours.',
      'Check the price against the machine: at 120, brute force is honest — the engine walked every tour in seat 1.2 and priced the best at 46 blocks against nearest-neighbour’s 58.',
      'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience, and the delivery date will not wait.',
      'Hence the modelling verdict: the difficulty was priced by the object, at the naming, before any algorithm was chosen — the permutation counted the work before the work was designed.',
    ],
    answer: 'The six-place tour is a permutation question with 120 orderings — brute-forceable; at 50 stops the space is already 254,251,200 orderings, and brute force is hopeless.',
  },
  {
    kind: 'formula',
    name: 'The permutation count',
    latex: 'n! = n \\times (n-1) \\times (n-2) \\times \\cdots \\times 2 \\times 1',
    note: 'The orderings of n distinct items — at n = 5, the courier’s 120 tours; the same multiplication that makes fifty stops hopeless.',
  },

  { kind: 'heading', text: 'The whole move: from story to structure' },

  {
    kind: 'para',
    text: 'Three stories, one move. The festival arrived as a friend’s wish and left as a subset of intervals on a line, its answer a four-film chain picked by the earliest-end sweep — 4 of 8 against the trap’s 2 of 8. The timetable arrived as an enrollment list and left as a graph of four vertices and five edges, its answer a colouring forced to three slots by two triangles. The courier’s day arrived as a delivery round and left as a permutation of stops read from a fixed depot, its answer a price: 120 orderings at six places, 254,251,200 already at fifty. In each case the story named no object, the modeller chose one, and the choice did all three at once — it selected the family of known rules, it decided which facts became visible, and it priced the difficulty before a single algorithm was written.',
  },
  {
    kind: 'para',
    text: 'The move’s small print, once more, together. Modelling reduces an application to one of a small number of existing problems, and that is inherently constraining: details that matter in the office — film titles a real programmer would fight for — may not fit the interval object at all. Certain problems model several ways, some much better than others: the courier’s day is both a permutation and a point cloud, and only one of those readings counts the tours. And the classic failure is not a wrong object but a premature uniqueness claim — “our scheduling is special” is the sentence that keeps a team from the shelf item that would have solved them on Tuesday. Temporarily ignoring a detail that will not fit remains the honest experiment, and the festival’s answer — the titles were never read — is what a clean result looks like.',
  },
  {
    kind: 'para',
    text: 'This seat is the hinge of the whole book. Everything before it made computation honest — the definition, the proofs, the four approaches; everything after it is the structure → algorithm walk this lesson set up. The sorted-run walk of seat 1.2 grows into chapter 4’s sorting census — and sorting, remember, outputs a permutation. The shelf’s decomposition rules become chapter 3’s divide-and-conquer designs. The clash graph becomes chapter 6’s graph algorithms, and the earliest-end rule becomes chapter 8’s greedy family with its exchange-argument proof — the debt this lesson named and did not pay. A reader who can perform the move of this lesson — story in, structure out, census read — is ready for the rest of the book.',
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
    text: 'GATE CSE and UGC NET ask the recognition census directly: given a described story — a tour to plan, a committee to pick, clashes to resolve — name the combinatorial object: permutation, subset, graph, tree, string, set. They ask the interval rule (earliest end first) and set its trap (the longest-first booking, which on our festival strands the afternoon behind a 6-hour epic). They ask why a triangle forces three colours — a triangle is not 2-colourable — and they know the travelling-salesman name for the least-cost tour, with 120 orderings at the courier’s six places and 254,251,200 already at fifty. Answer with the census wording — object, trigger words, rule — and the mark is a direct one.',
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
          'The banked verdict reads: modelling your application in terms of well-defined structures and algorithms is the most important single step towards a solution — because the choice of object selects the rules, decides what becomes visible, and prices the difficulty before any algorithm exists. Option A is the step the verdict demotes: once the object is named, the algorithm is often the easy part. Option B mistakes hardware for method — seat 1.1 already showed the method beating the machine by orders of magnitude. Option C audits the algorithm after it exists — seat 1.2’s work, wasted if the model itself is wrong. Option D is seat 1.5’s expression layer — a way to write steps down, not a way to find the structure behind them.',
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
          'The question asks for the biggest set of films — a selection in which order does not matter — so the object is a subset, and each film abstracts to an interval on the hour line: exactly this lesson’s festival, where the earliest-end sweep picks 4 of 8. Option A fires the wrong trigger: “ordering” belongs to the courier’s tour, and a slate’s size does not depend on the order its films are listed in. Option B mistakes cargo for structure — the titles are indeed strings, but the question never reads the characters. Option C invents a hierarchy nobody described: no film stands above another. Option D has the right instinct but the wrong shelf item: no relation between arbitrary pairs is being stored — each film is an interval on a line; when the pairwise fact is the constraint’s whole content, as in the exam clashes, then the graph fires.',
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
          'The depot is fixed at both ends, so a tour orders only the remaining five stops: 5 × 4 × 3 × 2 × 1 = 5! = 120 orderings — the census the engine walked in seat 1.2. Option B (720 = 6!) counts as if the depot itself could be shuffled into the middle — it cannot, because the van starts and ends at home. Option C (24 = 4!) drops one stop too many. Option D counts the places on the map, not the orderings of the places. Option E (254,251,200) is the fifty-stop pricing — hopeless there; at six places the walk is honest work.',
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
          'Granite Peak runs from hour 2 to hour 8 — the 6-hour epic, longest by a factor of two — and a sweep that has committed to it only adds films starting at or after hour 8: six films are refused in a row, and High Tide (8,10) alone closes the day at 2 of 8. Option A is the earliest-end sweep’s count — Crimson Tide, Blue Umbrella, Dune Sea, High Tide — earned by a rule that ignores lengths entirely. Option B overcounts by one: no third film escapes the epic’s shadow on this timetable. Option D forgets High Tide, which starts exactly at the epic’s end. Option E is impossible on any rule: the eight films overlap so heavily that no projector screens them all inside ten hours.',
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
          'A slot assignment is a colouring, and a triangle — three vertices pairwise joined — can never wear two colours: every pair is adjacent, so three distinct colours are forced on the triangle’s own three vertices. With two triangles present, the clash graph is not 2-colourable, so three slots are forced; and three suffice, because Maths and Physics share no edge and may sit together in slot 3. Option A falls to either triangle. Option B falls to any edge at all — Ada studies both Biology and Chemistry, so they cannot share a slot. Option D pays for a slot nobody needs: the missing Maths-Physics edge lets four subjects fit in three. Option E confuses the students — who are the edges — with the subjects, which are the vertices being coloured.',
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
            q: 'Name the combinatorial object each story wears, quoting the trigger word that fired: (a) a courier must plan a delivery round that visits every stop once and returns to the depot; (b) a hostel programmer picks the biggest set of non-overlapping films for one screen; (c) the examinations office must give subjects slots so that no student faces two papers at once.',
            solution: [
              'Take each story to the shelf and listen for its trigger words before touching any rule.',
              'So, story (a): a delivery round is an ordering of the stops — the words tour and ordering fire — and the courier’s day is a permutation read from the fixed depot.',
              'Now, story (b): the biggest set of films is a selection — the words set and selection fire — and each film is an interval on the hour line: a subset of non-overlapping intervals.',
              'Check story (c): the rule is pairwise — no two subjects sharing a student may clash — the word clash fires, subjects are vertices and students are edges: a graph.',
              'Hence the census reading: permutation, subset, graph — three objects off one shelf, and every story’s noun found its structure.',
            ],
            answer: '(a) permutation; (b) subset — of intervals on a line; (c) graph — vertices are subjects, edges are shared students.',
          },
          {
            q: 'State the decomposition rule and the basis case for: (a) permutations; (b) strings; (c) simple polygons.',
            solution: [
              'Take each object as the recursive view sees it: a big one made of smaller things of exactly the same type.',
              'So, permutations: delete the first element — {1,4,3,2} loses its 1 and, renumbered to stay consecutive, {3,2,1} — and the basis case is the empty set: permutations of zero things.',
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
            q: 'Walk the longest-film-first trap on the festival’s eight films: sort by length, longest first, and take each film that can follow the last one taken. Name every refusal and close with the count.',
            solution: [
              'Take the films sorted by length, longest first: Granite Peak (2,8) at 6 hours, then Ashfall (1,4) and Frost Line (6,9) at 3, then the five 2-hour films — Blue Umbrella (3,5), Crimson Tide (0,2), Dune Sea (5,7), Echo Park (4,6), High Tide (8,10).',
              'So, the sweep opens with Granite Peak: taken, and the screen is next free at hour 8.',
              'Now, the refusals: Ashfall starts at 1, Blue Umbrella at 3, Crimson Tide at 0, Dune Sea at 5, Echo Park at 4 and Frost Line at 6 — every one before hour 8 — six films refused in a row.',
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
              'Now, Ashfall starts at 1, before 2 — refused; Blue Umbrella starts at 3, at or after 2 — taken, and the screen frees at 5.',
              'Check the middle: Echo Park starts at 4, before 5 — refused; Dune Sea starts exactly at 5, and back-to-back is legal — taken, freeing the screen at 7.',
              'Check again: Granite Peak starts at 2 and Frost Line at 6, both before 7 — refused; High Tide starts at 8, at or after 7 — taken.',
              'Hence the slate: Crimson Tide, Blue Umbrella, Dune Sea and High Tide — 4 of 8, double the trap’s count on the same eight films.',
            ],
            answer: 'The earliest-end slate: Crimson Tide, Blue Umbrella, Dune Sea, High Tide — 4 of 8.',
          },
          {
            q: 'Build the exam-clash graph from the enrollment — Ada (Biology, Chemistry), Ben (Biology, Maths), Chen (Biology, Physics), Devi (Chemistry, Maths), Eshwar (Chemistry, Physics) — then read off Biology’s adjacency, both triangles, and the forced slot count.',
            solution: [
              'Take the four subjects as vertices: Biology, Chemistry, Maths, Physics.',
              'So, add one edge per student: Biology-Chemistry, Biology-Maths, Biology-Physics, Chemistry-Maths, Chemistry-Physics — five edges on four vertices.',
              'Now, read the adjacency: Biology’s neighbours are Chemistry, Maths and Physics — the largest adjacency in the graph — while Maths and Physics alone share no edge.',
              'Check the triangles: Biology-Chemistry-Maths — Ada’s, Ben’s and Devi’s edges — and Biology-Chemistry-Physics — Ada’s, Chen’s and Eshwar’s; each is three vertices pairwise joined.',
              'Hence the slots: a triangle cannot wear two colours, so the graph is not 2-colourable and three slots are forced — and three suffice, with Biology in slot 1, Chemistry in slot 2, and Maths and Physics together in slot 3.',
            ],
            answer: 'Five edges; Biology’s adjacency is Chemistry, Maths, Physics; triangles Biology-Chemistry-Maths and Biology-Chemistry-Physics; three slots forced and sufficient.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the courier’s answer space at six places and at fifty, and state exactly when the difficulty was decided.',
            solution: [
              'Take the delivery day as the object wears it: a permutation of the five non-depot stops, read from the fixed depot T1 and closed with the return home.',
              'So, count at six places: five choices for the first stop, then four, three, two, one — $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ orderings, and the engine walked every one in seat 1.2, pricing the best tour at 46 blocks.',
              'Now, grow the day to 50 stops: the answer space prices at 254,251,200 orderings already — beyond any machine’s patience before the parcels go stale.',
              'Check when the price was set: at the naming, not at the algorithm — the moment the story was modelled as a permutation, its search space was counted in principle, and no later rule choice changes it.',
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
            q: 'The examinations office first proposed modelling the clash story as a permutation of the four subjects. Argue the object down: why does the permutation model fail, and what does the graph model make visible that the enrollment table does not?',
            solution: [
              'Take the proposal seriously before refusing it: a permutation of Biology, Chemistry, Maths and Physics is a well-defined object, so the refusal must be about fit, not about existence.',
              'So, test it against the constraint: the office’s iron rule is pairwise — no two subjects sharing a student may share a slot — and a permutation expresses one global order, not pairwise facts; nothing in an ordering records that Biology clashes with Chemistry while Maths does not clash with Physics.',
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
