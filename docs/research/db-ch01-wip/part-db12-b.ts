import type { Block } from '../../../src/data/library/types'

/* part-db12-b.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'.
   Middle third: the model census (four families, relational the spine), then
   the relational census (relations, attributes, tuples — and degree versus
   cardinality). Builder db12ModelCensusSvg is defined here and is reused by
   the part-c exercise solutions after concatenation. */

export function db12ModelCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const node = (cx: number, cy: number, r: number): string =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>`
  const link = (x1: number, y1: number, x2: number, y2: number): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-width="1"/>`
  const tree =
    link(300, 56, 283, 84) +
    link(300, 56, 317, 84) +
    link(283, 84, 270, 110) +
    link(283, 84, 296, 110) +
    link(317, 84, 324, 110) +
    node(300, 56, 5.5) +
    node(283, 84, 4.5) +
    node(317, 84, 4.5) +
    node(270, 110, 4) +
    node(296, 110, 4) +
    node(324, 110, 4)
  const net =
    link(640, 54, 690, 74) +
    link(640, 54, 628, 96) +
    link(690, 74, 682, 108) +
    link(628, 96, 682, 108) +
    link(640, 54, 682, 108) +
    link(690, 74, 628, 96) +
    node(640, 54, 5) +
    node(690, 74, 4.5) +
    node(628, 96, 4.5) +
    node(682, 108, 4.5)
  return (
    `<svg viewBox="0 0 760 336" role="img" aria-label="The data-model census: hierarchical and network families as the two ancestors above (a tree of records and a web of linked records), the relational family as the spine across the middle, and the object-based family folded back beneath; the arrows mark that the ancestors gave way to the spine by the early 1980s">` +
    `<rect x="40" y="24" width="330" height="104" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="52" y="50" ${font} font-size="13" fill="#1e293b">HIERARCHICAL — the ancestor</text>` +
    `<text x="52" y="70" ${font} font-size="12" fill="#64748b">records in a tree · one parent each</text>` +
    `<text x="52" y="90" ${font} font-size="12" fill="#64748b">navigation: root downward</text>` +
    tree +
    `<rect x="390" y="24" width="330" height="104" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="402" y="50" ${font} font-size="13" fill="#1e293b">NETWORK — the ancestor</text>` +
    `<text x="402" y="70" ${font} font-size="12" fill="#64748b">records joined by many links</text>` +
    `<text x="402" y="90" ${font} font-size="12" fill="#64748b">navigation: link by link</text>` +
    net +
    `<line x1="205" y1="132" x2="205" y2="162" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<line x1="555" y1="132" x2="555" y2="162" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<text x="380" y="152" text-anchor="middle" ${font} font-size="12" fill="#d97706">gave way by the early 1980s</text>` +
    `<rect x="40" y="170" width="680" height="56" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="380" y="194" text-anchor="middle" ${font} font-size="14" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">RELATIONAL — the spine of this book and of the industry</text>` +
    `<text x="380" y="214" text-anchor="middle" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">relations the tables · attributes the columns · tuples the rows · links by matched values</text>` +
    `<line x1="380" y1="268" x2="380" y2="234" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12mc-arr)"/>` +
    `<text x="394" y="256" ${font} font-size="12" fill="#d97706">folded back in as object-relational</text>` +
    `<rect x="40" y="272" width="680" height="48" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="52" y="294" ${font} font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">OBJECT-BASED — identity, state and behavior wrapped as objects</text>` +
    `<text x="52" y="312" ${font} font-size="12" fill="#64748b">born from object-oriented programming · now largely inside relational systems</text>` +
    `<defs><marker id="db12mc-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks12b: Block[] = [
  {
    kind: 'heading',
    text: 'The Model Census: Four Families of Data Model',
  },
  {
    kind: 'para',
    text: 'A schema cannot be written in nothing. When we wrote instructor(ID, name, dept_name, salary), we quietly used a vocabulary — relation, attribute, table — and that vocabulary came from somewhere. It says what a stored thing is (a table), what links stored things together (values that match), and what counts as a legal arrangement (every tuple fits its attribute list). The choice of vocabulary is not a technicality; it decides what a schema can even express. Give yourself trees, and you will design differently than if you are given tables. The vocabulary itself has a name, and that name is the subject of this section.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — data model',
    text: 'A **data model** is the notation in which schemas are written: the collection of structures it offers for describing data (tables, trees, linked records, objects), the rules for combining those structures, and the constraints that decide which instances count as legal. Change the data model and you change what a schema can say — a schema is always a schema *in* some model, exactly the way a sentence is always a sentence in some language.',
  },
  {
    kind: 'para',
    text: 'The field’s history and every examination syllabus converge on a small census of model families, and this lesson banks the census as four. The **relational** family is the spine — the one this book speaks, the one the industry runs on, and the subject of the relational census in the next section. The **hierarchical** family is an ancestor: it organized records into trees before the relational idea existed. The **network** family is the other ancestor: it generalized the tree into linked structures. And the **object-based** family wraps state and behavior together as objects. Two honest footnotes before the walk-through. The E-R notation — a diagram language for designing schemas — is a later chapter of this book, named here and developed there. And the semi-structured family, the JSON and XML world, belongs on this shelf to the Big Data Engineering book, which owns the post-relational arcs; this lesson names it and moves on. The enhanced families — temporal, spatial and their kin — are the census of lesson 1.4, not of this one.',
  },
  {
    kind: 'figure',
    caption: 'The model census on one board: hierarchical and network above — the two ancestor families, tree records and linked records; the relational family across the middle as the spine (relations the tables, attributes the columns, tuples the rows, links by matched values); object-based beneath, folded back into relational systems. The amber arrows carry the history: the ancestors gave way by the early 1980s.',
    svg: db12ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The hierarchical family is the older ancestor, and its picture is a tree. Every record is a node; every node has at most one parent; the database is a collection of such trees, one root at the top of each. The shape is honest about how enterprises looked to early data processing — one company, many departments, many employees per department — and it stores that shape compactly. But the shape is also the cage. A fact with two natural parents must choose one: an instructor who belongs to two departments, or a course that lives in a department tree but is attended by students who live in a different tree, must be duplicated or re-homed, and the duplication is exactly the disease lesson 1.1 priced. Queries in this family are navigations: a program starts at the root and walks downward, parent to child, step by step, along a path the programmer decided in advance.',
  },
  {
    kind: 'para',
    text: 'The network family is the second ancestor, and it exists precisely because of the cage. Its records may join many links — a record can have many records standing over it — so the many-to-many facts that the tree could not hold, the network holds directly: an owner record on one side, member records on the other, an explicit link between them, and the link itself is a stored thing the program can follow. The cost is that the database stops being a shape you can see at a glance; it is a web of record types and link types, and every query is still a navigation — the program walks link by link, in an order the programmer planned. The two ancestors share the deeper trait, and it is the trait that ultimately buried them: the programmer navigates. The pointers, the paths, the order of traversal — all of it is the program’s business, and none of it is hidden.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Disks, then Codd',
    text: 'The two ancestor families were children of the disk. In the late 1960s, widespread hard disks replaced sequential tape and freed data from the rule of processing order — a record could now be reached directly, so structures such as lists and trees could live on disk, and the network and hierarchical models were developed to store and manipulate exactly those structures. In 1970, Edgar Codd’s landmark paper defined the relational model and nonprocedural ways of querying it: ask for what you want, not for the path to it. The relational idea was academically interesting before it was commercially fast — early systems could not match the ancestors on performance — but by the early 1980s it had caught up, overtaken, and replaced them. The spine of this book is that victory.',
  },
  {
    kind: 'para',
    text: 'The spine needs the fullest paragraph, because the rest of the book stands on it. In the relational family, all data lives in tables — no trees, no pointers, no stored links — and relationships between facts are expressed by values that match: an instructor’s dept_name is a value, it matches the dept_name values of a department relation, and that match *is* the relationship. Nothing is stored twice unless the schema says so; nothing is navigated, because there is nothing to navigate — a query names what it wants (every instructor of the Physics department) and the system finds the path. The cost of this simplicity is paid in machinery: the system must find paths efficiently, must hide how the tables physically live in files — a story that bottoms out in the Operating Systems book’s chapter 7 on file systems — and must guarantee the answers are right. The reward is enormous: the programmer works at the level of values and lets the engine do the rest. The mathematics of asking precisely — the relational algebra — is owned on this shelf by the Mathematics books; our book uses it, names it here, and builds on it from chapter 2 onward.',
  },
  {
    kind: 'para',
    text: 'The fourth family arrived from outside. Object-oriented programming swept the software world, and programs full of objects needed somewhere durable to put them: objects with identity, with state, with behavior attached. A data model that wraps all three together is an **object-based** model. The pure line — databases of objects, reached through their methods — mattered less than the influence: today the object idea is largely folded back into relational systems, which store objects, run stored procedures, and carry object-relational features as a standard layer. The census keeps the family for honesty: it is one of the four great answers to the question of what a stored thing is, even though its living descendants mostly speak relational with an accent.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '**Relational — the spine:** data in tables; relationships expressed by matching values; queries say what, not how. This book’s language.',
      '**Hierarchical — the ancestor:** records in trees, one parent each; queries are walks from the root downward.',
      '**Network — the ancestor:** records joined by explicit many-to-many links; queries are walks along the links.',
      '**Object-based:** state, identity and behavior wrapped as objects; today largely folded back into relational systems as object-relational features.',
    ],
  },
  {
    kind: 'para',
    text: 'The census earns its place three times over. Historically, it is honest: the ancestors still run in legacy corners of the real world, and a professional should recognize them on sight. Practically, it is the map of the rest of the book — the spine gets its census next, the enhanced families get theirs in lesson 1.4, and the E-R design notation gets its own later chapter. And conceptually, it sharpens this lesson’s main contract: each family answers the question of what a schema is differently — in the ancestors, a schema is a set of record types and link types; in the relational family, a schema is a set of relation schemas — but in every family, the schema is the type and the instance is the values at a moment. The contract survives every census. That is the sign that it is the deep idea, and the census is the scenery.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this ground is examined',
    text: 'The exam ledger for this book — GATE CSE Section 9 and UGC NET Unit 4 — names its lines: ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson is the doorstep of the first three. The model census feeds the ER-model line — ‘which of the following is a data model?’ is a standing one-mark question, answered straight off the census: relational, hierarchical, network, object-based. The relational census feeds the relational-algebra line — the Mathematics shelf owns the algebra itself, and this book supplies the vocabulary it runs on. And the type-vs-value contract underlies every SQL question, because SQL splits exactly along it: the DDL declares schemas, the DML reads and writes instances — the language census of lesson 1.3.',
  },
  {
    kind: 'heading',
    text: 'The Relational Census: Relations, Attributes and Tuples',
  },
  {
    kind: 'para',
    text: 'Now the vocabulary of the spine, once and formally. In the relational family, a **relation** is a table — the whole instructor table, one named relation of the university database. An **attribute** is a column — one named slot of the type; instructor has 4 of them: ID, name, dept_name, salary, in a fixed order. A **tuple** is a row — one stored fact, one value per attribute, in the schema’s order; at $t_1$ the instructor relation held 4 tuples, and at $t_2$ it held 5. Three words, one picture: the relation is the frame and all its rows, the attributes are the frame’s slots, the tuples are the filled-in facts. That is the whole census — but the census is worth printing as a dictionary, because the literature switches registers constantly.',
  },
  {
    kind: 'para',
    text: 'A paper will say tuple where a manual says row and an examiner says record, and all three mean the same stored fact. A designer will say attribute where a programmer says field. The dictionary below fixes the registers against our own working example, so that no register can ambush you later — every later chapter of this book will use the census words, and every one of them assumes you can translate on sight.',
  },
  {
    kind: 'table',
    caption: 'The relational census — the three-way dictionary, read on our own instructor relation.',
    head: ['Everyday word', 'Relational term', 'In the instructor relation'],
    rows: [
      ['the whole table', 'relation', 'instructor — one named table of the database'],
      ['one column', 'attribute', 'ID, name, dept_name, salary — 4 attributes, fixed order'],
      ['one row', 'tuple', 'one instructor’s stored fact, e.g. (2201, R. Rao, Physics, 58,000)'],
      ['the number of columns', 'degree', '4 — fixed by the schema, the same at every moment'],
      ['the number of rows right now', 'cardinality', '4 at $t_1$, 5 at $t_2$ — read off the instance'],
    ],
  },
  {
    kind: 'para',
    text: 'Two of those dictionary rows deserve a paragraph of their own, because they are the lesson’s contract wearing census clothes. The **degree** of a relation is its number of attributes — instructor’s degree is 4 — and degree is a schema fact: it is fixed by the attribute list, and it is the same at every moment, Monday through forever. The **cardinality** is the number of tuples at one moment — 4 at $t_1$, 5 at $t_2$ — and cardinality is an instance fact: it moves with every insertion and deletion, and it does not move at all when an update merely rewrites a value inside an existing tuple. The pairing is examination gold, because it hides the whole contract inside two counts: degree asks the frame, cardinality asks the moment. If you can say, of any question about a relation, which side of the contract it lives on, the degree-versus-cardinality pair will never surprise you again.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data model',
        def: 'The notation in which schemas are written: the structures it offers (tables, trees, linked records, objects), the rules for combining them, and the constraints that decide which instances are legal. The census of this lesson: relational, hierarchical, network, object-based.',
      },
      {
        term: 'relation',
        def: 'The relational family’s table: the whole instructor table is one relation — named, and declared once in the schema.',
      },
      {
        term: 'attribute',
        def: 'The column of a relation: one named slot of the type. instructor has 4 attributes — ID, name, dept_name, salary.',
      },
      {
        term: 'tuple',
        def: 'The row of a relation: one stored fact, one value per attribute, in the schema’s order. At $t_1$: 4 tuples; at $t_2$: 5.',
      },
      {
        term: 'degree',
        def: 'The number of attributes of a relation — a schema fact, identical at every moment. instructor’s degree is 4.',
      },
      {
        term: 'cardinality',
        def: 'The number of tuples of a relation at one moment — an instance fact, moved by insertions and deletions. instructor’s cardinality was 4 at $t_1$ and 5 at $t_2$.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census closes, and one question is left standing in our own example. When we said the $t_2$ instance holds the new hire, we knew which tuple was new because its ID — 2205 — appears at $t_2$ and nowhere at $t_1$. But pause on that: why does the ID column have that power at all? Nothing in the attribute list says ID is special — name is every bit as much an attribute, and yet if the new hire had shared a name with an old instructor, the name would not have separated them. Something beyond the bare schema is at work: a declaration about which attribute names a row. That declaration is the doorstep of chapter 2, and it is where the next section begins.',
  },
]
