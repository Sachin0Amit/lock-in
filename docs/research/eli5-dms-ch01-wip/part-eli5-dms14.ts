
// ---------------------------------------------------------------------------
// seat 14 part part-db14-a.ts
// ---------------------------------------------------------------------------

function db14ModelTreeSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const leafX: number[] = [20, 168, 316, 464, 612]
  const names: string[] = ['TEMPORAL', 'MULTIMEDIA', 'DEDUCTIVE', 'MOBILE', 'SPATIAL / GIS']
  const laws: string[] = ['time-stamped facts', 'the blob ground', 'rules + facts', 'data on the move', 'geometry as data']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const cx = leafX[i] + 64
    leaves += `<rect x="${leafX[i]}" y="48" width="128" height="52" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`
    leaves += `<line x1="${cx}" y1="100" x2="380" y2="186" stroke="#d97706" stroke-width="1.5"/>`
    leaves += `<text x="${cx}" y="70" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>${names[i]}</text>`
    leaves += `<text x="${cx}" y="89" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${laws[i]}</text>`
  }
  return `<svg viewBox="0 0 760 450" role="img" aria-label="The model tree: a relational trunk rooted in the hierarchical and network ancestors, with five enhanced branches — temporal, multimedia, deductive, mobile and spatial or GIS, each with its one-line law." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE MODEL TREE — one spine, five grafts</text>
  ${leaves}
  <rect x="280" y="190" width="200" height="150" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="380" y="246" text-anchor="middle" font-size="14" font-weight="600" fill="#2563eb" ${halo}>RELATIONAL</text>
  <text x="380" y="268" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the spine of this book</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>relations · attributes · tuples</text>
  <text x="380" y="312" text-anchor="middle" font-size="12" font-weight="600" fill="#7c3aed" ${halo}>the census: 5 branches</text>
  <line x1="150" y1="340" x2="610" y2="340" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="350" y1="340" x2="270" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <line x1="410" y1="340" x2="490" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <rect x="170" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="390" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="270" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hierarchical — an ancestor</text>
  <text x="490" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>network — an ancestor</text>
  <text x="380" y="434" text-anchor="middle" font-size="12" fill="#94a3b8">the ancestors root the trunk; the enhanced families graft above the tables</text>
</svg>`
}

export const blocks14a: Block[] = [
  {
    kind: 'heading',
    text: 'The Spine Is Not the Whole Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 closed its census of data models with four record-based families. The relational model was the spine. The network and hierarchical models were the disk-era ancestors. And the object-based family carried programming objects into the record world. Can you picture that shelf of four? That census was honest, but deliberately partial. It counted only the families that shape data in the same fundamental way — as fixed-format records gathered into tables, networks or trees. Each of them answers the same three questions: what is stored, how the pieces relate, and which constraints hold. Within that inner contest the relational model won, and Lesson 1.2 said so without ceremony: a vast majority of deployed database systems stand on it today. This book will spend most of its pages earning that sentence. Why? Because the examiner’s ledger is almost entirely spine work. That ledger is the ER model, relational algebra, SQL, normalization, transactions and concurrency control of GATE CSE Section 9.',
  },
  {
    kind: 'para',
    text: 'Yet the spine is not the whole tree, and pretending otherwise would be this course’s first dishonesty. So walk through a modern enterprise with me, like visiting a giant library. Look closely at the data there. It has grown features the plain table never promised. Some facts were true only for a while, and people still ask questions about that past. Some values are far bulkier than any row — a recorded lecture, a scanned form. Some conclusions follow from stored facts by rule, not by lookup. Some clients drop off the network in a tunnel and reconcile their edits later. And some data is geometry, where near and far must be computed, not guessed from an address string. Database research answered each of these pressures with a family of its own. The families multiplied because the pressures did not cancel one another — a single hospital system may need three of them at once. This lesson takes the full census of what the field calls the **enhanced data models**. And it takes that census the way an examiner reads a syllabus: by name, and by the one-line law each family answers for.',
  },
  {
    kind: 'para',
    text: 'The route is short and strict. Here it is, in three small steps. Step one: meet the five families themselves — temporal, multimedia, deductive, mobile and spatial. Each is defined at first use. Each is priced against the spine by the same question: what does this family make first-class that the plain table handles badly? Step two: the cross-references get declared. Which neighbor book on the CS shelf owns which arc? The **no-duplication contract** answers, and it keeps this book honest about its own boundary. Step three: the history echo. How did the ancestors, Codd’s relational turn and the NoSQL generation lead — in that order — to exactly this census? Throughout, the examination lens stays live. The model families are standing identification questions in GATE CSE Section 9 and UGC NET Unit 4. So this lesson reads them the way those papers write them.',
  },
  {
    kind: 'heading',
    text: 'The Enhanced Census: Five Families Past the Tables',
  },
  {
    kind: 'para',
    text: 'First, the name for the whole family of families. An **enhanced data model** keeps the record world’s habit — a collection of conceptual tools for describing data, relationships, semantics and constraints. But it lifts one dimension the plain table holds only awkwardly — such as time, bulk, inference, motion or geometry — and makes it a first-class citizen, with its own types and its own query forms. The census is engine-checked at exactly five families. The figure below draws it as a tree, because that is what the field has become. One relational trunk, rooted in the hierarchical and network ancestors, carries five grafts above the tables. Does the drawing say the trunk is obsolete? Quite the opposite. Every graft assumes the trunk and expects to be served by it. Read the tree once, from root to crown, and you hold this entire lesson in a single image.',
  },
  {
    kind: 'figure',
    caption: 'The model tree. The relational trunk — the spine of this book — stands on the two ancestors named in Lesson 1.2, hierarchical and network. Five enhanced branches graft above the tables: temporal, multimedia, deductive, mobile and spatial / GIS, each carrying its one-line law. The object-based family of Lesson 1.2’s four-family census also grafts here in practice; the drawing keeps to the five enhanced families so the census stays sharp.',
    svg: db14ModelTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the tree',
    steps: [
      'Take the drawing just as it stands. One trunk says RELATIONAL — the spine of this book. It stands on the disk-era ground. Two gray roots hold it from below, labeled hierarchical and network — the ancestors named in Lesson 1.2’s four-family census.',
      'So, count the grafts above the trunk. Five branches: temporal, multimedia, deductive, mobile and spatial / GIS. Each wears its one-line law: time-stamped facts, the blob ground, rules + facts, data on the move, geometry as data.',
      'Now, check the drawing’s arithmetic against the chapter’s censuses. The trunk plus its two drawn roots are 3 of Lesson 1.2’s 4 record-based families, with object-based the fourth. Object-based is left off this drawing so the enhanced census stands alone. And the 5 branches are Lesson 1.4’s enhanced census.',
      'Check, again, that no branch claims to replace the trunk. Each graft extends the tables. A timestamp is a column with a clock attached. A blob is a value with bulk. A rule is a table plus logic. A mobile client is a client. A geometry is a typed value.',
      'Hence the reading habit the examiner expects. You get a scenario, and you name the family. That one-mark identification is the standing boundary question this lesson trains.',
    ],
    answer: 'The tree holds 1 trunk, 2 ancestors and 5 enhanced branches. The census is 5 families. And the identification habit — question first, family second — is the point.',
  },
  {
    kind: 'para',
    text: 'Now the first graft steps up, and it interrogates the snapshot itself. Remember the instructor relation from Lesson 1.2 — instructor(ID, name, dept_name, salary), four columns. Its instance held 4 rows at time t1. Then one person was hired, and at time t2 it held 5 rows. That little pair of moments was the chapter’s first proof: the instance changes while the schema holds. But look closely at what the pair quietly hides. At t2, the t1 instance is simply gone. Unless someone exported it, the four-row world is no longer a question the database can answer. Have you ever kept only the newest drawing and thrown the old ones away? Then you know the ache. An enterprise that must answer a question about what it believed in March, and can only shrug, is an enterprise keeping its history in spreadsheets. The temporal family exists because snapshots are not enough.',
  },
  {
    kind: 'para',
    text: 'The temporal family’s one-line law: facts wear timestamps, because the truth itself has a history. A **temporal data model** stores time-stamped facts. And it splits one blurry thing into two clocks. Clock one is called **valid time**. It is the period during which a fact was true in the world — when the employee actually lived at the address. Clock two is called **transaction time**. It is the period during which the database system itself held the fact on record — when the system stored the change. The two clocks are independent by nature. The world moves when it moves. The record catches up when it catches up. An honest model refuses to pretend otherwise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two times, defined',
    text: 'Valid time — the period during which a fact is true in the enterprise’s world. Transaction time — the period during which the database system has the fact on record. In five-year-old words: valid time is when it really happened in the world; transaction time is when the notebook wrote it down. When a fact is recorded the moment it becomes true, the two clocks align. When it is recorded late, corrected late or backdated, they separate — and only a model storing both can say which is which. A **bitemporal model** keeps both times on every fact. An **AS OF query** asks what the record believed at a chosen moment.',
  },
  {
    kind: 'para',
    text: 'Plain tables forget. That is this family’s indictment of the snapshot. Remember the payroll system of Lesson 1.1? After an employee moved, it ran its UPDATE. The old address did not retire into an archive. It died in place, overwritten by the new value. Lesson 1.1 priced that walk as a consistency problem. The address column rode both payroll.txt and benefits.txt — 12 rows across 2 files for 6 employees, with d = 2 — and one missed copy left the files disagreeing. Now the temporal family prices the same walk a different way. Even a flawless, instant, single-copy update destroys history. Why? Because the row after the UPDATE no longer testifies to the world before it. Redundancy was a storage disease. Snapshot-only storage is a memory disease. And no amount of normalization cures a memory disease. The cure is a model in which the old fact survives its own update.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The two times',
    steps: [
      'Take the facts of our own walk, with their clocks attached. Meera lived at 12 Rose Lane from January. She actually moved to 47 Canal Street on 1 March. The payroll system learned of the move and ran its UPDATE on 9 March.',
      'So, place the new fact on both clocks. Its valid time begins on 1 March — the world’s moment. Its transaction time begins on 9 March — the system’s moment. The two beginnings sit $9 - 1 = 8$ days apart, and that gap is the blind week.',
      'Now, ask the plain table the two questions. On 5 March it still answers 12 Rose Lane — stale about the world, but honest about the record. On 12 March it answers 47 Canal Street, and it has already forgotten that 12 Rose Lane was ever true, because the UPDATE killed the old row.',
      'Check, with the bitemporal model in hand. The old fact keeps valid time from January to 1 March, with transaction time running from mid-January. The new fact keeps valid time from 1 March, with transaction time from 9 March. And the blind week — the world moved first, the record caught up later — becomes a drawn, inspectable region rather than an embarrassment.',
      'Hence the family’s query forms. Asking what was true on 1 March is a valid-time cut. Asking what we believed on 10 April — the AS OF question — is a transaction-time cut. Only a model that kept both clocks can answer the second one truthfully.',
    ],
    answer: 'Valid time from 1 March, transaction time from 9 March, an 8-day blind week, and an old fact that survives its own update. That is the temporal contract.',
  },
  {
    kind: 'para',
    text: 'This is the family that banks, hospitals and tax authorities reach for. Their pasts can be questioned legally — so the pasts must answer. An account’s balance history. A drug-allergy state that changed twice in a week. A filing amended after submission. Each is a fact whose past must remain a first-class query. The bitemporal plane makes the questioning geometric. Valid time runs along one axis. Transaction time runs along the other. Every fact becomes a region whose edges are the moments at which the world and the record each moved — Exercise 3 draws exactly that panel. And the division of labor keeps our book honest. Time-stamped facts as a model question are ours, here and in the transactions chapters. The physical machinery of keeping old versions alive at scale is engine work, Lesson 1.5’s ground. The deep theory of time in databases belongs to the research literature, which this chapter can only point toward.',
  },
  {
    kind: 'para',
    text: 'The second graft answers bulk. The multimedia family’s one-line law: values may be bulkier than rows — the blob ground. Picture a box of big drawings that will not fit any album page. The database keeps the box. But the box is not a row. A **blob** — a **binary large object** — is a long sequence of bytes. The database stores it and fetches it faithfully. But it does not interpret it. An image. An audio track. A recorded lecture. A scan of a signed contract. The relational grain was built for short, typed, comparable values — an ID, a name, a dept_name, a salary. Its query language shines precisely because the values are small enough to compare, join and aggregate. A lecture recording is none of those things. It is enormous. It is opaque to the algebra. And we want it whole or as a stream — almost never inside a comparison.',
  },
  {
    kind: 'para',
    text: 'Our own campus archive shows the division of labor plainly. The catalog row for a captured lecture is pure spine. Title. Date. Instructor ID. Duration. Small typed columns, perfectly normalizable, and queryable to produce every lecture by one instructor. The recording itself lives on the blob ground: one enormous value referenced by that row. It gets fetched and streamed — not selected and joined. So the engine must grow abilities that Lesson 1.5 will census: large-object storage, buffered streaming, deduplicated versioning. The model’s contribution is honest typing. The row says what the blob is, who owns it and how long it runs. So the catalog stays relational even when the payload refuses to be. The 2000s made this family ordinary: the types of stored data evolved rapidly in that decade, and the engines followed the data.',
  },
  {
    kind: 'para',
    text: 'Now notice what the blob ground does not promise: interpretation. The database can find the row, fetch the bytes and stream them. It cannot watch the lecture. The catalog says the recording runs an hour on index structures, and the engine believes the catalog the way a librarian believes a card. That restraint is the family’s law, not its failure. The moment a system claims to search inside the video, it has left multimedia for information retrieval — a neighboring science with its own shelf. The census draws lines precisely so that each family can be named. And the line here runs between carrying a value and understanding it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census habit',
    text: 'Every family in this lesson is priced the same way. Name the question the plain table answers badly. The family is whatever makes that question first-class. Can you feel the pattern coming? Temporal — what was true then, and when did we know it? Multimedia — store and stream the bytes, but keep the catalog clean. Deductive — what follows from what we hold? Mobile — what happens offline, and who wins at reconcile? Spatial — what is near, far, inside, intersecting? Five questions, five grafts, one trunk. That habit — question first, family second — is exactly how the examiner writes the identification item.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-db14-b.ts
// ---------------------------------------------------------------------------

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
    text: 'The third graft stores logic beside data. The deductive family’s one-line law: rules + facts. Picture a rule card pinned beside your chore chart. It says: if your room is tidy, you may pick tonight’s story. You do not re-argue it each day. The rule does the work. A **deductive data model** holds base facts — stored rows, exactly the spine’s own material — and rules that derive new facts from old ones. So the answer to a query can be a conclusion, not just a lookup. The classic notation gives every rule a head and a body. Whenever the body’s facts hold, the head holds too. And the engine — not the programmer — does the chasing. In our own advising example, the body chains two advising facts, and the head asserts the advising line across them:',
  },
  {
    kind: 'equation',
    latex: '\\mathrm{line}(X, Z) \\;\\leftarrow\\; \\mathrm{advised}(X, Y) \\,\\wedge\\, \\mathrm{advised}(Y, Z)',
    note: 'Read it as: for every X, Y and Z, if X advised Y and Y advised Z, then X stands in the advising line to Z. The head is the derived fact. The body is its condition. The rule lives in the database beside the base facts, and heads appear whenever bodies hold.',
  },
  {
    kind: 'para',
    text: 'Now run it on our own ground. Store three base facts — advised(Meera, Arjun), advised(Arjun, Beena) and advised(Beena, Cyrus). The rule derives two facts that no table holds: line(Meera, Beena) and line(Arjun, Cyrus). Nothing was typed twice. The conclusions were never stored at all — only earned. Now a fourth advising fact arrives — say advised(Cyrus, Devi). The derived answer grows from 2 facts to 3, and no human re-enters a conclusion. That is the entire point of rules beside facts. The base stays small and honest. The consequences follow mechanically.',
  },
  {
    kind: 'para',
    text: 'There is a design dial here that examiners like to turn. A derived fact can be recomputed on every query. That is pure derivation — always consistent with the rules, sometimes expensive. Or it can be materialized into a stored table. That is fast to read — but the table must be re-derived whenever a base fact changes. And a materialized conclusion that outlives its own justification is exactly the inconsistency Lesson 1.1 taught you to distrust. The deductive family’s honest position: the dial exists, and the engine owns it. The model’s job is to make both ends of the dial sound — deriving on demand, or maintaining the derived table under control. Notice, finally, the boundary of the one-step rule. line(Meera, Cyrus) does not follow above. Earning it requires applying the rule to the rule’s own output — recursion. And recursion is where the logic ground deepens.',
  },
  {
    kind: 'para',
    text: 'The division of labor matters here more than anywhere else in the census. Why? Because the deductive family is where database practice meets mathematical logic. Storing rules beside facts, and firing rules until no new head appears — the fixed point at which the derivation rests — is database engine work. Its SQL-shaped echo, the recursive query, is a genuine Section 9 topic, and later chapters of this book will build it on relational ground. The pure theory underneath — proof, resolution, the theorems that guarantee a derivation stops — is the Mathematics shelf’s logic ground, declared here and deliberately not duplicated. This book will teach you to write the recursive query. The Mathematics shelf teaches why the query is guaranteed to stop.',
  },
  {
    kind: 'para',
    text: 'The fourth graft moves the client. The mobile family’s one-line law: data on the move — the database must expect its clients, and sometimes its data, to be in motion. Think of carrying your notebook to the park instead of leaving it on the desk at home. Pages can go out of date while you walk. The reference’s census of users says it plainly. The most common application clients are now web browsers and mobile applications. And the typical user — the naïve user of the taxonomy — touches a database daily through a predefined interface, without ever writing a query. For that majority, the mobile family is invisible until it fails. The app showing stale data in a tunnel. The edit that silently loses at reconcile. The map that cannot say which store is nearest, because the phone is offline.',
  },
  {
    kind: 'para',
    text: 'A phone is a database client with three habits a deskbound workstation never had. Each habit prices the model. First, disconnection. The client vanishes and returns. So the client/server shapes of Lesson 1.5’s architecture census — centralized, two-tier, three-tier — become synchronization problems as much as serving problems. The three-tier form grew precisely so that thin, moving clients could talk to a stable application server instead of to the database directly. Second, location. The phone knows where it is. So every reading arrives as a spatial fact. That is why mobile and spatial are neighboring grafts in practice — and why a transit app is a temporal-mobile-spatial system wearing a single icon. Third, offline editing. Two edits to the same fact, made in two disconnected places, both believing themselves right. That is a small, everyday version of the consistency question the Distributed Systems book owns — and the first entry in the cross-reference ledger below.',
  },
  {
    kind: 'para',
    text: 'The fifth graft gives data a geometry. The spatial family’s one-line law: geometry is data — near and far are queries. **Spatial data**, in the reference’s plain definition, is data that includes geographic information. And a **geographic information system** — the GIS — is the engine built to store and query it. The types are shapes. A point for a parcel. A line for a road or a pipe. A polygon for a ward, a campus boundary, a flood line. Where the relational grain offers values that compare and join, the spatial grain offers values that contain, intersect and sit at measured distances from one another.',
  },
  {
    kind: 'para',
    text: 'Watch what becomes computable. Our payroll firm stored addresses as strings — 12 Rose Lane. Good for mailing. Useless for geometry. The plain table can return the string, but it cannot tell you whether that address lies inside the flood line. A spatial model types the same fact as a point with coordinates. Then a family of questions falls out as ordinary query forms. Which parcels intersect the new flood line? Which pump stands nearest each of them? Which employees live within reach of which branch? The history echo below confirms the market that drove the family. Spatial data saw widespread use in navigation systems, and the database engines added support rather than cede the ground to file-based map libraries.',
  },
  {
    kind: 'para',
    text: 'Efficiency is the family’s second law. Testing a query shape against every stored shape is hopeless at scale. So spatial engines build indexes. The indexes group shapes by the rectangles containing them, and prune whole groups at a time — geometry doing for shapes what sorted order does for keys. The machinery belongs to engine ground, Lesson 1.5’s storage manager. The model’s contribution is the typing that makes such indexes possible at all — because an index over bare address strings can only ever deliver the mail. The query shapes the family makes first-class are worth naming once, because the examiner names them too:',
  },
  {
    kind: 'list',
    items: [
      'near — the closest neighbors of a point, ranked by distance',
      'inside — which polygons contain this point',
      'intersect — which shapes cross this line or polygon',
      'within — everything inside a stated distance of a point',
      'window — which map rectangles share content with the window you ask about',
    ],
  },
  {
    kind: 'para',
    text: 'Set the five families side by side, and the census reads as a contract, not a catalogue. Each row names the family. Each row states its one-line law. Each row records the question it promotes to first-class standing. And the final column states, with the shelf’s honesty, where that family’s deep ground is built: some of it in this book’s later chapters, some of it in a neighbor’s.',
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
    text: 'Read the table once more as a grafting manual: nothing in it replaces the trunk. A timestamp is a column family with a clock attached. A blob is a value with bulk. A rule is a table plus logic. A mobile client is a client. A geometry is a typed value. That is why this census comes before the engine tour of Lesson 1.5. The engine’s components must be able to host all five grafts. And you will read that lesson’s storage manager, query processor and transaction manager with sharper eyes, because you met the guests first.',
  },
  {
    kind: 'heading',
    text: 'The Cross-References Declared: A Map of the Shelf',
  },
  {
    kind: 'para',
    text: 'This book is one volume on a shelf, and the shelf has a law: the **no-duplication contract**. Each arc beyond the relational spine is declared in the paragraph where it naturally arises — named, aimed and handed over — and then built once, in the neighbor book that owns it. The contract is not modesty. It is engineering. A chapter that tried to build the distributed database, the XML pipeline and the NoSQL store alongside normalization and transactions would build all of them badly, and the reader would inherit the wreckage. Better a clean map with honest borders than a thick book with blurry ones.',
  },
  {
    kind: 'para',
    text: 'So the arcs are declared as follows, each in one sentence. The distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book on this shelf. The XML/internet arc — semi-structured exchange, in which data items of the same type may carry different attribute sets, with XML and JSON as its standard carriers — belongs to Big Data Engineering. The post-relational scale-out — the NoSQL systems that traded strict consistency and declarative querying for scale and availability — belongs to Big Data. And the deductive family’s logic ground — rules, proofs, recursion, fixpoints — belongs to the Mathematics shelf. Four arcs, four neighbors, one sentence each. That is the whole map, and the figure draws it.',
  },
  {
    kind: 'figure',
    caption: 'The shelf map. This book — the relational spine carrying ER modelling, relational algebra, SQL, normalization, transactions and concurrency control — sits at the center. The four declared arcs point outward to the neighbor books that build them: the distributed echo to Distributed Systems, the XML / internet arc to Big Data Engineering, the post-relational scale-out to Big Data, and the deductive logic ground to the Mathematics shelf. Declare here, build there, never twice.',
    svg: db14ShelfMapSvg(),
  },
  {
    kind: 'para',
    text: 'The declaration has a history, and the history explains the borders. The 2000s pressed the spine with data that did not fit the row-and-column grain. Connection data on social platforms — answered by graph databases. Analytics over enormous volumes — answered by column stores and parallel frameworks. Semi-structured documents flowing between systems that had never agreed on a schema — answered by XML and JSON exchange. The NoSQL generation answered the same pressures by trading away pieces of the relational contract itself — strict consistency first. And the trade was real, not fashion: flexibility in data shape, scale and availability, purchased with consistency guarantees and declarative querying. Big Data builds that ground. This book builds the standard being departed from — which is precisely why you must know the standard first.',
  },
  {
    kind: 'para',
    text: 'Two fences bound the map, and naming them keeps the chapter tidy. On one side stand the cross-references this chapter has already made to the Operating Systems book — the deadlock echo of its chapters 4 and 5, the file systems of its chapter 7 — because the DBMS engine lives on operating-system ground and says so plainly. On the other side stands the examiner’s ledger. GATE CSE Section 9’s list — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is almost entirely spine, which is why this book’s weight sits where it sits. The families of this lesson appear at the boundary of that ledger, as identification items: a two-line scenario and a one-mark name. When the scenario describes replicas converging, it points over the fence at Distributed Systems. When it describes a key-value store trading consistency for scale, it points at Big Data. The map, read correctly, is also a marking scheme.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why declare instead of build?',
    text: 'The no-duplication contract has a pay-off for your memory, not just for the shelf. A declared cross-reference tells you the shape of what you are not yet learning. The distributed echo is about copies agreeing. The XML arc is about items of one type carrying different attributes. The scale-out is about trading guarantees for growth. The logic ground is about rules that terminate. Hold those four shapes, and you can place almost any database-flavored headline you meet. That is what an educated census is for.',
  },
]

// ---------------------------------------------------------------------------
// seat 14 part part-db14-c.ts
// ---------------------------------------------------------------------------

function db14TemporalAxesSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  let xTicks = ''
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  const xs = [170, 250, 330, 410, 490, 570, 650]
  for (let i = 0; i < 7; i++) {
    xTicks += `<line x1="${xs[i]}" y1="345" x2="${xs[i]}" y2="351" stroke="#94a3b8" stroke-width="1"/>`
    xTicks += `<text x="${xs[i]}" y="367" text-anchor="middle" font-size="12" fill="#64748b">${months[i]}</text>`
  }
  const ys = [305, 265, 225, 185, 145, 105, 75]
  let yTicks = ''
  for (let i = 0; i < 7; i++) {
    yTicks += `<line x1="104" y1="${ys[i]}" x2="110" y2="${ys[i]}" stroke="#94a3b8" stroke-width="1"/>`
    yTicks += `<text x="98" y="${ys[i] + 4}" text-anchor="end" font-size="12" fill="#64748b">${months[i]}</text>`
  }
  return `<svg viewBox="0 0 780 440" role="img" aria-label="The two times of one address fact on the bitemporal plane: valid time runs horizontally, transaction time vertically. The old address at 12 Rose Lane, recorded from mid-January, is overwritten on 9 March and dies in a plain table; the new address at 47 Canal Street was valid from 1 March but recorded only on 9 March, leaving a blind week; a dashed as-of line asks what the system believed on 10 April." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="390" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE TWO TIMES OF ONE ADDRESS FACT</text>
  ${xTicks}
  ${yTicks}
  <line x1="110" y1="345" x2="720" y2="345" stroke="#94a3b8" stroke-width="1.5"/>
  <polygon points="726,345 714,341 714,349" fill="#94a3b8"/>
  <line x1="110" y1="345" x2="110" y2="60" stroke="#94a3b8" stroke-width="1.5"/>
  <polygon points="110,54 106,66 114,66" fill="#94a3b8"/>
  <text x="122" y="68" font-size="12" font-weight="600" fill="#334155">transaction time ↑ — when the system knew it</text>
  <text x="415" y="391" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">valid time — when it was true in the world</text>
  <rect x="170" y="214" width="160" height="71" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>
  <text x="250" y="246" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>12 Rose Lane</text>
  <text x="250" y="264" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the old address</text>
  <line x1="170" y1="214" x2="330" y2="214" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="330" y="95" width="330" height="119" fill="#7c3aed" fill-opacity="0.12"/>
  <line x1="330" y1="95" x2="330" y2="214" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="330" y1="214" x2="660" y2="214" stroke="#7c3aed" stroke-width="1.5"/>
  <line x1="330" y1="95" x2="660" y2="95" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="660" y1="95" x2="660" y2="214" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="495" y="148" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b" ${halo}>47 Canal Street</text>
  <text x="495" y="166" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the new address — valid from 1 March</text>
  <rect x="332" y="216" width="86" height="42" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="375" y="240" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>the blind week</text>
  <text x="215" y="302" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626" ${halo}>the overwrite — the old fact dies</text>
  <line x1="110" y1="214" x2="170" y2="214" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="118" y="208" font-size="12" font-weight="600" fill="#d97706" ${halo}>recorded 9 Mar</text>
  <line x1="330" y1="345" x2="330" y2="310" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="338" y="324" font-size="12" font-weight="600" fill="#d97706" ${halo}>valid from 1 March</text>
  <line x1="110" y1="172" x2="722" y2="172" stroke="#059669" stroke-width="1.5" stroke-dasharray="7 5"/>
  <text x="118" y="148" font-size="12" font-weight="600" fill="#059669" ${halo}>AS OF 10 APRIL</text>
  <text x="118" y="164" font-size="12" fill="#059669" ${halo}>what did we believe then?</text>
  <text x="390" y="415" text-anchor="middle" font-size="12" fill="#64748b">a bitemporal model keeps both rectangles answerable — a plain table keeps only the last row</text>
</svg>`
}

function db14ModelTreeSolSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const leafX: number[] = [20, 168, 316, 464, 612]
  const names: string[] = ['TEMPORAL', 'MULTIMEDIA', 'DEDUCTIVE', 'MOBILE', 'SPATIAL / GIS']
  const laws: string[] = ['time-stamped facts', 'the blob ground', 'rules + facts', 'data on the move', 'geometry as data']
  let leaves = ''
  for (let i = 0; i < 5; i++) {
    const cx = leafX[i] + 64
    leaves += `<rect x="${leafX[i]}" y="48" width="128" height="52" rx="6" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>`
    leaves += `<line x1="${cx}" y1="100" x2="380" y2="186" stroke="#d97706" stroke-width="1.5"/>`
    leaves += `<text x="${cx}" y="70" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b" ${halo}>${names[i]}</text>`
    leaves += `<text x="${cx}" y="89" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${laws[i]}</text>`
  }
  return `<svg viewBox="0 0 760 450" role="img" aria-label="The model tree: a relational trunk rooted in the hierarchical and network ancestors, with five enhanced branches — temporal, multimedia, deductive, mobile and spatial or GIS, each with its one-line law." font-family="ui-sans-serif, system-ui, sans-serif">
  <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">THE MODEL TREE — one spine, five grafts</text>
  ${leaves}
  <rect x="280" y="190" width="200" height="150" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>
  <text x="380" y="246" text-anchor="middle" font-size="14" font-weight="600" fill="#2563eb" ${halo}>RELATIONAL</text>
  <text x="380" y="268" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the spine of this book</text>
  <text x="380" y="288" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>relations · attributes · tuples</text>
  <text x="380" y="312" text-anchor="middle" font-size="12" font-weight="600" fill="#7c3aed" ${halo}>the census: 5 branches</text>
  <line x1="150" y1="340" x2="610" y2="340" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="350" y1="340" x2="270" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <line x1="410" y1="340" x2="490" y2="372" stroke="#d97706" stroke-width="1.5"/>
  <rect x="170" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="390" y="372" width="200" height="40" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="270" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hierarchical — an ancestor</text>
  <text x="490" y="397" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>network — an ancestor</text>
  <text x="380" y="434" text-anchor="middle" font-size="12" fill="#94a3b8">the ancestors root the trunk; the enhanced families graft above the tables</text>
</svg>`
}

function db14ShelfMapSolSvg(): string {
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

export const blocks14c: Block[] = [
  {
    kind: 'heading',
    text: 'The History Echo: From Ancestors to Eventual Consistency',
  },
  {
    kind: 'para',
    text: 'Every census has a history, and the enhanced census arrived in waves. Each wave answered the one before. The story begins before relational anything. The earliest database systems arose in the 1960s to computerize commercial data. Before them, in the 1950s and early 1960s, magnetic-tape processing forced programs to read and merge in sorted order. Why? Because a tape reads only sequentially — like a single story tape you cannot skip around in. Direct-access disks changed the ground in the late 1960s. Data was freed, as the reference puts it, from the tyranny of sequentiality. And with the disk came the ancestors of Lesson 1.2’s census: the network and hierarchical models, which let programmers build linked lists and trees on disk. They worked — and they cost. The programmer navigated them by hand, coding a procedural path to every answer, with efficiency in mind at every step.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. Edgar Codd’s 1970 paper defined the relational model and a nonprocedural way of querying it. Say what you want — not how to walk to it. The idea was so far against the craft that practice doubted it on performance for a decade. The research prototypes answered the doubt. IBM’s System R and the University of California’s Ingres built the techniques — query optimization above all — that made declarative querying competitive. Products followed. By the 1980s, the relational model had replaced its own ancestors in the market. The moral of the turn is the reason this book teaches the relational spine first and unapologetically. The winner was the model that hid the navigation. And everything in the examiner’s ledger is a descendant of that hiding.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1970 paper and the Turing Award',
    text: 'Codd’s 1970 paper is the field’s founding document. It defined the relational model and nonprocedural querying while the navigational ancestors ruled practice. The work later earned the ACM’s Turing Award, computing’s highest honor. A decade of insisting it would never be fast enough followed. System R at IBM Research and Ingres at Berkeley ended it. By the 1980s the relational model reigned over the field. When Chapter 3 of this book insists on declarative SQL, it is insisting on the turn that won.',
  },
  {
    kind: 'para',
    text: 'The enhanced census grew after the reign was secure, wave by wave. The 1990s married databases to the World Wide Web. Web interfaces to data. Ever-higher transaction rates. 24 × 7 availability. The clients were coming to the data now — and soon they would arrive carrying phones. The 2000s diversified what was stored. XML and then JSON as semi-structured exchange standards. Spatial data riding the navigation boom. Graph databases answering the social platforms whose connection data would not fit rows. Column stores and parallel frameworks such as map-reduce answering analytics. Open-source engines grew into the mainstream. Object-relational support arrived in the commercial systems — Lesson 1.2’s object-based family finding its production form. Each pressure left a graft on the tree you read at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'And the 2000s’ pressure produced the NoSQL generation — the line this lesson’s map declares to Big Data. The name began as a complaint: these systems lacked support for SQL. Then it was re-read as a slogan: not only SQL. What they traded away is the line worth memorizing. The **eventual-consistency** model allowed distributed copies of data to be inconsistent, as long as they would eventually converge in the absence of further updates. Set that sentence against Lesson 1.1’s file walk and feel its weight. This chapter spent its opening pages fighting two disagreeing copies of one address. An entire generation of systems chose, at scale, to tolerate disagreement for a while — in exchange for flexibility, scale and availability. By the 2010s the same systems were climbing back toward stricter consistency and higher-level querying. That is the census’s quietest lesson: the families do not replace the spine. They renegotiate with it.',
  },
  {
    kind: 'heading',
    text: 'The Census as a Map: What This Book Owns',
  },
  {
    kind: 'para',
    text: 'So the census closes as a map of the shelf. This book builds the relational spine — the ER model, relational algebra, SQL, normalization, transactions and concurrency control. Why? Because the spine carries nearly everything the families graft onto it, and because the examiner’s marks concentrate there. The neighbors build the branches. Distributed Systems owns the distributed echo. Big Data Engineering owns the XML/internet arc. Big Data owns the post-relational scale-out. The Mathematics shelf owns the logic ground beneath the deductive family. When you meet an enhanced model in the wild, you now hold both halves of the encounter. On one side: the family’s name and one-line law. On the other: the book that builds its depths.',
  },
  {
    kind: 'para',
    text: 'The examination lens, stated once and finally. In GATE CSE Section 9 and UGC NET Unit 4, the model families are standing identification questions. A two-line scenario describes time-stamped facts. Or bytes the system stores but never reads. Or rules deriving new facts. Or clients that reconcile after a disconnect. Or geometry under query. The answer is the family’s name — one mark, no partial credit for poetry. The deeper items of the ledger — relational algebra, SQL, normalization, transactions, concurrency control — are spine items, and they are this book’s remaining chapters. Learn to name the grafts quickly. Then return to the trunk, because that is where both the marks and the profession concentrate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The one-mark identification drill',
    text: 'Given a scenario, ask which question it makes first-class. Clocks and intervals → temporal. Bytes stored and streamed, never interpreted → multimedia. Conclusions following from stored facts by rule → deductive. Disconnection, location, reconciliation → mobile. Near, far, inside, intersecting → spatial / GIS. Replicas converging across machines → over the fence, Distributed Systems. Key-value stores trading consistency for scale → over the fence, Big Data. That is the whole drill, and it is worth its one mark every single time it appears.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.5 completes the opening arc by opening the engine itself: the storage manager, the query processor and the transaction manager. Three components make everything this chapter promised mechanically real. The census you now carry is the map of what that engine must host. Tables that remember — temporal. Payloads that stream — multimedia. Rules that fire — deductive. Clients that vanish and return — mobile. Shapes that intersect — spatial. The database idea was this chapter’s subject — one fact, stored once, described by a schema, served through independent levels. The machine that keeps those promises is the subject of everything that follows.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Enhanced data model', def: 'a data model that lifts one dimension the plain table holds awkwardly — time, bulk, inference, motion or geometry — to first-class rank, with its own types and query forms.' },
      { term: 'Temporal model', def: 'the family that stores time-stamped facts, so the past stays answerable.' },
      { term: 'Valid time', def: 'the period during which a fact is true in the enterprise’s world.' },
      { term: 'Transaction time', def: 'the period during which the database system has the fact on record.' },
      { term: 'Bitemporal model', def: 'a model that keeps both clocks — valid time and transaction time — together on every fact.' },
      { term: 'AS OF query', def: 'a query into the record as it stood at a chosen moment.' },
      { term: 'Blob', def: 'a binary large object — a byte sequence the database stores and retrieves but does not interpret.' },
      { term: 'Deductive model', def: 'the family that stores rules beside base facts so answers can be conclusions.' },
      { term: 'Base fact', def: 'a stored fact; a derived fact is earned by firing a rule over base facts.' },
      { term: 'Mobile database', def: 'the family whose clients disconnect, know their location, and reconcile later.' },
      { term: 'Spatial data', def: 'data that includes geographic information; the ground of the GIS family.' },
      { term: 'GIS', def: 'geographic information system — the engine built to store and query geometry.' },
      { term: 'Semi-structured data', def: 'data in which items of the same type may carry different attribute sets; the XML/JSON ground declared to Big Data Engineering.' },
      { term: 'NoSQL', def: 'the post-relational generation, named for lacking SQL and re-read as not only SQL.' },
      { term: 'Eventual consistency', def: 'the NoSQL line — distributed copies may disagree while updates continue, converging when updates stop.' },
      { term: 'No-duplication contract', def: 'the shelf’s law: declare each arc where it arises; build it once, in the book that owns it.' },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A temporal model keeps two clocks for every fact, and refuses to blur them. Which pairing states them honestly?',
        options: [
          'Valid time is when the system recorded the fact; transaction time is when the fact was true in the world.',
          'Valid time and transaction time are two names for the moment the UPDATE statement ran.',
          'Valid time is when the fact was true in the world; transaction time is when the system recorded it.',
          'Valid time is the storage engine’s internal clock; transaction time is the user’s calendar clock.',
          'Valid time is the date of the next scheduled UPDATE; transaction time is the date of the last backup.',
        ],
        answer: 2,
        explain: 'Option 2 is the contract. Valid time is the world’s clock — when the fact was true. Transaction time is the record’s clock — when the system held it. Option 0 is the classic swap: it exchanges the two duties, and examiners plant exactly this distractor. Option 1 collapses the two into one event. An UPDATE is a transaction-time moment, while valid time belongs to the world and may sit far from it — as the 8-day blind week in Illustration 2 showed. Option 3 assigns the clocks to hardware and calendars, a fabricated division. Both clocks describe the fact, not the machinery. Option 4 invents duties neither clock carries: neither time schedules future updates or records backups.',
      },
      {
        q: 'In the multimedia family, a lecture recording is stored as a blob. What does that word mean here?',
        options: [
          'A text field compressed by the file system’s own codec.',
          'A binary large object — a byte sequence the database stores and retrieves but does not interpret.',
          'A duplicate copy of the row kept on a second disk for safety.',
          'A row that has grown too large to fit inside a single page.',
          'A structured table nested inside one column of another table.',
        ],
        answer: 1,
        explain: 'Option 1 is the family’s ground. A blob is a binary large object — stored and streamed whole, while the catalog row keeps the small typed facts. Option 0 misnames a compression story. The database neither compresses by codec nor understands the content, and text is the wrong medium for a recording. Option 2 confuses the type with replication. A safety copy is a distributed-echo concern, not a kind of value. Option 3 confuses bulk with row width. A blob is an enormous value, not an overgrown row, and the catalog row stays small by design. Option 4 describes a nested, structured value — object-based thinking, the opposite of an uninterpreted byte sequence.',
      },
      {
        q: 'The deductive family’s law is rules + facts. What does the model store beside the base facts?',
        options: [
          'Only the conclusions, precomputed once and frozen at load time.',
          'The query optimizer’s cost tables.',
          'Nothing — it is the relational model under a new name.',
          'Rules that derive new facts, so stored rules and stored facts together answer queries no table holds.',
          'Checksums that verify each fact against its source file.',
        ],
        answer: 3,
        explain: 'Option 3 is the law. Rules live in the database beside base facts, and answers can be conclusions the engine derives — as line(Meera, Beena) followed from the advising facts without ever being stored. Option 0 describes materialized results, one end of a design dial rather than the model itself. A frozen conclusion that outlives its justification is the very inconsistency this book distrusts. Option 1 moves the machinery into the optimizer, but a cost table serves query planning, not inference. Option 2 denies the graft outright: plain relational storage alone never derives line(Arjun, Cyrus). Option 4 invents a verification duty — checksums check transmission integrity, not logical consequence.',
      },
      {
        q: 'A water utility asks: which parcels intersect the new flood line, and which pump is nearest each? Which family serves the question?',
        options: [
          'Spatial / GIS — geometry is data, and near, far and intersect are queries.',
          'Temporal — the flood line is a dated event.',
          'Multimedia — a flood map is a picture.',
          'Deductive — intersections follow by rule from stored facts.',
          'Mobile — the inspectors carry phones.',
        ],
        answer: 0,
        explain: 'Option 0 is right. Intersect and nearest are geometric predicates, and the spatial family exists to make them ordinary query forms over typed shapes. Option 1 reaches for the wrong question. A date tells you when the flood line was issued, not which parcels it crosses. A full system might timestamp the flood line too — but that would be a graft beside, not instead. Option 2 mistakes the artifact for the analysis. Storing the map as an image is multimedia, and no picture answers which pump is nearest — that needs geometry as data. Option 3 misplaces the inference. Rules derive facts from facts, but something must first compute the geometry; deduction is not a geometry engine. Option 4 names the client, not the capability. The inspectors’ phones deliver the answer — they do not compute the intersection.',
      },
      {
        q: 'The NoSQL generation’s eventual consistency line says what, exactly?',
        options: [
          'Every write becomes visible to every reader at once — consistency is never delayed.',
          'Web-scale systems simply have no need for consistency.',
          'Copies that disagree are discarded and rebuilt from the primary copy.',
          'The system refuses all writes until every replica agrees.',
          'Distributed copies may disagree for a while, as long as they converge once updates stop.',
        ],
        answer: 4,
        explain: 'Option 4 is the pinned line. Copies may be inconsistent during the churn, on the promise that they converge in the absence of further updates. Option 0 states the opposite regime. Immediate visibility everywhere is the strict consistency the trade gave up. Option 1 overstates the freedom. Those systems did not escape the need for consistency — they deferred it. And by the 2010s they were climbing back toward stricter guarantees. Option 2 invents a repair protocol. Discard-and-rebuild from a primary is a specific replication scheme, not what eventual consistency asserts. Option 3 describes the blocking alternative: halting writes until agreement. That sacrifices the very availability the trade was made to buy.',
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
            q: 'Rebuild the census from memory. Name the trunk of the model tree, the two ancestors drawn at its root, and the five enhanced families grafted above it — each with its one-line law.',
            solution: [
              'Take the trunk first. The relational model — data in relations (tables), described by attributes (columns) and holding tuples (rows) — is the spine of this book, and the most widely deployed family in practice.',
              'So, name the roots under the trunk: the hierarchical and network models, the disk-era ancestors. The drawing shows 3 of Lesson 1.2’s 4 record-based families, with object-based the fourth — deliberately left off so the enhanced census stands alone.',
              'Now, list the five grafts with their one-line laws: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'Check the reading against the figure: five branches, one trunk, two roots. No branch replaces the trunk. Each promotes one awkward question — when, how big, what follows, who moved, where — to first-class standing.',
              'Hence the examiner’s habit. A scenario naming clocks, bulk, rules, motion or geometry identifies its family for one mark — the standing identification item this lesson trains.',
            ],
            answer: '1 trunk (relational), 2 ancestors (hierarchical, network), 5 enhanced families: temporal, multimedia, deductive, mobile, spatial / GIS.',
            figures: [
              { caption: 'The model tree as drawn in this lesson: the relational trunk rooted in the hierarchical and network ancestors, with the five enhanced branches — temporal, multimedia, deductive, mobile and spatial / GIS — each carrying its one-line law.', svg: db14ModelTreeSolSvg() },
            ],
          },
          {
            q: 'Two clocks, two duties. For each statement below, say whether it names valid time or transaction time, and why: (a) the office moved on 1 March; (b) the system wrote the new address on 9 March; (c) a correction backdated to February was loaded in April.',
            solution: [
              'Take the definitions as the test: valid time is when the fact was true in the world; transaction time is when the database system held the fact on record.',
              'So, statement (a) — the office moved on 1 March — is spoken about the world. Its verb is the world’s verb, so 1 March is valid time.',
              'Now, statements (b) and (c). (b) the system wrote the new address on 9 March — the verb is the record’s, so 9 March is transaction time. (c) carries both at once: valid time in February, the world it corrects, and transaction time in April, the moment the system knew. That is precisely the bitemporal case.',
              'Check with the swap test. Exchanging the two times makes each sentence absurd: the system did not move on 1 March, and the world did not write on 9 March. So the assignments are forced, not chosen.',
              'Hence the query forms follow from the clocks. Asking what was true on 1 March cuts valid time. Asking what we believed on 10 April — the AS OF question — cuts transaction time. Only a model storing both answers both truthfully.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The bitemporal walk. Meera lived at 12 Rose Lane from January; she actually moved to 47 Canal Street on 1 March; the payroll system learned of the move and ran its UPDATE on 9 March. (a) What does the plain payroll table answer on 5 March, and on 12 March? (b) What can a bitemporal model answer that the plain table never can? (c) How long was the blind week, and what was blind in it?',
            solution: [
              'Take the facts with their clocks attached. 12 Rose Lane is valid from January and recorded from mid-January. The move makes 47 Canal Street valid from 1 March. The system learns and UPDATEs on 9 March.',
              'So, the plain table on 5 March still answers 12 Rose Lane — stale about the world, honest about the record. On 12 March it answers 47 Canal Street, and it has already forgotten the old fact, because the overwrite killed it.',
              'Now, the bitemporal model keeps both regions. The old fact’s valid time runs from January to 1 March. The new fact’s valid time runs from 1 March, while its transaction time begins only on 9 March. Two rectangles on the bitemporal plane.',
              'Check the gap. The world moved on 1 March and the record caught up on 9 March — $9 - 1 = 8$ days. That is the blind week, in which no stored fact described the actual address. The drawing shows it as the red box between the two clocks.',
              'Hence the two cuts the plain table cannot make. What was true on 1 March — a valid-time cut — the new address. And what we believed on 10 April — an AS OF, transaction-time cut — also the new address, believed since 9 March. Separating those two answers is exactly the honesty the family sells.',
            ],
            answer: 'On 5 March the plain table says 12 Rose Lane; on 12 March it says 47 Canal Street and has forgotten the past; the bitemporal model answers both cuts, with an 8-day blind week between the move and the recording.',
            figures: [
              { caption: 'The bitemporal plane of the walk: valid time horizontal, transaction time vertical. The old address (blue) dies at the 9 March overwrite — the red dashed kill-line. The new address (violet) is valid from 1 March but recorded only on 9 March. The red dashed box is the 8-day blind week. The emerald dashed line is the AS OF 10 APRIL cut.', svg: db14TemporalAxesSvg() },
            ],
          },
          {
            q: 'Rules beside facts. A system stores three base facts — advised(Meera, Arjun), advised(Arjun, Beena), advised(Beena, Cyrus) — and one rule: line(X, Z) if advised(X, Y) and advised(Y, Z). (a) Which facts are derived, and how many are there? (b) What changes when a fourth base fact advised(Cyrus, Devi) arrives? (c) Why does line(Meera, Cyrus) not follow?',
            solution: [
              'Take the stored ground: 3 base facts and 1 rule. The body chains two advising links, and the head asserts the line across them.',
              'So, fire the rule on every matching pair: Meera → Arjun with Arjun → Beena yields line(Meera, Beena); Arjun → Beena with Beena → Cyrus yields line(Arjun, Cyrus).',
              'Now, count. The base table holds 3 stored facts, and the derivation adds 2 derived facts that no table holds. When advised(Cyrus, Devi) arrives as a fourth base fact, the derived count grows from 2 to 3 — line(Beena, Devi) — with no human re-entering a conclusion.',
              'Check the boundary. line(Meera, Cyrus) does not follow, because earning it requires applying the rule to the rule’s own output — recursion. The one-step rule as stated never does that. The recursive extension is the logic ground declared to the Mathematics shelf, previewed in SQL’s recursive queries.',
              'Hence the family’s bargain in one line. The base stays small and honest — 4 facts after the arrival. The consequences — 3 of them — are earned mechanically. That is what rules + facts means.',
            ],
            answer: '2 derived facts at first — line(Meera, Beena) and line(Arjun, Cyrus); 3 after the fourth base fact arrives, adding line(Beena, Devi); line(Meera, Cyrus) needs recursion, which the one-step rule does not provide.',
          },
          {
            q: 'Family identification, the examiner’s way. Name the enhanced family each scenario calls for, with the one-line law that forces the match: (i) a hospital keeps every drug-allergy state together with the interval for which it held; (ii) a streaming service stores episodes as byte sequences beside small catalog rows; (iii) a city utility computes which parcels intersect the new flood line; (iv) a transit app must keep working in the tunnel and reconcile its edits later; (v) a credit policy marks a client preferred when every payment in the last 6 months was on time.',
            solution: [
              'Take the five one-line laws as the matching key: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'So, (i) is temporal — the interval for which the allergy state held is the fact’s valid-time clothing. And (ii) is multimedia — episodes stored and streamed as bytes, with the catalog kept clean.',
              'Now, (iii) is spatial / GIS — intersect is a geometric predicate. (iv) is mobile — disconnection and reconciliation are its signature duties. And (v) is deductive — a rule deriving a class of clients from stored payments, never stored directly.',
              'Check each with the counter-family test. A snapshot cannot answer (i)’s intervals. A plain address string cannot answer (iii)’s intersection. A connect-only client cannot survive (iv)’s tunnel. So no other family fits the scenario as stated.',
              'Hence the one-mark habit. Name the question the scenario makes first-class, and the family names itself — the standing identification item in GATE CSE Section 9 and UGC NET Unit 4.',
            ],
            answer: '(i) temporal; (ii) multimedia; (iii) spatial / GIS; (iv) mobile; (v) deductive.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The no-duplication contract. Assign each arc to the neighbor book that owns it, and say in one sentence what the arc is about: (i) the distributed echo; (ii) the XML/internet arc; (iii) the post-relational scale-out; (iv) the deductive family’s logic ground. Then state what this book keeps for itself under the examiner’s ledger.',
            solution: [
              'Take the contract first: each arc beyond the relational spine is declared where it arises and built once, in the neighbor book that owns it — declare here, build there, never twice.',
              'So, arc (i), the distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book. The moment a question is about copies agreeing rather than one fact stored once, it has left this book’s ground.',
              'Now, arcs (ii) and (iii). The XML/internet arc — semi-structured exchange, where items of one type may carry different attribute sets, XML and JSON as carriers — belongs to Big Data Engineering. The post-relational scale-out — NoSQL systems trading strict consistency and declarative querying for scale and availability — belongs to Big Data.',
              'Check the fourth declaration. The deductive family’s rules need a logic ground — proofs, recursion, fixpoints. That ground is the Mathematics shelf’s, cross-referenced here and never duplicated.',
              'Hence the ledger this book keeps: the ER model, relational algebra, SQL, normalization, transactions and concurrency control — the spine the examiner tests in depth. The census points at the branches without pretending to build them.',
            ],
            answer: 'Distributed echo → Distributed Systems; XML/internet arc → Big Data Engineering; post-relational scale-out → Big Data; logic ground → the Mathematics shelf; this book keeps the full relational spine of the Section 9 ledger.',
            figures: [
              { caption: 'The shelf map as drawn in this lesson: this book’s relational spine at the center, with the four declared arcs — the distributed echo, the XML / internet arc, the post-relational scale-out and the deductive logic ground — pointing to Distributed Systems, Big Data Engineering, Big Data and the Mathematics shelf.', svg: db14ShelfMapSolSvg() },
            ],
          },
          {
            q: 'The history echo, ordered. Place these five turning points in order and state what each meant: the NoSQL eventual-consistency line; the network and hierarchical ancestors; Codd’s 1970 paper; the 1980s relational dominance; the 2000s wave of XML, JSON, spatial data and graph databases.',
            solution: [
              'Take the earliest layer first. The ancestors — the network and hierarchical models — grew on direct-access disks in the late 1960s and early 1970s, after two decades of sequential magnetic-tape processing. The programmer navigated them by hand.',
              'So, place Codd’s 1970 paper next. It defined the relational model and nonprocedural querying. It earned its author the ACM’s Turing Award, and it faced a decade of performance doubt that System R and Ingres ended.',
              'Now, the 1980s. The relational model became competitive on performance, then replaced its own ancestors and reigned over the field — the reign this book’s spine work inherits.',
              'Check the 2000s wave against the census. XML and JSON as semi-structured exchange standards. Spatial data in navigation systems. Graph databases for social-platform connection data. Column stores and parallel frameworks for analytics. These are the pressures behind three of this lesson’s declared arcs.',
              'Hence the NoSQL line closes the echo. Systems named for lacking SQL — re-read as not only SQL. Their eventual-consistency model allowed distributed copies to be inconsistent, as long as they would eventually converge in the absence of further updates. The trade bought flexibility, scale and availability, and its ground is declared to Big Data.',
            ],
            answer: 'Ancestors (late 1960s, with the disk) → Codd’s 1970 paper → 1980s relational dominance → 2000s XML/JSON/spatial/graph wave → the NoSQL eventual-consistency line, declared to Big Data.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson14: Lesson = {
  id: 'db-enhanced-model-census',
  number: '1.4',
  title: 'The Enhanced-Model Census: Temporal, Deductive, Spatial',
  concepts: [
    'the enhanced census: temporal, multimedia, deductive, mobile, spatial — 5 families',
    'valid time against transaction time: the temporal honesty',
    'the blob ground: the multimedia family',
    'rules plus facts: the deductive family walked on a 3-fact advising chain',
    'the cross-references declared: Distributed Systems, Big Data Engineering, Big Data',
    'the history echo: the ancestors, the relational turn, the NoSQL eventual-consistency trade',
  ],
  objectives: [
    'recite the five-family enhanced census, each family with its one-line law',
    'separate valid time from transaction time on a worked week',
    'walk a three-fact advising derivation, step by step',
    'declare the cross-references without duplicating their ground',
    'name the NoSQL eventual-consistency trade honestly',
  ],
  prerequisites: [
    'db-three-schema-data-independence',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks14a, ...blocks14b, ...blocks14c],
}
