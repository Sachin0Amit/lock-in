export const blocks31a: Block[] = [
  { kind: 'heading', text: 'SQL: The Algebra’s Industrial Voice' },
  { kind: 'para', text: 'SQL is the sound of a database doing work for you. Chapter 2 ended with a language and no engine. The relational algebra — σ keeping rows, π keeping columns, ∪, ∩, −, × and ⋈ composing under the closure law — was proved as mathematics on the film club. But nobody can type σ at a keyboard and get the club’s roster back. This chapter closes that gap. Its subject is **SQL** — Structured Query Language, the standard voice of the relational model. In SQL, the algebra’s operators are written as clauses. You hand the clauses to an engine. The engine runs them on real rows and hands the answer back to you. The world does not change. The film club’s member and loan relations are the same pinned five-tuple rosters chapter 2 proved with. The chapter’s later seats share one wider ground with them — the fines ledger fee and the screening schedule screening. All of it lives in the club’s declared year 2026. What changes is the voice. Mathematical notation becomes text a database accepts. From here on, every claim is a claim about what the engine returns.' },
  { kind: 'para', text: 'Two words describe the new voice. Both deserve their definitions now, because the whole chapter leans on them. SQL is **declarative**: a query states *which* results are wanted — which rows, which columns, which pairs — and never *how* to walk the files to get them. Think of a kitchen recipe card. It names the dish for the table. It does not teach the cook knife skills; the cook owns the how. The engine owns the how too, and chapter 2’s calculus already showed the same split — the algebra’s procedure on one side, the calculus’s plain declaration on the other. And SQL is **standard**: the language is fixed by an international specification that essentially every serious database product implements. So a query you learn here on a five-row club runs, in its essentials, on systems holding millions. Standard does not mean uniform. Vendors ship dialects, and this chapter deliberately writes only the stable core every dialect shares. But the core is where every SQL education starts, and it is all this chapter needs. The two examination lines this book serves name exactly that core. GATE CSE’s Section 9 lists ‘SQL’ among its standing sets, and UGC NET’s Unit 4 does the same in its own wording.' },
  { kind: 'para', text: 'The history is short enough to hold in one paragraph. It is worth holding, because the examination papers quote it. The relational model was Codd’s 1970 mathematics. The language came a few years later at IBM’s San Jose research laboratory, inside **System R** — the prototype built to prove that Codd’s idea could carry a real, multi-user system, not just a paper design. Its query language was called SEQUEL, for Structured English QUEry Language. Donald Chamberlin and Raymond Boyce designed it in the mid-1970s. A trademark dispute led to the shortening to SQL. Both pronunciations — ‘sequel’ and letter-by-letter — survive among professionals to this day. The prototype proved the idea could work. The first commercial SQL product reached the market in 1979. The industry consolidated around the language so thoroughly that SQL became the relational world’s common tongue. And that is why this chapter’s title matters. The algebra of chapter 2 is the theory. SQL is the voice the industry actually agreed to speak.' },
  { kind: 'callout', tone: 'historical', title: 'The standard’s cadence — SQL-86 to SQL:2016', text: 'The first ANSI standard arrived in 1986 (SQL-86). ISO adoption followed the next year. A modest revision came in 1989. Then SQL-92 — the great revision, still often called SQL2 — made the language what most textbooks teach you. From 1999 the standard took year names and kept revising on a rolling cadence: SQL:1999, SQL:2003, SQL:2008, SQL:2011, SQL:2016 and beyond. The clauses this seat walks — select, from, where, distinct, the join spellings, the set operations — date to SQL-86 and SQL-92. The functions, procedures and triggers of later seats ride the year-tagged revisions. The stable core is the examination core. It is the core this book writes for you.' },
  { kind: 'para', text: 'A language that big needs a map. The standard’s authors drew one. SQL’s surface divides into **seven parts**, each a family of statements with its own job. The census matters practically — it is how professionals say what a piece of code is *for*. It doubles as this chapter’s table of contents, because the eight seats ahead walk the census nearly in order. Read the map once. Then keep it within reach. Every clause and keyword this chapter introduces lands in exactly one of these families. Knowing which family a sentence belongs to is half of knowing what it can promise you.' },
  { kind: 'table', caption: 'The seven-part census of SQL’s surface, with each part’s job and the seat where this book walks it. The census is the standard’s own classification of what the language can declare and do. The seat map is this chapter’s reading of it, drawn for you.', head: ['the standard’s part', 'what it declares or does', 'where this book meets it'], rows: [
    ['data definition', 'declare and reshape the tables themselves — create, alter, drop', 'seat 3.2 declares the club’s tables and their types'],
    ['data manipulation', 'read and move the rows — select, insert, update, delete', 'select is this seat’s work; the move-trio is seat 3.2’s'],
    ['integrity', 'constrain what the data may be — keys, references, checks', 'seat 3.5 prices the five constraint families'],
    ['view definition', 'store a query under a name, as a virtual table', 'seat 3.5’s virtual relations'],
    ['transaction control', 'bind statements into all-or-nothing units', 'named here; the book reserves it for later ground'],
    ['embedded and dynamic SQL', 'run SQL from inside host programs', 'the Backend Engineering shelf owns the application side'],
    ['authorization', 'say who may do what — grant and revoke', 'seat 3.5’s privilege walk'],
  ] },
  { kind: 'para', text: 'Read the map against the chapter’s arc and one deliberate oddity stands out. This first seat owns the query itself — the select-from-where sentence and its clause-by-clause growth: filters, patterns, sorting, the set operations, and the honest treatment of unknown values. Seat 3.2 teaches the statements that declare and move — the create-table and insert-update-delete lifecycle that gives the club its tables in the first place. Seats 3.3 through 3.7 load the toolbox: functions, aggregation and nested queries, views and constraints and authorization, procedures and triggers, and the craft of writing queries under examination pressure. The oddity: this seat queries tables that no lesson has yet declared in SQL — the declaration seat comes *next*. The order is chosen, not accidental: reading queries first makes the declarations they depend on meaningful when they arrive, and it lets every query in this seat be priced against a world you already know by heart.' },
  { kind: 'terms', items: [
    { term: 'SQL', def: 'Structured Query Language — the standard, declarative language of relational databases. In five-year-old words: you say which rows you want, and the engine fetches them. The algebra’s operators, written as clauses an engine runs. Born SEQUEL in IBM’s System R project. Standardized from SQL-86 onward, revised through SQL-92 to SQL:2016.' },
    { term: 'declarative query', def: 'a query that states which results are wanted, not how to compute them. You name the dish; the engine owns the cooking. The calculus of chapter 2 was the same idea in mathematical dress.' },
    { term: 'data-definition language (DDL)', def: 'the SQL family that declares the tables themselves — create, alter, drop. Seat 3.2’s ground, coming next for you.' },
    { term: 'data-manipulation language (DML)', def: 'the family that reads and moves the data — select, insert, update, delete. select is this seat’s work. The move-trio is seat 3.2’s.' },
    { term: 'bag (multiset)', def: 'a collection that may hold the same element more than once — a pile that keeps its doubles, like two library cards carrying the same film. SQL’s honest result shape until distinct is written. Priced in the next section.' },
  ] },
  { kind: 'heading', text: 'The Single-Relation Walk: from, where, select' },
  { kind: 'para', text: 'Strip SQL to its skeleton and one sentence remains. It is the sentence this whole chapter grows from: select $A_1, \\ldots, A_n$ from $r$ where $P$. Read it in the order the engine applies it. That is not the order you write it. The **from clause** names the range — the relation to read, chapter 2’s calculus range $t \\in r$ made text. Picture a class register: the from clause opens the register, and every name on it gets a turn. The **where clause** carries a predicate $P$ and keeps exactly the rows for which $P$ holds — σ with a new accent. The **select clause** names the columns the result keeps — π’s job, with one honest difference the next paragraphs price for you. Omit the where clause and the predicate is the identity: every row passes. The clause order is fixed — select, then from, then where — and an engine refuses anything else. The *reading* order, from to where to select, is the pipe the figure draws.' },
  { kind: 'formula', name: 'The basic structure — the sentence every SQL query grows from', latex: '\\text{select } A_1,\\ A_2,\\ \\ldots,\\ A_n \\quad \\text{from } r \\quad \\text{where } P', note: 'from names the range (the calculus’s $t \\in r$), where keeps the rows that pass predicate $P$ (σ’s job), select keeps the named columns (π’s job, honestly loosened). The grammar fixes the clause order. Your reading order is from → where → select.' },
  { kind: 'figure', caption: 'The query pipe: select name from member where city = ‘Pune’ drawn as three stations. The from station admits member’s 5 tuples. The where gate reads city = ‘Pune’ once per row, keeps the 2 whose city passes and refuses 3. The select station hands out the name column alone. The counts — 5 in, 2 through the gate, 1 column out — are the walk the prose prices for you.', svg: db31QueryPipeSvg() },
  { kind: 'para', text: 'Follow the counts. The from clause admits all 5 tuples. The roster is the range, and nothing has been tested yet. The where clause tests city = ‘Pune’ on each tuple in turn. Ana’s and Cara’s pass. Bala’s, Divya’s and Esha’s fail. The gate keeps exactly the 2 survivors. The select clause then projects the name column — 1 column out, 2 values. Run the same pipe without the where clause and nothing is refused. select name from member returns all 5 names — the projection with the identity predicate. So far the algebra’s mirror is exact. σ kept rows and π kept columns, and here the clauses do the same jobs under new names. The two tables below are the walk’s pinned witnesses. Every query in this seat is checked against them.' },
  { kind: 'table', caption: 'The roster member as pinned — five tuples over mid, name, city. Picture it as the class register: five names, each with a city beside it. Every walk in this lesson runs on it. The club’s year is the declared 2026.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The lending ledger loan as pinned — five tuples over mid, film, genre, due. Think school library card: who took which film, and when it is due back. Cara rides two rows (the doubling witness). Esha rides none (the drop-out witness). Both witnesses return in the join half of the seat.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '2026-03-02'],
    ['m2', 'Ravan', 'drama', '2026-03-05'],
    ['m3', 'Vastra', 'thriller', '2026-03-02'],
    ['m3', 'Ravan', 'drama', '2026-03-12'],
    ['m4', 'Sahib', 'classic', '2026-03-12'],
  ] },
  { kind: 'algorithm', title: 'The first query, walked', lines: [
    { code: 'select name', note: 'the select clause — the columns the result keeps (π’s job)' },
    { code: 'from member;', note: 'the from clause — the range to read; no where clause means the identity predicate, so every row passes' },
  ], note: 'The result is the name column of all five tuples — 5 rows, in whatever order the engine’s scan produced. A query ends with a semicolon. The clauses between it and the semicolon are read from → where → select.' },
  { kind: 'table', caption: 'The result of select name from member: 5 rows, one per tuple. No column was filtered (no where clause) and no row was refused. The projection is the whole story.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
    ['Esha'],
  ] },
  { kind: 'para', text: 'The walk has used the pipe’s three stations in their simplest forms. One more form belongs here before the honesty begins: the star. Write select * from member and the result keeps ALL the columns — mid, name and city, in the schema’s order. It is the whole relation for the duration of one query. In five-year-old words: the star asks for everything on the shelf; the column list asks for just the cards you named. The star is the idiom of inspection. It is the first thing a professional types against an unfamiliar table. It is also the lazy habit this chapter’s craft seat will audit. A result should carry the columns the question needs, and no more. Both spellings — the column list and the star — are the select clause doing π’s work. The difference between them is discipline, not power.' },
  { kind: 'para', text: 'Now the honest difference — the one chapter 2’s set law made you expect to be a bug. Run the city walk: select city from member. The projection reads one city value per tuple — Pune, Delhi, Pune, Nashik, Delhi — and SQL returns all five rows, duplicates and all. Chapter 2’s π was a set operation. $\\pi_{city}(member)$ held 3 values, each once, because a set holds each element at most once. SQL’s default result is not a set. It is a **bag**, also called a **multiset** — a pile that keeps its doubles. A bag keeps multiplicities, so Pune appears twice because two members live there, and Delhi twice for the same reason. Nothing was deleted and nothing was hidden. The engine simply answered with every value it read. Chapter 2’s honest footnote foreshadowed exactly this — the industrial voice is looser than the pure model. The looseness now has a name, a shape, and a price.' },
  { kind: 'algorithm', title: 'The city walk — the bag, priced', lines: [
    { code: 'select city', note: 'one value per tuple — the scan reads the city column five times' },
    { code: 'from member;', note: 'no where clause and no distinct: every read is kept, duplicates and all' },
  ], note: 'The default discipline: SQL writes select all when it writes the default at all — all is implied, every read kept. The bag is the honest raw answer. The set is a choice you make as the reader.' },
  { kind: 'table', caption: 'The result of select city from member: the BAG — 5 rows in the scan’s order. Pune appears twice (Ana, Cara), Delhi twice (Bala, Esha), Nashik once (Divya). The multiplicities are the data, not an error.', head: ['city'], rows: [
    ['Pune'],
    ['Delhi'],
    ['Pune'],
    ['Nashik'],
    ['Delhi'],
  ] },
  { kind: 'para', text: 'Why does SQL keep bags at all, when chapter 2 proved the set law with such care? Partly history. The language grew up serving reports where repeated lines were wanted on the page. Partly honesty about counting. When a result’s multiplicities mean something, silently deleting them would lie to you. SQL makes the choice explicit rather than silent. The default spelling keeps every row. The word **distinct**, written into the select clause, is your request as the reader to collapse the bag to its underlying set. The choice is visible in the query text itself, where any reader can see it. The examination habit follows from the design. When a question asks for ‘the result of the query’, answer in the bag’s discipline unless distinct is written — 5 rows for the city walk, not 3. The derivation prices the census once, arithmetic first.' },
  { kind: 'derivation', title: 'The bag census, priced', statement: 'select city from member returns five rows though only three values live in the city column. The multiplicities make the difference. distinct is the word that erases them.', steps: [
    { label: 'Scan the column', formula: '\\pi_{city}(member) \\;=\\; (\\text{Pune},\\ \\text{Delhi},\\ \\text{Pune},\\ \\text{Nashik},\\ \\text{Delhi})', explanation: 'the projection reads the city value of each tuple in scan order — five reads, one per tuple. The bag keeps all five.' },
    { label: 'Count each value', formula: '2 + 2 + 1 \\;=\\; 5', explanation: 'Pune appears twice (Ana, Cara), Delhi twice (Bala, Esha), Nashik once (Divya). The multiplicities sum back to the cardinality, so no row was lost or doubled in the reading.' },
    { label: 'The set law compares', formula: '|\\,\\pi_{city}(member)\\,|_{\\text{set}} \\;=\\; 3', explanation: 'chapter 2’s π was a set operation: each value held once. So the set form of the same projection holds 3 elements — the collapse the bag refused to do on its own.' },
    { label: 'The keyword prices the dedup', formula: '\\text{distinct}:\\ 5 \\rightarrow 3', explanation: 'distinct is not a display trick. It is the set collapse welded into the select clause. You must write it, or the collapse does not happen.' },
  ], result: 'The bag answers 5 rows with multiplicities 2, 2, 1. The set answers 3. The dedup is a choice in SQL — bought with the word distinct — where the algebra made it a law.' },
  { kind: 'algorithm', title: 'The dedup walk', lines: [
    { code: 'select distinct city', note: 'the distinct keyword — collapse the bag to its set of values' },
    { code: 'from member;', note: 'three distinct values live in the column, so three rows come out' },
  ], note: 'The honest tables in this lesson list the set result sorted — Delhi, Nashik, Pune. A result without an order by clause has no guaranteed row order. The sort section below makes that point formally for you.' },
  { kind: 'table', caption: 'The result of select distinct city from member: 3 rows — the set $\\pi_{city}(member)$ proved in chapter 2, now bought with a keyword. The listing is sorted for display. The set itself has no order.', head: ['city'], rows: [
    ['Delhi'],
    ['Nashik'],
    ['Pune'],
  ] },
  { kind: 'para', text: 'The where clause is the walk’s gate. Its predicate grammar starts small and grows all chapter. A **predicate** is an expression that evaluates to true or false for each row. In five-year-old words: a predicate is a yes-or-no question the engine asks of every row. The engine reads it once per tuple and keeps the tuple exactly when it reads true. The comparisons come first: equality (=), the order tests $<$, $\\leq$, $>$ and $\\geq$, and the negations of each — not-equal among them. Each one compares a column value against a constant, or against another column of the same row. Then the connectives, with the algebra’s own names: and, or, not, with parentheses to group them. The standard’s precedence runs not, then and, then or. That is precisely why the parentheses are worth writing even where they are not required. Chapter 2’s σ took predicates θ built from exactly these parts. The where clause speaks the same grammar in plain text. Every walk from here on is a predicate being read row by row, for you.' },
  { kind: 'algorithm', title: 'The gate walk — the predicate that keeps 2 of 5', lines: [
    { code: 'select name, city', note: 'list both columns — you see the kept values and the reason they were kept' },
    { code: 'from member', note: 'the range is still one relation' },
    { code: "where city = 'Pune';", note: 'the where clause — keep only the rows whose city passes the equality test; 2 of 5 pass' },
  ], note: 'The predicate is read once per row, in the scan’s order. The result’s rows are the passing tuples with the selected columns. The engine’s refusal of a row is silence, not an error — the walk simply continues.' },
  { kind: 'table', caption: 'The result of the gate walk: 2 rows — Ana and Cara, the pinned Pune pair. Bala, Divya and Esha failed the test. They were refused without ceremony.', head: ['name', 'city'], rows: [
    ['Ana', 'Pune'],
    ['Cara', 'Pune'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The quoting habit — learn it once, keep it all chapter', text: 'String literals wear single quotes — where city = ‘Pune’ — and the quotes are not part of the value. Numbers wear none: a numeric literal stands bare. Keywords and column names are case-insensitive in the grammar — select and SELECT are the same word. But the DATA is case-sensitive: ‘Pune’ and ‘pune’ are different strings. The club’s lowercase convention exists so the walks stay honest for you. In this book’s prose, SQL literals print with curly quotes. In the code blocks they print with the straight quotes you would actually type.' },
  { kind: 'example', title: 'Illustration 1. Walk the single-relation queries end to end.', steps: [
    'Take the roster as pinned: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
    'So, run the column walk: select name from member projects the name column and every row survives — five names come back, one per tuple.',
    'Now, run the city walk: select city from member returns the bag — Pune, Delhi, Pune, Nashik, Delhi — five rows, with Pune twice and Delhi twice, duplicates intact.',
    'Check the dedup: select distinct city collapses the bag to three values — Delhi, Nashik, Pune — the set that chapter 2’s π proved, now bought with a keyword.',
    'Hence the gate walk: where city = ‘Pune’ keeps the rows whose city passes the test — Ana and Cara, 2 of 5 — and the pipe hands their name column out.',
  ], answer: 'Five names; the five-row bag (Pune 2, Delhi 2, Nashik 1); three distinct cities; and the pinned Pune pair {Ana, Cara}.' },
  { kind: 'para', text: 'One relation, however honestly walked, answers only the questions a single ledger can ask alone. Who lives in Pune? The gate walked it. Which cities exist? The bag collapsed it. But the club’s real questions cross two ledgers. Who has which film out, and when is it due? No single relation holds both the name and the film. Think of it as the school library card meeting the class register: the name lives in one book, the loan lives in the other, and your question wants both. So the query must reach two tables at once. The next section opens the from clause, gives it a list, and pays for the power in pairings. The Cartesian product’s 25 pairings are coming, and so is the predicate that burns them down to the 5 that matter.' },
]

// ---------------------------------------------------------------------------
// seat 31 part part-db31-b.ts
// ---------------------------------------------------------------------------

// part-db31-b.ts — CS RUN 55, seat 3.1 'The Basic Structure Walked', middle third:
// the join and the rename (the comma product, the θ predicate, Esha's drop and
// Cara's double, the as clause, the SQL-92 spellings) and the predicate
// extensions (like with % and _, order by, the set operations union /
// intersect / except with union all named). Registry: the builder
// db31JoinBoardSvg is defined here and used by this file's figure only.

function db31JoinBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const memberRows: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const loanRows: [string, string, string][] = [
    ['m1', 'Sahib', '2026-03-02'],
    ['m2', 'Ravan', '2026-03-05'],
    ['m3', 'Vastra', '2026-03-02'],
    ['m3', 'Ravan', '2026-03-12'],
    ['m4', 'Sahib', '2026-03-12'],
  ]
  const pairs: { t: string; cara: boolean }[] = [
    { t: 'Ana — Sahib · m1', cara: false },
    { t: 'Bala — Ravan · m2', cara: false },
    { t: 'Cara — Vastra · m3', cara: true },
    { t: 'Cara — Ravan · m3', cara: true },
    { t: 'Divya — Sahib · m4', cara: false },
  ]
  const rowY = (i: number) => 80 + i * 30
  const chipY = (i: number) => 76 + i * 30
  const sep = (x1: number, x2: number, y: number): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
  const member = memberRows
    .map((r, i) => {
      const y = rowY(i)
      const isCara = r[0] === 'm3'
      const band = isCara ? `<rect x="16" y="${y - 13}" width="200" height="26" fill="#d97706" fill-opacity="0.08"/>` : ''
      return (
        (i > 0 ? sep(20, 212, y - 10) : '') +
        band +
        `<text x="36" y="${y}" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="76" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="132" y="${y}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`
      )
    })
    .join('')
  const loan = loanRows
    .map((r, i) => {
      const y = rowY(i)
      const isCara = r[0] === 'm3'
      const band = isCara ? `<rect x="544" y="${y - 13}" width="200" height="26" fill="#d97706" fill-opacity="0.08"/>` : ''
      return (
        (i > 0 ? sep(548, 740, y - 10) : '') +
        band +
        `<text x="558" y="${y}" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="600" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="740" y="${y}" text-anchor="end" font-family="${font}" font-size="11" fill="#334155">${r[2]}</text>`
      )
    })
    .join('')
  const chips = pairs
    .map((p, i) => {
      const y = chipY(i)
      const stroke = p.cara ? '#d97706' : '#059669'
      return (
        `<rect x="286" y="${y}" width="208" height="24" rx="5" fill="${stroke}" fill-opacity="0.10" stroke="${stroke}" stroke-width="${p.cara ? '1.3' : '1.2'}"/>` +
        `<text x="390" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${p.t}</text>`
      )
    })
    .join('')
  const connector = (x1: number, y1: number, x2: number, y2: number, kind: 'light' | 'amber' | 'dashed'): string => {
    const dash = kind === 'dashed' ? ' stroke-dasharray="4 3"' : ''
    const color = kind === 'light' ? '#94a3b8' : kind === 'amber' ? '#d97706' : '#dc2626'
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${kind === 'light' ? '1.0' : '1.3'}" stroke-opacity="${kind === 'light' ? '0.8' : '0.9'}"${dash}/>`
  }
  return (
    `<svg viewBox="0 0 ${W} 360" role="img" aria-label="The join board: member's five rows on the left, loan's five on the right, and the matches on mid in the middle. Five pair chips survive the predicate member dot mid equals loan dot mid — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Cara's mid m3 matches two ledger rows, both tinted amber; Esha's dashed connector finds no partner and her empty slot is crossed in warning red. The comma builds 25 pairings; the predicate keeps the 5 matches.">` +
    `<text x="116" y="36" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb">member</text>` +
    `<text x="36" y="56" font-family="${font}" font-size="11" fill="#64748b">mid</text>` +
    `<text x="76" y="56" font-family="${font}" font-size="11" fill="#64748b">name</text>` +
    `<text x="132" y="56" font-family="${font}" font-size="11" fill="#64748b">city</text>` +
    member +
    `<text x="644" y="36" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb">loan</text>` +
    `<text x="558" y="56" font-family="${font}" font-size="11" fill="#64748b">mid</text>` +
    `<text x="600" y="56" font-family="${font}" font-size="11" fill="#64748b">film</text>` +
    `<text x="740" y="56" text-anchor="end" font-family="${font}" font-size="11" fill="#64748b">due</text>` +
    loan +
    `<text x="390" y="36" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the matches on mid</text>` +
    connector(216, rowY(0), 286, 88, 'light') +
    connector(216, rowY(1), 286, 118, 'light') +
    connector(216, rowY(2), 286, 148, 'amber') +
    connector(216, rowY(2), 286, 178, 'amber') +
    connector(216, rowY(3), 286, 208, 'light') +
    connector(216, rowY(4), 286, 238, 'dashed') +
    connector(544, rowY(0), 494, 88, 'light') +
    connector(544, rowY(1), 494, 118, 'light') +
    connector(544, rowY(2), 494, 148, 'amber') +
    connector(544, rowY(3), 494, 178, 'amber') +
    connector(544, rowY(4), 494, 208, 'light') +
    chips +
    `<rect x="286" y="226" width="208" height="24" rx="5" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<text x="398" y="242" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#dc2626">Esha — no loan</text>` +
    `<line x1="296" y1="232" x2="308" y2="244" stroke="#dc2626" stroke-width="1.6"/>` +
    `<line x1="296" y1="244" x2="308" y2="232" stroke="#dc2626" stroke-width="1.6"/>` +
    `<rect x="16" y="296" width="728" height="48" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="380" y="314" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">the comma builds 25 pairings · the predicate member.mid = loan.mid keeps the 5 matches</text>` +
    `<text x="380" y="332" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Esha finds no partner and drops · Cara matches twice and doubles — the ⋈ of chapter 2, typed as clauses</text>` +
    `</svg>`
  )
}

export const blocks31b: Block[] = [
  { kind: 'heading', text: 'The Join and the Rename: the from Clause Takes a List' },
  { kind: 'para', text: 'The questions that made chapter 2 invent the product and the join are the club’s everyday ones. Who has which film out? Which discs share a due date? Which member holds a second title? No single relation answers them — the name lives in member, the film in loan. So the query must reach two tables at once, and SQL’s answer is the least surprising sentence in the language: the **from clause takes a list**. Write from member, loan and the engine builds the Cartesian product — chapter 2’s ×. One tuple of member is paired with every tuple of loan. The price is printed in the arithmetic chapter 2 proved: $5 \\times 5 = 25$ pairings. Five members, each paired with all five ledger rows, matched or not. Ana beside Ravan. Divya beside Vastra. Every nonsense pairing besides. All of them are real rows of the product until a predicate says otherwise.' },
  { kind: 'formula', name: 'The product’s price', latex: '|\\,r_1 \\times r_2\\,| \\;=\\; |r_1| \\cdot |r_2|', note: 'on the club: $5 \\times 5 = 25$ pairings from the comma in from member, loan. This is the join’s raw material, and almost all of it is refuse.' },
  { kind: 'para', text: 'The where clause exists to burn the refuse. The pairs worth keeping are those whose mid agrees. The member who borrowed is the member the ledger names. The predicate that says so is member.mid = loan.mid. The dot is the **qualified name**: mid lives in BOTH relations, every borrower and every ledger row carrying one. So the unqualified name mid would be ambiguous, and the engine refuses the query rather than guess. Qualified, the test reads each of the 25 pairings and keeps the 5 whose two mid values are equal. This is chapter 2’s θ-join — the selection over the product, typed at last as an SQL sentence. The engine’s freedom from chapter 2 still holds underneath. It may evaluate the sentence however it likes, product first or smarter, provided the answer is the 5 matched pairs.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the θ-join in SQL', text: 'A join is a selection over a product: from r, s where θ builds every pairing and keeps exactly the pairs the predicate θ admits. In five-year-old words: a join lines up two lists and keeps the pairs that belong together, like matching each library card to the book it borrowed. The **comma spelling** writes the two steps in two clauses — from member, loan, then where member.mid = loan.mid. The **SQL-92 spellings** — join … on, join … using, natural join — fold both steps into the from clause itself. On the club: 25 pairings built, 5 kept, Esha dropped, Cara doubled.' },
  { kind: 'algorithm', title: 'The join, comma spelling', lines: [
    { code: 'select name, film', note: 'the result keeps the member’s name and the film’s title — one column from each side' },
    { code: 'from member, loan', note: 'the comma builds the product: 25 pairings before any test runs' },
    { code: 'where member.mid = loan.mid;', note: 'the θ — keep a pairing only when its two mids are equal; 5 of 25 pass' },
  ], note: 'The result’s columns come one from each side: name from member, film from loan. The 25-to-5 collapse is the join’s whole job. That is why the algebra called the join the product selected.' },
  { kind: 'figure', caption: 'The join board: member’s five rows on the left, loan’s five on the right, the matches on mid in the middle. Five pair chips survive the predicate — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Cara’s mid m3 matches two ledger rows (amber bands on both sides). Esha’s dashed connector finds no partner and lands on a crossed empty slot.', svg: db31JoinBoardSvg() },
  { kind: 'table', caption: 'The join result, in the engine’s scan order: 5 rows from 25 pairings. Esha appears nowhere — the drop-out witness. Cara appears twice — the doubling witness. Both were chapter 2’s ⋈ witnesses first; the SQL spelling inherits them honestly.', head: ['name', 'film'], rows: [
    ['Ana', 'Sahib'],
    ['Bala', 'Ravan'],
    ['Cara', 'Vastra'],
    ['Cara', 'Ravan'],
    ['Divya', 'Sahib'],
  ] },
  { kind: 'para', text: 'Read the board’s two edges, because they are the join’s whole character. Esha’s connector is dashed and lands on nothing. She owns no loan row, so no pairing of hers survives the equality test, and she appears nowhere in the result. Chapter 2 pinned her as the loanless member, the algebra difference’s survivor. Seat 3.4 will write the SQL spelling (not exists) that names her again. Cara’s connector forks. Her m3 matches Vastra’s row and Ravan’s row, so she appears twice. The join answers in rows of the product, not people, and a census of members must not forget it. Both behaviors belong to the θ-join by definition: it keeps matches only. SQL also ships the forms that keep the unmatched rows, padding the missing side with nulls — the **outer joins**, left, right and full. They are named here and walked no further. Their null-filled padding is exactly the null honesty this seat closes with. You now know what a null side would cost before ever meeting one.' },
  { kind: 'para', text: 'Twenty-five pairings later the query works, and the working query already shows its one annoyance. member.mid = loan.mid is long, and longer queries repeat such tests many times. SQL’s answer is the rename — chapter 2’s ρ typed as the **as clause**. In the from clause, member as m declares m as a second name for member for the duration of the query. from member as m, loan as l lets the predicate shrink to m.mid = l.mid and the select list to m.name, l.film. The rename changes nothing about the result. The same 25 pairings are built, the same 5 survive. It changes only what the relations are called while the query runs. The as keyword itself may be dropped in the from clause in most dialects (from member m means the same). But writing it keeps the intent visible, and visible intent is the whole craft this chapter teaches you.' },
  { kind: 'algorithm', title: 'The join, renamed spelling — the same five rows, shorter names', lines: [
    { code: 'select m.name, l.film', note: 'qualified by the aliases: m is member for this query, l is loan' },
    { code: 'from member as m, loan as l', note: 'the rename clause — ρ typed; nothing about the data moves' },
    { code: 'where m.mid = l.mid;', note: 'the same θ, abbreviated — the same 5 of 25 pairings survive' },
  ], note: 'The result is identical to the comma spelling’s: 5 rows, the same pairs. The rename buys readability and nothing else. In a language meant to be read by humans, that is not nothing.' },
  { kind: 'para', text: 'The as clause also renames COLUMNS, and there its job is presentation. Write select name as member_name, city from member and the result’s column header reads member_name where it would have read name. The data is identical; the label changed. The power matters the moment a result has two same-named columns. A join of member with itself would offer two name columns, and one of them must be relabeled. It matters too when the selected thing is a computed value with no name of its own — later seats compute datediff gaps and rounded fines that need the as clause to be nameable at all. Chapter 2 priced the same two powers as ρ’s two forms. SQL splits them by clause. from-renames name the ranges during the run. select-renames label the result’s columns for you, the reader.' },
  { kind: 'para', text: 'The comma spelling is the oldest form and still everywhere. But the standard’s 1992 revision gave the join its own grammar, and reading other people’s queries demands it. The explicit spelling from member join loan on member.mid = loan.mid says in the from clause what the comma says across two clauses. The join is announced where it happens, and the on clause carries the θ. The **using** form, join … using (mid), names the shared column and lets the engine write the equality itself. And **natural join** — from member natural join loan — is the automatic form. It pairs on ALL the attributes the two schemas share (here, mid alone) and merges the paired column into one in the result. The comma form, written explicitly, has a name too: cross join. from member cross join loan is the same 25 pairings with no predicate attached — the product advertised as the product.' },
  { kind: 'callout', tone: 'insight', title: 'Natural join reads best and bites hardest', text: 'The natural join’s pairing list is read from the SCHEMAS, not from the query. The day a designer adds a second same-named column — a name column in loan for a shelf-mark, say — the natural join’s meaning changes without the query changing at all. It now pairs on mid AND name, silently. The explicit spellings are immune: join … on pins the θ in the query text where any reader can see it. On a frozen world like the club’s, natural join is honest shorthand. On a living schema, write the on clause and let the reader see the pairing.' },
  { kind: 'example', title: 'Illustration 2. Walk the join with the rename.', steps: [
    'Take the two relations: member, five tuples over mid, name, city; loan, five tuples over mid, film, genre, due.',
    'So, the from clause member, loan first builds the product: $5 \\times 5 = 25$ pairings, matched or not.',
    'Now, the predicate member.mid = loan.mid tests every pairing and keeps the matched ones — five survive: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib.',
    'Check the two witnesses: Esha (m5) owns no loan row, so no pairing matches her and she drops; Cara’s m3 matches twice, so she doubles — the join answers in rows of the product, not people.',
    'Now, rename for readability: from member as m, loan as l where m.mid = l.mid, with select m.name, l.film — the same five pairs under shorter names.',
    'Hence the join is chapter 2’s ⋈ typed: 25 pairings in, 5 matches out, one member dropped for want of a match and one doubled for having two.',
  ], answer: 'The 5-row join over the 25-row product; Esha dropped, Cara doubled; the renamed spelling returns the identical five pairs.' },
  { kind: 'heading', text: 'Predicates, Patterns, and Order' },
  { kind: 'para', text: 'Equality tests carry a walk only so far. Real questions are ragged: which titles end in ‘an’, which names begin with A, which identifiers fit a shape. SQL’s answer is the **like** predicate — a pattern test in which two wildcards stand for unknown text. The percent sign % matches any string of any length, including the empty one. The underscore _ matches exactly one character, no more. And — the part every beginner must be told — the pattern must match the WHOLE value, start to finish, not a piece of it. like is written where every other predicate is written, in the where clause. It composes with the connectives: where name like ‘A%’ and city = ‘Pune’ is legal grammar the moment the club needs both tests at once. The pattern walks below are the seat’s pinned like witnesses — one per wildcard position, priced on the club.' },
  { kind: 'algorithm', title: 'The pattern walks', lines: [
    { code: "select name from member where name like 'A%';", note: 'the prefix test: first character A, then anything (or nothing) — 1 of 5 names passes' },
    { code: "select mid, film from loan where film like '%an';", note: 'the suffix test: the title must end in an, no anchor on the front — 2 of 5 ledger rows pass' },
  ], note: 'Both patterns use only %. The underscore waits one paragraph. The tests read the whole value — a pattern is a shape the entire string must fit. That is why %an is a suffix test and not a contains test.' },
  { kind: 'table', caption: 'The pattern results, priced. The prefix test keeps exactly Ana — Bala, Cara, Divya and Esha fail the first character. The suffix test keeps the two Ravan rows. Sahib ends in ib and Vastra in a, so both fail. Ravan ends in an, and there are two of it.', head: ['query', 'rows kept', 'the values'], rows: [
    ['name like ‘A%’ over member', '1', 'Ana'],
    ['film like ‘%an’ over loan', '2', 'Ravan (m2), Ravan (m3)'],
  ] },
  { kind: 'para', text: 'Two honest footnotes complete the pattern craft. First, the wildcards are literal-minded. To search for a value containing a real % or _, the pattern says so with an escape. The escape clause names a character that demotes the next one to literal text, so a title with a genuine underscore can still be found. Second, case. The standard reads patterns case-sensitively, so ‘A%’ and ‘a%’ are different tests. Real engines vary with their collation settings — MySQL’s default is case-insensitive, PostgreSQL’s is not. The club sidesteps the whole question by keeping its data lowercase. The GATE lens notices like early. Pattern-to-result identification is a standing examination trick, and the trick is always the same three questions. What does the pattern demand of the first character? Of the last character? Of the length in between?' },
  { kind: 'para', text: 'The bag honesty cuts one more way. A result with no order by clause has NO guaranteed row order. The engine may hand the rows back in whatever order its scan produced. Two runs of the same query may legally differ. When you need an arrangement, the query says so: **order by** names one or more keys and sorts the result for presentation. The default direction is ascending (asc); desc flips it. You choose the arrangement; the engine simply lays the rows out to match. Multiple keys sort lexicographically — sort by the first key, and within equal first keys by the second. It works exactly like a phone book: surname first, then given name. Chapter 2’s set law said the relation has no order. order by is SQL’s honest confession that sometimes the reader wants one anyway. It is a display choice, priced at the query, never stored in the data.' },
  { kind: 'algorithm', title: 'The two-key sort', lines: [
    { code: 'select name, city', note: 'both columns, so the reader can see the sort keys at work' },
    { code: 'from member', note: 'no where clause — every row is sorted, none refused' },
    { code: 'order by city, name;', note: 'two keys: city first, then name within equal cities; asc is the default direction' },
  ], note: 'The sort is the last station of the pipe. After the rows are chosen, they are arranged. Sorting never changes which rows exist — only the order they are printed in for you.' },
  { kind: 'table', caption: 'The sorted walk, in result order: the city column reads Delhi, Delhi, Nashik, Pune, Pune — the engine’s computed sort of the pinned roster. Within Delhi the names break the tie alphabetically (Bala, Esha); within Pune the same (Ana, Cara). The multiset is unchanged — 5 rows, Delhi twice, Nashik once, Pune twice. Only the presentation moved.', head: ['name', 'city'], rows: [
    ['Bala', 'Delhi'],
    ['Esha', 'Delhi'],
    ['Divya', 'Nashik'],
    ['Ana', 'Pune'],
    ['Cara', 'Pune'],
  ] },
  { kind: 'para', text: 'The last extension is a family, not a clause: the **set operations**, chapter 2’s ∪, ∩ and − typed as keywords between two queries. union merges two results. intersect keeps what both share. except keeps what the first has and the second lacks. The inputs must be compatible — two select lists of the same shape, column for column. That is chapter 2’s arity gate typed. And the discipline is the algebra’s. These are SET operations, so each operand’s duplicates fall away and the result holds each value once. That is the quiet surprise every learner meets. A union of two 2-row bags can answer 2, because the bags were collapsed to sets before the merge. The dedup the select clause refused to do for free is done here as a matter of definition.' },
  { kind: 'algorithm', title: 'The union walk — two selections merged', lines: [
    { code: "select city from member where city = 'Pune'", note: 'arm one: the bag Pune, Pune — Ana and Cara' },
    { code: 'union', note: 'the set merge: collapse each arm, then keep each value once' },
    { code: "select city from member where city = 'Delhi';", note: 'arm two: the bag Delhi, Delhi — Bala and Esha' },
  ], note: 'The two arms are full queries — each with its own from and where. The union stands between them like an operator between operands, which is exactly what it is.' },
  { kind: 'table', caption: 'The union result: 2 rows from 4 input rows — {Delhi, Pune}. The merged set holds each city once. The multiplicities (Pune twice, Delhi twice) died at the set discipline, not at the where clauses.', head: ['city'], rows: [
    ['Delhi'],
    ['Pune'],
  ] },
  { kind: 'para', text: 'Price the collapse once, arithmetic first. Four rows entered the merge — Pune, Pune from the Pune arm and Delhi, Delhi from the Delhi arm — and 2 left. union is set arithmetic (∪), and ∪ holds each element once. When the multiplicities are the point, SQL sells you the bag form: **union all** keeps every input row, duplicates and all. The same walk spelled union all answers 4. In five-year-old words: plain union tidies the pile into one of each; union all keeps the pile exactly as it fell. The same split runs through the family. intersect and except deduplicate by definition, and their bag forms (intersect all, except all) exist in the standard too. The chapter’s craft habit is one sentence: read the keyword, then read the discipline. all present, bags; all absent, sets.' },
  { kind: 'algorithm', title: 'The intersect walk — what the two tests share', lines: [
    { code: "select film from loan where due = '2026-03-02'", note: 'arm one: the films due on the second — Sahib, Vastra' },
    { code: 'intersect', note: 'keep what both arms hold, each value once' },
    { code: "select film from loan where genre = 'classic';", note: 'arm two: the classic titles — Sahib, twice over (m1 and m4)' },
  ], note: 'Two arms, two bag results, one shared value. The intersection is the club’s classic-due-on-the-second census. Its answer is a single title.' },
  { kind: 'table', caption: 'The intersect result: {Sahib} — one row. The due-on-the-second arm holds {Sahib, Vastra}. The classic arm holds {Sahib}. The shared value is Sahib alone, because Vastra is a thriller, not a classic.', head: ['film'], rows: [
    ['Sahib'],
  ] },
  { kind: 'para', text: 'except completes the trio and needs no new reading. It is the algebra’s difference — the first arm minus the second. On the club, the non-classic titles fall out in one step. The loan ledger’s films are Sahib, Ravan and Vastra — three distinct values over its five rows. The classic arm holds {Sahib}. The except keeps {Ravan, Vastra}, 2 rows. With the three operations, the clause census of this seat is complete. select and from built the pipe. where and like grew the predicate grammar. order by arranged the display. union, intersect and except composed whole queries out of smaller ones. What the walks have quietly assumed so far is that every cell holds a value. The next section asks what happens when a cell holds nothing. The answer costs SQL its two-valued logic.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE lens — where this seat’s sets live', text: 'Section 9’s database sets are, at their core, exactly this seat’s walks. Write the select-from-where sentence for a stated question. Identify the result of a given query. Read a like pattern. Trace a join and a set operation. Know precisely what distinct and order by change. UGC NET’s Unit 4 asks the same craft in different words. Every exercise below is written to that register — a question, a query, an honest result. The walk from question to result is the skill the marks are for.' },
]

// ---------------------------------------------------------------------------
// seat 31 part part-db31-c.ts
// ---------------------------------------------------------------------------

// part-db31-c.ts — CS RUN 55, seat 3.1 'The Basic Structure Walked', last third:
// the null honesty (the hypothetical sixth member, the three-valued logic, the
// is-null rescue, the chapter close into seat 3.2's DDL doorstep), then the
// quiz (pinned key V-DB31: [3, 2, 0, 4, 1]) and the exercises. Builders: the
// body figure db31NullLadderSvg plus the two SOLUTION builders —
// db31BagPanelSvg (bag vs distinct) and db31NullVerdictSvg (the four city
// tests' verdicts) — used in the exercises' figures fields below.

function db31NullLadderSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const gate = (y: number): string =>
    `<rect x="250" y="${y}" width="200" height="56" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>`
  const chip = (y: number, label: string, fill: string): string =>
    `<rect x="360" y="${y}" width="76" height="22" rx="11" fill="${fill}"/>` +
    `<text x="398" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#ffffff">${label}</text>`
  const lane = (y: number, stroke: string, fillOp: string): string =>
    `<rect x="510" y="${y}" width="230" height="56" rx="8" fill="${stroke}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="1.4"/>`
  return (
    `<svg viewBox="0 0 ${W} 352" role="img" aria-label="The three-valued ladder, walked on a hypothetical sixth member whose city is null. The row card meets three gates: city equals Pune reads unknown; city not-equal Pune reads unknown; city is null reads true. The unknown lane catches the first two verdicts and the row drops from both; the false lane is shown for the ladder's completeness; the true lane catches the is-null verdict and keeps the row. True keeps, false refuses, unknown refuses too.">` +
    `<rect x="16" y="70" width="190" height="84" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="111" y="92" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">Farid · m6</text>` +
    `<text x="111" y="114" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626">city = null</text>` +
    `<text x="111" y="136" text-anchor="middle" font-family="${font}" font-size="11" fill="#64748b">not zero · not empty text — unknown</text>` +
    `<line x1="206" y1="112" x2="246" y2="98" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    `<line x1="206" y1="112" x2="246" y2="178" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    `<line x1="206" y1="112" x2="246" y2="258" stroke="#94a3b8" stroke-width="1.1" marker-end="url(#db31nl-arr)"/>` +
    gate(70) +
    `<text x="260" y="102" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city = 'Pune'</text>` +
    chip(87, 'unknown', '#d97706') +
    gate(150) +
    `<text x="260" y="182" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city &lt;&gt; 'Pune'</text>` +
    chip(167, 'unknown', '#d97706') +
    gate(230) +
    `<text x="260" y="262" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">city is null</text>` +
    chip(247, 'true', '#059669') +
    `<line x1="450" y1="98" x2="506" y2="86" stroke="#d97706" stroke-width="1.4" marker-end="url(#db31nl-arr2)"/>` +
    `<line x1="450" y1="178" x2="506" y2="114" stroke="#d97706" stroke-width="1.4" marker-end="url(#db31nl-arr2)"/>` +
    `<line x1="450" y1="258" x2="506" y2="258" stroke="#059669" stroke-width="1.4" marker-end="url(#db31nl-arr3)"/>` +
    lane(70, '#d97706', '0.08') +
    `<text x="614" y="102" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#d97706">unknown — the row drops</text>` +
    `<line x1="720" y1="92" x2="732" y2="104" stroke="#dc2626" stroke-width="1.8"/>` +
    `<line x1="720" y1="104" x2="732" y2="92" stroke="#dc2626" stroke-width="1.8"/>` +
    lane(150, '#94a3b8', '0.45') +
    `<text x="614" y="182" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#64748b">false — the row drops too</text>` +
    `<line x1="720" y1="172" x2="732" y2="184" stroke="#dc2626" stroke-width="1.8"/>` +
    `<line x1="720" y1="184" x2="732" y2="172" stroke="#dc2626" stroke-width="1.8"/>` +
    lane(230, '#059669', '0.08') +
    `<text x="614" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">true — the row is kept</text>` +
    `<path d="M 718 258 L 724 264 L 734 250" fill="none" stroke="#059669" stroke-width="1.8"/>` +
    `<rect x="16" y="302" width="728" height="40" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="380" y="318" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">the verdicts: city = ‘Pune’ → unknown · city &lt;&gt; ‘Pune’ → unknown · city is null → true</text>` +
    `<text x="380" y="336" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the where clause keeps only true — the null row drops from both value walks and returns only to the hole-test</text>` +
    `<defs>` +
    `<marker id="db31nl-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker>` +
    `<marker id="db31nl-arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker>` +
    `<marker id="db31nl-arr3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker>` +
    `</defs>` +
    `</svg>`
  )
}

function db31BagPanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const bag: [string, string][] = [
    ['Pune', '— Ana'],
    ['Delhi', '— Bala'],
    ['Pune', '— Cara'],
    ['Nashik', '— Divya'],
    ['Delhi', '— Esha'],
  ]
  const set: [string, string][] = [
    ['Delhi', '— Bala · Esha'],
    ['Nashik', '— Divya'],
    ['Pune', '— Ana · Cara'],
  ]
  const bagChips = bag
    .map((c, i) => {
      const y = 112 + i * 26
      return (
        `<rect x="40" y="${y}" width="80" height="24" rx="4" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="1.1"/>` +
        `<text x="80" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${c[0]}</text>` +
        `<text x="126" y="${y + 16}" font-family="${font}" font-size="11.5" fill="#64748b">${c[1]}</text>`
      )
    })
    .join('')
  const setChips = set
    .map((c, i) => {
      const y = 116 + i * 32
      return (
        `<rect x="420" y="${y}" width="80" height="24" rx="4" fill="#059669" fill-opacity="0.12" stroke="#059669" stroke-width="1.2"/>` +
        `<text x="460" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${c[0]}</text>` +
        `<text x="508" y="${y + 16}" font-family="${font}" font-size="11.5" fill="#64748b">${c[1]}</text>`
      )
    })
    .join('')
  return (
    `<svg viewBox="0 0 ${W} 300" role="img" aria-label="The bag-versus-distinct panel: on the left, select city from member as the bag — five chips in scan order, Pune, Delhi, Pune, Nashik, Delhi, each tagged with its owner. The distinct gate sits between the panels. On the right, select distinct city as the set — three chips, Delhi, Nashik, Pune, with their owners listed beside them. Five rows collapse to three; the multiplicities die at the gate.">` +
    `<rect x="16" y="64" width="234" height="196" rx="8" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="133" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the bag — 5 rows</text>` +
    `<text x="133" y="100" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">select city from member</text>` +
    bagChips +
    `<rect x="286" y="64" width="64" height="196" rx="8" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<text x="318" y="166" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">distinct</text>` +
    `<line x1="252" y1="162" x2="280" y2="162" stroke="#334155" stroke-width="1.4" marker-end="url(#db31bp-arr)"/>` +
    `<line x1="352" y1="162" x2="390" y2="162" stroke="#334155" stroke-width="1.4" marker-end="url(#db31bp-arr)"/>` +
    `<rect x="396" y="64" width="316" height="196" rx="8" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="554" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the set — 3 rows</text>` +
    `<text x="554" y="100" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">select distinct city from member</text>` +
    setChips +
    `<text x="16" y="286" font-family="${font}" font-size="12" fill="#334155">the bag keeps every row the scan produced · the set keeps each value once — distinct is the word that buys chapter 2’s π</text>` +
    `<defs><marker id="db31bp-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `</svg>`
  )
}

function db31NullVerdictSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const row = (top: number, test: string, verdict: string, verdictFill: string, action: string, actionColor: string): string =>
    `<text x="40" y="${top + 26}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${test}</text>` +
    `<rect x="396" y="${top + 9}" width="68" height="24" rx="12" fill="${verdictFill}"/>` +
    `<text x="430" y="${top + 25}" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#ffffff">${verdict}</text>` +
    `<text x="630" y="${top + 26}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="${actionColor}">${action}</text>`
  return (
    `<svg viewBox="0 0 ${W} 320" role="img" aria-label="The verdict panel for Farid's null-city row: four city tests with their verdicts and the where clause's action. City equals Pune reads unknown and the row drops; city not-equal Pune reads unknown and the row drops; city is null reads true and the row is kept; city is not null reads false and the row drops. Only the hole-test keeps the row.">` +
    `<rect x="180" y="16" width="400" height="32" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="36" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#dc2626">Farid (m6) — city = null</text>` +
    `<text x="170" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the test</text>` +
    `<text x="430" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the verdict</text>` +
    `<text x="630" y="72" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">the where clause</text>` +
    `<rect x="24" y="88" width="712" height="176" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<line x1="24" y1="132" x2="736" y2="132" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="24" y1="176" x2="736" y2="176" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="24" y1="220" x2="736" y2="220" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="340" y1="88" x2="340" y2="264" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    `<line x1="530" y1="88" x2="530" y2="264" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.7"/>` +
    row(88, "city = ‘Pune’", 'unknown', '#d97706', 'row drops', '#dc2626') +
    row(132, 'city &lt;&gt; ‘Pune’', 'unknown', '#d97706', 'row drops', '#dc2626') +
    row(176, 'city is null', 'true', '#059669', 'row kept', '#059669') +
    row(220, 'city is not null', 'false', '#64748b', 'row drops', '#dc2626') +
    `<text x="380" y="298" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">unknown refuses like false — the where clause keeps only true · is null is the test that reads true for the hole itself</text>` +
    `</svg>`
  )
}

export const blocks31c: Block[] = [
  { kind: 'heading', text: 'The Null Honesty: When a Cell Holds Nothing' },
  { kind: 'para', text: 'Real ledgers have holes. A new member joins, and the clerk never learns their city. A film goes out, and the return date is simply not known yet. A fine is recorded, and the payment stays open. Picture the class register: a name written neatly, and the city line left blank because nobody knows it yet. SQL’s answer to the hole is **null** — a marker that the value is absent, not known, not applicable yet. The definition is worth every word of its emphasis. null is not zero — a zero fine is a fine that was measured. It is not the empty string — an empty city cell would claim the member lives in a place named ‘nothing’. And it is not a blank left by a careless clerk. The engine reads that blank as information: the value does not exist here. null is the database’s written confession that this cell’s true value is unknown. The club’s world has been queried since chapter 2 with every cell full. Now it is about to grow its first hole, as a supposition the engine itself models.' },
  { kind: 'para', text: 'Walk the supposition with the engine’s honesty. Say the club admits a sixth member — (m6, Farid, null) — and then asks the two natural questions. Which members live in Pune? And which do not? The first walk, where city = ‘Pune’, cannot read Farid’s cell as a match. There is no value to compare. SQL refuses to guess: the comparison null = ‘Pune’ does not read false. It reads **unknown**, a third truth value standing between the two. The second walk, where city is not ‘Pune’ (the not-equal test), hits the same wall. It is still a comparison with an unknown on one side, and it reads unknown too. And here is the rule that gives the whole section its teeth. The where clause keeps only rows whose predicate reads TRUE. unknown is refused exactly as false is. Farid’s row drops from both walks. He is not in the Pune list and not in the not-Pune list. The two answers together no longer cover the roster.' },
  { kind: 'figure', caption: 'The three-valued ladder, walked on the hypothetical sixth member. Farid’s null-city row meets the two value tests and the rescue test. city = ‘Pune’ reads unknown and the row drops. city not-equal ‘Pune’ reads unknown and the row drops again. city is null — the test about the hole itself — reads true and keeps him. True keeps, false refuses, and unknown refuses too. The where clause is a two-lane gate in a three-valued world.', svg: db31NullLadderSvg() },
  { kind: 'para', text: 'The third truth value needs connectives of its own. The standard’s tables are worth reading once, carefully. The new rows are the ones unknown touches. A conjunction with an unknown operand is unknown unless the other operand is already false. A disjunction with an unknown operand is true unless the other operand is already false. Read two examples off the table and the pattern is clear. true and unknown is unknown, because the conjunction cannot be sure. true or unknown is true, because the disjunction already has what it needs and the unknown side cannot spoil it. The negation completes the census. not true is false. not false is true. not unknown is unknown. The refusal to guess is closed under the connectives, not just the comparisons. Keep one promise in mind as you read them: SQL never guesses, and neither should you.' },
  { kind: 'table', caption: 'The three-valued connectives, the standard’s tables. The false row behaves as two-valued logic always did. The unknown rows are the newcomers. The negation, listed here in prose: not true is false, not false is true, not unknown is unknown.', head: ['p', 'q', 'p and q', 'p or q'], rows: [
    ['true', 'true', 'true', 'true'],
    ['true', 'unknown', 'unknown', 'true'],
    ['true', 'false', 'false', 'true'],
    ['unknown', 'unknown', 'unknown', 'unknown'],
    ['unknown', 'false', 'false', 'unknown'],
    ['false', 'false', 'false', 'false'],
  ] },
  { kind: 'derivation', title: 'The two-gate verdict, priced', statement: 'A row with city = null meets where city = ‘Pune’ and where city is not ‘Pune’. Both gates must be walked. You will see why the row survives neither — and why a third test is needed.', steps: [
    { label: 'Gate one', formula: '\\text{null} = \\text{Pune} \\;\\Rightarrow\\; \\text{unknown}', explanation: 'the comparison needs two values and has one. SQL refuses to invent the missing side, so the test reads unknown — not false, a third verdict.' },
    { label: 'Gate two', formula: '\\text{null} \\neq \\text{Pune} \\;\\Rightarrow\\; \\text{unknown}', explanation: 'not-equal is the same comparison wearing the other sign. An unknown on either side leaves the whole test unknown.' },
    { label: 'The gate’s rule', formula: '\\text{where keeps } t \\iff \\theta(t) = \\text{true}', explanation: 'the where clause admits only true. unknown and false both drop the row. That is why the same row can be lost by two opposite tests.' },
    { label: 'The rescue', formula: '\\text{city is null} \\;\\Rightarrow\\; \\text{true}', explanation: 'is null does not compare a value — it asks whether the hole exists. For Farid’s row the hole is real, so the test reads true and the gate admits him.' },
  ], result: 'The null row drops from = ‘Pune’ and from the not-equal walk alike — both read unknown. Only is null reads true. The drop from both sides is the pinned verdict, and the rescue is a different kind of test.' },
  { kind: 'para', text: 'The rescue test deserves its own paragraph, because it is the ONLY honest way to ask about holes. is null — and its negation is not null — does not compare values. It asks directly whether the cell is filled or empty. So it always has a definite answer: true or false, never unknown. where city is null returns exactly the rows whose city holds the marker. where city is not null returns exactly the rows with real values. The grammar is a trap for hands trained on equality. Write city = null and the query is not an error. It is a comparison against null, which reads unknown for every row, including the null ones, and returns NOTHING, always. The equation test cannot see the hole. is null can. Ask about the hole itself, and the engine can answer you honestly.' },
  { kind: 'algorithm', title: 'The rescue walks — and the standing trap', lines: [
    { code: 'select name from member where city is null;', note: 'the hole-seekers: exactly the rows whose city holds the marker — on the supposition, Farid alone' },
    { code: 'select name from member where city is not null;', note: 'the filled cells: the original five — the negation flips the verdict honestly' },
    { code: 'select name from member where city = null;', note: 'the trap: a comparison against null reads unknown for every row — this query returns nothing, always' },
  ], note: 'The first two are the honest pair. The third is the error every SQL course must name. The engine runs it without complaint. Silence, not an error message, is how three-valued logic punishes the wrong question.' },
  { kind: 'callout', tone: 'warn', title: 'The three traps null sets for the unwary', text: 'First trap: = null never finds anything. The comparison form reads unknown universally, and the is null form is the only finder. Second trap: null in arithmetic propagates. A computed expression over an unknown reads unknown, so a value computed from an unrecorded base is itself unrecorded, not zero. Third trap: null in aggregates is skipped. The counting and averaging functions of seat 3.3 quietly ignore null cells, so a column with holes counts fewer than the table has rows. None of the three is a bug. All three are the three-valued logic being consistent — and all three are standing examination questions waiting for you. Learn the three now, and they cannot bite you later.' },
  { kind: 'para', text: 'Chapter 2’s calculus was where the model met logic, and it was strictly two-valued. A tuple either satisfied the predicate or did not. The set-builder collected exactly the satisfying ones. The law of excluded middle — every statement is true or false — held by construction. SQL’s where clause lives in a three-valued logic that logicians had studied long before databases needed it. Kleene’s strong tables were among them, built for partially defined functions. The price is visible in this section’s arithmetic: a row can satisfy neither θ nor its negation. The model’s completeness instinct — the two answers should cover the roster — is not a law in SQL. It is a property of two-valued data. null breaks it on purpose, because the honest alternative is guessing. That is the standard’s real position. Refuse to invent facts, and let the reader ask for the holes by name.' },
  { kind: 'para', text: 'The seat closes its census. Written and priced today: the query sentence itself — from naming the range, where keeping the rows, select keeping the columns. The bag honesty, and the distinct keyword that buys the set back. The join, with its comma, its as-renames and its SQL-92 spellings. The predicate extensions — like with its two wildcards, order by with its keys and directions. The set operations union, intersect and except, with their all-forms. And the null honesty — three-valued logic and the is-null rescue. One admission makes the chapter’s next step inevitable. Every query above ran against tables nobody has declared in SQL yet. The tables exist as the club’s pinned world — chapter 2’s mathematics and this chapter’s shared ground. But the create-table sentences, the type census, and the insert-update-delete lifecycle that moves real rows are seat 3.2’s work. That is the declaration the queries have been borrowing all along.' },
  { kind: 'terms', items: [
    { term: 'null', def: 'the marker for an absent, unknown value — not zero, not the empty string. In five-year-old words: the box is there, but nobody has written anything in it yet. The engine’s written confession that the cell’s true value does not exist in the store.' },
    { term: 'unknown', def: 'the third truth value — a comparison involving null reads unknown. The where clause refuses it exactly as it refuses false.' },
    { term: 'three-valued logic', def: 'the logic of true, false and unknown that SQL’s predicates live in. Its connective tables descend from Kleene’s strong tables for partially defined functions.' },
    { term: 'is null / is not null', def: 'the direct test of nullity — it asks whether the hole exists rather than comparing a value. So it always reads true or false, never unknown.' },
  ] },
  { kind: 'callout', tone: 'exam', title: 'The examination habit this seat leaves you with', text: 'When a question’s table or predicate shows a null, answer in three values before answering in rows. Which tests read unknown? Therefore which rows drop? Therefore what does the is-null form return? Both lines this book serves set exactly that chain as a question, and the chain is four moves long. Spot the null. Price the comparison. Apply the true-only rule. Rescue with is null when the question asks.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'select city from member runs on the pinned roster. What exactly comes back, and under which discipline?', options: [
      'Three rows — Pune, Delhi, Nashik — because projecting a column is the algebra’s π, and π is a set operation.',
      'Five rows — but the engine deletes the duplicate values before handing the result to you.',
      'Four rows — one row per city value, plus a header row carrying the count.',
      'Five rows — SQL’s result is a bag: Pune twice, Delhi twice, Nashik once, duplicates kept until a written distinct collapses them.',
      'Zero rows — city is not member’s key, and only key columns may be projected.',
    ], answer: 0, explain: 'The bag law is the whole answer. The projection reads one city value per tuple in scan order — Pune, Delhi, Pune, Nashik, Delhi — and SQL keeps every read, multiplicities included, until distinct is written. Option 0 answers select distinct city, the 3-row set result the dedup buys — a different query. Option 1 invents a silent cleanup: nothing is deleted unless distinct says so, and the five-row bag IS the honest answer. Option 2 invents arithmetic — no count header exists in a select list that names no aggregate. Option 4 invents a key-only projection rule: any column may be projected, and the key law governs the uniqueness of rows, never the select list.' },
    { q: 'select name, film from member, loan where member.mid = loan.mid runs on the pinned world. Why does it return exactly 5 rows, and what happens to Esha?', options: [
      '25 rows — the comma builds the product, and the where clause cannot reduce a product.',
      '6 rows — Esha is kept, her film side filled with a blank.',
      '5 rows — the predicate keeps only the mid-matched pairings; Esha owns no loan row, so no pairing matches her and she drops; Cara matches twice and appears in two rows.',
      '4 rows — one row per borrowing member, since a member holds at most one film.',
      '5 rows — because natural join keeps every member row whether or not it matches.',
    ], answer: 0, explain: 'The θ-join reading: the comma builds 25 pairings, and the equality test keeps the 5 whose mids agree — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Option 0 forgets that the where clause runs after the product and filters it — that is the whole design of the comma spelling. Option 1 describes an outer join, the form that pads unmatched rows with nulls. The comma form has no such mercy, and Esha drops. Option 3 counts borrowing members (4) instead of matched rows (5) — and the roster itself contradicts the at-most-one-film claim, since Cara holds two. Option 4 reaches the right count by the wrong law: natural join also drops unmatched rows, so Esha would drop there too. The 5 comes from the matches, not from any keep-everyone rule.' },
    { q: 'The pattern walk: select name from member where name like ‘A%’. What comes back, and why exactly that?', options: [
      'Exactly Ana — the pattern demands a name whose first character is A, with anything (or nothing) after, and Ana is the only such name.',
      'Ana and Cara — every name containing the letter a anywhere passes a % pattern.',
      'All five names — % matches anything at all, so the pattern cannot refuse anyone.',
      'No rows — like matches only whole values, and no member is literally named A.',
      'Exactly Esha — the pattern reads from the end of the string, and sha is its tail.',
    ], answer: 1, explain: 'like tests the whole string against the pattern. % matches any suffix of any length, so ‘A%’ requires the first character to be A — and among Ana, Bala, Cara, Divya, Esha, only Ana begins with A. Option 1 confuses like with contains: % is anchored by what precedes it, and a contains-test would need ‘%a%’, a different pattern. Option 2 forgets the literal A before the % — every surviving value must begin with it, so four names fail at the first character. Option 3 mistakes the pattern for a bare equality: % makes it a shape test, not a constant test. Option 4 scrambles the reading direction: patterns read left to right, first character first, and ‘A%’ never looks at the tail.' },
    { q: '(select city from member where city = ‘Pune’) union (select city from member where city = ‘Delhi’) — how many rows result, and what are they?', options: [
      'Four rows — Pune, Pune, Delhi, Delhi: union stacks the two results the way union all would.',
      'Five rows — one per member, since both selections draw on the same roster.',
      'Three rows — Pune, Delhi and Nashik, because union also rescans the cities the where clauses refused.',
      'One row — the two arms query the same table, so union merges them into a single value.',
      'Two rows — Delhi and Pune: union is a set operation, and it removes duplicates even though each arm carries its city twice.',
    ], answer: 2, explain: 'Each arm returns a 2-row bag — Pune, Pune and Delhi, Delhi — and union merges them under the set discipline. Duplicates fall away, leaving Delhi and Pune, 2 rows. Option 0 is the honest answer to the union all spelling, which keeps the bag; the bare union never does. Option 1 ignores the where clauses, which each arm applies before the merge — five members enter two tests, four rows exit the arms. Option 2 invents a rescan: set operations see only their inputs, and neither arm’s input contains Nashik, so Nashik cannot appear. Option 3 confuses union with a merge into one value — the arms hold distinct values, and both survive the dedup side by side.' },
    { q: 'A sixth member, Farid, sits in member with city = null — the clerk never recorded it. Which rows survive where city is not ‘Pune’ (the not-equal walk), and which test would keep Farid’s row?', options: [
      'All six rows — not-equal keeps everything that is not literally Pune, and null is not Pune.',
      'Three — Bala, Divya and Esha; Farid’s comparison reads unknown, and the where clause keeps only rows whose predicate is true.',
      'Four — Bala, Divya, Esha and Farid, because not-equal is the complement of equal, and Farid is not equal to Pune.',
      'Two — Bala and Esha; Divya’s Nashik also fails, since Nashik is not Pune either.',
      'No rows at all — one null cell poisons the whole result, so the where clause refuses everything.',
    ], answer: 3, explain: 'The three-valued walk: Bala’s Delhi, Divya’s Nashik and Esha’s Delhi all read true against the not-equal test and survive. Farid’s null against ‘Pune’ reads unknown — not true — and the where clause drops it exactly as it would drop a false. Option 0 treats null as the value ‘not Pune’; null is not a value at all. It is the absence of one, and the comparison has no value to work with. Option 2 applies two-valued complement logic — the complement of unknown is still unknown, which is the whole lesson. Option 3 miscomputes the old roster: Nashik is not Pune, so Divya’s test reads true and she survives alongside Bala and Esha. Option 4 overstates the poison: unknown refuses only the row whose own comparison went unknown, and the other three rows are untouched.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'The projection census. Run it by hand: (a) select name from member; (b) select city from member; (c) select distinct city from member. Give each result and its row count. Name the law that separates (b) from (c).', solution: [
        'Take the roster first: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
        'So, (a) projects name: every tuple contributes its name and no two reads collide — Ana, Bala, Cara, Divya, Esha — 5 rows.',
        'Now, (b) projects city: the scan reads Pune, Delhi, Pune, Nashik, Delhi and the bag keeps all five reads — 5 rows, with Pune twice (Ana, Cara) and Delhi twice (Bala, Esha), Nashik once.',
        'Check (c): the distinct keyword collapses the bag to its set — Delhi, Nashik, Pune — 3 rows, the collapse the panel draws. The two lost rows were pure multiplicity.',
        'Hence the law: SQL’s default result is a bag (duplicates kept, multiplicities honest), and distinct is the word that buys chapter 2’s set. The difference between (b) and (c) is a choice, visible in the query text.',
      ], answer: '(a) 5 rows; (b) 5 rows — the bag Pune 2, Delhi 2, Nashik 1; (c) 3 rows — Delhi, Nashik, Pune; the law is the bag-versus-set discipline, priced by the word distinct.', figures: [
        { caption: 'The bag-versus-distinct panel: the five city chips the scan produced (left, each tagged with its owner) pass the distinct gate and collapse to the three-value set (right, owners listed beside each value). 5 rows in, 3 rows out — the multiplicities dying at the gate.', svg: db31BagPanelSvg() },
      ] },
      { q: 'The Pune walk, arranged. Write and run: (a) the query listing the members whose city is Pune; (b) the same walk arranged alphabetically by name with order by. Give both results. Say which clause did the keeping and which the arranging.', solution: [
        'Take the predicate first: city = ‘Pune’ — an equality test the engine reads once per row of the range.',
        'So, walk the roster under the test: Ana’s Pune passes; Bala’s Delhi fails; Cara’s Pune passes; Divya’s Nashik fails; Esha’s Delhi fails.',
        'Now, the survivors: Ana and Cara — 2 of 5 — with the where clause having done the keeping and the select clause having chosen the columns.',
        'Check the arranging: order by name sorts the survivors for display — Ana, then Cara. Without it the engine’s row order would not be guaranteed at all.',
        'Hence (a) returns {Ana, Cara} in the scan’s order and (b) returns the same two names alphabetically. Filter first, sort last — and the sort never changes which rows exist.',
      ], answer: '(a) Ana and Cara; (b) Ana, then Cara — where kept the rows, order by arranged them for display.' },
    ] },
    { level: 'L2', questions: [
      { q: 'The join audit. For select name, film from member, loan where member.mid = loan.mid: count the pairings the comma builds. Count the pairings the predicate keeps. Name the five matched pairs. Say which member drops and which doubles — with the reason for each.', solution: [
        'Take the comma first: from member, loan builds the Cartesian product — $5 \\times 5 = 25$ pairings before any test runs.',
        'So, the predicate member.mid = loan.mid reads each pairing and keeps exactly the mid-matched ones.',
        'Now, walk the mids: loan’s mid column reads m1, m2, m3, m3, m4 — so the matches are Ana-Sahib (m1), Bala-Ravan (m2), Cara-Vastra (m3), Cara-Ravan (m3), Divya-Sahib (m4): 5 rows.',
        'Check the two edges: Esha (m5) owns no loan row — no pairing of hers matches, so she drops from the result entirely. Cara’s m3 matches two ledger rows, so she appears twice. The join answers in rows of the product, not people.',
        'Hence the arithmetic: 25 pairings in, 5 matches out — chapter 2’s θ-join typed as comma plus where, or as join … on. The witnesses are the same witnesses chapter 2 pinned.',
      ], answer: '25 pairings → 5 matches: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib; Esha drops (no loan row), Cara doubles (two loan rows).' },
      { q: 'The pattern and sort walk. (a) Which loan rows does film like ‘%an’ keep, and why does the pattern catch both? (b) Which member names does name like ‘_a%’ keep? (c) Arrange the whole roster with order by name desc and list the result.', solution: [
        'Take the pattern shapes first: % matches any string of any length (including the empty one), _ matches exactly one character, and the pattern must fit the WHOLE value.',
        'So, (a): ‘%an’ demands the value end in an — Ravan ends in an; Sahib and Vastra do not; both Ravan rows (m2’s and m3’s) survive: 2 rows.',
        'Now, (b): ‘_a%’ demands the second character be a with anything after — Bala (B-a) and Cara (C-a) pass; Ana’s second character is n, Divya’s is i, Esha’s is s: 2 rows.',
        'Check (c): order by name desc sorts the whole roster by name, descending — Esha, Divya, Cara, Bala, Ana. The desc direction flips the default ascending walk.',
        'Hence (a) the two Ravan rows, (b) Bala and Cara, (c) Esha, Divya, Cara, Bala, Ana — pattern first, sort last, each priced in its own clause and each honest to its wildcard.',
      ], answer: '(a) the two Ravan rows; (b) Bala and Cara; (c) Esha, Divya, Cara, Bala, Ana.' },
    ] },
    { level: 'L3', questions: [
      { q: 'The set-operations census. Compute by hand: (a) (select city from member where city = ‘Pune’) union (select city from member where city = ‘Delhi’); (b) the same pair with union all; (c) (select film from loan where due = ‘2026-03-02’) intersect (select film from loan where genre = ‘classic’); (d) (select film from loan) except (select film from loan where genre = ‘classic’). Give each result and its row count.', solution: [
        'Take the arms first: (a)’s Pune arm returns the bag Pune, Pune (Ana, Cara) and the Delhi arm returns Delhi, Delhi (Bala, Esha) — four input rows in all.',
        'So, (a): union is a set operation — collapse each arm, then merge — and the result is {Delhi, Pune}: 2 rows from 4 inputs.',
        'Now, (b): union all is the bag form — every input row kept, duplicates and all — so the same walk answers 4 rows: Pune, Pune, Delhi, Delhi.',
        'Check (c): the due arm holds the bag Sahib, Vastra. The classic arm holds Sahib, Sahib (m1 and m4). intersect collapses each arm and keeps the shared value — {Sahib}: 1 row.',
        'Now, (d): except keeps the first arm’s values absent from the second — the ledger’s distinct films {Sahib, Ravan, Vastra} minus the classics {Sahib} — leaving {Ravan, Vastra}: 2 rows.',
        'Hence the census: (a) 2, (b) 4, (c) 1, (d) 2 — chapter 2’s ∪, ∩ and − typed as union, intersect and except, each with its dedup honesty and union all refusing it.',
      ], answer: '(a) {Delhi, Pune} — 2 rows; (b) 4 rows; (c) {Sahib} — 1 row; (d) {Ravan, Vastra} — 2 rows.' },
      { q: 'The null audit. A sixth member enrols: insert into member values (‘m6’, ‘Farid’, null) — the clerk never recorded Farid’s city. (a) Which rows survive where city = ‘Pune’? (b) Which survive where city is not ‘Pune’? (c) Which test brings Farid back, and what does each of the four city tests read for his row?', solution: [
        'Take the row first: Farid’s city cell holds null — not the string ‘Pune’, not empty text, but the marker that the value is unknown.',
        'So, (a): null = ‘Pune’ compares an unknown to a value and reads unknown — not true — and the where clause keeps only true: Farid’s row drops.',
        'Now, (b): the not-equal test is still a comparison with an unknown on one side, and it reads unknown too — Farid’s row drops from this walk as well.',
        'Check the ladder: the two verdicts are the amber lane — the row is neither in nor out by the value tests. Only a test about the hole itself can read true.',
        'Now, (c): city is null reads true for Farid (the hole is real) and city is not null reads false. The four tests read unknown, unknown, true, false — and only is null keeps him.',
        'Hence the honesty: a null row drops from both value walks and survives only the is-null test — three-valued logic, priced at one row of one table.',
      ], answer: '(a) Farid drops — unknown; (b) Farid drops again — unknown; (c) city is null reads true and keeps him; the four tests read unknown, unknown, true, false.', figures: [
        { caption: 'The verdict panel for Farid’s null-city row: the four city tests with their verdicts and the where clause’s action. unknown and unknown drop the row. true keeps it. false drops it. Only the hole-test, is null, reads true.', svg: db31NullVerdictSvg() },
      ] },
    ] },
  ] },
]


const lesson31: Lesson = {
  id: 'db-basic-structure-walked',
  number: '3.1',
  title: 'The Basic Structure Walked',
  concepts: [
          'The transversal of languages: SQL next to the algebra',
          'The single-relation walk: select, from, where',
          'The bag honesty and the distinct discipline',
          'The join and the rename: comma, as, the SQL-92 forms',
          'The predicate extensions: like, order by, the set operations',
          'The null honesty: three-valued logic at the where gate',
  ],
  objectives: [
          'Walk every basic query shape on the film club, and read its exact row census with your own eyes',
          'Price the bag-versus-set honesty for yourself: duplicates, distinct, and the union-all escape',
          'Write the join four ways — comma-plus-where, join-on, natural, cross — and rename with as',
          'Run the predicate extensions: like patterns, order-by walks, union, intersect, except',
          'Apply the three-valued null discipline: unknown at the gate, is null as the rescue',
  ],
  prerequisites: ['db-relations-tuples-keys', 'db-relational-algebra-proved'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks31a,
    ...blocks31b,
    ...blocks31c,
  ],
}
