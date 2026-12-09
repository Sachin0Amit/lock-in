import type { Block } from '../../../src/data/library/types'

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
    text: 'The Spine Is Not the Tree',
  },
  {
    kind: 'para',
    text: 'Lesson 1.2 closed its census of data models with four record-based families: the relational model as the spine, the network and hierarchical models as the disk-era ancestors, and the object-based family that carried programming objects into the record world. That census was honest but deliberately partial, because it counted only the families that shape data in the same fundamental way — as fixed-format records gathered into tables, networks or trees, each answering the same three questions: what is stored, how the pieces relate, and which constraints hold. Within that inner contest the relational model won, and Lesson 1.2 said so without ceremony: a vast majority of deployed database systems stand on it today. This book will spend most of its pages earning that sentence, because the examiner’s ledger — the ER model, relational algebra, SQL, normalization, transactions and concurrency control of GATE CSE Section 9 — is almost entirely spine work.',
  },
  {
    kind: 'para',
    text: 'Yet the spine is not the whole tree, and pretending otherwise would be this course’s first dishonesty. Walk through a modern enterprise and the data has grown features the plain table never promised: facts that were true only for a while and must now be interrogated about their own past; values far bulkier than any row, such as a recorded lecture or a scanned form; conclusions that follow from stored facts by rule rather than by lookup; clients that drop off the network in a tunnel and reconcile their edits later; and geometry, where near and far must be computed rather than guessed from an address string. Database research answered each of these pressures with a family of its own, and the families multiplied because the pressures did not cancel one another — a single hospital system may need three of them at once. This lesson takes the full census of what the field calls the enhanced data models, and it takes it the way an examiner reads a syllabus: by name, and by the one-line law each family answers for.',
  },
  {
    kind: 'para',
    text: 'The route is short and strict. First, the five families themselves — temporal, multimedia, deductive, mobile and spatial — each defined at first use and each priced against the spine by the same question: what does this family make first-class that the plain table handles badly? Second, the cross-references declared: which neighbor book on the CS shelf owns which arc, under the no-duplication contract that keeps this book honest about its own boundary. Third, the history echo — how the ancestors, Codd’s relational turn and the NoSQL generation led, in that order, to exactly this census. Throughout, the examination lens stays live: the model families are standing identification questions in GATE CSE Section 9 and UGC NET Unit 4, and this lesson reads them the way those papers write them.',
  },
  {
    kind: 'heading',
    text: 'The Enhanced Census: Five Families Beyond the Tables',
  },
  {
    kind: 'para',
    text: 'An enhanced data model keeps the record world’s habit — a collection of conceptual tools for describing data, relationships, semantics and constraints — but promotes one dimension the plain table holds only awkwardly, such as time, bulk, inference, motion or geometry, to a first-class citizen with its own types and its own query forms. The census is engine-checked at exactly five families, and the figure below draws it as a tree because that is what the field has become: one relational trunk, rooted in the hierarchical and network ancestors, carrying five grafts above the tables. Nothing in the drawing claims the trunk is obsolete — quite the opposite, for every graft assumes the trunk and expects to be served by it. Read the tree once from root to crown and you hold this entire lesson in a single image.',
  },
  {
    kind: 'figure',
    caption: 'The model tree. The relational trunk — the spine of this book — stands on the two ancestors named in Lesson 1.2, hierarchical and network, while five enhanced branches graft above the tables: temporal, multimedia, deductive, mobile and spatial / GIS, each carrying its one-line law. The object-based family of Lesson 1.2’s four-family census also grafts here in practice; the drawing keeps to the five enhanced families so the census stays sharp.',
    svg: db14ModelTreeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the tree',
    steps: [
      'Take the drawing exactly as it stands: one trunk labeled RELATIONAL — the spine of this book — standing on the disk-era ground, with two gray roots below it labeled hierarchical and network, the ancestors named in Lesson 1.2’s four-family census.',
      'So, count the grafts above the trunk: five branches — temporal, multimedia, deductive, mobile and spatial / GIS — each wearing its one-line law: time-stamped facts, the blob ground, rules + facts, data on the move, geometry as data.',
      'Now, check the arithmetic of the drawing against the chapter’s censuses: the trunk plus its two drawn roots are 3 of Lesson 1.2’s 4 record-based families, with object-based the fourth — left off this drawing so the enhanced census stands alone — and the 5 branches are Lesson 1.4’s enhanced census.',
      'Check, again, that no branch claims to replace the trunk: each graft extends the tables — a timestamp is a column with a clock attached, a blob is a value with bulk, a rule is a table plus logic, a mobile client is a client, a geometry is a typed value.',
      'Hence the reading habit the examiner expects: given a scenario, name the family — that one-mark identification is the standing boundary question this lesson trains.',
    ],
    answer: 'The tree holds 1 trunk, 2 ancestors and 5 enhanced branches; the census is 5 families, and the identification habit — question first, family second — is the point.',
  },
  {
    kind: 'para',
    text: 'The first graft interrogates the snapshot itself. Recall the instructor relation of Lesson 1.2 — instructor(ID, name, dept_name, salary), four columns — whose instance held 4 rows at time t1 and 5 rows at t2 after one hire. That pair of moments was the chapter’s first proof that the instance changes while the schema holds. But notice what the pair quietly hides: at t2, the t1 instance is simply gone. Unless someone exported it, the four-row world is no longer a question the database can answer, and an enterprise that must reply to a question about what it believed in March with a shrug is an enterprise keeping its history in spreadsheets. The temporal family exists because snapshots are not enough.',
  },
  {
    kind: 'para',
    text: 'The temporal family’s one-line law: facts wear timestamps, because the truth itself has a history. A temporal data model stores time-stamped facts, and it separates two clocks that plain tables blur together. Valid time is the period during which a fact was true in the world — when the employee actually lived at the address. Transaction time is the period during which the database system itself held the fact on record — when the system stored the change. The two clocks are independent by nature: the world moves when it moves, and the record catches up when it catches up, and an honest model refuses to pretend otherwise.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two times, defined',
    text: 'Valid time — the period during which a fact is true in the enterprise’s world. Transaction time — the period during which the database system has the fact on record. When a fact is recorded the moment it becomes true, the two clocks align; when it is recorded late, corrected late or backdated, they separate, and only a model storing both can say which is which. A bitemporal model keeps both times on every fact; an AS OF query asks what the record believed at a chosen moment.',
  },
  {
    kind: 'para',
    text: 'Plain tables forget — that is this family’s indictment of the snapshot. When the payroll system of Lesson 1.1 ran its UPDATE after an employee moved, the old address did not retire into an archive; it died in place, overwritten by the new value. Lesson 1.1 priced that walk as a consistency problem: the address column rode both payroll.txt and benefits.txt — 12 rows across 2 files for 6 employees, with d = 2 — and one missed copy left the files disagreeing. The temporal family prices the same walk differently: even a flawless, instant, single-copy update destroys history, because the row after the UPDATE no longer testifies to the world before it. Redundancy was a storage disease; snapshot-only storage is a memory disease, and no amount of normalization cures a memory disease. The cure is a model in which the old fact survives its own update.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The two times',
    steps: [
      'Take the facts of our own walk, with their clocks attached: Meera lived at 12 Rose Lane from January, she actually moved to 47 Canal Street on 1 March, and the payroll system learned of the move and ran its UPDATE on 9 March.',
      'So, place the new fact on both clocks: its valid time begins on 1 March, the world’s moment, while its transaction time begins on 9 March, the system’s moment — the two beginnings sit $9 - 1 = 8$ days apart, and that gap is the blind week.',
      'Now, ask the plain table the two questions: on 5 March it still answers 12 Rose Lane — stale about the world, but honest about the record; on 12 March it answers 47 Canal Street, and it has already forgotten that 12 Rose Lane was ever true, because the UPDATE killed the old row.',
      'Check, with the bitemporal model in hand: the old fact keeps valid time from January to 1 March with transaction time running from mid-January; the new fact keeps valid time from 1 March with transaction time from 9 March; and the blind week — the world moved first, the record caught up later — becomes a drawn, inspectable region rather than an embarrassment.',
      'Hence the family’s query forms: asking what was true on 1 March is a valid-time cut; asking what we believed on 10 April — the AS OF question — is a transaction-time cut; only a model that kept both clocks can answer the second one truthfully.',
    ],
    answer: 'Valid time from 1 March, transaction time from 9 March, an 8-day blind week, and an old fact that survives its own update — that is the temporal contract.',
  },
  {
    kind: 'para',
    text: 'This is the family that banks, hospitals and tax authorities reach for, because their pasts are legally interrogable: an account’s balance history, a drug-allergy state that changed twice in a week, a filing amended after submission — each is a fact whose past must remain a first-class query. The bitemporal plane makes the interrogation geometric: valid time runs along one axis, transaction time along the other, and every fact becomes a region whose edges are the moments at which the world and the record each moved — Exercise 3 draws exactly that panel. And the division of labor keeps our book honest: time-stamped facts as a model question are ours, here and in the transactions chapters; the physical machinery of keeping old versions alive at scale is engine work, Lesson 1.5’s ground; the deep theory of time in databases belongs to the research literature this chapter can only point toward.',
  },
  {
    kind: 'para',
    text: 'The second graft answers bulk. The multimedia family’s one-line law: values may be bulkier than rows — the blob ground. A blob, a binary large object, is a long sequence of bytes that the database stores and retrieves faithfully but does not interpret: an image, an audio track, a recorded lecture, a scan of a signed contract. The relational grain was built for short, typed, comparable values — an ID, a name, a dept_name, a salary — and its query language shines precisely because values are small enough to compare, join and aggregate. A lecture recording is none of those things: it is enormous, opaque to the algebra, and wanted whole or as a stream, almost never inside a comparison.',
  },
  {
    kind: 'para',
    text: 'Our own campus archive makes the division of labor visible. The catalog row for a captured lecture is pure spine — title, date, instructor ID, duration — small typed columns, perfectly normalizable, queryable to produce every lecture by one instructor. The recording itself lives on the blob ground: one enormous value referenced by that row, fetched and streamed rather than selected and joined. The engine must therefore grow abilities that Lesson 1.5 will census — large-object storage, buffered streaming, deduplicated versioning — while the model’s contribution is honest typing: the row says what the blob is, who owns it and how long it runs, so the catalog stays relational even when the payload refuses to be. The 2000s made this family ordinary: the types of stored data evolved rapidly in that decade, and the engines followed the data.',
  },
  {
    kind: 'para',
    text: 'Notice what the blob ground does not promise: interpretation. The database can find the row, fetch the bytes and stream them, but it cannot watch the lecture — the catalog says the recording runs an hour on index structures, and the engine believes the catalog the way a librarian believes a card. That restraint is the family’s law, not its failure: the moment a system claims to search inside the video, it has left multimedia for information retrieval, a neighboring science with its own shelf. The census draws lines precisely so that each family can be named, and the line here runs between carrying a value and understanding it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The census habit',
    text: 'Every family in this lesson is priced the same way: name the question the plain table answers badly, and the family is whatever makes that question first-class. Temporal — what was true then, and when did we know it? Multimedia — store and stream the bytes, but keep the catalog clean. Deductive — what follows from what we hold? Mobile — what happens offline, and who wins at reconcile? Spatial — what is near, far, inside, intersecting? Five questions, five grafts, one trunk. That habit — question first, family second — is exactly how the examiner writes the identification item.',
  },
]
