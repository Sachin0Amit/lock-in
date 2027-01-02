export const blocks11a: Block[] = [
  { kind: 'heading', text: 'Every Database Course Starts with a Failure' },
  { kind: 'para', text: 'Welcome to the Database Management Systems book — the tenth title on the computer-science shelf — and to its opening chapter, *The Database Idea*. This lesson is the chapter’s front door. It opens the way every database course you will ever take opens: not with a triumph of engineering, but with a failure. Somebody kept records in ordinary files — a spreadsheet, a folder of text files, a cabinet of printouts. The arrangement worked quietly for years. Then it grew. A second person needed the same facts. Then a second office. Then a second program. And the record-keeping that had run one desk perfectly began to duplicate, misplace and contradict the firm’s own truths. This lesson prices that breakage honestly, on a firm small enough to count — six employees, two files, twelve rows — and then states the promise the database makes that files cannot. Ready? The failure comes first. The promise comes second.' },
  { kind: 'para', text: 'Begin by clearing the usual suspect, because the file itself is not on trial. A file is a named sequence of bytes. The operating system that manages it is genuinely good at its job: the Operating Systems book’s chapter 7 spent whole sections making files robust, fast and convenient — naming, allocation, indexing, recovery — and nothing here takes that work back. But what the operating system does not know is what the bytes *mean*. It cannot see that payroll.txt and benefits.txt both carry Daniel Osei’s address. It cannot see that the two copies have fallen out of step. It will happily report both files as healthy while they contradict each other about where a person lives. So where does the problem live? One level above the file — in the *arrangement* of facts across files. And that is precisely the level a database-management system takes over. Keep that thought; it is the lever for everything that follows.' },
  { kind: 'para', text: 'You have met this failure before, whatever your background, because everyone has watched a spreadsheet grow. It begins as one person’s tracking sheet — clean, private, obviously sufficient. Then a colleague borrows a copy to work from, and edits the copy. Then a third copy is emailed to a field office, and nobody can say which copy is current. Within a year there are several files. Each one is locally reasonable. None of them is authoritative. And the question *which copy is the truth?* has no answer — only opinions. The two-file firm you are about to meet is this story with the names changed and the numbers kept small enough to audit completely. The smallness is the point: nothing in this lesson is hand-waved, because every claim gets counted on a roster you can hold in your head. Sound familiar? Good — you already know this story.' },
  { kind: 'para', text: 'Here is the running example. It is ours alone, and we keep it for the whole lesson. A small firm — six employees — runs its people-records out of two ordinary text files. The payroll office owns **payroll.txt**: one row per employee, three fields — name, address and salary. The benefits office, a few doors down the corridor, owns **benefits.txt**: again one row per employee, three fields — name, address and plan, the letter code of that employee’s benefits plan. Six rows in the first file and six in the second make 12 rows in total, exactly as the chapter’s census pinned them. Both files are flat: every row has the same shape, the fields sit in fixed positions, and nothing links one file to the other except the names and addresses themselves. Two files, two offices, one firm — and no bridge between the files.' },
  { kind: 'table', caption: 'payroll.txt as it sits on the payroll office’s disk — six rows, one per employee. The salary is a plain number. The currency never matters to the argument.', head: ['name', 'address', 'salary'], rows: [
    ['Priya Nair', '14 Lake Road', '62,000'],
    ['Tomas Reyes', '82 Elm Street', '58,000'],
    ['Aisha Khan', '7 Birch Lane', '71,000'],
    ['Daniel Osei', '50 Hill Crest', '54,000'],
    ['Meera Shah', '23 Mill Path', '66,000'],
    ['Jonas Weber', '9 Harbour View', '49,000'],
  ] },
  { kind: 'table', caption: 'benefits.txt on the benefits office’s disk — the same six employees, the same six addresses, a different third column.', head: ['name', 'address', 'plan'], rows: [
    ['Priya Nair', '14 Lake Road', 'A'],
    ['Tomas Reyes', '82 Elm Street', 'B'],
    ['Aisha Khan', '7 Birch Lane', 'A'],
    ['Daniel Osei', '50 Hill Crest', 'C'],
    ['Meera Shah', '23 Mill Path', 'B'],
    ['Jonas Weber', '9 Harbour View', 'A'],
  ] },
  { kind: 'para', text: 'Read the two files slowly, because the whole lesson is already inside them. The names ride both files. Priya Nair has a row in payroll.txt *and* a row in benefits.txt — and so does everyone else. The salaries live only on the payroll side. The plan codes live only on the benefits side. That split is sensible: each office stored exactly what its own work needed, no more. But the address column rides both files. Payroll keeps an address because payslips must be mailed. Benefits keeps an address because plan letters must be mailed. So Priya Nair’s one address is stored twice, once in each office’s file. And the same holds for all six employees: six facts about the world, stored as twelve values, with the second set of six duplicating the first. Nothing has gone wrong yet — and that is exactly what makes the arrangement dangerous. A spare is only a spare while it agrees with the original.' },
  { kind: 'figure', caption: 'The firm’s two files side by side: payroll.txt (name, address, salary) and benefits.txt (name, address, plan), six rows each. The address column is highlighted in both panels. The dashed connectors pair each employee’s two stored addresses — six facts, twelve stored values, six duplicated.', svg: db11TwoFilesSvg() },
  { kind: 'para', text: 'Now look again at what the figure’s dashed connectors represent: an act of interpretation that exists only in the reader’s head. No pointer in payroll.txt records that its address column has a twin in benefits.txt. No catalogue entry notes that the name Daniel Osei names the same man in both files. And no service anywhere will draw those six lines for you. Fix three words of vocabulary now, because the rest of the chapter leans on them. A **fact** is a state of the world — where Daniel Osei lives. A **stored value** is a representation of that fact in some medium — the string sitting in a file’s address field. A **copy** is one more stored value for the same fact. The firm’s address arrangement has six facts and twelve stored values. It therefore carries six copies more than the truth requires — and that names the first problem of the census. Three little words. Keep them close; we use them on every page from here.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — data redundancy', text: '**Data redundancy** is the same fact stored in more than one place. In five-year-old words: two notebooks both write down the same thing, so one notebook is always a spare. It is not a typo and not, in the ordinary sense, a mistake: payroll.txt has a genuine reason to hold an address, and so does benefits.txt. Each file is locally reasonable. The redundancy is a property of the *pair* — of the arrangement — and it is priced by the arrangement too: in storage, in update work, and in a failure mode no single file can have.' },
  { kind: 'para', text: 'How did the redundancy get here? Not by stupidity. By time, and by local reasonableness. The payroll office computerised first, when payslips had to go out. It met its own need with its own file: entirely rational. Two years later the benefits office computerised. It needed addresses for its plan letters, so it typed them in again — also entirely rational, viewed from that desk on that day. Nobody did anything wrong locally. What never existed was the coordination that would have said *the address is already stored — share it*. Multiply the pattern by years and by offices — a parking file, a badging file, an emergency-contacts file, each with its own format and its own copy of the same names and addresses. There is the ordinary grown-up state of records in any organization: many locally reasonable files, no global design. Nobody planned it that way. It just grew.' },
  { kind: 'example', title: 'Illustration 1. Count the redundancy on the roster.', steps: [
    'Take the roster as pinned: 6 employees, with 6 rows in payroll.txt (name, address, salary) and 6 rows in benefits.txt (name, address, plan).',
    'So, the pair stores $6 + 6 = 12$ rows in total — the census of Section 1 counts every row on disk.',
    'Now, the address column rides both files: each of the 6 employees has one address, stored once per file, giving $6 \\times 2 = 12$ stored address values.',
    'Check against the real world: only 6 facts exist — one current address per employee — so the redundant copies number $12 - 6 = 6$: the six duplicated values of the pin.',
    'Hence the same six facts cost twelve stored values: storage runs at $2\\times$ the facts on this one column, a 100 per cent overhead — and no update has even been attempted yet.',
  ], answer: '12 rows, 12 stored address values, of which 6 are duplicates — the redundancy priced.' },
  { kind: 'para', text: 'The arrangement now gets its proper name. A **file-processing system** is one in which each application — here, each office — keeps its own permanent files and its own programs to read and write them, with no shared store between applications. Let us be honest about its virtues, because the arrangement is not foolish. It is simple. It is fast for one known task. It is cheap to start. And it is wonderfully private — nobody needed a committee for the payroll office to begin payroll.txt. Every organization on earth begins this way, and the beginning works. But beginning well is not the same as staying well. The question this lesson answers is what the arrangement costs at six employees, two offices and one duplicated address column — and whether that cost shrinks or grows as the firm grows. The census of Section 3 will show that it grows: nothing in a file arrangement rewards growth with discipline.' },
  { kind: 'para', text: 'One more piece of vocabulary, because the lesson’s whole argument is a contrast. A **database-management system** — a *DBMS* — is software that keeps one shared, long-lived collection of data and gives many programs one disciplined way to reach it: to store, to query, to change, under rules the store itself enforces. The definition is deliberately thin for now. The rest of the chapter thickens it. Lesson 1.2 gives the shared collection a shape — tables, in the relational model — and separates what changes in the data from what holds. Lesson 1.3 climbs the three-schema architecture that lets programs survive the store’s reorganisation. Lesson 1.5 maps the engine underneath it all. And what does the thin definition already promise? One word: *shared*. The payroll office and the benefits office stop being two owners of two private files. They become two readers of one common store. Whether that promise is worth making is exactly what the failure must decide.' },
  { kind: 'para', text: 'The route from here, so you can hold the map while you walk it. Section 2 takes one ordinary event — an employee moves house — and walks it through both files. You will watch the arrangement break in a way no clerk’s care can repair. Section 3 turns the breakage into arithmetic: the **duplication factor** d, one number that prices storage, update work and inconsistency risk together. Section 4 assembles the full file-problem census — three headline problems and a band of echoes, named honestly. Section 5 states the contract the database offers in return, clause by clause, each clause answering a named problem. Along the way the lesson serves the examination lines this book carries: the file-versus-database question is the standing opener of GATE CSE’s Section 9, and it appears in UGC NET’s Unit 4 in the same dress. The exercise set rehearses exactly its favourite forms.' },
  { kind: 'callout', tone: 'historical', title: 'The failure is older than the fix', text: 'Database systems are not a young discipline’s answer to a new problem. The earliest ones arose in the 1960s, when commercial record-keeping first moved onto computers. The great migration — organizations carrying their grown file-based applications across to database systems — was already under way through the 1960s and 1970s. So the two-file firm you are watching fail is not a straw man invented for a textbook. It is the ordinary starting state the whole discipline was invented to clean up. And the census you will learn to recite is the one the field’s founders recited first.' },
  { kind: 'terms', items: [
    { term: 'file-processing system', def: 'an arrangement in which each application keeps its own permanent files and its own programs to read and write them, with no shared store between applications.' },
    { term: 'flat file', def: 'a file whose rows all carry the same fixed fields, in fixed positions, with no structure linking it to any other file.' },
    { term: 'data redundancy', def: 'the same fact stored in more than one place; on our roster, the address column rides both files — 6 duplicated values.' },
    { term: 'database-management system (DBMS)', def: 'software that keeps one shared, long-lived collection of data, and gives many programs one disciplined way to store, query and change it — under rules the store itself enforces.' },
  ] },
  { kind: 'callout', tone: 'insight', title: 'Keep the counting habit', text: 'This chapter prices every claim on a roster small enough to count — six employees, two files, 12 rows, 6 duplicated addresses. The numbers are deliberately tiny. The discipline is that every argument here scales by substitution. Swap the roster’s 6 for any headcount you like, and every count in the census multiplies with it — while the *structure* of the failure does not change at all. When a later lesson makes a claim, your reflex should be to ask first: what does this price on the roster?' },
  { kind: 'para', text: 'What Illustration 1 priced is the sleeping half of the bill: storage, paid every month whether or not anything ever changes. The waking half — update work, and a failure mode no file-system service can detect — is collected the first time the world moves. And the world moves constantly. People change addresses. Salaries rise. Plans switch at enrolment. The files must follow, and every following is a program, a clerk, a chance to be wrong. Fix one last count in mind before the move arrives: twelve rows, 6 duplicated addresses, one firm. The next section changes exactly one fact and watches two files at once — which is already one too many for an arrangement with no link between them.' },
]

// ---------------------------------------------------------------------------
// seat 11 part part-db11-b.ts
// ---------------------------------------------------------------------------

// part-db11-b.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', middle third:
// the update anomaly walked (one move, two copies, one missed — the disagreement),
// and the duplication census opened (registry: db11AnomalySvg).

function db11AnomalySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const card = (x: number, y: number, fileTitle: string, addr: string, badge: string, badgeFill: string, stroke: string): string =>
    `<rect x="${x}" y="${y}" width="252" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="${stroke}" stroke-width="1.4"/>` +
    `<text x="${x + 14}" y="${y + 20}" font-family="${font}" font-size="12" fill="#64748b">${fileTitle}</text>` +
    `<text x="${x + 14}" y="${y + 44}" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${addr}</text>` +
    `<rect x="${x + 178}" y="${y + 14}" width="60" height="20" rx="10" fill="${badgeFill}"/>` +
    `<text x="${x + 208}" y="${y + 28}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">${badge}</text>`

  const before =
    `<text x="350" y="52" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">before the move — both files agree on one fact</text>` +
    card(48, 64, 'payroll.txt · Daniel Osei', '50 Hill Crest', 'copy 1', '#2563eb', '#94a3b8') +
    card(400, 64, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'copy 2', '#2563eb', '#94a3b8') +
    `<line x1="300" y1="93" x2="400" y2="93" stroke="#059669" stroke-width="1.6"/>` +
    `<text x="350" y="85" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">agree</text>` +
    `<path d="M 342 99 l 5 5 l 9 -9" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/>`

  const move =
    `<line x1="350" y1="128" x2="350" y2="162" stroke="#7c3aed" stroke-width="1.7"/>` +
    `<path d="M 350 174 L 344 162 L 356 162 Z" fill="#7c3aed"/>` +
    `<text x="366" y="142" font-family="${font}" font-size="12.5" fill="#1e293b">the move — one real change</text>` +
    `<text x="366" y="158" font-family="${font}" font-size="12.5" fill="#64748b">50 Hill Crest → 12 Willow Court</text>`

  const after =
    `<text x="350" y="198" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">after — payroll updated, benefits missed</text>` +
    card(48, 210, 'payroll.txt · Daniel Osei', '12 Willow Court', 'edited', '#d97706', '#d97706') +
    card(400, 210, 'benefits.txt · Daniel Osei', '50 Hill Crest', 'missed', '#dc2626', '#dc2626') +
    `<line x1="300" y1="239" x2="400" y2="239" stroke="#dc2626" stroke-width="1.6"/>` +
    `<text x="350" y="231" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">disagree</text>` +
    `<path d="M 344 246 l 12 12 M 356 246 l -12 12" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>`

  const witness =
    `<rect x="120" y="284" width="9" height="9" rx="2" fill="#059669"/>` +
    `<text x="138" y="293" font-family="${font}" font-size="12" fill="#334155">the payslip, printed from the fresh copy, arrives at 12 Willow Court</text>` +
    `<rect x="120" y="302" width="9" height="9" rx="2" fill="#dc2626"/>` +
    `<text x="138" y="311" font-family="${font}" font-size="12" fill="#334155">the plan letter, printed from the stale copy, is returned by the post</text>` +
    `<text x="350" y="334" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">no file-system service notices — the OS sees bytes, not facts</text>`

  return (
    `<svg viewBox="0 0 700 348" role="img" aria-label="The update anomaly walked. Before the move, payroll.txt and benefits.txt both store 50 Hill Crest for Daniel Osei and agree. One real change — the move to 12 Willow Court — must land in two copies: payroll.txt is edited, benefits.txt is missed, and the two files now disagree.">` +
    before +
    move +
    after +
    witness +
    `</svg>`
  )
}

export const blocks11b: Block[] = [
  { kind: 'heading', text: 'One Move, Two Copies: the Update Anomaly' },
  { kind: 'para', text: 'Nothing in the two-file arrangement has failed yet. The redundancy is priced but asleep — twelve stored values sitting quietly for six facts, costing a little storage and nothing else. What wakes it is the most ordinary event in any office’s year: an employee moves house. Daniel Osei has lived at 50 Hill Crest since he joined the firm. This month he moves to 12 Willow Court. In the real world this is one change — one fact, one form, one phone call to the office. In the stored world of the firm it is two changes, because the arrangement stores Daniel’s address twice, once per file. The real world counts one; the files count two. That mismatch — one real change priced as several stored changes — is the **update anomaly**, and it is the engine of everything that follows. Hold that thought: one address, two homes, and one move on the way.' },
  { kind: 'para', text: 'Walk the change as the offices actually would. The payroll clerk hears the news first — the removal van was visible from the window. The clerk opens payroll.txt, finds the row whose name is Daniel Osei, and rewrites the address field from 50 Hill Crest to 12 Willow Court: copy 1 edited. For the firm to stay truthful, the same news must now travel down the corridor. The benefits office must open benefits.txt, find the same-named row, and rewrite its address field too: copy 2. Notice what the arrangement quietly assumed at every step: that the news travels, that someone opens the second file, that someone edits the second copy. No pointer, trigger or memo *in the system* enforces any of it. The two edits are two independent acts, coordinated by hope. And hope is not a mechanism.' },
  { kind: 'algorithm', title: 'The two-file address update, exactly as the arrangement runs it.', lines: [
    { code: 'procedure address_update(E, A_new):', note: 'one real-world change arrives: employee E now lives at A_new' },
    { code: '  r1 := find_row(payroll.txt, name = E)', note: 'the fact has two homes, so one change has two places to land' },
    { code: '  r2 := find_row(benefits.txt, name = E)', note: 'nothing in either file points at the other — the link lives only in office habit' },
    { code: '  rewrite(r1, address := A_new)   // copy 1', note: 'the payroll clerk does this reliably; it is visible work with a deadline attached' },
    { code: '  rewrite(r2, address := A_new)   // copy 2', note: 'done only if the news arrives and someone acts — the whole safety margin is a memory' },
    { code: '  return done                      // no comparison, no check', note: 'reported done even when copy 2 was never touched: no step can see the other file' },
  ], note: 'Every line is a separate act against a separate file, and the OS beneath it all sees bytes, not facts. The procedure works only under an assumption the arrangement cannot enforce — that every home of the fact is found and edited, every time, forever. Give the fact one shared home and the assumption disappears, along with the anomaly.' },
  { kind: 'para', text: 'Now the miss — and it deserves a slow walk, because the failure is silent. The benefits office never hears. The memo sits in an inbox. The clerk who would have known is on leave. The removal van was not visible from that window. benefits.txt still says 50 Hill Crest. The world moved. The file did not. Nothing crashes. No error is raised. No log records a problem. Both files remain perfectly valid flat files, each internally well-formed, and the operating system reports both as healthy. The failure is not *in* either file — it is *between* them. Run the firm’s business against the pair, and the disagreement surfaces within weeks. The payslip, printed from payroll.txt, arrives at 12 Willow Court. The plan letter, printed from benefits.txt, is mailed to 50 Hill Crest and returned by the postal service. Ask the two files where Daniel Osei lives and you get two different answers. That is **data inconsistency** — the state of copies that no longer agree.' },
  { kind: 'figure', caption: 'The anomaly walked, top to bottom. Before the move, both files store 50 Hill Crest and agree — two copies, one fact. One real change must land in two homes: payroll.txt is edited to 12 Willow Court, benefits.txt is missed, and the pair now gives two different answers to one question — while no file-system service notices anything at all.', svg: db11AnomalySvg() },
  { kind: 'terms', items: [
    { term: 'update anomaly', def: 'a change to one real-world fact that must land in several stored places for the records to stay consistent — one real change, d stored edits.' },
    { term: 'data inconsistency', def: 'the state in which copies of the same fact no longer agree; on the walked roster, payroll.txt says 12 Willow Court while benefits.txt still says 50 Hill Crest.' },
  ] },
  { kind: 'para', text: 'The returned envelope deserves a second look, because readers consistently misprice it. The damage is not the postage. The damage is that the firm’s records have silently stopped being an authority. Any answer the firm now gives about Daniel’s address depends on which file was asked. And the firm cannot tell which answer is current without going *outside* its own records — telephoning Daniel, in effect, to find out what its files should already say. An inconsistency, once born, never heals itself. No mechanism in the arrangement compares the two files, so the disagreement persists until a human audits both, line against line. And nobody is scheduled to do that. Copies do not reconcile; only people do, and only when someone notices.' },
  { kind: 'example', title: 'Illustration 2. Walk the anomaly to its end.', steps: [
    'Take the roster in its post-move state: payroll.txt says Daniel Osei lives at 12 Willow Court; benefits.txt still says 50 Hill Crest.',
    'So, the two files now return different answers to one question — where does Daniel Osei live? — which is the definition of inconsistency between copies.',
    'Now, trace the business cost: the plan letter, printed from the stale copy, is mailed to 50 Hill Crest and returns weeks later, while the payslip, printed from the fresh copy, arrives on time — the firm’s two offices have told two different stories about one employee.',
    'Check what the files themselves report: nothing. Both are syntactically perfect flat files, and no file-system service compares them, because the operating system sees bytes, not facts.',
    'Hence the failure is structural, not clerical: one real change was stored twice and edited once, and the arrangement had no mechanism — only a hope — connecting the two edits.',
  ], answer: 'One fact, two homes, one edit — the copies disagree, and nothing in the system can notice.' },
  { kind: 'para', text: 'Say the standard reply out loud, because every reader is thinking it: *tell the clerks to be more careful.* It is the wrong fix, and understanding why is this lesson’s first piece of engineering discipline. Carefulness is a behavioural property. It must be re-purchased on every update, by every clerk, forever, across every file the firm will ever add. The anomaly is a structural property. It follows from storing the fact twice, and it will collect its bill on any busy week, at any headcount, however earnest the staff. A structural property cannot be paid off with a behavioural promise. Only a structural change retires it: store the shared fact once, so that one real change is one stored change, and there is no second copy to forget. That is the database answer — one fact stored once — and Section 5 signs it into a contract.' },
  { kind: 'callout', tone: 'warn', title: 'The tempting wrong fixes', text: 'Be able to name three wrong fixes on sight. *Be more careful* fails because it is behavioural: discipline must be re-purchased on every single update, forever, and the anomaly collects exactly when attention runs out. *Add a memo procedure* fails because procedures decay precisely when staff turnover is highest — and the anomaly is likeliest in exactly those weeks. *Copy payroll.txt over benefits.txt nightly* is the most seductive and the worst. The synchronisation copy is itself a d-home update in disguise. It carries the salary column into the benefits office — a security leak this lesson names honestly in Section 4. And it silently overwrites any legitimate plan edits made in the meantime.' },

  { kind: 'heading', text: 'The Duplication Census: Counting with d' },
  { kind: 'para', text: 'The walked anomaly is one employee, one move, one missed copy — an anecdote. The census turns the anecdote into arithmetic, and it needs only one number. Let **d** — the *duplication factor* — be the number of separate places in which the same fact is stored. The firm’s address fact has $d = 2$: payroll.txt and benefits.txt, one home each. Nothing in the argument depended on the number two. Had the firm also kept parking.txt, with rows name, address and bay, the same address fact would ride $d = 3$ files. The badging file of Section 1’s closing paragraphs would push it further still. Every cost this lesson has met so far is a simple function of d. And the function is worth writing down — and keeping. One little letter, and the whole bill follows from it.' },
  { kind: 'para', text: 'Price the three costs on d, holding the roster’s six employees fixed. *Storage:* the address fact occupies $6 \\times d$ stored values — twelve values at $d = 2$, eighteen at $d = 3$ — always against the same six facts. *Redundancy:* the redundant copies number $6d - 6$ — six at $d = 2$, twelve at $d = 3$ — because each added home duplicates the entire fact set once more. *Update work:* a complete, correct update of the fact touches exactly $d$ stored values — two edits at $d = 2$, three at $d = 3$ — because one real change must land in every home. And the failure mode falls out of the same number: any edit count below $d$ — a single missed copy is enough — leaves at least one home stale. That is precisely the inconsistency Section 2 walked. One number prices storage, work and risk together. That is the whole census: one letter, three bills.' },
  { kind: 'derivation', title: 'The d-census, priced on the roster.', statement: 'For the firm’s address fact at duplication factor d, price storage, update work and the inconsistency risk — the census pinned for $d = 2$ and $d = 3$ — one small number at a time.', steps: [
    { label: 'Count the facts', formula: '6', explanation: 'six employees, one current address each — the real world contributes exactly six facts, no matter what storage decides.' },
    { label: 'Count the homes', formula: 'd', explanation: 'the duplication factor: how many separate files carry the address column. Our firm has two; the census walks two and three.' },
    { label: 'Price storage', formula: '\\text{stored values} = 6d', explanation: 'each of the six facts is written once per home: twelve stored values at $d = 2$, eighteen at $d = 3$.' },
    { label: 'Price redundancy', formula: '\\text{redundant copies} = 6d - 6 = 6(d-1)', explanation: 'only six of the stored values carry information; the rest are duplicates — six redundant at $d = 2$, twelve at $d = 3$.' },
    { label: 'Price an update', formula: '\\text{edits per complete change} = d', explanation: 'one real change must land in every home: two edits at $d = 2$, three at $d = 3$. Any edit count below d — one miss is enough — is the walked anomaly.' },
  ], result: 'At duplication factor $d$, the firm stores $6d$ values for 6 facts, performs $d$ edits per real change, and any single missed edit turns redundancy into inconsistency — storage, work and risk, all priced on one number.' },
  { kind: 'formula', name: 'The duplication census (edits per complete change)', latex: '\\text{copies touched by one complete update} = d', note: 'One real-world change must land in every home of the fact: 2 copies at $d = 2$ and 3 at $d = 3$, exactly as pinned. Any edit count below $d$ leaves the homes disagreeing — the inconsistency witness of Section 2, in one line.' },
  { kind: 'para', text: 'Read the census as a design law rather than a complaint. Redundancy is not an accident that happens to data; it is a decision. Each added home is a decision someone made — usually one file at a time, usually for locally good reasons — and every home multiplies storage, multiplies the edits a real change requires, and opens one more place to be wrong. The trade is not automatically bad, and honesty requires saying so. Later lessons meet redundancy that is *deliberate* — copies kept for speed, or for survival when hardware fails — but under the engine’s management, where every copy is tracked, updated and reconciled by the system rather than by memo. The disease this lesson prices is not duplication itself. It is unmanaged duplication — homes nobody owns and edits nobody counts.' },
  { kind: 'para', text: 'The census also explains why the failure felt sudden in Section 2. At $d = 1$ — a fact with a single home — there is no second copy to disagree with. Inconsistency *between copies* is structurally impossible, whatever the clerk does. The moment $d$ reaches 2, the arrangement gains a state no single file can occupy: the pair can agree or disagree. Every update becomes a vote the homes must cast together, with no teller counting. The anomaly, in other words, is not a property of any file. It is a property of the *set* of files. That is the first appearance of a theme the whole book keeps returning to: the interesting questions in data management are questions about arrangements — sets of stored values and the rules that bind them — not questions about any single value.' },
  { kind: 'para', text: 'Finally, read the census back over our own firm, because a number kept abstract is a number half-learned. At the firm’s $d = 2$: twelve stored address values for six facts; six redundant copies; two edits owed on every move; and exactly two ways to miss — any one of them, a memo unread or a clerk on leave, leaves the homes disagreeing. Section 3’s remaining pages make the same reading concrete at $d = 3$. The exercise set asks you to reproduce the whole ledger yourself. Then the audit widens: the duplication family is the arrangement’s deepest disease, but not its only one, and Section 4 names the rest.' },
]

// ---------------------------------------------------------------------------
// seat 11 part part-db11-c.ts
// ---------------------------------------------------------------------------

// part-db11-c.ts — seat 11, lesson 1.1 'Why Files Stop Being Enough', last third:
// the d = 3 walk and the census’s honest reach, the file-problem census, the
// contract the database offers, the quiz (key V-DB11) and the exercises.
// Registry: db11DCensusSvg; plus the census-map, contract and single-table
// solution figures.

function db11DCensusSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 700
  const cols = [
    { d: 1, x: 20, sub: 'one home', status: 'nothing to disagree with', statusFill: '#059669' },
    { d: 2, x: 245, sub: 'two homes', status: 'one miss = the disagreement', statusFill: '#dc2626' },
    { d: 3, x: 470, sub: 'three homes', status: 'one miss = the disagreement', statusFill: '#dc2626' },
  ]
  const cx = (x: number) => x + 105

  const column = (c: { d: number; x: number; sub: string; status: string; statusFill: string }): string => {
    const c0 = cx(c.x)
    const copies: string[] = []
    for (let k = 0; k < c.d; k++) {
      const cellW = 58
      const total = c.d * cellW + (c.d - 1) * 10
      const sx = c0 - total / 2 + k * 68
      const missed = c.d >= 2 && k === c.d - 1
      copies.push(
        `<rect x="${sx}" y="118" width="58" height="26" rx="5" fill="#e2e8f0" stroke="${missed ? '#dc2626' : '#2563eb'}" stroke-width="1.2"${missed ? ' stroke-dasharray="3 2"' : ''}/>` +
        `<text x="${sx + 29}" y="135" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">copy ${k + 1}</text>` +
        (missed ? `<path d="M ${sx + 8} 123 L ${sx + 50} 139" stroke="#dc2626" stroke-width="1.5"/>` : '') +
        `<line x1="${c0}" y1="90" x2="${sx + 29}" y2="117" stroke="#94a3b8" stroke-width="1.1"/>`
      )
    }
    const badge = c.d === 2
      ? `<rect x="${c0 - 35}" y="10" width="70" height="18" rx="9" fill="#2563eb"/>` +
        `<text x="${c0}" y="23" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">our firm</text>`
      : ''
    return (
      badge +
      `<text x="${c0}" y="42" text-anchor="middle" font-family="${font}" font-size="14" font-weight="600" fill="#1e293b">d = ${c.d}</text>` +
      `<text x="${c0}" y="58" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${c.sub}</text>` +
      `<rect x="${c0 - 72}" y="64" width="144" height="28" rx="6" fill="#7c3aed" fill-opacity="0.14" stroke="#7c3aed" stroke-width="1.2"/>` +
      `<text x="${c0}" y="82" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">one shared fact</text>` +
      copies.join('') +
      `<text x="${c0}" y="172" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">edits per change: ${c.d}</text>` +
      `<text x="${c0}" y="190" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">6 facts → ${6 * c.d} stored values</text>` +
      `<text x="${c0}" y="208" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">redundant copies: ${6 * c.d - 6}</text>` +
      `<text x="${c0}" y="230" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${c.statusFill}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${c.status}</text>`
    )
  }

  const foot =
    `<text x="350" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">one number prices storage, update work and the risk of disagreement</text>` +
    `<text x="350" y="280" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">pinned census: d = 2 → every update touches 2 copies · d = 3 → 3</text>`

  return (
    `<svg viewBox="0 0 ${W} 296" role="img" aria-label="The duplication census panel: one shared fact stored in d homes. At d equals 1, one copy, one edit per change, six facts stored as six values, nothing can disagree. At d equals 2, two copies, two edits per change, twelve stored values of which six redundant, and one missed copy leaves the homes disagreeing — our firm. At d equals 3, three copies, three edits, eighteen stored values, twelve redundant, one missed copy still leaves the homes disagreeing.">` +
    cols.map(column).join('') +
    foot +
    `</svg>`
  )
}

function db11ProblemCensusSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const node = (x: number, y: number, w: number, title: string, line1: string, line2: string, color: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="76" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="${color}" stroke-width="1.4"/>` +
    `<text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="${color}">${title}</text>` +
    `<text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${line1}</text>` +
    `<text x="${x + w / 2}" y="${y + 60}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${line2}</text>`

  const arrows =
    `<line x1="350" y1="152" x2="350" y2="112" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 350 106 L 345 114 L 355 114 Z" fill="#d97706"/>` +
    `<line x1="272" y1="186" x2="236" y2="180" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 230 180 L 238 176 L 238 184 Z" fill="#d97706"/>` +
    `<line x1="428" y1="186" x2="464" y2="180" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 470 180 L 462 176 L 462 184 Z" fill="#d97706"/>` +
    `<line x1="350" y1="220" x2="350" y2="286" stroke="#d97706" stroke-width="1.4"/>` +
    `<path d="M 350 292 L 345 284 L 355 284 Z" fill="#d97706"/>`

  return (
    `<svg viewBox="0 0 700 368" role="img" aria-label="The file-problem census map: the two-file roster at the centre with six employees, two files and twelve rows; isolation above, redundancy to the left, inconsistency to the right; beneath, the honest echo band naming atomicity, integrity, security and concurrent access.">` +
    node(246, 28, 208, 'isolation', 'separate files, separate formats', 'witness: questions become projects', '#059669') +
    node(18, 140, 212, 'redundancy', 'one fact, more than one home', 'witness: 6 duplicated addresses', '#2563eb') +
    node(470, 140, 212, 'inconsistency', 'copies that no longer agree', 'witness: two files, two addresses', '#dc2626') +
    `<rect x="272" y="152" width="156" height="68" rx="10" fill="#e2e8f0" fill-opacity="0.7" stroke="#334155" stroke-width="1.4"/>` +
    `<text x="350" y="176" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">the two-file roster</text>` +
    `<text x="350" y="194" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">6 employees · 2 files</text>` +
    `<text x="350" y="210" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">12 rows on disk</text>` +
    arrows +
    `<rect x="60" y="292" width="580" height="54" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="5 4"/>` +
    `<text x="350" y="312" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">the echoes, named honestly</text>` +
    `<text x="350" y="330" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">atomicity · integrity · security · concurrent access</text>` +
    `</svg>`
  )
}

function db11ContractSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const program = (x: number, label: string): string =>
    `<rect x="${x}" y="62" width="132" height="40" rx="6" fill="#e2e8f0" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${x + 66}" y="86" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">${label}</text>`
  const fileBox = (x: number, label: string): string =>
    `<rect x="${x}" y="160" width="132" height="44" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${x + 66}" y="180" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${label}</text>` +
    `<text x="${x + 66}" y="196" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">address stored here</text>`
  const vArrow = (x: number, y1: number, y2: number, color: string): string =>
    `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="1.3"/>` +
    `<path d="M ${x} ${y2 + 7} L ${x - 5} ${y2 - 1} L ${x + 5} ${y2 - 1} Z" fill="${color}"/>`

  return (
    `<svg viewBox="0 0 720 324" role="img" aria-label="The contract drawn. Left, the file arrangement: the payroll program owns payroll.txt and the benefits program owns benefits.txt, the address is stored in both files, and the two copies — 12 Willow Court and 50 Hill Crest — disagree. Right, the database: both programs read one shared store in which each fact is stored once; Daniel’s address has a single copy.">` +
    `<line x1="360" y1="16" x2="360" y2="308" stroke="#94a3b8" stroke-width="1.0" stroke-dasharray="5 5"/>` +
    `<text x="190" y="30" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">the file arrangement</text>` +
    `<text x="190" y="48" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">duplication factor d = 2</text>` +
    `<text x="550" y="30" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#334155">the database</text>` +
    `<text x="550" y="48" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">each shared fact stored once — d = 1</text>` +
    program(44, 'payroll program') +
    program(192, 'benefits program') +
    vArrow(110, 102, 153, '#2563eb') +
    vArrow(258, 102, 153, '#2563eb') +
    fileBox(44, 'payroll.txt') +
    fileBox(192, 'benefits.txt') +
    `<line x1="110" y1="204" x2="110" y2="224" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<line x1="258" y1="204" x2="258" y2="224" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<rect x="44" y="226" width="132" height="28" rx="5" fill="#d97706" fill-opacity="0.14" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="110" y="244" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">12 Willow Court</text>` +
    `<rect x="192" y="226" width="132" height="28" rx="5" fill="#dc2626" fill-opacity="0.10" stroke="#dc2626" stroke-width="1.4"/>` +
    `<text x="258" y="244" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">50 Hill Crest</text>` +
    `<path d="M 179 236 l 10 10 M 189 236 l -10 10" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-linecap="round"/>` +
    `<text x="184" y="288" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#dc2626" paint-order="stroke" stroke="#ffffff" stroke-width="3">one fact, two homes — the copies disagree</text>` +
    program(396, 'payroll program') +
    program(552, 'benefits program') +
    vArrow(462, 102, 149, '#2563eb') +
    vArrow(618, 102, 149, '#2563eb') +
    `<rect x="456" y="156" width="168" height="64" rx="10" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-width="1.6"/>` +
    `<text x="540" y="182" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the shared store</text>` +
    `<text x="540" y="202" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">each fact stored once</text>` +
    `<line x1="540" y1="220" x2="540" y2="242" stroke="#059669" stroke-width="1.2"/>` +
    `<rect x="436" y="244" width="208" height="28" rx="5" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-width="1.2"/>` +
    `<path d="M 452 258 l 5 5 l 9 -9" fill="none" stroke="#059669" stroke-width="1.8" stroke-linecap="round"/>` +
    `<text x="476" y="262" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">one copy: 12 Willow Court</text>` +
    `<text x="540" y="288" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#059669">one fact, one home — nothing left to disagree</text>` +
    `</svg>`
  )
}

function db11SingleTableSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const people: [string, string, string, string][] = [
    ['Priya Nair', '14 Lake Road', '62,000', 'A'],
    ['Tomas Reyes', '82 Elm Street', '58,000', 'B'],
    ['Aisha Khan', '7 Birch Lane', '71,000', 'A'],
    ['Daniel Osei', '12 Willow Court', '54,000', 'C'],
    ['Meera Shah', '23 Mill Path', '66,000', 'B'],
    ['Jonas Weber', '9 Harbour View', '49,000', 'A'],
  ]
  const top = 40
  const titleH = 30
  const headH = 24
  const rowH = 34
  const panelX = 60
  const panelW = 460
  const bodyY = top + titleH + headH

  const rows = people
    .map((p, i) => {
      const y = bodyY + i * rowH
      const cy = y + rowH / 2 + 4
      const sep = i === 0 ? '' : `<line x1="68" y1="${y}" x2="512" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      const isDaniel = p[0] === 'Daniel Osei'
      const tint = isDaniel ? `<rect x="62" y="${y + 1}" width="456" height="32" rx="4" fill="#059669" fill-opacity="0.08"/>` : ''
      const dot = isDaniel ? `<circle cx="66" cy="${cy - 4}" r="3" fill="#059669"/>` : ''
      const name = `<text x="${isDaniel ? 74 : 70}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b"${isDaniel ? ' font-weight="600"' : ''}>${p[0]}</text>`
      const addr = `<text x="188" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${p[1]}</text>`
      const salary = `<text x="445" y="${cy}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${p[2]}</text>`
      const plan = `<text x="487" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${p[3]}</text>`
      return sep + tint + dot + name + addr + salary + plan
    })
    .join('')

  return (
    `<svg viewBox="0 0 560 384" role="img" aria-label="The redesign: one shared table named employee with columns name, address, salary and plan, six rows, one per employee. The address column is highlighted and stores each address exactly once — Daniel Osei’s row is emphasised with his new address 12 Willow Court, the single cell a move now edits.">` +
    `<text x="290" y="28" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">one table · read by both offices</text>` +
    `<rect x="${panelX}" y="${top}" width="${panelW}" height="${titleH + headH + people.length * rowH + 8}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${panelX} ${top + titleH} L ${panelX} ${top + 8} Q ${panelX} ${top} ${panelX + 8} ${top} L ${panelX + panelW - 8} ${top} Q ${panelX + panelW} ${top} ${panelX + panelW} ${top + 8} L ${panelX + panelW} ${top + titleH} Z" fill="#2563eb"/>` +
    `<text x="${panelX + panelW / 2}" y="${top + 20}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">employee — one shared table</text>` +
    `<rect x="181" y="${bodyY}" width="158" height="${people.length * rowH + 2}" rx="3" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="70" y="${bodyY - 8}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="190" y="${bodyY - 8}" font-family="${font}" font-size="12" fill="#64748b">address</text>` +
    `<text x="445" y="${bodyY - 8}" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">salary</text>` +
    `<text x="487" y="${bodyY - 8}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">plan</text>` +
    rows +
    `<text x="290" y="330" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">6 rows — one per employee; no second copy of any fact</text>` +
    `<text x="290" y="350" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">address stored 6 times, not 12 — d = 1</text>` +
    `<text x="290" y="370" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">a move edits exactly 1 cell — nothing left to disagree</text>` +
    `</svg>`
  )
}

export const blocks11c: Block[] = [
  { kind: 'para', text: 'Make the census concrete once more, with the third file the firm never wrote — but easily could have. Suppose the partners add **parking.txt**: one row per employee, three fields — name, address, bay — because the car park needs to mail permits. The address fact now rides three files: $d = 3$. And the census predicts the whole ledger before the file exists. Eighteen rows across the three files. Eighteen stored address values for the same six facts. Twelve redundant copies — twice the two-file redundancy. Three edits owed on every complete change of address. And three ways to miss, of which any single one is enough to leave the homes disagreeing. A new clerk, a busy Friday, a memo lost between three offices instead of two: the disagreement now arrives by more doors. The census’s point is not that $d = 3$ is unusual. It is that every added home is bought on the same terms — and the terms compound.' },
  { kind: 'para', text: 'Honesty about the census’s reach, before the full audit runs. The duplication factor prices one family of failure — the family with redundancy at its root: storage, update work, and the inconsistency any missed edit leaves behind. It does not price everything that is wrong with the arrangement. A crash between the two edits of a $d = 2$ update is a miss by another name, and the census covers it. But the deeper all-or-nothing problem — updates that must span several facts and several files at once — is not a duplication problem at all. Nor are the rules a plan code must obey. Nor the question of who may read the salary column. Nor two offices editing at the same moment. The census is one instrument, not the whole audit; the next section runs the full one.' },

  { kind: 'heading', text: 'The File-Problem Census' },
  { kind: 'para', text: 'Walk any grown file-processing arrangement — ours, or a university’s, or a bank’s — and the same short list of problems comes back. Reciting that list has been the database course’s opening move for two generations. Three are headline problems, and our two-file firm has already witnessed each one. **Redundancy**, priced in Section 1 and written into the roster as six duplicated addresses. **Inconsistency**, witnessed in Section 2 as the disagreeing files. And **isolation** — the problem the roster has been quietly staging all along, which now gets its full definition.' },
  { kind: 'para', text: '**Isolation** is data scattered in separate files, in separate formats, owned by separate offices, so that shared programmatic access is hard. The payroll office has its programs. The benefits office has different ones, written against a different file shape. And when the partners ask a question no office anticipated — *which employees are on Plan C?* — the honest answer is that no program exists to ask it. The clerk’s choices are the classic two, and both are bad: commission a fresh program against two private formats and wait, or export both files and stitch the answer together by hand. The knowledge is in the firm; it is the access that fails. Note how the roster staged this from the start. The two files already differ in their third columns — salary against plan — so every cross-office question is a small integration project before it is anything else. The facts are all there. Getting at them is the hard part.' },
  { kind: 'para', text: 'Beyond the headline three, the census names the echoes honestly — a database book that blamed files for everything would be lying by omission. **Atomicity** is the property that an update happens entirely or not at all. The annual enrolment run rewrites plan codes in benefits.txt and premium deductions in payroll.txt. A crash between the two writes leaves half a change — the same disagreement as Section 2, born of a power cut rather than a missed memo. And the file arrangement offers no all-or-nothing machinery to prevent it. **Integrity** is the demand that data satisfy rules: a plan code must be one of the firm’s three plans, and a salary must never be negative. In the file arrangement each rule lives only in the discipline of whoever types, and nothing at the store rejects a fourth plan code or a mistyped salary. **Security** is the question of who may read or change which facts. The benefits clerk has no business reading salaries, but the only gate the arrangement offers is which office happens to hold which file — a weak gate the moment files are copied around for convenience, as Section 2’s seductive nightly-copy fix showed. And **concurrent access**: two offices editing at the same moment can overwrite one another’s work. The Operating Systems book knows this coordination problem well from its chapters 4 and 5, where processes, synchronization and deadlocks were priced — and it returns in this book as the transaction manager’s ground.' },
  { kind: 'para', text: 'Set the census in one table, and read it as an audit of the arrangement — not of the staff. Every row names a property of the design: something the design permits, or fails to enforce. And every row carries the roster’s own witness. This is the table to reproduce cold. The exercise set asks for it in pieces, and the examination lines live all over it. Read it slowly; it is the spine of the whole lesson.' },
  { kind: 'table', caption: 'The file-problem census on the two-file roster: three headline problems, each with its own witness, plus the echoes named honestly.', head: ['problem', 'what it is', 'the roster’s witness'], rows: [
    ['redundancy', 'the same fact stored in more than one place', '6 duplicated addresses, riding payroll.txt and benefits.txt'],
    ['inconsistency', 'copies of one fact that no longer agree', 'payroll says 12 Willow Court · benefits says 50 Hill Crest'],
    ['isolation', 'data scattered across files and formats, so shared access is hard', 'the Plan C question has no program — only a fresh project'],
    ['atomicity (echo)', 'an update that must happen entirely or not at all', 'a crash between the enrolment writes leaves half a change'],
    ['integrity (echo)', 'rules the data must obey, enforced at the store', 'nothing rejects a fourth plan code in benefits.txt'],
    ['security (echo)', 'who may read or change which facts', 'no gate stops the salary column travelling with copies'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens: the classic Section 9 opener', text: 'The file-versus-database question is the standing opener of GATE CSE’s Section 9, and UGC NET’s Unit 4 asks it in the same dress. The examiner’s favourite forms: *which of these is an advantage of a DBMS over a file system*; *a fact stored in d places must be updated in d places — name the anomaly*; and scenario-matching items exactly like our exercise set. This book’s exam ledger names the chapter’s services — the ER model, relational algebra, SQL, normalization, transactions, concurrency control — and every one of them is downstream of this table: each problem named here is retired by a named chapter of the book. Learn the census with its witnesses, and you can answer every form the question takes.' },
  { kind: 'terms', items: [
    { term: 'data isolation', def: 'the state of data scattered across separate files in separate formats, so that shared programmatic access — asking a new question of the data — needs a fresh project rather than a query.' },
    { term: 'atomicity', def: 'the property that an update happens entirely or not at all; a crash in the middle of an update must not leave half a change behind.' },
    { term: 'integrity constraint', def: 'a rule the stored data must obey — a plan code from the firm’s three plans, a salary never negative — enforced where the data lives.' },
    { term: 'security policy', def: 'the rules saying who may read or change which facts; in a database, enforced by the store itself rather than by which office holds which file.' },
  ] },

  { kind: 'heading', text: 'The Contract the Database Offers' },
  { kind: 'para', text: 'Now the turn. The lesson began with a failure, and it ends with a contract — the promise a database-management system makes that the file arrangement cannot, clause by clause against the census. *To redundancy and inconsistency:* a shared fact is stored once, in one shared place, so there is no second copy to maintain and no second copy to disagree — the anomaly of Section 2 becomes structurally impossible rather than behaviourally avoided. *To isolation:* one store and one disciplined access language, so a question is a query, not a project — the offices ask the data, instead of commissioning programs against private formats. *To atomicity:* an update runs all-or-nothing, so no crash can leave half a change behind. *To integrity:* the rules live with the data, and the store itself rejects a fourth plan code or a mistyped salary. *To security:* access is a policy the store enforces — the benefits office’s view may simply omit the salary column. *To concurrent access:* coordinated sharing, so two offices working at the same moment cannot overwrite one another’s work.' },
  { kind: 'figure', caption: 'The contract drawn. Left: the file arrangement — two programs owning two private files, the address stored twice, the two copies disagreeing after one missed edit. Right: the database — both programs reading one shared store, each fact stored once; Daniel’s address has a single copy, so one move is one edit.', svg: db11ContractSvg() },
  { kind: 'para', text: 'Notice what the contract does *not* promise, because overselling it is the mark of a poor course. It does not promise free perfection. Each clause is machinery, and machinery has a price. The engine that enforces atomicity, integrity, security and coordination is a real software system with real components, and lesson 1.5 maps them — the storage manager, the query processor, the transaction manager. Nor does the contract promise that all redundancy vanishes. Careful design still matters, and a badly arranged shared store can even reintroduce duplication — the discipline that prevents that is normalization, a later chapter of this book and a name on the exam ledger. What the contract does promise is narrower and stronger: the failure you watched in Section 2 stops being a live risk and becomes structurally impossible. One fact, one home, one edit.' },
  { kind: 'para', text: 'That is the whole database idea in one sentence — store each shared fact once, and put the enforcement of that fact’s rules where the fact lives — and it is the hinge of this opening chapter. The chapter’s remaining lessons are the contract’s small print. Lesson 1.2 asks what the shared store is shaped like — tables and their kin, the data-model families — and what stays fixed while the values change: the schema-versus-instance contract. Lesson 1.3 climbs the three-schema architecture and its two data independences, the reason programs survive the store’s reorganisation. Lesson 1.4 censuses the model families beyond the relational spine, with the scale-out arcs owned by Distributed Systems and Big Data Engineering. Lesson 1.5 maps the engine itself — the three managers that make the clauses enforceable. And the query language the contract is served by rests on the relational algebra, whose theory lives on the Mathematics shelf — cross-referenced throughout this book, never duplicated.' },
  { kind: 'para', text: 'Between here and there, keep the census in your pocket. When a system’s records misbehave, the diagnostic questions this lesson taught are the right first questions. Which facts have how many homes — price the $d$? Which homes can disagree, and which single edit was missed — the anomaly? Which questions need a project rather than a query — isolation? And which all-or-nothing updates, which rules, which access boundaries have no enforcer — the echoes? Six employees, two files, twelve rows: the whole failure was countable, which is why it was fixable. And everything in the next five lessons is the cure, named after the problem it retires.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'Our firm keeps payroll.txt with six rows (name, address, salary) and benefits.txt with six rows (name, address, plan) for its six employees. Across the two files, how many rows are stored in total — and how many duplicated address values does the address column carry?', options: [
      'Six rows, and no duplicated values — each address lives once.',
      'Twelve rows, and six duplicated values — each address lives twice.',
      'Twelve rows, and twelve duplicated values — every stored value is a duplicate.',
      'Six rows, and six duplicated values — the second file duplicates within itself.',
      'Eighteen rows, and six duplicated values — a third file already exists.',
    ], answer: 1, explain: 'The census is pinned: 6 employees, 6 rows in payroll.txt and 6 in benefits.txt, so $6 + 6 = 12$ rows in total. Each employee has one address, and the address column rides both files, so $6 \\times 2 = 12$ values sit on disk for 6 facts — the 6 in the second file duplicate the 6 in the first. Option 0 forgets the second file, in rows and in duplication alike. Option 3 keeps the per-file row count but never adds the second file’s rows. Option 2 double-counts: only the second set of 6 copies the first, so the duplicated values number 6, not 12. Option 4 reaches for the $d = 3$ extension of Section 3 — a thought experiment, not the roster on disk.' },
    { q: 'An employee moves house. In the two-file arrangement, how many stored edits keep the files in agreement, and why exactly that many?', options: [
      'One edit — an address is a single fact, so a single edit always suffices.',
      'Six edits — every employee’s row must be rewritten on any move.',
      'Two edits — the address rides both files, so one real change must land in two homes.',
      'Twelve edits — every row of both files must be rewritten.',
      'Zero edits — the files keep each other current automatically.',
    ], answer: 2, explain: 'The duplication factor is $d = 2$: payroll.txt and benefits.txt each store the employee’s address, so a complete, correct update touches exactly 2 copies — the census rule pinned for $d = 2$. Option 0 counts real-world changes (one) instead of stored homes (two) — precisely the mismatch that creates the update anomaly. Option 1 rewrites rows for employees who never moved; the census prices one employee’s fact, not the whole roster. Option 3 escalates to every row of both files, when only the mover’s two rows carry the fact. Option 4 names a service no file arrangement provides — nothing links the two files, and that is exactly why the Section 2 miss went undetected.' },
    { q: 'Suppose the same address fact rode three files — payroll.txt, benefits.txt and parking.txt. What is the d-census verdict at $d = 3$?', options: [
      'A complete update touches 3 copies, and one missed copy is repaired by the other two.',
      'A complete update touches 2 copies, because the census counts only files that change.',
      'A complete update touches 3 copies, and a miss cannot occur at three homes.',
      'A complete update touches 3 copies, and any single missed copy leaves the homes disagreeing.',
      'A complete update touches 6 copies, because each employee owns six rows.',
    ], answer: 3, explain: 'The census rule is one edit per home: at $d = 3$ a complete update touches exactly 3 copies, and any edit count below 3 — a single miss is enough — leaves at least one home stale, which is the inconsistency Section 2 walked. Option 0 invents a repair mechanism: nothing in the arrangement reconciles homes, and copies never heal one another. Option 1 counts homes wrongly — all three files carry the fact, so all three must change. Option 2 declares a miss impossible, but the arrangement’s whole safety margin is office habit, and habit fails at any $d$. Option 4 confuses copies of one fact (3) with the roster’s rows (6 employees) — the census prices one employee’s fact, not the firm’s headcount.' },
    { q: 'Which of these is one of the three headline file-processing problems of this lesson’s census?', options: [
      'Redundancy.',
      'The three-schema ladder.',
      'Physical data independence.',
      'Buffer management.',
      'The query optimizer.',
    ], answer: 0, explain: 'The census names three headline problems — redundancy, inconsistency and isolation — and redundancy is the first, priced on the roster as 6 duplicated addresses. Option 1 and option 2 belong to lesson 1.3’s three-schema architecture: they are properties of the database’s cure, not failures of files. Option 3, buffer management, is part of the storage manager’s ground in lesson 1.5 — engine machinery, not a file-processing problem. Option 4, the query optimizer, is part of the query processor — again, machinery of the cure. All four distractors are real terms from this book, which is exactly why examiners love them: the skill is knowing the census apart from its neighbourhood.' },
    { q: 'In the walked anomaly, the two files ended up disagreeing about where Daniel Osei lives. What was the root cause?', options: [
      'The salary column had been typed with an error.',
      'The plan codes were not in alphabetical order.',
      'Text files are physically unable to store addresses.',
      'The payroll program sorted its rows incorrectly between reads.',
      'One real-world fact was stored in two places, and only one of the two copies was edited.',
    ], answer: 4, explain: 'The anomaly is structural: Daniel’s address — one fact — had two homes, payroll.txt and benefits.txt. The payroll home was edited to 12 Willow Court, the benefits home was missed, and the copies no longer agree. Store the fact once and the failure cannot occur at all. Option 0 points at the salary column, which plays no part — the disagreement was between two address values. Option 1 confuses ordering with agreement; sort order has nothing to do with whether copies match. Option 2 is false and was explicitly discounted in Section 1: flat text files store addresses perfectly well, and the failure lives between the files, not inside either. Option 3 invents a sorting bug — both files were syntactically intact, which is exactly why nothing alerted anyone.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Count the roster. Across payroll.txt and benefits.txt, how many rows are stored in total? How many times is an employee’s address stored? And how many of those stored values are redundant copies?', solution: [
        'Take the pinned roster: 6 employees, with 6 rows in payroll.txt (name, address, salary) and 6 rows in benefits.txt (name, address, plan).',
        'So, the total row count is $6 + 6 = 12$ rows — the on-disk census of Section 1.',
        'Now, the address column rides both files, so each of the 6 addresses is stored once per file: $6 \\times 2 = 12$ stored address values.',
        'Check against the real world: only 6 facts exist — one current address per employee — so the redundant copies number $12 - 6 = 6$, the six duplicated values of the pin.',
        'Hence the same six facts cost twelve stored values: storage runs at twice the facts, the redundancy priced before a single update has been attempted.',
      ], answer: '12 rows, 12 stored address values, of which 6 are redundant copies.' },
      { q: 'Daniel Osei moves from 50 Hill Crest to 12 Willow Court. In the two-file arrangement, how many stored edits keep the files in agreement? And what exactly is witnessed if one edit is missed? Name the two census terms the miss connects.', solution: [
        'Take the duplication factor for the address fact: $d = 2$, because the address rides payroll.txt and benefits.txt.',
        'So, a complete and correct update must land in every home — exactly 2 stored edits, one in each file.',
        'Now, suppose the benefits edit is missed: payroll.txt reads 12 Willow Court while benefits.txt still reads 50 Hill Crest.',
        'Check the state: the two files return different answers to one question — where does Daniel Osei live? — which is data inconsistency, the disagreement witness of Section 2.',
        'Hence the single miss converts redundancy (6 duplicated addresses, priced in Section 1) into inconsistency through the update anomaly — one real change, $d$ stored edits, any miss a disagreement.',
      ], answer: 'Two edits keep agreement; one miss leaves the copies disagreeing — redundancy become inconsistency, through the update anomaly.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Extend the census. Suppose the firm adds a third file, parking.txt, with rows name, address, bay — so the address fact now rides $d = 3$ files. Count the rows, the stored address values, the redundant copies and the edits per complete move. Then state what any single missed edit produces.', solution: [
        'Take the census at $d = 3$: three files of 6 rows each, so the roster on disk grows to $3 \\times 6 = 18$ rows.',
        'So, stored address values: each of the 6 addresses lives once per file — $6 \\times 3 = 18$ stored values for the same 6 facts.',
        'Now, redundant copies: $18 - 6 = 12$ — a full dozen duplicated values, twice the two-file firm’s six.',
        'Check the update price: a complete move touches exactly 3 copies, one per home — the census rule pinned at $d = 3$.',
        'Hence any single missed edit — any count below 3 — leaves at least one home stale and the files disagreeing: storage, update work and inconsistency all priced on the same $d$, exactly as the panel shows.',
      ], answer: '18 rows, 18 stored address values, 12 redundant copies, 3 edits per move; one miss leaves the homes disagreeing.', figures: [
        { caption: 'The d-census panel: one shared fact with $d$ homes. At $d = 1$ there is nothing to disagree with. At $d = 2$ (our firm) and $d = 3$, every change touches $d$ copies, and any single missed home leaves the files disagreeing.', svg: db11DCensusSvg() },
      ] },
      { q: 'Match each situation to its file-processing problem, and say which three form the lesson’s headline census. (a) The two files carry different addresses for the same employee. (b) The address column rides both files. (c) The question — which employees are on Plan C? — has no program, because the data sit in separate files in separate formats. (d) The enrolment run rewrites benefits.txt, then payroll.txt, and crashes between the two writes.', solution: [
        'Take (a): copies of one fact that no longer agree — that is inconsistency, witnessed in Section 2 as 12 Willow Court against 50 Hill Crest.',
        'So, (b): the same fact stored in more than one place — that is redundancy, priced in Section 1 as the 6 duplicated addresses.',
        'Now, (c): data scattered across files and formats, so shared programmatic access is hard — that is isolation; the Plan C answer needs a fresh program, a small integration project.',
        'Take (d) as the honest echo: an update that must happen entirely or not at all — that is atomicity, the all-or-nothing property the file arrangement does not provide; the crash leaves half a change, the same disagreement born of a failure rather than a miss.',
        'Check the census: the three headline problems are redundancy, inconsistency and isolation — (b), (a) and (c); (d) heads the echo band, named honestly with integrity, security and concurrent access.',
        'Hence the map: three headline failures around one roster, plus the echoes beneath — the full audit of Section 4.',
      ], answer: '(a) inconsistency; (b) redundancy; (c) isolation — these three are the headline census; (d) atomicity, an echo.', figures: [
        { caption: 'The file-problem census map: the two-file roster at the centre; redundancy, inconsistency and isolation around it; the echo band — atomicity, integrity, security, concurrent access — named honestly beneath.', svg: db11ProblemCensusSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Redesign the store. Propose a single shared table, employee(name, address, salary, plan), holding one row per employee. Count the stored address values and the edits per move. Then state which census problems the redesign removes, and which it does not solve by itself.', solution: [
        'Take the redesign: one table, 6 rows — one per employee — with the four columns name, address, salary, plan.',
        'So, each address is stored exactly once: 6 stored values for 6 facts, and the duplication factor falls from $d = 2$ to $d = 1$.',
        'Now, price the move: Daniel’s change of address edits exactly 1 cell, and with no second home there is no second copy to forget — the walked anomaly becomes structurally impossible.',
        'Check the census: redundancy and the inconsistency it breeds are removed for the shared fact, and isolation eases — one store, one format, so the Plan C question becomes a query rather than a project.',
        'Hence what remains, honestly: the redesign alone does not enforce atomicity for changes that span several facts, does not police who may read the salary column, and does not coordinate two offices editing at once — those need the engine’s managers, which is exactly the contract of Section 5.',
      ], answer: '6 stored address values, 1 edit per move; redundancy and the walked inconsistency go — atomicity, security and concurrency need more than the redesign.', figures: [
        { caption: 'The redesign: one shared table, employee(name, address, salary, plan), with 6 rows. The address column is stored once per employee — a move edits exactly one cell.', svg: db11SingleTableSvg() },
      ] },
      { q: 'The exam line reads: in a file-processing system, a fact stored in d places must be edited in d places; a database stores the shared fact once. Price both designs for the firm’s address fact at $d = 2$ — stored values, edits per move, failure mode. Then state, one clause each, what the contract of Section 5 offers for redundancy, inconsistency, isolation, atomicity, integrity and security.', solution: [
        'Take the file design at $d = 2$: 12 stored address values for 6 facts, 2 edits per move, and the failure mode is any edit count below 2 — one miss leaves the homes disagreeing, silently.',
        'So, the database design stores the shared fact once: 6 stored values for 6 facts, 1 edit per move, and no second home exists to disagree — the failure mode is retired, not merely avoided.',
        'Now, the contract clause by clause: to redundancy — a shared fact is stored once; to inconsistency — one copy cannot quarrel with itself.',
        'Check the access clauses: to isolation — one store, one disciplined access language, so questions are queries, not projects; to atomicity — updates run all-or-nothing, so no crash leaves half a change.',
        'Now the last two: to integrity — the rules live with the data, and the store itself rejects a fourth plan code; to security — access is a policy enforced at the store, so the benefits office’s view can omit the salary column.',
        'Hence the exam answer in one line: files price every real change at $d$ stored edits and every miss as silent disagreement; the database prices it at one edit and spends the difference on enforcement.',
      ], answer: 'Files at $d = 2$: 12 values, 2 edits, silent disagreement on any miss. Database: 6 values, 1 edit, no second home — plus the six contract clauses.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 1.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson11: Lesson = {
  id: 'db-why-files-stop-being-enough',
  number: '1.1',
  title: 'Why Files Stop Being Enough',
  concepts: [
    'the two-file roster: payroll.txt and benefits.txt, 12 rows, 6 duplicated addresses',
    'the update anomaly walked: one move, two copies, one missed — the disagreement witness',
    'the duplication census: d copies priced — every update touches d, one miss disagrees',
    'the file-problem census: redundancy, inconsistency, isolation',
    'the echo census: atomicity, security, integrity named honestly',
    'the database contract: one fact stored once',
  ],
  objectives: [
    'price the redundancy on a two-file roster',
    'walk the update anomaly to its disagreement witness',
    'compute the duplication census at d = 2 and d = 3',
    'recite the file-problem census with its echoes',
    'state the database contract the census motivates',
  ],
  prerequisites: [],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks11a, ...blocks11b, ...blocks11c],
}
