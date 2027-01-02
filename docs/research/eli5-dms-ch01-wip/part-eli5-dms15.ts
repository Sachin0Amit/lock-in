
// ---------------------------------------------------------------------------
// seat 15 part part-db15-a.ts
// ---------------------------------------------------------------------------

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
    text: 'The Promise Needs a Machine',
  },
  {
    kind: 'para',
    text: 'Four lessons have passed, and each one wrote a promise. Now meet the machine that keeps those promises. Let us remember them, one at a time. Lesson 1.1 counted the file problem on our own two-file payroll. A firm had 6 employees. There was a payroll.txt with 6 rows. There was a benefits.txt with 6 rows. That is 12 rows in all. The address column rode both files, so it was written 6 times — 6 duplicated values. When an employee moved house, one update had to land in 2 copies. The duplication census made the arithmetic unforgiving. At $d = 2$ every update touches 2 copies. At $d = 3$ it touches 3. Miss one copy, and the files disagree. Lesson 1.2 then split the schema from the instance. Remember the instructor relation: 4 columns, holding 4 rows at one moment and 5 after one hire. It also censused the data-model families, with the relational model as the spine. Lesson 1.3 walked the three-schema ladder and banked its two independences. Lesson 1.4 named the five enhanced families beyond the tables. Every lesson ended the same way — with a contract. One fact stored once. Views that survive change. A logical level that survives re-wiring underneath. Who keeps those promises? This lesson finds out.',
  },
  {
    kind: 'para',
    text: 'A contract, however, is only as strong as its enforcement, and none of those contracts enforces itself. So ask small questions. Who refuses the write that would park a salary value in a name column? Who turns a one-line declarative request into exactly the right sequence of file reads — and re-plans it overnight when a new index appears? Who guarantees that a change which must touch 2 records either touches both or touches neither, when the power fails between them? Saying “the database system does all of this” is true and useless. It is as useless as being told that a city has a government — and nothing more. Which department does what? What an examiner asks for, and what a repair engineer needs, is the parts list: the census of components a real system owns, each with a name, a duty and a boundary. That census is this lesson’s whole subject.',
  },
  {
    kind: 'para',
    text: 'Two definitions before the count. Definition one. A **database-management system** is a collection of interrelated data — the database — together with a set of programs that access and guard that data. The data side has had its census already, in the model families of Lessons 1.2 and 1.4. The program side is what we census now. We give it a working name that will follow us to the last chapter of this book: the **database engine**. The engine is the machine that sits between every caller and the disk, and it turns the chapter’s contracts into daily behaviour. Definition two. A database system is partitioned into modules, and each module owns one responsibility — one job of its very own. The top-level census counts exactly 3 components. That count is stable across systems, textbooks and decades.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'The engine census',
    text: 'A database engine is censused into 3 components. The **storage manager** owns the raw data on disk and every translation between statements and file-system commands. The **query processor** turns declarative statements into efficient plans and runs them. The **transaction manager** wraps units of work so they are all-or-none, free of interference, and recoverable after failure. In five-year-old words: one friend keeps everything on the shelf and fetches it back — that is the storage manager. One friend hears your wish and finds the fastest way to grant it — that is the query processor. One friend watches every job from start to finish, so a half-done job can never fool anybody — that is the transaction manager. Every module you will ever meet in a real system is a descendant of one of these 3.',
  },
  {
    kind: 'para',
    text: 'Why three, and not thirty? Think of three toy boxes. Every question you can ask about a piece of the engine drops into one of the three boxes. Where does the data live, and how does it move? That is the storage question. What must be done with this statement? That is the query-processing question. Is this work safe — atomic, conflict-free, recoverable? That is the transaction question. The boxes are few because the questions are fundamental, and they are stable for the same reason: no fourth question has survived. When a new duty appears, the field files it under one of the three, rather than minting a fourth component. The sub-censuses in the next section are exactly that filing at work.',
  },
  {
    kind: 'para',
    text: 'Now a word about the exam, and it belongs on the first page of the lesson, because this is one of the densest identification sets in the syllabus. The GATE CSE Section 9 and UGC NET Unit 4 ledger for this book names the ER model, relational algebra, SQL, normalization, transactions and concurrency control. The last two names are precisely this lesson’s ground. The third name, SQL, is previewed here as the query processor’s incoming voice. The repeated question shape is the component-to-function match. You are given a one-line duty, and you name the owning component. Or you are given a component, and you recite its duties and count its sub-census. Every paragraph below is a row in that table, so read it the way you will be tested on it.',
  },
  {
    kind: 'list',
    items: [
      'One fact stored once — the redundancy Lesson 1.1 priced becomes the storage manager’s normalization brief: store each fact once. And the two-file disagreement becomes the transaction manager’s atomicity brief.',
      'Views that survive change — the two independences of Lesson 1.3 are delivered by the query processor, which re-plans its work around whatever the physical level now looks like.',
      'Declare what, not how — the nonprocedural bargain is honoured by the query processor’s compiler and optimizer: you say what you want, and they supply the how on the caller’s behalf.',
      'All-or-none units — the crash that lands between 2 writes is the transaction manager’s patient, and its recovery sub-census is the doctor.',
    ],
  },
  {
    kind: 'para',
    text: 'To keep the census honest, this lesson audits it with two running witnesses, rather than admiring it in the abstract. Stories stick better than lists. The first witness is one query — select name from instructor — a single declarative line. It must be compiled, costed, executed and answered before the caller sees anything. The second witness is one bad afternoon: a machine that dies between the two halves of an update. A census is only real when something has broken. So here is your reading rule. Whenever a component is introduced below, ask right away: which witness does it touch? The map at the end of this section gathers all the answers into one picture.',
  },
  {
    kind: 'heading',
    text: 'The Engine Census: Three Components, One Disk',
  },
  {
    kind: 'para',
    text: 'Meet the first component — but start at home. Picture a huge library. You ask for a book. Somebody walks to the right shelf, pulls it, and hands it over. The database has that somebody. The storage manager is the component that provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system. Its three verbs are the ones you would guess — store, retrieve, update — but its hard problem is hiding the disk. The raw data sits in files provided by the operating system’s file manager, a cousin we met through the Operating Systems book’s chapter 7 on file systems. The storage manager translates statements into low-level file-system commands, so that no caller ever has to. It is also the census’s size-keeper, and the sizes explain its whole character. Corporate databases commonly run from hundreds of gigabytes to terabytes of data. A gigabyte is roughly a thousand megabytes — more precisely, 1024 of them. A terabyte is roughly a thousand gigabytes. The largest enterprises reach into the multi-petabyte range, a petabyte being 1024 terabytes. Nobody keeps that much on a desk. The disk does the keeping.',
  },
  {
    kind: 'para',
    text: 'No main memory can hold such a mountain of data. And main memory forgets everything in a crash — like a chalkboard wiped clean. So the data lives on disk, and it moves into memory only as needed. Here is the trouble: that movement is slow relative to the processor. Every trip costs time. So the whole engine is structured — from its indices to its buffer — to minimize the number of trips. Solid-state disks are increasingly used for database storage, for exactly this reason. They are faster than traditional disks, and correspondingly costlier. The trade shifts, but it is never removed. So the storage manager owns the discipline of the gap. What lives where? What comes up? What stays on the disk? Its sub-census in the next section is largely a list of different ways to manage that gap.',
  },
  {
    kind: 'para',
    text: 'The query processor owns the declarative bargain. Picture a restaurant. You say “one cheese sandwich, please”. You do not tell the kitchen which pan to use. The kitchen works out the how. Lesson 1.3 let users work at the view level and promised physical data independence: the internal level may be reorganized — a new index added, a file re-laid-out — and the view user never notices. But somebody must notice, and that somebody is the query processor, the component that translates updates and queries written in a nonprocedural language at the logical level into an efficient sequence of operations at the physical level. A nonprocedural language is one where you say what you want, not how to walk to it. The caller says what; the query processor decides how — which access path, in which order, with which algorithm. And it decides afresh for every statement, which is precisely why a physical reorganization can be invisible to everyone above it. The SQL language, whose full treatment is chapter 3’s subject, is the declarative voice this component listens to.',
  },
  {
    kind: 'para',
    text: 'The transaction manager owns correctness under pressure. Often several operations on the database form one logical unit of work. Our payroll echo is one: a single move that must edit 2 copies. The classic transfer is another: it must debit one account and credit another. The unit must happen in its entirety — or not at all. Think of a seesaw, not a staircase. That all-or-none requirement is **atomicity**. The unit must also carry a consistent database into a consistent database — that is **consistency**. And once it has succeeded, its effect must persist despite any later failure — that is **durability**. Because many users touch the shared data at once, concurrent units must also proceed without stepping on one another. That is the **isolation** question, and **concurrency control** is its answer. Lesson 1.1 named these echoes honestly — atomicity, security, integrity — as the problems file-processing systems could not solve. This component is where the database answer lives.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the census is stable',
    text: 'Real products differ wildly. Different file formats. Different plan languages. Different lock protocols. Yet the 3-component census describes them all, because it is a census of duties, not of code. A duty that every system must discharge gets a census line of its own. A technique for discharging it does not. That is also the examiner’s rule: questions attach to duties. So learn the duty first, and the product-specific name second.',
  },
  {
    kind: 'para',
    text: 'Three components, then — the storage manager under the data, the query processor over the statements, the transaction manager around the work — and one caution before the map: none of this says anything about machines. The census is functional, not physical. Do the three components share one process, or do they live on three machines? That is a separate census, the architecture census, and this lesson reaches it after the sub-censuses. The map below deliberately declines to draw an address. So read it the way an examiner writes it — as a table of duties.',
  },
  {
    kind: 'figure',
    caption:
      'The engine map. Three components over one disk. The query processor (DML compiler → query optimizer → query interpreter) receives statements from users and applications, while DDL statements take the side door straight into the storage manager (file manager, buffer manager, authorization and integrity manager, DDL interpreter). The transaction manager (concurrency control, recovery, the deadlock echo) watches the whole walk, from compile to disk. Below everything sits the disk storage of data files, the data dictionary and the indices.',
    svg: db15EngineMapSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Read the engine map like an examiner',
    steps: [
      'Take the top band first. Users arrive through three doors — application programs, query tools, administration tools — and a statement entering any of them meets the same census. The map draws one engine because the census is one, however many callers knock.',
      'So, follow the pipeline inside the query processor. A DML statement is translated by the DML compiler. It is costed by the query optimizer among the alternative plans. It is executed by the query interpreter. Translate, choose, run — in exactly that order.',
      'Now, drop one level. The storage manager’s census holds 4 sub-components. Notice the dashed side door on the left: a DDL statement such as create table is a definition, not a query. So it skips the compiler entirely and goes to the DDL interpreter, which files it in the data dictionary.',
      'Check the right band last. The transaction manager’s 3 — concurrency control, recovery, the deadlock echo — stand beside the walk, connected to both other components. Why beside, not inside? Because their duty wraps every step from compile to disk, rather than occupying one stage of it.',
      'Hence the recitation the examiner wants: 3 components. $4 + 3 + 3 = 10$ sub-components. One disk underneath, holding data files, the data dictionary and the indices. And every arrow on the map is a duty passing from one census line to the next.',
    ],
  },
  {
    kind: 'para',
    text: 'The map’s one honest omission is scale. It draws a single engine because a census of duties does not change when the duties are parallelized. Modern engines pay heavy attention to parallel data storage and parallel query processing, and the largest systems run on whole clusters of machines — but a parallel query processor is still a query processor. Where data and processing spread across geographically separated machines, the census holds while the engineering deepens. That scale-out story belongs, under this book’s no-duplication contract, to the Distributed Systems course and to the Big Data arc. Our job here is each component’s duty. Their job is its geography.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'database engine',
        def: 'the program side of a database-management system — the modules that store, retrieve, plan, execute and guard the data. Censused at the top level: the storage manager, the query processor and the transaction manager.',
      },
      {
        term: 'storage manager',
        def: 'the component providing the interface between the low-level data stored in the database and the application programs and queries. It stores, retrieves and updates data, translating statements into low-level file-system commands.',
      },
      {
        term: 'query processor',
        def: 'the component that translates nonprocedural, logical-level statements into an efficient sequence of physical-level operations — and executes them.',
      },
      {
        term: 'transaction manager',
        def: 'the component that lets a collection of operations act as one logical unit of work — all-or-none, consistent, persistent, and free of interference from concurrent units.',
      },
      {
        term: 'the declarative bargain',
        def: 'the trade at the heart of nonprocedural languages: the caller declares what is wanted, and the engine supplies the how. The bargain is only affordable if the engine owns a planner.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-db15-b.ts
// ---------------------------------------------------------------------------

function db15ArchitectureSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 940 540" role="img" aria-label="The architecture census in three columns: centralized, where one server machine holds the whole engine and users reach it directly; client and server two tiers, where the application lives at the client and calls the database server through query-language statements; and client and server three tiers, where a front-end browser with no direct database calls talks to an application server holding the business logic, which talks to the database system at the back end.">`
  )
  g.push(
    `<defs><marker id="db15bmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>`
  )
  g.push(mid(470, 28, 14, '#1e293b', 700, 'The architecture census — centralized · two-tier · three-tier'))
  g.push(`<rect x="24" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(168, 65, 13, '#ffffff', 700, 'centralized'))
  g.push(`<rect x="326" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(470, 65, 13, '#ffffff', 700, 'client/server — two tiers'))
  g.push(`<rect x="628" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(772, 65, 13, '#ffffff', 700, 'client/server — three tiers'))
  g.push(card(68, 92, 200, 50, '#94a3b8', 1))
  g.push(mid(168, 114, 13, '#334155', 700, 'users of every kind'))
  g.push(mid(168, 134, 12, '#64748b', 400, 'terminals in one room'))
  g.push(`<line x1="168" y1="142" x2="168" y2="184" stroke="#334155" stroke-width="1.5" marker-end="url(#db15bmA)"/>`)
  g.push(card(68, 190, 200, 130, '#2563eb', 1.5))
  g.push(mid(168, 214, 13, '#334155', 700, 'one server machine'))
  g.push(mid(168, 236, 12, '#64748b', 400, 'the whole engine lives here'))
  g.push(mid(168, 254, 12, '#64748b', 400, 'query processor +'))
  g.push(mid(168, 272, 12, '#64748b', 400, 'storage manager +'))
  g.push(mid(168, 290, 12, '#64748b', 400, 'transaction manager'))
  g.push(mid(168, 348, 12, '#64748b', 400, 'parallel CPUs on one box'))
  g.push(mid(168, 366, 12, '#64748b', 400, 'keep this same census'))
  g.push(mid(168, 384, 12, '#64748b', 400, 'shared memory, one room'))
  g.push(card(350, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(470, 114, 13, '#334155', 700, 'client machine'))
  g.push(mid(470, 136, 12, '#64748b', 400, 'the application lives here'))
  g.push(`<line x1="470" y1="148" x2="470" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(482, 176, 12, '#64748b', 'network'))
  g.push(card(350, 200, 240, 56, '#2563eb', 1.5))
  g.push(mid(470, 222, 13, '#334155', 700, 'database server'))
  g.push(mid(470, 244, 12, '#64748b', 400, 'the engine, called with queries'))
  g.push(mid(470, 292, 12, '#64748b', 400, 'the client holds the app'))
  g.push(mid(470, 310, 12, '#64748b', 400, 'and the business logic,'))
  g.push(mid(470, 328, 12, '#64748b', 400, 'calling the server through'))
  g.push(mid(470, 346, 12, '#64748b', 400, 'query-language statements'))
  g.push(card(652, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(772, 114, 13, '#334155', 700, 'the client: a front end'))
  g.push(mid(772, 136, 12, '#64748b', 400, 'no direct database calls'))
  g.push(`<line x1="772" y1="148" x2="772" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 176, 12, '#64748b', 'network'))
  g.push(card(652, 200, 240, 56, '#059669', 1.5))
  g.push(mid(772, 222, 13, '#334155', 700, 'application server'))
  g.push(mid(772, 244, 12, '#64748b', 400, 'the business logic lives here'))
  g.push(`<line x1="772" y1="256" x2="772" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 282, 12, '#64748b', 'network'))
  g.push(card(652, 304, 240, 56, '#2563eb', 1.5))
  g.push(mid(772, 326, 13, '#334155', 700, 'database system'))
  g.push(mid(772, 348, 12, '#64748b', 400, 'the engine at the back end'))
  g.push(mid(772, 396, 12, '#64748b', 400, 'browsers and mobile apps'))
  g.push(mid(772, 414, 12, '#64748b', 400, 'at the front; better security'))
  g.push(mid(772, 432, 12, '#64748b', 400, 'and better performance'))
  g.push(card(120, 464, 700, 48, '#94a3b8', 1))
  g.push(mid(470, 486, 12, '#334155', 400, 'whichever tier count a deployment chooses,'))
  g.push(mid(470, 504, 12, '#334155', 400, 'the census inside the engine stays the same 3 components'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15b: Block[] = [
  {
    kind: 'heading',
    text: 'The Sub-Censuses: Which Part Owns Which Duty',
  },
  {
    kind: 'para',
    text: 'The top census names three components; repair work needs the names under the names. Each component owns a **sub-census** — a list of sub-components, each again with one duty and one boundary. The examiner’s identification set lives one level down. Nobody is asked merely to recite the storage manager. But everybody is asked which sub-component allocates disk space. So open each of the three in turn, and keep the running witnesses from the last section at your elbow — the query select name from instructor, and the machine that dies between two writes. Every sub-component below is introduced by the witness it touches, because that is how duties are actually remembered.',
  },
  {
    kind: 'para',
    text: 'Sub-component 1 of 4. Start with the room itself: a warehouse needs somebody to decide where each crate stands. The file manager manages the allocation of space on disk storage and the data structures used to represent information stored on disk. Two of those structures deserve their first formal meeting here, because every later chapter leans on them. The **data files** store the database itself — the raw records, whatever their physical layout turns out to be. The **data dictionary** stores metadata: data about the structure of the database, and in particular the schema. That is why Lesson 1.2’s schema-instance contract has a storage address, and why a schema change is a dictionary write rather than a data-file rewrite. The dictionary is the engine’s own memory of what the data means. The query processor consults it. The authorization and integrity manager consults it. And the **DDL interpreter** — arriving below — writes it.',
  },
  {
    kind: 'para',
    text: 'Sub-component 2 of 4 — the census’s courier. The **buffer manager** is responsible for fetching data from disk into main memory, and deciding what data to cache in main memory. It is the critical sub-component of the storage side, for a plain reason: it is what enables the database to handle data sizes much larger than the size of main memory. How does it do that? Every page a query needs is sought in the buffer first. A hit is served at memory speed — quick as grabbing a toy from your own shelf. A miss becomes the file manager’s problem: read the disk, choose a victim page, evict, retry. The eviction policy is the daily weather of database tuning. And the whole office exists because of the census’s founding fact from the last section: the gap between the disk’s pace and the processor’s is where database performance lives or dies. The buffer manager is the toll-keeper of that gap, and a close cousin of the memory-management chapters you met in the Operating Systems book.',
  },
  {
    kind: 'para',
    text: 'Sub-component 3 of 4 — one sub-component with a double name and a double duty. The **authorization and integrity manager** tests for the satisfaction of integrity constraints and checks the authority of users to access data. This is where Lesson 1.1’s honest echoes finally get owners. The security echo says: not every user should see every datum. It is discharged here: a caller’s authority is checked before the access, not policed after it. The integrity echo says: stored values must satisfy certain consistency constraints. It is discharged here too. A constraint is declared once in the dictionary, and the engine enforces it on every write — instead of being re-coded into each of many application programs. That single move — from constraint-in-every-program to constraint-in-the-engine — is one of the quiet victories of the database idea, and it is priced in the exercises at this lesson’s end.',
  },
  {
    kind: 'para',
    text: 'Sub-component 4 of 4, and the quietest one. The **DDL interpreter** interprets DDL statements and records the definitions in the data dictionary. Watch what happens when the administrator issues create table instructor (ID, name, dept_name, salary). No data file is written. The interpreter files a definition — 4 attributes and their types — into the dictionary. In our census it sits under the storage manager, and the seating is argued rather than arbitrary. Its output is metadata, and metadata’s home is the dictionary, a storage-side structure. Other censuses — including several you will meet in the literature — seat the DDL interpreter up in the query processor, beside the compiler, on the argument that interpreting is interpreting. The disagreement is real but shallow: the duty is identical in every census. And duties, not addresses, are what examinations and repairs attach to.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Censuses vary — duties do not',
    text: 'Expect to meet the same sub-components under different roofs. Some references seat the DDL interpreter with the query processor. Some list the transaction manager among the storage side’s components, because its work lands on stored data. Our census promotes the transaction manager to the top level — its duties span both other components — and seats the DDL interpreter with the dictionary it writes. When a question names a census you did not grow up with, match the duty to the name. Then no seating can fool you.',
  },
  {
    kind: 'para',
    text: 'Now the query processor’s census — it counts three. The **DML compiler** translates DML statements in a query language into an **evaluation plan** consisting of low-level instructions that the execution side understands. What is an evaluation plan? It is the how that the caller declined to write — the recipe the kitchen wrote for itself. For our witness query — select name from instructor — the plan is a short sequence of physical steps. For a query joining several relations over a large instance, it is a long one. Compilation is where the declarative bargain is cashed. The statement’s meaning is fixed once, and every consequence of it — which structures to touch, in what order — becomes the engine’s to decide rather than the caller’s to know.',
  },
  {
    kind: 'para',
    text: 'A query can usually be translated into any of a number of alternative evaluation plans that all give the same result, and that fact founds the census’s second line: the **query optimizer**, which picks the lowest-cost evaluation plan from among the alternatives. Cost here is dominated by the physical census’s founding fact — data movement. So the optimizer’s arithmetic is mostly about trips to the disk. Which index to use? In which order to combine relations? How much memory may each step claim? The optimizer is the reason physical data independence is affordable. Plans are chosen per statement, so the engine can reorganize its physical level, let the optimizer re-cost the alternatives, and leave every caller none the wiser. It is also, historically, the organ that made the relational model viable — a claim the history echo at the lesson’s end will cash out.',
  },
  {
    kind: 'para',
    text: 'The **query interpreter** executes the low-level instructions generated by the DML compiler — that is our census’s naming. The literature also calls this line the query evaluation engine. Naming aside, the duty is single: run the chosen plan, step by step, calling into the storage manager for each page the plan needs. If the census has a hand-off point, this is it. The interpreter is the last sub-component that speaks the language of plans, and the first to speak the language of pages. Everything below it belongs to the storage side. Our first running witness passes through this hand-off in the exercises, one page request at a time.',
  },
  {
    kind: 'para',
    text: 'The transaction manager’s census counts three as well, and it opens with a definition the rest of this book stands on. A **transaction** is a collection of operations that performs a single logical function in a database application. The payroll move that must land in 2 files is one transaction. A transfer that must debit one account and credit another is another. Each transaction is a unit of both atomicity and consistency. If the database was consistent when the transaction started, it must be consistent when the transaction terminates successfully. And if it does not terminate, it must leave no trace at all. Each of the census’s three lines answers one way that promise can fail.',
  },
  {
    kind: 'para',
    text: 'First line: concurrency control. It owns the interactions among transactions executing at the same time. Here is the surprise worth savouring: two correct programs, interleaved, can produce a wrong database. That is the whole trouble with concurrency. So watch it happen to our instructor roster. The instance holds 4 rows. Two hires are processed at the same moment. Each program reads the count, adds one, and writes the result back. Run the interleave below and see what the roster says at the end.',
  },
  {
    kind: 'algorithm',
    title: 'The lost-hire interleave — two correct writers, one lost update',
    lines: [
      { code: 's1 · hire-1 reads the roster count: 4', note: 'right now the instance holds 4 rows' },
      { code: 's2 · hire-2 reads the roster count: 4', note: 'the second read races ahead of the first write' },
      { code: 's3 · hire-1 computes 4 + 1 and writes 5', note: 'correct — but only from its own snapshot' },
      { code: 's4 · hire-2 computes 4 + 1 and writes 5', note: 'overwrites the first result — one hire is lost' },
      { code: 's5 · the roster shows 5, but two hires landed — 6 is correct', note: 'the interleave lost an update that no single program would lose' },
    ],
    note: 'Read it the way the examiner does. Neither program is buggy in isolation — the interleave is the bug. So supervision of interleaves is an engine duty, not a caller duty. That is exactly the coordination that file-processing systems could not provide.',
  },
  {
    kind: 'para',
    text: 'So the roster ends showing 5 rows where 6 are owed. $4 + 2 = 6$, but the interleave only ever added one. It is the concurrency-control manager’s job to control the interaction among concurrent transactions so that the database remains consistent. How? By supervising the read-modify-write pattern. By making conflicting accesses wait, or proceed, in a disciplined order. Then two correct programs become one correct interleave. The property it protects is **isolation** — each transaction proceeds as if it were alone. The machinery it uses — locks and timestamps and their kin — fills the later chapter that owns this census line.',
  },
  {
    kind: 'para',
    text: 'Second line: recovery, the owner of failures. A failed transaction must have no effect on the state of the database: the recovery manager must detect the failure and restore the database to the state that existed before the transaction in question started executing. Our second witness — the crash between the debit and the credit, or between the first write of a move and its second — is this manager’s patient. The same manager guards the other edge of time. Once a transaction has committed, its effect must survive any later failure — that is durability. Between them, the recovery manager enforces both temporal ends of the all-or-none bargain: no trace if the unit fails, permanent trace once it succeeds.',
  },
  {
    kind: 'para',
    text: 'Third line: the deadlock echo — this book’s loudest cross-reference. Two transactions can each hold what the other waits for. Hire-1 locks the roster page and waits for the budget page. Meanwhile hire-2 locks the budget page and waits for the roster page. Neither can proceed: that is a deadlock. The theory of deadlocks — the conditions that must all hold, and the detection, prevention and avoidance strategies — is owned by the Operating Systems book’s chapters 4 and 5. This book echoes it rather than duplicating it: our transactions are the same citizens their processes are, waiting in the same circular way. When you meet deadlock handling again in the transactions chapter of this book, expect to reuse the OS diagnosis, priced in database currency.',
  },
  {
    kind: 'equation',
    latex: '4 + 3 + 3 = 10',
    note: 'The engine census’s arithmetic. 4 sub-components under the storage manager. 3 under the query processor. 3 under the transaction manager. That is 10 lines of duty in all. Learn the sum cold. Examiners love asking how many sub-components a census holds — and every wrong option will be a plausible permutation of these digits.',
  },
  {
    kind: 'table',
    caption: 'The engine census at a glance',
    head: ['Component', 'Sub-components in our census', 'The duty in one line'],
    rows: [
      [
        'storage manager',
        'file manager · buffer manager · authorization and integrity manager · DDL interpreter — 4',
        'the doorway between the disk’s raw data and every caller; statements become file-system commands',
      ],
      [
        'query processor',
        'DML compiler · query optimizer · query interpreter — 3',
        'turns a declarative statement into the lowest-cost efficient plan — then runs it',
      ],
      [
        'transaction manager',
        'concurrency control · recovery · the deadlock echo — 3',
        'all-or-none units, conflict-free interleaves, state restored after a failure',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The identification set the examiner draws from',
    text: 'GATE CSE Section 9 and UGC NET Unit 4 both mine this census. Transactions and concurrency control are named in the ledger, and the component-to-function match is a repeat MCQ shape. Drill it three ways. Duty to owning sub-component. Sub-component to parent component. Parent to sub-census count. Drill until $4 + 3 + 3 = 10$ is reflex rather than recall.',
  },
  {
    kind: 'heading',
    text: 'The Architecture Census: Where the Engine Lives',
  },
  {
    kind: 'para',
    text: 'A census of duties is one question; a census of addresses is another. The engine’s three components can share one machine, or split their work across several. And where they sit changes who holds what: the credentials, the business logic, the cost of a network round trip. The architecture census counts three arrangements. Its story — from one machine to three tiers — is roughly the history of enterprise computing in miniature. Keep one rule firmly in hand as you read it. The engine census above never changes. Only its address does.',
  },
  {
    kind: 'para',
    text: 'First arrangement: the **centralized** architecture runs the whole engine on one server machine. Users of every kind — application programs, query tools, administration tools — reach the one engine, and the one engine reaches one disk. Even where the server exploits parallel processing with multiple CPUs, the picture holds: in a shared-memory server all the CPUs access a common shared memory, so the machine is still one address holding one census. The centralized arrangement is not a museum piece. It is the default shape of most databases you will build in this book’s exercises. And it is the shape against which the tiered arrangements below are defined.',
  },
  {
    kind: 'para',
    text: 'Second arrangement: the **two-tier, client/server** architecture — the first split. The application resides at the client machine and invokes database system functionality at the server machine through query-language statements. So the client holds the program and its **business logic** — the rules of what to do under what conditions. The server holds the engine and the data. This was the earlier generation of database applications, and you still meet it wherever a professional’s desktop tool talks straight to a database; the analysts’ query tools in the exercises at this lesson’s end are exactly this shape. Its virtue is directness. Its vices are that every client must be trusted with the keys, and that rules shipped to a hundred clients are rules you can no longer change in one place.',
  },
  {
    kind: 'para',
    text: 'Third arrangement: the **three-tier** architecture — the modern arc, and the web pulled it into place. The client machine acts as merely a front end and contains no direct database calls: a web browser or a mobile application is the front end of nearly every database interaction in daily life. The front end communicates with an application server. The business logic — what actions to carry out under what conditions — is embedded in that application server rather than distributed across clients. And the application server, in turn, communicates with the database system to access data. The gains are structural. Better security, because the front end holds nothing worth stealing. Better performance, because the logic and its scaling live in one place you can tune. When you check a result, post a form, or read a feed, you are walking this census — front end, application server, database system. That walk is the point of Illustration 2.',
  },
  {
    kind: 'list',
    items: [
      'centralized — one machine holds the engine and the data, and users of every kind reach the one address.',
      'two-tier — the application and its business logic live at the client, and the engine serves it through query-language statements across a network.',
      'three-tier — a thin front end with no database calls, an application server holding the business logic, and the database system waiting at the back end.',
    ],
  },
  {
    kind: 'para',
    text: 'Beyond the three arrangements, two words must be declared rather than covered. **Parallel databases** run the engine across clusters of machines, to scale data volume and processing speed. **Distributed databases** spread storage and query processing across geographically separated machines. Both keep this lesson’s census while deepening every line of it, and both belong to other courses: the Distributed Systems arc owns the first, and the Big Data arc owns the scale-out generation that followed it. Our boundary is honest and practical. Know that the census survives the cluster — and study the cluster elsewhere.',
  },
  {
    kind: 'figure',
    caption:
      'The architecture census. Left: the centralized picture — one machine holds the whole engine, and users reach it directly. Middle: the two-tier census — the application lives at the client and calls the database server through query-language statements across a network. Right: the three-tier census — a browser-thin front end with no direct database calls, an application server holding the business logic, and the database system at the back end. Under every column, the engine census is unchanged: still the same 3 components.',
    svg: db15ArchitectureSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the tiers',
    steps: [
      'Take the left column first. The centralized census draws one box because there is one address — the whole engine, query processor and storage manager and transaction manager together, on a single machine, reached by users of every kind.',
      'So, the middle column splits the address in two. The client holds the application and its rules. The network carries query-language statements to a database server that holds the engine. Count the machines, and notice that the rules travel out to the client — which is exactly what the third tier will refuse to do.',
      'Now, the right column splits again. The front end holds no database calls at all. The application server holds the business logic and the credentials. The database system holds the engine at the back end. Three roles, three addresses, one walk.',
      'Check the census under all three columns: it never changes. The same 3 components, the same $4 + 3 + 3$ sub-components. Only the address changes. That is why this section is a census of arrangements, not a second engine census.',
      'Hence the examiner’s shortcut. Given any deployment story, count the distinct roles. One address is centralized. Two addresses, with the rules at the client, is two-tier. Three addresses, with a logic-holding middle, is three-tier.',
    ],
  },
  {
    kind: 'para',
    text: 'One more honest note closes the section. The tier census is about applications that use databases, while the engine census is about the database system itself. The reference literature is careful to keep the two censuses separate, and so is the examiner. A three-tier application still contains exactly one database system. And that system still owns all 3 components, whatever tier it happens to sit in.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data dictionary',
        def: 'the storage-side structure holding metadata about the database — in particular its schema. The DDL interpreter writes it; the query processor and the authorization and integrity manager consult it.',
      },
      {
        term: 'index',
        def: 'a structure that provides fast access to data items, pointing to the items that hold a particular value — the way a library catalogue points to shelves, so you never walk every one.',
      },
      {
        term: 'evaluation plan',
        def: 'the sequence of low-level instructions a DML compiler produces for one statement — usually one of many alternatives that all give the same result, from which the optimizer chooses.',
      },
      {
        term: 'transaction',
        def: 'a collection of operations that performs a single logical function in a database application — the unit of atomicity and consistency.',
      },
      {
        term: 'isolation',
        def: 'the requirement that a transaction proceed as if it were alone on the database — protected by the concurrency-control manager.',
      },
      {
        term: 'business logic',
        def: 'the rules of an application — what actions to carry out under what conditions. In a three-tier architecture it lives in the application server.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// seat 15 part part-db15-c.ts
// ---------------------------------------------------------------------------

function db15EngineMapSolSvg(): string {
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

function db15ArchitectureSolSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 940 540" role="img" aria-label="The architecture census in three columns: centralized, where one server machine holds the whole engine and users reach it directly; client and server two tiers, where the application lives at the client and calls the database server through query-language statements; and client and server three tiers, where a front-end browser with no direct database calls talks to an application server holding the business logic, which talks to the database system at the back end.">`
  )
  g.push(
    `<defs><marker id="db15bmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>`
  )
  g.push(mid(470, 28, 14, '#1e293b', 700, 'The architecture census — centralized · two-tier · three-tier'))
  g.push(`<rect x="24" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(168, 65, 13, '#ffffff', 700, 'centralized'))
  g.push(`<rect x="326" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(470, 65, 13, '#ffffff', 700, 'client/server — two tiers'))
  g.push(`<rect x="628" y="48" width="288" height="24" rx="4" fill="#2563eb"/>`)
  g.push(mid(772, 65, 13, '#ffffff', 700, 'client/server — three tiers'))
  g.push(card(68, 92, 200, 50, '#94a3b8', 1))
  g.push(mid(168, 114, 13, '#334155', 700, 'users of every kind'))
  g.push(mid(168, 134, 12, '#64748b', 400, 'terminals in one room'))
  g.push(`<line x1="168" y1="142" x2="168" y2="184" stroke="#334155" stroke-width="1.5" marker-end="url(#db15bmA)"/>`)
  g.push(card(68, 190, 200, 130, '#2563eb', 1.5))
  g.push(mid(168, 214, 13, '#334155', 700, 'one server machine'))
  g.push(mid(168, 236, 12, '#64748b', 400, 'the whole engine lives here'))
  g.push(mid(168, 254, 12, '#64748b', 400, 'query processor +'))
  g.push(mid(168, 272, 12, '#64748b', 400, 'storage manager +'))
  g.push(mid(168, 290, 12, '#64748b', 400, 'transaction manager'))
  g.push(mid(168, 348, 12, '#64748b', 400, 'parallel CPUs on one box'))
  g.push(mid(168, 366, 12, '#64748b', 400, 'keep this same census'))
  g.push(mid(168, 384, 12, '#64748b', 400, 'shared memory, one room'))
  g.push(card(350, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(470, 114, 13, '#334155', 700, 'client machine'))
  g.push(mid(470, 136, 12, '#64748b', 400, 'the application lives here'))
  g.push(`<line x1="470" y1="148" x2="470" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(482, 176, 12, '#64748b', 'network'))
  g.push(card(350, 200, 240, 56, '#2563eb', 1.5))
  g.push(mid(470, 222, 13, '#334155', 700, 'database server'))
  g.push(mid(470, 244, 12, '#64748b', 400, 'the engine, called with queries'))
  g.push(mid(470, 292, 12, '#64748b', 400, 'the client holds the app'))
  g.push(mid(470, 310, 12, '#64748b', 400, 'and the business logic,'))
  g.push(mid(470, 328, 12, '#64748b', 400, 'calling the server through'))
  g.push(mid(470, 346, 12, '#64748b', 400, 'query-language statements'))
  g.push(card(652, 92, 240, 56, '#94a3b8', 1))
  g.push(mid(772, 114, 13, '#334155', 700, 'the client: a front end'))
  g.push(mid(772, 136, 12, '#64748b', 400, 'no direct database calls'))
  g.push(`<line x1="772" y1="148" x2="772" y2="194" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 176, 12, '#64748b', 'network'))
  g.push(card(652, 200, 240, 56, '#059669', 1.5))
  g.push(mid(772, 222, 13, '#334155', 700, 'application server'))
  g.push(mid(772, 244, 12, '#64748b', 400, 'the business logic lives here'))
  g.push(`<line x1="772" y1="256" x2="772" y2="300" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(784, 282, 12, '#64748b', 'network'))
  g.push(card(652, 304, 240, 56, '#2563eb', 1.5))
  g.push(mid(772, 326, 13, '#334155', 700, 'database system'))
  g.push(mid(772, 348, 12, '#64748b', 400, 'the engine at the back end'))
  g.push(mid(772, 396, 12, '#64748b', 400, 'browsers and mobile apps'))
  g.push(mid(772, 414, 12, '#64748b', 400, 'at the front; better security'))
  g.push(mid(772, 432, 12, '#64748b', 400, 'and better performance'))
  g.push(card(120, 464, 700, 48, '#94a3b8', 1))
  g.push(mid(470, 486, 12, '#334155', 400, 'whichever tier count a deployment chooses,'))
  g.push(mid(470, 504, 12, '#334155', 400, 'the census inside the engine stays the same 3 components'))
  g.push('</svg>')
  return g.join('')
}

function db15QueryPathSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const mid = (x: number, y: number, size: number, fill: string, weight: number, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${halo}>${text}</text>`
  const side = (x: number, y: number, size: number, fill: string, text: string): string =>
    `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-size="${size}" fill="${fill}" ${halo}>${text}</text>`
  const card = (x: number, y: number, w: number, h: number, stroke: string, sw: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="${sw}"/>`
  const cell = (x: number, y: number, w: number, h: number): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>`
  const g: string[] = []
  g.push(
    `<svg viewBox="0 0 820 730" role="img" aria-label="The query path: a declarative query arrives, the DML compiler builds an evaluation plan, the query optimizer picks the cheapest of the alternative plans, the query interpreter executes it, the storage manager checks authorization and integrity, the buffer manager serves a page from memory or the file manager reads it from disk, and the answer returns to the caller as a table; the transaction manager wraps the whole walk, and DDL statements take a side door to the DDL interpreter.">`
  )
  g.push(
    `<defs><marker id="db15cqD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker><marker id="db15cqA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d97706"/></marker><marker id="db15cqV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker></defs>`
  )
  g.push(mid(410, 26, 14, '#1e293b', 700, 'The query path — one statement’s walk through the engine'))
  g.push(card(90, 46, 440, 60, '#94a3b8', 1))
  g.push(mid(310, 68, 13, '#334155', 700, 'a declarative query arrives — what, not how'))
  g.push(mid(310, 92, 12, '#64748b', 400, 'select name from instructor;'))
  g.push(`<line x1="310" y1="106" x2="310" y2="134" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 140, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 160, 13, '#2563eb', 700, 'the DML compiler'))
  g.push(mid(310, 178, 12, '#334155', 400, 'builds an evaluation plan of low-level steps'))
  g.push(`<line x1="310" y1="190" x2="310" y2="216" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 220, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 240, 13, '#2563eb', 700, 'the query optimizer'))
  g.push(mid(310, 258, 12, '#334155', 400, 'same answer, many plans — it picks the cheapest'))
  g.push(`<line x1="310" y1="270" x2="310" y2="296" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 300, 440, 50, '#2563eb', 1.5))
  g.push(mid(310, 320, 13, '#2563eb', 700, 'the query interpreter'))
  g.push(mid(310, 338, 12, '#334155', 400, 'runs the chosen plan, step by step'))
  g.push(`<line x1="310" y1="350" x2="310" y2="376" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 380, 440, 64, '#059669', 1.5))
  g.push(mid(310, 402, 13, '#059669', 700, 'into the storage manager'))
  g.push(mid(310, 421, 12, '#334155', 400, 'the authorization and integrity manager checks access'))
  g.push(mid(310, 439, 12, '#334155', 400, 'the DDL interpreter files definitions in the dictionary'))
  g.push(`<line x1="310" y1="444" x2="310" y2="474" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 480, 440, 64, '#059669', 1.5))
  g.push(mid(310, 502, 13, '#059669', 700, 'the buffer manager'))
  g.push(mid(310, 521, 12, '#334155', 400, 'a page already in memory is a hit — served at once'))
  g.push(mid(310, 539, 12, '#334155', 400, 'a miss: the file manager reads it from the disk'))
  g.push(`<line x1="310" y1="544" x2="310" y2="574" stroke="#334155" stroke-width="1.5" marker-end="url(#db15cqD)"/>`)
  g.push(card(90, 580, 440, 54, '#94a3b8', 1))
  g.push(mid(310, 602, 13, '#1e293b', 700, 'disk storage'))
  g.push(mid(310, 622, 12, '#64748b', 400, 'data files · data dictionary · indices'))
  g.push(card(600, 140, 180, 300, '#059669', 1.5))
  g.push(`<rect x="600" y="140" width="180" height="24" rx="8" fill="#059669"/>`)
  g.push(`<rect x="600" y="152" width="180" height="12" fill="#059669"/>`)
  g.push(mid(690, 157, 12, '#ffffff', 700, 'the transaction manager'))
  g.push(cell(614, 176, 152, 30))
  g.push(mid(690, 195, 12, '#334155', 400, 'concurrency control'))
  g.push(cell(614, 220, 152, 30))
  g.push(mid(690, 239, 12, '#334155', 400, 'recovery'))
  g.push(cell(614, 264, 152, 30))
  g.push(mid(690, 283, 12, '#334155', 400, 'the deadlock echo'))
  g.push(mid(690, 322, 12, '#64748b', 400, 'wraps the whole walk:'))
  g.push(mid(690, 340, 12, '#64748b', 400, 'all-or-none steps,'))
  g.push(mid(690, 358, 12, '#64748b', 400, 'state restored after a'))
  g.push(mid(690, 376, 12, '#64748b', 400, 'crash — no lost updates'))
  g.push(
    `<line x1="600" y1="170" x2="540" y2="170" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="600" cy="170" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 690 440 L 690 505 L 540 505" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqA)"/><circle cx="690" cy="440" r="3" fill="#d97706"/>`
  )
  g.push(
    `<path d="M 90 78 L 46 78 L 46 402 L 84 402" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db15cqV)"/>`
  )
  g.push(
    `<path d="M 90 607 L 20 607 L 20 76 L 84 76" fill="none" stroke="#d97706" stroke-width="1.5" marker-end="url(#db15cqA)"/>`
  )
  g.push(`<line x1="90" y1="664" x2="130" y2="664" stroke="#d97706" stroke-width="1.5"/>`)
  g.push(side(142, 668, 12, '#334155', 'the answer returns to the caller as a table of names'))
  g.push(`<line x1="90" y1="688" x2="130" y2="688" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>`)
  g.push(side(142, 692, 12, '#334155', 'DDL statements take the side door — the DDL interpreter files them'))
  g.push('</svg>')
  return g.join('')
}

export const blocks15c: Block[] = [
  {
    kind: 'heading',
    text: 'The History Echo — and the Road Map in Disguise',
  },
  {
    kind: 'para',
    text: 'The engine census did not arrive fully assembled. It accreted — it grew piece by piece — and the accretion order explains the parts. In the 1950s and early 1960s, data lived on magnetic tapes. Processing was sequential: a payroll run read a master tape alongside a deck of raise cards, in the same sorted order, and wrote a new master tape. That era’s deepest lesson was that the medium dictates the method. The late 1960s and early 1970s brought hard disks into widespread use, and direct access changed everything. Any location on the disk could be reached without walking to it, so data escaped the sequential treadmill. With the disk came the first data models built to exploit it — the network and hierarchical families of Lesson 1.2’s census. They stored lists and trees on disk, and they let programmers construct and manipulate those structures themselves. Programmers coded procedurally and carried efficiency in their own heads.',
  },
  {
    kind: 'para',
    text: 'Then came the turn. A landmark 1970 paper by Edgar Codd defined the **relational model** and nonprocedural ways of querying it — declare what you want, not how to walk to it. Its simplicity, together with the possibility of hiding implementation details completely from the programmer, was enticing indeed. At first, though, the idea was dismissed: relational systems were perceived as too slow beside the established network and hierarchical engines, whose programmers still hand-planned every navigation. What changed the verdict? Engine work. Projects such as System R at IBM Research and Ingres at Berkeley built the techniques — compilation, optimization, efficient execution — that let a declarative statement run as fast as a hand-navigated one, and the first commercial relational products followed. By the early 1980s relational databases were competitive even on performance, and from there the model went on to reign. Codd’s contribution was later recognized with computing’s highest honour: the Turing Award.',
  },
  {
    kind: 'para',
    text: 'Now read that history through this lesson’s census, and it stops being trivia. The relational model’s whole wager was the declarative bargain. And the declarative bargain is unaffordable without an engine that owns the planning: the DML compiler to translate, the query optimizer to choose among alternative plans, the query interpreter to execute. The ancestors lost ground not because their structures were bad, but because they pushed the planning duty onto every programmer. The network and hierarchical programmer navigated. The relational user simply asked. The optimizer is not an accessory of the relational model; it is the organ that made the model viable. That is why the census, and not the syntax, is the real history of the field.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: '1970 — the paper that turned a census into a machine',
    text: 'Codd’s paper defined the relational model together with nonprocedural querying, and the two halves had to arrive together: a nonprocedural language with no engine to plan for it would have stayed a toy. The performance doubts of the following decade were doubts about the engine, not about the model. System R and Ingres answered them by building the query processor’s census — and at that point the relational model’s ergonomics won the market. When you meet the optimizer in this book’s later chapters, meet it as the organ that paid for Codd’s wager.',
  },
  {
    kind: 'para',
    text: 'The newest echo runs the argument in reverse. Through the 2000s the data grew stranger — posts, connections, documents, streams — and the web’s scale demanded clusters of machines. A generation of so-called **NoSQL** systems chose lightweight data management, named originally for their lack of the query language SQL, a name later read as not only SQL. Two freedoms were bought by trading against the census. Against the query processor, they traded declarative querying: programmers gained flexibility in data shape, and paid for it by writing their own access logic again. Against the transaction manager, they traded strict consistency, adopting **eventual consistency**: distributed copies of data may be inconsistent for a while, so long as they converge in the absence of further updates. By the 2010s the bill came due, and those systems began adding back stricter consistency and higher-level querying — walking home toward the census they had left. The moral is the census’s own: you can trade a component away, but you cannot trade its duty away. You can only choose who pays it.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The 1950s and early 1960s — magnetic tapes. Sequential processing; the medium dictates the method.',
      'The late 1960s and 1970s — hard disks bring direct access. The network and hierarchical ancestors let programmers navigate lists and trees themselves.',
      '1970 — Codd’s relational paper defines the model and nonprocedural querying, which must now wait for an engine that can plan.',
      'The early 1980s — System R and Ingres make the relational engine fast, and the model goes on to reign.',
      'The 2000s and 2010s — the web’s 24 × 7 scale. NoSQL trades against the census, then trades much of it back.',
    ],
  },
  {
    kind: 'para',
    text: 'So the census is the book’s table of contents in disguise. The chapters ahead of this one take the components one by one. SQL — the query processor’s incoming voice — is chapter 3’s subject, and chapters 5 through 9 of this book own the engine’s components in turn. When a chapter opens, ask which census line it serves. That question turns a table of contents into a single picture you already hold, and it keeps this book from reading as a sequence of topics rather than as one machine examined part by part. That is the practical gift of the lesson: from here on, no chapter introduces a subsystem. Each deepens a subsystem you have already placed on the map.',
  },
  {
    kind: 'para',
    text: 'One last lens before the exercises. The GATE CSE Section 9 ledger names — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — is this chapter’s syllabus in miniature, and this lesson serves the last two names directly while previewing the third. The component-to-function match reappears in every format this book trains you for. As a one-mark question, it asks for a name against a duty. As a two-mark question, it asks for a sub-census count. As an aptitude answer, it asks which component a failure story implicates. You now hold all three answers for every line of the census — and the quiz and exercises below exist to make you prove it.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'atomicity',
        def: 'the all-or-none requirement: a transaction happens in its entirety or leaves no trace. The recovery manager’s duty, when the unit fails.',
      },
      {
        term: 'consistency',
        def: 'the requirement that a transaction carry a consistent database state into a consistent one. Constraints declared once in the dictionary are the engine’s share of that work.',
      },
      {
        term: 'durability',
        def: 'the requirement that a committed transaction’s effect survive any later failure — the recovery manager’s duty at the other edge of time.',
      },
      {
        term: 'three-tier architecture',
        def: 'the modern arrangement — a front end with no database calls, an application server holding the business logic, and the database system at the back end.',
      },
      {
        term: 'eventual consistency',
        def: 'the NoSQL-era trade: distributed copies of data may disagree for a while, so long as they converge in the absence of further updates.',
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Which component provides the interface between the low-level data stored in the database and the application programs and queries submitted to the system?',
        options: [
          'The query optimizer — it picks the cheapest evaluation plan before any data is touched.',
          'The buffer manager — it fetches pages from disk into main memory.',
          'The storage manager — it stores, retrieves and updates data, translating statements into low-level file-system commands.',
          'The DDL interpreter — it records schema definitions in the data dictionary.',
          'The transaction manager — it keeps concurrent executions free of conflict.',
        ],
        answer: 2,
        explain:
          'The definition is the census line itself. The storage manager is the interface between the low-level stored data and every application program and query, and its verbs — store, retrieve, update — come with the duty of translating statements into low-level file-system commands. Why does the optimizer option fail? The optimizer lives inside the query processor and only chooses among plans that already exist; it never touches stored data. The buffer-manager option names a part where the whole is asked for: the buffer manager is one sub-component of the storage manager — the page-moving part. Why does the DDL-interpreter option fail? That sub-component serves definitions only, filing them in the data dictionary; it is not the general interface. And the transaction-manager option confuses guarding correctness of executions with owning access to the bytes.',
      },
      {
        q: 'One declarative statement arrives at the engine. Which pairing correctly names the sub-component that first translates it — and the one that then chooses among the alternative plans?',
        options: [
          'The query interpreter translates it, and the DML compiler chooses among the plans.',
          'The DML compiler translates it into an evaluation plan, and the query optimizer chooses the lowest-cost plan.',
          'The buffer manager translates it, and the authorization and integrity manager chooses.',
          'The DDL interpreter translates it, and the file manager chooses.',
          'The recovery manager translates it, and concurrency control chooses.',
        ],
        answer: 1,
        explain:
          'The DML compiler translates DML statements into an evaluation plan of low-level instructions. A query usually has many alternative plans that all give the same result, so the query optimizer picks the lowest-cost one — those are the two halves of the query processor’s census. Why does the first option fail? It reverses the pair: the query interpreter executes the chosen plan and translates nothing. The third option puts a page-mover in a parser’s job and a guard in a planner’s: the buffer manager moves pages, and the authorization and integrity manager tests constraints and authority. The fourth option confuses the two languages: the DDL interpreter files definitions, and the file manager allocates disk space. And the fifth option drags the transaction manager’s sub-census into the query processor’s work — recovery and concurrency control never compile statements.',
      },
      {
        q: 'In our census, how many sub-components does the storage manager own, and which of them tests that integrity constraints are satisfied and that users are authorized to access data?',
        options: [
          '3 sub-components, and the file manager does the testing.',
          '3 sub-components, and the buffer manager does the testing.',
          '4 sub-components, and the DDL interpreter does the testing.',
          '4 sub-components, and the authorization and integrity manager does the testing.',
          '4 sub-components, and the file manager does the testing.',
        ],
        answer: 3,
        explain:
          'Our census seats four sub-components under the storage manager: the file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter. And the testing duty is in the third name itself: it tests whether integrity constraints are satisfied and checks the authority of users to access data. Why do the 3-counting options fail? They confuse the storage census with the query processor’s census of 3. And neither the file manager nor the buffer manager is a tester in any census — one allocates disk space and manages the on-disk structures, the other moves pages into memory. Of the options that count 4: the DDL-interpreter option misfiles the duty, since the interpreter records definitions in the data dictionary, and the file-manager option fails the same way — allocation is not examination.',
      },
      {
        q: 'A transfer debits one record, and the machine crashes before the matching credit lands. Which sub-census owns the repair? And which property names the all-or-none requirement the repair enforces?',
        options: [
          'Concurrency control owns the repair, and the property is isolation.',
          'The deadlock echo owns the repair, and the property is consistency.',
          'The buffer manager owns the repair, and the property is durability.',
          'The query optimizer owns the repair, and the property is consistency.',
          'Recovery owns the repair, and the property is atomicity.',
        ],
        answer: 4,
        explain:
          'A failed unit of work must have no effect on the database state. The recovery manager’s duty is to detect the failure and restore the state that existed before the transaction started, and the all-or-none requirement it enforces is atomicity. Why does the concurrency-control option fail? It guards units that overlap in time, not machines that die — no second transaction is involved here, so isolation is not the property at stake. The deadlock-echo option concerns two units each waiting on the other — the Operating Systems book’s chapter 4 and 5 ground. And consistency is the requirement that a successful unit carry a consistent state into a consistent one, which is not what failed here. The buffer-manager option caches pages and owns no repair policy. The optimizer option chooses plans and has nothing to unwind.',
      },
      {
        q: 'Students reach a university portal through browsers. The portal’s rules — what a registration may do, and under what conditions — run on a server that alone talks to the database system. Which architecture is this, and where does the business logic live?',
        options: [
          'Three-tier — the business logic lives in the application server.',
          'Two-tier — the business logic lives in the client application.',
          'Three-tier — the business logic lives in the database server.',
          'Centralized — the business logic lives on the one server machine.',
          'Three-tier — the business logic lives in the browser.',
        ],
        answer: 0,
        explain:
          'Browsers are front ends that hold no direct database calls. They communicate with an application server, the business logic — what actions to carry out under what conditions — is embedded in that application server, and the application server alone communicates with the database system: the three-tier census exactly. Why does the two-tier option fail? It describes the earlier generation, in which the application resides at the client machine. The database-server option misplaces the logic, since the back end holds the engine and the data rather than the rules. The centralized option collapses the three distinct roles onto one machine serving everyone directly. And the browser option contradicts the whole point of the third tier — the front end is deliberately thin, holding no database calls and therefore no logic worth stealing.',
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
            q: 'The duty roster. Five one-line duties are listed below. For each one, name the sub-component that owns it in our census: (a) allocating space on disk storage and managing the data structures that represent information stored on disk; (b) fetching data from disk into main memory and deciding what to cache; (c) testing that integrity constraints are satisfied and that users are authorized; (d) recording a create table definition in the data dictionary; (e) choosing the lowest-cost plan among the alternatives for one query.',
            solution: [
              'Take each duty as a phrase, and hunt for its verb in the census. The census is a duty list first and a name list second. So the verb is the whole game.',
              'So, duty (a) speaks of allocation on disk and of the structures that live there — that is the file manager’s brief, filed under the storage manager.',
              'Now, duty (b) is all about pages moving between disk and memory, and about what stays cached. That is the buffer manager — the sub-component that lets the database hold data much larger than main memory.',
              'Check duties (c) and (d) against the storage census as well. Duty (c) names the testing of constraints and authority — the authorization and integrity manager. Duty (d) is a definition being filed as metadata — the DDL interpreter, which records DDL statements in the data dictionary.',
              'Hence duty (e) is the odd one out, in the best way. Choosing the cheapest among many plans that give the same answer is the query optimizer — the only duty of the five that lives outside the storage manager, in the query processor’s pipeline.',
            ],
            answer:
              'file manager · buffer manager · authorization and integrity manager · DDL interpreter · query optimizer',
            figures: [
              {
                caption:
                  'The engine map, re-read as a duty roster. Each of the five duties in this exercise is one sub-panel under its owner. The only duty that leaves the storage side — choosing the cheapest plan — belongs to the query optimizer in the pipeline above.',
                svg: db15EngineMapSolSvg(),
              },
            ],
          },
          {
            q: 'Census arithmetic. Our census counts 3 components: the storage manager owns 4 sub-components, the query processor 3, and the transaction manager 3. How many sub-components does the whole census hold? Then suppose a different census seats the DDL interpreter beside the DML compiler in the query processor instead of in the storage manager — does the total change?',
            solution: [
              'Take the three sub-censuses as separate piles: 4 under storage, 3 under query processing, 3 under transactions.',
              'So, the total is $4 + 3 + 3 = 10$ sub-components, distributed across the 3 components.',
              'Now, re-seat the DDL interpreter, just as the question asks. The storage census drops to 3, and the query-processor census rises to 4.',
              'Check the new total: $3 + 4 + 3 = 10$ — unchanged. Re-seating moves a sub-component; it does not delete one or add one.',
              'Hence the lesson for the exam: the count 10 is stable, but the seating is a census convention. Read the duty before the address, and no seating can fool you.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The walk of one statement. An analyst submits the declarative statement select name from instructor to the engine. Walk it through the census, station by station. Then explain why the analyst never names a file.',
            solution: [
              'Take the statement as it stands. It is declarative — it says what is wanted, every name in the instructor relation, and not how to get it. So the engine owes it a plan.',
              'So, the DML compiler translates it into an evaluation plan of low-level instructions. The query optimizer then picks the lowest-cost plan among the alternatives that all return the same answer. And the query interpreter executes that plan, step by step.',
              'Now, the interpreter’s steps call into the storage manager. The authorization and integrity manager checks the caller first. Then the buffer manager serves the needed pages from memory on a hit, or asks the file manager to read them from the disk on a miss.',
              'Check the whole trip against the figure: statement, then compiler, optimizer, interpreter, then storage manager, buffer or file, then disk storage. And the answer returns to the caller as a table — one column of names.',
              'Hence the analyst never names a file, because naming files is the plan’s job, not the caller’s. The declarative bargain, delivered by the query processor’s census, is precisely that the how belongs to the engine.',
            ],
            figures: [
              {
                caption:
                  'The query path. The statement walks down the engine — compiled, costed, executed — then into the storage manager, where access is checked and pages are served from memory or read from the disk. The answer returns to the caller as a table, and the transaction manager wraps the whole walk.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The lost hire. The instructor instance holds 4 rows at some moment. Two hires are processed concurrently: both programs read the count 4, both add one, and both write 5 back. What does the roster show, what should it show, and which sub-census owns the repair?',
            solution: [
              'Take the two programs as they run: each reads the same count, 4, before either write lands.',
              'So, each computes 4 + 1 = 5 and writes 5 — the second write overwrites the first instead of building on it.',
              'Now, read the roster: it shows 5 rows although two hires succeeded. The correct instance is 6 rows, since $4 + 2 = 6$ — one hire has been lost inside the interleave.',
              'Check the census for the owner: this is an interaction between concurrent units of work. So the repair belongs to the transaction manager’s concurrency-control sub-census, whose duty is that concurrent executions proceed without conflict — the property is isolation.',
              'Hence the pattern to remember: concurrent read-modify-write on one shared value needs supervision. And the supervision is an engine duty rather than a caller duty — exactly the coordination the file-processing systems of Lesson 1.1 could not provide.',
            ],
          },
          {
            q: 'Tier placement. A firm has two populations of users. Its analysts want to run their own query tools against the database from their desktops. Its customers must reach the same data through a public web storefront, and a stolen store computer must not leak database credentials. Assign each population an architecture. Then defend the storefront choice in the census’s own words.',
            solution: [
              'Take the analysts first: they are sophisticated users running their own tools, and the application — the tool plus its rules — can live at the client machine.',
              'So, the analysts fit the two-tier census: the application resides at the client and invokes database system functionality at the server machine through query-language statements.',
              'Now, the storefront is different in kind: a browser is a front end that holds no direct database calls, so it cannot hold credentials either.',
              'Check the three-tier census against the requirement: the client acts as a mere front end, the business logic — and with it every credential — lives in the application server, and the application server alone communicates with the database system at the back end.',
              'Hence the assignment: analysts two-tier, storefront three-tier. The security argument is structural — what the front end never holds, a thief can never take from it. And the census adds that three-tier designs also give better performance.',
            ],
            figures: [
              {
                caption:
                  'The architecture census, read for placement. The analysts’ tools fit the middle column, where the application lives at the client. The storefront fits the right column, where the front end holds no database calls and the business logic lives in the application server.',
                svg: db15ArchitectureSolSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The full-engine audit. One working day: (i) the administrator issues create table instructor (ID, name, dept_name, salary); (ii) an analyst runs select name from instructor; (iii) at mid-afternoon, the machine crashes during a multi-step update, after its first write has landed. Audit all 3 events — name every component and sub-component that acts, and the property at stake in event (iii).',
            solution: [
              'Take event (i) first: a DDL statement is a definition, not a query. It takes the side door, and the DDL interpreter records the 4-column definition in the data dictionary, the storage-side metadata structure. No data file is written.',
              'So, event (ii) is the query path proper. The DML compiler builds the plan. The optimizer picks the lowest-cost one. The interpreter executes it. Then the storage manager — authorization check first, then the buffer manager on a hit or the file manager on a miss — reads the data files that hold the instructor relation.',
              'Now, event (iii): the first write of a multi-step unit has landed, and the machine dies mid-unit. The database is caught between consistent states.',
              'Check the property at stake: all-or-none — atomicity. A failed unit must leave no effect, so the recovery manager restores the state that existed before the unit started. Durability is the mirror duty, for units that had already committed.',
              'Check the census’s span during the crash as well. Concurrency control was idle, because only one unit was running. The query processor had finished its work. The pages were mid-flight on the storage side. So the recovery sub-census is the only line that can put the state back.',
              'Hence the audit’s shape: one definition filed, one query planned and answered, one crash unwound. And all 3 components — $4 + 3 + 3 = 10$ sub-components among them — earn their census line in a single ordinary day.',
            ],
            figures: [
              {
                caption:
                  'The query path, read with its side door. DDL statements such as create table skip the compiler and go straight to the DDL interpreter, while the query path proper runs down the spine. The audit’s three events walk this one figure in different directions.',
                svg: db15QueryPathSvg(),
              },
            ],
          },
          {
            q: 'The history echo, argued. Name the ancestors of the relational model and the year of the turn. Then argue, in two steps, why the engine census explains the relational victory — and why the NoSQL movement’s eventual-consistency line is best read as a trade against one specific census line.',
            solution: [
              'Take the ancestors first: the 1950s and early 1960s were the magnetic-tape era of sequential processing. The late 1960s and early 1970s brought hard disks, direct access, and with them the network and hierarchical models. In those models, programmers navigated lists and trees themselves and carried efficiency in their own heads.',
              'So, the turn: Codd’s 1970 landmark paper defined the relational model and nonprocedural querying — say what, not how. A bargain users could not refuse, if the engine could keep it.',
              'Now, the census argument, step one: nonprocedural access is only usable when the engine owns the planning. The DML compiler and the query optimizer are the organs that make the declarative bargain affordable. That is why the early performance doubts dissolved only after System R at IBM Research and Ingres at Berkeley built efficient relational engines — and why the relational model was competitive even on speed by the early 1980s.',
              'Check step two against the NoSQL line: those systems traded away strict consistency for scalability and availability, adopting eventual consistency. Distributed copies may disagree, so long as they converge in the absence of further updates. That is a direct trade against the transaction manager’s census. And the 2010s partially reversed it, as the systems added back stricter consistency and higher-level querying.',
              'Hence the thesis you can carry to an aptitude answer: whoever owns the optimizer owns the ergonomics, and whoever keeps the transaction census owns the trust. The engine census is the argument the whole history runs on.',
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson15: Lesson = {
  id: 'db-engine-census',
  number: '1.5',
  title: 'The Engine Census',
  concepts: [
    'the engine census: the storage manager, the query processor, the transaction manager',
    'the storage sub-census: file manager, buffer manager, authorization and integrity manager, DDL interpreter',
    'the query sub-census: DML compiler, query interpreter, query optimizer',
    'the transaction sub-census: concurrency control, recovery, the deadlock echo',
    'the architecture census: centralized, client/server two-tier, three-tier',
    'the history echo: the tape and disk ancestors to the relational turn',
  ],
  objectives: [
    'recite the three-component engine census — all 3 names, cold',
    'walk a query through its engine path, station by station',
    'price the 4/3/3 sub-censuses, and re-add them to 10',
    'classify the three architecture generations: centralized, two-tier, three-tier',
    'connect the transaction manager to the OS book’s ch.4/5 cross-references',
  ],
  prerequisites: [
    'db-three-schema-data-independence',
    'db-enhanced-model-census',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks15a, ...blocks15b, ...blocks15c],
}
