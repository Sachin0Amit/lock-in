import type { Block } from '../../../src/data/library/types'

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
    text: 'The Sub-Censuses: Who Owns Which Duty',
  },
  {
    kind: 'para',
    text: 'The top census names three components; repair work needs the names under the names. Each component owns a sub-census — a list of sub-components, each again with one duty and one boundary — and the examiner’s identification set lives one level down: nobody is asked merely to recite the storage manager, but everybody is asked which sub-component allocates disk space. Open each of the three in turn, and keep the running witnesses from the last section at your elbow — the query select name from instructor, and the machine that dies between two writes. Every sub-component below is introduced by the witness it touches, because that is how duties are actually remembered.',
  },
  {
    kind: 'para',
    text: 'The file manager manages the allocation of space on disk storage and the data structures used to represent information stored on disk. Two of those structures deserve their first formal meeting here, because every later chapter leans on them. The data files store the database itself — the raw records, whatever their physical layout turns out to be. The data dictionary stores metadata: data about the structure of the database, and in particular the schema — which is why Lesson 1.2’s schema-instance contract has a storage address, and why a schema change is a dictionary write rather than a data-file rewrite. The dictionary is the engine’s own memory of what the data means: the query processor consults it, the authorization and integrity manager consults it, and the DDL interpreter — arriving below — writes it.',
  },
  {
    kind: 'para',
    text: 'The buffer manager is responsible for fetching data from disk into main memory, and deciding what data to cache in main memory. It is the critical sub-component of the storage side, for a plain reason: it is what enables the database to handle data sizes much larger than the size of main memory. Every page a query needs is sought in the buffer first; a hit is served at memory speed, while a miss becomes the file manager’s problem — read the disk, choose a victim page, evict, retry. The eviction policy is the daily weather of database tuning, and the whole office exists because of the census’s founding fact from the last section: the gap between the disk’s pace and the processor’s is where database performance lives or dies. The buffer manager is the toll-keeper of that gap, and a close cousin of the memory-management chapters you met in the Operating Systems book.',
  },
  {
    kind: 'para',
    text: 'The authorization and integrity manager — one sub-component with a double name and a double duty — tests for the satisfaction of integrity constraints and checks the authority of users to access data. This is where Lesson 1.1’s honest echoes finally get owners. The security echo, that not every user should see every datum, is discharged here: a caller’s authority is checked before the access, not policed after it. The integrity echo, that stored values must satisfy certain consistency constraints, is discharged here too: a constraint declared once in the dictionary is enforced by the engine on every write, instead of being re-coded into each of many application programs. That single move — from constraint-in-every-program to constraint-in-the-engine — is one of the quiet victories of the database idea, and it is priced in the exercises at this lesson’s end.',
  },
  {
    kind: 'para',
    text: 'The DDL interpreter interprets DDL statements and records the definitions in the data dictionary. When the administrator issues create table instructor (ID, name, dept_name, salary), no data file is written — the interpreter files a definition: 4 attributes and their types, into the dictionary. In our census it sits under the storage manager, and the seating is argued rather than arbitrary: its output is metadata, and metadata’s home is the dictionary, a storage-side structure. Other censuses — including several you will meet in the literature — seat the DDL interpreter up in the query processor, beside the compiler, on the argument that interpreting is interpreting. The disagreement is real but shallow: the duty is identical in every census, and duties, not addresses, are what examinations and repairs attach to.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Censuses vary — duties do not',
    text: 'Expect to meet the same sub-components under different roofs. Some references seat the DDL interpreter with the query processor; some list the transaction manager among the storage side’s components, because its work lands on stored data. Our census promotes the transaction manager to the top level — its duties span both other components — and seats the DDL interpreter with the dictionary it writes. When a question names a census you did not grow up with, match the duty to the name and no seating can fool you.',
  },
  {
    kind: 'para',
    text: 'The query processor’s census counts three. The DML compiler translates DML statements in a query language into an evaluation plan consisting of low-level instructions that the execution side understands. The plan is the how that the caller declined to write: for our witness query — select name from instructor — the plan is a short sequence of physical steps; for a query joining several relations over a large instance it is a long one. Compilation is where the declarative bargain is cashed: the statement’s meaning is fixed once, and every consequence of it — which structures to touch, in what order — becomes the engine’s to decide rather than the caller’s to know.',
  },
  {
    kind: 'para',
    text: 'A query can usually be translated into any of a number of alternative evaluation plans that all give the same result, and that fact founds the census’s second line: the query optimizer, which picks the lowest-cost evaluation plan from among the alternatives. Cost here is dominated by the physical census’s founding fact — data movement — so the optimizer’s arithmetic is mostly about trips to the disk: which index to use, in which order to combine relations, how much memory each step may claim. The optimizer is the reason physical data independence is affordable: because plans are chosen per statement, the engine can reorganize its physical level, let the optimizer re-cost the alternatives, and leave every caller none the wiser. It is also, historically, the organ that made the relational model viable — a claim the history echo at the lesson’s end will cash out.',
  },
  {
    kind: 'para',
    text: 'The query interpreter executes the low-level instructions generated by the DML compiler — in our census’s naming; the literature also calls this line the query evaluation engine. Naming aside, the duty is single: run the chosen plan, step by step, calling into the storage manager for each page the plan needs. If the census has a hand-off point, this is it. The interpreter is the last sub-component that speaks the language of plans and the first to speak the language of pages, and everything below it belongs to the storage side; our first running witness passes through this hand-off in the exercises, one page request at a time.',
  },
  {
    kind: 'para',
    text: 'The transaction manager’s census counts three as well, and it opens with a definition the rest of this book stands on. A transaction is a collection of operations that performs a single logical function in a database application. The payroll move that must land in 2 files is one transaction; a transfer that must debit one account and credit another is another. Each transaction is a unit of both atomicity and consistency: if the database was consistent when the transaction started, it must be consistent when the transaction terminates successfully — and if it does not terminate, it must leave no trace at all. Each of the census’s three lines answers one way that promise can fail.',
  },
  {
    kind: 'para',
    text: 'Concurrency control owns the interactions among transactions executing at the same time. Two correct programs, interleaved, can produce a wrong database — that is the whole surprise of concurrency — so watch it happen to our instructor roster. The instance holds 4 rows; two hires are processed at the same moment; each program reads the count, adds one, and writes the result back. Run the interleave below and see what the roster says at the end.',
  },
  {
    kind: 'algorithm',
    title: 'The lost-hire interleave — two correct writers, one lost update',
    lines: [
      { code: 's1 · hire-1 reads the roster count: 4', note: 'the instance currently holds 4 rows' },
      { code: 's2 · hire-2 reads the roster count: 4', note: 'the second read races ahead of the first write' },
      { code: 's3 · hire-1 computes 4 + 1 and writes 5', note: 'correct — from its own snapshot' },
      { code: 's4 · hire-2 computes 4 + 1 and writes 5', note: 'overwrites the first result; one hire is lost' },
      { code: 's5 · the roster shows 5, but two hires landed — 6 is correct', note: 'the interleave lost an update no single program would' },
    ],
    note: 'Read it the way the examiner does: neither program is buggy in isolation — the interleave is the bug. Supervision of interleaves is therefore an engine duty, not a caller duty, which is exactly the coordination that file-processing systems could not provide.',
  },
  {
    kind: 'para',
    text: 'The roster ends showing 5 rows where 6 are owed — $4 + 2 = 6$, but the interleave only ever adds one. It is the concurrency-control manager’s job to control the interaction among concurrent transactions so that the database remains consistent: by supervising the read-modify-write pattern, and by making conflicting accesses wait or proceed in a disciplined order, the manager turns two correct programs into one correct interleave. The property it protects is isolation — each transaction proceeds as if it were alone — and the machinery it uses, locks and timestamps and their kin, fills the later chapter that owns this census line.',
  },
  {
    kind: 'para',
    text: 'Recovery owns the failures. A failed transaction must have no effect on the state of the database: the recovery manager must detect the failure and restore the database to the state that existed before the transaction in question started executing. Our second witness — the crash between the debit and the credit, or between the first write of a move and its second — is this manager’s patient. The same manager guards the other edge of time: once a transaction has committed, its effect must survive any later failure, which is durability. Between them, the recovery manager enforces both temporal ends of the all-or-none bargain — no trace if the unit fails, permanent trace once it succeeds.',
  },
  {
    kind: 'para',
    text: 'The deadlock echo is the census’s third line and this book’s loudest cross-reference. Two transactions can each hold what the other waits for — hire-1 locks the roster page and waits for the budget page, while hire-2 locks the budget page and waits for the roster page — and neither can proceed: a deadlock. The theory of deadlocks — the conditions that must all hold, and the detection, prevention and avoidance strategies — is owned by the Operating Systems book’s chapters 4 and 5, and this book echoes it rather than duplicating it: our transactions are the same citizens their processes are, waiting in the same circular way. When you meet deadlock handling again in the transactions chapter of this book, expect to reuse the OS diagnosis, priced in database currency.',
  },
  {
    kind: 'equation',
    latex: '4 + 3 + 3 = 10',
    note: 'The engine census’s arithmetic: 4 sub-components under the storage manager, 3 under the query processor, 3 under the transaction manager — 10 lines of duty in all. Learn the sum cold; examiners love asking how many sub-components a census holds, and every wrong option will be a plausible permutation of these digits.',
  },
  {
    kind: 'table',
    caption: 'The engine census at a glance',
    head: ['Component', 'Sub-components in our census', 'The duty in one line'],
    rows: [
      [
        'storage manager',
        'file manager · buffer manager · authorization and integrity manager · DDL interpreter — 4',
        'the interface between the disk’s raw data and every caller; statements become file-system commands',
      ],
      [
        'query processor',
        'DML compiler · query optimizer · query interpreter — 3',
        'turns a declarative statement into the lowest-cost efficient plan, then runs it',
      ],
      [
        'transaction manager',
        'concurrency control · recovery · the deadlock echo — 3',
        'all-or-none units, conflict-free interleaves, state restored after failure',
      ],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The identification set the examiner draws from',
    text: 'GATE CSE Section 9 and UGC NET Unit 4 both mine this census: transactions and concurrency control are named in the ledger, and the component-to-function match is a repeat MCQ shape. Drill it three ways — duty to owning sub-component, sub-component to parent component, parent to sub-census count — and drill it until $4 + 3 + 3 = 10$ is reflex rather than recall.',
  },
  {
    kind: 'heading',
    text: 'The Architecture Census: Where the Engine Sits',
  },
  {
    kind: 'para',
    text: 'A census of duties is one question; a census of addresses is another. The engine’s three components can share one machine, or split their work across several — and where they sit changes who holds what: credentials, business logic, the cost of a network round trip. The architecture census counts three arrangements, and its story, from one machine to three tiers, is roughly the history of enterprise computing in miniature. Keep one rule firmly in hand as you read it: the engine census above never changes — only its address does.',
  },
  {
    kind: 'para',
    text: 'The centralized architecture runs the whole engine on one server machine. Users of every kind — application programs, query tools, administration tools — reach the one engine, and the one engine reaches one disk. Even where the server exploits parallel processing with multiple CPUs, the picture holds: in a shared-memory server all the CPUs access a common shared memory, so the machine is still one address holding one census. The centralized arrangement is not a museum piece — it is the default shape of most databases you will build in this book’s exercises, and the shape against which the tiered arrangements below are defined.',
  },
  {
    kind: 'para',
    text: 'The two-tier, client/server architecture is the first split. The application resides at the client machine and invokes database system functionality at the server machine through query-language statements: the client holds the program and its business logic — the rules of what to do under what conditions — while the server holds the engine and the data. This was the earlier generation of database applications, and you still meet it wherever a professional’s desktop tool talks straight to a database; the analysts’ query tools in the exercises at this lesson’s end are exactly this shape. Its virtue is directness. Its vices are that every client must be trusted with the keys, and that rules shipped to a hundred clients are rules you can no longer change in one place.',
  },
  {
    kind: 'para',
    text: 'The three-tier architecture is the modern arc, and the web pulled it into place. The client machine acts as merely a front end and contains no direct database calls — a web browser or a mobile application is the front end of nearly every database interaction in daily life. The front end communicates with an application server; the business logic — what actions to carry out under what conditions — is embedded in that application server rather than distributed across clients; and the application server, in turn, communicates with the database system to access data. The gains are structural: better security, because the front end holds nothing worth stealing, and better performance, because the logic and its scaling live in one place you can tune. When you check a result, post a form, or read a feed, you are walking this census — front end, application server, database system — and that walk is the point of Illustration 2.',
  },
  {
    kind: 'list',
    items: [
      'centralized — one machine holds the engine and the data; users of every kind reach the one address.',
      'two-tier — the application and its business logic live at the client; the engine serves it through query-language statements across a network.',
      'three-tier — a thin front end with no database calls, an application server holding the business logic, and the database system at the back end.',
    ],
  },
  {
    kind: 'para',
    text: 'Beyond the three arrangements, two words must be declared rather than covered. Parallel databases run the engine across clusters of machines to scale data volume and processing speed, and distributed databases spread storage and query processing across geographically separated machines — both keep this lesson’s census while deepening every line of it, and both belong to other courses: the Distributed Systems arc owns the first, and the Big Data arc owns the scale-out generation that followed it. Our boundary is honest and practical: know that the census survives the cluster, and study the cluster elsewhere.',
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
      'Take the left column first: the centralized census draws one box because there is one address — the whole engine, query processor and storage manager and transaction manager together, on a single machine, reached by users of every kind.',
      'So, the middle column splits the address in two: the client holds the application and its rules, and the network carries query-language statements to a database server that holds the engine. Count the machines, and notice that the rules travel out to the client — which is exactly what the third tier will refuse to do.',
      'Now, the right column splits again: the front end holds no database calls at all, the application server holds the business logic and the credentials, and the database system holds the engine at the back end — three roles, three addresses, one walk.',
      'Check the census under all three columns: it never changes — the same 3 components, the same $4 + 3 + 3$ sub-components; only the address changes, which is why this section is a census of arrangements and not a second engine census.',
      'Hence the examiner’s shortcut: given any deployment story, count the distinct roles — one address is centralized, two addresses with the rules at the client is two-tier, and three addresses with a logic-holding middle is three-tier.',
    ],
  },
  {
    kind: 'para',
    text: 'One more honest note closes the section: the tier census is about applications that use databases, while the engine census is about the database system itself. The reference literature is careful to keep the two censuses separate, and so is the examiner. A three-tier application still contains exactly one database system, and that system still owns all 3 components, whatever tier it happens to sit in.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'data dictionary',
        def: 'the storage-side structure holding metadata about the database — in particular its schema; written by the DDL interpreter and consulted by the query processor and the authorization and integrity manager.',
      },
      {
        term: 'index',
        def: 'a structure that provides fast access to data items, pointing to the items that hold a particular value — the way a library catalogue points to shelves without your walking them.',
      },
      {
        term: 'evaluation plan',
        def: 'the sequence of low-level instructions a DML compiler produces for one statement; usually one of many alternatives that all give the same result, from which the optimizer chooses.',
      },
      {
        term: 'transaction',
        def: 'a collection of operations that performs a single logical function in a database application — the unit of atomicity and consistency.',
      },
      {
        term: 'isolation',
        def: 'the requirement that a transaction proceed as if it were alone on the database, protected by the concurrency-control manager.',
      },
      {
        term: 'business logic',
        def: 'the rules of an application — what actions to carry out under what conditions; in a three-tier architecture it lives in the application server.',
      },
    ],
  },
]
