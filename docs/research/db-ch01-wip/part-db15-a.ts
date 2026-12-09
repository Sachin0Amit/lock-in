import type { Block } from '../../../src/data/library/types'

function db15EngineMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, anchor: string, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const head = (x: number, y: number, w: number, fill: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="24" rx="8" fill="${fill}"/><rect x="${x}" y="${y + 12}" width="${w}" height="12" fill="${fill}"/>`
  const arrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, mk: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="1.5" marker-end="url(#${mk})"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 920 570" role="img" aria-label="The engine map: users and applications feed the query processor, whose DML compiler, query optimizer and query interpreter pass work to the storage manager, whose file manager, buffer manager, authorization and integrity manager and DDL interpreter own the disk storage of data files, the data dictionary and the indices; DDL statements take a side door into the storage manager, and the transaction manager, holding concurrency control, recovery and the deadlock echo, watches the whole walk.">`
  )
  g.push(
    `<defs><marker id="db15amA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15amB" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker></defs>`
  )
  g.push(mid(460, 30, 14, '#1e293b', 700, 'The engine map — three components over one disk'))
  g.push(card(130, 46, 660, 54, '#94a3b8', 1))
  g.push(mid(460, 68, 13, '#1e293b', 700, 'users and applications'))
  g.push(mid(460, 88, 12, '#64748b', 400, 'application programs · query tools · administration tools'))
  g.push(arrow(400, 100, 400, 132, '#334155', 'db15amA'))
  g.push(side(412, 120, 'start', 12, '#64748b', 'queries and DML statements'))
  g.push(
    `<path d="M 132 100 L 132 256 L 148 288" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15amB)"/>`
  )
  g.push(side(126, 200, 'end', 12, '#64748b', 'DDL statements'))
  g.push(card(150, 140, 470, 96, '#2563eb', 1.5))
  g.push(head(150, 140, 470, '#2563eb'))
  g.push(mid(385, 157, 13, '#ffffff', 700, 'query processor — 3 sub-components'))
  g.push(cell(168, 178, 128, 30))
  g.push(mid(232, 197, 12, '#334155', 400, 'DML compiler'))
  g.push(arrow(298, 193, 312, 193, '#d97706', 'db15amB'))
  g.push(cell(318, 178, 142, 30))
  g.push(mid(389, 197, 12, '#334155', 400, 'query optimizer'))
  g.push(arrow(460, 193, 474, 193, '#d97706', 'db15amB'))
  g.push(cell(482, 178, 128, 30))
  g.push(mid(546, 197, 12, '#334155', 400, 'query interpreter'))
  g.push(mid(385, 226, 12, '#64748b', 400, 'one statement in — the lowest-cost plan out'))
  g.push(card(150, 292, 470, 150, '#2563eb', 1.5))
  g.push(head(150, 292, 470, '#2563eb'))
  g.push(mid(385, 309, 13, '#ffffff', 700, 'storage manager — 4 sub-components'))
  g.push(cell(166, 322, 216, 36))
  g.push(mid(274, 344, 12, '#334155', 400, 'file manager'))
  g.push(cell(392, 322, 216, 36))
  g.push(mid(500, 344, 12, '#334155', 400, 'buffer manager'))
  g.push(cell(166, 364, 216, 44))
  g.push(mid(274, 383, 12, '#334155', 400, 'authorization and'))
  g.push(mid(274, 400, 12, '#334155', 400, 'integrity manager'))
  g.push(cell(392, 364, 216, 44))
  g.push(mid(500, 390, 12, '#334155', 400, 'DDL interpreter'))
  g.push(mid(385, 430, 12, '#64748b', 400, 'the interface between the disk’s raw data and every caller'))
  g.push(card(660, 140, 180, 250, '#059669', 1.5))
  g.push(head(660, 140, 180, '#059669'))
  g.push(mid(750, 157, 12, '#ffffff', 700, 'transaction manager'))
  g.push(cell(676, 176, 148, 30))
  g.push(mid(750, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(676, 214, 148, 30))
  g.push(mid(750, 233, 12, '#334155', 400, 'recovery'))
  g.push(cell(676, 252, 148, 30))
  g.push(mid(750, 271, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(750, 312, 12, '#64748b', 400, 'watches the whole walk'))
  g.push(mid(750, 330, 12, '#64748b', 400, 'from compile to disk'))
  g.push(
    `<line x1="660" y1="170" x2="620" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="170" r="3" fill="#d97706"/><circle cx="620" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<line x1="660" y1="350" x2="620" y2="350" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="660" cy="350" r="3" fill="#d97706"/><circle cx="620" cy="350" r="3" fill="#d97706"/>`
  )
  g.push(card(150, 470, 690, 64, '#94a3b8', 1))
  g.push(mid(495, 496, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(495, 518, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(arrow(300, 442, 300, 462, '#334155', 'db15amA'))
  g.push(side(312, 458, 'start', 12, '#64748b', 'low-level file commands'))
  g.push(arrow(560, 466, 560, 444, '#334155', 'db15amA'))
  g.push(side(572, 458, 'start', 12, '#64748b', 'data pages'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15a: Block[] = [
  {
    kind: 'heading',
    text: 'The Contract Needs a Machine',
  },
  {
    kind: 'para',
    text: 'This chapter has spent four lessons writing promises, and it is time to meet the machine that keeps them. Lesson 1.1 priced the file problem on our own two-file payroll: a firm of 6 employees, a payroll.txt of 6 rows and a benefits.txt of 6 rows — 12 rows in all — with the address column riding both files as 6 duplicated values. When an employee moved, one update had to land in 2 copies, and the duplication census made the arithmetic unforgiving: at $d = 2$ every update touches 2 copies, at $d = 3$ it touches 3, and a single missed copy leaves the files disagreeing. Lesson 1.2 then split the schema from the instance — the instructor relation with its 4 columns, holding 4 rows at one moment and 5 after one hire — and censused the data-model families, with the relational model as the spine. Lesson 1.3 walked the three-schema ladder and banked its two independences, and Lesson 1.4 named the five enhanced families beyond the tables. Each lesson closed with a contract: one fact stored once, views that survive change, and a logical level that survives re-wiring underneath.',
  },
  {
    kind: 'para',
    text: 'A contract, however, is only as strong as its enforcement, and none of those contracts enforces itself. Who refuses the write that would park a salary value in a name column? Who turns a one-line declarative request into exactly the right sequence of file reads — and re-plans it overnight when a new index appears? Who guarantees that a change which must touch 2 records either touches both or touches neither, when the power fails between them? Answering that the database system does all of this is true and useless, as useless as being told that a city has a government without being told its departments. What an examiner asks for, and what a repair engineer needs, is the parts list: the census of components a real system owns, each with a name, a duty and a boundary. That census is this lesson’s whole subject.',
  },
  {
    kind: 'para',
    text: 'Two definitions before the count. A database-management system is a collection of interrelated data — the database — together with a set of programs that access and guard that data; the data side has had its census already, in the model families of Lessons 1.2 and 1.4. The program side is what we census now, under a working name that will follow us to the last chapter of this book: the database engine, the machine that sits between every caller and the disk and turns the chapter’s contracts into daily behaviour. A database system is partitioned into modules, each module owning one responsibility, and the top-level census — stable across systems, textbooks and decades — counts exactly 3 components.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The engine census',
    text: 'A database engine is censused into 3 components. The storage manager owns the raw data on disk and every translation between statements and file-system commands. The query processor turns declarative statements into efficient plans and runs them. The transaction manager wraps units of work so they are all-or-none, free of interference, and recoverable after failure. Every module you will ever meet in a real system is a descendant of one of these 3.',
  },
  {
    kind: 'para',
    text: 'Why three, and not thirty? Because every question you can ask about a piece of the engine sorts into one of three bins. Where does the data live, and how does it move? — that is the storage question. What must be done with this statement? — the query-processing question. Is this work safe — atomic, conflict-free, recoverable? — the transaction question. The bins are few because the questions are fundamental, and they are stable for the same reason: no fourth question has survived. When a new duty appears, the field files it under one of the three rather than minting a fourth component, and the sub-censuses in the next section are exactly that filing at work.',
  },
  {
    kind: 'para',
    text: 'The examination lens deserves naming on the first page of the lesson, because this is one of the densest identification sets in the syllabus. The GATE CSE Section 9 and UGC NET Unit 4 ledger for this book names the ER model, relational algebra, SQL, normalization, transactions and concurrency control — and the last two names are precisely this lesson’s ground, while the third is previewed here as the query processor’s incoming voice. The repeated question shape is the component-to-function match: given a one-line duty, name the owning component; given a component, recite its duties and count its sub-census. Every paragraph below is a row in that table, so read it the way you will be tested on it.',
  },
  {
    kind: 'list',
    items: [
      'One fact stored once — the redundancy Lesson 1.1 priced becomes the storage manager’s normalization brief, and the two-file disagreement becomes the transaction manager’s atomicity brief.',
      'Views that survive change — the two independences of Lesson 1.3 are delivered by the query processor, which re-plans around whatever the physical level now looks like.',
      'Declare what, not how — the nonprocedural bargain is honoured by the query processor’s compiler and optimizer, which supply the how on the caller’s behalf.',
      'All-or-none units — the crash that lands between 2 writes is the transaction manager’s patient, treated by its recovery sub-census.',
    ],
  },
  {
    kind: 'para',
    text: 'To keep the census honest, this lesson audits it with two running witnesses rather than admiring it in the abstract. The first witness is one query — select name from instructor — a single declarative line that must be compiled, costed, executed and answered before the caller sees anything. The second is one bad afternoon: a machine that dies between the two halves of an update, because a census is only real when something has broken. Whenever a component is introduced below, ask immediately which witness it touches; the map at the end of this section assembles all the answers into one picture.',
  },
  {
    kind: 'heading',
    text: 'The Engine Census: Three Components over One Disk',
  },
  {
    kind: 'para',
    text: 'The storage manager is the component that provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system. Its three verbs are the ones you would guess — store, retrieve, update — but its hard problem is hiding the disk. The raw data sits in files provided by the operating system’s file manager, a cousin we met through the Operating Systems book’s chapter 7 on file systems, and the storage manager translates statements into low-level file-system commands so that no caller ever has to. It is also the census’s size-keeper, and the sizes explain its whole character: corporate databases commonly run from hundreds of gigabytes to terabytes of data — a gigabyte is roughly a thousand megabytes, more precisely 1024 of them, and a terabyte is roughly a thousand gigabytes — while the largest enterprises reach into the multi-petabyte range, a petabyte being 1024 terabytes.',
  },
  {
    kind: 'para',
    text: 'No main memory holds such a body of data, and main memory forgets everything in a crash, so the data lives on disk and moves into memory only as needed — and that movement is slow relative to the processor, which forces the engine to be structured, from its indices to its buffer, to minimize the number of trips. Solid-state disks are increasingly used for database storage for exactly this reason: faster than traditional disks, and correspondingly costlier, they shift the trade without removing it. The storage manager therefore owns the discipline of the gap — deciding what lives where, what comes up, and what stays on the disk — and its sub-census in the next section is largely a list of different ways to manage that gap.',
  },
  {
    kind: 'para',
    text: 'The query processor owns the declarative bargain. Lesson 1.3 let users work at the view level and promised physical data independence: the internal level may be reorganized — a new index added, a file re-laid-out — and the view user never notices. Somebody must notice, though, and that somebody is the query processor, the component that translates updates and queries written in a nonprocedural language at the logical level into an efficient sequence of operations at the physical level. The caller says what; the query processor decides how — which access path, in which order, with which algorithm — and it decides afresh for every statement, which is precisely why a physical reorganization can be invisible to everyone above it. The SQL language, whose full treatment is chapter 3’s subject, is the declarative voice this component listens to.',
  },
  {
    kind: 'para',
    text: 'The transaction manager owns correctness under pressure. Often several operations on the database form one logical unit of work — our payroll echo, one move that must edit 2 copies; or the classic transfer, which must debit one account and credit another — and the unit must happen in its entirety or not at all. That all-or-none requirement is atomicity. The unit must also carry a consistent database into a consistent database — consistency — and once it has succeeded, its effect must persist despite any later failure — durability. Because many users touch the shared data at once, concurrent units must also proceed without stepping on one another — the isolation question that concurrency control answers. Lesson 1.1 named these echoes honestly — atomicity, security, integrity — as the problems file-processing systems could not solve; this component is where the database answer lives.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the census is stable',
    text: 'Real products differ wildly — different file formats, different plan languages, different lock protocols — yet the 3-component census describes them all, because it is a census of duties, not of code. A duty that every system must discharge gets a census line of its own; a technique for discharging it does not. That is also the examiner’s rule: questions attach to duties, so learn the duty first and the product-specific name second.',
  },
  {
    kind: 'para',
    text: 'Three components, then — the storage manager under the data, the query processor over the statements, the transaction manager around the work — and one caution before the map: none of this says anything about machines. The census is functional, not physical. Whether the three components share one process or three machines is a separate census, the architecture census, which this lesson reaches after the sub-censuses; the map below deliberately declines to draw an address, and you should read it the way an examiner writes it — as a table of duties.',
  },
  {
    kind: 'figure',
    caption:
      'The engine map. Three components over one disk: the query processor (DML compiler → query optimizer → query interpreter) receives statements from users and applications, while DDL statements take the side door straight into the storage manager (file manager, buffer manager, authorization and integrity manager, DDL interpreter). The transaction manager (concurrency control, recovery, the deadlock echo) watches the whole walk, from compile to disk; below everything sits the disk storage of data files, the data dictionary and the indices.',
    svg: db15EngineMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the engine map like an examiner',
    steps: [
      'Take the top band first: users arrive through three doors — application programs, query tools, administration tools — and a statement entering any of them meets the same census. The map draws one engine because the census is one, however many callers knock.',
      'So, follow the pipeline inside the query processor: a DML statement is translated by the DML compiler, costed by the query optimizer among the alternative plans, and executed by the query interpreter — translate, choose, run, in exactly that order.',
      'Now, drop one level: the storage manager’s census holds 4 sub-components, and notice the dashed side door on the left — a DDL statement such as create table is a definition, not a query, so it skips the compiler entirely and goes to the DDL interpreter, which files it in the data dictionary.',
      'Check the right band last: the transaction manager’s 3 — concurrency control, recovery, the deadlock echo — stand beside the walk, connected to both other components, because their duty wraps every step from compile to disk rather than occupying one stage of it.',
      'Hence the recitation the examiner wants: 3 components; $4 + 3 + 3 = 10$ sub-components; one disk underneath, holding data files, the data dictionary and the indices; and every arrow on the map is a duty passing from one census line to the next.',
    ],
  },
  {
    kind: 'para',
    text: 'The map’s one honest omission is scale. It draws a single engine because a census of duties does not change when the duties are parallelized: modern engines pay heavy attention to parallel data storage and parallel query processing, and the largest systems run on whole clusters of machines, but a parallel query processor is still a query processor. Where data and processing spread across geographically separated machines, the census holds while the engineering deepens — and that scale-out story belongs, under this book’s no-duplication contract, to the Distributed Systems course and to the Big Data arc. Our job here is each component’s duty; their job is its geography.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database engine',
        def: 'the program side of a database-management system — the modules that store, retrieve, plan, execute and guard the data, censused at the top level as the storage manager, the query processor and the transaction manager.',
      },
      {
        term: 'storage manager',
        def: 'the component providing the interface between the low-level data stored in the database and the application programs and queries; it stores, retrieves and updates data, translating statements into low-level file-system commands.',
      },
      {
        term: 'query processor',
        def: 'the component that translates nonprocedural, logical-level statements into an efficient sequence of physical-level operations, and executes them.',
      },
      {
        term: 'transaction manager',
        def: 'the component that lets a collection of operations act as one logical unit of work — all-or-none, consistent, persistent and free of interference from concurrent units.',
      },
      {
        term: 'the declarative bargain',
        def: 'the trade at the heart of nonprocedural languages: the caller declares what is wanted and the engine supplies the how — a bargain only affordable if the engine owns a planner.',
      },
    ],
  },
]
