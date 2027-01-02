
// ---------------------------------------------------------------------------
// seat 12 part part-db12-a.ts
// ---------------------------------------------------------------------------

/* part-db12-a.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'
   (DBMS book #10, opening chapter 'The Database Idea'). First third: the
   type-vs-value contract, then our own instructor relation — one schema,
   two moments. Builder db12SchemaInstanceSvg is defined here and is reused
   by the part-c exercise solutions once the orchestrator concatenates the
   three parts into the lesson. */

export function db12SchemaInstanceSvg(): string {
  const t1Rows = [
    '2201 · R. Rao · Physics · 58,000',
    '2202 · M. Iyer · Comp. Sci. · 71,000',
    '2203 · S. Nair · History · 64,000',
    '2204 · K. Bose · Comp. Sci. · 88,000',
  ]
  const t2Rows = [...t1Rows, '2205 · T. Menon · Music · 67,500']
  const cellW = 175
  const cols = ['ID', 'name', 'dept_name', 'salary']
  const headerCells = cols
    .map(
      c =>
        `<text x="${c === 'ID' ? 120 : c === 'name' ? 292 : c === 'dept_name' ? 467 : 642}" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c}</text>`
    )
    .join('')
  const headerDivs = [1, 2, 3]
    .map(
      i =>
        `<line x1="${30 + i * cellW}" y1="32" x2="${30 + i * cellW}" y2="74" stroke="#94a3b8" stroke-width="1"/>`
    )
    .join('')
  const rowBand = (x: number, y: number, label: string, hot: boolean): string => {
    const fill = hot ? 'fill="#7c3aed" fill-opacity="0.14"' : 'fill="#e2e8f0"'
    const edge = hot
      ? 'stroke="#7c3aed" stroke-width="1.5"'
      : 'stroke="#94a3b8" stroke-width="1"'
    const ink = hot ? '#7c3aed' : '#334155'
    return (
      `<rect x="${x}" y="${y}" width="310" height="26" ${fill} ${edge}/>` +
      `<text x="${x + 12}" y="${y + 17}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${ink}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${label}</text>`
    )
  }
  const left = t1Rows.map((r, i) => rowBand(30, 116 + i * 32, r, false)).join('')
  const right = t2Rows.map((r, i) => rowBand(420, 116 + i * 32, r, i === 4)).join('')
  return (
    `<svg viewBox="0 0 760 336" role="img" aria-label="One schema, two instances: the instructor schema with the four columns ID, name, dept_name and salary is declared once and holds, while the instance grows from 4 tuples at time t1 to 5 tuples at time t2, the fifth tuple being the one new hire">` +
    `<text x="30" y="20" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the schema — the type: instructor(ID, name, dept_name, salary) — 4 columns, declared once</text>` +
    `<rect x="30" y="30" width="700" height="46" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    headerDivs +
    headerCells +
    `<text x="30" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">instance at time t₁ — 4 tuples</text>` +
    left +
    `<text x="420" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">instance at time t₂ — 5 tuples</text>` +
    right +
    `<text x="718" y="261" text-anchor="end" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">the new hire</text>` +
    `<line x1="348" y1="177" x2="408" y2="177" stroke="#d97706" stroke-width="1.5" marker-end="url(#db12si-arr)"/>` +
    `<text x="378" y="163" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#d97706">one hire</text>` +
    `<text x="30" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">the schema held — 4 columns, the same names, at both moments</text>` +
    `<text x="30" y="318" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#7c3aed">the instance changed — 4 tuples at t₁, 5 tuples at t₂</text>` +
    `<defs><marker id="db12si-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks12a: Block[] = [
  {
    kind: 'heading',
    text: 'The Plan and the Moment: Schema versus Instance',
  },
  {
    kind: 'para',
    text: 'Lesson 1.1 told the file problem honestly, on our own two-file payroll. Remember the little firm with six workers? It kept one file, payroll.txt: six rows of name, address and salary. It kept a second file, benefits.txt: six rows of name, address and plan. Twelve rows in all. An address column rode both files. So one house move meant two copies to update. One missed copy meant two files in flat disagreement. The database answer was one short sentence: store one fact once. A lovely answer! But it quietly assumes something we never looked at. Before a database can store a fact, somebody must first say what kind of fact it is. Which slots does the fact have? What are the slots called? What may legally sit inside them? How do the slots of one fact hold hands with the slots of another? This lesson is about that shape question: the form of the stored facts, and how hugely it differs from the facts themselves.',
  },
  {
    kind: 'para',
    text: 'Two words carry the whole distinction, and they will carry the rest of the book. Look at your class register first. Its page is printed with fixed slots: Name. Class. Age. That printed page never changes. The printed page is like the **schema** — the design of the database. It fixes the names and types of the things stored. It fixes the shape every stored fact must fit. Now look at what the teacher writes in the slots today. The written values change all the time. Today’s writing is like the **instance** — the content at one particular moment, the actual values sitting in those slots right now. Here is the contract, stated once and for all: the schema is the type; the instance is the values at a moment. A database, properly read, is never just a pile of rows. It is a declared shape plus whatever set of rows currently fits that shape — the frame, and tonight’s picture inside it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — schema and instance: the type-vs-value contract',
    text: 'The **database schema** is the overall design of the database: what is stored — the names and types of the data items, and the rules they must obey. The **database instance** is the collection of values actually stored at a particular moment. Schema = the type; instance = the values at a moment. In five-year-old words: the schema is the register’s printed page — fixed once; the instance is what the teacher has written in today. Databases change over time as information is inserted, updated and deleted. Each moment of content is one instance. The schema is different: it is declared once, and changed only rarely and deliberately.',
  },
  {
    kind: 'para',
    text: 'The contract has an exact cousin in programming, and the cousin is worth meeting — the database field inherited the idea from typed languages. Imagine you print a form with four empty boxes. Each box gets a name and a kind. You print the form once, at design time. Declaring a record type is exactly that: four fields, each with a name and a type, written once. Writing the form is writing a small schema. Then the program runs, and the boxes hold particular values today. Looking at the filled boxes is looking at an instance: the values at a point in time. The printed form and the written values live at different levels of the world. Nobody confuses a variable’s declaration with its current value. And nobody recompiles a program because a variable’s value changed. The whole trick of this lesson is to carry that same calm over to databases — to stop confusing the frame with the picture currently inside it.',
  },
  {
    kind: 'para',
    text: 'Seen through this contract, the file world of lesson 1.1 now has a diagnosis. payroll.txt did have a schema — three columns: name, address, salary. But the schema was implicit and homeless. It lived nowhere in particular. Every program that parsed the rows re-invented it from memory, and the file itself could not enforce it. Add a column, reorder the fields, and every program still holding the old picture reads the file as garbage. Silently! No authority exists to say the picture is wrong. So the instance was all the file world had. A database reverses the priority: the schema becomes a first-class, declared object. The system stores it. The system checks every write against it. A value that does not fit the frame is refused. And that refusal is not bureaucracy. It is precisely the mechanism by which one-fact-stored-once survives contact with Tuesday.',
  },
  {
    kind: 'para',
    text: 'The two sides of the contract also run on two different clocks. This one noticing settles a surprising amount. The instance runs on the write clock: every insertion, every update, every deletion produces a new instance. A busy database produces one with every committed write. The schema runs on the design clock: it is drafted, argued over, declared once, and then left alone. It moves only when the enterprise itself changes shape — a new attribute, a new rule. That is why the schema of a long-lived database can be years older than every value it holds. So when someone reports that a database changed, ask one honest question first: on which clock? Almost always the answer is the write clock, and the frame never moved at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The schema is a promise about every future instance',
    text: 'Hold the distinction this way and it stops being two definitions and becomes one idea. The schema is a promise the database makes about everything it will ever hold: every future instance must fit the declared frame. An instance is one moment of that promise kept — the values at an instant, frozen and read. The promise changes only by a deliberate design decision. The moments change with every insert, update and deletion. Later chapters judge designs good or bad — the normalization theory of a later chapter. When they do, it is the promise being judged, never a single snapshot.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two classic confusions',
    text: 'Two mix-ups catch almost everyone. Learn to catch them first! First: ‘the database changed, so the schema changed.’ No. A new row, a deleted row, or a rewritten value changes the instance only. The schema moves when the design moves — a column added, a type changed, a rule declared. Second: ‘the instance is the database.’ Not quite. The database is the schema plus whichever instance it currently holds. The frame is the durable thing; the picture is tonight’s. Examiners love this trap. It recurs across GATE CSE Section 9 papers as: ‘Which of the following changes when a new row is inserted?’ — the instance, and only the instance.',
  },
  {
    kind: 'heading',
    text: 'Our Own Instructor Table: One Schema, Two Moments',
  },
  {
    kind: 'para',
    text: 'The rest of the lesson runs on one working example, and it is ours: a small university’s faculty database. That database holds many relations. We need exactly one for now. Call it instructor, and give it four attributes: ID, name, dept_name and salary. But first — what is a relation? A **relation** is the relational family’s word for a table. The family census arrives two sections from now, but the word is needed right away, because every row of instructor is one stored fact about one instructor. Now the four attributes, one by one. ID carries the instructor’s identifier. name carries the instructor’s name. dept_name carries the department the instructor belongs to. salary carries the annual salary. Four attributes, each with a fixed name and a fixed position in the list — and that list is the type.',
  },
  {
    kind: 'equation',
    latex: '\\text{instructor}(\\text{ID},\\ \\text{name},\\ \\text{dept\\_name},\\ \\text{salary})',
    note: 'This line is the instructor relation schema: the relation’s name followed by its attribute list. The list is the type — every legal tuple is 4 values in exactly this order. Count the attributes and you have the degree (some books say arity) of the relation: instructor has degree 4. Can you count them on the line above? Four!',
  },
  {
    kind: 'para',
    text: 'Now the values. Pick a moment — call it $t_1$, Monday morning — and read the relation. The instance of instructor at $t_1$ holds four tuples. A **tuple** is one row: one stored fact, one value per attribute, in the schema’s order. The cast is ours: four instructors, two of them in the same department, all four salaries our own working numbers. Nothing about the cast matters to the theory — and that is exactly the point. Whatever four instructors you install in the frame, the frame itself is untouched.',
  },
  {
    kind: 'table',
    caption: 'The instance of instructor at time $t_1$ — 4 tuples. Each one is a 4-tuple of values matching the schema’s 4 attributes.',
    head: ['ID', 'name', 'dept_name', 'salary'],
    rows: [
      ['2201', 'R. Rao', 'Physics', '58,000'],
      ['2202', 'M. Iyer', 'Comp. Sci.', '71,000'],
      ['2203', 'S. Nair', 'History', '64,000'],
      ['2204', 'K. Bose', 'Comp. Sci.', '88,000'],
    ],
  },
  {
    kind: 'para',
    text: 'Time passes. On Thursday the university hires a new instructor, T. Menon of the Music department — and here is the whole lesson inside one event. At a later moment $t_2$, the instance of instructor holds five tuples. The four from Monday are still in their slots. The fifth is the new hire, carrying an ID that appears nowhere in the $t_1$ instance. The instance changed: it now holds five facts, not four. The schema did not change. instructor still has exactly four attributes, still named ID, name, dept_name and salary, still in the same order. Nobody re-declared anything. Nobody took a design decision. The frame simply held while the picture inside it grew by one row.',
  },
  {
    kind: 'figure',
    caption: 'One schema, two moments: the instructor schema — the 4-column frame ID, name, dept_name, salary — declared once and held (blue band), while the instance grows from 4 tuples at $t_1$ to 5 at $t_2$. The violet row is the one new hire. Nothing about the frame changed between the two moments.',
    svg: db12SchemaInstanceSvg(),
  },
  {
    kind: 'para',
    text: 'It pays to sort database events into two kinds, because the two kinds have entirely different weights. An **instance event** touches only the values — and never the design. An insertion is one: the Thursday hire, a fifth tuple appears. A deletion is one: an instructor retires, a tuple leaves. An update is one: an instructor’s salary value is rewritten — same tuple, new value in one slot. Instance events happen every day, many times a day. Not one of them ever requires touching the design. A **schema event** touches the frame itself. Add an email attribute to instructor. Rename dept_name. Declare a new rule. Now a design decision has been taken. Programs that depended on the old frame may feel it. And the change is rare and deliberate. The hire was an instance event. The frame held.',
  },
  {
    kind: 'para',
    text: 'Read the figure once more with the promise in mind. At $t_1$ the promise — four attributes, these names, this order — was kept by four tuples. At $t_2$ the same promise is kept by five. Nothing about the promise grew. Any number of tuples can fit the frame — each one a 4-tuple in the declared order. So the set of legal instances was never small to begin with. And nothing about Thursday’s content was written into the design. The design does not know T. Menon. It does not know Music. It does not even know there are five rows today. The instance is a property of the moment. The schema is a property of the designer’s decision — and it will still be standing the day every value in the table has been replaced.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the schema against the instance.',
    steps: [
      'Take the schema as written: instructor(ID, name, dept_name, salary). It is a relation name and a list of 4 attributes, each with a fixed name and position.',
      'So, the schema fixes the shape of every legal row. Any stored fact about one instructor is a 4-tuple — an ID value, a name value, a dept_name value, a salary value, in that order. How many such rows exist? The schema says nothing whatsoever about that.',
      'Now, read the two instances. At $t_1$ the relation holds 4 tuples. At $t_2$ it holds 5. The tuple with ID 2205 appears at $t_2$ — and nowhere at $t_1$.',
      'Check what changed and what held. The tuple count moved $4 \\rightarrow 5$ — an instance fact. The attribute list is still 4 names in the same order at both moments — the schema held.',
      'Hence the reading rule. A question about how many values, or which values right now, is an instance question. A question about what shape every value must fit is a schema question. Only the second survived $t_1 \\rightarrow t_2$ unchanged.',
    ],
    answer: 'Counts of stored tuples are instance facts; the attribute list and its order are schema facts — the frame held while the picture grew.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database schema',
        def: 'The design of the database: the names and types of what is stored, and the rules it obeys. This is the type side of the contract — declared once, changed rarely and on purpose.',
      },
      {
        term: 'database instance',
        def: 'The values actually stored at one particular moment. This is the value side of the contract — every insert, update and deletion makes a new instance.',
      },
      {
        term: 'relation schema',
        def: 'One relation’s own piece of the schema: the relation’s name, then its attribute list — like instructor(ID, name, dept_name, salary). The instructor relation schema has 4 attributes.',
      },
      {
        term: 'instance event',
        def: 'An insertion, a deletion or an update of values. It changes the instance — and never the schema.',
      },
      {
        term: 'schema event',
        def: 'A deliberate design change to the frame itself: a column added or renamed, a type changed, a rule declared. It changes the schema — and with it, the promise every future instance must keep.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The contract as a sorting game — which word answers which question.',
    head: ['Question', 'Answers it', 'Why'],
    rows: [
      [
        'How many columns does instructor have, and what are their names?',
        'The schema',
        'The design fixes the attribute list — 4 columns, ID, name, dept_name, salary — the same at every moment.',
      ],
      [
        'How many tuples are stored right now?',
        'The instance',
        'A count of the current values: 4 at $t_1$, 5 at $t_2$.',
      ],
      [
        'May the salary attribute hold a piece of text?',
        'The schema',
        'The type of each slot belongs to the design.',
      ],
      [
        'What is K. Bose’s salary at this moment?',
        'The instance',
        'One value, read out of one snapshot.',
      ],
      [
        'Which attribute names at most one tuple?',
        'The schema',
        'A key declaration is part of the design — a promise about every instance. (The keys preview comes later in this lesson.)',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'One question is hiding in our own example, and it will not stay hidden. The schema says four attributes. It does not say which of them, if any, names a row. Yet the whole database works only because some column does! Before that question can even be asked properly, we need the bigger map. Schemas are always written in some notation or other. And the choice of notation is itself a decision with consequences. That map is the model census, and it is the next section’s business. The keys question follows it — the census is the ground it stands on.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-db12-b.ts
// ---------------------------------------------------------------------------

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
    text: 'A schema cannot be written in nothing. Remember when we wrote instructor(ID, name, dept_name, salary)? We quietly used a vocabulary: relation, attribute, table. Where did that vocabulary come from? It says what a stored thing is — a table. It says what links stored things together — values that match. It says what counts as a legal arrangement — every tuple fits its attribute list. Picking a vocabulary is not a small technicality. It decides what a schema can even say! Give yourself trees, and you will design one way. Give yourself tables, and you will design another. The vocabulary itself has a name. That name is this section’s subject.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — data model',
    text: 'A **data model** is the notation in which schemas are written: the collection of structures it offers for describing data (tables, trees, linked records, objects), the rules for combining those structures, and the constraints that decide which instances count as legal. In five-year-old words: a data model is the kind of paper you draw your plan on — table paper, tree paper, string-web paper, or robot cards. Change the data model and you change what a schema can say. A schema is always a schema *in* some model — exactly the way a sentence is always a sentence in some language.',
  },
  {
    kind: 'para',
    text: 'The field’s history and every examination syllabus meet in one small census of model families. This lesson banks the census as four. The **relational** family is the spine — the one this book speaks, the one the industry runs on. It gets its own census in the next section. The **hierarchical** family is an ancestor: it organized records into trees before the relational idea existed. The **network** family is the other ancestor: it stretched the tree into linked structures. And the **object-based** family wraps state and behavior together as objects. Two honest footnotes before we walk through. The E-R notation — a diagram language for designing schemas — is a later chapter of this book. We name it here and develop it there. And the semi-structured family, the JSON and XML world, belongs on this shelf to the Big Data Engineering book. That book owns the post-relational arcs; this lesson names it and moves on. The enhanced families — temporal, spatial and their kin — are the census of lesson 1.4, not of this one.',
  },
  {
    kind: 'figure',
    caption: 'The model census on one board: hierarchical and network up above — the two ancestor families, tree records and linked records. The relational family across the middle as the spine (relations the tables, attributes the columns, tuples the rows, links by matched values). Object-based down below, folded back into relational systems. The amber arrows carry the history: the ancestors gave way by the early 1980s.',
    svg: db12ModelCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The hierarchical family is the older ancestor, and its picture is a tree. Think of a family tree poster on the wall. Every record is a node — a point on the tree. Every node has at most one parent. The whole database is a collection of such trees, one root at the top of each. The shape is honest about how enterprises looked to early data processing: one company, many departments, many employees per department. It stores that shape compactly. But the shape is also a cage. A fact with two natural parents must choose one. An instructor who belongs to two departments? A course that lives in a department tree, but is attended by students who live in a different tree? Such a fact must be duplicated or re-homed — and the duplication is exactly the disease lesson 1.1 priced. Queries in this family are navigations. A program starts at the root and walks downward, parent to child, step by step — along a path the programmer decided in advance.',
  },
  {
    kind: 'para',
    text: 'The network family is the second ancestor, and it exists precisely because of that cage. Its records may join many links. A record can have many records standing over it. So the many-to-many facts that the tree could not hold, the network holds directly. An owner record on one side. Member records on the other. An explicit link between them. And the link itself is a stored thing the program can follow. The cost: the database stops being a shape you can see at a glance. It is a web of record types and link types. And every query is still a navigation — the program walks link by link, in an order the programmer planned. The two ancestors share the deeper trait, and it is the trait that ultimately buried them: the programmer navigates. The pointers, the paths, the order of walking — all of it is the program’s business. None of it is hidden.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Disks, then Codd',
    text: 'The two ancestor families were children of the disk. In the late 1960s, widespread hard disks replaced sequential tape and freed data from the rule of processing order — a record could now be reached directly. So structures such as lists and trees could live on disk, and the network and hierarchical models were developed to store and manipulate exactly those structures. Then, in 1970, Edgar Codd’s landmark paper defined the relational model and nonprocedural ways of querying it. Ask for what you want. Not for the path to it. The relational idea was academically interesting before it was commercially fast — early systems could not match the ancestors on performance. But by the early 1980s it had caught up, overtaken, and replaced them. The spine of this book is that victory.',
  },
  {
    kind: 'para',
    text: 'The spine needs the fullest paragraph, because the rest of the book stands on it. In the relational family, all data lives in tables — no trees, no pointers, no stored links. Relationships between facts are expressed by values that match. An instructor’s dept_name is a value. It matches the dept_name values of a department relation. That match *is* the relationship. Nothing is stored twice unless the schema says so. And nothing is navigated, because there is nothing to navigate. A query names what it wants — every instructor of the Physics department — and the system finds the path. The cost of this simplicity is paid in machinery. The system must find paths efficiently. It must hide how the tables physically live in files — a story that bottoms out in the Operating Systems book’s chapter 7 on file systems. And it must guarantee the answers are right. The reward is enormous: the programmer works at the level of values and lets the engine do the rest. The mathematics of asking precisely — the relational algebra — is owned on this shelf by the Mathematics books. Our book uses it, names it here, and builds on it from chapter 2 onward.',
  },
  {
    kind: 'para',
    text: 'The fourth family arrived from outside. Object-oriented programming swept the software world, and programs full of objects needed somewhere durable to put them: objects with identity, with state, with behavior attached. A data model that wraps all three together is an **object-based** model. The pure line — databases of objects, reached through their methods — mattered less than the influence. Today the object idea is largely folded back into relational systems. Those systems store objects, run stored procedures, and carry object-relational features as a standard layer. The census keeps the family for honesty. It is one of the four great answers to the question: what is a stored thing? Even though its living descendants mostly speak relational, with an accent.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      '**Relational — the spine:** data lives in tables; relationships are expressed by matching values; queries say what, not how. This book’s own language.',
      '**Hierarchical — the ancestor:** records in trees, one parent each; a query is a walk from the root downward.',
      '**Network — the ancestor:** records joined by explicit many-to-many links; a query is a walk along the links.',
      '**Object-based:** state, identity and behavior wrapped as objects; today largely folded back into relational systems as object-relational features — relational, with an accent.',
    ],
  },
  {
    kind: 'para',
    text: 'The census earns its place three times over. Historically, it is honest: the ancestors still run in legacy corners of the real world, and a professional should recognize them on sight. Practically, it is the map of the rest of the book. The spine gets its census next. The enhanced families get theirs in lesson 1.4. The E-R design notation gets its own later chapter. And conceptually, it sharpens this lesson’s main contract. Each family answers the question of what a schema is differently. In the ancestors, a schema is a set of record types and link types. In the relational family, a schema is a set of relation schemas. But in every family: the schema is the type, and the instance is the values at a moment. The contract survives every census. That is the sign that it is the deep idea, and the census is the scenery.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this ground is examined',
    text: 'The exam ledger for this book — GATE CSE Section 9 and UGC NET Unit 4 — names its lines: ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson is the doorstep of the first three. The model census feeds the ER-model line. ‘Which of the following is a data model?’ is a standing one-mark question. It is answered straight off the census: relational, hierarchical, network, object-based. The relational census feeds the relational-algebra line: the Mathematics shelf owns the algebra itself, and this book supplies the vocabulary it runs on. And the type-vs-value contract underlies every SQL question, because SQL splits exactly along it. The DDL declares schemas. The DML reads and writes instances — the language census of lesson 1.3.',
  },
  {
    kind: 'heading',
    text: 'The Relational Census: Relations, Attributes and Tuples',
  },
  {
    kind: 'para',
    text: 'Now the vocabulary of the spine — once, and formally. In the relational family, a **relation** is a table. The whole instructor table is one named relation of the university database. An **attribute** is a column — one named slot of the type. instructor has 4 of them: ID, name, dept_name, salary, in a fixed order. A **tuple** is a row — one stored fact, one value per attribute, in the schema’s order. At $t_1$ the instructor relation held 4 tuples. At $t_2$ it held 5. Three words, one picture: the relation is the frame and all its rows, the attributes are the frame’s slots, the tuples are the filled-in facts. That is the whole census. But it is worth printing as a dictionary too, because books and papers switch between these words constantly.',
  },
  {
    kind: 'para',
    text: 'A paper will say tuple where a manual says row and an examiner says record. All three mean the same stored fact. A designer will say attribute where a programmer says field. The dictionary below fixes the words against our own working example, so that no register can ambush you later. Every later chapter of this book will use the census words — and every one of them assumes you can translate on sight.',
  },
  {
    kind: 'table',
    caption: 'The relational census — a three-way dictionary, read on our own instructor relation.',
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
    text: 'Two of those dictionary rows deserve a paragraph of their own, because they are the lesson’s contract wearing census clothes. The **degree** of a relation is its number of attributes — instructor’s degree is 4. Degree is a schema fact: it is fixed by the attribute list, and it is the same at every moment, Monday through forever. The **cardinality** is the number of tuples at one moment — 4 at $t_1$, 5 at $t_2$. Cardinality is an instance fact: it moves with every insertion and deletion. And it does not move at all when an update merely rewrites a value inside an existing tuple. The pairing is examination gold, because it hides the whole contract inside two counts. Degree asks the frame. Cardinality asks the moment. If you can say, of any question about a relation, which side of the contract it lives on, the degree-versus-cardinality pair will never surprise you again.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data model',
        def: 'The notation in which schemas are written: the structures it offers (tables, trees, linked records, objects), the rules for combining them, and the constraints that decide which instances are legal. This lesson’s census: relational, hierarchical, network, object-based.',
      },
      {
        term: 'relation',
        def: 'The relational family’s word for a table: the whole instructor table is one relation — named, and declared once in the schema.',
      },
      {
        term: 'attribute',
        def: 'The column of a relation: one named slot of the type. instructor has 4 attributes — ID, name, dept_name, salary. Count them on your fingers!',
      },
      {
        term: 'tuple',
        def: 'The row of a relation: one stored fact, one value per attribute, in the schema’s order. At $t_1$: 4 tuples. At $t_2$: 5.',
      },
      {
        term: 'degree',
        def: 'The number of attributes of a relation — a schema fact, identical at every moment. instructor’s degree is 4, Monday through forever.',
      },
      {
        term: 'cardinality',
        def: 'The number of tuples of a relation at one moment — an instance fact, moved by insertions and deletions. instructor’s cardinality was 4 at $t_1$ and 5 at $t_2$.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census closes, and one question is left standing in our own example. When we said the $t_2$ instance holds the new hire — how did we know which tuple was new? Because its ID, 2205, appears at $t_2$ and nowhere at $t_1$. But pause there. Why does the ID column have that power at all? Nothing in the attribute list says ID is special. name is every bit as much an attribute. Yet if the new hire had shared a name with an old instructor, the name would not have separated them. Something beyond the bare schema is at work: a declaration about which attribute names a row. That declaration is the doorstep of chapter 2. And it is exactly where the next section begins.',
  },
]

// ---------------------------------------------------------------------------
// seat 12 part part-db12-c.ts
// ---------------------------------------------------------------------------

/* part-db12-c.ts — CS RUN 43, seat 1.2 'Schemas, Instances and Data Models'.
   Last third: the keys preview (what makes a row addressable), the close
   (the contract the rest of the book engineers), then the quiz (V-DB12,
   key [1,4,2,3,0]) and the exercises. Builder db12RelationalCensusSvg is
   defined here and used by the keys exercise; the part-a and part-b
   builders are re-used in exercise solutions after concatenation. */

export function db12RelationalCensusSvg(): string {
  const font = 'font-family="ui-sans-serif, system-ui, sans-serif"'
  const data: [string, string, string, string][] = [
    ['2201', 'R. Rao', 'Physics', '58,000'],
    ['2202', 'M. Iyer', 'Comp. Sci.', '71,000'],
    ['2203', 'S. Nair', 'History', '64,000'],
    ['2204', 'K. Bose', 'Comp. Sci.', '88,000'],
    ['2205', 'T. Menon', 'Music', '67,500'],
  ]
  const head = ['ID', 'name', 'dept_name', 'salary']
  const headX = [100, 205, 345, 490]
  const headCells = head
    .map(
      (h, i) =>
        `<text x="${headX[i]}" y="59" text-anchor="middle" ${font} font-size="13" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${h}</text>`
    )
    .join('')
  const vlines = [140, 270, 420]
    .map(x => `<line x1="${x}" y1="40" x2="${x}" y2="220" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const rows = data
    .map((r, i) => {
      const y = 70 + i * 30
      const idCell = `<rect x="61" y="${y + 1}" width="78" height="28" fill="#7c3aed" fill-opacity="0.10"/>`
      const texts =
        `<text x="100" y="${y + 19}" text-anchor="middle" ${font} font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[0]}</text>` +
        `<text x="150" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[1]}</text>` +
        `<text x="280" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[2]}</text>` +
        `<text x="430" y="${y + 19}" ${font} font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r[3]}</text>`
      const sep = `<line x1="60" y1="${y + 30}" x2="560" y2="${y + 30}" stroke="#94a3b8" stroke-width="1"/>`
      return idCell + texts + sep
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 304" role="img" aria-label="The relational census on the instructor relation: the whole table is the relation, its 4 columns are the attributes, the 5 rows are the tuples of the instance at time t2, and the ID column is the addressable one">` +
    `<text x="310" y="22" text-anchor="middle" ${font} font-size="13" fill="#1e293b">relation — instructor · one table of the database</text>` +
    `<rect x="60" y="40" width="500" height="30" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    headCells +
    `<rect x="60" y="40" width="500" height="180" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<line x1="60" y1="70" x2="560" y2="70" stroke="#2563eb" stroke-width="1.5"/>` +
    vlines +
    rows +
    `<line x1="60" y1="236" x2="560" y2="236" stroke="#2563eb" stroke-width="1"/>` +
    `<text x="310" y="254" text-anchor="middle" ${font} font-size="12" fill="#2563eb">attributes — the columns · degree 4</text>` +
    `<line x1="576" y1="70" x2="576" y2="220" stroke="#059669" stroke-width="1"/>` +
    `<text x="594" y="145" text-anchor="middle" transform="rotate(-90 594 145)" ${font} font-size="12" fill="#059669">tuples — the rows · cardinality 5 at time t₂</text>` +
    `<text x="60" y="286" ${font} font-size="12" fill="#7c3aed">the ID attribute — one value names at most one tuple: the keys doorstep</text>` +
    `</svg>`
  )
}

export const blocks12c: Block[] = [
  {
    kind: 'heading',
    text: 'How One Value Finds One Row: the Keys Preview',
  },
  {
    kind: 'para',
    text: 'Run the database for a moment and feel the problem. The personnel office sends one instruction: raise the salary of the new Music hire. The system is holding the $t_2$ instance — 5 tuples — and the instruction names exactly one of them. Names it by what? Not by position, because relations promise no positions. Tuples come and go, and the system never promises that the Music hire is the fifth row today or any particular row tomorrow. Not by the whole tuple either — to check the whole tuple, you must already have found it! The instruction works only because some attribute’s value names the row: ID 2205. **Addressability** — the power of one value to pick out one tuple — is not a luxury. Every update, every deletion and, later, every join quietly leans on it.',
  },
  {
    kind: 'para',
    text: 'Name the power precisely. A **candidate key** is an attribute, or a set of attributes, whose values name at most one tuple of the relation. No two tuples ever share a key value. In instructor, ID qualifies. The five tuples of the $t_2$ instance carry five distinct IDs. And, more strongly, the database is run so that no future instance will ever repeat one. The name attribute does not qualify — and the reason is worth savouring. Nothing in the schema prevents two instructors from sharing a name. Our own university could hire a second R. Rao next year! So a name value names at most one tuple only by accident of the current instance — and keys must hold by promise, not by luck. That is the whole grammar of the idea. A key is a promise the schema makes. The current instance is merely the promise’s most recent evidence.',
  },
  {
    kind: 'formula',
    name: 'The addressability contract (the doorstep of chapter 2)',
    latex: '\\text{ID} \\rightarrow \\text{name},\\ \\text{dept\\_name},\\ \\text{salary}',
    note: 'Read it like this: an instructor’s ID determines the rest of the tuple. Chapter 2 turns this arrow into the exact theory — superkeys, candidate keys, primary keys — and the normalization chapters build on it. Here it stands as the preview: one attribute, chosen by the schema, that addresses every tuple.',
  },
  {
    kind: 'para',
    text: 'Notice where the key declaration lives in the contract. The statement that ID is a candidate key is part of the schema — a promise about every future instance, exactly like the attribute list itself. Whether the current instance honors the promise — no duplicate IDs among the 5 tuples — is an instance fact, checked and re-checked as tuples come and go. The split has teeth. Suppose the Thursday hire had been recorded with the ID 2201 by mistake. The write would have to be refused or flagged: the instance would violate the schema’s uniqueness promise. And a system that accepted it would be breaking the very thing that makes an instruction like ‘update the tuple with ID 2201’ unambiguous. Lesson 1.1 named integrity as one of the file world’s honest gaps. Here it shows its first working face: a promise declared once, enforced on every write.',
  },
  {
    kind: 'para',
    text: 'A second addressability story hides in the same table. Every instructor carries a dept_name value. And that value is itself addressed by the department relation the university database certainly holds — one tuple per department, with its own key. The shared value is the relationship: this is the value-matching idea of the relational spine, now seen from the addressing side. Chapter 2 gives both stories their exact machinery — keys on one side, the matching discipline on the other. And the design question that follows — which arrangement of facts keeps every fact stored once? — is the normalization arc of the middle of this book. Asked on a two-file payroll, that question opened this chapter. Asked on schemas, it organizes the chapters to come. The doorstep is exactly here.',
  },
  {
    kind: 'heading',
    text: 'The Contract the Rest of the Book Builds On',
  },
  {
    kind: 'para',
    text: 'Set the four terms of this lesson side by side, and they braid into one sentence. The **schema** is the promise — the type, declared once, changed deliberately. The **instance** is the moment — the values at an instant, replaced by the next write. The **data model** is the language the promise is written in. The census named four families, with the relational family as the spine: relations the tables, attributes the columns, tuples the rows. And the keys preview is the clause that keeps every promise addressable: one attribute, chosen by the design, that names at most one tuple. Everything else this book does — the architecture lesson next, the algebra, the SQL, the normalization, the transactions — is engineering. It is built to keep that one sentence standing, while millions of writes land on it.',
  },
  {
    kind: 'para',
    text: 'The very next lesson splits the promise into layers. A real database is described at three levels. There is the physical schema: how the data actually lives in files — a story that bottoms out in the Operating Systems book’s chapter 7. There is the conceptual schema: the logical whole — what this lesson has simply been calling the schema. And there are the external views: what each user sees. The split buys the two data independences: the physical level changes without breaking the conceptual, and the conceptual changes without breaking the views. SQL arrives on the same rhythm. Its DDL declares schemas. Its DML reads and writes instances. Chapter 3 makes that language live. Notice: every one of those sentences is a sentence about this lesson’s contract — layers of promise, kinds of change, a language for each. Hold the type and the moment apart, and the whole architecture of the subject falls into place. Confuse them, and none of it makes sense.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The standing trap, one last time',
    text: 'The schema-versus-instance distinction is a repeat MCQ across GATE CSE Section 9 and UGC NET Unit 4 papers. It always arrives in some costume of one question: ‘Which of the following changes when a row is inserted / a value is updated / a row is deleted?’ — the instance, only the instance; the schema moves only by design. The mirror costume: ‘The overall design of the database is called the —’ the schema; ‘the content at a particular moment is the —’ the instance. Both costumes, one key: the frame versus tonight’s picture. If you can answer both costumes without hesitation, this lesson’s ground is held.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The instructor relation of a university database moves from 4 tuples at time $t_1$ to 5 tuples at time $t_2$, because one instructor is hired. No design decision is taken between the two moments. Which statement is true?',
        options: [
          'Both the schema and the instance changed.',
          'The instance changed; the schema did not.',
          'The schema changed; the instance did not.',
          'Neither changed, because no relation was created or dropped.',
          'The schema must be re-declared whenever a tuple is inserted.',
        ],
        answer: 1,
        explain:
          'A hire is an insertion — an instance event. The set of stored tuples moved from 4 at $t_1$ to 5 at $t_2$, and that set is exactly what the instance is. The schema — the 4-attribute frame ID, name, dept_name, salary — held unchanged, because no column, name, type or rule was touched. Option 0 fails by adding a schema change that never happened: the design is a separate, deliberate act. Option 2 reverses the truth — the design stood still while the content moved. Option 3 fails because the tuple count demonstrably changed, and the tuple count is an instance fact. Option 4 fails by confusing the two sides’ languages: inserting a tuple is data manipulation, while re-declaring the frame is definition — the DML and the DDL of lesson 1.3’s language census never mix.',
      },
      {
        q: 'In the programming-language analogy for the type-vs-value contract, a database schema corresponds to which artifact of the program? Here is a hint: think of what is written once, before the program ever runs.',
        options: [
          'The values the variables hold at one instant during a run',
          'The program’s printed output',
          'The loop counters as the program runs',
          'A single assignment statement',
          'The variable declarations together with their type definitions',
        ],
        answer: 4,
        explain:
          'The contract maps the database pair onto the programming pair. The schema is the type — the variable declarations along with their type definitions, written once at design time. The instance is the values those variables hold at a point in time. Option 0 is the other half of the analogy — it describes the instance, not the schema. Option 1 fails: printed output is data derived from values, not the design that shapes them. Option 2 fails: running counter values are momentary — instance territory, different on every iteration. Option 3 fails: an assignment changes one value — an update, an instance event — and never touches the declarations.',
      },
      {
        q: 'One of the following is NOT one of the four data-model families censused in this lesson. Can you spot the intruder?',
        options: [
          'Hierarchical',
          'Network',
          'Temporal',
          'Relational',
          'Object-based',
        ],
        answer: 2,
        explain:
          'The census of this lesson banks four families: relational (the spine — tables), hierarchical (the ancestor — trees of records, one parent each), network (the ancestor — records joined by many explicit links) and object-based (state, identity and behavior as objects). Temporal is the odd one out. It is one of the enhanced families that lesson 1.4 censuses — time-stamped facts, a later widening of the map — not one of the four opening families. Each distractor fails to be the exception because each is a census family in its own right: hierarchical is the tree ancestor, network is the linked ancestor, relational is the spine itself, object-based is the fourth family. Temporal alone was never in this lesson’s census.',
      },
      {
        q: 'In the relational census, one row of the instructor table — one instructor’s stored values — is called what? Say the census word.',
        options: [
          'An attribute',
          'A relation',
          'A schema',
          'A tuple',
          'A degree',
        ],
        answer: 3,
        explain:
          'The relational census is a three-way dictionary. Relation = the whole table. Attribute = one column. Tuple = one row — one stored fact, one value per attribute, in the schema’s order. So a single instructor’s stored values form one tuple. Option 0 fails: an attribute is a column, one named slot of the type. Option 1 fails: the relation is the entire instructor table, not one row of it. Option 2 fails: the schema is the design — the attribute list — not any piece of content. Option 4 fails: the degree is not a thing in the table at all; it is a count — the number of attributes, 4 for instructor, and a schema fact.',
      },
      {
        q: 'The instructor relation has 4 attributes. Its instance holds 4 tuples at $t_1$ and 5 tuples at $t_2$. Which pairing of fact and side of the contract is correct?',
        options: [
          'Degree 4 is a schema fact; cardinality moving 4 → 5 is an instance fact.',
          'Degree 4 is an instance fact; cardinality moving 4 → 5 is a schema fact.',
          'Both degree and cardinality are schema facts.',
          'Both degree and cardinality are instance facts.',
          'Cardinality is fixed by the schema at 4.',
        ],
        answer: 0,
        explain:
          'Degree counts attributes — instructor has 4 — and the attribute list belongs to the schema. So the degree is the same at every moment. Cardinality counts tuples at one moment — 4 at $t_1$, 5 at $t_2$ — and tuple counts live in the instance, moved by insertions and deletions. Option 1 swaps the two sides. Option 2 fails because the cardinality demonstrably moved between the two moments, and the schema never did. Option 3 fails because the degree survived $t_1$ to $t_2$ unchanged — exactly the behavior of a schema fact. Option 4 fails twice over: the fixed number 4 belongs to the degree, and nothing in any schema fixes a row count — instances are moments, and moments vary.',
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
            q: 'Here are five statements about the instructor relation. Sort each one: is it a fact about the schema, or a fact about an instance? (a) the relation has 4 attributes, named ID, name, dept_name and salary; (b) at time $t_1$ the relation holds 4 tuples; (c) at time $t_2$ it holds 5 tuples; (d) the tuple new at $t_2$ carries ID 2205; (e) the salary attribute stores numeric values.',
            solution: [
              'Take the contract as the sorting rule. The schema is the type: names, shapes and rules, the same at every moment. The instance is the values at one particular moment.',
              'So, statements about the frame are schema facts: (a) the 4-attribute list itself, and (e) the type of value the salary slot may hold. They describe the design, not any snapshot.',
              'Now, statements that count or describe the rows at a given time are instance facts: (b) 4 tuples at $t_1$, (c) 5 tuples at $t_2$, (d) which ID the newly inserted row carries. Each is read off one moment, and differs or fails at another.',
              'Check the walk between the two moments: the tuple count moved $4 \\rightarrow 5$ while the attribute list stood still. That is exactly the split the classification claims.',
              'Hence the sort: schema — (a), (e); instance — (b), (c), (d).',
            ],
            answer: 'Schema: (a), (e). Instance: (b), (c), (d).',
            figures: [
              {
                caption: 'The frame against the moments: the declared 4-attribute schema (the blue band) held, while the instance grew from 4 tuples at $t_1$ to 5 at $t_2$. Every sorted statement reads off one side or the other.',
                svg: db12SchemaInstanceSvg(),
              },
            ],
          },
          {
            q: 'Lesson 1.1 priced the file problem on a two-file payroll: payroll.txt with 6 rows of (name, address, salary) and benefits.txt with 6 rows of (name, address, plan). (a) State the implicit schema of each file. (b) State what the instances are. (c) Say why the file world could not enforce its schemas — and what the database changes.',
            solution: [
              'Take payroll.txt first. Every one of its 6 rows carries 3 fields — name, address, salary — in a fixed order. That repeating shape is an implicit schema: payroll.txt(name, address, salary).',
              'So, by the same reading, benefits.txt has the implicit schema benefits.txt(name, address, plan) — also 3 fields per row.',
              'Now, the instances are the actual row sets at whatever moment you read: the 6 rows of name, address and salary, and the 6 rows of name, address and plan — 12 rows across the two files.',
              'Check the failure: nothing declares the frame. Each parsing program carries its own private picture of the columns. So a program with a stale picture reads the rows as garbage — silently. And the duplicated address column ($d = 2$ copies of each address) rides both files, with no authority to reconcile them.',
              'Hence the database’s repair: it makes the schema a first-class, declared object, and refuses every write that does not fit the frame. One fact stored once — with an enforcement authority behind it.',
            ],
            answer:
              'payroll.txt(name, address, salary); benefits.txt(name, address, plan); the row sets are the instances; no declaration, so no enforcement — the schema lived implicitly inside each reader.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The instructor relation holds 4 tuples at time $t_1$. Between $t_1$ and $t_2$, one instructor is hired. Between $t_2$ and $t_3$, one instructor retires. Between $t_3$ and $t_4$, one instructor’s salary value is rewritten. State the cardinality at each of the four moments. State the degree throughout. And classify each of the three events: an instance event or a schema event?',
            solution: [
              'Take the pinned walk as the base: cardinality 4 at $t_1$. The hire inserts one tuple, so the cardinality is 5 at $t_2$.',
              'So, the retirement deletes one tuple: $5 - 1 = 4$. That is the cardinality at $t_3$.',
              'Now, the raise rewrites a value already stored. No tuple enters or leaves, so the cardinality stays 4 at $t_4$.',
              'Check the degree: it counts attributes, and instructor has 4 at every moment. No event touched a column, name or type, so the degree stood at 4 from $t_1$ through $t_4$.',
              'Hence all three events — insertion, deletion, update — are instance events. No schema event occurred anywhere in the walk.',
            ],
            answer:
              'Cardinality 4 → 5 → 4 → 4 across $t_1$ to $t_4$; degree 4 throughout; three instance events, zero schema events.',
          },
          {
            q: 'Match each description to its family from the model census, and name the family this book uses as its spine: (a) records arranged in a tree, each record with at most one parent; (b) records joined by explicit many-to-many links; (c) data in tables whose rows relate by matching values, with no pointers; (d) state and behavior wrapped together in units with identity. Then name the two families the census calls the ancestors, and the historical event that separated the ancestors from the spine.',
            solution: [
              'Take the census: 4 families — relational the spine, hierarchical and network the ancestors, object-based the fourth.',
              'So, (a) one-parent trees → hierarchical; (b) linked records with many-to-many joins → network; (c) value-matched tables → relational; (d) identity plus behavior → object-based.',
              'Now, the spine of this book is the relational family — in census words: relations the tables, attributes the columns, tuples the rows.',
              'Check the history: the two ancestors arose with the hard disks of the late 1960s. Edgar Codd’s 1970 paper defined the relational model with nonprocedural querying. By the early 1980s, the spine had overtaken and replaced the ancestors.',
              'Hence the mapping: (a) hierarchical, (b) network, (c) relational, (d) object-based. The ancestors are hierarchical and network. The 1970 relational turn is the divide.',
            ],
            answer:
              'Hierarchical, network, relational, object-based; spine = relational; ancestors = hierarchical and network; Codd’s 1970 paper, with dominance by the early 1980s.',
            figures: [
              {
                caption: 'The census board the sorting walks across: hierarchical and network above (the ancestor families — tree records, linked records), the relational spine across the middle, object-based folded back beneath.',
                svg: db12ModelCensusSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The instance of instructor at $t_2$ holds 5 tuples, with the IDs 2201, 2202, 2203, 2204 and 2205. (a) Say why ID serves as a candidate key, while name does not. (b) Sort the key declaration and its compliance: which side of the type-vs-value contract does each live on? (c) What exactly would break if the system allowed a second tuple with ID 2205?',
            solution: [
              'Take the definition: a candidate key is an attribute (or set of attributes) whose values name at most one tuple — no two tuples share a key value, ever.',
              'So, ID qualifies: the 5 tuples of the $t_2$ instance carry 5 distinct IDs, so one ID value addresses exactly one instructor. Name does not qualify: nothing in the schema prevents two instructors sharing a name — a second R. Rao is a perfectly legal tomorrow. A name value names at most one tuple only by luck of the current instance, and keys must hold by promise, not luck.',
              'Now, the classification: the declaration that ID is a candidate key is part of the schema — a promise about every future instance. Whether the current instance complies (no duplicate IDs among the 5 tuples) is an instance fact, re-checked as tuples come and go.',
              'Check the breach: with two tuples carrying ID 2205, the instance violates the schema’s uniqueness promise. The instruction to update the tuple with ID 2205 no longer names one row — so addressability itself breaks. A well-run system refuses or flags the second write.',
              'Hence ID is a key by declaration and by compliance, name is not a key at all, and a duplicate ID breaks the addressing that every update presupposes. That is the exact machinery chapter 2 builds: superkeys, candidate keys, primary keys.',
            ],
            answer:
              'ID names at most one tuple (5 distinct IDs at $t_2$); the declaration is a schema-side promise, compliance an instance fact; a duplicate 2205 would break uniqueness and with it addressability.',
            figures: [
              {
                caption: 'The census panel behind the addressability walk: relation instructor with its 4 attributes and the 5 tuples of the $t_2$ instance. The ID column (violet) is the attribute whose values name single tuples.',
                svg: db12RelationalCensusSvg(),
              },
            ],
          },
          {
            q: 'A colleague reports: ‘the database changed on Thursday, so we must update the schema.’ The instructor relation had moved from 4 tuples at $t_1$ to 5 at $t_2$. That was one hire, with no design decision taken. (a) What, precisely, changed on Thursday? (b) Give the census words for the 5-row object, its columns and its rows. (c) State the degree and the cardinality at $t_2$, and sort each: a schema fact or an instance fact? (d) Say what would have to happen for the colleague’s claim to be true.',
            solution: [
              'Take the event literally: one hire — a tuple insertion. What changed is the instance: the set of stored values at the moment, now 5 tuples instead of 4.',
              'So, the schema — instructor(ID, name, dept_name, salary), a 4-attribute frame — was untouched: no column, name, type or rule moved.',
              'Now, the census words: the whole 5-row object is a relation; its 4 columns are attributes; each of its rows — the 5 stored facts — is a tuple.',
              'Check the counts: degree = 4, fixed by the attribute list — a schema fact, the same at every moment. Cardinality = 5 at $t_2$ — an instance fact, up from 4 at $t_1$.',
              'Hence the colleague is wrong about Thursday: an instance event never requires a schema change. For the claim to be true, a design decision would be needed — say, adding an email attribute — a schema event, rare and deliberate, and exactly the kind of change the next lesson’s layers exist to absorb.',
            ],
            answer:
              'The instance changed (4 → 5 tuples); a relation of 4 attributes and 5 tuples; degree 4 (schema fact), cardinality 5 at $t_2$ (instance fact); only a design decision — e.g. adding an attribute — changes the schema.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson12: Lesson = {
  id: 'db-schemas-instances-data-models',
  number: '1.2',
  title: 'Schemas, Instances and Data Models',
  concepts: [
    'the type-vs-value contract: schema the type, instance the values at a moment',
    'the instructor relation: ID, name, dept_name, salary — 4 columns',
    'the instance walk: 4 tuples at t1, 5 at t2, the schema held',
    'the model census: relational the spine, network and hierarchical the ancestors, object-based the fourth',
    'the relational dictionary: relations the tables, attributes the columns, tuples the rows',
    'the keys preview: the candidate key as a schema promise',
  ],
  objectives: [
    'state the schema-instance contract in one plain sentence',
    'walk the instructor instance from t1 to t2 and watch the schema hold',
    'recite the four-family model census by heart',
    'translate the relational dictionary into plain table language',
    'explain why the keys preview belongs to the schema side',
  ],
  prerequisites: [
    'db-why-files-stop-being-enough',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks12a, ...blocks12b, ...blocks12c],
}
