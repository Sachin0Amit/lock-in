import type { Block } from '../../../src/data/library/types'

function db14ShelfMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  return `<svg viewBox="0 0 780 470" role="img" aria-label="The shelf map: this book, the relational spine, at the center, with four declared arcs pointing to the neighbor books — the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE SHELF MAP — the no-duplication contract</text>
  <rect x="40" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Distributed Systems</text>
  <text x="145" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>replicas · partitions</text>
  <text x="145" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the consistency questions</text>
  <rect x="530" y="60" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="86" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data Engineering</text>
  <text x="635" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>XML · JSON · exchange</text>
  <text x="635" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the internet arc</text>
  <rect x="40" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="145" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>Big Data</text>
  <text x="145" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the post-relational scale-out</text>
  <text x="145" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>key-value · graph · column</text>
  <rect x="530" y="340" width="210" height="76" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>
  <text x="635" y="366" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>the Mathematics shelf</text>
  <text x="635" y="386" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the logic ground</text>
  <text x="635" y="404" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>rules · recursion · fixpoints</text>
  <rect x="280" y="190" width="220" height="110" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="390" y="212" text-anchor="middle" font-size="13" font-weight="600" fill="#2563eb" ${halo}>THIS BOOK</text>
  <text x="390" y="232" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the relational spine</text>
  <text x="390" y="250" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>ER · algebra · SQL</text>
  <text x="390" y="268" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>normalization · transactions</text>
  <text x="390" y="286" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>concurrency control</text>
  <line x1="302" y1="196" x2="252" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,100 251.1,110.8 258.5,106.8" fill="#d97706"/>
  <line x1="478" y1="196" x2="528" y2="102" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,100 521.5,106.8 528.9,110.8" fill="#d97706"/>
  <line x1="302" y1="296" x2="252" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="250,340 260.4,336.7 255,330.3" fill="#d97706"/>
  <line x1="478" y1="296" x2="528" y2="336" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="530,340 525.1,330.3 519.7,336.7" fill="#d97706"/>
  <text x="276" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the distributed echo</text>
  <text x="504" y="150" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the XML / internet arc</text>
  <text x="276" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the post-relational scale-out</text>
  <text x="504" y="322" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706" ${halo}>the logic ground (deductive)</text>
  <text x="390" y="452" text-anchor="middle" font-size="12" fill="#64748b">declare the arc here · build it there · never twice</text>
</svg>`
}

export const blocks14b: Block[] = [
  {
    kind: 'para',
    text: 'The third graft stores logic beside data. The deductive family’s one-line law: rules + facts. A deductive data model holds base facts — stored rows, exactly the spine’s own material — and rules that derive new facts from old ones, so that the answer to a query can be a conclusion rather than a lookup. The classic notation gives every rule a head and a body: whenever the body’s facts hold, the head holds too, and the engine — not the programmer — does the chasing. In our own advising example the body chains two advising facts and the head asserts the advising line across them:',
  },
  {
    kind: 'equation',
    latex: '\\mathrm{line}(X, Z) \\;\\leftarrow\\; \\mathrm{advised}(X, Y) \\,\\wedge\\, \\mathrm{advised}(Y, Z)',
    note: 'Read it as: for every X, Y and Z, if X advised Y and Y advised Z, then X stands in the advising line to Z. The head is the derived fact; the body is its condition; the rule lives in the database beside the base facts, and heads appear whenever bodies hold.',
  },
  {
    kind: 'para',
    text: 'Now run it on our own ground. Store three base facts — advised(Meera, Arjun), advised(Arjun, Beena) and advised(Beena, Cyrus) — and the rule derives two facts that no table holds: line(Meera, Beena) and line(Arjun, Cyrus). Nothing was typed twice; the conclusions were never stored at all, only earned. When a fourth advising fact arrives — say advised(Cyrus, Devi) — the derived answer grows from 2 facts to 3 without any human re-entering a conclusion, and that is the entire point of rules beside facts: the base stays small and honest, and the consequences follow mechanically.',
  },
  {
    kind: 'para',
    text: 'There is a design dial here that examiners like to turn. A derived fact can be recomputed on every query — pure derivation, always consistent with the rules, sometimes expensive — or materialized into a stored table — fast to read, but it must be re-derived whenever a base fact changes, and a materialized conclusion that outlives its own justification is exactly the inconsistency Lesson 1.1 taught you to distrust. The deductive family’s honest position is that the dial exists and the engine owns it; the model’s job is to make both ends of the dial sound, deriving on demand or maintaining the derived table under control. Notice, finally, the boundary of the one-step rule: line(Meera, Cyrus) does not follow above, because earning it requires applying the rule to the rule’s own output — recursion — and recursion is where the logic ground deepens.',
  },
  {
    kind: 'para',
    text: 'The division of labor matters here more than anywhere else in the census, because the deductive family is where database practice meets mathematical logic. Storing rules beside facts, and firing rules until no new head appears — the fixed point at which the derivation rests — is database engine work, and its SQL-shaped echo, the recursive query, is a genuine Section 9 topic that later chapters of this book will build on relational ground. The pure theory underneath — proof, resolution, the theorems that guarantee a derivation terminates — is the Mathematics shelf’s logic ground, declared here and deliberately not duplicated. This book will teach you to write the recursive query; the Mathematics shelf teaches why the query is guaranteed to stop.',
  },
  {
    kind: 'para',
    text: 'The fourth graft moves the client. The mobile family’s one-line law: data on the move — the database must expect its clients, and sometimes its data, to be in motion. The reference’s census of users says it plainly: the most common application clients are now web browsers and mobile applications, and the typical user — the naïve user of the taxonomy — touches a database daily through a predefined interface without ever writing a query. For that majority the mobile family is invisible until it fails: the app showing stale data in a tunnel, the edit that silently loses at reconcile, the map that cannot say which store is nearest because the phone is offline.',
  },
  {
    kind: 'para',
    text: 'A phone is a database client with three habits a deskbound workstation never had, and each habit prices the model. First, disconnection: the client vanishes and returns, so the client/server shapes of Lesson 1.5’s architecture census — centralized, two-tier, three-tier — become synchronization problems as much as serving problems, and the three-tier form grew precisely so that thin, moving clients could talk to a stable application server instead of to the database directly. Second, location: the phone knows where it is, so every reading arrives as a spatial fact — which is why mobile and spatial are neighboring grafts in practice, and why a transit app is a temporal-mobile-spatial system wearing a single icon. Third, offline editing: two edits to the same fact made in two disconnected places, both believing themselves right — a small, everyday version of the consistency question that the Distributed Systems book owns, and the first entry in the cross-reference ledger below.',
  },
  {
    kind: 'para',
    text: 'The fifth graft gives data a geometry. The spatial family’s one-line law: geometry is data — near and far are queries. Spatial data, in the reference’s plain definition, is data that includes geographic information, and a geographic information system — the GIS — is the engine built to store and query it. The types are shapes: a point for a parcel, a line for a road or a pipe, a polygon for a ward, a campus boundary, a flood line. Where the relational grain offers values that compare and join, the spatial grain offers values that contain, intersect and sit at measured distances from one another.',
  },
  {
    kind: 'para',
    text: 'Watch what becomes computable. Our payroll firm stored addresses as strings — 12 Rose Lane, good for mailing and useless for geometry: the plain table can return the string, but it cannot tell you whether that address lies inside the flood line. A spatial model types the same fact as a point with coordinates, and a family of questions falls out as ordinary query forms: which parcels intersect the new flood line, which pump stands nearest each of them, which employees live within reach of which branch. The history echo below confirms the market that drove the family: spatial data saw widespread use in navigation systems, and the database engines added support rather than cede the ground to file-based map libraries.',
  },
  {
    kind: 'para',
    text: 'Efficiency is the family’s second law. Testing a query shape against every stored shape is hopeless at scale, so spatial engines build indexes that group shapes by the rectangles containing them and prune whole groups at a time — geometry doing for shapes what sorted order does for keys. The machinery belongs to engine ground, Lesson 1.5’s storage manager; the model’s contribution is the typing that makes such indexes possible at all, because an index over bare address strings can only ever deliver the mail. The query shapes the family makes first-class are worth naming once, because the examiner names them too:',
  },
  {
    kind: 'list',
    items: [
      'near — the closest neighbors of a point, ranked by distance',
      'inside — which polygons contain this point',
      'intersect — which shapes cross this line or polygon',
      'within — everything inside a stated distance of a point',
      'window — which map rectangles share content with the query’s window',
    ],
  },
  {
    kind: 'para',
    text: 'Set the five families side by side and the census reads as a contract rather than a catalogue. Each row names the family, states its one-line law, and records the question it promotes to first-class standing — and the final column states, with the shelf’s honesty, where that family’s deep ground is built: some of it in this book’s later chapters, some of it in a neighbor’s.',
  },
  {
    kind: 'table',
    caption: 'The enhanced census at a glance',
    head: ['Family', 'One-line law', 'The question made first-class', 'Deep ground'],
    rows: [
      ['Temporal', 'facts wear timestamps', 'what was true then — and when did we know it?', 'this book, deepened in the transactions chapters'],
      ['Multimedia', 'the blob ground', 'store and stream the bytes — but keep the catalog clean', 'this book; engine storage in Lesson 1.5'],
      ['Deductive', 'rules + facts', 'what follows from what we hold?', 'the Mathematics shelf owns the logic ground'],
      ['Mobile', 'data on the move', 'what happens offline — and who wins at reconcile?', 'client/server shapes in Lesson 1.5; sync in Distributed Systems'],
      ['Spatial / GIS', 'geometry as data', 'what is near, far, inside, intersecting?', 'named here; engine indexing in Lesson 1.5'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the table once more as a grafting manual: nothing in it replaces the trunk. A timestamp is a column family with a clock attached; a blob is a value with bulk; a rule is a table plus logic; a mobile client is a client; a geometry is a typed value. That is why this census precedes the engine tour of Lesson 1.5 — the engine’s components must be able to host all five grafts, and you will read that lesson’s storage manager, query processor and transaction manager with sharper eyes for having met the guests first.',
  },
  {
    kind: 'heading',
    text: 'The Cross-References Declared: A Map of the Shelf',
  },
  {
    kind: 'para',
    text: 'This book is one volume on a shelf, and the shelf has a law: the no-duplication contract. Each arc beyond the relational spine is declared in the paragraph where it naturally arises — named, aimed and handed over — and then built once, in the neighbor book that owns it. The contract is not modesty; it is engineering. A chapter that tried to build the distributed database, the XML pipeline and the NoSQL store alongside normalization and transactions would build all of them badly, and the reader would inherit the wreckage. Better a clean map with honest borders than a thick book with blurry ones.',
  },
  {
    kind: 'para',
    text: 'So the arcs are declared as follows, each in one sentence. The distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book on this shelf. The XML/internet arc — semi-structured exchange, in which data items of the same type may carry different attribute sets, with XML and JSON as its standard carriers — belongs to Big Data Engineering. The post-relational scale-out — the NoSQL systems that traded strict consistency and declarative querying for scale and availability — belongs to Big Data. And the deductive family’s logic ground — rules, proofs, recursion, fixpoints — belongs to the Mathematics shelf. Four arcs, four neighbors, one sentence each: that is the whole map, and the figure draws it.',
  },
  {
    kind: 'figure',
    caption: 'The shelf map. This book — the relational spine carrying ER modelling, relational algebra, SQL, normalization, transactions and concurrency control — sits at the center; the four declared arcs point outward to the neighbor books that build them: the distributed echo to Distributed Systems, the XML / internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf. Declare here, build there, never twice.',
    svg: db14ShelfMapSvg(),
  },
  {
    kind: 'para',
    text: 'The declaration has a history, and the history explains the borders. The 2000s pressed the spine with data that did not fit the row-and-column grain: connection data on social platforms, answered by graph databases; analytics over enormous volumes, answered by column stores and parallel frameworks; semi-structured documents flowing between systems that had never agreed on a schema, answered by XML and JSON exchange. The NoSQL generation answered the same pressures by trading away pieces of the relational contract itself — strict consistency first — and the trade was real, not fashion: flexibility in data shape, scale and availability, purchased with consistency guarantees and declarative querying. Big Data builds that ground; this book builds the standard being departed from, which is precisely why you must know the standard first.',
  },
  {
    kind: 'para',
    text: 'Two fences bound the map, and naming them keeps the chapter tidy. On one side stand the cross-references this chapter has already made to the Operating Systems book — the deadlock echo of its chapters 4 and 5, the file systems of its chapter 7 — because the DBMS engine lives on operating-system ground and says so plainly. On the other side stands the examiner’s ledger: GATE CSE Section 9’s list — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is almost entirely spine, which is why this book’s weight sits where it sits. The families of this lesson appear at the boundary of that ledger, as identification items: a two-line scenario and a one-mark name. When the scenario describes replicas converging, it points over the fence at Distributed Systems; when it describes a key-value store trading consistency for scale, it points at Big Data. The map, read correctly, is also a marking scheme.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why declare instead of build?',
    text: 'The no-duplication contract has a cognitive pay-off, not just a shelf-organizational one: a declared cross-reference tells you the shape of what you are not yet learning. The distributed echo is about copies agreeing; the XML arc is about items of one type carrying different attributes; the scale-out is about trading guarantees for growth; the logic ground is about rules that terminate. Hold those four shapes and you can place almost any database-flavored headline you meet — which is what an educated census is for.',
  },
]
