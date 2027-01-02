
// ---------------------------------------------------------------------------
// seat 13 part part-db13-a.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG builders — DLD slate palette, file-local helpers               */
/* ------------------------------------------------------------------ */

function tx13a(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13a(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13a(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13a(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE THREE-SCHEMA LADDER — the three levels (external / conceptual /
 * internal) with the two independence bands between them, each band
 * absorbing a change that rises from the level below.
 */
export function db13SchemaLadderSvg(): string {
  const p: string[] = []
  // External panel
  p.push(box13a(168, 24, 588, 120, '#2563eb', '#e2e8f0'))
  p.push(tx13a(184, 54, 'the views — many windows on one whole', '#1e293b', 13, 600))
  p.push(tx13a(184, 80, 'payroll_view (name, salary)', '#334155', 12.5))
  p.push(tx13a(184, 102, 'dept_view (name, dept_name)', '#334155', 12.5))
  p.push(tx13a(184, 124, 'a view hides as well as shows — dept_view never sees salary', '#64748b', 12))
  // Conceptual panel
  p.push(box13a(168, 274, 588, 120, '#059669', '#e2e8f0'))
  p.push(tx13a(184, 304, 'the logical whole — one database, described once', '#1e293b', 13, 600))
  p.push(tx13a(184, 330, 'instructor (ID, name, dept_name, salary) — 4 columns', '#334155', 12.5))
  p.push(tx13a(184, 352, 'the load-bearing description: applications are written against it', '#64748b', 12))
  p.push(tx13a(184, 374, 'what is stored and how it relates — never how it is laid out', '#64748b', 12))
  // Internal panel
  p.push(box13a(168, 524, 588, 120, '#64748b', '#e2e8f0'))
  p.push(tx13a(184, 554, 'the physical files — where the bytes live', '#1e293b', 13, 600))
  p.push(tx13a(184, 580, 'records in a file · an index on ID · access paths', '#334155', 12.5))
  p.push(tx13a(184, 602, 'fixed lengths or delimiters · allocation on blocks', '#334155', 12.5))
  p.push(tx13a(184, 624, 'cousin territory: the OS book, ch.7 file systems', '#64748b', 12))
  // Level tags
  p.push(box13a(24, 66, 126, 36, '#2563eb', '#2563eb', 8))
  p.push(tx13a(87, 89, 'EXTERNAL', '#ffffff', 13, 700, 'middle', false))
  p.push(box13a(24, 316, 126, 36, '#059669', '#059669', 8))
  p.push(tx13a(87, 339, 'CONCEPTUAL', '#ffffff', 13, 700, 'middle', false))
  p.push(box13a(24, 566, 126, 36, '#64748b', '#64748b', 8))
  p.push(tx13a(87, 589, 'INTERNAL', '#ffffff', 13, 700, 'middle', false))
  p.push(ln13a(150, 84, 168, 84, '#94a3b8', 1))
  p.push(ln13a(150, 334, 168, 334, '#94a3b8', 1))
  p.push(ln13a(150, 584, 168, 584, '#94a3b8', 1))
  // Band 1 — logical data independence (external / conceptual joint)
  p.push(box13a(168, 183, 588, 52, '#7c3aed', '#7c3aed', 26, 'fill-opacity="0.1"'))
  p.push(tx13a(462, 206, 'LOGICAL DATA INDEPENDENCE', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13a(462, 228, 'the conceptual schema may change · the external views do not break', '#334155', 12, 400, 'middle'))
  // Band 2 — physical data independence (conceptual / internal joint)
  p.push(box13a(168, 433, 588, 52, '#7c3aed', '#7c3aed', 26, 'fill-opacity="0.1"'))
  p.push(tx13a(462, 456, 'PHYSICAL DATA INDEPENDENCE', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13a(462, 478, 'the internal schema may change · the conceptual schema never learns', '#334155', 12, 400, 'middle'))
  // Rising changes, absorbed at the bands
  p.push(arrow13a(230, 268, 230, 240, '#d97706', 2))
  p.push(ln13a(222, 236, 238, 236, '#dc2626', 2))
  p.push(tx13a(248, 268, 'a conceptual change rises — absorbed before the views', '#94a3b8', 12, 400, 'start', false))
  p.push(arrow13a(230, 518, 230, 490, '#d97706', 2))
  p.push(ln13a(222, 486, 238, 486, '#dc2626', 2))
  p.push(tx13a(248, 518, 'an internal change rises — absorbed before the conceptual', '#94a3b8', 12, 400, 'start', false))
  return `<svg viewBox="0 0 780 676" role="img" aria-label="The three-schema ladder: the external level holds the views payroll_view and dept_view; the conceptual level holds the logical whole, the instructor relation with 4 columns; the internal level holds the physical files with records and an index on ID. Two violet bands absorb rising changes: logical data independence between external and conceptual, physical data independence between conceptual and internal."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part A: the opening and the levels census              */
/* ------------------------------------------------------------------ */

export const blocks13a: Block[] = [
  {
    kind: 'heading',
    text: 'One database, three descriptions of it',
  },
  {
    kind: 'para',
    text: 'Remember our two-file firm from Lesson 1.1? It priced the file problem for us. 6 employees, 12 rows, spread across payroll.txt and benefits.txt. The same address was written 6 times over. So every move forced an update in $d = 2$ places. And a single miss made the files disagree. One file said one thing, the other file said another. Lesson 1.2 answered with a contract. The schema is the type. The instance is the values at a moment. We watched it on one relation: instructor(ID, name, dept_name, salary), 4 columns, 4 rows at time t1 and 5 at t2 after a single hire. The definition itself never moved. This lesson puts those two results together into the book’s central engineering picture. One database, it turns out, deserves three descriptions. And the architecture that holds them apart is the reason a database system is an engine and not a file cabinet.',
  },
  {
    kind: 'para',
    text: 'The picture has a name: the **three-schema architecture**. Its claim is quiet and enormous at once. A database can be described at three levels of abstraction — what one particular user sees, what the enterprise as a whole logically keeps, and how the bytes are physically laid out. And the three descriptions may be changed independently of one another. Not “eventually, with enough care.” By design. Like a promise the builders wrote into the walls. What machinery makes the claim true? A pair of **mappings** between adjacent levels. A mapping is a go-between: it joins one description to the level next to it. The benefit the mappings buy is **data independence** — and it is the second half of this lesson. Every chapter that follows is, in one way or another, a story about a change at one level that the mappings refused to pass upward.',
  },
  {
    kind: 'para',
    text: 'Why should anyone want three descriptions of one thing? Because the three audiences of a database disagree about what the thing is. A payroll clerk wants two columns and no surprises. A database designer wants the whole enterprise in a small number of clean structures. A storage engineer wants records laid out so that no disk space is wasted and no lookup is slow. One thing, three audiences — and they do not agree. In the two-file world there was exactly one description, the record layout. So every audience was forced to read every other audience’s details. Every change made for one audience was visited on all of them. Ouch. Three descriptions, properly insulated, un-weld those audiences. Now each audience keeps its own description. And the other descriptions leave it alone. That un-welding is not comfort. It is the difference between a rewrite and a re-tune. And the difference is measured in programs that do not have to be opened again.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s big engineering idea',
    text: 'One database, three descriptions — **external**, **conceptual**, **internal** — with mappings, not copies, placed between them. A change enters at one level. The neighboring mapping absorbs it — soaks it up — before it reaches the next level up. Everything else in this book — indexing, normalization, transactions, query processing — is a consequence of where those mappings sit.',
  },
  {
    kind: 'para',
    text: 'Now return to our own firm and hunt for the three descriptions in its new life as a database user. The payroll office sees a screen of names and salaries. That screen is an external description — one window among several possible windows. The firm as a whole now keeps its data as one logical whole. The address is stored once — exactly as Lesson 1.1 concluded it should be. That whole, described without any storage detail, is the conceptual description. And somewhere below, the whole is physically realized: records in files, an index beside them for fast lookup. That is the internal description. The two-file firm failed because it lived in a one-level world. The architecture replaces that world with a ladder. To climb the ladder concretely — and this lesson climbs it constantly — we use the chapter’s standing relation, instructor, with two **views** open over it. A view is a little window onto part of the data. One payroll view showing name and salary. One department view showing name and dept_name.',
  },
  {
    kind: 'heading',
    text: 'The levels census: external, conceptual, internal',
  },
  {
    kind: 'para',
    text: 'The **external level** is the level of views. Home first: think of the firm’s front desk, with its little windows. Each clerk gets one window, cut to fit. A view is a named description of part of the database — the window a particular user or office looks through. A database typically keeps several of them open at once, one per audience. Our two running views are payroll_view(name, salary) and dept_view(name, dept_name). The payroll office sees exactly its two columns. The department office sees exactly its two. Neither ever names a table it should not. And a view hides as well as shows. dept_view simply has no salary column in it. So the department office cannot ask about salaries at all. The external level is therefore a security boundary as much as a convenience. Views are defined over the conceptual database and never over the physical files. A screen that could name a file would be a bug, not a feature.',
  },
  {
    kind: 'para',
    text: 'The **conceptual level** is the logical whole — the database as the enterprise understands it, with every storage detail stripped away. Think of the school’s master register: one clean list of everything the school keeps, with no words about drawers or cupboards. It says what data is stored: instructor, with the attributes ID, name, dept_name and salary. It also says what relationships hold among the data — such as which department each instructor belongs to. It is the load-bearing description of the three. Why load-bearing? Application programs are written against the **conceptual schema**. And Lesson 1.2’s schema-versus-instance contract lives exactly here. The schema is the conceptual shape. The instance is the 4 rows at t1 or the 5 at t2. A designer spends most of a project’s thinking at this level. And the later design chapters — normalization in particular — are about keeping this level honest.',
  },
  {
    kind: 'para',
    text: 'The **internal level** is the physical files: how the logical whole is actually realized in storage. A relation becomes records in a file — fields of fixed length, or separated by delimiters. Indexes sit beside the data to make retrieval fast. Access paths and allocation choices live underneath. The **internal schema** is the description a storage engineer reads: where the records are, how they are encoded, which index exists on ID. This is cousin territory to the file-systems chapter of the Operating Systems book — chapter 7 there. That chapter owns files, blocks and allocation in their own right. The internal level is the database’s account of the same ground, seen from the engine’s side of the boundary.',
  },
  {
    kind: 'figure',
    caption: 'The three-schema ladder. The external level holds the views — payroll_view and dept_view. The conceptual level holds the logical whole — instructor, 4 columns. The internal level holds the physical files — records and the index on ID. The violet band between external and conceptual is logical data independence. The band between conceptual and internal is physical data independence. In each gap, a change that rises from the level below is stopped at the band. Those two bands are the lesson’s two shields.',
    svg: db13SchemaLadderSvg(),
  },
  {
    kind: 'para',
    text: 'A naming note you will need for examinations. Our census calls the levels external, conceptual and internal — the classic names for the ladder. The reference literature often says view level, logical level and physical level instead. The correspondence is exact. The view level is the external level. The logical level is the conceptual level. The physical level is the internal level. You may also meet the older word **subschema** — a schema describing one view rather than the whole. The ideas do not change when the labels do. But the labels do change between textbooks and between examination papers. The safe habit is to hold both namings at once. Learn each friend’s nickname and their real name together.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'three-schema architecture',
        def: 'the plan of one database’s descriptions: three insulated levels — external, conceptual, internal — with a mapping joining each adjacent pair',
      },
      {
        term: 'external schema',
        def: 'the description kept at the external level: one or more views, each showing part of the conceptual database to one user or office; older usage calls it a subschema',
      },
      {
        term: 'view',
        def: 'a named description of part of the database as seen by one audience; a view hides as well as shows — dept_view has no salary column in it at all',
      },
      {
        term: 'conceptual schema',
        def: 'the description kept at the conceptual level: the logical whole — what data is stored, and what relationships hold among it — all storage detail stripped away; application programs are written against it',
      },
      {
        term: 'internal schema',
        def: 'the description kept at the internal level: the physical realization — record layouts, encodings, files, indexes, access paths',
      },
      {
        term: 'mapping',
        def: 'the go-between kept between adjacent levels: the external-to-conceptual mapping and the conceptual-to-internal mapping; the machinery that absorbs changes',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census is easiest to believe by walking it once. Take one concrete request: the payroll screen must show one employee’s name and salary. Now follow it down the ladder. At the external level it is a question about payroll_view(name, salary) — two columns, one window. At the conceptual level those two columns live inside instructor(ID, name, dept_name, salary). The request becomes a question about one tuple of a 4-column relation. At the internal level that tuple is a record in a file. It is found through the index on ID, or found by scanning — the engine’s private choice. Illustration 1 makes the walk formal. The algorithm block beneath it shows the engine’s own version of the same walk.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the ladder — one salary lookup, three descriptions',
    steps: [
      'Take a payroll screen that must display one employee’s name and salary. The screen is bound to payroll_view(name, salary) — the external description. It cannot name a file, an index or a record layout: those words are not in its vocabulary.',
      'So, the engine consults the stored definition of payroll_view. It finds a projection of instructor(ID, name, dept_name, salary) — the conceptual description, 4 columns, the logical whole. The screen’s two columns have been located inside a relation.',
      'Now, the rewritten query reaches the internal description. The tuples of instructor live as records in a file, with an index on ID beside them. The engine chooses a path — the index, or a scan of the file. The choice is the internal level’s private business.',
      'Check what never happened: nobody rewrote the screen, nobody edited the relation’s definition, and the path choice was never reported upward. Each level did its own work. Two mappings carried the request between them.',
      'Hence one fact — a single employee’s salary — existed all along in three descriptions at once: 2 columns on a screen, one 4-column tuple in a relation, one record fetched by an index. The mappings, not the user, connect them.',
    ],
    answer: 'One database, three descriptions, two mappings — and the reader of any one level never sees the other two.',
  },
  {
    kind: 'algorithm',
    title: 'The schema-ladder lookup — how one screen query reaches the bytes',
    lines: [
      {
        code: 'lookup: the stored definition of view V',
        note: 'the query names payroll_view — nothing below is named yet',
      },
      {
        code: 'expand V over the conceptual tables it names',
        note: 'the external-to-conceptual mapping, one hop — a projection of instructor',
      },
      {
        code: 'rewrite the query over instructor (ID, name, dept_name, salary)',
        note: 'the screen’s columns are located inside the 4-column relation',
      },
      {
        code: 'choose a path: the index on ID, or a scan of the file',
        note: 'an internal-level decision, invisible above',
      },
      {
        code: 'fetch the records; project name and salary',
        note: 'bytes become tuples, and tuples become view rows',
      },
      {
        code: 'return the rows to the screen',
        note: 'the answer climbs the ladder wearing view clothes',
      },
    ],
    note: 'The walk is the architecture in motion. Descriptions are consulted top-down. Work is performed bottom-up. And every hop is a mapping the engine owns.',
  },
  {
    kind: 'para',
    text: 'Why exactly three levels, and not two, or five? Try two first. A user description welded to a storage description is precisely the two-file world again. Every physical reorganization would force a rewrite of every program. And every new user window would have to be cut into the one shared description. Now try five. Five levels would multiply mappings without multiplying insulation. A fourth description squeezed between the conceptual and the internal would need two new mappings — to earn the one absorption the existing mapping already provides. Three is the load-bearing minimum. Like a three-legged stool: one more leg is waste, one less leg is a wobble. Enough to separate the three audiences that actually disagree. Few enough that every mapping has a job. The census that pins this lesson is therefore short: 3 levels, 2 mappings, 2 independences.',
  },
  {
    kind: 'para',
    text: 'Say plainly what sits between the levels, because the mappings are where the architecture earns its keep. The **external-to-conceptual mapping** says, for each view, which parts of the conceptual database the view shows — and how. payroll_view is instructor projected to two of its four columns. The **conceptual-to-internal mapping** says, for each relation, where and how it is physically realized. instructor is these records, in this file, with this index on ID. Mappings are consulted downward whenever a question is asked. They are regenerated whenever the level below changes. That regeneration is the entire mechanism of the next section’s two independences. An absorbed change is just a mapping quietly rebuilt.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam lens: levels and namings',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 syllabus lines name the ER model, relational algebra, SQL, normalization, transactions and concurrency control. The three-schema architecture with its two data independences is a standing MCQ pair in exactly those papers. Expect both namings in the wild: external/conceptual/internal, and view/logical/physical. The trap arrives in the next section. It is always the same trap: each independence is named for the level that changes, not for the level that is protected.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-db13-b.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG helpers — DLD slate palette, file-local (part B copy)          */
/* ------------------------------------------------------------------ */

function tx13b(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13b(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13b(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE ABSORPTION PANEL — two change events, two directions of absorption.
 * Left: a storage change rises from the internal level and is absorbed by
 * physical data independence. Right: a conceptual recombination rises and
 * is absorbed by logical data independence as the view layer is redefined.
 */
export function db13IndependencesSvg(): string {
  const p: string[] = []
  // Column headers
  p.push(tx13b(195, 30, 'a storage change · absorbed below', '#1e293b', 13.5, 700, 'middle', false))
  p.push(tx13b(585, 30, 'a schema change · absorbed above', '#1e293b', 13.5, 700, 'middle', false))
  // Left column — external box13b
  p.push(box13b(24, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(36, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(36, 88, 'payroll_view (name, salary)', '#334155', 12))
  p.push(tx13b(36, 106, 'dept_view (name, dept_name)', '#334155', 12))
  p.push(tx13b(36, 124, 'unchanged', '#059669', 12, 700))
  // Left column — logical band, idle
  p.push(box13b(24, 136, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(195, 166, 'logical data independence — idle today', '#94a3b8', 12, 400, 'middle', false))
  // Right column — external box13b
  p.push(box13b(414, 44, 342, 84, '#2563eb', '#e2e8f0'))
  p.push(tx13b(426, 66, 'external — the views', '#2563eb', 12.5, 700))
  p.push(tx13b(426, 88, 'payroll_view — REDEFINED over the join', '#d97706', 12, 700))
  p.push(tx13b(426, 106, 'dept_view — REDEFINED', '#d97706', 12, 700))
  p.push(tx13b(426, 124, 'screens unchanged', '#059669', 12, 700))
  // Right column — logical band, fired
  p.push(box13b(414, 136, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(585, 157, 'LOGICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(585, 177, 'the view layer absorbs it', '#334155', 12, 400, 'middle'))
  // Right column — rising change into the fired band
  p.push(arrow13b(480, 208, 480, 192, '#d97706', 2))
  p.push(ln13b(472, 186, 488, 186, '#dc2626', 2))
  p.push(tx13b(496, 206, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Conceptual boxes
  p.push(box13b(24, 212, 342, 88, '#059669', '#e2e8f0'))
  p.push(tx13b(36, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(36, 256, 'instructor (ID, name, dept_name, salary)', '#334155', 12))
  p.push(tx13b(36, 276, 'unchanged — the reorganization never arrives', '#334155', 12))
  p.push(tx13b(36, 296, '0 definitions rewritten', '#059669', 12, 700))
  p.push(box13b(414, 212, 342, 88, '#d97706', '#e2e8f0'))
  p.push(tx13b(426, 234, 'conceptual — the logical whole', '#059669', 12.5, 700))
  p.push(tx13b(426, 256, 'instructor recombined:', '#d97706', 12.5, 700))
  p.push(tx13b(426, 276, 'instructor_core + instructor_pay', '#d97706', 12, 700))
  p.push(tx13b(426, 296, '2 relations where there was 1', '#334155', 12))
  // Band row 2 — left fired (physical), right idle
  p.push(box13b(24, 300, 342, 48, '#7c3aed', '#7c3aed', 24, 'fill-opacity="0.1"'))
  p.push(tx13b(195, 321, 'PHYSICAL DATA INDEPENDENCE', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13b(195, 341, 'absorbs the rising change', '#334155', 12, 400, 'middle'))
  p.push(box13b(414, 300, 342, 48, '#94a3b8', 'none', 24, 'stroke-dasharray="6 4"'))
  p.push(tx13b(585, 330, 'physical data independence — mapping regenerated', '#94a3b8', 12, 400, 'middle', false))
  // Left column — rising change into the fired band
  p.push(arrow13b(90, 372, 90, 356, '#d97706', 2))
  p.push(ln13b(82, 350, 98, 350, '#dc2626', 2))
  p.push(tx13b(106, 370, 'the change rises · absorbed here', '#94a3b8', 12, 400, 'start', false))
  // Internal boxes
  p.push(box13b(24, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(36, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(36, 420, '+ a new index on ID', '#d97706', 12.5, 700))
  p.push(tx13b(36, 440, 'the record file reorganized', '#d97706', 12))
  p.push(tx13b(36, 460, 'the only level touched', '#1e293b', 12))
  p.push(box13b(414, 376, 342, 92, '#64748b', '#e2e8f0'))
  p.push(tx13b(426, 398, 'internal — the physical files', '#64748b', 12.5, 700))
  p.push(tx13b(426, 420, 'storage re-laid for 2 relations', '#334155', 12))
  p.push(tx13b(426, 440, 'records, paths, index regenerated', '#334155', 12))
  p.push(tx13b(426, 460, 'consequence, not cause', '#1e293b', 12))
  // Verdicts and footer
  p.push(tx13b(195, 502, '0 views redefined · 0 screens rewritten', '#059669', 12.5, 700, 'middle', false))
  p.push(tx13b(585, 502, '2 views redefined · 0 screens rewritten', '#d97706', 12.5, 700, 'middle', false))
  p.push(tx13b(390, 536, 'both events are named for the level that changes — and each protects the level above it', '#334155', 12.5, 400, 'middle', false))
  return `<svg viewBox="0 0 780 556" role="img" aria-label="The absorption panel. Left: an internal storage change — a new index on ID and a reorganized record file — rises and is absorbed by physical data independence; the conceptual schema and the views are unchanged. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence; the 2 views are redefined and the screens stay unchanged."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part B: the two data independences                      */
/* ------------------------------------------------------------------ */

export const blocks13b: Block[] = [
  {
    kind: 'heading',
    text: 'The two data independences',
  },
  {
    kind: 'para',
    text: 'Set the ladder on the desk and ask the only engineering question it exists to answer: what happens when a description changes? Two kinds of change can arrive, one at each joint of the ladder. And the architecture promises a different protection for each. **Physical data independence** is the property that the internal schema may change without forcing any change in the conceptual schema. **Logical data independence** is the property that the conceptual schema may change without breaking the external views. The view layer absorbs the change. It reissues view definitions so that what the screens receive stays stable. Now read the two definitions again and notice the grammar. Each is named for the level that changes. Each protects the level above it. That direction is the whole content of the definitions. Losing it is the standard examination error.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two independences, pinned',
    text: 'Logical data independence — the conceptual schema changes without breaking the external views. Physical data independence — the internal schema changes without breaking the conceptual schema. In five-year-old words: a change at one floor of the ladder is caught by the go-between just above it, so the floors above never feel the shake. The standing examples: the recombined relation is the logical independence example, and the view layer absorbs it. A new index and a reorganized file are the physical independence examples, and the conceptual-to-internal mapping absorbs them. One further phrasing you will meet in the literature: application programs are said to exhibit physical data independence when they do not depend on the physical schema — when they never mention storage, no rewrite is owed when storage changes.',
  },
  {
    kind: 'para',
    text: 'The word doing the work in both definitions is absorbs, and it is worth slowing down over. When the internal level changes, nothing above edits its descriptions. The conceptual-to-internal mapping is regenerated to point at the new storage. The conceptual schema — instructor with its 4 columns — is untouched. When the conceptual level changes, the external views are redefined over the new shape. The application screens above them are untouched. In both cases the change is real, the work is real, and the pain stops at a mapping. The mapping does that work, so the rest of the ladder does not have to. An absorbed change is not a denied change. The storage really was re-laid. The relation really was recombined. What the mapping denies is the propagation — the obligation of every other level to rewrite itself because one level moved.',
  },
  {
    kind: 'figure',
    caption: 'The absorption panel. Left: a storage change — a new index on ID, a reorganized record file — rises from the internal level and is absorbed by physical data independence. The conceptual schema and both views are unchanged, and the verdict is 0 views redefined, 0 screens rewritten. Right: a conceptual recombination — instructor split into instructor_core and instructor_pay — rises and is absorbed by logical data independence. The 2 views are redefined over the new shape while the screens stay unchanged.',
    svg: db13IndependencesSvg(),
  },
  {
    kind: 'para',
    text: 'Walk the left-hand panel of the figure. The administrator adds a second index on ID. The record file is reorganized. Perhaps a field’s encoding is changed. All internal-level work, performed for performance, done in an afternoon. The conceptual schema has no index column, no file name and no encoding in it anywhere. There is literally nothing there to change. The external views stand one level further up. They are defined over the conceptual schema and not over its realization, so they are doubly safe. What was regenerated: one mapping, rebuilt by the engine. What was rewritten by hand: nothing. That is the everyday miracle of the architecture. Not one screen trembled. Live databases perform it constantly. Every index ever added for a slow query is this exact walk.',
  },
  {
    kind: 'para',
    text: 'Now walk the right-hand panel. A redesign arrives: instructor is recombined into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). Perhaps for administrative reasons. Perhaps as an early step of a normalization the design chapters will justify. The conceptual schema has genuinely changed shape: 2 relations where there was 1. Every view defined over the old shape must be reissued. payroll_view becomes the join of the 2 new relations projected back to (name, salary). dept_view becomes a projection of instructor_core. The join itself is the Mathematics shelf’s to formalize. Here we need only the idea of matching rows on the shared ID. The screens above the views are untouched — unchanged code, unchanged columns. The recombination was absorbed by the view layer. That is exactly what logical data independence promises — and all it promises. The protection stops at the screens, not at the view definitions.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the insulation — two change tickets, one database',
    steps: [
      'Take two tickets on one database. Ticket A: add a second index on ID and reorganize the record file. Ticket B: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary) — 2 relations where there was 1.',
      'So, ticket A is internal-level work only. The conceptual schema — instructor with its 4 columns — is untouched. The external views payroll_view and dept_view are untouched. The conceptual-to-internal mapping is regenerated to point at the new storage. Price: 0 rewrites above the internal level. That is physical data independence.',
      'Now, ticket B changes the conceptual schema — the logical whole has a new shape. The 2 views defined over instructor no longer resolve as written. payroll_view must be reissued as the join of the 2 new relations projected to (name, salary). dept_view likewise over instructor_core. Price: 2 view definitions rewritten — and 0 application screens rewritten, because the view layer absorbed the recombination. That is logical data independence.',
      'Check the asymmetry in the ledger. Ticket A costs internal work and nothing else. Ticket B costs internal regeneration as a consequence, plus 2 redefinitions at the external level, plus design judgment — a recombination is engineering, not clerical work.',
      'Hence the census: physical independence fires everyday and costs little. Logical independence fires rarely and costs a careful afternoon. Both are priced in rewrites, never in bytes.',
    ],
    answer: 'Ticket A: 0 rewrites above the internal level. Ticket B: 2 views redefined, 0 screens rewritten.',
  },
  {
    kind: 'table',
    caption: 'The two independences, contrasted by the census questions. Read it row by row — each answer is one small sentence.',
    head: ['question', 'logical data independence', 'physical data independence'],
    rows: [
      ['which level changes?', 'the conceptual — the logical whole', 'the internal — the physical files'],
      ['which level is protected?', 'the external views', 'the conceptual schema'],
      ['typical trigger', 'a recombined relation', 'a new index, a reorganized file'],
      ['who absorbs the change?', 'the view layer, which reissues the definitions', 'the conceptual-to-internal mapping'],
      ['how often it fires', 'rarely — the spine is stable', 'everyday — the tuning routine'],
      ['what it costs above', '2 view redefinitions in our walk', '0 rewrites, 0 redefinitions'],
    ],
  },
  {
    kind: 'para',
    text: 'The table’s last two rows hide the deepest lesson. The two independences are not symmetric in cost — and the next section’s census is about exactly that asymmetry. Physical independence is cheap because the internal schema has no clientele. No application reads it. No user sees it. It exists to be swapped. One conceptual schema has many possible internal realizations, so exchanging one realization for another is routine. Logical independence is dear because the conceptual schema is the load-bearing wall. Applications are written against it. So a recombined relation rewrites contracts, even when the view layer catches most of the blow. The industry’s habits confess the same asymmetry. Logical schemas have always been changed seldom and gravely. Physical ones are changed often and casually.',
  },
  {
    kind: 'para',
    text: 'The database administrator’s job description, as the reference literature writes it, names both halves of this section. The administrator creates the original database schema, and later alters the physical organization to reflect the changing needs of the organization or to improve performance. Read that as: authorized to change the physical at will, careful with the logical. The two independences were built for exactly that person. They make the everyday half of the job — a new index, a re-laid file — a private matter between the administrator and the engine. And they make the rare half — a redesign of the logical whole — a planned event whose blast radius the view layer contains.',
  },
  {
    kind: 'derivation',
    title: 'The transitivity of insulation',
    statement: 'If the external views are insulated from the conceptual schema, and the conceptual schema is insulated from the internal schema, then the external views are insulated from the internal schema.',
    steps: [
      {
        label: 'Take',
        explanation: 'take any external view V — payroll_view, say — and any internal-level change, such as dropping and rebuilding the index on ID.',
      },
      {
        label: 'So,',
        explanation: 'physical data independence holds. The conceptual schema instructor(ID, name, dept_name, salary) — the definition V is written against — is untouched by the rebuild.',
      },
      {
        label: 'Now,',
        explanation: 'the conceptual schema is unchanged. So the definition of V still resolves exactly as before. Nothing in the external level owes a rewrite.',
      },
      {
        label: 'Check',
        explanation: 'the only artifact that changed is the conceptual-to-internal mapping, regenerated by the engine. And no view consults that mapping directly: views are defined over the conceptual schema only.',
      },
      {
        label: 'Hence',
        explanation: 'the internal change never reaches the view: insulation composes, shield behind shield.',
      },
    ],
    result: 'Hence an internal-level change is invisible at the screen. Insulation composes. The external level sits behind two shields, and the conceptual sits behind one.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The recitation trap',
    text: 'The memorized couplet “logical means the logical level changes, physical means the physical level changes” happens to be true — and is still a trap. Why? The hard question does not ask which level changes. It asks which level is protected, or who absorbs, or which direction. Recite instead: internal → conceptual is physical; conceptual → external is logical. Each is named for the mover and shields the level above. And in the strict definition, physical data independence protects the conceptual schema. The screens benefit only through the transitivity just derived. So an option that says “physical data independence protects the views” is a half-truth dressed as a definition.',
  },
  {
    kind: 'para',
    text: 'Two independences, two directions, two very different frequencies. Which one actually fires in a working week? That is not a coin flip — the census has a firm answer, and it opens the next section. Before that, fix the ledger from this one. The two definitions. Their directions. The absorber in each case. And the transitivity dividend. The quiz and the exercises at the end of the lesson will bill you for all of them.',
  },
]

// ---------------------------------------------------------------------------
// seat 13 part part-db13-c.ts
// ---------------------------------------------------------------------------

/* ------------------------------------------------------------------ */
/* SVG helpers — DLD slate palette, file-local (part C copy)          */
/* ------------------------------------------------------------------ */

function tx13c(
  x: number,
  y: number,
  s: string,
  fill: string,
  size = 12,
  weight = 400,
  anchor: 'start' | 'middle' = 'start',
  halo = true,
): string {
  const h = halo
    ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"'
    : ''
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${h}>${s}</text>`
}

function box13c(
  x: number,
  y: number,
  w: number,
  h: number,
  stroke: string,
  fill: string,
  rx = 10,
  extra = '',
): string {
  const f = fill === 'none' ? 'none' : `"${fill}"`
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill=${f} stroke="${stroke}" stroke-width="1.5"${extra ? ' ' + extra : ''}/>`
}

function ln13c(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  w = 1.5,
  dash = '',
): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

function arrow13c(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 1.8,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const bx = x2 - 8 * Math.cos(a)
  const by = y2 - 8 * Math.sin(a)
  const l = 3.8
  const p1x = bx + l * Math.cos(a - 2.6)
  const p1y = by + l * Math.sin(a - 2.6)
  const p2x = bx + l * Math.cos(a + 2.6)
  const p2y = by + l * Math.sin(a + 2.6)
  return `<line x1="${x1}" y1="${y1}" x2="${Math.round(bx * 10) / 10}" y2="${Math.round(by * 10) / 10}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p1x * 10) / 10}" y1="${Math.round(p1y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/><line x1="${Math.round(p2x * 10) / 10}" y1="${Math.round(p2y * 10) / 10}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
}

/**
 * THE LANGUAGE CENSUS — the two roles of one language. The DDL defines:
 * its create-table statement lands as metadata in the data dictionary.
 * The DML manipulates: select, insert, update, delete against the
 * instance. Both are parts of the single language SQL — chapter 3’s
 * subject.
 */
export function db13LanguageCensusSvg(): string {
  const p: string[] = []
  // Left panel — the defining role
  p.push(box13c(24, 44, 352, 336, '#2563eb', '#e2e8f0'))
  p.push(tx13c(40, 72, 'the defining role — DDL', '#2563eb', 13.5, 700))
  p.push(box13c(40, 88, 320, 64, '#94a3b8', 'none', 8, 'stroke-dasharray="5 4"'))
  p.push(tx13c(52, 112, 'create table instructor (', '#1e293b', 12.5))
  p.push(tx13c(52, 132, '  ID, name, dept_name, salary )', '#1e293b', 12.5))
  p.push(arrow13c(216, 154, 216, 180, '#d97706', 2))
  p.push(box13c(52, 184, 296, 84, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(68, 210, 'the data dictionary', '#7c3aed', 13, 700))
  p.push(tx13c(68, 232, 'metadata — data about data', '#334155', 12))
  p.push(tx13c(68, 252, 'the book of every definition', '#334155', 12))
  p.push(tx13c(40, 296, 'defines the schemas at every level:', '#64748b', 12))
  p.push(tx13c(40, 316, 'relations, columns, constraints', '#64748b', 12))
  p.push(tx13c(40, 336, 'its output is metadata — never rows', '#64748b', 12))
  p.push(tx13c(40, 356, 'consulted before any data is read', '#64748b', 12))
  // Right panel — the manipulating role
  p.push(box13c(404, 44, 352, 336, '#059669', '#e2e8f0'))
  p.push(tx13c(420, 72, 'the manipulating role — DML', '#059669', 13.5, 700))
  p.push(box13c(420, 92, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(495, 118, 'select — retrieve', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(582, 92, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(657, 118, 'insert — add', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(420, 146, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(495, 172, 'update — modify', '#1e293b', 12.5, 600, 'middle'))
  p.push(box13c(582, 146, 150, 42, '#2563eb', 'none', 8))
  p.push(tx13c(657, 172, 'delete — remove', '#1e293b', 12.5, 600, 'middle'))
  p.push(arrow13c(580, 192, 580, 228, '#d97706', 2))
  p.push(box13c(420, 232, 316, 112, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(436, 258, 'the data — the instance', '#7c3aed', 13, 700))
  p.push(tx13c(436, 280, 'instructor: 4 tuples at t1', '#334155', 12))
  p.push(tx13c(436, 300, '5 tuples at t2 — the hire arrives', '#d97706', 12, 600))
  p.push(tx13c(436, 324, 'the instance changes · the schema holds', '#64748b', 12))
  p.push(tx13c(420, 370, 'the retrieval face is the query language', '#64748b', 12))
  // Footer band — one language
  p.push(box13c(24, 412, 732, 56, '#059669', '#059669', 28, 'fill-opacity="0.1"'))
  p.push(tx13c(390, 436, 'ONE LANGUAGE, TWO ROLES — SQL', '#059669', 13, 700, 'middle'))
  p.push(tx13c(390, 456, 'the DDL and the DML are parts of a single language · chapter 3 owns it', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 496" role="img" aria-label="The language census: the DDL defines — its create-table statement for instructor lands as metadata in the data dictionary; the DML manipulates — select, insert, update and delete work the instance, which goes from 4 tuples at t1 to 5 at t2. The two roles are parts of one language, SQL, chapter 3’s subject."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE LADDER WALK (solution figure) — one screen query resolving through
 * the view definition, the conceptual relation, and the internal access
 * path, with the answer returning as view rows.
 */
export function db13LadderWalkSvg(): string {
  const p: string[] = []
  p.push(box13c(150, 24, 390, 88, '#2563eb', '#e2e8f0'))
  p.push(tx13c(166, 48, 'the screen asks', '#2563eb', 12.5, 700))
  p.push(tx13c(166, 70, 'payroll_view — the name and salary of one employee', '#334155', 12))
  p.push(tx13c(166, 92, 'the query names a view, never a file', '#64748b', 12))
  p.push(arrow13c(345, 112, 345, 136, '#d97706', 2))
  p.push(tx13c(352, 128, 'the view definition is consulted', '#94a3b8', 12, 400, 'start', false))
  p.push(box13c(150, 140, 390, 88, '#059669', '#e2e8f0'))
  p.push(tx13c(166, 164, 'rewritten over the relation', '#059669', 12.5, 700))
  p.push(tx13c(166, 186, 'instructor (ID, name, dept_name, salary)', '#334155', 12))
  p.push(tx13c(166, 208, 'a 4-column tuple is the target', '#64748b', 12))
  p.push(arrow13c(345, 228, 345, 252, '#d97706', 2))
  p.push(tx13c(352, 244, 'the conceptual → internal mapping', '#94a3b8', 12, 400, 'start', false))
  p.push(box13c(150, 256, 390, 88, '#64748b', '#e2e8f0'))
  p.push(tx13c(166, 280, 'an access path is chosen', '#64748b', 12.5, 700))
  p.push(tx13c(166, 302, 'the index on ID — or a scan of the file', '#334155', 12))
  p.push(tx13c(166, 324, 'records are fetched as bytes', '#334155', 12))
  p.push(arrow13c(580, 300, 580, 68, '#059669', 2))
  p.push(tx13c(592, 182, 'the answer returns', '#059669', 12, 400, 'start', false))
  p.push(tx13c(592, 200, 'as view rows', '#059669', 12, 400, 'start', false))
  p.push(box13c(150, 356, 390, 64, '#7c3aed', 'none', 10, 'stroke-dasharray="8 5"'))
  p.push(tx13c(345, 382, 'one fact, three descriptions', '#7c3aed', 12.5, 700, 'middle'))
  p.push(tx13c(345, 404, 'view row · 4-column tuple · a record on disk', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 444" role="img" aria-label="The ladder walk: the payroll screen query is resolved through the payroll_view definition, rewritten over the 4-column instructor relation, and answered by an index path at the internal level; the answer returns to the screen as view rows."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE TICKET DESK (solution figure) — five change tickets sorted into the
 * two independence bins, with the view redefinition shown as the
 * absorption the logical ticket costs.
 */
export function db13ShieldSvg(): string {
  const p: string[] = []
  const tk = (y: number, s: string) => {
    p.push(box13c(24, y, 280, 52, '#334155', 'none', 6))
    p.push(tx13c(164, y + 31, s, '#1e293b', 12, 400, 'middle', false))
  }
  tk(40, 'a — a new index on instructor.ID')
  tk(104, 'b — the record file reorganized')
  tk(168, 'd — the byte encoding of records changes')
  tk(232, 'c — instructor recombined into 2 relations')
  tk(296, 'e — the views redefined over the new shape')
  // Physical bin
  p.push(box13c(480, 48, 276, 148, '#2563eb', '#2563eb', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(618, 74, 'PHYSICAL', '#2563eb', 13, 700, 'middle'))
  p.push(tx13c(618, 96, 'the internal schema changes', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 116, 'the conceptual is protected', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 140, 'the everyday census — an index, a file', '#64748b', 12, 400, 'middle'))
  // Logical bin
  p.push(box13c(480, 258, 276, 148, '#7c3aed', '#7c3aed', 10, 'fill-opacity="0.1"'))
  p.push(tx13c(618, 284, 'LOGICAL', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13c(618, 306, 'the conceptual schema changes', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 326, 'the external views are protected', '#334155', 12, 400, 'middle'))
  p.push(tx13c(618, 350, 'the rarer census — a recombined relation', '#64748b', 12, 400, 'middle'))
  // Connectors
  p.push(arrow13c(304, 71, 474, 92, '#94a3b8', 1.6))
  p.push(arrow13c(304, 135, 474, 116, '#94a3b8', 1.6))
  p.push(arrow13c(304, 199, 474, 140, '#94a3b8', 1.6))
  p.push(arrow13c(304, 263, 474, 300, '#7c3aed', 1.6))
  p.push(arrow13c(304, 327, 474, 330, '#d97706', 1.6))
  // Drill strip
  p.push(box13c(24, 384, 732, 52, '#94a3b8', 'none', 26, 'stroke-dasharray="7 5"'))
  p.push(tx13c(390, 408, 'the drill: which level changes? which level must not notice?', '#334155', 12.5, 400, 'middle', false))
  p.push(tx13c(390, 428, 'internal → conceptual = physical · conceptual → external = logical', '#64748b', 12.5, 400, 'middle', false))
  return `<svg viewBox="0 0 780 452" role="img" aria-label="The ticket desk: tickets a, b and d — an index, a reorganized file, a changed byte encoding — land in the physical bin, where the internal schema changes and the conceptual is protected; ticket c, the recombination of instructor into 2 relations, lands in the logical bin, with ticket e, the view redefinition, as its absorption."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/**
 * THE VIEW-RECOMBINATION WALK (solution figure) — before: one relation
 * with the view above it; after: 2 relations, the view redefined over
 * their join, the screen unchanged. Logical data independence held.
 */
export function db13ViewRecombSvg(): string {
  const p: string[] = []
  // Before column
  p.push(tx13c(200, 30, 'before — one relation', '#334155', 13, 700, 'middle', false))
  p.push(box13c(60, 44, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(200, 68, 'the payroll screen', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(200, 88, 'shows name and salary', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(200, 104, 200, 122, '#d97706', 2))
  p.push(box13c(60, 126, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(200, 150, 'payroll_view (name, salary)', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(200, 170, 'a stored definition', '#64748b', 12, 400, 'middle'))
  p.push(arrow13c(200, 186, 200, 204, '#d97706', 2))
  p.push(box13c(60, 208, 280, 84, '#059669', '#e2e8f0'))
  p.push(tx13c(200, 232, 'instructor', '#059669', 13, 700, 'middle'))
  p.push(tx13c(200, 254, '(ID, name, dept_name, salary)', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 276, '1 relation · 4 columns', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(200, 292, 200, 310, '#d97706', 2))
  p.push(box13c(60, 314, 280, 84, '#64748b', '#e2e8f0'))
  p.push(tx13c(200, 338, 'records · an index on ID', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 358, 'one storage layout', '#334155', 12, 400, 'middle'))
  p.push(tx13c(200, 378, 'the internal realizes the conceptual', '#64748b', 12, 400, 'middle'))
  p.push(tx13c(200, 428, 'the screen asks · the view projects', '#94a3b8', 12, 400, 'middle', false))
  // After column
  p.push(tx13c(580, 30, 'after — the recombination', '#334155', 13, 700, 'middle', false))
  p.push(box13c(440, 44, 280, 60, '#2563eb', '#e2e8f0'))
  p.push(tx13c(580, 68, 'the payroll screen', '#2563eb', 12.5, 700, 'middle'))
  p.push(tx13c(580, 88, 'unchanged — same columns, same code', '#059669', 12, 400, 'middle'))
  p.push(arrow13c(580, 104, 580, 122, '#d97706', 2))
  p.push(box13c(440, 126, 280, 60, '#d97706', '#e2e8f0'))
  p.push(tx13c(580, 150, 'payroll_view — REDEFINED', '#d97706', 12.5, 700, 'middle'))
  p.push(tx13c(580, 170, 'the join of 2 relations, projected', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(580, 186, 580, 204, '#d97706', 2))
  p.push(box13c(440, 208, 280, 84, '#d97706', '#e2e8f0'))
  p.push(tx13c(580, 232, 'instructor_core + instructor_pay', '#d97706', 13, 700, 'middle'))
  p.push(tx13c(580, 254, '(ID, name, dept_name) · (ID, salary)', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 276, '2 relations where there was 1', '#334155', 12, 400, 'middle'))
  p.push(arrow13c(580, 292, 580, 310, '#d97706', 2))
  p.push(box13c(440, 314, 280, 84, '#64748b', '#e2e8f0'))
  p.push(tx13c(580, 338, 'storage re-laid for 2 relations', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 358, 'paths and index regenerated', '#334155', 12, 400, 'middle'))
  p.push(tx13c(580, 378, 'consequence, not cause', '#64748b', 12, 400, 'middle'))
  p.push(tx13c(580, 428, '2 views redefined · 0 screens rewritten', '#d97706', 12.5, 700, 'middle', false))
  // Verdict band
  p.push(box13c(24, 456, 732, 56, '#7c3aed', '#7c3aed', 28, 'fill-opacity="0.1"'))
  p.push(tx13c(390, 480, 'LOGICAL DATA INDEPENDENCE HELD', '#7c3aed', 13, 700, 'middle'))
  p.push(tx13c(390, 502, 'the conceptual changed shape · the view layer absorbed it · the screen never learned', '#334155', 12, 400, 'middle'))
  return `<svg viewBox="0 0 780 528" role="img" aria-label="The view-recombination walk: before, one instructor relation with payroll_view above it; after, instructor_core and instructor_pay — 2 relations — with payroll_view redefined over their join; the screen is unchanged, so logical data independence held."><g font-family="ui-sans-serif, system-ui, sans-serif">${p.join('')}</g></svg>`
}

/* ------------------------------------------------------------------ */
/* Lesson 1.3 — part C: the direction census, the language census,     */
/* the close, the quiz and the exercises                                */
/* ------------------------------------------------------------------ */

export const blocks13c: Block[] = [
  {
    kind: 'heading',
    text: 'The direction census: which independence fires when',
  },
  {
    kind: 'para',
    text: 'Ask a working database which independence it exercised this month. The answer is almost always the same one. Which one would you guess? Physical data independence is the everyday census entry. A new index for a query that grew slow. A file reorganized after the data doubled. An encoding swapped to save space. Internal work, invisible above the conceptual waterline. Priced in machine hours and done without ceremony. Logical data independence is the rarer entry. A recombined relation. A relation merged with another. A redesign of the logical whole. These are deliberated, scheduled and tested — the enterprise’s skeleton does not move on a Tuesday afternoon. The census is not a value judgment; both independences are genuine protections. It is a frequency report. And the frequency has a reason.',
  },
  {
    kind: 'para',
    text: 'The reason is the asymmetry the last section priced. Storage exists to be revisited — that is what storage tuning is. So the internal level is built to change. And the mapping that absorbs its changes is machinery the engine runs without asking anyone. The conceptual schema is the opposite. It exists to be a contract — the description applications are written against. Changing it changes the contract. The only mercy the architecture offers is that the view layer can catch most of the blow before it reaches the screens. The reference literature says it plainly: traditionally, logical schemas were changed infrequently, if at all. The habit is not superstition. It is the load-bearing-wall argument wearing a work calendar.',
  },
  {
    kind: 'list',
    marker: 'disc',
    items: [
      'a new index on instructor.ID — the internal changes, the conceptual is protected: physical',
      'the record file reorganized — physical again, the same direction, the same absorption below',
      'instructor recombined into instructor_core and instructor_pay — the conceptual changes, the external views are protected: logical',
      'the byte encoding of the records changed — physical, however exotic the encoding looks',
      'payroll_view reissued over the 2 new relations — not a third independence: the view-layer absorption that the logical ticket costs',
    ],
  },
  {
    kind: 'para',
    text: 'Read the list as a classification drill, because that is how the examination will bill it to you. Every ticket is one question asked twice: which level changes, and which level must not notice? The index, the reorganization and the encoding change the internal description only. Physical — absorbed below, the conceptual never learning. The recombination changes the conceptual description. Logical — absorbed above by the view layer. And the last bullet is not a third independence at all. It is the bill the recombination owes: the redefinition the view layer performs so that the screens never learn. Five tickets, two bins, no residue. And notice: the drill never once needed to ask what the data was about.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE and NET drill, boxed',
    text: 'The standing MCQ pair is physical versus logical data independence. The options are engineered from the trap: swapped directions, swapped absorbers, “protects the views” half-truths. Two questions settle any item: which level changes? Which level must not notice? Internal changes with the conceptual protected is physical. Conceptual changes with the external protected is logical. A third tell is the trigger vocabulary. Index, file, encoding, organization point to physical. Relation, recombine, merge, split, schema redesign point to logical.',
  },
  {
    kind: 'heading',
    text: 'The language census: DDL and DML',
  },
  {
    kind: 'para',
    text: 'A database described three times must be defined and worked. The languages do the defining and the working. The census is short. Picture a school. One grown-up builds the classrooms. Other grown-ups work inside them. The database has the same two jobs. The **data-definition language** — the **DDL** — carries the defining role. It specifies the database schema and further properties of the data, at every level of the ladder. The **data-manipulation language** — the **DML** — carries the working role. It retrieves, inserts, deletes and modifies the data as organized by the data model. In practice the two are not separate languages at all. They are two roles of one database language — SQL — which is the subject of chapter 3 of this book and the language you will actually write. The census in one line: DDL defines, DML manipulates, and both live in SQL.',
  },
  {
    kind: 'para',
    text: 'What does the DDL say, and where does it land? A DDL statement specifies structure. Our standing example is create table instructor with the columns ID, name, dept_name and salary — one statement, 4 columns. A DDL statement also carries the database’s rules. It names the domain a column may draw its values from. It can require that a dept_name actually name an existing department. The output of a DDL statement is not rows. It is **metadata** — data about data — and it lands in the **data dictionary**, the engine’s book of every definition. So the DDL is the builder’s language, and the dictionary is its book of blueprints. The system consults that book before it reads or modifies any data. The dictionary is where the three schemas live once they are defined. The conceptual schema, the internal schema and every external view are all entries in the engine’s own book. The DDL, in other words, is the language the ladder itself is written in.',
  },
  {
    kind: 'figure',
    caption: 'The language census. The DDL defines: its create-table statement for instructor, 4 columns, lands as metadata in the data dictionary. The DML manipulates: select, insert, update and delete work the instance — 4 tuples at t1, 5 at t2 as the hire arrives — while the schema holds. The footer names the census’s punchline: the two roles are parts of one language, SQL, which chapter 3 owns.',
    svg: db13LanguageCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The DML’s verb set is the whole verb set of the data: retrieve, insert, modify, remove. The retrieval face of the DML is the **query language**. In the field the two terms are used so interchangeably that the distinction is nearly ceremonial. Strictly, the query language is the retrieval portion only. DMLs divide by style. A **procedural DML** makes you say what you need and how to get it. A declarative — nonprocedural — DML makes you say only what you need. The engine finds the how. SQL is declarative. And this is the ladder again, wearing grammar. The what lives at the external and conceptual levels in your sentence. The how — which index, which path, which order — is an internal-level decision, made by the query processor, the engine component that Lesson 1.5 will open.',
  },
  {
    kind: 'table',
    caption: 'The DDL and the DML, censused side by side.',
    head: ['question', 'DDL — the defining role', 'DML — the manipulating role'],
    rows: [
      ['what it does', 'defines the schemas: relations, columns, constraints', 'works the data: retrieve, insert, modify, remove'],
      ['what it touches', 'the structure, at every level of the ladder', 'the instance — the values at a moment'],
      ['where the effect lands', 'the data dictionary, as metadata', 'the data files, as changed tuples'],
      ['a sample shape', 'create table instructor (ID, name, dept_name, salary)', 'select name, salary from payroll_view'],
      ['the contract it rides', 'a defined schema, stable for programs', 'the schema holds while the instance changes'],
    ],
  },
  {
    kind: 'para',
    text: 'Hold the two censuses together, because the examinations do. They love to mix the two languages and watch who notices. A line of DDL defines the ladder. A line of DML walks it. The create-table statement says what the logical whole is. select name, salary from payroll_view says what one window shows — and the engine, not you, descends to the records and the index to honor it. When chapter 3 teaches SQL properly, it will feel like one language doing two jobs. That is because it is one language doing two jobs. The census you learned here is the map you carry into it. The chapter’s remaining moves are two. First, the data-model census of Lesson 1.4 — the relational spine this book is built on, and the enhanced families beyond it. Second, the engine map of Lesson 1.5, where the storage manager, the query processor and the transaction manager are met by name.',
  },
  {
    kind: 'heading',
    text: 'Independence as insulation: one idea through the whole book',
  },
  {
    kind: 'para',
    text: 'Step back and read the lesson as one sentence. A database is one collection of interrelated data, described three times. Externally for each audience. Conceptually for the whole enterprise. Internally for the machine. Mappings sit between the descriptions and absorb change. So the machine can be re-tuned without rewriting the enterprise. And the enterprise can be redesigned without rewriting the screens. Independence, in this book, always means insulation. And insulation is always somebody’s mapping doing quiet regeneration work. That is the thread every later chapter hangs from. Indexing re-lays the internal level and owes the conceptual nothing. Normalization reshapes the conceptual level and leans on the view layer. The transaction machinery of the engine chapters lives below all three descriptions entirely.',
  },
  {
    kind: 'para',
    text: 'The opening chapter’s argument is now complete in outline. Files alone priced badly: redundancy, inconsistency, isolation. The database answer began with a contract — schema versus instance. It matured into an architecture: three levels, two mappings, two independences, one language with two roles. What remains of the opening chapter widens the frame rather than deepening it. Lesson 1.4 censuses the data-model families. Lesson 1.5 opens the engine itself. Keep the ladder in hand. Every one of those lessons is a rung on it.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The one-sentence chapter so far',
    text: 'A database is one collection of interrelated data, described externally for each user, conceptually for the enterprise and internally for the machine — with mappings between the descriptions that absorb change: the machine can be re-tuned without rewriting the enterprise, and the enterprise redesigned without rewriting the screens.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A database administrator reorganizes the way instructor records are laid out in the storage file. The administrator also adds a new index on ID. Nothing about the relation’s columns is touched. Which level of the architecture changed?',
        options: [
          'The external level — the views were rewritten',
          'The conceptual level — the logical whole was redesigned',
          'The internal level — the physical files changed',
          'All three levels — a change at one level must propagate to every level',
          'None — an index belongs to no schema at all',
        ],
        answer: 2,
        explain: 'The reorganization and the index live entirely at the internal level. Record layouts, storage files, indexes and access paths are the internal schema’s content. So option 2 is right. Option 0 fails because no view definition was touched — payroll_view and dept_view are exactly as they were. Option 1 fails because instructor still has its 4 columns. The logical whole is the same description as before. Option 3 fails on the architecture’s whole point: changes do not propagate upward. Preventing that propagation is precisely what the mappings are for. Option 4 fails because an index is very much part of a schema, namely the internal one. “Not in the conceptual schema” was being confused with “in no schema at all.”',
      },
      {
        q: 'Logical data independence is the guarantee that …',
        options: [
          'the external views survive changes in the conceptual schema',
          'the conceptual schema survives changes in the external views',
          'the internal schema survives changes in the conceptual schema',
          'the conceptual schema survives changes in the internal schema',
          'the external views survive changes in the internal schema',
        ],
        answer: 0,
        explain: 'The pinned definition: logical data independence means the conceptual schema changes without breaking the external views — so option 0 is right. Option 1 reverses the direction. Views are defined over the conceptual schema, so a change confined to the views has nothing below it to protect. Option 2 names a protection that does not exist. When the conceptual schema changes, the internal level follows — storage is re-laid — it is not shielded. Option 3 is the definition of physical data independence, the classic swap the MCQ trades on. Option 4 is true in practice, but only as the transitivity dividend of physical independence. The external views sit behind two shields. So it describes a consequence, not the definition being asked for.',
      },
      {
        q: 'A ticket arrives: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). Then reissue the views over the new shape. Which independence is exercised, and which layer absorbs the change?',
        options: [
          'Physical data independence — the internal layer absorbs it',
          'No independence applies — a recombination is a data change, not a schema change',
          'Physical data independence — the conceptual layer absorbs it',
          'Logical data independence — the view layer absorbs it',
          'Logical data independence — the internal layer absorbs it',
        ],
        answer: 3,
        explain: 'Recombination reshapes the conceptual schema — the logical whole now has 2 relations where there was 1. The views are reissued so the screens never notice. That is logical data independence, absorbed by the view layer: option 3. Option 0 misfiles a conceptual change as internal work. Internal changes are an index, an encoding, a reorganized file. Option 1 is wrong twice. A recombination is a schema change — the shape of what is stored has changed. And independences exist precisely to govern schema changes. Option 2 has the right label “physical” for the wrong event. Physical independence protects the conceptual schema from internal changes. Here the conceptual schema is the thing doing the changing. Option 4 names the independence correctly but the absorber wrongly. The internal level is re-laid as a consequence and absorbs nothing. The view layer is where the recombination is caught.',
      },
      {
        q: 'The statement create table instructor (ID, name, dept_name, salary) executes. Where does the effect of this DDL statement land?',
        options: [
          'In the data files, beside the existing tuples',
          'In the index on ID',
          'In an external view definition',
          'In the buffer, staged for the next query',
          'In the data dictionary, as metadata',
        ],
        answer: 4,
        explain: 'DDL output is definitions, not data — metadata, data about data. It is recorded in the data dictionary, the engine’s book of every definition, consulted before any data is read: option 4. Option 0 confuses the defining role with the manipulating role. The data files hold the instance — tuples that arrive later through the DML. Option 1 mistakes a consequence for the destination. An index on ID may later be built, but that is not where the definition lands. Option 2 gets the level wrong. Views are themselves definitions stored in the dictionary, and a table definition does not land in a view. Option 3’s buffer is a staging area for data pages moving between disk and memory — the wrong shelf entirely for a definition.',
      },
      {
        q: 'Which ticket belongs to the everyday census of data independence — the one a working administrator performs routinely?',
        options: [
          'A recombined relation, absorbed by redefined views',
          'A new index on instructor.ID, invisible to the conceptual schema',
          'A rewritten view definition over an unchanged conceptual schema',
          'A brand-new view granted to a department office',
          'A change to the payroll screen’s displayed columns',
        ],
        answer: 1,
        explain: 'The direction census: physical independence is the everyday one. Indexes are added, files reorganized and encodings swapped — all below the conceptual waterline. So option 1 is right. Option 0 is the rarer census entry. Recombining a relation reshapes the enterprise’s logical skeleton. It is deliberated, not routine. Option 2 is external housekeeping. Editing a view over an unchanged conceptual schema protects nothing below and changes nothing below. Option 3 is a new definition at the external level — a window granted, not a change absorbed by a mapping. Option 4 is application work at the screen. It sits above the external schema, and the architecture does not even classify it.',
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
            q: 'Walk the ladder for one lookup. The payroll screen must display the name and salary of one employee. Name the description consulted at each level. Say who performs each mapping. And identify what the engine chooses without telling anyone.',
            solution: [
              'Take the screen request: the name and salary of one employee. The request is written against payroll_view(name, salary) — the external description. And the screen has no words for files, indexes or record layouts.',
              'So, the engine consults the stored definition of payroll_view. It finds a projection of instructor(ID, name, dept_name, salary) — the conceptual description. This is the external-to-conceptual mapping, performed by the engine, not by the user.',
              'Now, the rewritten query descends to the internal description. The tuples of instructor live as records in a file with an index on ID beside them. The engine chooses a path — the index, or a scan of the file. That choice is internal-level business, reported to nobody above.',
              'Check the return trip. Bytes become tuples. The tuples are projected to the 2 columns of the view. The answer reaches the screen wearing view clothes — name and salary only.',
              'Hence the walk used three descriptions and two mappings. Every mapping was the engine’s work: the user described what was wanted, never how it was stored.',
            ],
            answer: 'The screen binds to a view (external); the view resolves onto the 4-column relation (conceptual); the relation resolves onto records and an index (internal); the engine performs both mappings and owns the path choice alone.',
            figures: [
              {
                caption: 'The ladder walk for this lookup: the query resolves through payroll_view and is rewritten over the 4-column instructor relation. An index path at the internal level answers it. The answer returns as view rows.',
                svg: db13LadderWalkSvg(),
              },
            ],
          },
          {
            q: 'A colleague inspects the system and reports: “a payroll screen, a payroll table, a payroll file — three databases.” Correct the census. How many databases are there? What are the three items? And at which levels do they live?',
            solution: [
              'Take the reported items one at a time: a screen, a table, a file. None of them is a database. A database is the collection of interrelated data itself, of which the firm keeps exactly 1.',
              'So, the three items are three descriptions of that one database, at the three census levels. The screen is served by a view — the external level. The table is a relation of the conceptual schema — the conceptual level. The file is a storage realization — the internal level.',
              'Now, count the mappings that connect them: 2 — the external-to-conceptual mapping and the conceptual-to-internal mapping. These mappings, not any copy of the data, are what make the three descriptions one system.',
              'Check against the architecture census: 3 levels, 2 mappings, 2 independences — and 1 database. The colleague counted descriptions and called each one a database.',
              'Hence the correction: 1 database, 3 descriptions, 2 mappings. The screen and the file never meet directly; the table is where they are introduced.',
            ],
            answer: 'One database; the three items are descriptions at the external, conceptual and internal levels; the levels are joined by 2 mappings.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ticket desk. Five tickets arrive on one database. (a) add a second index on ID. (b) reorganize the record file. (c) recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). (d) change the byte encoding of the records. (e) reissue the views over the new shape. Classify each ticket as physical or logical, and name the absorbing layer for each.',
            solution: [
              'Take the drill question for every ticket: which level changes, and which level must not notice?',
              'So, tickets (a), (b) and (d) change only the internal description — an index, a file organization and an encoding are internal-schema content. All three are physical. The conceptual-to-internal mapping is regenerated, and the conceptual schema never learns.',
              'Now, ticket (c) recombines instructor into 2 relations. The conceptual schema itself changes shape, so (c) is logical — the external views must be protected from breaking.',
              'Check ticket (e). Reissuing the views over the new shape is not a third independence. It is the absorption that logical independence costs — the view layer absorbs ticket (c) so the screens never learn.',
              'Hence the sort: (a), (b) and (d) are physical, absorbed below by the mapping. (c) is logical, absorbed above by the view layer, with (e) as the bill it pays.',
            ],
            answer: 'Physical: (a), (b), (d) — internal changes, conceptual protected. Logical: (c) — a conceptual change, external protected, absorbed by the view layer through (e).',
            figures: [
              {
                caption: 'The ticket desk: a, b and d land in the physical bin — internal changes with the conceptual protected. c lands in the logical bin — a conceptual recombination — with e as its view-layer absorption.',
                svg: db13ShieldSvg(),
              },
            ],
          },
          {
            q: 'The transitivity bill. An index on ID is dropped and rebuilt with a different structure. Show that the payroll screen is unaffected by walking the two shields, and count every definition that changes.',
            solution: [
              'Take the event precisely. The old index is dropped and a new one, differently structured, is built. Both acts are internal-level work. Nothing about the relation changes.',
              'So, the first shield — physical data independence — absorbs it. The conceptual schema instructor(ID, name, dept_name, salary) is untouched. The conceptual-to-internal mapping is regenerated to point at the new structure.',
              'Now, the second shield. The views payroll_view and dept_view are defined over the conceptual schema. And the conceptual schema did not change — so neither view definition owes a rewrite.',
              'Check the count of changed definitions: conceptual — 0; external — 0; changed mappings — 1, regenerated by the engine.',
              'Hence the payroll screen is unaffected twice over. Insulation composes, and the internal change never reaches the view. This is the transitivity dividend of the two independences.',
            ],
            answer: '0 conceptual definitions changed, 0 external definitions changed, 1 mapping regenerated — the screen never notices.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The view-recombination walk. The firm recombines instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). Walk the change up the ladder. What is redefined, what is regenerated, what never notices — and price the event in rewrites.',
            solution: [
              'Take the recombination. instructor becomes instructor_core and instructor_pay. The conceptual schema now has 2 relations where it had 1. The logical whole has changed shape.',
              'So, the 2 views over the old shape stop resolving as written. payroll_view must be reissued as the join of the 2 relations projected to (name, salary). dept_view becomes a projection of instructor_core.',
              'Now, the internal level follows as a consequence, not a cause. Storage is re-laid for 2 relations — records, paths and the index on ID regenerated. The conceptual-to-internal mapping is rebuilt.',
              'Check what never notices. The payroll screen still shows name and salary, with unchanged code and unchanged columns. The department screen likewise.',
              'Hence logical data independence held. Its price: 2 view definitions rewritten, 0 application screens rewritten. The recombination was absorbed by the view layer, exactly as the census promises.',
            ],
            answer: 'Redefined: the 2 views. Regenerated: the internal storage and its mapping. Untouched: the screens — 2 redefinitions, 0 rewrites.',
            figures: [
              {
                caption: 'The view-recombination walk: before — one relation with payroll_view above it. After — 2 relations, payroll_view redefined over their join, the screen unchanged. Logical data independence held.',
                svg: db13ViewRecombSvg(),
              },
            ],
          },
          {
            q: 'The language census, applied. Classify each statement as DDL or DML, and say where its effect lands. (a) create table instructor (ID, name, dept_name, salary). (b) select the names and salaries shown by payroll_view. (c) insert the new hire’s tuple — the fifth. (d) update one instructor’s salary. (e) delete a departed instructor’s tuple.',
            solution: [
              'Take the census question for each statement. Does it define structure — the DDL’s role? Or manipulate content — the DML’s role?',
              'So, statement (a), the create-table statement with its 4 columns, defines structure: DDL. Its output is metadata that lands in the data dictionary.',
              'Now, statements (b) through (e) all work the content. (b) retrieves, (c) inserts, (d) modifies, (e) deletes. Each is DML, and each effect lands in the data files as a changed instance.',
              'Check the instance census from Lesson 1.2: 4 tuples at t1, 5 at t2. The hire that statement (c) inserts is precisely the fifth row.',
              'Hence the count: 1 DDL statement whose effect is a definition, and 4 DML statements whose effects are tuples. Define versus manipulate — the whole census in five lines.',
            ],
            answer: 'DDL: (a) — metadata into the data dictionary. DML: (b), (c), (d), (e) — retrieve, insert, modify and delete against the instance.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson13: Lesson = {
  id: 'db-three-schema-data-independence',
  number: '1.3',
  title: 'The Three-Schema Architecture and Data Independence',
  concepts: [
    'the levels census: external views, conceptual whole, internal files',
    'logical data independence: the conceptual changes without breaking the external views',
    'physical data independence: the internal changes without breaking the conceptual',
    'the direction census: physical the everyday one, logical the rarer one',
    'the language census: DDL defines, DML manipulates',
    'the SQL preview named as chapter 3’s subject',
  ],
  objectives: [
    'walk the three-schema ladder level by level, naming what you meet at each step',
    'price each independence with its direction of change',
    'classify any change ticket as physical or logical',
    'split DDL from DML on a small command roster',
    'map the ladder onto a real system’s parts',
  ],
  prerequisites: [
    'db-schemas-instances-data-models',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks13a, ...blocks13b, ...blocks13c],
}
