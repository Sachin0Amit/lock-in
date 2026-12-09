import type { Block } from '../../../src/data/library/types'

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
    text: 'The Type and the Moment: Schema versus Instance',
  },
  {
    kind: 'para',
    text: 'Lesson 1.1 priced the file problem honestly, on our own two-file payroll: a firm of six employees, a payroll.txt holding six rows of name, address and salary, a benefits.txt holding six rows of name, address and plan — twelve rows in all — and an address column that rode both files, so that one house move meant two copies to update, and one missed copy meant two files in flat disagreement. The database answer was a single sentence: store one fact once. But that answer quietly assumes something we never examined. Before a database can store a fact, somebody must first say what kind of fact it is — which slots the fact has, what the slots are called, what may legally sit inside them, and how the slots of one fact relate to the slots of another. This lesson is about that shape question: the form of the stored facts, and how radically it differs from the facts themselves.',
  },
  {
    kind: 'para',
    text: 'Two words carry the whole distinction, and they will carry the rest of the book. The **schema** is the design of the database — the names and types of the things stored, the shape every stored fact must fit. The **instance** is the content at one particular moment — the actual values sitting in those slots right now. The contract, stated once and for all: the schema is the type; the instance is the values at a moment. A database, properly read, is never just a pile of rows. It is a declared shape plus whatever set of rows currently fits that shape — the frame, and tonight’s picture inside it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — schema and instance: the type-vs-value contract',
    text: 'The **database schema** is the overall design of the database: what is stored — the names and types of the data items, and the rules they must obey. The **database instance** is the collection of values actually stored at a particular moment. Schema = the type; instance = the values at a moment. Databases change over time as information is inserted, updated and deleted; each moment of content is one instance. The schema, by contrast, is declared once and changed only rarely and deliberately.',
  },
  {
    kind: 'para',
    text: 'The contract has an exact cousin in programming, and making the cousin explicit is worth the detour, because the database field inherited the idea from typed languages. Declaring a record type — four fields, each with a name and a type, written once at design time — is writing a small schema. Running the program and looking at the variables, each holding a particular value at that instant, is looking at an instance: the values at a point in time. The declaration and the value live at different levels of the world. Nobody confuses a variable’s declaration with its current value, and nobody recompiles a program because a variable’s value changed. The entire trick of this lesson is to carry that same immunity over to databases — to stop confusing the frame with the picture currently inside it.',
  },
  {
    kind: 'para',
    text: 'Seen through this contract, the file world of lesson 1.1 now has a diagnosis. payroll.txt did have a schema — three columns: name, address, salary — but the schema was implicit and homeless. It lived nowhere in particular: it was re-invented inside every program that parsed the rows, and the file itself could not enforce it. Add a column, reorder the fields, and every program still holding the old picture of the shape reads the file as garbage — silently, because no authority exists to say the picture is wrong. The instance was all the file world had. A database reverses the priority: the schema becomes a first-class, declared object. The system stores it, checks every write against it, and refuses a value that does not fit the frame — and that refusal, far from being bureaucracy, is precisely the mechanism by which one-fact-stored-once survives contact with Tuesday.',
  },
  {
    kind: 'para',
    text: 'The two sides of the contract also run on two different clocks, and noticing this settles a surprising amount. The instance runs on the write clock: every insertion, every update, every deletion produces a new instance, and a busy database produces one with every committed write. The schema runs on the design clock: it is drafted, argued over, declared once, and then touched only when the enterprise itself changes shape — a new attribute, a new rule — which is why the schema of a long-lived database can be years older than every value it holds. So when someone reports that a database changed, the first honest question is: on which clock? Almost always the answer is the write clock, and the frame never moved at all.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The schema is a promise about every future instance',
    text: 'Hold the distinction this way and it stops being two definitions and becomes one idea. The schema is a promise the database makes about everything it will ever hold: every future instance must fit the declared frame. An instance is one moment of that promise kept — the values at an instant, frozen and read. The promise changes only by a deliberate design decision; the moments change with every insert, update and deletion. When later chapters judge a design good or bad — the normalization theory of a later chapter — it is the promise being judged, never a single snapshot.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The two classic confusions',
    text: 'First: ‘the database changed, so the schema changed.’ No. A new row, a deleted row, or a rewritten value changes the instance only; the schema moves when the design moves — a column added, a type changed, a rule declared. Second: ‘the instance is the database.’ The database is the schema plus whichever instance it currently holds; the frame is the durable thing, the picture is tonight’s. The examination phrasing of the trap, which recurs across GATE CSE Section 9 papers: ‘Which of the following changes when a new row is inserted?’ — the instance, and only the instance.',
  },
  {
    kind: 'heading',
    text: 'Our Own Instructor Relation: One Schema, Two Moments',
  },
  {
    kind: 'para',
    text: 'The rest of the lesson runs on one working example, and it is ours — a small university’s faculty database. That database holds many relations; we need exactly one for now. Call it instructor, and give it four attributes: ID, name, dept_name and salary. A **relation** is the relational family’s word for a table — the family census arrives two sections from now, but the word is needed immediately, because every row of instructor is one stored fact about one instructor. The ID attribute carries the instructor’s identifier, name the instructor’s name, dept_name the department the instructor belongs to, and salary the annual salary. Four attributes, each with a fixed name and a fixed position in the list — and that list is the type.',
  },
  {
    kind: 'equation',
    latex: '\\text{instructor}(\\text{ID},\\ \\text{name},\\ \\text{dept\\_name},\\ \\text{salary})',
    note: 'The instructor relation schema: the relation’s name followed by its attribute list. The list is the type — every legal tuple is 4 values in exactly this order. The count of attributes is called the degree (some books say arity) of the relation: instructor has degree 4.',
  },
  {
    kind: 'para',
    text: 'Now the values. Pick a moment — call it $t_1$, Monday morning — and read the relation. The instance of instructor at $t_1$ holds four tuples (a **tuple** is one row: one stored fact, one value per attribute, in the schema’s order). The cast is ours: four instructors, two of them in the same department, all four salaries our own working numbers. Nothing about the cast matters to the theory — which is exactly the point. Whatever four instructors you install in the frame, the frame itself is untouched.',
  },
  {
    kind: 'table',
    caption: 'The instance of instructor at time $t_1$ — 4 tuples, each a 4-tuple of values matching the schema’s 4 attributes.',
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
    text: 'Time passes. On Thursday the university hires a new instructor, T. Menon of the Music department — and here is the whole lesson inside one event. At a later moment $t_2$, the instance of instructor holds five tuples: the four from Monday, still in their slots, plus a fifth — the new hire — carrying an ID that appears nowhere in the $t_1$ instance. The instance changed: it now holds five facts, not four. The schema did not change: instructor still has exactly four attributes, still named ID, name, dept_name and salary, still in the same order. Nobody re-declared anything; nobody took a design decision; the frame simply held while the picture inside it grew by one row.',
  },
  {
    kind: 'figure',
    caption: 'One schema, two moments: the instructor schema — the 4-column frame ID, name, dept_name, salary — declared once and held (blue band), while the instance grows from 4 tuples at $t_1$ to 5 at $t_2$. The violet row is the one new hire; nothing about the frame changed between the two moments.',
    svg: db12SchemaInstanceSvg(),
  },
  {
    kind: 'para',
    text: 'It pays to sort database events into two kinds, because the two kinds have entirely different weights. An **instance event** touches only the values: an insertion (the Thursday hire — a fifth tuple appears), a deletion (an instructor retires — a tuple leaves), an update (an instructor’s salary value is rewritten — same tuple, new value in one slot). Instance events happen every day, many times a day, and none of them ever requires touching the design. A **schema event** touches the frame itself: add an email attribute to instructor, rename dept_name, declare a new rule — now a design decision has been taken, programs that depended on the old frame may feel it, and the change is rare and deliberate. The hire was an instance event. The frame held.',
  },
  {
    kind: 'para',
    text: 'Read the figure once more with the promise in mind. At $t_1$ the promise — four attributes, these names, this order — was kept by four tuples; at $t_2$ the same promise is kept by five. Nothing about the promise grew: any number of tuples can fit the frame, each one a 4-tuple in the declared order, so the set of legal instances was never small to begin with. And nothing about Thursday’s content was written into the design: the design does not know T. Menon, does not know Music, does not even know there are five rows today. The instance is a property of the moment. The schema is a property of the designer’s decision — and it will still be standing the day every value in the table has been replaced.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the schema against the instance.',
    steps: [
      'Take the schema as written: instructor(ID, name, dept_name, salary) — a relation name and a list of 4 attributes, each with a fixed name and position.',
      'So, the schema fixes the shape of every legal row: any stored fact about one instructor is a 4-tuple — an ID value, a name value, a dept_name value, a salary value, in that order — and the schema says nothing whatsoever about how many such rows exist.',
      'Now, read the two instances: at $t_1$ the relation holds 4 tuples; at $t_2$ it holds 5, and the tuple with ID 2205 appears at $t_2$ and nowhere at $t_1$.',
      'Check what changed and what held: the tuple count moved $4 \\rightarrow 5$ — an instance fact — while the attribute list is still 4 names in the same order at both moments — the schema held.',
      'Hence the reading rule: a question about how many values or which values right now is an instance question; a question about what shape every value must fit is a schema question. Only the second survived $t_1 \\rightarrow t_2$ unchanged.',
    ],
    answer: 'Counts of stored tuples are instance facts; the attribute list and its order are schema facts — the frame held while the picture grew.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database schema',
        def: 'The design of the database — the names and types of what is stored, and the rules it obeys. The type side of the contract: declared once, changed rarely and deliberately.',
      },
      {
        term: 'database instance',
        def: 'The values actually stored at one particular moment. The value side of the contract: every insert, update and deletion produces a new instance.',
      },
      {
        term: 'relation schema',
        def: 'One relation’s piece of the schema: the relation’s name followed by its attribute list, as in instructor(ID, name, dept_name, salary). The instructor relation schema has 4 attributes.',
      },
      {
        term: 'instance event',
        def: 'An insertion, deletion or update of values — it changes the instance and never the schema.',
      },
      {
        term: 'schema event',
        def: 'A deliberate design change to the frame itself — a column added or renamed, a type changed, a rule declared. It changes the schema, and with it the promise every future instance must keep.',
      },
    ],
  },
  {
    kind: 'table',
    caption: 'The contract as a sorting rule — which word answers which question.',
    head: ['Question', 'Answers it', 'Why'],
    rows: [
      [
        'How many columns has instructor, and what are their names?',
        'The schema',
        'The design fixes the attribute list — 4 columns, ID, name, dept_name, salary — identically at every moment.',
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
        'A value read out of one snapshot.',
      ],
      [
        'Which attribute names at most one tuple?',
        'The schema',
        'A key declaration is part of the design — a promise about every instance (the keys preview, later in this lesson).',
      ],
    ],
  },
  {
    kind: 'para',
    text: 'One question is hiding in our own example, and it will not stay hidden. The schema says four attributes; it does not say which of them, if any, names a row — and yet the whole database works only because some column does. Before that question can even be asked properly, though, we need the bigger map: schemas are always written in some notation or other, and the choice of notation is itself a decision with consequences. That map is the model census, and it is the next section’s business. The keys question follows it — the census is the ground it stands on.',
  },
]
