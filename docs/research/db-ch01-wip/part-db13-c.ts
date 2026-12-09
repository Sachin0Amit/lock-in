import type { Block } from '../../../src/data/library/types'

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
    text: 'Ask a working database which independence it exercised this month, and the answer is almost always the same one. Physical data independence is the everyday census entry: a new index for a query that grew slow, a file reorganized after the data doubled, an encoding swapped to save space — internal work, invisible above the conceptual waterline, priced in machine hours and done without ceremony. Logical data independence is the rarer entry: a recombined relation, a relation merged with another, a redesign of the logical whole. These are deliberated, scheduled and tested — the enterprise’s skeleton does not move on a Tuesday afternoon. The census is not a value judgment; both independences are genuine protections. It is a frequency report, and the frequency has a reason.',
  },
  {
    kind: 'para',
    text: 'The reason is the asymmetry the last section priced. Storage exists to be revisited — that is what storage tuning is — so the internal level is built to change, and the mapping that absorbs its changes is machinery the engine runs without asking anyone. The conceptual schema exists to be a contract — the description applications are written against — so changing it changes the contract, and the only mercy the architecture offers is that the view layer can catch most of the blow before it reaches the screens. The reference literature says it plainly: traditionally, logical schemas were changed infrequently, if at all. The habit is not superstition; it is the load-bearing-wall argument wearing a work calendar.',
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
    text: 'Read the list as a classification drill, because that is how the examination will bill it to you. Every ticket is one question asked twice: which level changes, and which level must not notice? The index, the reorganization and the encoding change the internal description only — physical, absorbed below, the conceptual never learning. The recombination changes the conceptual description — logical, absorbed above by the view layer. And the last bullet is not a third independence at all: it is the bill the recombination owes, the redefinition the view layer performs so that the screens never learn. Five tickets, two bins, no residue — and notice that the drill never once needed to ask what the data was about.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE and NET drill, boxed',
    text: 'The standing MCQ pair is physical versus logical data independence, and the options are engineered from the trap: swapped directions, swapped absorbers, “protects the views” half-truths. Two questions settle any item: which level changes? which level must not notice? Internal changes with the conceptual protected is physical; conceptual changes with the external protected is logical. A third tell is the trigger vocabulary — index, file, encoding, organization point to physical; relation, recombine, merge, split, schema redesign point to logical.',
  },
  {
    kind: 'heading',
    text: 'The language census: DDL and DML',
  },
  {
    kind: 'para',
    text: 'A database described three times must be defined and worked, and the languages do the defining and the working. The census is short. The data-definition language — the DDL — carries the defining role: it specifies the database schema and further properties of the data, at every level of the ladder. The data-manipulation language — the DML — carries the working role: it retrieves, inserts, deletes and modifies the data as organized by the data model. In practice the two are not separate languages at all; they are two roles of one database language — SQL — which is the subject of chapter 3 of this book and the language you will actually write. The census in one line: DDL defines, DML manipulates, and both live in SQL.',
  },
  {
    kind: 'para',
    text: 'What the DDL says, and where it lands. A DDL statement specifies structure — create table instructor with the columns ID, name, dept_name and salary is our standing example, one statement, 4 columns — and it also carries the database’s rules: the domain a column may draw its values from, the requirement that a dept_name actually name an existing department. The output of a DDL statement is not rows; it is metadata — data about data — and it lands in the data dictionary, the engine’s book of every definition, which the system consults before it reads or modifies any data. The dictionary is where the three schemas live once they are defined: the conceptual schema, the internal schema and every external view are all entries in the engine’s own book. The DDL, in other words, is the language the ladder itself is written in.',
  },
  {
    kind: 'figure',
    caption: 'The language census. The DDL defines: its create-table statement for instructor, 4 columns, lands as metadata in the data dictionary. The DML manipulates: select, insert, update and delete work the instance — 4 tuples at t1, 5 at t2 as the hire arrives — while the schema holds. The footer names the census’s punchline: the two roles are parts of one language, SQL, which chapter 3 owns.',
    svg: db13LanguageCensusSvg(),
  },
  {
    kind: 'para',
    text: 'The DML’s verb set is the whole verb set of the data: retrieve, insert, modify, remove. The retrieval face of the DML is the query language — the two terms are used so interchangeably in the field that the distinction is nearly ceremonial, though strictly the query language is the retrieval portion only. DMLs divide by style. A procedural DML makes you say what you need and how to get it; a declarative — nonprocedural — DML makes you say only what you need, and the engine finds the how. SQL is declarative, and this is the ladder again wearing grammar: the what lives at the external and conceptual levels in your sentence, and the how — which index, which path, which order — is an internal-level decision made by the query processor, the engine component that Lesson 1.5 will open.',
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
    text: 'Hold the two censuses together, because the examinations do. A line of DDL defines the ladder; a line of DML walks it. The create-table statement says what the logical whole is; select name, salary from payroll_view says what one window shows, and the engine — not you — descends to the records and the index to honor it. When chapter 3 teaches SQL properly, it will feel like one language doing two jobs, because it is one language doing two jobs; the census learned here is the map you carry into it. The chapter’s remaining moves are two: the data-model census of Lesson 1.4 — the relational spine this book is built on, and the enhanced families beyond it — and the engine map of Lesson 1.5, where the storage manager, the query processor and the transaction manager are met by name.',
  },
  {
    kind: 'heading',
    text: 'Independence as insulation: the through-line',
  },
  {
    kind: 'para',
    text: 'Step back and read the lesson as one sentence. A database is one collection of interrelated data, described three times — externally for each audience, conceptually for the whole enterprise, internally for the machine — with mappings between the descriptions that absorb change, so that the machine can be re-tuned without rewriting the enterprise, and the enterprise can be redesigned without rewriting the screens. Independence, in this book, always means insulation, and insulation is always somebody’s mapping doing quiet regeneration work. That is the through-line every later chapter hangs from: indexing re-lays the internal level and owes the conceptual nothing; normalization reshapes the conceptual level and leans on the view layer; the transaction machinery of the engine chapters lives below all three descriptions entirely.',
  },
  {
    kind: 'para',
    text: 'The opening chapter’s argument is now complete in outline. Files alone priced badly: redundancy, inconsistency, isolation. The database answer began with a contract — schema versus instance — and matured into an architecture: three levels, two mappings, two independences, one language with two roles. What remains of the opening chapter widens the frame rather than deepening it — Lesson 1.4 censuses the data-model families, and Lesson 1.5 opens the engine itself. Keep the ladder in hand; every one of those lessons is a rung on it.',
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
        q: 'A database administrator reorganizes the way instructor records are laid out in the storage file and adds a new index on ID, touching nothing about the relation’s columns. Which level of the architecture changed?',
        options: [
          'The external level — the views were rewritten',
          'The conceptual level — the logical whole was redesigned',
          'The internal level — the physical files changed',
          'All three levels — a change at one level must propagate to every level',
          'None — an index belongs to no schema at all',
        ],
        answer: 2,
        explain: 'The reorganization and the index live entirely at the internal level: record layouts, storage files, indexes and access paths are the internal schema’s content, so option 2 is right. Option 0 fails because no view definition was touched — payroll_view and dept_view are exactly as they were. Option 1 fails because instructor still has its 4 columns; the logical whole is the same description as before. Option 3 fails on the architecture’s whole point: changes do not propagate upward — preventing that propagation is precisely what the mappings are for. Option 4 fails because an index is very much part of a schema, namely the internal one; “not in the conceptual schema” was being confused with “in no schema at all.”',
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
        explain: 'The pinned definition: logical data independence means the conceptual schema changes without breaking the external views — so option 0 is right. Option 1 reverses the direction: views are defined over the conceptual schema, so a change confined to the views has nothing below it to protect. Option 2 names a protection that does not exist; when the conceptual schema changes, the internal level follows — storage is re-laid — it is not shielded. Option 3 is the definition of physical data independence, the classic swap the MCQ trades on. Option 4 is true in practice but only as the transitivity dividend of physical independence — the external views sit behind two shields — so it describes a consequence, not the definition being asked for.',
      },
      {
        q: 'A ticket arrives: recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary), and reissue the views over the new shape. Which independence is exercised, and which layer absorbs the change?',
        options: [
          'Physical data independence — the internal layer absorbs it',
          'No independence applies — a recombination is a data change, not a schema change',
          'Physical data independence — the conceptual layer absorbs it',
          'Logical data independence — the view layer absorbs it',
          'Logical data independence — the internal layer absorbs it',
        ],
        answer: 3,
        explain: 'Recombination reshapes the conceptual schema — the logical whole now has 2 relations where there was 1 — and the views are reissued so the screens never notice: logical data independence, absorbed by the view layer, which is option 3. Option 0 misfiles a conceptual change as internal work; internal changes are an index, an encoding, a reorganized file. Option 1 is wrong twice: a recombination is a schema change — the shape of what is stored has changed — and independences exist precisely to govern schema changes. Option 2 has the right label “physical” for the wrong event: physical independence protects the conceptual schema from internal changes, and here the conceptual schema is the thing doing the changing. Option 4 names the independence correctly but the absorber wrongly — the internal level is re-laid as a consequence and absorbs nothing; the view layer is where the recombination is caught.',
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
        explain: 'DDL output is definitions, not data — metadata, data about data — recorded in the data dictionary, the engine’s book of every definition consulted before any data is read: option 4. Option 0 confuses the defining role with the manipulating role; the data files hold the instance, tuples that arrive later through the DML. Option 1 mistakes a consequence for the destination — an index on ID may later be built, but that is not where the definition lands. Option 2 gets the level wrong: views are themselves definitions stored in the dictionary, and a table definition does not land in a view. Option 3’s buffer is a staging area for data pages moving between disk and memory — the wrong shelf entirely for a definition.',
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
        explain: 'The direction census: physical independence is the everyday one — indexes are added, files reorganized and encodings swapped, all below the conceptual waterline — so option 1 is right. Option 0 is the rarer census entry: recombining a relation reshapes the enterprise’s logical skeleton and is deliberated, not routine. Option 2 is external housekeeping — editing a view over an unchanged conceptual schema protects nothing below and changes nothing below. Option 3 is a new definition at the external level — a window granted, not a change absorbed by a mapping. Option 4 is application work at the screen; it sits above the external schema and the architecture does not even classify it.',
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
            q: 'Walk the ladder for one lookup. The payroll screen must display the name and salary of one employee. Name the description consulted at each level, say who performs each mapping, and identify what the engine chooses without telling anyone.',
            solution: [
              'Take the screen request: the name and salary of one employee. The request is written against payroll_view(name, salary) — the external description — and the screen has no words for files, indexes or record layouts.',
              'So, the engine consults the stored definition of payroll_view and finds it is a projection of instructor(ID, name, dept_name, salary) — the conceptual description. This is the external-to-conceptual mapping, performed by the engine, not by the user.',
              'Now, the rewritten query descends to the internal description: the tuples of instructor live as records in a file with an index on ID beside them. The engine chooses a path — the index, or a scan of the file — and that choice is internal-level business, reported to nobody above.',
              'Check the return trip: bytes become tuples, the tuples are projected to the 2 columns of the view, and the answer reaches the screen wearing view clothes — name and salary only.',
              'Hence the walk used three descriptions and two mappings, and every mapping was the engine’s work: the user described what was wanted, never how it was stored.',
            ],
            answer: 'The screen binds to a view (external); the view resolves onto the 4-column relation (conceptual); the relation resolves onto records and an index (internal); the engine performs both mappings and owns the path choice alone.',
            figures: [
              {
                caption: 'The ladder walk for this lookup: the query resolves through payroll_view, is rewritten over the 4-column instructor relation, and is answered by an index path at the internal level; the answer returns as view rows.',
                svg: db13LadderWalkSvg(),
              },
            ],
          },
          {
            q: 'A colleague inspects the system and reports: “a payroll screen, a payroll table, a payroll file — three databases.” Correct the census: how many databases are there, what are the three items, and at which levels do they live?',
            solution: [
              'Take the reported items one at a time: a screen, a table, a file. None of them is a database; a database is the collection of interrelated data itself, of which the firm keeps exactly 1.',
              'So, the three items are three descriptions of that one database, at the three census levels: the screen is served by a view — the external level; the table is a relation of the conceptual schema — the conceptual level; the file is a storage realization — the internal level.',
              'Now, count the mappings that connect them: 2 — the external-to-conceptual mapping and the conceptual-to-internal mapping. These mappings, not any copy of the data, are what make the three descriptions one system.',
              'Check against the architecture census: 3 levels, 2 mappings, 2 independences — and 1 database. The colleague counted descriptions and called each one a database.',
              'Hence the correction: 1 database, 3 descriptions, 2 mappings — the screen and the file never meet directly; the table is where they are introduced.',
            ],
            answer: 'One database; the three items are descriptions at the external, conceptual and internal levels; the levels are joined by 2 mappings.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ticket desk. Five tickets arrive on one database: (a) add a second index on ID; (b) reorganize the record file; (c) recombine instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary); (d) change the byte encoding of the records; (e) reissue the views over the new shape. Classify each ticket as physical or logical, and name the absorbing layer for each.',
            solution: [
              'Take the drill question for every ticket: which level changes, and which level must not notice?',
              'So, tickets (a), (b) and (d) change only the internal description — an index, a file organization and an encoding are internal-schema content — so all three are physical: the conceptual-to-internal mapping is regenerated, and the conceptual schema never learns.',
              'Now, ticket (c) recombines instructor into 2 relations: the conceptual schema itself changes shape, so (c) is logical — the external views must be protected from breaking.',
              'Check ticket (e): reissuing the views over the new shape is not a third independence; it is the absorption that logical independence costs — the view layer absorbs ticket (c) so the screens never learn.',
              'Hence the sort: (a), (b) and (d) are physical, absorbed below by the mapping; (c) is logical, absorbed above by the view layer, with (e) as the bill it pays.',
            ],
            answer: 'Physical: (a), (b), (d) — internal changes, conceptual protected. Logical: (c) — a conceptual change, external protected, absorbed by the view layer through (e).',
            figures: [
              {
                caption: 'The ticket desk: a, b and d land in the physical bin — internal changes with the conceptual protected; c lands in the logical bin — a conceptual recombination — with e as its view-layer absorption.',
                svg: db13ShieldSvg(),
              },
            ],
          },
          {
            q: 'The transitivity bill. An index on ID is dropped and rebuilt with a different structure. Show that the payroll screen is unaffected by walking the two shields, and count every definition that changes.',
            solution: [
              'Take the event precisely: the old index is dropped and a new one, differently structured, is built. Both acts are internal-level work; nothing about the relation changes.',
              'So, the first shield — physical data independence — absorbs it: the conceptual schema instructor(ID, name, dept_name, salary) is untouched, and the conceptual-to-internal mapping is regenerated to point at the new structure.',
              'Now, the second shield: the views payroll_view and dept_view are defined over the conceptual schema, and the conceptual schema did not change — so neither view definition owes a rewrite.',
              'Check the count of changed definitions: conceptual — 0; external — 0; changed mappings — 1, regenerated by the engine.',
              'Hence the payroll screen is unaffected twice over: insulation composes, and the internal change never reaches the view. This is the transitivity dividend of the two independences.',
            ],
            answer: '0 conceptual definitions changed, 0 external definitions changed, 1 mapping regenerated — the screen never notices.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The view-recombination walk. The firm recombines instructor into instructor_core(ID, name, dept_name) and instructor_pay(ID, salary). Walk the change up the ladder: what is redefined, what is regenerated, what never notices — and price the event in rewrites.',
            solution: [
              'Take the recombination: instructor becomes instructor_core and instructor_pay — the conceptual schema now has 2 relations where it had 1, and the logical whole has changed shape.',
              'So, the 2 views over the old shape stop resolving as written: payroll_view must be reissued as the join of the 2 relations projected to (name, salary), and dept_view as a projection of instructor_core.',
              'Now, the internal level follows as a consequence, not a cause: storage is re-laid for 2 relations — records, paths and the index on ID regenerated — and the conceptual-to-internal mapping is rebuilt.',
              'Check what never notices: the payroll screen still shows name and salary, with unchanged code and unchanged columns; the department screen likewise.',
              'Hence logical data independence held, and its price: 2 view definitions rewritten, 0 application screens rewritten — the recombination was absorbed by the view layer, exactly as the census promises.',
            ],
            answer: 'Redefined: the 2 views. Regenerated: the internal storage and its mapping. Untouched: the screens — 2 redefinitions, 0 rewrites.',
            figures: [
              {
                caption: 'The view-recombination walk: before — one relation with payroll_view above it; after — 2 relations, payroll_view redefined over their join, the screen unchanged; logical data independence held.',
                svg: db13ViewRecombSvg(),
              },
            ],
          },
          {
            q: 'The language census, applied. Classify each statement as DDL or DML, and say where its effect lands: (a) create table instructor (ID, name, dept_name, salary); (b) select the names and salaries shown by payroll_view; (c) insert the new hire’s tuple — the fifth; (d) update one instructor’s salary; (e) delete a departed instructor’s tuple.',
            solution: [
              'Take the census question for each statement: does it define structure — the DDL’s role — or manipulate content — the DML’s role?',
              'So, statement (a), the create-table statement with its 4 columns, defines structure: DDL, and its output is metadata that lands in the data dictionary.',
              'Now, statements (b) through (e) all work the content — (b) retrieves, (c) inserts, (d) modifies, (e) deletes: each is DML, and each effect lands in the data files as a changed instance.',
              'Check the instance census from Lesson 1.2: 4 tuples at t1, 5 at t2 — the hire that statement (c) inserts is precisely the fifth row.',
              'Hence the count: 1 DDL statement whose effect is a definition, and 4 DML statements whose effects are tuples — define versus manipulate, the whole census in five lines.',
            ],
            answer: 'DDL: (a) — metadata into the data dictionary. DML: (b), (c), (d), (e) — retrieve, insert, modify and delete against the instance.',
          },
        ],
      },
    ],
  },
]
