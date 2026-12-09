import type { Block } from '../../../src/data/library/types'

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
    text: 'One database, three descriptions',
  },
  {
    kind: 'para',
    text: 'Lesson 1.1 priced the file problem on our own two-file firm: 6 employees, 12 rows spread across payroll.txt and benefits.txt, and 6 duplicated addresses, so that every move forced an update in $d = 2$ places and a single miss made the files disagree. Lesson 1.2 answered with a contract — the schema is the type, the instance is the values at a moment — and demonstrated it on one relation: instructor(ID, name, dept_name, salary), 4 columns, 4 rows at time t1 and 5 at t2 after a single hire, while the definition itself never moved. This lesson assembles those two results into the book’s central engineering picture. One database, it turns out, deserves three descriptions — and the architecture that holds them apart is the reason a database system is an engine and not a file cabinet.',
  },
  {
    kind: 'para',
    text: 'The picture is called the three-schema architecture. Its claim is quiet and enormous at once: a database can be described at three levels of abstraction — what one particular user sees, what the enterprise as a whole logically keeps, and how the bytes are physically laid out — and the three descriptions may be changed independently of one another. Not “eventually, with enough care,” but by design. The machinery that makes the claim true is a pair of mappings between adjacent levels, and the benefit the mappings buy — data independence — is the second half of this lesson. Every chapter that follows is, in one way or another, a story about a change at one level that the mappings refused to pass upward.',
  },
  {
    kind: 'para',
    text: 'Why should anyone want three descriptions of one thing? Because the three audiences of a database disagree about what the thing is. A payroll clerk wants two columns and no surprises; a database designer wants the whole enterprise in a small number of clean structures; a storage engineer wants records laid out so that no disk space is wasted and no lookup is slow. In the two-file world there was exactly one description — the record layout — and every audience was forced to read every other audience’s details, so every change made for one audience was visited on all of them. Three descriptions, properly insulated, un-weld those audiences. That un-welding is not comfort; it is the difference between a rewrite and a re-tune, and the difference is measured in programs that do not have to be opened again.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The book’s central engineering idea',
    text: 'One database, three descriptions — external, conceptual, internal — with mappings, not copies, placed between them. A change enters at one level, and the adjacent mapping absorbs it before it reaches the next level up. Everything else in this book — indexing, normalization, transactions, query processing — is a consequence of where those mappings sit.',
  },
  {
    kind: 'para',
    text: 'Return to our own firm and look for the three descriptions in its new life as a database user. The payroll office sees a screen of names and salaries — an external description, one window among several possible windows. The firm as a whole now keeps its data as one logical whole — the address stored once, exactly as Lesson 1.1 concluded it should be — and that whole, described without any storage detail, is the conceptual description. Somewhere below, the whole is physically realized: records in files, an index beside them for fast lookup — the internal description. The two-file firm failed because it lived in a one-level world; the architecture replaces that world with a ladder. To climb the ladder concretely — and this lesson climbs it constantly — we use the chapter’s standing relation, instructor, with two views open over it: a payroll view showing name and salary, and a department view showing name and dept_name.',
  },
  {
    kind: 'heading',
    text: 'The levels census: external, conceptual, internal',
  },
  {
    kind: 'para',
    text: 'The external level is the level of views. A view is a named description of part of the database — the window a particular user or office looks through — and a database typically keeps several of them open at once, one per audience. Our two running views are payroll_view(name, salary) and dept_view(name, dept_name): the payroll office sees exactly its two columns, the department office exactly its two, and neither ever names a table it should not. A view hides as well as shows — dept_view simply has no salary column in it, so the department office cannot ask about salaries at all. The external level is therefore a security boundary as much as a convenience. Views are defined over the conceptual database and never over the physical files; a screen that could name a file would be a bug, not a feature.',
  },
  {
    kind: 'para',
    text: 'The conceptual level is the logical whole — the database as the enterprise understands it, with every storage detail stripped away. It says what data is stored — instructor, with the attributes ID, name, dept_name and salary — and what relationships hold among the data, such as which department each instructor belongs to. It is the load-bearing description of the three: application programs are written against the conceptual schema, and Lesson 1.2’s schema-versus-instance contract lives exactly here — the schema is the conceptual shape, the instance is the 4 rows at t1 or the 5 at t2. A designer spends most of a project’s thinking at this level, and the later design chapters — normalization in particular — are about keeping this level honest.',
  },
  {
    kind: 'para',
    text: 'The internal level is the physical files: how the logical whole is actually realized in storage. A relation becomes records in a file — fields of fixed length, or separated by delimiters — with indexes beside the data to make retrieval fast, and access paths and allocation choices underneath. The internal schema is the description a storage engineer reads: where the records are, how they are encoded, which index exists on ID. This is cousin territory to the file-systems chapter of the Operating Systems book — chapter 7 there — which owns files, blocks and allocation in their own right; the internal level is the database’s account of the same ground, seen from the engine’s side of the boundary.',
  },
  {
    kind: 'figure',
    caption: 'The three-schema ladder. The external level holds the views — payroll_view and dept_view; the conceptual level holds the logical whole — instructor, 4 columns; the internal level holds the physical files — records and the index on ID. The violet band between external and conceptual is logical data independence; the band between conceptual and internal is physical data independence. In each gap, a change that rises from the level below is stopped at the band.',
    svg: db13SchemaLadderSvg(),
  },
  {
    kind: 'para',
    text: 'A naming note you will need for examinations. Our census calls the levels external, conceptual and internal — the classic names for the ladder. The reference literature often says view level, logical level and physical level instead, and the correspondence is exact: the view level is the external level, the logical level is the conceptual level, and the physical level is the internal level. You may also meet the older word subschema for a view-level schema — a schema describing one view rather than the whole. The ideas do not change when the labels do, but the labels do change between textbooks and between examination papers, and the safe habit is to hold both namings at once.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'three-schema architecture',
        def: 'the arrangement of one database’s descriptions into three insulated levels — external, conceptual, internal — with mappings between adjacent levels',
      },
      {
        term: 'external schema',
        def: 'the description kept at the external level: one or more views, each showing part of the conceptual database to a particular user or office; older usage calls it a subschema',
      },
      {
        term: 'view',
        def: 'a named description of part of the database as seen by one audience; a view hides as well as shows — dept_view has no salary column in it at all',
      },
      {
        term: 'conceptual schema',
        def: 'the description kept at the conceptual level: the logical whole — what data is stored and what relationships hold among it — with all storage detail stripped away; the description application programs are written against',
      },
      {
        term: 'internal schema',
        def: 'the description kept at the internal level: the physical realization — record layouts, encodings, files, indexes, access paths',
      },
      {
        term: 'mapping',
        def: 'the correspondence maintained between adjacent levels: the external-to-conceptual mapping and the conceptual-to-internal mapping; the machinery that absorbs changes',
      },
    ],
  },
  {
    kind: 'para',
    text: 'The census is easiest to believe by walking it once. Take one concrete request — the payroll screen must show one employee’s name and salary — and follow it down the ladder. At the external level it is a question about payroll_view(name, salary): two columns, one window. At the conceptual level those two columns live inside instructor(ID, name, dept_name, salary), and the request becomes a question about one tuple of a 4-column relation. At the internal level that tuple is a record in a file, found through the index on ID or found by scanning — the engine’s private choice. Illustration 1 makes the walk formal, and the algorithm block beneath it shows the engine’s own version of the same walk.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Walk the ladder — one salary lookup, three descriptions',
    steps: [
      'Take a payroll screen that must display one employee’s name and salary. The screen is bound to payroll_view(name, salary) — the external description — and it cannot name a file, an index or a record layout: those words are not in its vocabulary.',
      'So, the engine consults the stored definition of payroll_view and finds it is a projection of instructor(ID, name, dept_name, salary) — the conceptual description, 4 columns, the logical whole. The screen’s two columns have been located inside a relation.',
      'Now, the rewritten query reaches the internal description: the tuples of instructor live as records in a file, with an index on ID beside them. The engine chooses a path — the index, or a scan of the file — and the choice is the internal level’s private business.',
      'Check what never happened: nobody rewrote the screen, nobody edited the relation’s definition, and the path choice was never reported upward. Each level did its own work, and two mappings carried the request between them.',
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
        note: 'the query names payroll_view; nothing below is named yet',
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
    note: 'The walk is the architecture in motion: descriptions are consulted top-down, work is performed bottom-up, and every hop is a mapping the engine owns.',
  },
  {
    kind: 'para',
    text: 'Why exactly three levels, and not two, or five? Two levels — a user description welded to a storage description — is precisely the two-file world again: every physical reorganization would force a rewrite of every program, and every new user window would have to be cut into the one shared description. Five levels would multiply mappings without multiplying insulation: a fourth description squeezed between the conceptual and the internal would need two new mappings to earn the one absorption the existing mapping already provides. Three is the load-bearing minimum — enough to separate the three audiences that actually disagree, and few enough that every mapping has a job. The census that pins this lesson is therefore short: 3 levels, 2 mappings, 2 independences.',
  },
  {
    kind: 'para',
    text: 'Say plainly what sits between the levels, because the mappings are where the architecture earns its keep. The external-to-conceptual mapping says, for each view, which parts of the conceptual database the view shows and how: payroll_view is instructor projected to two of its four columns. The conceptual-to-internal mapping says, for each relation, where and how it is physically realized: instructor is these records, in this file, with this index on ID. Mappings are consulted downward whenever a question is asked, and regenerated whenever the level below changes. That regeneration is the entire mechanism of the next section’s two independences — an absorbed change is just a mapping quietly rebuilt.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The exam lens: levels and namings',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 syllabus lines name the ER model, relational algebra, SQL, normalization, transactions and concurrency control — and the three-schema architecture with its two data independences is a standing MCQ pair in exactly those papers. Expect both namings in the wild: external/conceptual/internal, and view/logical/physical. The trap arrives in the next section, and it is always the same trap: each independence is named for the level that changes, not for the level that is protected.',
  },
]
