import type { Block } from '../../../src/data/library/types'

// ── Lesson blocks, middle third: the bloodlines, then the week plan ──

export const blocks1Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws for the Whole Book',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 1 said; a bloodline tells you what the whole book will keep saying. In this book’s sense, a bloodline is a law that entered quietly in one seat of the unit and then recurs in every chapter that follows — the connective tissue that makes many chapters one book rather than separate furniture. Unit 1 leaves exactly three: one fact stored once, the distinction between type and value, and insulation through the two independences. Each deserves a full recall here, because from Chapter 2 onward each will be assumed — used, relied on, built upon — but never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the whole book’s law: one fact stored once. The two-file roster earned it the hard way — the address of each of 6 employees stored twice, 12 rows of record for 6 people, and a move that had to touch 2 copies or leave the files disagreeing. The law itself is a design law, not a hardware one: nothing about disks forbids duplication, and nothing about files enforces singularity; the shape of the data — which fact lives where — is a decision, and the law says to make it deliberately and make it once. Everything else in this book is, in one way or another, machinery for keeping that decision.',
  },
  {
    kind: 'para',
    text: 'The seat priced the law with the duplication census, and the price restates cleanly as arithmetic. If n facts ride d files, the stored copies number $n \\cdot d$, and the redundant ones — copies beyond the one true value each — number $n \\cdot (d - 1)$. On the roster, $n = 6$ and $d = 2$: 12 stored address values, of which 6 are redundant, exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would store 18 values, 12 of them redundant, and every move would touch 3 copies with 2 new ways to miss. The law runs forward from that arithmetic unchanged: normalization — the GATE ledger’s own word for the design theory — is this law grown into a discipline, and even the engine’s data dictionary obeys it, storing the metadata about which facts exist exactly once, in one place the system owns.',
  },
  {
    kind: 'equation',
    latex: '\\text{stored copies} = n \\cdot d, \\qquad \\text{redundant copies} = n \\cdot (d - 1)',
    note: 'The roster’s own numbers: $n = 6$ employees. At $d = 2$ the files hold $6 \\cdot 2 = 12$ address values, and the redundant $n \\cdot (d-1) = 6$ are exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would hold 18 values, 12 of them redundant.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is type versus value: the schema is the type, the instance is the values at a moment, and the two live different lives. The instructor witness earned the distinction — instructor(ID, name, dept_name, salary), a 4-column schema, with an instance that ran 4 rows at time t1 and 5 at t2 after one hire — and Illustration 2 below replays the whole thing as a chain you can recite. The programming analogy is exact and worth keeping: a declared record type and the values its variables hold at some instant are different things, and confusing them is a category error in either world. The bloodline also explains the language census: a data-definition language speaks to the schema — it declares and changes types — while a data-manipulation language speaks to the instance — it retrieves, inserts, deletes and modifies values. SQL unites the two, which is why Chapter 3 can treat one language instead of two, but the seam it hides is exactly this bloodline.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The contract replayed — one hire, two snapshots',
    steps: [
      'Take the schema as declared: instructor(ID, name, dept_name, salary) — 4 columns, fixed until someone changes the design itself.',
      'So, snapshot t1: the instance holds 4 rows — 4 tuples, each carrying one value for ID, name, dept_name and salary.',
      'Now let one hire happen: a fifth tuple is inserted, and snapshot t2 holds 5 rows.',
      'Check what moved and what held: the instance changed — 4 rows became 5 — while the schema is the same declaration it was the day before.',
      'Hence the contract’s lesson in one line: the hire is an instance event; only a design change — a new column, a renamed relation — is a schema event, and the two kinds of change have different owners, different tools and very different frequencies.',
    ],
    answer: 'The instance moved 4 rows → 5 rows; the 4-column schema held.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is insulation, and it is the engine’s reason for existing. Logical data independence lets the conceptual level change without breaking the external views; physical data independence lets the internal level change without breaking the conceptual one; and the direction census belongs with the definitions — physical is the everyday independence, because storage is tuned constantly with a new index or a reorganized file, while logical is the rarer event, a recombined relation, absorbed by the view layer. Run it forward and every engine part becomes an insulation story: the buffer manager may change its caching policy and no query may notice — physical; a schema may be recombined into a better shape and the views above may survive — logical, the hardest-won independence in practice. Even the deadlock echo at the transaction manager’s side is insulation, since concurrency control insulates each program from the interleavings of the others. When the engine chapters arrive, keep asking what each component insulates: the answer is always one of these two directions.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'schema', def: 'the type of the data — the declared design that holds while the values change; instructor(ID, name, dept_name, salary) is a 4-column schema.' },
      { term: 'instance', def: 'the values present at a given moment — 4 rows at t1, 5 at t2 after one hire; the instance moves, the schema holds.' },
      { term: 'data model', def: 'the conceptual toolkit for describing data, relationships, semantics and constraints; the census counts 4 classic families and 5 enhanced ones.' },
      { term: 'physical data independence', def: 'the internal level changes — a new index, a reorganized file — without breaking the conceptual level; the everyday direction.' },
      { term: 'logical data independence', def: 'the conceptual level changes — a recombined relation — without breaking the external views; the rarer event, absorbed by the view layer.' },
      { term: 'DBMS', def: 'a database-management system: interrelated data plus the programs that store and retrieve it; the engine census counts its 3 components.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'Store each fact once, declare its shape in a schema, and insulate the levels through the two independences — do all three and you have a database rather than a pile of files. Break any one and the other two pay: duplication breaks the contract, an undeclared shape breaks the insulation, and an uninsulated engine rewrites the one-fact law every time it tunes itself.',
  },
  {
    kind: 'heading',
    text: 'The Spaced-Repetition Week Plan',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is not a moral failing but the ordinary behavior of memory — and the honest fix is spacing: short passes on separate days outlast one long reread by a margin every student eventually meets. The unit was built to be spaced: five seats, one engine each, every engine with its own small set of pinned counts, so a week can carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day — the point is recurrence, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order: Day 1, the two-file roster — 12 rows across payroll.txt and benefits.txt, 6 duplicated values, priced at d = 2 and d = 3; Day 2, the contract — the 4-column instructor relation and its 4-then-5 instance; Day 3, the ladder — the 3 levels and the 2 independences with their directions; Day 4, the families — the 4 classic and the 5 enhanced; Day 5, the engine — the 3 components and the 4 / 3 / 3 sub-censuses. Day 6 redraws the concept map from memory, all four edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read the opening of Chapter 2 ahead, so the relational spine arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: Days 1-5 recall one seat each in census order — the roster, the contract, the ladder, the families, the engine; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 2 at the doorstep.',
    svg: db1RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page, and only then open the seat to verify; the gap between what you produced and what is pinned is the day’s actual work, and what comes easily can be shortened while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 6 is where the ladder ahead lands: the quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the new cousins and matches, L3 for synthesis across seats — spanning all five content seats, with two of them carrying solution figures because a roster’s arithmetic and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly rather than abandoning it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 rather than skipping a day — the spacing is the mechanism, and the seats are not independent, so a clean contract recall makes the ladder day cheaper. If a day fails twice, do not reread the whole seat: go to the pinned line that would not come, restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose — reading ahead is a preview, not a study session, and its only job is that Chapter 2’s first page finds you already oriented.',
  },
]
