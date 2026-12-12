import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 31 part part-db31-a.ts
// ---------------------------------------------------------------------------

// part-db31-a.ts — CS RUN 55, seat 3.1 'The Basic Structure Walked', first third:
// the opening (SQL as the algebra's industrial voice — the System R echo, the
// standard's seven-part census, the chapter's seat map) and the single-relation
// walk (the query pipe, the bag honesty, distinct, the where gate). Registry:
// the builder db31QueryPipeSvg is defined here and used by this file's figure
// only; the lesson's other builders live in their own parts (db31JoinBoardSvg
// in part b, db31NullLadderSvg in part c, with the two solution builders).

function db31QueryPipeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 760
  const roster = ['m1 · Ana · Pune', 'm2 · Bala · Delhi', 'm3 · Cara · Pune', 'm4 · Divya · Nashik', 'm5 · Esha · Delhi']
  const verdicts: { t: string; pass: boolean }[] = [
    { t: 'Ana — pass', pass: true },
    { t: 'Bala — refuse', pass: false },
    { t: 'Cara — pass', pass: true },
    { t: 'Divya — refuse', pass: false },
    { t: 'Esha — refuse', pass: false },
  ]
  const strike = (cx: number, y: number): string =>
    `<line x1="${cx - 62}" y1="${y - 4}" x2="${cx + 62}" y2="${y - 4}" stroke="#dc2626" stroke-width="1.3" stroke-opacity="0.75"/>`
  const station = (x: number, w: number): string =>
    `<rect x="${x}" y="64" width="${w}" height="180" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>`
  return (
    `<svg viewBox="0 0 ${W} 340" role="img" aria-label="The query pipe: select name from member where city equals Pune, drawn as three stations. The from station admits member's five tuples; the where gate tests city equals Pune and keeps two rows, refusing three; the select station hands out the name column alone. The algebra mirrors: where is sigma keeping two of five, select is pi keeping one of three columns.">` +
    `<rect x="120" y="16" width="520" height="32" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="36" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">select name from member where city = 'Pune'</text>` +
    station(16, 216) +
    `<text x="124" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">from — the range</text>` +
    `<text x="124" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">member · 5 tuples in</text>` +
    roster.map((t, i) => `<text x="124" y="${124 + i * 22}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${t}</text>`).join('') +
    station(296, 216) +
    `<text x="404" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#d97706">where — the gate</text>` +
    `<text x="404" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">city = 'Pune' · read once per row</text>` +
    verdicts
      .map((v, i) => {
        const y = 124 + i * 22
        const fill = v.pass ? '#059669' : '#64748b'
        const weight = v.pass ? ' font-weight="600"' : ''
        return (
          `<text x="404" y="${y}" text-anchor="middle" font-family="${font}" font-size="12"${weight} fill="${fill}">${v.t}</text>` +
          (v.pass ? '' : strike(404, y))
        )
      })
      .join('') +
    `<text x="404" y="232" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#334155">2 survive · 3 refused</text>` +
    station(576, 168) +
    `<text x="660" y="84" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">select — the columns</text>` +
    `<text x="660" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the name column only</text>` +
    `<rect x="616" y="116" width="88" height="22" rx="4" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.2"/>` +
    `<text x="660" y="131" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">name</text>` +
    `<text x="660" y="166" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">Ana</text>` +
    `<text x="660" y="190" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">Cara</text>` +
    `<text x="660" y="232" text-anchor="middle" font-family="${font}" font-size="11.5" font-weight="600" fill="#334155">1 column out</text>` +
    `<line x1="236" y1="160" x2="290" y2="160" stroke="#2563eb" stroke-width="1.6" marker-end="url(#db31qp-arr)"/>` +
    `<text x="263" y="150" text-anchor="middle" font-family="${font}" font-size="11" fill="#334155">5 rows</text>` +
    `<line x1="516" y1="160" x2="570" y2="160" stroke="#d97706" stroke-width="1.6" marker-end="url(#db31qp-arr)"/>` +
    `<text x="543" y="150" text-anchor="middle" font-family="${font}" font-size="11" fill="#334155">2 rows</text>` +
    `<rect x="16" y="288" width="728" height="40" rx="6" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="380" y="304" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">the reading order — from sets the range · where keeps the rows that pass · select keeps the columns named</text>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the algebra mirrors: where is σ keeping 2 of 5 rows · select is π keeping 1 of 3 columns</text>` +
    `<defs><marker id="db31qp-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks31a: Block[] = [
  { kind: 'heading', text: 'SQL: The Algebra’s Industrial Voice' },
  { kind: 'para', text: 'Chapter 2 ended with a language and no engine. The relational algebra — σ keeping rows, π keeping columns, ∪, ∩, −, × and ⋈ composing under the closure law — was proved as mathematics on the film club, but nobody can type σ at a keyboard and get the club’s roster back. This chapter closes that gap. Its subject is **SQL** — Structured Query Language, the standard voice of the relational model, the language in which the algebra’s operators are written as clauses and a real engine is asked to run them on real rows. The world does not change: the film club’s member and loan relations are the same pinned five-tuple rosters chapter 2 proved with, and the chapter’s later seats share one wider ground with them — the fines ledger fee and the screening schedule screening, all of it living in the club’s declared year 2026. What changes is the voice: mathematical notation becomes text a database accepts, and every claim from here on is a claim about what the engine returns.' },
  { kind: 'para', text: 'Two words describe the new voice, and both deserve their definitions now, because the whole chapter leans on them. SQL is **declarative**: a query states *which* results are wanted — which rows, which columns, which pairs — and never *how* to walk the files to get them; the engine owns the how, and chapter 2’s calculus already showed the same split between the algebra’s procedure and the calculus’s plain declaration. And SQL is **standard**: the language is fixed by an international specification that essentially every serious database product implements, so a query learned here on a five-row club runs, in its essentials, on systems holding millions. Standard does not mean uniform — vendors ship dialects, and this chapter deliberately writes only the stable core every dialect shares — but the core is where every SQL education starts, and it is all this chapter needs. The two examination lines this book serves name exactly that core: GATE CSE’s Section 9 lists ‘SQL’ among its standing sets, and UGC NET’s Unit 4 does the same in its own wording.' },
  { kind: 'para', text: 'The history is short enough to hold in one paragraph and worth holding, because the examination papers quote it. The relational model was Codd’s 1970 mathematics; the language came a few years later at IBM’s San Jose research laboratory, inside **System R** — the prototype built to prove that Codd’s idea could carry a real, multi-user system rather than a paper design. Its query language was called SEQUEL, for Structured English QUEry Language, designed by Donald Chamberlin and Raymond Boyce in the mid-1970s; a trademark dispute led to the shortening to SQL, and both pronunciations — ‘sequel’ and letter-by-letter — survive among professionals to this day. The prototype proved the idea could work, the first commercial SQL product reached the market in 1979, and the industry consolidated around the language so thoroughly that SQL became the relational world’s common tongue — which is why this chapter’s title matters: the algebra of chapter 2 is the theory, and SQL is the voice the industry actually agreed to speak.' },
  { kind: 'callout', tone: 'historical', title: 'The standard’s cadence — SQL-86 to SQL:2016', text: 'The first ANSI standard arrived in 1986 (SQL-86), with ISO adoption the following year; a modest revision followed in 1989, and SQL-92 — the great revision, still often called SQL2 — made the language what most textbooks teach. From 1999 the standard took year names and kept revising on a rolling cadence: SQL:1999, SQL:2003, SQL:2008, SQL:2011, SQL:2016 and beyond. The clauses this seat walks — select, from, where, distinct, the join spellings, the set operations — date to SQL-86 and SQL-92; the functions, procedures and triggers of later seats ride the year-tagged revisions. The stable core is the examination core, and it is the core this book writes.' },
  { kind: 'para', text: 'A language that big needs a map, and the standard’s authors drew one: SQL’s surface divides into **seven parts**, each a family of statements with its own job. The census matters practically — it is how professionals say what a piece of code is *for* — and it doubles as this chapter’s table of contents, because the eight seats ahead walk the census nearly in order. Read the map once, then keep it within reach: every clause and keyword this chapter introduces lands in exactly one of these families, and knowing which family a sentence belongs to is half of knowing what it can promise.' },
  { kind: 'table', caption: 'The seven-part census of SQL’s surface, with each part’s job and the seat where this book walks it. The census is the standard’s own classification of what the language can declare and do; the seat map is this chapter’s reading of it.', head: ['the standard’s part', 'what it declares or does', 'where this book meets it'], rows: [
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
    { term: 'SQL', def: 'Structured Query Language — the standard, declarative language of relational databases; the algebra’s operators written as clauses an engine runs. Born SEQUEL in IBM’s System R project; standardized from SQL-86 onward, revised through SQL-92 to SQL:2016.' },
    { term: 'declarative query', def: 'a query that states which results are wanted, not how to compute them; the engine owns the how. The calculus of chapter 2 was the same idea in mathematical dress.' },
    { term: 'data-definition language (DDL)', def: 'the SQL family that declares the tables themselves — create, alter, drop. Seat 3.2’s ground, coming next.' },
    { term: 'data-manipulation language (DML)', def: 'the family that reads and moves the data — select, insert, update, delete. select is this seat’s work; the move-trio is seat 3.2’s.' },
    { term: 'bag (multiset)', def: 'a collection that may hold the same element more than once — SQL’s honest result shape until distinct is written. Priced in the next section.' },
  ] },
  { kind: 'heading', text: 'The Single-Relation Walk: from, where, select' },
  { kind: 'para', text: 'Strip SQL to its skeleton and one sentence remains — the sentence this whole chapter grows from: select $A_1, \\ldots, A_n$ from $r$ where $P$. Read it in the order the engine applies it, which is not the order it is written. The **from clause** names the range — the relation to read, chapter 2’s calculus range $t \\in r$ made text. The **where clause** carries a predicate $P$ and keeps exactly the rows for which $P$ holds — σ with a new accent. The **select clause** names the columns the result keeps — π’s job, with one honest difference the next paragraphs price. Omit the where clause and the predicate is the identity: every row passes. The clause order is fixed — select, then from, then where — and an engine refuses anything else; the *reading* order, from to where to select, is the pipe the figure draws.' },
  { kind: 'formula', name: 'The basic structure — the sentence every SQL query grows from', latex: '\\text{select } A_1,\\ A_2,\\ \\ldots,\\ A_n \\quad \\text{from } r \\quad \\text{where } P', note: 'from names the range (the calculus’s $t \\in r$), where keeps the rows that pass predicate $P$ (σ’s job), select keeps the named columns (π’s job, honestly loosened). Clause order is fixed by the grammar; the reading order is from → where → select.' },
  { kind: 'figure', caption: 'The query pipe: select name from member where city = ‘Pune’ drawn as three stations. The from station admits member’s 5 tuples; the where gate reads city = ‘Pune’ once per row, keeps the 2 whose city passes and refuses 3; the select station hands out the name column alone. The counts — 5 in, 2 through the gate, 1 column out — are the walk the prose prices.', svg: db31QueryPipeSvg() },
  { kind: 'para', text: 'Follow the counts. The from clause admits all 5 tuples — the roster is the range, and nothing has been tested yet. The where clause tests city = ‘Pune’ on each tuple in turn: Ana’s and Cara’s pass, Bala’s, Divya’s and Esha’s fail, and the gate keeps exactly the 2 survivors. The select clause then projects the name column — 1 column out, 2 values. Run the same pipe without the where clause and nothing is refused: select name from member returns all 5 names, the projection with the identity predicate. So far the algebra’s mirror is exact — σ kept rows and π kept columns, and here the clauses do the same jobs under new names. The two tables below are the walk’s pinned witnesses; every query in this seat is checked against them.' },
  { kind: 'table', caption: 'The roster member as pinned — five tuples over mid, name, city. This is the relation every walk in this lesson runs on; the club’s year is the declared 2026.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The lending ledger loan as pinned — five tuples over mid, film, genre, due. Cara rides two rows (the doubling witness); Esha rides none (the drop-out witness); both witnesses return in the join half of the seat.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '2026-03-02'],
    ['m2', 'Ravan', 'drama', '2026-03-05'],
    ['m3', 'Vastra', 'thriller', '2026-03-02'],
    ['m3', 'Ravan', 'drama', '2026-03-12'],
    ['m4', 'Sahib', 'classic', '2026-03-12'],
  ] },
  { kind: 'algorithm', title: 'The first query, walked', lines: [
    { code: 'select name', note: 'the select clause — the columns the result keeps (π’s job)' },
    { code: 'from member;', note: 'the from clause — the range to read; no where clause means the identity predicate, so every row passes' },
  ], note: 'The result is the name column of all five tuples — 5 rows, in whatever order the engine’s scan produced. A query ends with a semicolon; the clauses between it and the semicolon are read from → where → select.' },
  { kind: 'table', caption: 'The result of select name from member: 5 rows, one per tuple. No column was filtered (no where clause) and no row was refused — the projection is the whole story.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
    ['Esha'],
  ] },
  { kind: 'para', text: 'The walk has used the pipe’s three stations in their simplest forms, and one more form belongs here before the honesty begins: the star. Write select * from member and the result keeps ALL the columns — mid, name and city, in the schema’s order — the whole relation for the duration of one query. The star is the idiom of inspection, the first thing a professional types against an unfamiliar table; it is also the lazy habit this chapter’s craft seat will audit, because a result should carry the columns the question needs and no more. Both spellings — the column list and the star — are the select clause doing π’s work; the difference between them is discipline, not power.' },
  { kind: 'para', text: 'Now the honest difference — the one chapter 2’s set law made you expect to be a bug. Run the city walk: select city from member. The projection reads one city value per tuple — Pune, Delhi, Pune, Nashik, Delhi — and SQL returns all five rows, duplicates and all. Chapter 2’s π was a set operation: $\\pi_{city}(member)$ held 3 values, each once, because a set holds each element at most once. SQL’s default result is not a set — it is a **bag**, also called a **multiset**: a collection that keeps multiplicities, so Pune appears twice because two members live there, and Delhi twice for the same reason. Nothing was deleted and nothing was hidden; the engine simply answered with every value it read. Chapter 2’s honest footnote foreshadowed exactly this — the industrial voice is looser than the pure model — and the looseness now has a name, a shape, and a price.' },
  { kind: 'algorithm', title: 'The city walk — the bag, priced', lines: [
    { code: 'select city', note: 'one value per tuple — the scan reads the city column five times' },
    { code: 'from member;', note: 'no where clause and no distinct: every read is kept, duplicates and all' },
  ], note: 'The default discipline: SQL writes select all when it writes the default at all — all is implied, every read kept. The bag is the honest raw answer; the set is a choice the reader makes.' },
  { kind: 'table', caption: 'The result of select city from member: the BAG — 5 rows in the scan’s order. Pune appears twice (Ana, Cara), Delhi twice (Bala, Esha), Nashik once (Divya): the multiplicities are the data, not an error.', head: ['city'], rows: [
    ['Pune'],
    ['Delhi'],
    ['Pune'],
    ['Nashik'],
    ['Delhi'],
  ] },
  { kind: 'para', text: 'Why does SQL keep bags at all, when chapter 2 proved the set law with such care? Partly history — the language grew up serving reports where repeated lines were wanted on the page — and partly honesty about counting: when a result’s multiplicities mean something, silently deleting them would lie. SQL makes the choice explicit rather than silent. The default spelling keeps every row; the word **distinct**, written into the select clause, is the reader’s request to collapse the bag to its underlying set — and the choice is visible in the query text itself, where any reader can see it. The examination habit follows from the design: when a question asks for ‘the result of the query’, answer in the bag’s discipline unless distinct is written — 5 rows for the city walk, not 3. The derivation prices the census once, arithmetic first.' },
  { kind: 'derivation', title: 'The bag census, priced', statement: 'select city from member returns five rows though only three values live in the city column — the multiplicities make the difference, and distinct is the word that erases them.', steps: [
    { label: 'Scan the column', formula: '\\pi_{city}(member) \\;=\\; (\\text{Pune},\\ \\text{Delhi},\\ \\text{Pune},\\ \\text{Nashik},\\ \\text{Delhi})', explanation: 'the projection reads the city value of each tuple in scan order — five reads, one per tuple, and the bag keeps all five.' },
    { label: 'Count each value', formula: '2 + 2 + 1 \\;=\\; 5', explanation: 'Pune appears twice (Ana, Cara), Delhi twice (Bala, Esha), Nashik once (Divya) — the multiplicities sum back to the cardinality, so no row was lost or doubled in the reading.' },
    { label: 'The set law compares', formula: '|\\,\\pi_{city}(member)\\,|_{\\text{set}} \\;=\\; 3', explanation: 'chapter 2’s π was a set operation: each value held once, so the set form of the same projection holds 3 elements — the collapse the bag refused to do on its own.' },
    { label: 'The keyword prices the dedup', formula: '\\text{distinct}:\\ 5 \\rightarrow 3', explanation: 'distinct is not a display trick; it is the set collapse welded into the select clause, and the reader must write it or the collapse does not happen.' },
  ], result: 'The bag answers 5 rows with multiplicities 2, 2, 1; the set answers 3. The dedup is a choice in SQL — bought with the word distinct — where the algebra made it a law.' },
  { kind: 'algorithm', title: 'The dedup walk', lines: [
    { code: 'select distinct city', note: 'the distinct keyword — collapse the bag to its set of values' },
    { code: 'from member;', note: 'three distinct values live in the column, so three rows come out' },
  ], note: 'The honest tables in this lesson list the set result sorted — Delhi, Nashik, Pune — because a result without an order by clause has no guaranteed row order; the sort section below makes that point formally.' },
  { kind: 'table', caption: 'The result of select distinct city from member: 3 rows — the set $\\pi_{city}(member)$ proved in chapter 2, now bought with a keyword. The listing is sorted for display; the set itself has no order.', head: ['city'], rows: [
    ['Delhi'],
    ['Nashik'],
    ['Pune'],
  ] },
  { kind: 'para', text: 'The where clause is the walk’s gate, and its predicate grammar starts small and grows all chapter. A **predicate** is an expression that evaluates to true or false for each row — the engine reads it once per tuple and keeps the tuple exactly when it reads true. The comparisons come first: equality (=), the order tests $<$, $\\leq$, $>$ and $\\geq$, and the negations of each — not-equal among them — each comparing a column value against a constant or against another column of the same row. Then the connectives, with the algebra’s own names: and, or, not, with parentheses to group them; the standard’s precedence runs not, then and, then or, which is precisely why the parentheses are worth writing even where they are not required. Chapter 2’s σ took predicates θ built from exactly these parts — the where clause speaks the same grammar in plain text, and every walk from here on is a predicate being read row by row.' },
  { kind: 'algorithm', title: 'The gate walk — the predicate that keeps 2 of 5', lines: [
    { code: 'select name, city', note: 'list both columns — the reader sees the kept values and the reason they were kept' },
    { code: 'from member', note: 'the range is still one relation' },
    { code: "where city = 'Pune';", note: 'the where clause — keep only the rows whose city passes the equality test; 2 of 5 pass' },
  ], note: 'The predicate is read once per row, in the scan’s order; the result’s rows are the passing tuples with the selected columns. The engine’s refusal of a row is silence, not an error — the walk simply continues.' },
  { kind: 'table', caption: 'The result of the gate walk: 2 rows — Ana and Cara, the pinned Pune pair. Bala, Divya and Esha failed the test and were refused without ceremony.', head: ['name', 'city'], rows: [
    ['Ana', 'Pune'],
    ['Cara', 'Pune'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The quoting habit — learn it once, keep it all chapter', text: 'String literals wear single quotes — where city = ‘Pune’ — and the quotes are not part of the value. Numbers wear none: a numeric literal stands bare. Keywords and column names are case-insensitive in the grammar — select and SELECT are the same word — but the DATA is case-sensitive: ‘Pune’ and ‘pune’ are different strings, and the club’s lowercase convention exists so the walks stay honest. In this book’s prose, SQL literals print with curly quotes; in the code blocks they print with the straight quotes you would actually type.' },
  { kind: 'example', title: 'Illustration 1. Walk the single-relation queries end to end.', steps: [
    'Take the roster as pinned: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
    'So, run the column walk: select name from member projects the name column and every row survives — five names come back, one per tuple.',
    'Now, run the city walk: select city from member returns the bag — Pune, Delhi, Pune, Nashik, Delhi — five rows, with Pune twice and Delhi twice, duplicates intact.',
    'Check the dedup: select distinct city collapses the bag to three values — Delhi, Nashik, Pune — the set that chapter 2’s π proved, now bought with a keyword.',
    'Hence the gate walk: where city = ‘Pune’ keeps the rows whose city passes the test — Ana and Cara, 2 of 5 — and the pipe hands their name column out.',
  ], answer: 'Five names; the five-row bag (Pune 2, Delhi 2, Nashik 1); three distinct cities; and the pinned Pune pair {Ana, Cara}.' },
  { kind: 'para', text: 'One relation, however honestly walked, answers only the questions a single ledger can ask alone. Who lives in Pune — the gate walked it. Which cities exist — the bag collapsed it. But the club’s real questions cross two ledgers: who has which film out, and when is it due? No single relation holds both the name and the film, so the query must reach two tables at once. The next section opens the from clause, gives it a list, and pays for the power in pairings — the Cartesian product’s 25 pairings on the club, and the predicate that burns them down to the 5 that matter.' },
]
