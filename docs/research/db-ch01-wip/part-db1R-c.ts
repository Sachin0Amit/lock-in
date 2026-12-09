import type { Block } from '../../../src/data/library/types'

// ── Lesson blocks, last third: the doorstep, the quiz, the exercises ──

export const blocks1Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 2, the Relational Model',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next, and the unit’s census promised one explicitly: the relational model, the spine. Stand on the doorstep and look back first. Behind you is one idea in five seats — a priced file problem, a declared contract, an insulated ladder, a census of families, a mapped engine — and, spread over the week just planned, a schedule that keeps it yours. In front of you is Chapter 2, The Relational Model, which takes the three words the census fixed and spends a chapter earning them: relations as tables, attributes as columns, tuples as rows.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 1 plate complete at the left; the Chapter 2 door carrying its promise — relations as tables, attributes as columns, tuples as rows; and Chapter 3, SQL, visible one door beyond.',
    svg: db1RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 2 builds, and on whose ground. The relational model is a theory of data as tables with a small, exact algebra of operations over them, and the algebra proper lives on this library’s Mathematics shelf — that shelf owns the relational algebra, and this book cross-references it rather than duplicating it. Our chapter builds the database side: the model’s vocabulary, its tables and what they mean, and the constraints that keep them honest. The GATE ledger’s relational-algebra line is served exactly this way — named here as the ground under Chapter 2, climbed there where the proofs live.',
  },
  {
    kind: 'para',
    text: 'One door beyond sits Chapter 3, SQL, the language census’s promised subject: the union of the DDL that defines schemas and the DML that manipulates instances, grown into a working language. Everything this unit pinned becomes load-bearing there — you cannot write a table definition without the type-versus-value bloodline, nor read a query’s evaluation plan without the engine census. Beyond that, the book walks its own map: the design chapters grow the contract node, and the engine chapters walk edge 4 one component at a time, from the storage manager’s files and buffers through the query processor’s compiler and optimizer to the transaction manager’s concurrency control and recovery. The doorstep, in other words, is not a door into a new building — it is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 1 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 1 touched each exactly once, as vocabulary. The ER model entered as design talk at the families node; relational algebra as the Mathematics shelf’s ground under Chapter 2; SQL as the DDL-and-DML union that Chapter 3 opens; normalization as the one-fact-stored-once law grown toward a theory; and transactions with concurrency control as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns. Six lines, six touchpoints, all deliberately shallow: the depth is the book’s remaining work, and the first climb is Chapter 2.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each — and it should be taken cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own: every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the three-file cousin’s roster panel, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Our two-file payroll kept payroll.txt and benefits.txt — 6 rows each over the firm’s 6 employees — with the address column riding both files. One employee moves; the payroll copy of the address is updated and the benefits copy is missed. What exactly has the file system produced?',
        options: [
          'Redundancy — the duplication itself is the failure.',
          'Isolation — the two files can no longer be read by one program.',
          'Inconsistency — the two stored copies of one fact now disagree.',
          'An integrity-constraint violation — a declared rule was broken.',
          'A loss of physical data independence — the internal level shifted.',
        ],
        answer: 2,
        explain:
          'Option 2 is right: one fact — the employee’s address — was stored in 2 places, the update reached 1 of them, and the files now disagree; that live disagreement is the inconsistency witness, the thing the redundancy was always going to produce. Option 0 names the precondition, not the failure — redundancy is the duplication at rest, and it only becomes a problem when a copy drifts. Option 1 is the third entry of the file-problem census — files that programs cannot conveniently share — and nothing in the scenario is about access. Option 3 fails because no rule was declared anywhere: integrity is a constraint a database enforces, while these flat files never declared one to break. Option 4 fails because data independence is a property of the schema ladder — internal changes absorbed below — and flat duplicate files have no ladder to lose.',
      },
      {
        q: 'The instructor relation instructor(ID, name, dept_name, salary) has 4 columns. At time t1 its instance holds 4 rows; after one hire, at time t2, it holds 5. What changed between the snapshots?',
        options: [
          'The schema — a fifth column was added.',
          'Both — every hire rewrites the design.',
          'The instance grew and dragged the schema with it.',
          'Only the instance — 4 rows became 5 — while the 4-column schema held.',
          'Neither — a relation’s contents are fixed at creation.',
        ],
        answer: 3,
        explain:
          'Option 3 is right because the contract splits the world exactly once: the schema is the type — the 4-column design — and the instance is the values at a moment; a hire inserts a tuple, moving the instance from 4 rows to 5 while the design holds. Option 0 confuses tuples with attributes: a hire adds a row, while a fifth column would be a schema change requiring a new declaration. Option 1 invents churn the witness rules out — the design is untouched by data events. Option 2 is half right and wholly wrong: the instance did grow, but the schema held, and saying it dragged the schema along reverses the contract’s whole lesson. Option 4 contradicts the census outright — the instance is the moving part, and 4 rows then 5 is the pinned witness.',
      },
      {
        q: 'An administrator adds a new index and reorganizes the physical file layout. No external view and no application program is rewritten. Which independence does this witness, and in which direction?',
        options: [
          'Physical — the internal level changed without breaking the conceptual level.',
          'Logical — the conceptual level changed without breaking the external views.',
          'Both at once — a reorganized file exercises the whole ladder.',
          'Neither — an index is part of the conceptual schema, so nothing was insulated.',
          'Schema independence — the instance changed without touching the schema.',
        ],
        answer: 0,
        explain:
          'Option 0 is right: indexes and file layouts live at the internal level, and physical data independence is exactly the internal level changing while the conceptual level — and everything above it — holds; the direction census calls this the everyday independence. Option 1 swaps the direction: logical independence is the rarer event where the conceptual schema itself is recombined while the external views survive. Option 2 overstates the witness — only the internal band moved, and one band at a time is the whole point of insulation. Option 3 misplaces the index: it is an internal structure serving retrieval, not a conceptual fact about the enterprise. Option 4 muddles the bloodlines — type versus value is a contract about data, not a claim about storage changes, and no instance event is in play here at all.',
      },
      {
        q: 'Which census lists temporal, multimedia, deductive, mobile and spatial / GIS — five families?',
        options: [
          'The classic model census.',
          'The enhanced-model census.',
          'The levels census.',
          'The engine census.',
          'The architecture census.',
        ],
        answer: 1,
        explain:
          'Option 1 is right: seat 1.4’s enhanced census counts exactly those 5 families — time-stamped facts, the blob ground, rules plus facts, field mobility, and regions with routes. Option 0 is the census next door: the classic model census has 4 families — relational, network, hierarchical, object-based — with relational the spine that the enhanced five extend. Option 2 counts levels, not families: external, conceptual, internal. Option 3 counts the engine’s 3 components — the storage manager, the query processor, the transaction manager. Option 4 counts deployment shapes — centralized, two-tier, three-tier — from the architecture census. The quick exam tell: five names that describe kinds of data are families; names that describe where data lives are levels or tiers.',
      },
      {
        q: 'Which set names the storage manager’s four sub-components in our engine census?',
        options: [
          'The DML compiler, the query interpreter and the query optimizer.',
          'Concurrency control, recovery and the deadlock echo.',
          'The file manager, the buffer manager and the DDL interpreter.',
          'The external, conceptual and internal schemas.',
          'The file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter.',
        ],
        answer: 4,
        explain:
          'Option 4 is right: the storage manager’s census counts 4 — the file manager, the buffer manager, the authorization and integrity manager and the DDL interpreter — the 4 in the engine’s 4 / 3 / 3. Option 0 is the query processor’s census of 3, one band up from where the question points. Option 1 is the transaction manager’s 3 — concurrency control, recovery, the deadlock echo — where the OS book’s ch.4/5 stands behind us. Option 2 is the classic near-miss: it lists 3 of the 4 and silently drops the authorization and integrity manager, so it undercounts. Option 3 leaves the engine entirely — those are the three-schema ladder’s levels, which the engine serves but does not contain.',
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
            q: 'Recount the two-file roster cold: how many rows ride payroll.txt and benefits.txt, how many duplicated values does the firm carry, and what does the duplication census price at d = 2 and at d = 3?',
            solution: [
              'Take the roster as pinned: 6 employees; payroll.txt holds 6 rows of name, address and salary; benefits.txt holds 6 rows of name, address and plan.',
              'So, the record runs $6 + 6 = 12$ rows, and because the address column rides both files, each of the 6 addresses is stored twice — 6 duplicated values.',
              'Now price the census: at d = 2, one employee’s move touches 2 copies, and one missed copy makes the two files disagree — the inconsistency witness.',
              'Check d = 3 the same way: a third riding file would make every move touch 3 copies, with 2 fresh ways to miss and disagree.',
              'Hence redundancy, inconsistency and the update anomaly are all priced on the same d, and the database answer is the law: one fact stored once.',
            ],
            answer: '12 rows; 6 duplicated values; d = 2 → 2 copies per move; d = 3 → 3.',
          },
          {
            q: 'State the schema-versus-instance contract in one sentence per side, then replay the instructor witness: how many columns, and how many rows at t1 and t2?',
            solution: [
              'Take the contract as pinned: the schema is the type — the declared design — and the instance is the set of values present at a given moment.',
              'So, the instructor schema is the 4-column design instructor(ID, name, dept_name, salary), fixed until the design itself changes.',
              'Now replay the snapshots: the instance holds 4 rows at t1 and 5 rows at t2, the difference being exactly one hire.',
              'Check the lesson: the instance moved — 4 rows became 5 — while the schema held unchanged.',
              'Hence the contract’s one-line rule: data events move the instance; design events move the schema, and they are rarer by design.',
            ],
            answer: 'Schema = the type; instance = the values at a moment; 4 columns; 4 rows then 5.',
          },
          {
            q: 'Name the three levels of the schema ladder and both independences with their exact directions; then say which independence is the everyday one and why.',
            solution: [
              'Take the ladder as pinned: external — the views; conceptual — the logical whole; internal — the physical files.',
              'So, logical data independence means the conceptual level changes without breaking the external views.',
              'Now the second direction: physical data independence means the internal level changes without breaking the conceptual level.',
              'Check the direction census: physical is the everyday one — a new index, a reorganized file — because storage is tuned constantly; logical is the rarer event — a recombined relation — and the view layer absorbs it.',
              'Hence the ladder’s promise: change lands on one band at a time, and whatever is written against a higher band survives what happens below it.',
            ],
          },
          {
            q: 'List the five enhanced families with a one-phrase tell for each, and say which census the relational spine belongs to instead.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS.',
              'So, the tells: temporal time-stamps facts; multimedia carries the blob ground; deductive stores rules plus facts and derives new ones; mobile follows field crews and intermittent links; spatial / GIS stores regions and routes.',
              'Now place the spine: the relational family belongs to the classic model census — relational, network, hierarchical, object-based — 4 families, with relational as the spine.',
              'Check the boundary: the enhanced five extend the spine — time-stamping, carrying, deriving, moving and placing what is still, at the core, tabular data.',
              'Hence a hospital’s time-stamped diagnosis and a map’s stored route both ride tables underneath; the family tells you what was added, never what was replaced.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A housing office keeps three files over the same 6 tenants — rent-rolls.txt, repairs.txt and notices.txt — and the address column rides all three. Price the cousin: total rows, address values stored, copies touched by one move, and the redundant count.',
            solution: [
              'Take the cousin as the roster priced at d = 3: 3 files, each holding 6 rows — one row per tenant per file.',
              'So, the files together carry $6 \\times 3 = 18$ rows, and the address column rides all three, so each tenant’s address is stored 3 times — 18 stored address values.',
              'Now price a move: one tenant relocating must touch 3 copies of one address, and each missed copy leaves at least two files disagreeing.',
              'Check the redundancy: 18 stored values serve 6 facts, so $18 - 6 = 12$ of them are redundant copies.',
              'Hence the cousin scales the original exactly — the two-file roster priced d = 2 with 6 duplicated values; the three-file cousin prices d = 3 with 12 — and the database answer is unchanged: one fact stored once.',
            ],
            answer: '18 rows; 18 stored addresses for 6 facts; one move → 3 copies; 12 redundant.',
            figures: [
              {
                caption: 'The three-file cousin: rent-rolls.txt, repairs.txt and notices.txt each carry 6 rows with the address column riding all three — 18 stored address values for 6 facts — while the database panel on the right stores each address once, with nothing left to miss.',
                svg: db1RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'A club keeps member(ID, name, city, fee) — 4 columns. At t1 the instance holds 4 rows; one join later, at t2, it holds 5. For each event, say whether it moves the schema or the instance: (a) the join; (b) a fee correction rewriting one stored value; (c) adding a phone column; (d) a year passing with no data change.',
            solution: [
              'Take the contract: schema = the type, instance = the values at a moment; the relation has 4 columns and runs 4 rows at t1, 5 at t2 — the same shape as the instructor witness.',
              'So, event (a), the join, inserts a tuple: the instance grows, 4 rows → 5, and the 4-column schema holds — an instance event.',
              'Now event (b): a fee correction rewrites one stored value — a new moment, new values — so the instance changes again and the schema does not.',
              'Check event (c): adding a phone column changes the declared design — a schema event, the rarer kind, owned by the DDL side of the language census.',
              'And event (d): a year of no data change moves nothing — the schema holds and the instance simply is whatever values are present, unchanged.',
              'Hence the cousin replays the seat’s rule exactly: data moves the instance, design moves the schema, and time alone moves nothing.',
            ],
          },
          {
            q: 'Five changes are proposed to a running database: (i) a new index; (ii) a reorganized file layout; (iii) one relation recombined into two; (iv) a new external view for the registrar’s office; (v) a column added to the conceptual schema. For each, say which independence it exercises — physical, logical, both or neither — and in which direction.',
            solution: [
              'Take the direction census as pinned: physical means the internal level changes while the conceptual holds; logical means the conceptual changes while the external views hold.',
              'So, (i) the new index and (ii) the reorganized layout are internal-level storage work — each exercises physical data independence, the everyday direction.',
              'Now (iii): recombining one relation into two changes the conceptual schema while the views above must survive — logical data independence, the rarer event, absorbed by the view layer.',
              'Check (iv): defining a new view adds to the external level itself; no lower band changed, so it exercises neither independence — it is the layer that does the absorbing.',
              'And (v): adding a column to the conceptual schema is another logical change — external views that name only their own columns survive it.',
              'Hence the drill’s pattern: storage work rides physical independence, design work rides logical independence, and view work is the shock absorber itself.',
            ],
          },
          {
            q: 'Match each job to its owning component or sub-component: (a) translating DML statements into low-level file-system commands; (b) choosing the lowest-cost evaluation plan; (c) keeping concurrent executions conflict-free; (d) fetching data from disk into main memory and deciding what to cache; (e) testing user authority and integrity constraints.',
            solution: [
              'Take the engine census: 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses 4 / 3 / 3.',
              'So, (a) belongs to the storage manager, the interface between the low-level data and the programs above it, with the file manager beneath the translation.',
              'Now (b): choosing the lowest-cost plan is the query optimizer, one of the query processor’s 3, beside the DML compiler and the query interpreter.',
              'Check (c): conflict-free concurrency is concurrency control, owned by the transaction manager, whose census runs 3 — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'And (d) with (e): the buffer manager fetches and caches pages from disk, and the authorization and integrity manager tests authority and constraints — both sit in the storage manager’s 4-part census.',
              'Hence every job lands in exactly one box of the 4 / 3 / 3, and no job is orphaned — the match is the census read upside down.',
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the inconsistency witness (seat 1.1’s ground) and the item on the enhanced census (seat 1.4’s ground). Using the unit’s dependency graph, plan a minimal restudy route: which seats to revisit, in what order, and what each hop recaps.',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 1.1 → 1.2 → 1.3 → 1.4 → 1.5, with 1.2 → 1.4 (families are schema languages) and 1.3 → 1.5 (the engine serves the levels).',
              'So, the first miss points at seat 1.1: the two-file roster — 12 rows, 6 duplicated values, d = 2 — and the witness you misread was the missed update that turns stored redundancy into disagreement.',
              'Now the second miss points at seat 1.4 — the 5-family enhanced census — but the cross edge says the fix begins earlier: the classic 4-family model census is seat 1.2’s vocabulary, and the enhanced families are defined as extensions of that spine.',
              'Check what the route can skip: neither miss touches the ladder (1.3) or the engine (1.5), so this week needs neither — the hop from 1.2 to 1.4 is a vocabulary hop, not a levels hop.',
              'Hence the minimal route is 1.1 → 1.2 → 1.4 in dependency order, and each hop carries a bloodline: one fact stored once from 1.1 to 1.2, type versus value from 1.2 into the census talk at 1.4.',
            ],
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 1.1 → 1.2 → 1.3 → 1.4 → 1.5 plus the cross edges 1.2 → 1.4 and 1.3 → 1.5, with this run’s two missed seats marked in red and the restudy route 1.1 → 1.2 → 1.4 read straight off it.',
                svg: db1RDependencySvg(),
              },
            ],
          },
          {
            q: 'Design the database answer for the three-file housing cousin: state where each tenant’s address lives, then count the address updates the office performs if all 6 tenants move within a year — first under the three files, then under your design.',
            solution: [
              'Take the law first: one fact stored once — a tenant’s address is one fact, so it lives in exactly one place, a tenants table the other files reference by name or identifier.',
              'So, under the files, each move must touch d = 3 copies; with 6 tenants moving, the office performs $6 \\times 3 = 18$ address updates, each one a fresh chance to miss.',
              'Now under the design: each move touches exactly 1 stored fact, so the same year costs 6 updates — one per tenant, with no disagreement window at all.',
              'Check the arithmetic against the roster’s own census: the two-file original stored $6 \\times 2 = 12$ address values for 6 facts, and the cousin’s files store $6 \\times 3 = 18$ for the same 6 — the difference is pure redundancy, copies that exist only to be missed.',
              'Hence the design cuts the update work by the factor d itself — from 18 touches to 6 — and, better, removes the failure mode: with one copy there is nothing left to miss.',
            ],
            answer: 'Files: 6 × 3 = 18 updates; design: 6 updates — one stored fact per tenant.',
          },
          {
            q: 'Name the enhanced family for each sketch, then name the single engine census that serves all of them: (a) a hospital time-stamps every diagnosis with its validity interval; (b) a navigation service stores routes and regions; (c) a film archive stores posters and trailers; (d) a field-crew application syncs when a link appears; (e) a system derives new facts from stored rules.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS — the 5 families that extend the relational spine.',
              'So, (a) is temporal — time-stamped facts; (b) is spatial / GIS — routes and regions; (c) is multimedia — the blob ground.',
              'Now (d) is mobile — field crews and intermittent links; (e) is deductive — rules plus facts deriving new facts.',
              'Check the second half of the question: whichever family speaks at the conceptual level, the machinery below is the same census — the storage manager, the query processor, the transaction manager, 3 components with sub-censuses 4 / 3 / 3.',
              'Hence the census’s own lesson: families are vocabulary, the engine is machinery, and the map’s edge 4 — the families ride the engine — is what makes one engine census enough for all five sketches.',
            ],
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions, concurrency control. Map each subject to where Unit 1 touched it and to where the book takes it deeper.',
            solution: [
              'Take the ledger line as the exam’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the ER model entered as design vocabulary at the families node — conceptual-level talk about shapes; relational algebra was named as the Mathematics shelf’s ground under Chapter 2.',
              'Now SQL appeared as the language census — the DDL that defines and the DML that manipulates — with Chapter 3 owning the full treatment.',
              'Check the remaining three: normalization is the one-fact-stored-once law grown toward a design theory; transactions and concurrency control entered as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'Hence Unit 1 is the opening rung: every ledger line named, none yet climbed — and the first climb is the doorstep ahead, Chapter 2, the relational spine.',
            ],
          },
        ],
      },
    ],
  },
]
