import type { Block } from '../../../src/data/library/types'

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
    text: 'Every census has a history, and the enhanced census arrived in waves, each wave answering the one before. The story begins before relational anything: the earliest database systems arose in the 1960s to computerize commercial data, and before them, in the 1950s and early 1960s, magnetic-tape processing forced programs to read and merge in sorted order, because a tape reads only sequentially. Direct-access disks changed the ground in the late 1960s — data was freed, as the reference puts it, from the tyranny of sequentiality — and with the disk came the ancestors of Lesson 1.2’s census: the network and hierarchical models, which let programmers build linked lists and trees on disk. They worked, and they cost: the programmer navigated them by hand, coding a procedural path to every answer with efficiency in mind at every step.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. Edgar Codd’s 1970 paper defined the relational model and a nonprocedural way of querying it — say what you want, not how to walk to it — and the idea was so far against the craft that practice doubted it on performance for a decade. The research prototypes answered the doubt: IBM’s System R and the University of California’s Ingres built the techniques — query optimization above all — that made declarative querying competitive, products followed, and by the 1980s the relational model had replaced its own ancestors in the market. The moral of the turn is the reason this book teaches the relational spine first and unapologetically: the winner was the model that hid the navigation, and everything in the examiner’s ledger is a descendant of that hiding.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1970 paper and the Turing Award',
    text: 'Codd’s 1970 paper is the field’s founding document: it defined the relational model and nonprocedural querying while the navigational ancestors ruled practice. The work later earned the ACM’s Turing Award, computing’s highest honor. A decade of insisting it would never be fast enough followed, ended by System R at IBM Research and Ingres at Berkeley; by the 1980s the relational model reigned over the field. When Chapter 3 of this book insists on declarative SQL, it is insisting on the turn that won.',
  },
  {
    kind: 'para',
    text: 'The enhanced census grew after the reign was secure, wave by wave. The 1990s married databases to the World Wide Web: web interfaces to data, ever-higher transaction rates, 24 × 7 availability — the clients were coming to the data now, and soon they would arrive carrying phones. The 2000s diversified what was stored: XML and then JSON as semi-structured exchange standards; spatial data riding the navigation boom; graph databases answering the social platforms whose connection data would not fit rows; column stores and parallel frameworks such as map-reduce answering analytics. Open-source engines grew into the mainstream, object-relational support arrived in the commercial systems — Lesson 1.2’s object-based family finding its production form — and each pressure left a graft on the tree you read at the top of this lesson.',
  },
  {
    kind: 'para',
    text: 'And the 2000s’ pressure produced the NoSQL generation, the line this lesson’s map declares to Big Data. The name began as a complaint — these systems lacked support for SQL — and was re-read as a slogan: not only SQL. What they traded away is the line worth memorizing: the eventual-consistency model allowed distributed copies of data to be inconsistent as long as they would eventually converge in the absence of further updates. Set that sentence against Lesson 1.1’s file walk and feel its weight — this chapter spent its opening pages fighting two disagreeing copies of one address, and an entire generation of systems chose, at scale, to tolerate disagreement for a while in exchange for flexibility, scale and availability. By the 2010s the same systems were climbing back toward stricter consistency and higher-level querying, which is the census’s quietest lesson: the families do not replace the spine; they renegotiate with it.',
  },
  {
    kind: 'heading',
    text: 'The Census as a Map: What This Book Owns',
  },
  {
    kind: 'para',
    text: 'So the census closes as a map of the shelf. This book builds the relational spine — the ER model, relational algebra, SQL, normalization, transactions and concurrency control — because the spine carries nearly everything the families graft onto it, and because the examiner’s marks concentrate there. The neighbors build the branches: Distributed Systems owns the distributed echo; Big Data Engineering owns the XML/internet arc; Big Data owns the post-relational scale-out; the Mathematics shelf owns the logic ground beneath the deductive family. When you meet an enhanced model in the wild you now hold both halves of the encounter: the family’s name and one-line law on one side, and the book that builds its depths on the other.',
  },
  {
    kind: 'para',
    text: 'The examination lens, stated once and finally. In GATE CSE Section 9 and UGC NET Unit 4, the model families are standing identification questions: a two-line scenario describes time-stamped facts, or bytes the system stores but never reads, or rules deriving new facts, or clients that reconcile after a disconnect, or geometry under query — and the answer is the family’s name, one mark, no partial credit for poetry. The deeper items of the ledger — relational algebra, SQL, normalization, transactions, concurrency control — are spine items, and they are this book’s remaining chapters. Learn to name the grafts quickly; then return to the trunk, because that is where both the marks and the profession concentrate.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The one-mark identification drill',
    text: 'Given a scenario, ask which question it makes first-class. Clocks and intervals → temporal. Bytes stored and streamed, never interpreted → multimedia. Conclusions following from stored facts by rule → deductive. Disconnection, location, reconciliation → mobile. Near, far, inside, intersecting → spatial / GIS. Replicas converging across machines → over the fence, Distributed Systems. Key-value stores trading consistency for scale → over the fence, Big Data. That is the whole drill, and it is worth its one mark every single time it appears.',
  },
  {
    kind: 'para',
    text: 'Lesson 1.5 completes the opening arc by opening the engine itself: the storage manager, the query processor and the transaction manager — three components that make everything this chapter promised mechanically real. The census you now carry is the map of what that engine must host: tables that remember (temporal), payloads that stream (multimedia), rules that fire (deductive), clients that vanish and return (mobile), shapes that intersect (spatial). The database idea was this chapter’s subject — one fact, stored once, described by a schema, served through independent levels. The machine that keeps those promises is the subject of everything that follows.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'Enhanced data model', def: 'a data model that promotes one dimension the plain table holds awkwardly — time, bulk, inference, motion or geometry — to a first-class citizen with its own types and query forms.' },
      { term: 'Temporal model', def: 'the family that stores time-stamped facts so that the past remains answerable.' },
      { term: 'Valid time', def: 'the period during which a fact is true in the enterprise’s world.' },
      { term: 'Transaction time', def: 'the period during which the database system has the fact on record.' },
      { term: 'Bitemporal model', def: 'a model that keeps valid time and transaction time together on every fact.' },
      { term: 'AS OF query', def: 'a query into the record as it stood at a chosen transaction moment.' },
      { term: 'Blob', def: 'a binary large object — a byte sequence the database stores and retrieves but does not interpret.' },
      { term: 'Deductive model', def: 'the family that stores rules beside base facts so answers can be conclusions.' },
      { term: 'Base fact', def: 'a stored fact; a derived fact is one obtained by firing a rule over base facts.' },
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
        q: 'A temporal model refuses to blur the two clocks a fact lives on. Which pairing states them honestly?',
        options: [
          'Valid time is when the system recorded the fact; transaction time is when the fact was true in the world.',
          'Valid time and transaction time are two names for the moment the UPDATE statement ran.',
          'Valid time is when the fact was true in the world; transaction time is when the system recorded it.',
          'Valid time is the storage engine’s internal clock; transaction time is the user’s calendar clock.',
          'Valid time is the date of the next scheduled UPDATE; transaction time is the date of the last backup.',
        ],
        answer: 2,
        explain: 'Option 2 is the contract: valid time is the world’s clock — when the fact was true — while transaction time is the record’s clock — when the system held it. Option 0 is the classic swap, exchanging the two duties; examiners plant exactly this distractor. Option 1 collapses the two into one event: an UPDATE is a transaction-time moment, while valid time belongs to the world and may sit far from it, as the 8-day blind week in Illustration 2 showed. Option 3 assigns the clocks to hardware and calendars, a fabricated division — both clocks describe the fact, not the machinery. Option 4 invents duties neither clock carries: neither time schedules future updates or records backups.',
      },
      {
        q: 'In the multimedia family, a lecture recording is stored as a blob. What does the term mean here?',
        options: [
          'A text field compressed by the file system’s own codec.',
          'A binary large object — a byte sequence the database stores and retrieves but does not interpret.',
          'A duplicate copy of the row kept on a second disk for safety.',
          'A row that has grown too large to fit inside a single page.',
          'A structured table nested inside one column of another table.',
        ],
        answer: 1,
        explain: 'Option 1 is the family’s ground: a blob is a binary large object — stored and streamed whole, while the catalog row keeps the small typed facts. Option 0 misnames a compression story: the database neither compresses by codec nor understands the content, and text is the wrong medium for a recording. Option 2 confuses the type with replication; a safety copy is a distributed-echo concern, not a kind of value. Option 3 confuses bulk with row width: a blob is an enormous value, not an overgrown row, and the catalog row stays small by design. Option 4 describes a nested, structured value — object-based thinking, the opposite of an uninterpreted byte sequence.',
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
        explain: 'Option 3 is the law: rules live in the database beside base facts, and answers can be conclusions the engine derives — as line(Meera, Beena) followed from the advising facts without ever being stored. Option 0 describes materialized results, one end of a design dial rather than the model itself, and a frozen conclusion that outlives its justification is the very inconsistency this book distrusts. Option 1 moves the machinery into the optimizer, but a cost table serves query planning, not inference. Option 2 denies the graft outright: plain relational storage alone never derives line(Arjun, Cyrus). Option 4 invents a verification duty — checksums check transmission integrity, not logical consequence.',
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
        explain: 'Option 0 is right: intersect and nearest are geometric predicates, and the spatial family exists to make them ordinary query forms over typed shapes. Option 1 reaches for the wrong question — a date tells you when the flood line was issued, not which parcels it crosses; a full system might timestamp the flood line too, but that would be a graft beside, not instead. Option 2 mistakes the artifact for the analysis: storing the map as an image is multimedia, and no picture answers which pump is nearest — that needs geometry as data. Option 3 misplaces the inference: rules derive facts from facts, but something must first compute the geometry; deduction is not a geometry engine. Option 4 names the client, not the capability — the inspectors’ phones deliver the answer, they do not compute the intersection.',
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
        explain: 'Option 4 is the pinned line: copies may be inconsistent during the churn, on the promise that they converge in the absence of further updates. Option 0 states the opposite regime — immediate visibility everywhere is the strict consistency the trade gave up. Option 1 overstates the freedom: those systems did not escape the need for consistency, they deferred it, and by the 2010s they were climbing back toward stricter guarantees. Option 2 invents a repair protocol — discard-and-rebuild from a primary is a specific replication scheme, not what eventual consistency asserts. Option 3 describes the blocking alternative, halting writes until agreement, which sacrifices the very availability the trade was made to buy.',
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
            q: 'Reconstruct the census from memory. Name the trunk of the model tree, the two ancestors drawn at its root, and the five enhanced families grafted above it — each family with its one-line law.',
            solution: [
              'Take the trunk first: the relational model — data in relations (tables), described by attributes (columns) and holding tuples (rows) — is the spine of this book and the most widely deployed family in practice.',
              'So, name the roots under the trunk: the hierarchical and network models, the disk-era ancestors — 3 of Lesson 1.2’s 4 record-based families appear in the drawing, with object-based the fourth, deliberately left off so the enhanced census stands alone.',
              'Now, list the five grafts with their one-line laws: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'Check the reading against the figure: five branches, one trunk, two roots — and no branch replaces the trunk; each promotes one awkward question (when, how big, what follows, who moved, where) to first-class standing.',
              'Hence the examiner’s habit: a scenario naming clocks, bulk, rules, motion or geometry identifies its family for one mark — the standing identification item this lesson trains.',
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
              'So, statement (a) — the office moved on 1 March — is spoken about the world; its verb is the world’s verb, so 1 March is valid time.',
              'Now, statements (b) and (c): (b) the system wrote the new address on 9 March — the verb is the record’s, so 9 March is transaction time; (c) carries both at once — valid time in February, the world it corrects, and transaction time in April, the moment the system knew — which is precisely the bitemporal case.',
              'Check with the swap test: exchanging the two times makes each sentence absurd — the system did not move on 1 March, and the world did not write on 9 March — so the assignments are forced, not chosen.',
              'Hence the query forms follow from the clocks: asking what was true on 1 March cuts valid time; asking what we believed on 10 April — the AS OF question — cuts transaction time; only a model storing both answers both truthfully.',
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
              'Take the facts with their clocks attached: 12 Rose Lane valid from January and recorded from mid-January; the move makes 47 Canal Street valid from 1 March; the system learns and UPDATEs on 9 March.',
              'So, the plain table on 5 March still answers 12 Rose Lane — stale about the world, honest about the record; on 12 March it answers 47 Canal Street, and it has already forgotten the old fact, because the overwrite killed it.',
              'Now, the bitemporal model keeps both regions: the old fact’s valid time runs from January to 1 March, the new fact’s valid time runs from 1 March while its transaction time begins only on 9 March — two rectangles on the bitemporal plane.',
              'Check the gap: the world moved on 1 March and the record caught up on 9 March — $9 - 1 = 8$ days — the blind week, in which no stored fact described the actual address; the drawing shows it as the red box between the two clocks.',
              'Hence the two cuts the plain table cannot make: what was true on 1 March (a valid-time cut — the new address) and what we believed on 10 April (an AS OF, transaction-time cut — also the new address, believed since 9 March); separating those two answers is exactly the honesty the family sells.',
            ],
            answer: 'On 5 March the plain table says 12 Rose Lane; on 12 March it says 47 Canal Street and has forgotten the past; the bitemporal model answers both cuts, with an 8-day blind week between the move and the recording.',
            figures: [
              { caption: 'The bitemporal plane of the walk: valid time horizontal, transaction time vertical. The old address (blue) dies at the 9 March overwrite — the red dashed kill-line; the new address (violet) is valid from 1 March but recorded only on 9 March; the red dashed box is the 8-day blind week; the emerald dashed line is the AS OF 10 APRIL cut.', svg: db14TemporalAxesSvg() },
            ],
          },
          {
            q: 'Rules beside facts. A system stores three base facts — advised(Meera, Arjun), advised(Arjun, Beena), advised(Beena, Cyrus) — and one rule: line(X, Z) if advised(X, Y) and advised(Y, Z). (a) Which facts are derived, and how many are there? (b) What changes when a fourth base fact advised(Cyrus, Devi) arrives? (c) Why does line(Meera, Cyrus) not follow?',
            solution: [
              'Take the stored ground: 3 base facts and 1 rule whose body chains two advising links and whose head asserts the line across them.',
              'So, fire the rule on every matching pair: Meera → Arjun with Arjun → Beena yields line(Meera, Beena); Arjun → Beena with Beena → Cyrus yields line(Arjun, Cyrus).',
              'Now, count: the base table holds 3 stored facts; the derivation adds 2 derived facts that no table holds, and when advised(Cyrus, Devi) arrives as a fourth base fact, the derived count grows from 2 to 3 — line(Beena, Devi) — with no human re-entering a conclusion.',
              'Check the boundary: line(Meera, Cyrus) does not follow, because earning it requires applying the rule to the rule’s own output — recursion — and the one-step rule as stated never does that; the recursive extension is the logic ground declared to the Mathematics shelf and previewed in SQL’s recursive queries.',
              'Hence the family’s bargain in one line: the base stays small and honest — 4 facts after the arrival — while the consequences — 3 of them — are earned mechanically, which is what rules + facts means.',
            ],
            answer: '2 derived facts at first — line(Meera, Beena) and line(Arjun, Cyrus); 3 after the fourth base fact arrives, adding line(Beena, Devi); line(Meera, Cyrus) needs recursion, which the one-step rule does not provide.',
          },
          {
            q: 'Family identification, the examiner’s way. Name the enhanced family each scenario calls for, with the one-line law that forces the match: (i) a hospital keeps every drug-allergy state together with the interval for which it held; (ii) a streaming service stores episodes as byte sequences beside small catalog rows; (iii) a city utility computes which parcels intersect the new flood line; (iv) a transit app must keep working in the tunnel and reconcile its edits later; (v) a credit policy marks a client preferred when every payment in the last 6 months was on time.',
            solution: [
              'Take the five one-line laws as the matching key: temporal — time-stamped facts; multimedia — the blob ground; deductive — rules + facts; mobile — data on the move; spatial / GIS — geometry as data.',
              'So, (i) is temporal — the interval for which the allergy state held is the fact’s valid-time clothing; and (ii) is multimedia — episodes stored and streamed as bytes, with the catalog kept clean.',
              'Now, (iii) is spatial / GIS — intersect is a geometric predicate; (iv) is mobile — disconnection and reconciliation are its signature duties; and (v) is deductive — a rule deriving a class of clients from stored payments, never stored directly.',
              'Check each with the counter-family test: a snapshot cannot answer (i)’s intervals; a plain address string cannot answer (iii)’s intersection; a connect-only client cannot survive (iv)’s tunnel — so no other family fits the scenario as stated.',
              'Hence the one-mark habit: name the question the scenario makes first-class, and the family names itself — the standing identification item in GATE CSE Section 9 and UGC NET Unit 4.',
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
              'So, arc (i), the distributed echo — data split across machines, replicas that must agree, queries that span sites — belongs to the Distributed Systems book; the moment a question is about copies agreeing rather than one fact stored once, it has left this book’s ground.',
              'Now, arcs (ii) and (iii): the XML/internet arc — semi-structured exchange, where items of one type may carry different attribute sets, XML and JSON as carriers — belongs to Big Data Engineering; the post-relational scale-out — NoSQL systems trading strict consistency and declarative querying for scale and availability — belongs to Big Data.',
              'Check the fourth declaration: the deductive family’s rules need a logic ground — proofs, recursion, fixpoints — and that ground is the Mathematics shelf’s, cross-referenced here and never duplicated.',
              'Hence the ledger this book keeps: the ER model, relational algebra, SQL, normalization, transactions and concurrency control — the spine the examiner tests in depth — with the census pointing at the branches without pretending to build them.',
            ],
            answer: 'Distributed echo → Distributed Systems; XML/internet arc → Big Data Engineering; post-relational scale-out → Big Data; logic ground → the Mathematics shelf; this book keeps the full relational spine of the Section 9 ledger.',
            figures: [
              { caption: 'The shelf map as drawn in this lesson: this book’s relational spine at the center, with the four declared arcs — the distributed echo, the XML / internet arc, the post-relational scale-out and the deductive logic ground — pointing to Distributed Systems, Big Data Engineering, Big Data and the Mathematics shelf.', svg: db14ShelfMapSolSvg() },
            ],
          },
          {
            q: 'The history echo, ordered. Place these five turning points in order and state what each meant: the NoSQL eventual-consistency line; the network and hierarchical ancestors; Codd’s 1970 paper; the 1980s relational dominance; the 2000s wave of XML, JSON, spatial data and graph databases.',
            solution: [
              'Take the earliest layer first: the ancestors — the network and hierarchical models — grew on direct-access disks in the late 1960s and early 1970s, after two decades of sequential magnetic-tape processing, and the programmer navigated them by hand.',
              'So, place Codd’s 1970 paper next: it defined the relational model and nonprocedural querying, earned its author the ACM’s Turing Award, and faced a decade of performance doubt that System R and Ingres ended.',
              'Now, the 1980s: the relational model became competitive on performance, then replaced its own ancestors and reigned over the field — the reign this book’s spine work inherits.',
              'Check the 2000s wave against the census: XML and JSON as semi-structured exchange standards, spatial data in navigation systems, graph databases for social-platform connection data, column stores and parallel frameworks for analytics — the pressures behind three of this lesson’s declared arcs.',
              'Hence the NoSQL line closes the echo: systems named for lacking SQL — re-read as not only SQL — whose eventual-consistency model allowed distributed copies to be inconsistent as long as they would eventually converge in the absence of further updates; the trade bought flexibility, scale and availability, and its ground is declared to Big Data.',
            ],
            answer: 'Ancestors (late 1960s, with the disk) → Codd’s 1970 paper → 1980s relational dominance → 2000s XML/JSON/spatial/graph wave → the NoSQL eventual-consistency line, declared to Big Data.',
          },
        ],
      },
    ],
  },
]
