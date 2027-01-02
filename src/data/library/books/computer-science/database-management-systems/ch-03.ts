import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 3 "SQL: the Standard Voice"
 * (whole-chapter 8-of-8: CS RUN 55, 2026-12-11 — the algebra's industrial
 * voice. The bank-first swarm: pins-db3.txt 75 witnesses ALL GREEN before
 * any prose; eight seats authored against COMMON_SPEC + seat specs on the
 * SAME film-club world (member, loan, fee, screening — the club year 2026).
 * Seat 3.1 walks the basic structure (the bag honesty, the 5-row join, the
 * three-valued null); 3.2 declares the club (the seven-type census, the
 * create-table paperwork, the DML trio with the +30 walk, alter/drop);
 * 3.3 censuses the functions (math/text/date families, the aggregate five
 * sum 510 / count 5 / avg 102 / max 260 / min 0, the retention honesty);
 * 3.4 groups and nests (group-by, having, in/not-in/exists, SOME/ALL, the
 * derived table's 170-versus-102 denominator lesson); 3.5 layers the three
 * promises (the pune_members view, the five constraint families, the
 * cascade arithmetic 3-rows-die, the grant tree); 3.6 stores logic and
 * prices the hazard (add_fine 510->580, the loan-arrival trigger once,
 * the quote-break tautology flooding all 5 rows, the defense census);
 * 3.7 is the craft census (the 8-line register, the four traps, the
 * five-step discipline); 3.R recites the unit (the concept map's eight
 * stations and seven named edges, every pinned witness re-run). Quiz keys
 * pairwise distinct against the banked tuples ledger. The palette is the
 * DLD slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-db-sks7e-ch3 + cs-db-sks7e-ch4-5 (Silberschatz,
 * Korth, Sudarshan, Database System Concepts 7e, the banked extracts) +
 * cs-db-mysql-ref (the MySQL 8 reference manual function census, cited) +
 * cs-db-owasp (the OWASP SQL Injection Prevention Cheat Sheet, cited) +
 * cs-db-gate-s9 — absorbed, never reproduced. OUR OWN film-club world
 * replaces the book's university schema throughout.
 */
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
function db32TypeLedgerSvg(): string {
  const rows: Array<[string, string, string, string]> = [
    ['char(n)', 'fixed-length string', "char(10) holds 'Avi' as 'Avi' + 7 spaces", '7 spaces appended'],
    ['varchar(n)', 'variable-length string', "varchar(10) holds 'Avi' as 'Avi'", '4 bytes of value, no pad'],
    ['int', 'exact integer', 'mid-count, join_year', 'whole numbers only'],
    ['smallint', 'narrow integer', 'a copy count', 'smaller range than int'],
    ['numeric(p,d)', 'exact decimal', 'numeric(3,1) holds 44.5', '3 digits total, 1 after the point'],
    ['real / double', 'approximate float', 'a measured rating', 'approximate arithmetic'],
    ['float(n)', 'float with precision', 'a scientific reading', 'at least n binary digits'],
  ]
  const W = 880
  const rowH = 46
  const top = 58
  const H = top + rows.length * rowH + 40
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The seven basic SQL types as a ledger plate: char, varchar, int, smallint, numeric, real and double, float, each with its law and its club witness; the char versus varchar contrast and the numeric precision geometry are called out">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the seven-type ledger — every declared column picks one row</text>`
  const cols: Array<[number, number, string]> = [
    [24, 130, 'type'],
    [162, 200, 'the law'],
    [370, 250, 'club witness'],
    [628, 240, 'the fine print'],
  ]
  for (const [x, w, label] of cols) {
    s += `<rect x="${x}" y="${top - 26}" width="${w}" height="24" fill="#2563eb"/>`
    s += `<text x="${x + w / 2}" y="${top - 9}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>`
  }
  rows.forEach((r, i) => {
    const y = top + i * rowH
    s += `<rect x="24" y="${y}" width="844" height="${rowH - 8}" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="32" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">${r[0]}</text>`
    s += `<text x="170" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r[1]}</text>`
    s += `<text x="378" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r[2]}</text>`
    s += `<text x="636" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${r[3]}</text>`
  })
  const gy = top + rows.length * rowH + 6
  s += `<text x="${W / 2}" y="${gy + 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">the two contrasts the exam drills: char pads, varchar does not — numeric(3,1) takes 44.5 but refuses 444.5 (four digits)</text>`
  s += '</svg>'
  return s
}

export const blocks32a: Block[] = [
  { kind: 'heading', text: 'The declaration: from asking to declaring' },
  {
    kind: 'para',
    text: 'Seat 3.1 pulled a small trick, and this seat now pays for it. Every query there — the five-row name walk, the join board, the union census — ran on tables nobody had declared. The member table simply existed. Five rows, three columns, as if it had always been there. A real database earns no such courtesy. Before a single row can be inserted, updated or queried, somebody must say what the table IS: which columns it carries, what type each column holds, which column or combination identifies a tuple beyond doubt. That act of saying has a name: the **Data Definition Language (DDL)** — SQL’s declaring half. Seat 3.2 is where the club finally signs its own paperwork.',
  },
  {
    kind: 'para',
    text: 'The split runs exactly along ch.1’s contract. Chapter 1 separated the SCHEMA — the permanent structure, the relation’s name, its attributes, their domains — from the INSTANCE — the transient contents, the tuples that occupy the structure at one moment. Picture the club’s printed notice board: the shelf names are painted on. That is the schema. Picture the day’s borrowings penciled onto a slip. That is the instance. The DDL is the language of the schema: ‘create table’ builds a structure, ‘alter table’ rewrites one, ‘drop table’ retires one. The **Data Manipulation Language (DML)** — SQL’s moving half — is the language of the instance: ‘insert’ places tuples, ‘update’ revises them, ‘delete’ removes them. The distinction is not pedantry. It is the difference between renovating a building and moving furniture inside it. Renovations are rare, deliberate and structural. Furniture moves happen every day. The exam tests the split constantly, because confusing the two is the fastest way to destroy a database: there is no undo for ‘drop table’, and no ‘alter’ will bring back a mis-declared domain’s data.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'DDL and DML',
    text: 'The **Data Definition Language (DDL)** is the SQL subset that defines and redefines the schema: ‘create table’, ‘alter table’, ‘drop table’ and their kin. The **Data Manipulation Language (DML)** is the subset that moves the instance: ‘insert’, ‘update’, ‘delete’ — with the query portion (‘select’) sometimes called the DQL and handled by seat 3.1. In ch.1’s contract: the DDL writes the SCHEMA; the DML moves the INSTANCE. The two never swap jobs — a ‘create’ cannot place rows and an ‘insert’ cannot add a column. In five-year-old words: the DDL is the toy-box builder. It makes the boxes, and it can change a box’s shape. The DML is the tidying helper. It puts toys in, swaps them around, and takes them out. The builder never tidies. The tidier never builds.',
  },
  {
    kind: 'para',
    text: 'One more piece of ground before the census. The club’s world stays exactly as seat 3.1 left it. The member table holds Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi. The loan ledger rides with Sahib, Ravan and Vastra on their mids. The fee ledger keeps its five rows summing 510. The screenings rotate across halls Alpha, Beta and Gamma. What changes in this seat is not the world but its paperwork. By the end of this lesson, all of it is DECLARED: every column typed, every key named, every relationship written as a reference the engine itself will police. The club year is 2026 throughout. Every date the DDL meets carries that year.',
  },
  { kind: 'heading', text: 'The type census: seven basic types' },
  {
    kind: 'para',
    text: 'A column’s type is its domain made enforceable — the set of values the engine will accept, minus everything else. Picture a shape-sorter toy. Each hole takes one shape of block. Push a triangle at a round hole, and the lid says no. A column’s type is that lid. SQL’s basic type census, the one this book pins and the exam drills, counts seven entries: ‘char(n)’, ‘varchar(n)’, ‘int’, ‘smallint’, ‘numeric(p,d)’, ‘real’/‘double precision’, and ‘float(n)’. Each is a different trade between exactness, space and honesty. Each gets a club witness too, so the census is never memorized as a bare list.',
  },
  {
    kind: 'para',
    text: 'The string pair comes first because their contrast is the exam’s favorite. Picture a printed admission form with exactly ten little boxes for the name. ‘char(n)’ is that form: the FIXED-LENGTH law. The engine stores exactly n characters, padding with spaces if the value falls short. Declare ‘name char(10)’ and insert "Avi" — the engine stores "Avi" followed by seven trailing spaces. The cell is ten characters wide, no matter what walks into it. ‘varchar(n)’ is the VARIABLE-LENGTH contract. It is a strip of paper you trim to fit. The value occupies only the characters it actually carries — "Avi" costs four, not ten — with n as the ceiling, never the bill. The fixed form buys predictability (every row the same width, which old storage engines loved) and pays in padding. The variable form buys space and pays in a small per-value length record. Modern practice leans varchar for almost everything human-named, and the club follows: ‘name varchar(20)’ holds "Ana" and "Divya" at their own lengths, no padding anywhere.',
  },
  {
    kind: 'para',
    text: 'The exact-decimal entry gets the most arithmetic, because its precision notation is a standing GATE trap. ‘numeric(p,d)’ declares p TOTAL digits, d of them after the decimal point. So ‘numeric(3,1)’ — three digits total, one after the point — stores 44.5 exactly: two digits before the point, one after, three in all. It cannot store 444.5. Four digits before the point would need precision 4, and the declaration refuses it. The same geometry explains the fee ledger’s home, ‘amount numeric(6,2)’: up to six digits with two after the point, so 260.00 fits and 123456.78 does not (eight digits). The float family — ‘real’, ‘double precision’, ‘float(n)’ — trades that exactness for range: approximations good for measured quantities, never for money the club actually owes. Why never for money? An approximate fine is a fine nobody can settle. And ‘int’ versus ‘smallint’ split the integer range by width: both exact, whole-number only. ‘smallint’ is the narrower cage for counts that will never grow large — a copy count, say, against a library-wide transaction id.',
  },
  {
    kind: 'figure',
    caption:
      'The seven-type ledger: each row carries its law and its club witness. The two contrasts the exam drills ride the amber strip: char pads and varchar does not; numeric(3,1) stores 44.5 exactly (three digits, one after the point) but refuses 444.5, whose four digits exceed the declared precision.',
    svg: db32TypeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'One special value sits outside the census and inside every column that permits it: **null**, the ABSENT value. Null is not zero. It is not the empty string. It is not "unknown by default". It is the honest marker that this cell carries no value at all — whether because the value does not exist, is not yet known, or does not apply. Seat 3.1 already priced null’s three-valued behavior in the where clause. This seat meets it earlier, at declaration time. Why? Every type declaration implicitly answers the question "may this column be absent?" — and seat 3.5’s not-null constraint turns that implicit answer into an explicit promise. The type census and null together are the raw material of the create-table walk that follows.',
  },
  { kind: 'heading', text: 'The date family, and the two string hazards' },
  {
    kind: 'para',
    text: 'The census’s seven types carry the club’s numbers and names. But the club’s most honest column type sits beside them: **date**, the calendar-day type. The loan ledger’s ‘due’ column already declared it, and the fee ledger’s ‘paid_on’ borrows it. SQL’s date family has three standing entries, and the club uses exactly one of them well. ‘date’ — a calendar day with no clock attached ("2026-03-12" is a DATE, the day Esha’s Sahib loan falls due). ‘time’ — a clock reading with no day. ‘timestamp’ (called ‘datetime’ in some dialects) — the two fused, the instant a payment actually landed. The club pins the plain date everywhere. Why? A due date is a day, not a moment. And the year is 2026 throughout. The engine stores dates in a canonical internal form and prints them in the ISO shape the club writes — year, dash, month, dash, day. That is why seat 3.3’s date functions (year, month, day, datediff) can decompose them without any parsing ceremony.',
  },
  {
    kind: 'para',
    text: 'The string types carry two hazards the declaration cannot fix and the WRITER must. First, the quote problem. SQL string literals are single-quoted. So a name carrying an apostrophe — the patron "O’Brien", if the club ever signs one — cannot be typed naively. The second quote closes the string early, and the rest of the name becomes syntax. The SQL law is the doubled quote ("O’’Brien" inside the literal). Every modern driver instead ships values as parameters — seat 3.6’s prepared wall — so the apostrophe arrives as DATA, inert. The forward link is deliberate: the same early-quote mechanics that make O’Brien hard to type make the injection possible when the input is hostile, and the defense is the same wall. Second, the empty-string-versus-null honesty. A varchar cell holding "" is a PRESENT value — a name that is zero characters long. The engine stored it, and the comparison ‘name = ""’ finds it. A null name is the ABSENT value: ‘name = ""’ does not match it — three-valued logic, seat 3.1’s ladder. The exam drills the distinction as a standing pair: which rows does ‘where city = ""’ find? Exactly the rows where somebody stored an empty city. Never the rows where city was never given.',
  },
  {
    kind: 'table',
    caption: 'The club’s declared columns, each with its type and the census law it exercises.',
    head: ['table.column', 'declared type', 'the law it carries', 'a live value'],
    rows: [
      ['member.mid', 'varchar(4)', 'variable-length, ceiling 4', '"m3"'],
      ['member.name', 'varchar(20)', 'variable-length, no padding', '"Divya"'],
      ['member.city', 'varchar(15)', 'variable-length, ceiling 15', '"Nashik"'],
      ['loan.due', 'date', 'calendar day, club year 2026', '"2026-03-12"'],
      ['fee.amount', 'numeric(6,2)', '6 digits total, 2 after the point', '260.00'],
      ['fee.paid_on', 'date', 'the day the fine was recorded', '"2026-03-11"'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The type-census GATE set',
    text: 'The Section 9 sets drill the census three ways. One: identify the type that fits a stated value ("a product code of fixed width 8" — char(8); "a salary to the rupee" — numeric, never float). Two: compute the numeric-geometry refusal (which value breaks numeric(3,1) — 444.5, four digits). Three: pick the row count a where clause returns over typed values (the empty-string-versus-null pair). The club’s six columns above are the practice roster. Each is one question shape, and the census table is its answer key.',
  },
  {
    kind: 'derivation',
    title: 'The numeric-geometry refusal, proved digit by digit',
    statement:
      'A column is declared ‘numeric(3,1)’ — three total digits, one after the point. Claim: 44.5 is stored exactly, 444.5 is refused, and the rule generalizes to any numeric(p,d) declaration.',
    steps: [
      {
        label: 'Count the digits before the point',
        formula: 'p - d = 3 - 1 = 2',
        explanation:
          'The declaration splits the precision budget. Of the 3 total digits, 1 lives after the point. That leaves exactly 2 for the whole-number part. So the integer range of numeric(3,1) is -99.9 to 99.9.',
      },
      {
        label: 'Test 44.5 against the budget',
        formula: '44.5: 2 digits before, 1 after — fits',
        explanation:
          'Two whole-number digits (4, 4) and one decimal digit (5). The value uses the whole budget and nothing more. So the engine stores it EXACTLY — no rounding, no approximation, the exact-decimal promise kept.',
      },
      {
        label: 'Test 444.5 against the budget',
        formula: '444.5: 3 digits before — exceeds p - d = 2',
        explanation:
          'Three whole-number digits need precision 4 total (numeric(4,1) would take it). The engine refuses the insert outright. Why refuse? A stored value that silently rounded 444.5 to 99.9 would corrupt the ledger — refusal is the only honest verdict.',
      },
      {
        label: 'Generalize to any numeric(p,d)',
        formula: 'whole-part ≤ p - d, decimals = d',
        explanation:
          'The same two-line test prices every declaration. numeric(6,2) takes 5 whole digits and 2 decimal digits — the fee amount’s home, where 260.00 fits and 123456.78 does not. numeric(4,0) is an integer with a fixed display width.',
      },
    ],
    result:
      'The numeric(p,d) declaration is a two-number budget: p - d digits before the point, d after. 44.5 fits numeric(3,1) exactly. 444.5 exceeds the whole-part budget and is refused — and the refusal, not a silent round, is what makes the type exact.',
  },
]

function db32LifecycleSvg(): string {
  const stations: Array<[string, string, string, string]> = [
    ['create table fee', '0 rows', 'the structure exists, empty', '#2563eb'],
    ['insert × 5', '5 rows', 'the ledger fills: 60, 260, 70, 120, 0', '#059669'],
    ['update +30 (m3)', '5 rows', 'the m3 pair walks 40→70, 90→120', '#d97706'],
    ['delete amount = 0', '4 rows', "m4's zero row leaves", '#dc2626'],
    ['drop table fee', '—', 'the relation itself is gone', '#1e293b'],
  ]
  const W = 880
  const stW = 156
  const gap = 22
  const x0 = (W - (stations.length * stW + (stations.length - 1) * gap)) / 2
  const y0 = 96
  const H = 250
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The fee table lifecycle walked on five stations: create table empties in zero rows, insert fills five rows summing 510, the update walks the m3 pair 40 to 70 and 90 to 120, delete removes the zero row leaving four, drop removes the relation itself">`
  s += `<text x="${W / 2}" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the fee table’s whole life — row counts at every station</text>`
  s += `<line x1="${x0 - 6}" y1="${y0 + 100}" x2="${x0 + stations.length * (stW + gap) - gap + 6}" y2="${y0 + 100}" stroke="#64748b" stroke-width="1.4"/>`
  s += `<polygon points="${x0 + stations.length * (stW + gap) - gap + 6},${y0 + 100} ${x0 + stations.length * (stW + gap) - gap - 4},${y0 + 96} ${x0 + stations.length * (stW + gap) - gap - 4},${y0 + 104}" fill="#64748b"/>`
  stations.forEach((st, i) => {
    const x = x0 + i * (stW + gap)
    s += `<rect x="${x}" y="${y0}" width="${stW}" height="78" rx="8" fill="#ffffff" stroke="${st[3]}" stroke-width="2"/>`
    s += `<rect x="${x}" y="${y0}" width="${stW}" height="22" rx="8" fill="${st[3]}"/>`
    s += `<text x="${x + stW / 2}" y="${y0 + 15}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${st[0]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 44}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">${st[1]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 60}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#334155" text-anchor="middle">${st[2].length > 34 ? st[2].slice(0, 33) : st[2]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 72}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#334155" text-anchor="middle">${st[2].length > 34 ? st[2].slice(33) : ''}</text>`
    if (i < stations.length - 1) {
      const ax = x + stW + 3
      s += `<text x="${ax + (gap - 6) / 2}" y="${y0 + 46}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" text-anchor="middle">→</text>`
    }
  })
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">DDL moves the first and last stations (create, drop); DML moves the middle three (insert, update, delete)</text>`
  s += '</svg>'
  return s
}

export const blocks32b: Block[] = [
  { kind: 'heading', text: 'CREATE TABLE: the club declares itself' },
  {
    kind: 'para',
    text: 'The create-table statement is the DDL’s centerpiece. Its shape deserves a slow read before any club table leans on it. Picture the club filling out its own admission form, in triplicate, before a single member row may exist. A declaration names the relation. Then it lists its attributes, each with its domain from the census. Finally it adds the integrity clauses: which column(s) identify a tuple, which columns reference other tables. Everything after the closing parenthesis is a PROMISE the engine keeps forever. Not documentation. Not convention. An enforced contract that refuses every row that breaks it.',
  },
  { kind: 'algorithm', title: 'The member table, declared', lines: [{ code: "create table member (" }, { code: "  mid varchar(4)," }, { code: "  name varchar(20)," }, { code: "  city varchar(15)," }, { code: "  primary key (mid)" }, { code: ")" }], note: 'Three columns, each from the seven-type census, plus the identification clause: mid is the primary key — ch.2’s identification craft made enforceable.' },
  {
    kind: 'para',
    text: 'The member declaration prices three decisions at once. First, the domains. mid is varchar(4), because every club id ("m1" through "m6") is short. name is varchar(20), because human names fit twenty characters and padding is waste. city is varchar(15), because "Nashik" is the longest name the club knows. Second, the primary key: ‘(mid)’ names the attribute whose value identifies a member tuple beyond doubt — Ana appears once under m1, always. Third, what is NOT declared: no not-null clauses yet (seat 3.5 makes those promises explicit), and no references (member references nothing — it is the club’s root table).',
  },
  { kind: 'algorithm', title: 'The loan table, declared with its reference', lines: [{ code: "create table loan (" }, { code: "  mid varchar(4)," }, { code: "  film varchar(20)," }, { code: "  genre varchar(12)," }, { code: "  due date," }, { code: "  primary key (mid, film)," }, { code: "  foreign key (mid) references member(mid)" }, { code: ")" }], note: 'Four columns. The identification is a PAIR — one member may borrow two films, so mid alone cannot name a loan tuple. And the foreign key writes ch.2’s referential craft as an engine-enforced reference.' },
  {
    kind: 'para',
    text: 'The loan declaration carries the seat’s two deepest ideas. The primary key here is a COMPOSITE — ‘(mid, film)’ — because the club’s own history demands it. Cara holds Vastra and Ravan at once, so no single column distinguishes her two loans. The PAIR does, and ch.2’s pair-identification witness becomes a declaration. The foreign key clause is the newer idea: ‘foreign key (mid) references member(mid)’ tells the engine that every value in loan.mid must exist in member.mid. The referential integrity ch.2 proved by hand (the m9 refusal) now costs one line of DDL — and the engine enforces it itself, forever, on every insert. The fee table completes the paperwork the same way — ‘create table fee (mid varchar(4), film varchar(20), amount numeric(6,2), paid_on date)’ — its amount column finally carrying the exact-decimal home the census promised it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Declare the club: the three create-table walks.',
    steps: [
      'Take the three relations ch.2 identified — member (the people), loan (the borrowings), fee (the fines owed). Write each one’s declaration from its ch.2 heading alone.',
      'So, member gets mid varchar(4), name varchar(20), city varchar(15), primary key (mid) — three columns, one identification clause, no references.',
      'Now, loan gets its four columns mid, film, genre, due — with primary key (mid, film), because Cara’s two simultaneous loans force the composite, and foreign key (mid) references member(mid), because every borrower must exist.',
      'Check fee too: mid, film, amount numeric(6,2), paid_on date — the pair (mid, film) also its key, since one loan carries one fine. Amount is typed exact-decimal, because money that is approximate is money that cannot be settled.',
      'Hence the club is declared: 3 tables, 3 + 4 + 4 columns, 2 composite keys and 2 foreign-key references — every ch.2 witness now written as engine-enforced paperwork.',
    ],
    answer: '3 declared tables carrying 11 columns, 2 composite primary keys, 2 foreign keys',
  },
  { kind: 'heading', text: 'The lifecycle: five stations, one table' },
  {
    kind: 'para',
    text: 'The fee table’s whole life — from nothing to nothing — walks the DDL and DML stations in one picture. Pin the picture, because the exam asks for row counts at every station. ‘create table fee’ opens the life: the relation EXISTS with zero rows — a filled ledger with no entries. The five inserts fill it: Ana’s 60, Bala’s 260, Cara’s 70 and 120, Divya’s 0 — the five-row ledger summing 510 that seats 3.3 and 3.4 will aggregate. The update revises without adding: the m3 pair walks 40→70 and 90→120, still five rows. The delete removes without revising: m4’s zero-amount row leaves, four remain. And ‘drop table fee’ ends the life — not four rows gone, not five, but the RELATION ITSELF, structure and contents together, from the catalog entirely.',
  },
  {
    kind: 'figure',
    caption:
      'The fee table’s lifecycle at five stations. create table holds 0 rows (structure without contents — the schema exists, the instance is empty). The five inserts fill it to the 510-sum ledger. The +30 update walks the m3 pair 40→70 and 90→120 at five rows. The amount-equals-zero delete leaves four. drop table removes the relation itself. DDL owns the first and last stations; DML owns the middle three.',
    svg: db32LifecycleSvg(),
  },
  {
    kind: 'para',
    text: 'The lifecycle also fixes the delete-versus-drop distinction that the exam turns into a standing trap. ‘delete from fee where amount = 0’ is DML: it removes ROWS matching a predicate — m4’s row — and the table, now four rows, lives on, ready to receive inserts. ‘drop table fee’ is DDL: it removes the relation from the schema — rows, structure, declaration, everything — and after it, even ‘select * from fee’ fails, because there is no fee for the select to read. Delete empties. Drop erases. The transaction echo is named here on purpose: a ‘drop’ inside a transaction can still be rolled back before commit (ch.8’s doorstep — the all-or-nothing contract), but once committed, the erasure is total. Renovations are rare and structural; the club treats them that way.',
  },
  { kind: 'heading', text: 'The insert forms: three ways rows arrive' },
  {
    kind: 'para',
    text: 'Seat 3.1’s first insert walked the plain VALUES form. But the DML gives the insert three shapes, and the club exercises all of them. The BULK form ships several tuples in one statement — ‘insert into member values ("m6", "Farid", "Pune"), ("m7", "Gita", "Delhi")’. The engine places both or neither. Why? The multi-row insert is atomic as a unit (ch.8’s contract in miniature). And a duplicate mid ANYWHERE in the list refuses the WHOLE statement, not just the offending row. The member census would walk five to seven in one statement, and the duplicate-refusal arithmetic works identically at bulk scale — the wall does not care how many rows travel together.',
  },
  {
    kind: 'para',
    text: 'The COLUMN-LIST form names the columns that receive values: ‘insert into fee (mid, film, amount) values ("m5", "Sahib", 15)’ — three values, three named columns. The fourth column, ‘paid_on’, is simply omitted. What does the engine store there? Null — the absent value — unless the declaration carries a default, in which case the default. The form is how partial records arrive honestly. The club knows the fine amount at booking time but not the payment date. The column-list insert says exactly that: these three cells are known, the rest is absent. The exam prices the form by asking what the omitted column holds, and the answer is always one of two: the declared default, or null. Never zero. Zero is a PRESENT value a writer would have to type, and the DML never invents present values.',
  },
  {
    kind: 'para',
    text: 'The third shape is the INSERT-SELECT revisited at depth: ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’. The select is a full seat-3.1 query — predicates, joins, even order by are legal inside. Its RESULT is what the insert receives, column by column in position order. Now the arithmetic the pins demand. The where gate passes exactly the two loan rows due 12 March: the m3 Vastra and the m3 Ravan (Ana’s Sahib fell due 02 March, Bala’s Ravan 05 March, Divya’s Sahib 02 March). So TWO zero-fee rows arrive, and the ledger walks five to seven. One honest constraint rides the shape: the select’s column COUNT and TYPES must match the target — three columns here, numeric-compatible amount. The engine refuses an arity mismatch exactly as ch.2’s union arity law refused misaligned unions. The query engine and the manipulation engine are one engine, and this shape is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the bulk insert against the duplicate wall.',
    steps: [
      'Take the two-row bulk insert: insert into member values ("m6", "Farid", "Pune"), ("m1", "Fake Ana", "Surat") — one legal row and one forged row, traveling together in a single statement.',
      'So, the engine checks EVERY tuple before placing any. m6 is new — legal. m1 already identifies Ana — the wall stands.',
      'Now, the refusal is WHOLESALE: the statement fails, m6 does NOT sneak in, and the member census stays at five. Atomicity means all-or-nothing — even for the innocent row.',
      'Check the honest rerun, shipping m6 alone: the census walks to six, Pune reads 3 / Delhi 2 / Nashik 1, exactly as the pin walks.',
      'Hence the bulk form costs nothing when clean and refuses everything when dirty — the wall’s verdict binds the whole statement, never the single row.',
    ],
    answer: 'the two-row bulk insert is refused whole (m1 collides); the clean rerun walks the census to six',
  },
  {
    kind: 'table',
    caption: 'The lifecycle with the ledger sum at every station — row count AND sum, the exam’s double ledger.',
    head: ['station', 'rows', 'fee sum', 'the arithmetic'],
    rows: [
      ['create table fee', '0', '—', 'structure without contents'],
      ['insert × 5', '5', '510', '60 + 260 + 40 + 90 + 0'],
      ['update +30 where mid = m3', '5', '570', '510 + 30 × 2 matched rows'],
      ['delete where amount = 0', '4', '570', 'a zero row leaves; the sum untouched'],
      ['insert-select (2 zero rows)', '6', '570', 'zeros add rows, never rupees'],
      ['drop table fee', '0', '—', 'the relation itself retires'],
    ],
  },

  {
    kind: 'para',
    text: 'One quiet marvel rides the lifecycle’s last station. After ‘drop table fee’, the fee rows are gone and the fee STRUCTURE is gone. But the **CATALOG** — the database’s own dictionary of what exists — survives and remembers everything else. member and loan remain declared, their columns and types and keys intact, every constraint and privilege still on file. The catalog is itself queryable — seat 3.5’s information_schema note names it — and it is the reason the DDL’s promises can be enforced at all. The engine consults its own dictionary before every statement, and the dictionary is kept by the same DDL this seat walks. Declare a table and the catalog grows. Alter it and the catalog is edited. Drop it and the entry is removed. Schema work is catalog work, and the catalog is the schema.',
  },
]

function db32InsertSelectSvg(): string {
  const W = 880
  const H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The insert-select board: the loan table on the left with two rows due 2026-03-12 highlighted, the select pipeline carrying mid, film and the literal 0 across, and the fee table on the right receiving exactly two new zero rows">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">insert into fee (select mid, film, 0 from loan where due = '2026-03-12') — two rows cross</text>`
  // loan table (left)
  s += `<rect x="40" y="70" width="300" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="40" y="70" width="300" height="24" fill="#2563eb"/>`
  s += `<text x="190" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">loan — where due = '2026-03-12'</text>`
  const loanRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '2026-03-02', false],
    ['m2', 'Ravan', '2026-03-05', false],
    ['m3', 'Vastra', '2026-03-12', true],
    ['m3', 'Ravan', '2026-03-12', true],
    ['m4', 'Sahib', '2026-03-02', false],
  ]
  loanRows.forEach((r, i) => {
    const y = 94 + i * 25
    if (r[3]) s += `<rect x="42" y="${y - 1}" width="296" height="23" fill="#d97706" opacity="0.25"/>`
    s += `<text x="60" y="${y + 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  // pipeline arrow
  s += `<line x1="348" y1="145" x2="530" y2="145" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="530,145 518,139 518,151" fill="#059669"/>`
  s += `<text x="440" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#059669" text-anchor="middle">select mid, film, 0</text>`
  s += `<text x="440" y="165" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle">2 rows survive the where gate</text>`
  // fee table (right)
  s += `<rect x="540" y="70" width="300" height="150" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<rect x="540" y="70" width="300" height="24" fill="#059669"/>`
  s += `<text x="690" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">fee — after the insert-select</text>`
  const feeRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '60.00', false],
    ['m2', 'Ravan', '260.00', false],
    ['m3', 'Vastra', '70.00', false],
    ['m3', 'Ravan', '120.00', false],
    ['m4', 'Sahib', '0.00', false],
    ['m3', 'Vastra', '0.00', true],
    ['m3', 'Ravan', '0.00', true],
  ]
  feeRows.slice(0, 6).forEach((r, i) => {
    const y = 94 + i * 20
    if (r[3]) s += `<rect x="542" y="${y - 1}" width="296" height="19" fill="#059669" opacity="0.22"/>`
    s += `<text x="560" y="${y + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}${r[3] ? '  ← new' : ''}</text>`
  })
  s += `<text x="690" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">+2 zero rows: (m3, Vastra, 0) and (m3, Ravan, 0)</text>`
  s += `<text x="${W / 2}" y="${H - 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the select runs first, its result feeds the insert — one statement, two tables touched, no values typed by hand</text>`
  s += '</svg>'
  return s
}

function db32DuplicateWallSvg(): string {
  const W = 640
  const H = 260
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The refused-duplicate panel: an insert of a second m1 row meets the primary key wall and is refused, while the original five member rows stand unchanged">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the primary key is a wall, not advice</text>`
  // incoming insert
  s += `<rect x="40" y="70" width="240" height="64" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<text x="160" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626" text-anchor="middle">insert into member</text>`
  s += `<text x="160" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">values ('m1', 'Fake Ana', 'Surat')</text>`
  // wall
  s += `<rect x="300" y="60" width="26" height="90" fill="#dc2626"/>`
  s += `<text x="313" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">primary key (mid)</text>`
  // refused marker
  s += `<line x1="286" y1="88" x2="294" y2="112" stroke="#dc2626" stroke-width="3"/>`
  s += `<line x1="294" y1="88" x2="286" y2="112" stroke="#dc2626" stroke-width="3"/>`
  // member table standing
  s += `<rect x="360" y="70" width="240" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="360" y="70" width="240" height="24" fill="#2563eb"/>`
  s += `<text x="480" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">member — untouched, 5 rows</text>`
  const members: Array<[string, string]> = [['m1', 'Ana'], ['m2', 'Bala'], ['m3', 'Cara'], ['m4', 'Divya'], ['m5', 'Esha']]
  members.forEach((r, i) => {
    const y = 100 + i * 23
    s += `<text x="380" y="${y + 12}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b">${r[0]}   ${r[1]}${r[0] === 'm1' ? '   ← m1 already here' : ''}</text>`
  })
  s += `<text x="${W / 2}" y="${H - 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the engine refuses the whole insert: mid = 'm1' already identifies a tuple, and no update, warning or partial row ever lands</text>`
  s += '</svg>'
  return s
}

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'The DML trio: insert, update, delete' },
  {
    kind: 'para',
    text: 'With the club declared, the instance can finally move. The DML’s three verbs are small enough to state in a breath and precise enough to run a ledger on. Picture the club’s address book: ‘insert’ adds a new friend’s page, ‘update’ fixes what a page says, ‘delete’ removes a page. Each verb gets its club walk below, with the exact row arithmetic the pins demand.',
  },
  {
    kind: 'para',
    text: '‘insert into member values ("m6", "Farid", "Pune")’ places one tuple. The member census walks five rows to six, and the city census that seat 3.1 pinned at Pune 2 / Delhi 2 / Nashik 1 becomes Pune 3, Delhi 2, Nashik 1. The values arrive IN COLUMN ORDER — mid, name, city — because without an explicit column list, the engine maps by position, not by name. The second insert never lands at all: ‘insert into member values ("m1", "Fake Ana", "Surat")’ names the primary key mid = "m1", and m1 already identifies Ana’s tuple. The engine refuses the WHOLE statement — no partial row, no warning-and-continue. Why so strict? The primary key is not advice; it is the identification promise. Ch.2’s identification craft ends exactly here: two tuples with the same key are not two facts. They are one fact written twice — and the DDL was built to make saying it twice impossible.',
  },
  {
    kind: 'para',
    text: 'The third insert shows the DML’s compositional power. The VALUES clause is optional, and a full ‘select’ may feed the insert instead: ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’. The select runs first. Two loan rows carry the 12 March due date — the m3 Vastra and the m3 Ravan — and the insert adds one zero-amount fee row for each. The fee ledger walks five rows to seven, the two new rows carrying the literal 0 in the amount column. Not fines yet. This is the club’s own accrual convention: a fine record opens at zero the day the due date passes unpaid. One statement, two tables touched, zero values typed by hand. The query engine and the manipulation engine are one engine.',
  },
  {
    kind: 'figure',
    caption:
      'The insert-select board. On the left, the loan table with its where gate — only the two rows due 2026-03-12 survive (the m3 Vastra and the m3 Ravan, highlighted). The select carries mid, film and the literal 0 across. On the right, the fee ledger receives exactly those two rows as zero fines, walking five rows to seven.',
    svg: db32InsertSelectSvg(),
  },
  {
    kind: 'para',
    text: '‘update’ revises in place. ‘update fee set amount = amount + 30 where mid = "m3"’ is the pin’s exact arithmetic. The where gate selects Cara’s two rows — Vastra at 40 and Ravan at 90 — and each walks up by 30, to 70 and 120. The row COUNT does not change (two rows before, two after). The VALUES do, and the ledger sum walks 510 to 570, because 30 was added twice — once per matched row. That "once per row" honesty is the update trap. Forget the where gate and ‘update fee set amount = amount + 30’ walks ALL five rows, the sum to 660, the club’s books quietly wrong. And ‘delete from fee where amount = 0’ closes the trio: exactly one row matches — Divya’s zero fine on Sahib — and the ledger walks seven to six in this seat’s post-insert world, or five to four in the pre-insert world the pins pin. The predicate discipline of seat 3.1 is not a query luxury. It is the safety catch on every write.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the update arithmetic on the m3 pair.',
    steps: [
      'Take the fee ledger before the update: Ana’s Sahib fine at 60, Bala’s Ravan at 260, Cara’s Vastra at 40, Cara’s Ravan at 120, Divya’s Sahib at 0 — five rows summing 510.',
      'So, the statement is ‘update fee set amount = amount + 30 where mid = "m3"’. The where gate passes only mid = m3 — Cara’s two rows.',
      'Now, the arithmetic walks row by row: 40 + 30 = 70 for the Vastra row, and 90 + 30 = 120 for the Ravan row — two rows revised, none added, none removed.',
      'Check the ledger sum: 70 + 120 + 60 + 260 + 0 = 570 — exactly 30 added per matched row, twice, so 510 + 60 = 570.',
      'Hence the update walk lands at [70, 120] for the m3 pair and 570 for the sum — and without the where gate the same statement would have walked all five rows to 510 + 150 = 660.',
    ],
    answer: 'the m3 pair walks 40→70 and 90→120; the sum walks 510→570 (and 660 without the where gate)',
  },
  { kind: 'heading', text: 'ALTER and DROP: rewriting the schema' },
  {
    kind: 'para',
    text: 'The DML moves rows; the DDL moves structure. ‘alter table member add join_year int’ extends the member relation with a fourth column. Every existing tuple — Ana, Bala, Cara, Divya, Esha, and Farid if he has joined by now — instantly carries a join_year of null, because the club never recorded it. No data moves. No row is rewritten by hand. The SCHEMA changed, and the instance stretched to fit, null filling every cell the new column finds. The symmetric removals exist too — ‘alter table ... drop column’ retires a column (and its data with it) — and other alter forms rename columns and retune types. Each one is a renovation to the building while the furniture stays.',
  },
  {
    kind: 'para',
    text: '‘drop table fee’ is the DDL’s exit: the relation leaves the catalog entirely — structure, contents, declaration, every index and privilege attached to it. After the drop, ‘select * from fee’ is not an empty answer but an ERROR, because there is no fee table for the engine to read. The census table below fixes the whole seat’s vocabulary in one plate, and the GATE lens rides it: identifying which statement belongs to which language — and which statement destroys data against which destroys structure — is a standing Section 9 set. The transaction echo closes the seat honestly: updates, inserts and deletes can be undone inside a transaction (ch.8’s all-or-nothing contract), and even a drop can be rolled back before its commit — but a committed drop is total. That is why the club’s DBA, not its clerk, holds the DDL privilege at all. Seat 3.5 writes that privilege down.',
  },
  {
    kind: 'table',
    caption: 'The DDL/DML census: what each statement moves, and what it leaves behind.',
    head: ['statement', 'language', 'moves', 'leaves behind'],
    rows: [
      ['create table', 'DDL', 'the schema: a new relation, declared', 'the catalog grows; zero rows exist'],
      ['alter table … add', 'DDL', 'the schema: a new column, null-filled', 'every existing tuple, stretched'],
      ['drop table', 'DDL', 'the schema: the relation, entirely', 'nothing — even selects now error'],
      ['insert', 'DML', 'the instance: new tuples arrive', 'the structure untouched'],
      ['update … set', 'DML', 'the instance: matched tuples revised', 'the row count unchanged'],
      ['delete from … where', 'DML', 'the instance: matched tuples removed', 'the structure, ready for inserts'],
    ],
  },
  {
    kind: 'para',
    text: 'The alter family completes its census with the forms beyond add. ‘alter table member rename to patrons’ renames the RELATION — every query against member now errors until it is rewritten; the catalog entry changed, the data untouched. ‘alter table member rename column city to home_city’ renames an attribute — same tuples, new label. The exam asks which queries break, and the answer is exactly those naming the old column. ‘alter table fee modify amount numeric(8,2)’ widens a domain — the geometry grows from 6.2 to 8.2, and every existing value still fits, since the budget only grew. Narrowing is the dangerous direction, and the engine refuses it when rows would fall outside the smaller cage. Each form is a renovation the DDL prices precisely, and each costs nothing at the row level unless the data must move.',
  },
  {
    kind: 'exercises',
    title: 'Extra drills',
    sets: [
      {
        level: 'L2',
        questions: [
          {
            q: 'The club runs, in order on the FIVE-row fee ledger (sum 510): (i) ‘insert into fee (mid, film, amount) values ("m5", "Navrang", 35)’; (ii) ‘update fee set amount = amount - 10 where film = "Sahib"’; (iii) ‘delete from fee where mid = "m5"’. State the row count and the sum after each step.',
            solution: [
              'Take step (i): the column-list insert names mid, film, amount — paid_on rides null. The ledger walks to 6 rows, and the sum walks 510 + 35 = 545.',
              'So, step (ii): the gate passes film = Sahib — Ana’s 60 and Divya’s 0, both Sahib fines. Each walks -10: 60→50 and 0→-10… wait. The check constraint amount >= 0 (seat 3.5’s promise) refuses an update that drives a fine negative. The whole statement fails; the ledger stays 6 rows at 545.',
              'Now, step (iii) runs on the untouched ledger: the gate passes mid = m5 — the one Navrang row — and the ledger walks back to 5 rows, sum 545 - 35 = 510.',
              'Check the honest what-if: had the club not declared the check, the negative -10 would have landed and the sums would read 535 then 500. The constraint changes the story — which is exactly why seat 3.5 declares it.',
              'Hence (i) 6 rows / 545; (ii) refused by the check (6 rows / 545 standing); (iii) 5 rows / 510 — the ledger returns home.',
            ],
            answer: '(i) 6 rows, sum 545; (ii) refused (the check guards the negative); (iii) 5 rows, sum 510',
          },
          {
            q: 'Reconstruct the member declaration from the census evidence alone. The club’s roster holds ids "m1"…"m6", names of 3-5 letters, exactly three cities (Pune, Delhi, Nashik), and the primary-key wall refused a duplicate m1. Write the create-table statement, and justify every choice from the evidence.',
            solution: [
              'Take the ids first: "m1" through "m6" are 2 characters. But the census pins the ATTRIBUTE domain — ids may grow with the membership. So varchar(4) declares headroom, not the current max: char(2) would be the current max dressed as a law.',
              'So, the names: 3-5 letters today, human names tomorrow. varchar(20) declares the ceiling the club will never plausibly cross, and the variable-length form costs only the characters carried.',
              'Now, the cities: exactly three values today, but cities are an open-ended domain — a patron from Surat rode through this seat’s exercises. varchar(15) beats any enum-like fix, because the check-constraint alternative (city in a list) hard-codes the roster and defeats Farid of Surat.',
              'Check the key: the duplicate-m1 refusal is the primary-key wall’s witness. primary key (mid) is the identification promise ch.2’s craft chose — one attribute, no nulls, no duplicates.',
              'Hence create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every token of the declaration justified by a pinned witness. That is the DDL craft: declarations are arguments, not conventions.',
            ],
            answer: 'create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every choice priced from the census evidence',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'One arithmetic habit finishes the write side honestly: after ANY multi-row write, re-read the ledger. ‘select count(*), sum(amount) from fee’ is the accountant’s breath, and the pins give the resting values (5 rows, 510 — or 6 and 570 once the insert-select has run). The habit catches what the row-count report cannot. An update that matched the WRONG rows reports its count cheerfully; only the sum tells the truth. The exam’s arithmetic questions are this habit formalized — every write walk this seat priced ended in a count AND a sum, and neither alone is the ledger.',
  },
  { kind: 'heading', text: 'What the engine reports, and what the gate drills' },
  {
    kind: 'para',
    text: 'Every DML statement RETURNS an answer the application reads, and the census prices each. An insert reports how many rows it placed: one for the plain form, two for the bulk pair, two for the club’s insert-select. An update reports how many rows CHANGED. The m3 walk reports two. And an update whose where gate matches nothing reports ZERO rows changed, successfully — an update that matches nothing is not an error; it is an empty edit. A delete reports how many rows it removed: one for the club’s zero-row walk. The exam turns the report into the question: "how many rows does the statement affect?" — and the answer is the where gate’s census, nothing more. One dialect note rides with the gate’s favorites: MySQL’s multi-table update can revise TWO tables in one statement (‘update member join fee on member.mid = fee.mid set fee.amount = fee.amount + 30’), a shape standard SQL reaches with subqueries instead. The dialect census is named, never drilled — the GATE’s standing sets live in the single-table shapes this seat walked.',
  },
  {
    kind: 'para',
    text: 'The GATE lens closes the seat the way the opening promised. Section 9’s DDL identification set — which statement is DDL, which DML, which destroys data against which destroys structure — is the census table read backward. The type census set (char versus varchar, the numeric geometry, the empty string versus null) is the ledger plate. Both are standing sets, and both are answerable from this seat’s two plates without any new vocabulary. The split lives in what each statement MOVES. The types live in what each column HOLDS. The transaction echo is the honest forward pointer one more time: every DML statement this seat walked is atomic alone, and ch.8 will make many statements atomic together — the all-or-nothing contract scaled from the row to the business act.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The column ‘name char(10)’ stores the value "Avi". What the engine actually holds is —',
        options: ['"Avi" with no padding', '"Avi" followed by 10 spaces', 'the insert is refused', '"Avi" followed by 7 spaces', '"Avi" stored as null'],
        answer: 0,
        explain: 'char(n) is the fixed-length law. The cell is 10 characters wide, "Avi" costs 3, so 7 spaces pad the tail. "No padding" describes varchar, not char. The 10-space option miscounts the pad — 10 extra would make 13 characters. And refusal is what an over-long value earns, never a short one.',
      },
      {
        q: 'A column declared ‘numeric(3,1)’ — which value is stored EXACTLY?',
        options: ['444.5 (four digits)', '4.45 (two decimals)', '4445 (no point)', 'cannot be said', '44.5 (three digits, one after the point)'],
        answer: 3,
        explain: 'numeric(p,d) means p total digits, d after the point. numeric(3,1) takes 44.5 exactly — two digits before the point, one after, three total. 444.5 needs four digits before the point. 4.45 needs two after. 4445 has a digit in the wrong place and no point at all.',
      },
      {
        q: 'The club runs ‘delete from fee where amount = 0’. What disappears?',
        options: ['only rows whose amount is 0', 'the fee table entirely', 'all five fee rows', 'the amount column', 'nothing — delete only hides rows'],
        answer: 3,
        explain: 'delete is DML over the INSTANCE: only the matched rows go — m4’s zero row — and the table lives on, ready for inserts. The table itself leaves only under ‘drop table’ (DDL). The amount column leaves only under ‘alter table … drop column’.',
      },
      {
        q: 'The fee ledger holds Ana 60, Bala 260, Cara 40, Cara 90, Divya 0 — five rows summing 510. After ‘update fee set amount = amount + 30 where mid = "m3"’, the ledger sums to —',
        options: ['540', '570', '660', 'still 510', 'the statement is refused'],
        answer: 4,
        explain: 'The where gate matches Cara’s two rows only: 40→70 and 90→120. So 30 is added twice, and 510 + 60 = 570. 540 adds once. 660 is the no-gate walk over all five rows. "Still 510" forgets that update revises values.',
      },
      {
        q: 'After ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’ on the five-row fee ledger, the ledger holds —',
        options: ['5 rows', '6 rows', '7 rows', 'the insert is refused', '6 rows and one null'],
        answer: 2,
        explain: 'The select returns exactly two loan rows due 2026-03-12 — the m3 Vastra and the m3 Ravan. Two zero-amount rows join the ledger: five walk to seven. The insert succeeds — no key collision, since fee’s pair key (mid, film) has no zero-fine rows yet.',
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
            q: 'Classify each statement by language and by what it moves: ‘create table screening (hall varchar(8), hour int)’; ‘insert into screening values ("Alpha", 6)’; ‘drop table screening’.',
            solution: [
              'Take the three statements one at a time, against the DDL/DML contract.',
              'So, ‘create table screening (hall varchar(8), hour int)’ is DDL: it declares a new relation — two columns from the seven-type census — and the catalog grows while zero rows exist.',
              'Now, ‘insert into screening values ("Alpha", 6)’ is DML: it places one tuple into the instance — hall "Alpha", hour 6 — leaving the structure untouched.',
              'Check the last one: ‘drop table screening’ is DDL again. The relation leaves the catalog entirely — structure, the one row, everything — and any later select on it errors.',
              'Hence DDL, DML, DDL; schema, instance, schema — the contract holds at every station.',
            ],
            answer: 'DDL (schema grows) / DML (instance gains a row) / DDL (relation removed)',
          },
          {
            q: 'The club declares ‘city varchar(15)’ and inserts "Mumbai Suburban District". What does the engine do, and why does the answer not depend on the char/varchar split?',
            solution: [
              'Take the value’s length first: "Mumbai Suburban District" carries 24 characters.',
              'So, the declaration varchar(15) sets 15 as the CEILING, not the bill — and 24 exceeds the ceiling.',
              'Now, the engine refuses the insert outright: value too long for the column. In strict SQL the statement errors. Some engines truncate with a warning — and the exam expects the strict answer named.',
              'Check why the split never enters: char(15) would pad a short value with spaces, but neither form accepts a value past its declared n.',
              'Hence the insert is refused (or warned-truncated only in lenient dialects) — the ceiling binds both string forms.',
            ],
            answer: 'refused — 24 characters exceed the declared ceiling of 15 (ceiling binds char and varchar alike)',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Write the declaration for the screening table the club actually needs — hall, hour, film, and the day — with film referencing the loan ledger’s film values, and state which column(s) form the primary key.',
            solution: [
              'Take the columns first: hall varchar(8), hour int, film varchar(20), day date — four columns, three types from the census.',
              'So, the identification question: can one hall at one hour show two films on one day? No — a hall shows one film per slot. So the pair (hall, hour) with the day pins it: primary key (hall, hour, day).',
              'Now, the reference: film names a film the club owns, declared in loan’s film column. So ‘foreign key (film) references loan(film)’ would be the clause if loan.film were a declared key. In the club’s world the reference is declared conceptually, the engine clause reserved for the real key columns.',
              'Check the census: 4 columns, 1 composite key of 3 attributes, the date type carrying the club year 2026.',
              'Hence ‘create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))’ — the DDL answers "what identifies a screening" before any row exists.',
            ],
            answer: 'create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))',
          },
          {
            q: 'The fee ledger holds 60, 260, 40, 90, 0 (sum 510). Walk BOTH statements: ‘update fee set amount = amount + 30’ (no where) and ‘update fee set amount = amount * 2 where amount >= 100’. What does the ledger sum to after each, run independently from the original ledger?',
            solution: [
              'Take statement one: no where gate — every row matches.',
              'So, each of the five amounts walks +30: 60→90, 260→290, 40→70, 90→120, 0→30. The sum walks 510 + 5×30 = 510 + 150 = 660.',
              'Now, statement two, from the original ledger again: the gate passes amounts ≥ 100. Bala’s 260 passes; Cara’s 120-row at 90 is BELOW 100 — so only 260 matches.',
              'Check the doubling: 260 × 2 = 520. The ledger reads 60, 520, 40, 90, 0 — summing 60 + 520 + 40 + 90 + 0 = 710.',
              'Hence 660 after the blind update, 710 after the gated doubling — the where gate is the difference between bookkeeping and accident.',
            ],
            answer: '660 (all five rows +30); 710 (only the 260 row doubles)',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club runs, in order: ‘insert into member values ("m6", "Farid", "Pune")’; then ‘insert into member values ("m1", "Fake Ana", "Surat")’; then ‘update member set city = "Surat" where mid = "m1"’. State the final member census and the fate of each statement.',
            solution: [
              'Take the world before: five members — m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi — with primary key (mid).',
              'So, statement one inserts m6 Farid Pune: no collision — m6 is new. The census walks to six members: Pune 3 / Delhi 2 / Nashik 1.',
              'Now, statement two inserts m1 Fake Ana Surat: the primary key wall stands — m1 already identifies Ana. The WHOLE insert is refused, and no partial row lands.',
              'Check statement three, which updates m1’s city to Surat: m1 exists (it is Ana), the gate passes one row, and the census reads Pune 2 / Delhi 2 / Nashik 1 / Surat 1 over six members. Ana has moved cities — she has not been forged.',
              'Hence the final census: six members, cities Pune 2 / Delhi 2 / Nashik 1 / Surat 1 — one insert landed, one refused by the wall, one update moved a real tuple.',
            ],
            answer: '6 members; Pune 2, Delhi 2, Nashik 1, Surat 1; insert 1 lands, insert 2 refused (duplicate key), update moves Ana',
            figures: [
              {
                caption:
                  'The refused-duplicate wall: the forged insert carrying mid = "m1" meets the primary key and is refused whole. The member table’s five (later six) rows stand untouched — two tuples with one key are one fact written twice.',
                svg: db32DuplicateWallSvg(),
              },
            ],
          },
          {
            q: 'Explain, with the club’s own rows, why the foreign key clause ‘foreign key (mid) references member(mid)’ on the loan table would refuse ‘insert into loan values ("m9", "Kantara", "action", "2026-03-20")’ — and what ch.2 witness this prices.',
            solution: [
              'Take the reference first: the clause promises that every value in loan.mid exists in member.mid. The engine polices the promise on EVERY insert.',
              'So, the incoming row carries mid = "m9". The member table holds m1 through m6 — m9 identifies nobody.',
              'Now, the engine refuses the insert: the row would reference a member tuple that does not exist — a loan by a member who never joined.',
              'Check the ch.2 witness it prices: the m9 refusal was the relational model’s referential-integrity walk, proved by hand from the heading set. Here the SAME refusal costs one DDL line and runs forever.',
              'Hence the refusal is the constraint made mechanical — ch.2’s craft became the engine’s own police, and no query-side check can ever be forgotten again.',
            ],
            answer: 'refused — m9 exists in no member tuple; ch.2’s m9 referential refusal now engine-enforced',
          },
          {
            q: 'The census table in this lesson lists six station rows. Which stations move the SCHEMA and which move the INSTANCE, and which single station erases data AND structure together?',
            solution: [
              'Take the split first: the DDL moves the schema — create table, alter table, drop table.',
              'So, the lifecycle’s schema stations are the first (create: the structure is declared) and the last (drop: the structure retires).',
              'Now, the instance stations: the five inserts, the +30 update, the zero-row delete, and the insert-select — all DML, all moving tuples while the structure holds.',
              'Check the eraser: drop table removes the relation ENTIRELY — rows, structure, catalog entry. It is the single station that erases both at once (delete takes rows only).',
              'Hence schema: create and drop; instance: every insert, update and delete; and drop is the only station whose undo is the catalog itself.',
            ],
            answer: 'schema: create and drop; instance: the inserts, the update, the delete; drop erases both together',
          },
        ],
      },
    ],
  },
]


const lesson32: Lesson = {
  id: 'db-ddl-dml-census',
  number: '3.2',
  title: 'DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE',
  concepts: [
          'The schema-instance contract as the DDL/DML split',
          'The seven-type census with the char/varchar and numeric-precision laws',
          'The create-table walk with composite and foreign keys',
          'The DML trio: insert, the insert-select, update, delete',
          'Alter and drop: renovating and retiring the structure',
  ],
  objectives: [
          'Declare the club: three create-table walks, with keys and references',
          'Price the seven basic types: the char-pad and numeric-precision arithmetic',
          'Walk the DML trio: exact row and sum arithmetic at every station',
          'Distinguish delete from drop and alter from insert by what each leaves behind',
          'Recite the lifecycle: create, insert, update, delete, drop with row counts',
  ],
  prerequisites: ['db-basic-structure-walked'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks32a,
    ...blocks32b,
    ...blocks32c,
  ],
}
// part-db33-a.ts — CS RUN 55, seat 3.3 'The Function Census: Math, Text, Date,
// Aggregates', first third: the opening (SQL grows a toolbox; the four-family
// census declared; MySQL 8 the named dialect with the reference manual cited;
// the scalar/aggregate kind-shift previewed) and the first two families — the
// math family (ABS, ROUND, the CEIL/FLOOR pair, MOD, POWER, and arithmetic in
// select expressions priced on the fine ledger) and the text family (CONCAT,
// UPPER/LOWER, LENGTH, SUBSTRING, REPLACE, TRIM, with the like echo from seat
// 3.1) — closing with Illustration 1, which prices both families in one walk.
// Registry: the builder db33FunctionShelfSvg is defined here and used by this
// file's figure only. Ground: cs-db-sks7e-ch3 + cs-db-mysql-ref + cs-db-gate-s9.
// Study-never-reproduce absolute: every call, result and walk below is OUR OWN,
// priced on the film club (member, loan, fee — seat 3.1 and 3.2's world).

function db33FunctionShelfSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720

  const shelf = (
    y0: number,
    barColor: string,
    family: string,
    tag: string,
    call: string,
    arrow: string,
    result: string,
    note: string,
  ): string =>
    `<rect x="16" y="${y0}" width="688" height="26" rx="6" fill="${barColor}"/>` +
    `<text x="30" y="${y0 + 17.5}" font-family="${font}" font-size="13" font-weight="600" fill="#ffffff">${family}</text>` +
    `<text x="690" y="${y0 + 17.5}" text-anchor="end" font-family="${font}" font-size="12" fill="#ffffff">${tag}</text>` +
    `<text x="30" y="${y0 + 50}" font-family="${font}" font-size="12.5">` +
    `<tspan fill="#334155">${call}</tspan>` +
    `<tspan fill="#059669" font-weight="600"> ${arrow} </tspan>` +
    `<tspan fill="#1e293b" font-weight="600">${result}</tspan>` +
    `<tspan fill="#64748b"> — ${note}</tspan>` +
    `</text>` +
    `<line x1="16" y1="${y0 + 62}" x2="704" y2="${y0 + 62}" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>`

  return (
    `<svg viewBox="0 0 ${W} 372" role="img" aria-label="The function shelf: the four families of this lesson as four labelled shelves, each carrying one pinned worked example. Shelf one, the math family — magnitude, rounding, remainder, power, 6 calls walked — with abs of minus 40 returning 40, the waived fine's magnitude. Shelf two, the text family — assembly, case, length, slice, swap, trim, 7 calls walked — with concat of 'Sahib' and ' disc' returning 'Sahib disc', the display label assembled. Shelf three, the date family — extractors, day gaps, display code, 5 calls plus the clock named — with datediff of 2026-03-12 and 2026-03-02 returning 10, the return wave ten days on. Shelf four, in violet because these five are different in kind — the column collapses to one value, 5 walkers plus distinct — with avg of amount returning 102 over the ledger's five rows. Footer: every call takes arguments in parentheses and returns one value.">` +
    shelf(16, '#2563eb', 'THE MATH FAMILY — magnitude · rounding · remainder · power', '6 calls walked',
      'abs(-40)', '→', '40', 'the waived fine’s magnitude') +
    shelf(100, '#2563eb', 'THE TEXT FAMILY — assembly · case · length · slice · swap · trim', '7 calls walked',
      "concat('Sahib', ' disc')", '→', "'Sahib disc'", 'the display label assembled') +
    shelf(184, '#2563eb', 'THE DATE FAMILY — extractors · day gaps · display code', '5 calls + the clock named',
      "datediff('2026-03-12', '2026-03-02')", '→', '10', 'the return wave, ten days on') +
    shelf(268, '#7c3aed', 'THE AGGREGATE FIVE — the column collapses to one value', '5 walkers + distinct',
      'avg(amount)', '→', '102', 'over the ledger’s five rows') +
    `<text x="360" y="352" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">every call: arguments in parentheses, one value back — the census below prices each family on the club’s own values</text>` +
    `</svg>`
  )
}

export const blocks33a: Block[] = [
  { kind: 'heading', text: 'SQL Grows a Toolbox of Little Helpers' },
  { kind: 'para', text: 'You already speak some SQL. Seat 3.1 taught you how to ask for rows — select, from, where, like, distinct, order by, and the set operations. Seat 3.2 taught you how to build and move — create table, insert, update, delete, alter, drop. But look closely at what the grammar moves: values. A fine to round to a whole rupee. A name to assemble for a display label. A gap of days to price between two dues. A column of amounts to total. The grammar can carry a value; by itself it does not transform one. So think of a kitchen drawer of small tools, each doing one small job. For that, SQL — like every serious language — ships a **toolbox**: named helpers that take arguments, compute, and hand back one value, callable anywhere an expression slot opens. This lesson opens the drawer and walks its census.' },
  { kind: 'para', text: 'The census runs in four families, and the film club will price every one of them on its own values. The **math family** repairs and rounds numbers. abs strips a sign. round snaps a fraction to the nearest whole. ceil and floor choose sides. mod prices remainders. power raises. The **text family** shapes strings. concat assembles. upper and lower fold case. length counts. substring slices. replace swaps. trim strips padding. The **date family** reads the calendar: year, month and day extract a date’s parts, datediff measures the gap between two dates, date_format dresses a date for display — and with this family the club’s year 2026 finally gets declared. The **aggregate five** — avg, min, max, sum, count — are different in kind, and the difference is worth stating now. The first three families eat one row’s value and return one value; the aggregates eat a whole column and return one value for the relation. They are the bridge to seat 3.4’s grouping engine, and the census ends on them.' },
  { kind: 'callout', tone: 'definition', title: 'A function, priced once', text: 'A **function** is a named operation: arguments in, one value back, and the same input always yielding the same output — the purity that makes this whole census auditable by hand. In five-year-old words: a function is a little machine. You feed it. It does one small job. It hands you one answer. Same in, same out. A **scalar function** prices per row: feed it one row’s value, get one value back. An **aggregate function** prices per column: feed it every row’s value in a column, get one value back for the relation. Everything else in this lesson is that shape walked, family by family, on the club.' },
  { kind: 'para', text: 'Name the dialect honestly before the first call. The club’s engine speaks **MySQL 8** — its own voice for the shared language. This seat’s web register is that engine’s reference manual, the built-in function reference at dev.mysql.com. Its function index runs page after page; no lesson should try to walk it all, and this one does not. What the census walks is the shape of the toolbox and the calls that do the daily work. Most of them are the standard-SQL core, portable across engines: the aggregate five, the arithmetic rounders, the string shapers. The display-format function is where dialects diverge most visibly: MySQL speaks date_format with % codes, Oracle and PostgreSQL answer with to_char, SQL Server with convert. Learn the census shape once. Then check the named dialect’s manual per call.' },
  { kind: 'para', text: 'How a call reads, once and for all: name(arguments) — the arguments comma-separated inside parentheses, their order fixed by the manual, the return value’s type announced by the family. Where do calls appear? Wherever an expression is legal. In the select list, computing a column. In the where clause, testing a computed value. In order by, sorting on one. Even inside insert values, where seat 3.2’s walk already slipped a computed 0 into a new fee row without saying so. Keep one boundary in sight — the kind-shift. A scalar call in the select list runs once per surviving row. An aggregate call runs once for the whole relation. Everything in the first three families is scalar. The aggregate five wait at the census’s end.' },
  { kind: 'para', text: 'The route is five beats. First the math family, priced on a waived fine, a drifting average and a remainder. Second the text family, priced on the club’s titles, genres and padded columns, closing with Illustration 1, which prices both families in one walk. Third the date family — where the club year 2026 is declared and the two datediff walks are taken — closing with Illustration 2 and the date line. Fourth the aggregate five over the fine ledger, the column collapsing to one value. Fifth the retention honesty: aggregates are bag operators, duplicates are kept, and chapter 2’s set law returns priced on the ledger. The examination lens stays live throughout: GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 keeps the same ground — this census is the vocabulary under both. Its two classic traps, distinct inside an aggregate and nulls skipped by one, are this lesson’s own closing work.' },
  { kind: 'terms', items: [
    { term: 'function', def: 'a named operation that takes arguments and returns one value: abs(-40) returns 40. One little machine, callable anywhere an expression slot opens — same in, same out.' },
    { term: 'scalar function', def: 'a function priced per row — one row’s value in, one value out. Every call in the math, text and date families is scalar. One row, one answer.' },
    { term: 'aggregate function', def: 'a function priced per column — a whole column’s values in, one value out for the relation. The five: avg, min, max, sum, count. The piggy-bank counters.' },
    { term: 'argument', def: 'one input to a call, comma-separated inside the parentheses; order is fixed by the manual. mod(7, 2) takes two arguments and is not the same call as mod(2, 7) — swap them and the question changes.' },
    { term: 'dialect', def: 'an engine’s own voice for the shared language. The club’s is MySQL 8; the standard-SQL core travels, but display formats and clock names diverge per engine. The manual decides.' },
  ] },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lines cross this seat', text: 'GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 carries the same ground. The census serves both directly: exam questions name a function and an input and ask for the return, or hand you a where clause with a computed test and ask what survives. Mark the two standing traps now — count(distinct …) inside the parentheses, and the aggregate-null behavior (aggregates skip nulls; count(*) never does). Both are priced in the closing section, and seat 3.4’s grouping engine builds directly on the aggregate five.' },

  { kind: 'heading', text: 'The Math Family: Magnitude, Rounding, Remainder, Power' },
  { kind: 'para', text: 'The math family opens the census because its members are the smallest to state and the easiest to audit — every result recoverable with primary-school arithmetic, which is exactly why the family is worth walking slowly: each call hides one small decision. Home scene: the kitchen calculator, one button per small job. Start with **abs**, the absolute value — the sign-stripper. Seat 3.2’s ledger stores amounts as numeric(6,2), and nothing in the declaration forbids a negative: when the club once refunded a fine, the clerk wrote a reversal row carrying amount −40 — a credit riding the same column the debts ride. abs(-40) returns 40: the magnitude, the how-much with the direction stripped. The mathematics shelf writes the same operation |−40| = 40; SQL writes it as a call. The club’s reading: the reversal cost the treasury exactly as much as a 40-rupee fine collects — the column’s sign records which way the money moved, and abs prices how much.' },
  { kind: 'para', text: 'Next **round**, the nearest-integer snapper — and home has one already: the bathroom scale, which never shows eleven decimal places. It snaps to the nearest whole; so does the call. round(102.6) returns 103: the input sits 0.6 past the integer 102, and round snaps to the nearest whole — fractions of 0.5 and beyond round up, smaller fractions round down. The club’s reading is a display honesty. Say a future fee row nudges the mean off its pinned 102 and a computed average lands on 102.6. A whole-rupee answer displayed as 102.6 embarrasses the treasurer’s report, and round prices it at 103. The call also wears a two-argument form, round(x, d), which snaps to d decimal places instead of zero. Name it and move on — the census’s work is the nearest-integer form.' },
  { kind: 'para', text: 'Then the rounding pair, and the pair is where the family hides its favorite examination trap. Think of a tall cupboard: the shelf above you, the floor under you — neither moves. **ceil** rounds up: the ceiling is the smallest whole number not below the input, so ceil(2.1) returns 3 — never mind that 2.1 is nearer to 2; the ceiling never looks down. **floor** rounds down: the floor is the largest whole number not above the input, so floor(2.9) returns 2 — never mind that 2.9 is nearer to 3; the floor never looks up. The pair exists because real computations land on fractions and policy must pick a side: whenever the club converts a computed charge into a billed one, ceil never undercharges and floor never overcharges. Hold the three calls together — for a computed charge sitting between two whole rupees, round, ceil and floor offer three different policies — and you hold the trap. The exam names the input and asks which call; the answer is whichever side the policy picks.' },
  { kind: 'para', text: '**mod** is the remainder operator, and you have run it at home without knowing its name. Share seven sweets two at a time: three rounds, one sweet left in the tin. mod(7, 2) returns 1, because 7 divided by 2 is 3 with 1 left over — 7 = 3 × 2 + 1, the identity the call computes the last term of. Its daily work is parity: mod(n, 2) returns 0 exactly when n is even and 1 exactly when n is odd — SQL’s way of asking odd-or-even, and the standing trick behind every alternate-day or every-other-row rule. The club’s reading: any batching rule that splits the ledger into alternate days, alternate slips or two piles reaches for mod before anything else. It is the census’s smallest call and one of the most used.' },
  { kind: 'para', text: '**power** is the exponent machine, and home has the game that explains it: double your pocket money every day and watch it run away. power(x, e) raises x to the e-th power, and power(2, 10) returns 1024. Walk the ladder rather than memorize the landing: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$, the same ladder the storage chapters price when they explain why a byte’s addressing runs in powers of two. Two notes and the family closes. First, the superscript habit: mathematics writes 2¹⁰, but SQL has no caret operator — power is the caret’s industrial form, and in code the call is power(2, 10). Second, the family’s honesty: every member returns one value per input, the scalar contract, and every result above is re-derivable by hand in one line — which is the audit habit’s demand and the reason these six calls opened the census.' },
  { kind: 'algorithm', title: 'The math family, priced on literals (MySQL 8)', lines: [
    { code: "select abs(-40);", note: 'the waived reversal’s magnitude → 40' },
    { code: "select round(102.6);", note: 'the nearest whole rupee → 103' },
    { code: "select ceil(2.1), floor(2.9);", note: 'the rounding pair → 3 up, 2 down' },
    { code: "select mod(7, 2);", note: 'the remainder after dividing by 2 → 1' },
    { code: "select power(2, 10);", note: 'the doubling ladder’s tenth rung → 1024' },
    { code: "select mid, film, amount, amount + 30 from fee;", note: 'arithmetic in the select list — the what-if column, walked below' },
  ], note: 'MySQL 8 answers a from-less select on bare literals. The calls shown are the standard-SQL core except where the manual says otherwise.' },
  { kind: 'table', caption: 'The math family’s census: six calls, six returns, each with its club reading — every row hand-auditable in one line, by you.', head: ['call', 'returns', 'the club reading'], rows: [
    ['abs(-40)', '40', 'the waived reversal’s magnitude — the sign was direction, not amount'],
    ['round(102.6)', '103', 'the drifting mean displayed to the whole rupee'],
    ['ceil(2.1)', '3', 'the ceiling — never below the input, even when nearer'],
    ['floor(2.9)', '2', 'the floor — never above the input, even when nearer'],
    ['mod(7, 2)', '1', '7 = 3 × 2 + 1 — the remainder prices parity'],
    ['power(2, 10)', '1024', '2¹⁰ — ten doublings of the ladder'],
  ] },
  { kind: 'para', text: 'One more member of this section, and it is not a call at all: plain arithmetic in the select list. Home scene: pocket money is 10, and someone asks what if it rose by 30. You do the sum in your head; nothing in your purse changes. SQL does the same trick. The operators +, −, × and ÷ (SQL writes the last two * and /) mix freely with function calls, and the engine evaluates them per surviving row — multiplication and division first, addition and subtraction second, parentheses when you mean it. The witness is the what-if walk: select mid, film, amount, amount + 30 from fee asks what the fine ledger would look like if every fine rose another 30 rupees, without touching a stored row. This is the seat where the DDL/DML honesty from seat 3.2 pays again: an update writes; a select-list expression only computes. The stored amount column walks out of the query exactly as it went in, and the computed column exists only inside the result.' },
  { kind: 'algorithm', title: 'The what-if walk over the fine ledger', lines: [
    { code: "select mid, film, amount, amount + 30", note: 'the stored column rides; the computed column answers the what-if' },
    { code: "from fee;", note: "the ledger declared in seat 3.2 — fee(mid, film, amount numeric(6,2), paid_on date)" },
  ], note: 'The computed column carries no name of its own. MySQL would print its header as amount + 30, and an alias — as after_raise — would give it one. Named and moved on.' },
  { kind: 'table', caption: 'The what-if walk’s result: five rows, the stored amount column untouched, the computed column reading 30 more on every row. The ledger is as seat 3.2’s walk left it — the m3 pair already raised once (40→70 and 90→120), Cara’s two rows riding doubled, Divya’s Sahib riding at 0.', head: ['mid', 'film', 'amount', 'amount + 30'], rows: [
    ['m1', 'Sahib', '60', '90'],
    ['m2', 'Ravan', '260', '290'],
    ['m3', 'Vastra', '70', '100'],
    ['m3', 'Ravan', '120', '150'],
    ['m4', 'Sahib', '0', '30'],
  ] },
  { kind: 'para', text: 'Read the five rows as the chapter’s standing ledger, because the aggregate section will walk exactly these amounts. m1’s Sahib carries 60. m2’s Ravan carries 260 — the club’s most expensive fine, seat 3.4’s ground already knows. m3’s pair carries 70 and 120 after seat 3.2’s raise. m4’s Sahib carries 0, the honest zero that says returned on time, not value missing. Chapter 2’s projection echo is worth pricing once: a computed column is π of a derived value — the algebra projected stored attributes; SQL projects expressions over them, and the closure law holds either way. The figure below sets the whole census on one shelf before the text family opens.' },
  { kind: 'figure', caption: 'The function shelf: the lesson’s four families as four shelves, one pinned worked example each — abs(-40) → 40 on the math shelf, concat(‘Sahib’, ‘ disc’) → ‘Sahib disc’ on the text shelf, datediff(‘2026-03-12’, ‘2026-03-02’) → 10 on the date shelf, and avg(amount) → 102 on the aggregate shelf, drawn in violet because the aggregate five are different in kind: a whole column in, one value out.', svg: db33FunctionShelfSvg() },

  { kind: 'heading', text: 'The Text Family: Assembly, Case, Length, Slice, Swap, Trim' },
  { kind: 'para', text: 'The text family shapes the club’s strings, and the club is full of strings: names and titles and genres ride varchar columns by seat 3.2’s type census, and display wants shapes storage never promised. Home scene: glue two paper cards into one door sign — the little space between the words is part of the sign. Open with **concat**, the assembler: concat(‘Sahib’, ‘ disc’) returns ‘Sahib disc’ — the arguments glued left to right in order, and the single space is a character like any other, carried inside the second argument’s opening quote. Forget that space and the label comes out Sahibdisc, the classic first-week bug. The call takes any number of string arguments — two here, five just as legally — and the result’s length is the sum of the parts. The club’s reading: storage holds the bare title in film varchar(20), and the display label is assembled at query time, never stored twice — chapter 1’s one-fact law applied to a space.' },
  { kind: 'para', text: 'Case folding is a pair: **upper** and **lower**, the mirror calls — home knows both voices: CAPITALS to shout, small letters to whisper. upper(‘classic’) returns ‘CLASSIC’ and lower(‘CLASSIC’) returns ‘classic’ — the same genre in two cases, one call each way. Two uses, and both are the club’s. For display, a shelf header wants capitals and gets them at query time. For comparison, one canonical case beats scattered ones: a where clause carrying upper(genre) = ‘CLASSIC’ prices its intent explicitly, whatever the schema’s collation decides. That word collation is the honest caveat: seat 3.2’s declaration fixed how the club’s columns compare, and whether like folds case before matching depends on that choice — seat 3.1’s pattern walk (name like A% finding Ana, film like %an finding Ravan twice) ran under the club’s declared collation, whatever it folds. The explicit upper() wrapper is the habit that never has to care.' },
  { kind: 'para', text: '**length** counts — count the letters of your own name and you have run it. length(‘Ravan’) returns 5 — five characters, comfortably inside film varchar(20) with fifteen to spare. One dialect honesty belongs to this call and it is worth the sentence: MySQL 8’s length() counts bytes, and its sibling char_length() counts characters. For Ravan’s five ASCII letters the two agree at 5. They part ways the day a title carries multi-byte script — the manual is the referee, as it is for every call in this census. The club’s reading: length is the quick fit-check — does this assembled label fit the column it will display in — run before the insert, not after the error.' },
  { kind: 'para', text: '**substring** slices — like snipping the first three letters off a name card. substring(‘Vastra’, 1, 3) returns ‘Vas’ — three characters starting at position 1. Walk it letter by letter: position 1 holds V, position 2 holds a, position 3 holds s — take three, stop, ‘Vas’. The one-based honesty is the call’s real lesson: SQL counts string positions from 1, not 0 — like book pages, which start at page 1 — and the programmer arriving from a zero-based language breaks exactly here, asking for three characters from position 1 and mentally reaching for index 0. Two small laws complete the call. A slice that runs past the string’s end simply stops at the end — substring(‘Vastra’, 1, 30) would return the whole title. And a start position past the end returns the empty string. The club’s reading: prefixes and codes — a shelf tag, a short code carved from a title — are slices, and slices are one-based.' },
  { kind: 'para', text: '**replace** swaps: replace(‘classic’, ‘c’, ‘k’) returns ‘klassik’ — every occurrence of the search string swapped for the replacement, and the every is the point. The c at the head and the c at the tail both turn to k — two swaps, no third, because ‘classic’ carries exactly two c’s — and the call scans the whole string doing it. The club’s reading: replace is the bulk editor — a genre respelled across a display, a stray character scrubbed from imported titles. Its power is also its warning: it does not ask which occurrence. It takes them all. The census’s other calls all respect the whole string; replace is the one that rewrites it.' },
  { kind: 'para', text: '**trim** strips padding, and the padding is seat 3.2’s own legacy. Home scene: wipe the crumbs off the table edge — the clean surface was there all along. The fixed-length law said char(n) pads its values to width — char(10) holding Avi appended seven spaces — and padded storage is invisible until it meets a display or a comparison, where seven trailing spaces are suddenly very visible. trim(‘ Ravan ’) returns ‘Ravan’: the padding gone, the token clean. Name the variants and move on — leading-only and trailing-only flavors exist in the manual alongside the both-sides default — but the census’s work is the plain both-sides strip. The club’s reading: char columns feed trim, and the call is the bridge between the fixed-length storage law and the variable-length display world.' },
  { kind: 'para', text: 'One habit closes the family, and it is the habit that makes a toolbox a language: the calls compose. One call’s answer becomes the next call’s input — at home you wash the apple, slice it, serve it. Any call’s return is a legal argument to any call whose parameter fits, so the family nests — upper(concat(‘Sahib’, ‘ disc’)) returns ‘SAHIB DISC’, assemble first and fold second — and the engine evaluates inside-out, innermost call first. The same composition law runs the arithmetic family: round(amount / 3) divides first and snaps second. Nothing new is being computed by composition — each inner call is still the auditable one-value machine — but the habit is what separates a toolbox user from a query writer, and the date family ahead will need it: extract, then format, in one nested breath.' },
  { kind: 'algorithm', title: 'The text family, priced on club strings (MySQL 8)', lines: [
    { code: "select concat('Sahib', ' disc');", note: "the display label assembled → 'Sahib disc'" },
    { code: "select upper('classic'), lower('CLASSIC');", note: "the case mirror → 'CLASSIC' and 'classic'" },
    { code: "select length('Ravan');", note: 'five characters — MySQL 8 counts bytes, char_length counts characters; ASCII agrees' },
    { code: "select substring('Vastra', 1, 3);", note: "the one-based slice → 'Vas'" },
    { code: "select replace('classic', 'c', 'k');", note: "every occurrence swapped → 'klassik'" },
    { code: "select trim(' Ravan ');", note: "seat 3.2’s padding, stripped → 'Ravan'" },
    { code: "select film, upper(genre) from loan where mid = 'm1';", note: "the family inside a real query — Ana’s classic rides out as CLASSIC" },
  ], note: 'Every call is scalar: one row’s string in, one string out. The last line runs per surviving row — m1’s single loan row.' },
  { kind: 'table', caption: 'The text family’s census: seven calls, seven returns, each read on a club string.', head: ['call', 'returns', 'the reading'], rows: [
    ["concat('Sahib', ' disc')", '‘Sahib disc’', 'the space rides inside the second argument'],
    ["upper('classic')", '‘CLASSIC’', 'the shelf normalized for display'],
    ["lower('CLASSIC')", '‘classic’', 'the mirror — one canonical case for comparison'],
    ["length('Ravan')", '5', 'five characters, inside varchar(20) with room'],
    ["substring('Vastra', 1, 3)", '‘Vas’', 'three characters from position 1 — one-based'],
    ["replace('classic', 'c', 'k')", '‘klassik’', 'both c’s swapped — every occurrence'],
    ["trim(' Ravan ')", '‘Ravan’', 'the char law’s padding, stripped for display'],
  ] },
  { kind: 'example', title: 'Illustration 1. Price the math and text families on club values — assemble, normalize, count and slice a title; then price a magnitude, a rounding, a remainder and a power', steps: [
    '**Take** the census shape both families share: a call is name(arguments) and returns one value — six math calls and seven text calls in this lesson’s register, each priced on a club string or a ledger number. Each one is hand-auditable: you, not the engine, check it.',
    '**So,** the text side first: concat(‘Sahib’, ‘ disc’) assembles the display label ‘Sahib disc’, the space riding inside the second argument. upper(‘classic’) and lower(‘CLASSIC’) fold the genre to one canonical case each way. length(‘Ravan’) counts 5. substring(‘Vastra’, 1, 3) slices ‘Vas’ one-based. replace(‘classic’, ‘c’, ‘k’) swaps both c’s for ‘klassik’. trim(‘ Ravan ’) strips the padding.',
    '**Now,** the math side: abs(-40) prices the waived reversal’s magnitude at 40. round(102.6) snaps the drifting mean to 103. The rounding pair splits sides — ceil(2.1) = 3 never looking down, floor(2.9) = 2 never looking up. mod(7, 2) = 1 prices 7 as odd, since 7 = 3 × 2 + 1. power(2, 10) = 1024 — $2^{10}$, the tenth rung of the doubling ladder.',
    '**Check** the audit habit on both families at once: the space in ‘Sahib disc’ is one character; the slice stops at three because position 3 holds s; the ceiling’s 3 exceeds its input and the floor’s 2 falls short; the ladder 2, 4, 8, …, 1024 has exactly ten rungs. Nothing above needed the engine — the shape plus the inputs decide, and you can say so on paper.',
    '**Hence** the toolbox is priced: thirteen calls, one shared contract — arguments in, one value out. The two families to come extend the same contract to dates (the club year 2026, the day gaps) and to whole columns (the aggregate five, where one value answers for the relation).',
  ], answer: 'Text: ‘Sahib disc’, ‘CLASSIC’/‘classic’, 5, ‘Vas’, ‘klassik’, ‘Ravan’. Math: 40, 103, 3, 2, 1, 1024 — thirteen calls, one value each, every one hand-auditable.' },
]

// part-db33-b.ts — CS RUN 55, seat 3.3 'The Function Census: Math, Text, Date,
// Aggregates', middle third: the date family — the club year 2026 declared
// (seat 3.2's due date column finally fixes the calendar), the extractors
// YEAR/MONTH/DAY on '2026-03-02' → 2026/3/2, the two DATEDIFF walks (3 and 10)
// with the argument-order mirror priced, the calendar honesty across month
// boundaries, DATE_FORMAT('%d/%m') → '02/03' with the dialect divergence named,
// and the clock functions CURDATE()/NOW() named but never pinned — closing
// with Illustration 2, which walks the whole date line, and the bridge to the
// aggregate five. Registry: the builder db33DateLineSvg is defined here and
// used by this file's figure only. Ground: cs-db-sks7e-ch3 + cs-db-mysql-ref
// + cs-db-gate-s9. Study-never-reproduce absolute: our own club, our own dates.

function db33DateLineSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720
  const ax = 150
  const dx = (day: number): number => 80 + (day - 1) * 48

  const dayTicks = Array.from({ length: 12 }, (_, i) => i + 1)
    .map((d) => {
      const pinned = d === 2 || d === 5 || d === 12
      return (
        `<line x1="${dx(d)}" y1="${ax - 5}" x2="${dx(d)}" y2="${ax + 5}" stroke="${pinned ? '#1e293b' : '#94a3b8'}" stroke-width="${pinned ? 1.6 : 1}"/>` +
        `<text x="${dx(d)}" y="170" text-anchor="middle" font-family="${font}" font-size="12" fill="${pinned ? '#1e293b' : '#94a3b8'}"${pinned ? ' font-weight="600"' : ''}>${d}</text>`
      )
    })
    .join('')

  const card = (
    x: number,
    w: number,
    title: string,
    lines: string[],
  ): string => {
    const texts = lines
      .map((t, i) => `<text x="${x + 12}" y="${78 + i * 16}" font-family="${font}" font-size="12" fill="#334155">${t}</text>`)
      .join('')
    return (
      `<rect x="${x}" y="40" width="${w}" height="68" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<text x="${x + 12}" y="58" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${title}</text>` +
      texts
    )
  }

  const drop = (x: number): string =>
    `<line x1="${x}" y1="108" x2="${x}" y2="${ax - 6}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>`

  const bracket = (x1: number, x2: number, y: number, color: string, label: string, ly: number): string =>
    `<path d="M ${x1} ${y} L ${x1} ${y + 10} L ${x2} ${y + 10} L ${x2} ${y}" fill="none" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${(x1 + x2) / 2}" y="${ly}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${color}">${label}</text>`

  return (
    `<svg viewBox="0 0 ${W} 300" role="img" aria-label="The club's March 2026 due line. A horizontal day axis numbered 1 through 12, with the pinned dues marked in bold: day 2, day 5 and day 12. Three cards hang above the axis: over day 2, the 03-02 pair — Sahib for m1 Ana and Vastra for m3 Cara; over day 5, the 03-05 due — Ravan for m2 Bala; over day 12, the 03-12 pair — Ravan for m3 Cara and Sahib for m4 Divya. Below the axis two datediff brackets: an emerald bracket from day 2 to day 5 reading datediff('2026-03-05', '2026-03-02') = 3 — the day gap to Bala's Ravan; and a violet bracket from day 2 to day 12 reading datediff('2026-03-12', '2026-03-02') = 10 — the return wave, ten days after the pair. Footer note: storage speaks ISO 2026-03-02; display speaks the format code, %d/%m reads 02/03.">` +
    `<text x="360" y="24" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b">March 2026 — the club’s due line</text>` +
    card(30, 190, 'the 03-02 pair — the first dues', ['Sahib · m1 Ana', 'Vastra · m3 Cara']) +
    card(235, 195, 'the 03-05 due', ['Ravan · m2 Bala']) +
    card(445, 245, 'the 03-12 pair — the return wave', ['Ravan · m3 Cara', 'Sahib · m4 Divya']) +
    drop(dx(2)) +
    drop(dx(5)) +
    drop(dx(12)) +
    `<line x1="60" y1="${ax}" x2="640" y2="${ax}" stroke="#334155" stroke-width="1.5"/>` +
    dayTicks +
    `<circle cx="${dx(2)}" cy="${ax}" r="5" fill="#2563eb"/>` +
    `<circle cx="${dx(5)}" cy="${ax}" r="5" fill="#2563eb"/>` +
    `<circle cx="${dx(12)}" cy="${ax}" r="5" fill="#2563eb"/>` +
    bracket(dx(2), dx(5), 185, '#059669', "datediff('2026-03-05', '2026-03-02') = 3 — the day gap to Bala’s Ravan", 212) +
    bracket(dx(2), dx(12), 230, '#7c3aed', "datediff('2026-03-12', '2026-03-02') = 10 — the return wave, ten days on", 256) +
    `<text x="360" y="282" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">storage speaks ISO — 2026-03-02 · display speaks the format code — %d/%m reads 02/03</text>` +
    `</svg>`
  )
}

export const blocks33b: Block[] = [
  { kind: 'heading', text: 'The Date Family: the Club Year Declared, the Day Gaps, the Display Code' },
  { kind: 'para', text: 'The date family opens with a declaration rather than a call. Home first: the kitchen wall calendar, twelve squares, every plan pinned on one. Chapter 2’s printed ledger wrote the dues as bare tokens — 03-02, 05-02, 12-02 — shorthand good enough for a table on paper, and silent about the one thing a date cannot go without: the year. Seat 3.2 declared better. The loan table’s fourth column is due date — a true date type, the type census’s own — and a date column demands a calendar. The club’s is now declared: the year is 2026, and with it the dues fix as full dates. The 03-02 pair is due 2026-03-02, the second of March; Bala’s Ravan is due 2026-03-05; the 03-12 pair is due 2026-03-12, and the treasurer’s wall calendar finally agrees with the ledger. From here to the chapter’s end, the club year is 2026 and every date in the ledger is a March date of that year. The tokens never changed their numbers; the declaration gave them the year they never carried, and the functions below read the full value, never the shorthand.' },
  { kind: 'para', text: 'Here is the type honesty the family rests on. A date prints as 2026-03-02 — ISO order, year first, zero-padded — but the print is not the value: the engine stores a date as a date, and the family reads the value, not the string. The extractors prove it, like naming the calendar’s squares. year(‘2026-03-02’) returns 2026, month(‘2026-03-02’) returns 3, day(‘2026-03-02’) returns 2 — three calls, one date, three parts, each part a number. The number honesty matters: month returns 3, not the string ‘03’, and a number is arithmetic-legal where a string is not — the treasurer’s monthly digest can compute on month directly, and the year-end report can compare years with = rather than with string surgery. Extraction is the family’s first habit: a date is one stored value, and the parts are readings of it.' },
  { kind: 'para', text: 'Where the family appears in queries, it appears in the same slots every other value does. The where clause compares dates to literals: where due = ‘2026-03-02’ over loan returns exactly the two rows of the pair — Sahib for Ana, Vastra for Cara — the same walk seat 3.1 priced with city literals, now carrying a date in the predicate slot. order by due arranges the ledger chronologically, earliest first. And the extractors step inside predicates: where year(due) = 2026 is a clause every ledger row survives today — all five dues live in the declared year — and it becomes a real slice the day the club holds a second year, which seat 3.4’s grouping engine will price properly. The habit to keep: compare and compute with the functions and the literals; never compare a date to a hand-torn string.' },
  { kind: 'para', text: 'Now the family’s headline call, **datediff** — the day gap. Home scene: a child asks how many sleeps until the trip; you count the nights. datediff(later, earlier) returns the number of days from the earlier date to the later. The first walk is the club’s own: datediff(‘2026-03-05’, ‘2026-03-02’) returns 3 — Bala’s Ravan is due 3 days after the 03-02 pair. Walk it on the calendar: the 2nd, then the 3rd, then the 4th, then the 5th — three day-steps, and inside one month the count is simply the difference of the day numbers, 5 − 2 = 3. The club’s daily use is exactly this shape, run on the fine ledger: fee declares paid_on date, seat 3.2’s column for the day a fine was settled, so days-between-settlement-and-due is datediff(paid_on, due) — the late-fee arithmetic in one call.' },
  { kind: 'para', text: 'The second walk doubles the span: datediff(‘2026-03-12’, ‘2026-03-02’) returns 10 — the 03-12 pair, the return wave, lands ten days after the 03-02 pair. Same month, same subtraction: 12 − 2 = 10, no calendar trap in the way. And with two walks priced, the call’s sharpest honesty can be said: the argument order is the caller’s burden — yours, not the engine’s. datediff(later, earlier) is positive; swap the arguments and the sign flips — datediff(‘2026-03-02’, ‘2026-03-05’) returns −3, the same three days priced in the losing direction. The engine does not normalize the order, does not take an absolute value, does not guess. It subtracts the second argument from the first, and hands you the signed result. Of everything in this family, that is the examination trap: the question swaps the arguments and waits to see who was watching.' },
  { kind: 'para', text: 'Both walks stayed inside March, which hid the hard part: month lengths differ. March carries 31 days, February 2026 carries 28 — 2026 is not a leap year, since it is not divisible by 4 — and a datediff that crosses a month boundary counts the days the calendar actually has, not a flat thirty. That is the call’s quiet virtue: the function owns the calendar so the query does not have to. The same honesty cuts the other way: a month later is not 30 days later, and no query should pretend it is — the engines that offer month-arithmetic do it in the calendar’s own units. Inside the club’s March, the walks above never meet the boundary; the audit habit simply notes that they did not need to.' },
  { kind: 'para', text: 'Display is the family’s last worked call, and the one where the dialects diverge most loudly. Home scene: grandma reads the date day-first, the machine writes it year-first — same day. date_format(‘2026-03-02’, ‘%d/%m’) returns ‘02/03’ — and the second argument is a format code string, walked piece by piece: %d reads the two-digit day, 02; %m reads the two-digit month, 03; and the slashes ride through literally, punctuation the call copies as it finds it. The club’s reading is chapter 1’s independence echo in miniature: storage keeps the ISO year-first value, the member app and the wall calendar want 02/03, day-first and local, and the conversion happens at display time — a call in the select list, never a rewrite of the stored value. %Y would read the four-digit year, 2026; the code list runs long and the manual owns it. The divergence: MySQL speaks date_format with these % codes; Oracle and PostgreSQL answer with to_char; SQL Server with convert. Same job, different voices — cite the named dialect’s manual and move on.' },
  { kind: 'para', text: 'The clock functions close the family, and they close it by refusing the census’s own terms. curdate() returns today’s date as the machine’s clock reads it; now() returns the date and the time. Ask the clock at home: true this morning, stale by tomorrow. Both are named here and deliberately not walked with a pinned result, because the clock answers with the machine’s today — different the day you read this than the day it was written, and wrong tomorrow if printed today. That is why every worked example in this lesson runs on literal date constants: ‘2026-03-02’ is a pin, and curdate() never can be. The club’s reading: the nightly job that stamps a settlement into paid_on reaches for curdate(), because its whole job is the machine’s today; the audit that replays this lesson reaches for literals, because its whole job is reproducibility. Know which job you are doing, and the choice makes itself.' },
  { kind: 'algorithm', title: 'The date family, priced on the club’s March (MySQL 8)', lines: [
    { code: "select year('2026-03-02'), month('2026-03-02'), day('2026-03-02');", note: 'the extractors → 2026, 3, 2' },
    { code: "select datediff('2026-03-05', '2026-03-02');", note: 'Bala’s Ravan against the pair → 3' },
    { code: "select datediff('2026-03-12', '2026-03-02');", note: 'the return wave against the pair → 10' },
    { code: "select datediff('2026-03-02', '2026-03-05');", note: 'the mirror order → −3, the sign flips' },
    { code: "select date_format('2026-03-02', '%d/%m');", note: "the display code → '02/03', day first" },
    { code: "select film, datediff('2026-03-12', due) from loan where due = '2026-03-02';", note: 'the composed walk — both 03-02 discs land 10 days before the return wave' },
  ], note: 'Every result above is pinned. The clock calls curdate() and now() answer with the machine’s today — named in the census, never pinned.' },
  { kind: 'table', caption: 'The date family’s census: the extractors, the two day gaps, the mirror, the display code — and the clock functions, named and deliberately unpinned.', head: ['call', 'returns', 'the club reading'], rows: [
    ["year('2026-03-02')", '2026', 'the club year, declared'],
    ["month('2026-03-02')", '3', 'March — the number, arithmetic-legal'],
    ["day('2026-03-02')", '2', 'the second of the month'],
    ["datediff('2026-03-05', '2026-03-02')", '3', 'Bala’s Ravan, 3 days after the pair'],
    ["datediff('2026-03-12', '2026-03-02')", '10', 'the return wave, 10 days after the pair'],
    ["datediff('2026-03-02', '2026-03-05')", '−3', 'the mirror order — the sign flips'],
    ["date_format('2026-03-02', '%d/%m')", '‘02/03’', 'the display code — day first, storage stays ISO'],
    ['curdate(), now()', 'the machine’s today', 'the clock functions — named, never pinned'],
  ] },
  { kind: 'figure', caption: 'The club’s March 2026 due line: the axis numbered 1 through 12 with the pinned dues marked — the 03-02 pair (Sahib for m1 Ana, Vastra for m3 Cara), Bala’s Ravan on 03-05, and the 03-12 pair (Ravan for m3 Cara, Sahib for m4 Divya). Below the axis sit the two datediff spans, like two counting walks on the kitchen calendar: 3 days from the pair to the 03-05 due in emerald, and 10 days from the pair to the 03-12 return wave in violet.', svg: db33DateLineSvg() },
  { kind: 'example', title: 'Illustration 2. Walk the date line — extract the parts, price both day gaps, mirror the order, and dress the date for display', steps: [
    '**Take** the declared calendar: the club year is 2026 and the dues are the 2nd, the 5th and the 12th of March — 2026-03-02 for the pair, 2026-03-05 for Bala’s Ravan, 2026-03-12 for the return wave. Three literals, one month, everything pinned.',
    '**So,** the extractors first, like a calendar read aloud: year(‘2026-03-02’) = 2026, month(‘2026-03-02’) = 3, day(‘2026-03-02’) = 2 — the full date read part by part, numbers back, each one arithmetic-legal.',
    '**Now,** the spans, later-first: datediff(‘2026-03-05’, ‘2026-03-02’) = 3 — inside one month it is just 5 − 2 — and datediff(‘2026-03-12’, ‘2026-03-02’) = 10 — the return wave ten days on. Both positive, both the club’s own dues.',
    '**Check** the two traps against the walks: the mirror datediff(‘2026-03-02’, ‘2026-03-05’) = −3 — the engine subtracts second from first and never normalizes — and date_format(‘2026-03-02’, ‘%d/%m’) = ‘02/03’ — %d then %m, day first — while the stored value stays ISO year-first. Neither trap touched the stored rows.',
    '**Hence** the date line is priced in five calls: parts extracted as 2026, 3, 2; gaps of 3 and 10 priced on the club’s own dues; the mirror’s −3 owned; the display dressed as 02/03 — and the clock functions left named and unpinned, because today is different every day.',
  ], answer: 'Extractors 2026, 3, 2; the spans 3 and 10; the mirror −3; the display ‘02/03’ — the whole March priced, the clock never pinned.' },
  { kind: 'callout', tone: 'warn', title: 'Two date traps the exam keeps in print', text: 'First, the argument order: datediff(later, earlier) is positive — the club’s walks are 3 and 10 — and the swapped call is the negative mirror, −3. Examiners swap the arguments and wait. Second, storage against display: the ISO string 2026-03-02 is a print of the value, not the value; the extractors and date_format read the stored date, and %d/%m changes the display only. And keep the clock discipline that follows from both: an exam question that needs a date pins it as a literal — curdate() answers change daily, so no pinned answer can depend on one.' },
  { kind: 'terms', items: [
    { term: 'date literal', def: 'a date written as a quoted ISO string in a query — 2026-03-02, year first, zero-padded. The pin-safe way every worked example in this lesson runs.' },
    { term: 'extractor', def: 'a call that reads one part of a date as a number: year, month, day. Three calls, one stored date, three arithmetic-legal parts.' },
    { term: 'day gap', def: 'datediff(later, earlier) — the signed count of days from the earlier date to the later. The club’s walks: 3 and 10; the mirror order: −3.' },
    { term: 'format code', def: 'the pattern string date_format reads — %d the two-digit day, %m the two-digit month, %Y the four-digit year. Display-only; the stored value never changes.' },
    { term: 'clock function', def: 'curdate() and now() — the machine’s today, date or date-and-time. Named in the census, never pinned: today is different every day.' },
  ] },
  { kind: 'para', text: 'One more honesty belongs to the date family, and it quietly sets up the census’s close: what a scalar call does with a missing value. Home scene: an empty coin purse — the pocket exists, the coin does not. The fee ledger’s paid_on waits empty on every unsettled fine — the null seat 3.2 named — and datediff(null, due) returns null, not a number, not zero: the null flows through a scalar call and comes out null. That is the standard behavior and the named dialect agrees, and it is exactly the right instinct to carry into the last family — because the aggregate five face the same question with higher stakes. When a whole column carries a null, does the average absorb it, skip it, or collapse? The scalar answer — propagate — turns out not to be the aggregate answer, and the difference is one of the exam’s standing traps. The ledger is waiting: five rows, amounts 60, 260, 70, 120 and 0. Time to collapse the column.' },
]

// part-db33-c.ts — CS RUN 55, seat 3.3 'The Function Census: Math, Text, Date,
// Aggregates', last third: the aggregate five over the fine ledger (sum 510,
// count 5, avg 102, max 260, min 0 — and count(distinct mid) = 4, Cara's pair
// collapsing), the retention honesty (aggregates are bag operators: a sixth
// duplicate row — another Sahib fine for m1 at 120 — walks the average 102 →
// 105), the aggregate-null trap with the coalesce guard, and the bridge to
// seat 3.4's grouping engine — closing with the quiz (pinned key V-DB33) and
// the exercises. Registry: the builders db33AggregateBoardSvg and
// db33RetentionPanelSvg are defined here and used only by this file's
// exercise solution figures. Ground: cs-db-sks7e-ch3 + cs-db-mysql-ref +
// cs-db-gate-s9. Study-never-reproduce absolute: our own ledger, our own walks.

function db33AggregateBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows: [string, string, string][] = [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
  ]
  const rowBase = (i: number): number => 98 + i * 26
  const sep = Array.from({ length: 4 }, (_, i) => `<line x1="24" y1="${110 + i * 26}" x2="296" y2="${110 + i * 26}" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>`).join('')
  const cells = rows
    .map((r, i) =>
      `<text x="48" y="${rowBase(i)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">${r[0]}</text>` +
      `<text x="90" y="${rowBase(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
      `<text x="288" y="${rowBase(i)}" text-anchor="end" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`)
    .join('')
  const boxes: [string, string, string][] = [
    ['sum(amount) = 510', 'the whole column added — the treasury’s total', '#94a3b8'],
    ['avg(amount) = 102', '510 ÷ 5 — exact, no rounding needed', '#94a3b8'],
    ['max(amount) = 260', 'Bala’s Ravan — the amber row', '#d97706'],
    ['min(amount) = 0', 'Divya’s Sahib — the emerald row, a value not a void', '#059669'],
    ['count(*) = 5', 'every row — the zero row included', '#94a3b8'],
  ]
  const boxArt = boxes
    .map((b, i) => {
      const y = 48 + i * 46
      return (
        `<line x1="364" y1="${y + 18}" x2="430" y2="${y + 18}" stroke="#94a3b8" stroke-width="1"/>` +
        `<rect x="430" y="${y}" width="270" height="36" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${b[2]}" stroke-width="1.2"/>` +
        `<text x="442" y="${y + 15}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${b[0]}</text>` +
        `<text x="442" y="${y + 29}" font-family="${font}" font-size="12" fill="#64748b">${b[1]}</text>`
      )
    })
    .join('')
  const fan = rows
    .map((_, i) => `<line x1="300" y1="${rowBase(i) - 1}" x2="350" y2="${97 + i * 26}" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')

  return (
    `<svg viewBox="0 0 720 320" role="img" aria-label="The aggregate board: on the left, the fine ledger fee with its five rows — m1 Sahib 60, m2 Ravan 260, m3 Vastra 70, m3 Ravan 120, m4 Sahib 0 — the 260 row tinted amber and the 0 row tinted emerald; five connectors fan from the rows into a collector strip, and five lines leave it to the aggregate boxes on the right: sum of amount = 510, the whole column added; avg of amount = 102, 510 divided by 5, exact; max of amount = 260, Bala's Ravan, the amber box; min of amount = 0, Divya's Sahib, the emerald box, a value not a void; count star = 5, every row, the zero row included. Below, the census's sixth walker: count of distinct mid = 4 — Cara's pair collapses.">` +
    `<rect x="20" y="40" width="280" height="178" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<rect x="20" y="40" width="280" height="24" rx="6" fill="#2563eb"/>` +
    `<text x="160" y="56" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">fee — the five rows</text>` +
    `<text x="48" y="76" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="90" y="76" font-family="${font}" font-size="12" fill="#64748b">film</text>` +
    `<text x="288" y="76" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">amount</text>` +
    `<rect x="21" y="110" width="278" height="26" fill="#d97706" fill-opacity="0.08"/>` +
    `<rect x="21" y="188" width="278" height="26" fill="#059669" fill-opacity="0.08"/>` +
    sep +
    cells +
    fan +
    `<rect x="350" y="84" width="14" height="130" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    boxArt +
    `<text x="360" y="300" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">the census’s sixth walker: count(distinct mid) = 4 — Cara’s pair collapses</text>` +
    `</svg>`
  )
}

function db33RetentionPanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const before: [string, string, string][] = [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
  ]
  const after: [string, string, string][] = [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
    ['m1', 'Sahib', '120'],
  ]
  const panel = (
    x0: number,
    title: string,
    barColor: string,
    data: [string, string, string][],
    duplicate: boolean,
  ): string => {
    const w = 224
    const midX = x0 + 24
    const filmX = x0 + 60
    const amtX = x0 + 214
    const barCenter = x0 + 112
    const seps = Array.from({ length: data.length - 1 }, (_, i) =>
      `<line x1="${x0 + 4}" y1="${100 + i * 22}" x2="${x0 + w - 4}" y2="${100 + i * 22}" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>`).join('')
    const tint = duplicate ? `<rect x="${x0 + 1}" y="188" width="${w - 2}" height="22" fill="#d97706" fill-opacity="0.12"/>` : ''
    const frameH = 36 + 22 + 22 + data.length * 22 - 18
    const cells = data
      .map((r, i) => {
        const y = 93 + i * 22
        return (
          `<text x="${midX}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#334155">${r[0]}</text>` +
          `<text x="${filmX}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          `<text x="${amtX}" y="${y}" text-anchor="end" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`
        )
      })
      .join('')
    return (
      `<rect x="${x0}" y="36" width="${w}" height="${frameH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<rect x="${x0}" y="36" width="${w}" height="22" rx="6" fill="${barColor}"/>` +
      `<text x="${barCenter}" y="51" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">${title}</text>` +
      `<text x="${midX}" y="72" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
      `<text x="${filmX}" y="72" font-family="${font}" font-size="12" fill="#64748b">film</text>` +
      `<text x="${amtX}" y="72" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">amount</text>` +
      tint +
      seps +
      cells
    )
  }

  return (
    `<svg viewBox="0 0 640 310" role="img" aria-label="The retention panel. Left, the before panel in blue — the pinned five rows, m1 Sahib 60, m2 Ravan 260, m3 Vastra 70, m3 Ravan 120, m4 Sahib 0 — reading sum 510, count 5, avg 102. An amber arrow labelled one row arrives carries the duplicate fine card m1 · Sahib · 120 into the right panel. Right, the after panel in violet — the bag of six, the same five rows plus the amber-tinted duplicate m1 Sahib 120 — reading sum 630, count 6, avg 105, with the line the average moved: 102 → 105. Footer: unchanged, count of distinct mid stays 4 — the new row repeats m1, not a new mid; max stays 260 — 120 does not pass it; min stays 0 — the zero row survives.">` +
    panel(16, 'before — the pinned five', '#2563eb', before, false) +
    `<text x="128" y="204" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">sum 510 · count 5 · avg 102</text>` +
    `<text x="302" y="90" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">one row arrives</text>` +
    `<line x1="254" y1="104" x2="344" y2="104" stroke="#d97706" stroke-width="1.6"/>` +
    `<path d="M 350 104 L 342 100 L 342 108 Z" fill="#d97706"/>` +
    `<rect x="246" y="124" width="104" height="24" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/>` +
    `<text x="298" y="140" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">m1 · Sahib · 120</text>` +
    `<text x="302" y="166" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">the duplicate fine</text>` +
    panel(354, 'after — the bag of six', '#7c3aed', after, true) +
    `<text x="466" y="226" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">sum 630 · count 6 · avg 105</text>` +
    `<text x="466" y="246" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#d97706">the average moved: 102 → 105</text>` +
    `<text x="320" y="274" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">unchanged: count(distinct mid) = 4 — the new row repeats m1, not a new mid</text>` +
    `<text x="320" y="292" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">max stays 260 — 120 does not pass it · min stays 0 — the zero row survives</text>` +
    `</svg>`
  )
}

export const blocks33c: Block[] = [
  { kind: 'heading', text: 'The Aggregate Five: the Column Collapses to One Value' },
  { kind: 'para', text: 'Everything before this section kept one contract: one row in, one value out. The aggregate five break the contract on purpose, and the break is the whole point. Home scene: the piggy bank — you do not weigh one coin; you shake out the whole bank and say one number. avg(amount) takes the entire amount column of the fine ledger — every surviving row’s value at once — and answers with a single number for the relation. The five are named plainly, each with its plain gloss. **sum** adds the column, **avg** divides it, **max** and **min** pick its extremes, **count** counts it. Each takes one argument, the column, written bare inside the parentheses — avg(amount), not avg of some row. And the kind-shift has a timing consequence that the whole family hangs on: a scalar call rides the per-row pipeline, computing as each row passes; an aggregate call cannot run until every row is present, because its answer is about all of them. Hold that timing thought — the examination’s most famous aggregate trap is exactly this boundary, and it is priced at this section’s end.' },
  { kind: 'para', text: 'The ledger the census collapses is the chapter’s own. Seat 3.2 declared fee(mid, film, amount numeric(6,2), paid_on date) and its DML walk left five rows standing: m1’s Sahib at 60, m2’s Ravan at 260, m3’s pair at 70 and 120 after the raise, and m4’s Sahib at 0. The audit habit prices every number before it is used, and you can re-derive each one. The 70 and 120 are seat 3.2’s own witnesses (the m3 pair walked 40→70 and 90→120); the 260 is this census’s max; the 0 is its min; and m1’s 60 is the one-step recovery from the pinned total — 510 − 260 − 70 − 120 − 0 = 60. Two witnesses ride along for free: Cara’s pair rides doubled, the loan walk’s duplication witness carried into the fine ledger, and m4’s zero rides as the honest value that says returned on time — not value missing. The paid_on column travels with the rows unpinned; today’s census prices amounts only.' },
  { kind: 'table', caption: 'The fee ledger as seat 3.3 receives it: five rows over mid, film and amount (amount numeric(6,2), seat 3.2’s declaration; paid_on rides along unpinned). Cara’s two rows are the duplication witness. Divya’s zero is the honest value that will price min.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'para', text: 'Walk the five in the order the census prices them, like emptying the piggy bank onto the table and counting in a line. **sum(amount)** is the whole column added: 60 + 260 = 320, then + 70 = 390, then + 120 = 510, then + 0 = 510 — four additions, one total, 510 rupees of outstanding fines. The zero contributes nothing to the sum, and that is correct: adding no money changes no total. But notice what the sum did NOT do — it did not skip the row; it added the row’s value, and the row’s value happens to be 0. The distinction sounds pedantic until the next walker makes it sharp.' },
  { kind: 'para', text: '**count(*)** returns 5 — and the asterisk is the tell. count(*) counts rows, never looking inside them, so Divya’s zero row counts exactly as much as Bala’s 260. The treasury holds five fine records, whatever the amounts say. Its sibling count(amount) counts values: it looks inside the rows and counts the non-null amounts — over this ledger, also 5, because every row carries an amount. The two walkers agree today and will part ways the day a null arrives — the trap priced a few paragraphs on. For now, hold the pairing: count(*) asks how many rows; count(amount) asks how many amounts. They are different questions that happen to share an answer on a clean ledger.' },
  { kind: 'para', text: '**avg(amount)** is the column’s center of mass — the fair-share number when sweets are shared evenly: sum over count, 510 ÷ 5 = 102 — exact, no rounding needed, which is why the pinned census can state it flat. The treasurer’s whole report is this one number: the club’s fines average 102 rupees. And the census’s calls compose when the world is less kind: a future ledger whose mean lands on 102.6 meets round from the math family, and the displayed answer is 103 — the toolbox assembling itself, exactly as Illustration 1 promised.' },
  { kind: 'para', text: '**max(amount)** and **min(amount)** pick the extremes: 260 and 0. Lay the coins in a line: the biggest and the smallest show themselves. The max is Bala’s Ravan row — the club’s most expensive fine, the number seat 3.4’s ground already knows. The min is Divya’s Sahib row, and here is the value-versus-void honesty the family turns on: 0 is a VALUE — returned on time, nothing due — sitting in a real row, and min reads the column’s smallest value, which is 0. A null would be treated differently: not as 0, not as a value at all, but as something to skip. min returning 0 says the club’s cheapest fine is free; min skipping nulls says an unpriced fine is invisible to the question. Two different silences, and only one of them is a zero.' },
  { kind: 'table', caption: 'The aggregate census, pinned: five walkers over the five-row ledger, plus the value-count sibling — every number hand-auditable from the table above.', head: ['walker', 'returns', 'the reading'], rows: [
    ['sum(amount)', '510', 'the whole column added — the treasury’s total'],
    ['count(*)', '5', 'every row, the zero row included'],
    ['avg(amount)', '102', '510 ÷ 5 — exact, the column’s center of mass'],
    ['max(amount)', '260', 'Bala’s Ravan — the club’s most expensive fine'],
    ['min(amount)', '0', 'Divya’s Sahib — a genuine zero, not a void'],
    ['count(amount)', '5', 'the value count — agrees today; a null day will split it'],
  ] },
  { kind: 'algorithm', title: 'The aggregate five over the fine ledger (MySQL 8)', lines: [
    { code: "select sum(amount) from fee;", note: 'the whole column added → 510' },
    { code: "select count(*) from fee;", note: 'every row, the zero row included → 5' },
    { code: "select avg(amount) from fee;", note: '510 ÷ 5 → 102, exact' },
    { code: "select max(amount), min(amount) from fee;", note: 'the extremes → 260 and 0' },
    { code: "select count(distinct mid) from fee;", note: 'the set law inside the call — walked below → 4' },
    { code: "select count(mid), count(amount) from fee;", note: 'the value counts → 5 and 5 today; a null day will split them' },
  ], note: 'Each walker returns one value for the whole relation — the scalar contract broken on purpose.' },
  { kind: 'para', text: 'The sixth walker is where chapter 2 returns. count(distinct mid) reads the ledger’s mid column — m1, m2, m3, m3, m4 — collapses the duplicates first, and counts what survives: 4. Cara’s pair counts once. Like twins in matching shirts: two people, one different shirt. The collapse is an old friend wearing new syntax: chapter 2’s projection collapsed five city values to three, seat 3.1’s distinct clause collapsed the city column in a query, and now the same set law runs INSIDE the aggregate’s parentheses — the word distinct sits between count and its argument, and the engine deduplicates before counting. The mirror call, count(mid) without the distinct, is the bag count: 5, one per row. Five against four — the bag and the set, one call apart, and the ledger holds both answers because both are honest about what they counted.' },
  { kind: 'heading', text: 'The Retention Honesty: Bag Operators Keep Duplicates' },
  { kind: 'para', text: 'Now the census closes on its deepest law, and the club will pay for it. Chapter 2 proved a relation is a set — no duplicates — and seat 3.1 priced the set law at select distinct. But the fee ledger quietly broke the set law already: fee declares no primary key, and Cara’s two rows ride doubled. The aggregate five read the relation as it IS — duplicates and all — because they are bag operators, multiset arithmetic, the textbook’s standing warning being that one duplicated salary row inflates a payroll total without anyone noticing. Watch it happen on the club: the clerk’s terminal adds a sixth row — another Sahib fine for m1, priced 120, a fine the ledger’s shape was never too proud to hold. Nothing refuses it. Nothing collapses it. The bag simply grows by one row.' },
  { kind: 'para', text: 'Re-run the census over the bag of six and watch each walker move or hold. The sum adds the new 120: 510 becomes 630. The count adds the row: 5 becomes 6. The average divides the new sum by the new count: 630 ÷ 6 = 105 — and the average has MOVED, 102 → 105, without a single existing row changing. That is the retention honesty in one sentence: nothing about avg ignores duplicates; the duplicate is a row like any other row, and the average answers average-over-rows. The extremes hold — max stays 260, since 120 does not pass it; min stays 0, since the zero row survives. And count(distinct mid) stays 4, because the new row repeats m1: the set law still collapses what the bag law kept. One arrival, six walkers, three moved and three held — the full census is the instrument that sees exactly which is which.' },
  { kind: 'para', text: 'The set route is the honest reply, and it lives inside the same parentheses. sum(distinct amount) over the six-row bag collapses the duplicate 120 before adding — the distinct amounts are 0, 60, 70, 120 and 260 — and returns 510, against the bag’s 630. The bag and the set diverge by exactly the duplicated 120, no more and no less, and the query writer chooses which question to ask: sum(amount) answers what the ledger holds, sum(distinct amount) answers what the ledger’s distinct fines add to. The same choice applies to avg(distinct amount) — named and left to the exercises — and to the moral the exam prices: an aggregate is honest about the bag it was given, so the caller must be honest about which bag to give it. If you mean average-over-discs, the tool is distinct — or seat 3.4’s grouping engine, which slices before it aggregates.' },
  { kind: 'para', text: 'The last trap is the null one, promised since the date family closed. The aggregates skip nulls: sum, avg, max and min never see them, and the value-counts count only non-null values — while count(*) alone counts rows blind. On the pinned ledger nothing moves, because the ledger carries no null; run the hypothetical and the split appears: one fee row holding amount null leaves count(*) at 5, count(amount) at 4, and sum(amount) at 510 — the total unchanged, because a missing value contributes no money. The same skip drives avg’s denominator — it divides by the non-null count, not by 5 — and max and min ignore the void, so the extremes stay 260 and 0. Two boundary laws complete the trap. Count over an empty or all-null column returns 0 — the only walker with a number for nothing. But sum, avg, max and min return null over nothing, there being nothing to price. The display guard is coalesce, the standard’s first-non-null call: coalesce(amount, 0) in the select list shows the missing fine as 0, and the SQL ground’s own pattern — a sum wrapped in coalesce against a null-day — is exactly that guard at work.' },
  { kind: 'callout', tone: 'exam', title: 'The aggregate trap trio, priced on the club', text: 'First, distinct inside: count(distinct mid) = 4 against count(mid) = 5 — Cara’s pair collapses only when the word distinct sits inside the parentheses. Second, nulls skipped: one null amount leaves count(*) at 5, count(amount) at 4 and sum at 510 — count(*) never skips, the value-counts and the arithmetic walkers always do, and an all-null column returns 0 for count but null for sum. Third, the timing refusal: select film from fee where amount > avg(amount) is refused — where runs per row, avg needs all rows. The honest routes are the subquery form seat 3.4 opens (amount > (select avg(amount) from fee)) or the having clause, which filters after the aggregates run. GATE Section 9 and UGC NET Unit 4 ask all three as standing lines.' },
  { kind: 'terms', items: [
    { term: 'aggregate function', def: 'one of the five walkers — sum, avg, max, min, count — that takes a whole column and returns one value for the relation: sum(amount) = 510 over the club’s five rows.' },
    { term: 'bag operator', def: 'an operator that reads the relation as a multiset, duplicates kept. The aggregates are bag operators: the sixth duplicate row moved avg 102 → 105, and nothing refused it.' },
    { term: 'distinct inside an aggregate', def: 'the word distinct between the walker and its argument collapses duplicates first: count(distinct mid) = 4 where count(mid) = 5; sum(distinct amount) = 510 where sum(amount) = 630 over the six-row bag.' },
    { term: 'null-skip', def: 'the aggregates’ null law: count(*) counts rows blind; count(amount) counts non-null values; sum, avg, max and min skip nulls entirely — and an all-null column returns 0 for count, null for the rest.' },
    { term: 'coalesce', def: 'the standard’s first-non-null call — coalesce(amount, 0) shows a missing fine as 0. The display guard for the null-skip, from the SQL ground’s own pattern.' },
  ] },
  { kind: 'para', text: 'The census is complete, and the bridge is short. Everything this lesson walked was scalar or whole-column; seat 3.4 feeds the five walkers SLICES — group by city, and the ledger’s five rows fall into per-city piles the walkers price one pile at a time: the club’s fees-per-city table, Pune 250, Delhi 260, Nashik 0, is that seat’s pinned ground. The where-refusal meets its cure there too — the having clause filters groups after the aggregates run, and the subquery route opens beside it. What this seat leaves you with is the toolbox itself: thirteen scalar calls across three families, five walkers with their two honesties — the bag keeps duplicates and the null is skipped — and every number in the census engine-checked on the club’s own five-row world. The language grew a toolbox; the next lesson teaches it to sort the work into piles.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A computed late-charge lands on 2.1 and its sibling on 2.9; policy bills whole rupees, the first never undercharging and the second never overcharging. Which pairing is correct?',
      options: [
        'ceil(2.1) = 2 and floor(2.9) = 3',
        'ceil(2.1) = 2 and floor(2.9) = 2',
        'ceil(2.1) = 3 and floor(2.9) = 3',
        'ceil(2.1) = 3 and floor(2.9) = 2',
        'ceil(2.1) = 2.1 and floor(2.9) = 2.9',
      ],
      answer: 1,
      explain: 'The ceiling rounds up — the smallest whole number not below the input — so ceil(2.1) = 3 even though 2.1 is nearer to 2; the floor rounds down, so floor(2.9) = 2 even though 2.9 is nearer to 3. Option 0 swaps both sides; option 1 keeps only the floor right; option 2 keeps only the ceiling right; option 4 returns the inputs unchanged — ceil and floor always return whole numbers, that is their contract.',
    },
    {
      q: 'The club assembles a display label and slices a title: concat(‘Sahib’, ‘ disc’) and substring(‘Vastra’, 1, 3). What do the two calls return?',
      options: [
        '‘Sahibdisc’ and ‘Vastr’',
        '‘Sahib disc’ and ‘Vastr’',
        '‘Sahibdisc’ and ‘Vas’',
        '‘Sahib disc’ and ‘astr’',
        '‘Sahib disc’ and ‘Vas’',
      ],
      answer: 2,
      explain: 'concat glues its arguments in order, and the space is a real character riding inside the second argument — so ‘Sahib disc’, not ‘Sahibdisc’. substring is one-based: three characters starting at position 1 read V, a, s — ‘Vas’. Option 0 drops the space and miscounts the slice; option 1 slices as if from position 0, the zero-based habit this family exists to break; option 2 doubles both errors; option 3 slides the window to position 2, which is not what the call asks.',
    },
    {
      q: 'On the club’s March ledger, which datediff walk is correct?',
      options: [
        'datediff(‘2026-03-05’, ‘2026-03-02’) = 3 — later first, the day gap to Bala’s Ravan',
        'datediff(‘2026-03-02’, ‘2026-03-05’) = 3 — argument order does not matter',
        'datediff(‘2026-03-05’, ‘2026-03-02’) = 5 — the call reads the later date’s day-of-month',
        'datediff(‘2026-03-12’, ‘2026-03-02’) = 14 — the span to the return wave',
        'datediff(‘2026-03-12’, ‘2026-03-02’) = 12 — the call reads the later date’s calendar day',
      ],
      answer: 3,
      explain: 'Inside one month the day gap is the difference of the day numbers: 5 − 2 = 3, later-first and positive — option 0. Option 1 is the swapped call, which returns −3, the signed mirror; the engine never normalizes order. Option 2 confuses the gap with a day-of-month reading — the call subtracts dates, not labels. The return wave is ten days on, 12 − 2 — not 14 (option 3) and not 12 (option 4, the same day-of-month confusion again).',
    },
    {
      q: 'Over the pinned ledger — five rows, amounts 60, 260, 70, 120 and 0 — which census line is correct?',
      options: [
        'sum(amount) = 510 and avg(amount) = 105',
        'max(amount) = 260, held by Cara’s Ravan row, and min(amount) = 0, held by Divya’s Sahib row',
        'sum(amount) = 510 and avg(amount) = 102 — 510 ÷ 5, exact',
        'count(*) = 4, because Divya’s zero row is not really a value',
        'avg(amount) = 102.6 — an average always carries a fraction',
      ],
      answer: 0,
      explain: 'The addition walks 60 + 260 + 70 + 120 + 0 = 510, and 510 ÷ 5 = 102 exactly — option 2. Option 0 prices the average as if the sixth duplicate row had already arrived, 630 ÷ 6 = 105; over the pinned five the average is 102. Option 1 half-holds: the 260 is right but it is Bala’s row — m2 — not Cara’s. Option 3 misreads count(*): it counts rows, and the zero is a value sitting in a real row, so the count is 5. Option 4 imports 102.6, this lesson’s rounding illustration, which is not this ledger’s average.',
    },
    {
      q: 'A sixth row arrives — another Sahib fine for m1, priced 120. What does the census become?',
      options: [
        'avg(amount) stays 102 — averages ignore duplicates',
        'sum 630, count 6, avg 105 — and count(distinct mid) stays 4',
        'max(amount) rises to 380 — the engine adds the new amount to the old max',
        'count(distinct mid) rises to 5 — the new row brings a new member',
        'min(amount) rises from 0 to 60 — arriving rows sweep the extremes',
      ],
      answer: 1,
      explain: 'Aggregates are bag operators — they keep duplicates. The new row adds 120 to the sum, 510 → 630, and 1 to the count, 5 → 6, so the average walks 630 ÷ 6 = 105: option 1. Option 0 is precisely the belief the retention honesty kills — nothing about avg ignores duplicates. Option 2 invents max-arithmetic: max stays 260, since 120 does not pass it. Option 3 misreads distinct: the new row repeats mid m1, so the distinct count stays 4. Option 4 invents min-sweeping: the zero row survives untouched, and min stays 0.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Price the math family cold, then run the what-if: compute abs(-40), round(102.6), ceil(2.1), floor(2.9), mod(7, 2) and power(2, 10) — and give the computed column for select mid, film, amount, amount + 30 from fee over the pinned five-row ledger.',
          solution: [
            'Take the calls one at a time, each its own one-line audit. The family is scalar, so no row order matters and every result stands alone — you check each line by hand as you go.',
            'So, the magnitude and the snap: abs(-40) = 40, the sign was direction; round(102.6) = 103, since 0.6 past the integer rounds up.',
            'Now, the pair and the remainder: ceil(2.1) = 3 — never looking down; floor(2.9) = 2 — never looking up; mod(7, 2) = 1, since 7 = 3 × 2 + 1.',
            'Check the ladder: power(2, 10) climbs 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$.',
            'Hence the what-if column: over 60, 260, 70, 120, 0 the computed amount + 30 reads 90, 290, 100, 150, 30 — computed per row, nothing stored, seat 3.2’s update never re-run. The purse never changed; only the printed column did.',
          ],
          answer: '40 · 103 · 3 · 2 · 1 · 1024; the computed column reads 90, 290, 100, 150, 30 with the stored amounts untouched.',
        },
        {
          q: 'The club’s display job: assemble concat(‘Sahib’, ‘ disc’); fold upper(‘classic’) and lower(‘CLASSIC’); count length(‘Ravan’); slice substring(‘Vastra’, 1, 3); swap replace(‘classic’, ‘c’, ‘k’); clean trim(‘ Ravan ’) — and say where the one-based law bites.',
          solution: [
            'Take the shape: every text call is scalar — one string in, one string out — so each result audits independently.',
            'So, assembly and case: concat(‘Sahib’, ‘ disc’) = ‘Sahib disc’, the space riding inside the second argument; upper(‘classic’) = ‘CLASSIC’ and lower(‘CLASSIC’) = ‘classic’, the mirror pair.',
            'Now, count and slice: length(‘Ravan’) = 5, inside varchar(20) with room; substring(‘Vastra’, 1, 3) = ‘Vas’ — three characters from position 1, and position 1 holds V.',
            'Check the swap and the strip: replace(‘classic’, ‘c’, ‘k’) = ‘klassik’ — both c’s, head and tail, no third; trim(‘ Ravan ’) = ‘Ravan’ — seat 3.2’s char-padding law, cleaned at display time.',
            'Hence the one-based law is the bite: a zero-based habit asks for three characters expecting positions 0, 1, 2 and lands one letter off — the honest slice reads positions 1, 2, 3 on purpose.',
          ],
          answer: '‘Sahib disc’ · ‘CLASSIC’/‘classic’ · 5 · ‘Vas’ · ‘klassik’ · ‘Ravan’ — and the slice is one-based: positions 1, 2, 3.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Walk the club’s March: extract the parts of ‘2026-03-02’; price datediff(‘2026-03-05’, ‘2026-03-02’) and datediff(‘2026-03-12’, ‘2026-03-02’); give the mirror datediff(‘2026-03-02’, ‘2026-03-05’); dress the date with date_format(‘2026-03-02’, ‘%d/%m’) — and say which rows where due = ‘2026-03-02’ returns.',
          solution: [
            'Take the literals: three March dates of the declared year 2026 — the pair’s 2026-03-02, Bala’s Ravan 2026-03-05, the return wave 2026-03-12. Pin them on the kitchen calendar first; everything below reads off them.',
            'So, the extractors: year = 2026, month = 3, day = 2 — numbers back, each arithmetic-legal; month returns 3, not the string ‘03’.',
            'Now, the gaps, later-first: 5 − 2 = 3 and 12 − 2 = 10 — Bala’s Ravan three days after the pair, the return wave ten days after it.',
            'Check the mirror and the display: the swapped call prices −3 — the engine subtracts second from first and never normalizes; date_format(‘2026-03-02’, ‘%d/%m’) = ‘02/03’ — %d then %m, day first, storage untouched.',
            'Hence the rows: where due = ‘2026-03-02’ returns exactly the pair — Sahib for m1 Ana and Vastra for m3 Cara — the same two-row walk seat 3.1 priced, now carrying a date literal.',
          ],
          answer: '2026, 3, 2 · 3 · 10 · −3 · ‘02/03’ — and the two rows Sahib (m1) and Vastra (m3).',
        },
        {
          q: 'Collapse the column by hand: over the pinned five-row fee ledger — (m1, Sahib, 60), (m2, Ravan, 260), (m3, Vastra, 70), (m3, Ravan, 120), (m4, Sahib, 0) — compute sum(amount), count(*), avg(amount), max(amount) and min(amount), then count(distinct mid), saying what collapses.',
          solution: [
            'Take the column as a bag: five amounts — 60, 260, 70, 120, 0 — read row by row in the ledger’s walk order, the way you empty the piggy bank and line the coins up.',
            'So, the sum: 60 + 260 = 320, + 70 = 390, + 120 = 510, + 0 = 510 — four additions, one total.',
            'Now, the count and the mean: count(*) = 5 — every row, the zero row included — and avg(amount) = 510 ÷ 5 = 102, exact.',
            'Check the extremes: max(amount) = 260, Bala’s Ravan row; min(amount) = 0, Divya’s Sahib row — a genuine value, not a void; the figure’s tints mark both.',
            'Hence the sixth walker: count(distinct mid) sees m1, m2, m3, m3, m4 — Cara’s pair collapses — and returns 4, chapter 2’s projection collapse priced inside a call.',
          ],
          answer: 'sum 510 · count 5 · avg 102 · max 260 (m2’s Ravan) · min 0 (m4’s Sahib) · count(distinct mid) = 4 — m3’s pair collapses.',
          figures: [
            {
              caption: 'The aggregate board: the ledger’s five rows rolling up through the collector to the five walkers — sum 510, avg 102 (510 ÷ 5), max 260 (the amber row, Bala’s Ravan), min 0 (the emerald row, Divya’s Sahib), count 5 — with count(distinct mid) = 4 named below as the sixth walker.',
              svg: db33AggregateBoardSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Replay the retention honesty: the ledger gains a sixth row — another Sahib fine for m1, priced 120. Recompute sum(amount), count(*), avg(amount), max(amount), min(amount) and count(distinct mid); then price sum(distinct amount) over the six-row bag and say exactly where the bag and the set diverge.',
          solution: [
            'Take the six-row bag: 60, 260, 70, 120, 0 — and the duplicate’s 120 again. Aggregates are bag operators; nothing collapses on arrival.',
            'So, the walkers that move: the sum 510 + 120 = 630, the count 5 + 1 = 6, the average 630 ÷ 6 = 105 — the average walked off its pinned 102, and that is the whole honesty.',
            'Now, the walkers that hold: max stays 260 — 120 does not pass it; min stays 0 — the zero row survives; count(distinct mid) stays 4 — the new row repeats m1, it brings no new member.',
            'Check the set route: the distinct amounts are 0, 60, 70, 120, 260 — the duplicate 120 collapses — so sum(distinct amount) = 510 over the same six rows where sum(amount) = 630.',
            'Hence the divergence, exactly: the bag counts the 120 twice, the set counts it once — 630 against 510 — and avg(amount) answers average-over-rows, 105, not average-over-discs; if you mean the discs, distinct — or seat 3.4’s grouping — is the tool.',
          ],
          answer: 'sum 630 · count 6 · avg 105 · max 260 · min 0 · count(distinct mid) 4 · sum(distinct amount) 510 — the bag and the set diverge by exactly the duplicated 120.',
          figures: [
            {
              caption: 'The retention panel: the pinned five rolling to sum 510, count 5, avg 102; one duplicate row — m1 · Sahib · 120, amber — arriving; the six-row bag rolling to sum 630, count 6, avg 105, while count(distinct mid) stays 4 and the extremes stay 260 and 0.',
              svg: db33RetentionPanelSvg(),
            },
          ],
        },
        {
          q: 'The exam’s standing aggregate traps, priced on the club: (i) why is select film from fee where amount > avg(amount) refused, and what are the two honest routes? (ii) if one fee row carried amount null, what do count(*), count(amount) and sum(amount) return over the ledger? (iii) name the display guard that shows such a null as 0.',
          solution: [
            'Take the timing first: where runs per row, screening rows one at a time; avg runs per column, after the rows are chosen. A predicate that needs the average cannot be priced before the screening is done — the engine refuses the mix rather than guess.',
            'So, the two honest routes: the subquery form — films with amount > (select avg(amount) from fee), seat 3.4’s ground — or the having clause, which filters after the aggregates run.',
            'Now the null ledger: count(*) still returns 5 — it counts rows and never looks inside them; count(amount) returns 4 — it counts non-null values, and one row carries no value to count.',
            'Check the arithmetic walkers: sum(amount) stays 510 — the aggregates skip nulls rather than absorb them, so the total is unchanged; avg divides by the non-null count, not by 5 — the same skip, priced in the denominator — and max and min skip the void, so the extremes stay 260 and 0.',
            'Hence the guard: coalesce(amount, 0) in the select list returns the first non-null argument — the missing fine displays as 0 and the report reads clean — and the census’s last law holds: nulls are skipped, never averaged in, and count(*) alone never skips.',
          ],
          answer: 'The refusal is a timing clash — subquery or having instead; count(*) 5, count(amount) 4, sum 510 with the null skipped; coalesce(amount, 0) is the display guard.',
        },
      ],
    },
  ] },
]


const lesson33: Lesson = {
  id: 'db-function-census',
  number: '3.3',
  title: 'The Function Census: Math, Text, Date, Aggregates',
  concepts: [
          'The toolbox: scalar versus aggregate functions',
          'The math family: abs, round, ceil, floor, mod, power',
          'The text family: concat, upper, length, substring, replace, trim',
          'The date family: year, month, day, datediff, date_format, curdate',
          'The aggregate five over the fee ledger, with the retention honesty',
  ],
  objectives: [
          'Walk the four function families, with the MySQL 8 register as the named dialect',
          'Compute every pinned function walk on the club values, and audit it by hand',
          'Price the aggregate five on the ledger: sum 510, count 5, avg 102, max 260, min 0, count-distinct 4',
          'Apply the retention honesty: what a sixth row changes and what it does not',
          'Guard the null-skip trap with the coalesce bridge to grouping',
  ],
  prerequisites: ['db-ddl-dml-census'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-mysql-ref', 'cs-db-gate-s9'],
  blocks: [
    ...blocks33a,
    ...blocks33b,
    ...blocks33c,
  ],
}
// part-db34-a.ts — CS RUN 55, seat 3.4 'Aggregation, Grouping and Subqueries', first third:
// the opening (the aggregate five of seat 3.3 recomputed per class — the grouping engine
// named and disciplined), GROUP BY on the film club (the group-then-count law, the
// join-then-group pipe with Esha's drop-out priced again) and HAVING (the gate that
// filters groups, the where-versus-having census, the six-stage pipeline).
// Registry: the builder db34GroupingEngineSvg is defined here and used by this file's
// figure only. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9; pins-db3.txt PIN D. OUR OWN
// film-club world throughout (member, loan, fee — the club year 2026); STUDY-NEVER-REPRODUCE
// absolute.

function db34GroupingEngineSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const W = 780
  const H = 344
  const memberX = 16
  const memberW = 300
  const top = 40
  const barH = 22
  const headH = 18
  const rowH = 26
  const n = 5
  const bodyY = top + barH + headH
  const panelH = barH + headH + n * rowH + 14
  const cy = (i: number) => bodyY + i * rowH + 13
  const cardX = 470
  const cardW = 294

  const arrow = (fromY: number, toY: number, color: string): string =>
    `<path d="M 316 ${fromY} C 372 ${fromY}, 402 ${toY}, 462 ${toY}" fill="none" stroke="${color}" stroke-width="1.4"/>` +
    `<polygon points="462,${toY - 4} 470,${toY} 462,${toY + 4}" fill="${color}"/>`

  const card = (y: number, color: string, title: string, names: string): string =>
    `<rect x="${cardX}" y="${y}" width="${cardW}" height="56" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${color}" stroke-width="1.2"/>` +
    `<path d="M ${cardX} ${y + 22} L ${cardX} ${y + 8} Q ${cardX} ${y} ${cardX + 8} ${y} L ${cardX + cardW - 8} ${y} Q ${cardX + cardW} ${y} ${cardX + cardW} ${y + 8} L ${cardX + cardW} ${y + 22} Z" fill="${color}"/>` +
    `<text x="${cardX + cardW / 2}" y="${y + 15}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    `<text x="${cardX + cardW / 2}" y="${y + 42}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">${names}</text>`

  const cells = rows
    .map(
      (r, i) =>
        `<text x="40" y="${cy(i) + 4}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="76" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="196" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`,
    )
    .join('')

  const seps = Array.from({ length: n - 1 }, (_, i) => i + 1)
    .map(
      (i) =>
        `<line x1="26" y1="${bodyY + i * rowH}" x2="306" y2="${bodyY + i * rowH}" stroke="#94a3b8" stroke-width="1.0" stroke-opacity="0.6"/>`,
    )
    .join('')

  const header =
    `<path d="M ${memberX} ${top + barH} L ${memberX} ${top + 8} Q ${memberX} ${top} ${memberX + 8} ${top} L ${memberX + memberW - 8} ${top} Q ${memberX + memberW} ${top} ${memberX + memberW} ${top + 8} L ${memberX + memberW} ${top + barH} Z" fill="#2563eb"/>` +
    `<text x="${memberX + memberW / 2}" y="${top + 15}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">member — the roster (5 rows)</text>`

  const heads =
    `<text x="40" y="${top + barH + 13}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="76" y="${top + barH + 13}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="196" y="${top + barH + 13}" font-family="${font}" font-size="12" fill="#64748b">city</text>`

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The grouping engine: five member rows on the left — m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi — fan into three city groups on the right. The Pune group holds Ana and Cara with the counter count star equal to 2, drawn in emerald; the Delhi group holds Bala and Esha with the counter 2, drawn in violet; the Nashik group holds Divya alone with the counter 1, drawn in amber. A caption reads: the splitter forms one class per distinct city value, and the three counters sum back to the cardinality 2 plus 2 plus 1 equals 5.">` +
    `<text x="393" y="26" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#2563eb">group by city — one class per distinct value</text>` +
    header +
    `<rect x="${memberX}" y="${top}" width="${memberW}" height="${panelH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    heads +
    seps +
    cells +
    arrow(cy(0), 76, '#059669') +
    arrow(cy(2), 76, '#059669') +
    arrow(cy(1), 144, '#7c3aed') +
    arrow(cy(4), 144, '#7c3aed') +
    arrow(cy(3), 212, '#d97706') +
    card(48, '#059669', 'Pune — count(*) = 2', 'Ana (m1) · Cara (m3)') +
    card(116, '#7c3aed', 'Delhi — count(*) = 2', 'Bala (m2) · Esha (m5)') +
    card(184, '#d97706', 'Nashik — count(*) = 1', 'Divya (m4)') +
    `<text x="390" y="296" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">the splitter forms one class per distinct city value — the counter tallies each pile</text>` +
    `<text x="390" y="316" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">conservation: the three counters sum back to the cardinality — 2 + 2 + 1 = 5</text>` +
    `</svg>`
  )
}

export const blocks34a: Block[] = [
  { kind: 'heading', text: 'From One Number to Many Groups' },
  { kind: 'para', text: 'Seat 3.3 gave you five numbers. The average fine was 102. The sum was 510. The biggest fine was 260. The smallest was 0. And there were 5 fines in all. All five came from one gulp of the whole fines ledger. Here is the home picture. You average a basket of fruit: weigh every piece, add the weights, divide once. One basket, one number. Each of those five is a **scalar aggregate** — a function that reads a whole column and squashes it into a single number. So its answer is one row, no matter how many rows fed it. That one-row shape fits some questions and fails others. It fits ‘how much does the club owe in total?’ It fails the treasurer’s real questions. She does not want to hear that the club owes 510 in all. She wants each city’s debt. She wants each city’s head-count. She wants the cities carrying two or more members. Every one of those questions shares a shape: not one number over the whole table, but one number **per class of rows** — one number per pile of rows. This seat is about the machine that makes such numbers.' },
  { kind: 'para', text: 'The machine has a name: **grouping** — sorting rows into boxes, then counting each box. You already own the counting half: seat 3.3’s five numbers were tallies over one big pile. The sorting half is new. Grouping first **partitions** the rows into classes — groups — such that every row lands in exactly one class, and only then lets an aggregate run, once per class. So: sort the toys into boxes first. Then count each box. Split first, tally second. Name that order now, because every error this seat will price is some corruption of it. The aggregate five you already own are the tallies; grouping is the new hand that deals the piles. Nothing else about the aggregates changes. Average still divides a sum by a count. Maximum still scans. It is just that the scan now stops at each pile’s edge instead of running to the table’s end.' },
  { kind: 'para', text: 'Place the seat in the chapter’s arc. Chapter 2 proved the relational algebra as mathematics — selection σ, projection π, the set operations, the cartesian product, the natural join, renaming and assignment. This chapter has been teaching the same operations as SQL, the algebra’s industrial voice. Seat 3.1 declared the club’s tables. Seat 3.2 moved rows with insert, update and delete. Seat 3.3 built the function vocabulary and the scalar aggregates. The standing mirrors hold throughout: where is σ, select is π, the from-clause join is ⋈. What this seat adds is the one power the five algebra operators of chapter 2 do not have. **Aggregation computes new values from column values** — σ and π only choose and reshape whole rows, and neither can halve a number. Then the seat adds SQL’s most distinctive syntactic act: the **nested subquery** — a complete select statement living inside another, a small question tucked inside a big one. Together they form the exam ground this chapter exists to serve.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE CSE Section 9 + UGC NET Unit 4 lens', text: 'The GATE CSE Section 9 database line and UGC NET’s Unit 4 both name **SQL query writing** and **nested subqueries** as standing topics — this lesson serves both halves directly. The group-by/having machinery is the workhorse. Expect a query, five options and a where-versus-having trap. The nest is the tiebreaker. Expect in against not in, exists against not exists, and a scalar subquery whose inner value must be computed before the outer predicate can even be read. The quiz and the exercises at the seat’s end dress exactly these shapes, with the pinned film-club world as the fixture.' },
  { kind: 'terms', items: [
    { term: 'aggregate function', def: 'a function that reads a collection of column values and returns one value — the club’s five: count, sum, avg, max, min. In five-year-old words: it is the counting bowl — you pour many values in, and one answer comes out. Seat 3.3 pinned them over the whole ledger; this seat runs them per group.' },
    { term: 'grouping', def: 'partitioning a relation’s rows into classes (groups) so that every row lands in exactly one class, before any aggregate is computed — SQL spells the splitter group by. In five-year-old words: sort your toys into boxes first, one box per kind, then count each box.' },
    { term: 'group', def: 'one class of the partition: all the rows sharing one value of the grouping column. member grouped by city today holds three groups — Pune, Delhi, Nashik. In five-year-old words: one box of toys that all share the same kind.' },
    { term: 'group by clause', def: 'the select-statement clause naming the splitting column(s): select city, count(*) from member group by city. Every column in the select list must then be grouped or aggregated. In five-year-old words: it is the line that says which kind to sort the boxes by.' },
    { term: 'group-then-count discipline', def: 'the evaluation order this seat enforces: split the rows into groups first, compute each aggregate within its group second — never the reverse. In five-year-old words: sort first, count second — counting before sorting tells you nothing. The counters must sum back to the row count that entered the splitter.' },
  ] },
  { kind: 'para', text: 'Restate the world, because every number this seat prints is one of its tuples or one step from them. The film club stands in its year 2026. The roster member holds five tuples over mid, name and city: m1 Ana of Pune, m2 Bala of Delhi, m3 Cara of Pune, m4 Divya of Nashik, m5 Esha of Delhi. The lending ledger loan holds five tuples over mid, film, genre and due. Ana has Sahib out (classic, due 2026-03-02). Bala has Ravan (drama, 2026-03-05). Cara has Vastra (thriller, 2026-03-02) and Ravan (drama, 2026-03-12) — the doubling witness. Divya has Sahib (classic, 2026-03-12). The fines ledger fee, standing since this chapter’s declaration seat, holds five tuples over mid, film and amount. Sahib fined Ana 120. Ravan fined Bala 260. Cara owes 40 for Vastra and 90 for Ravan. Divya’s Sahib row sits at 0. Esha appears in fee nowhere at all — the same drop-out witness the natural join priced in chapter 2.' },

  { kind: 'heading', text: 'GROUP BY: Split the Rows, Then Tally Each Pile' },
  { kind: 'para', text: 'The syntax is one clause. Write group by city after the from-clause, and you have told the engine what to do. Read the rows that survive the where-clause — here, all five. Deal them into piles by the value of city, one pile per distinct value. The aggregates in the select list then compute **per pile** — once for each pile, not once for the table. The result carries one row per pile. The query below is the seat’s first pinned witness: the head-count of the club, city by city.' },
  { kind: 'algorithm', title: 'The first grouping query — the member head-count per city', lines: [
    { code: 'select city, count(*)', note: 'the select list: the grouping column, and an aggregate to tally each pile' },
    { code: 'from member', note: 'the whole roster enters the splitter — no where-clause filters anything today' },
    { code: 'group by city;', note: 'the splitter: three distinct city values, so three piles form, so three result rows come out' },
  ], note: 'Read the shape before the numbers: one row per group, and nothing else. count(*) counts the rows inside each box.' },
  { kind: 'table', caption: 'The result: three groups, three rows — one per distinct city value (the engine’s row order without an order by clause is not guaranteed; this is the logical result).', head: ['city', 'count(*)'], rows: [
    ['Pune', '2'],
    ['Delhi', '2'],
    ['Nashik', '1'],
  ] },
  { kind: 'para', text: 'Read the tally the way the engine reads it. The splitter meets the five city values Pune, Delhi, Pune, Nashik, Delhi in scan order. The distinct values — Pune, Delhi, Nashik — name the piles. Ana and Cara land in Pune’s pile. Bala and Esha land in Delhi’s. Divya lands in Nashik’s alone. Then count(*) runs three times, once per pile, and each run emits one row. The star in count(*) is the idiom for **count the rows of the group** — it never looks inside any column. Its siblings from seat 3.3 all inherit the per-group reading. sum(amount) would add the amounts within each pile. count(distinct mid) would count distinct mid values per pile — the collapse that let seat 3.3 report 4 distinct mids over fee’s 5 rows, because Cara’s two fee rows share one mid.' },
  { kind: 'callout', tone: 'warn', title: 'The mixed-column rule — the first grouping error everyone commits', text: 'The moment group by names a column, every other select-list column must be either named in the group by or wrapped in an aggregate. Try select name, count(*) from member group by city and the engine says no. Within Pune’s pile, name varies — Ana and Cara — so no single name can label the pile’s row. The engine refuses rather than guess. The legal spellings: select city, count(*) (city is grouped), or select name, count(*) over the whole table with no group by at all. With no group by, the whole table is one pile, and the result is one row.' },
  { kind: 'para', text: 'The discipline is group-then-count, never count-then-group, and the difference is not pedantry — it is the evaluation order itself. A grouped query runs from the inside out. The from-clause builds the input relation. A where-clause, if present, filters **rows** before any pile exists. group by then partitions the survivors. The aggregates collapse each pile to one row. An aggregate computed before the split has nothing to be per-group of — that is the whole trap. And the discipline hands you a free audit, which this seat will use every time: **conservation**. The counters must sum back to the cardinality that entered the splitter — $2 + 2 + 1 = 5$, and 5 is exactly member’s row count. A grouped answer that fails the sum-back test is not a subtlety. It is a wrong answer.' },
  { kind: 'example', title: 'Illustration 1. Sort member into city boxes, then count each box', steps: [
    'Take the splitter’s input first: all five member rows. No where-clause stands between from and group by, so the boxes must be built from the full roster of 5.',
    'So, read each row’s city value in scan order and deal it to its pile: Ana’s Pune opens box Pune, Bala’s Delhi opens box Delhi, Cara’s Pune joins Ana, Divya’s Nashik opens box Nashik, Esha’s Delhi joins Bala.',
    'Now, count each box with count(*): Pune holds Ana and Cara — 2; Delhi holds Bala and Esha — 2; Nashik holds Divya alone — 1.',
    'Check conservation: $2 + 2 + 1 = 5$, exactly the number of rows that walked in — none lost, none counted twice, so the tally is honest.',
    'Hence the pinned answer: Pune 2, Delhi 2, Nashik 1. And note what happens if the club has no Nashik member at all: no box, no row — grouping reports only the classes that exist, never a polite zero for the absent ones.',
  ], answer: 'city → count(*): Pune 2, Delhi 2, Nashik 1 — three rows, one per existing group, conserving the 5 input rows.' },
  { kind: 'figure', caption: 'The grouping engine, drawn: member’s five rows fan out into three city boxes — Pune (Ana, Cara), Delhi (Bala, Esha), Nashik (Divya) — each box wearing its count(*) counter. The counters sum back to the cardinality: 2 + 2 + 1 = 5.', svg: db34GroupingEngineSvg() },
  { kind: 'para', text: 'Counting rows is the gentlest aggregate. The treasurer’s real question needs the fines ledger. What does each city **owe**? The amounts live in fee, but the cities live in member. No single relation holds both, so the pipe must join first and group second. The join member join fee on member.mid = fee.mid builds exactly five pairs — the same shape as chapter 2’s natural join census. Ana joins her 120. Bala joins his 260. Cara joins twice, her 40 and her 90. Divya joins her 0. Esha’s row builds no pair and drops out — the drop-out witness priced in chapter 2’s algebra, priced again wherever a join meets a loanless or feeless member.' },
  { kind: 'para', text: 'Then the splitter deals the five pairs by city, and sum(amount) tallies each pile. Pune’s pile holds Ana’s 120 plus Cara’s 40 and Cara’s 90. Delhi’s pile holds Bala’s 260 alone — Esha contributed no pair, so nothing of hers can be summed. Nashik’s pile holds Divya’s single 0. The result is the seat’s second pinned witness, and it is worth pre-reading the numbers before the query runs: Pune 250, Delhi 260, Nashik 0.' },
  { kind: 'algorithm', title: 'Fees per city — the join-then-group pipe', lines: [
    { code: 'select city, sum(amount)', note: 'the tally: sum runs per box, not per table — seat 3.3’s scalar sum, now wearing its grouping hat' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'the join builds the pairs first: five pairs, Esha’s row dropping for want of a fee row' },
    { code: 'group by city;', note: 'the splitter deals the five pairs by city: Pune 3 pairs, Delhi 1, Nashik 1' },
  ], note: 'The pipe has two stages in one statement: ⋈ builds pairs, group by boxes them, sum(amount) collapses each box. The order is load-bearing: join first, group second.' },
  { kind: 'table', caption: 'The result: the per-city debt — Pune 250 from Ana’s 120 plus Cara’s 40 and 90; Delhi 260 from Bala alone; Nashik 0 from Divya’s single zero row.', head: ['city', 'sum(amount)'], rows: [
    ['Pune', '250'],
    ['Delhi', '260'],
    ['Nashik', '0'],
  ] },
  { kind: 'para', text: 'Two absences hide in that little table, and they are **different facts** that look identical until you read the pipe. Nashik’s 0 is a **group that sums to zero**. Divya has a fee row — it exists, it joined — and its amount happens to be 0. So her pile is real, and its tally is honestly 0. Esha has **no row at all** in the answer. No fee row means no pair. No pair means no pile. No pile means no result row. Her name is not present with a zero; it is absent, full stop. Engines do not manufacture empty groups for members who built no pairs. When the seat’s final third reaches not exists, you will meet the spelling that finds Esha without asking any join to carry her.' },
  { kind: 'para', text: 'Conservation prices the pipe, as it priced the head-count. The three piles sum to $250 + 260 + 0 = 510$ — exactly the ledger’s whole sum, seat 3.3’s pinned sum(amount) over fee. The join lost Esha’s nothing, and nothing else: every amount that entered a pair entered a pile. But notice the question this pipe still cannot answer. What is the **average of the per-city debts** — one number summarizing the three piles? The pipe makes the piles; averaging the piles is an aggregate **over an aggregate**, and no single select level can write it honestly. The standard refuses to nest one aggregate function inside another at the same level — avg over sum has no single-pass reading. The escape is the seat’s final-third machine, the subquery in the from-clause. The number itself is already pinned: $510/3 = 170$. Hold the question; the answer arrives on schedule.' },

  { kind: 'heading', text: 'HAVING: the Gate That Filters Groups' },
  { kind: 'para', text: 'One more question finishes the grouping engine: which cities have **two or more members**? The head-count query already computes the numbers — Pune 2, Delhi 2, Nashik 1. So the task is to keep some piles and refuse others. No where-clause can do it, and the reason is the pipeline. where filters **rows before the splitter runs**. Before the splitter runs, the count of any city does not exist — a row knows only its own values. SQL’s answer is a second filter that runs **after** the split: the having clause. A having-clause predicate is evaluated **per group**. It is the one place outside the select list where an aggregate may be spoken — count(*), sum(amount), any of the five. By the time having runs, each group’s aggregates are computed facts.' },
  { kind: 'algorithm', title: 'The having gate — cities with at least two members', lines: [
    { code: 'select city, count(*)', note: 'the same select list as the head-count query — city grouped, count(*) aggregated' },
    { code: 'from member', note: 'all five rows enter the splitter' },
    { code: 'group by city', note: 'three piles form: Pune 2, Delhi 2, Nashik 1 — exactly as Illustration 1 walked them' },
    { code: 'having count(*) >= 2;', note: 'the gate: each box’s counter is tested — two piles pass, one is turned away' },
  ], note: 'The gate speaks an aggregate that never appears in the select list — legal, and the standard idiom: having may test any per-group fact, listed or not.' },
  { kind: 'table', caption: 'The result: the piles whose count reaches 2 — Nashik’s pile of 1 is refused at the gate. Refusal is filtering, not error: the query ran to completion over all three groups.', head: ['city', 'count(*)'], rows: [
    ['Pune', '2'],
    ['Delhi', '2'],
  ] },
  { kind: 'para', text: 'Now the census that the exam papers mine year after year: **where filters rows before grouping; having filters groups after**. Each clause sees a different world. The where-clause world is the raw pair — one row, its column values, no aggregates in sight. A where-clause naming count(*) is not merely wrong, it is meaningless: at row-filter time no count exists. The having-clause world is a whole pile — its grouping column’s value and every aggregate computed over it. A having-clause naming a plain unaggregated column is suspect: the column must be constant within the pile (in practice, it must be the grouping column). The standing trap writes one clause in the other’s costume. Filter count(*) >= 2 into where, and the engine rejects it. Park city = ‘Pune’ in having, and most engines accept it only because Pune’s value happens to be constant per pile — at the cost of filtering rows with a group tool. The honest spellings: row tests in where, group tests in having.' },
  { kind: 'derivation', title: 'The life of a grouped query — the six-stage pipeline', statement: 'A grouped select is read by the engine in one fixed order, and every trap this seat prices is a claim about who sees what at which stage. Name the stages once, in order, and the where-versus-having census stops being memorization and becomes geography.', steps: [
    { label: 'from', explanation: 'build the input relation — a single table, or the join’s pairs when two tables meet (chapter 2’s × and ⋈ now wearing syntax). For the fees-per-city pipe this stage makes exactly five pairs.' },
    { label: 'where', explanation: 'filter rows: each surviving row still knows only its own column values. No aggregate may appear here — no count exists yet. That absence is the whole where-versus-having census.' },
    { label: 'group by', explanation: 'sort the surviving rows into piles, one per distinct value of the grouping column. Conservation is born here: the piles’ rows still sum to the stage’s input.' },
    { label: 'having', explanation: 'filter groups: each pile shows its grouping value and its aggregates, and the gate keeps it or refuses it. Nashik’s 1 dies here, not in where.' },
    { label: 'select', explanation: 'print each surviving pile as one result row — the grouping column(s) plus the listed aggregates. Every select-list column must be grouped or aggregated, or this stage has nothing constant to print.' },
    { label: 'order by', explanation: 'sort the result rows for presentation. Without this stage the output order is not guaranteed — the honest tables of this lesson list the logical result, and leave the ordering to a written order by.' },
  ], result: 'from → where → group by → having → select → order by — the reading order, and the memory line: where sees rows, having sees groups.' },
  { kind: 'para', text: 'The engine is complete, and the census gives you a checking habit that costs one line. When a grouped answer surprises you, ask which stage it came from. A wrong row count is a from-or-where problem. A missing group is a having problem. A rejected query is usually the mixed-column rule at the select stage. The third that follows adds the machine this chapter is named for on the exam line: the nested subquery, a whole select living inside another’s predicate — where the grouping engine’s outputs become other queries’ inputs, and the algebra’s two-step walks fold into one statement.' },
]

// part-db34-b.ts — CS RUN 55, seat 3.4 'Aggregation, Grouping and Subqueries', middle third:
// THE NESTED SUBQUERY — the whole select inside a predicate. The three shapes this seat's
// exam ground walks: set membership (in / not in — the algebra's difference written as a
// nest, Esha the pinned survivor), the correlated existence pair (exists / not exists —
// the four borrowers and Esha's dark corridor) and the scalar nest (the avg-102 threshold
// with Ravan 260 and Sahib 120 above it). Registry: the builder db34SubqueryNestSvg is
// defined here and used by this file's figure only. Ground: cs-db-sks7e-ch3 +
// cs-db-gate-s9; pins-db3.txt PIN D. OUR OWN film-club world throughout;
// STUDY-NEVER-REPRODUCE absolute.

function db34SubqueryNestSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 416
  const ledger: [string, string, number, boolean][] = [
    ['Sahib · m1', '120', 120, true],
    ['Ravan · m2', '260', 260, true],
    ['Vastra · m3', '40', 40, false],
    ['Ravan · m3', '90', 90, false],
    ['Sahib · m4', '0', 0, false],
  ]
  const barX = 95
  const barY0 = 190
  const barH = 20
  const pitch = 28
  const cx = (i: number) => barY0 + i * pitch + 10
  const baseline = (i: number) => cx(i) + 4

  const bars = ledger
    .map((r, i) => {
      const y = barY0 + i * pitch
      const w = Math.max(r[2], 3)
      const fill = r[3] ? '#059669' : '#e2e8f0'
      const stroke = r[3] ? 'none' : '#94a3b8'
      const label =
        `<text x="8" y="${baseline(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[0]}</text>`
      const bar =
        `<rect x="${barX}" y="${y}" width="${w}" height="${barH}" fill="${fill}"${r[3] ? '' : ` stroke="${stroke}" stroke-width="1.0"`}/>`
      const num = r[3]
        ? `<text x="${barX + w - 6}" y="${baseline(i)}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">${r[1]}</text>`
        : r[2] === 0
          ? `<text x="${barX + w + 8}" y="${baseline(i)}" font-family="${font}" font-size="12" fill="#64748b">${r[1]}</text>`
          : `<text x="${barX + w - 6}" y="${baseline(i)}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="#64748b">${r[1]}</text>`
      return label + bar + num
    })
    .join('')

  const chip = (y: number, text: string, kept: boolean): string =>
    `<rect x="534" y="${y}" width="200" height="22" rx="6" fill="${kept ? '#059669' : '#64748b'}" fill-opacity="${kept ? 0.08 : 0.06}" stroke="${kept ? '#059669' : '#94a3b8'}" stroke-width="1.2"/>` +
    `<text x="544" y="${y + 15}" font-family="${font}" font-size="12" font-weight="600" fill="${kept ? '#059669' : '#64748b'}">${text}</text>`

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The scalar subquery nest. The outer query reads: select film, amount from fee where amount greater than — followed by the inner query inset, select avg(amount) from fee, marked inner, computed first. A violet pipe carries the inner value down to the threshold line drawn at 102. The fee ledger's five amounts are drawn as bars: Sahib at 120 and Ravan at 260 in emerald, clearing the line; Vastra at 40, Ravan at 90 and Sahib at 0 in grey, below it. A side panel repeats the verdict: above 102 kept — Ravan 260, Sahib 120; below 102 dropped — Ravan 90, Vastra 40, Sahib 0. The caption reads: exactly two rows clear the line.">` +
    `<rect x="16" y="36" width="748" height="56" rx="10" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.4"/>` +
    `<text x="32" y="70" font-family="${font}" font-size="13" fill="#1e293b">select film, amount from fee where amount &gt;</text>` +
    `<text x="754" y="70" font-family="${font}" font-size="13" fill="#1e293b">)</text>` +
    `<rect x="470" y="44" width="280" height="40" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<text x="610" y="60" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">inner — computed first</text>` +
    `<text x="610" y="76" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">select avg(amount) from fee</text>` +
    `<path d="M 610 84 L 610 118 L 197 118 L 197 160" fill="none" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<polygon points="193,158 201,158 197,166" fill="#7c3aed"/>` +
    `<text x="205" y="184" font-family="${font}" font-size="12" fill="#d97706">avg(amount) = 102 — the threshold</text>` +
    bars +
    `<line x1="197" y1="176" x2="197" y2="330" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<rect x="520" y="150" width="228" height="218" rx="10" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="534" y="172" font-family="${font}" font-size="12.5" font-weight="600" fill="#334155">the outer where keeps</text>` +
    `<text x="534" y="194" font-family="${font}" font-size="12" fill="#059669">above 102 — kept</text>` +
    chip(202, 'Ravan — 260', true) +
    chip(230, 'Sahib — 120', true) +
    `<text x="534" y="282" font-family="${font}" font-size="12" fill="#64748b">below 102 — dropped</text>` +
    chip(290, 'Ravan — 90', false) +
    chip(314, 'Vastra — 40', false) +
    chip(338, 'Sahib — 0', false) +
    `<text x="390" y="386" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">the inner query collapses five amounts into one value — 102 — before the outer where runs</text>` +
    `<text x="390" y="404" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">exactly two rows clear the line: Ravan 260 and Sahib 120 — the three below are dropped</text>` +
    `</svg>`
  )
}

export const blocks34b: Block[] = [
  { kind: 'heading', text: 'The Nested Subquery: a Whole Select Inside a Predicate' },
  { kind: 'para', text: 'Every query so far has been flat — one select, its clauses in a row, no query inside any other. The **nested subquery** breaks the flatness: a complete select statement written inside another statement, usually inside its where-clause. The outer statement is the **outer query**. The select living inside it is the **inner query**. The motivation is a question about questions. A predicate sometimes needs a value — or a set of values — that no literal can supply, because the value itself must be *computed from the tables*. Which fee rows sit above the club’s average fine? The threshold is not a constant you can type. It is whatever the average happens to be today, and tomorrow it moves. SQL’s answer: let the predicate compute its own operand. Put a select that computes the average directly inside the comparison.' },
  { kind: 'para', text: 'Chapter 2 already walked this shape in algebra, as a two-step program. To keep the above-average tuples, the algebra assigned first — a temporary relation holding the average — and selected second, σ testing against the temp. The assignment and renaming operator ρ named the temp; two statements, one intermediate value. The subquery is that walk folded into a single statement. The inner select plays the assignment’s role. The outer predicate plays σ. The engine manages the intermediate value without your naming it. Keep the mirror in sight for the whole third. Every nest is the algebra wearing a suit, and the exam’s rewrite questions are asking precisely which operator the suit hides.' },
  { kind: 'para', text: 'The nest comes in shapes, and the shapes differ in what the inner query **returns**. A **membership nest** returns a column of values — many rows — and the outer predicate tests belonging with in or not in. An **existence nest** is probed per outer row with exists or not exists, asking whether *any* row would survive it — and that per-row probing is what makes it correlated. A **scalar nest** returns exactly one row of one column — a single value — and may be compared with the ordinary operators: greater than, less than, equal. Two further shapes close the seat in the final third: the quantified comparison (some and all) and the nest in the from-clause (the derived table). This third walks the first three, in order, each on the pinned ledger.' },
  { kind: 'terms', items: [
    { term: 'subquery (nested query)', def: 'a complete select statement placed inside another SQL statement — usually the outer query’s where-clause. In five-year-old words: a small question tucked inside a big question, and the big question uses the small one’s answer. The inner select is computed and its result feeds the outer predicate.' },
    { term: 'inner query / outer query', def: 'the two layers of a nest: the outer query is the statement being answered; the inner query is the select inside it. In five-year-old words: the big question asks, the small question answers first. Evaluation normally starts at the innermost select.' },
    { term: 'uncorrelated subquery', def: 'an inner query that names no column of the outer query’s rows — computable once, before the outer predicate runs. In five-year-old words: the small question never peeks at the big question’s row, so you can answer it once and be done. The average-fine nest is uncorrelated: it never mentions the outer row.' },
    { term: 'correlated subquery', def: 'an inner query that names a column of the outer row, so its answer can differ row by row — the outer query probes it once per candidate row. In five-year-old words: the small question peeks at each row, and it may answer differently for each one. exists is the correlation idiom.' },
    { term: 'correlation name (alias)', def: 'a short name given to a table in the from-clause — from member m, from loan l — so the inner query can say l.mid = m.mid without ambiguity between the two tables’ columns. In five-year-old words: a nickname for a table, so the small question can tell the two tables apart.' },
    { term: 'scalar subquery', def: 'a nest whose inner select returns exactly one row of one column — a single value — which may then be compared with the ordinary operators: greater than, less than, equal and their kin. In five-year-old words: a small question that hands back exactly one number — like one apple weighed, and done.' },
  ] },
  { kind: 'para', text: 'Membership first, on the seat’s oldest pinned witness. Chapter 2’s tuple calculus walked the two loans due 2026-03-02 — Ana’s Sahib and Cara’s Vastra. The same walk is the inner query here: which films are out on the second of March? The films, not the members. The question the outer query will ask is about fee rows, and fee rows carry film names. Run the inner select alone, the way the engine will, before the outer query exists.' },
  { kind: 'algorithm', title: 'The inner query alone — films out due 2026-03-02', lines: [
    { code: "select film", note: 'one column: the result is a list of film names, ready for a membership test' },
    { code: "from loan", note: 'the lending ledger: five rows' },
    { code: "where due = '2026-03-02';", note: 'two rows survive the date test — Ana’s Sahib and Cara’s Vastra' },
  ], note: 'Run alone, this is a complete query with its own result. Inside a nest, that result becomes the operand of the outer predicate.' },
  { kind: 'table', caption: 'The inner query’s result: the bag of films out due 2026-03-02 — two rows, one column.', head: ['film'], rows: [
    ['Sahib'],
    ['Vastra'],
  ] },
  { kind: 'para', text: 'The outer query now freezes that living result into its predicate with **in**: keep the fee rows whose film is a member of the set {Sahib, Vastra}. Read in as the algebra’s membership sign ∈ — the same relation the projection-to-set test priced in chapter 2. The nest below asks: which fines belong to discs that were out on the second of March?' },
  { kind: 'algorithm', title: 'The membership nest — fines for the discs out due 2026-03-02', lines: [
    { code: "select mid, film, amount", note: 'the outer query’s own select list: fee rows, whole' },
    { code: "from fee", note: 'the fines ledger: five rows enter the outer where' },
    { code: "where film in (select film", note: 'the nest opens: the inner select computes the due-03-02 film list' },
    { code: "from loan", note: 'the inner query’s own from-clause — a complete select, not a column name' },
    { code: "where due = '2026-03-02');", note: 'the inner where freezes the list to {Sahib, Vastra}; the outer test becomes film in (Sahib, Vastra)' },
  ], note: 'Evaluation starts inside: the inner select runs first, once. The outer predicate then filters the five fee rows against the frozen list.' },
  { kind: 'table', caption: 'The nest’s result: the fee rows whose film is in {Sahib, Vastra} — Ana’s 120, Cara’s 40 and Divya’s 0. Bala’s Ravan and Cara’s Ravan fail the membership test.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '120'],
    ['m3', 'Vastra', '40'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'para', text: 'Three honesty notes before the nest deepens. First, the inner query here is **uncorrelated** — it names loan’s columns only, never an outer row’s — so the engine computes it once, up front, and the outer predicate is an ordinary test against a fixed list. Second, the inner result is a **bag**, and in is indifferent. Had two loans due 03-02 named the same film, the list would carry the value twice, and the membership answer would not move a hair — belonging does not count. Third, the outer where still filters **rows** before any grouping. A nest may sit inside a grouped query’s where-clause or inside a having-clause — the machinery composes, and the pipeline from the first third simply gains one more computed operand.' },
  { kind: 'para', text: 'The negation is where the nest earns its algebra mirror. Which members have **no** fee row? The difference operator answered this in chapter 2 — member minus the projection of fee onto mid — and the survivor was pinned there as {m5}: Esha, the member the join keeps dropping. The nest spells the same subtraction with not in: keep the members whose mid is not in the ledger’s mid list.' },
  { kind: 'algorithm', title: 'The not-in nest — members with no fee row (the difference, written as a nest)', lines: [
    { code: "select name", note: 'the outer query reads the roster' },
    { code: "from member", note: 'five candidates enter the outer where' },
    { code: "where mid not in (select mid", note: 'the inner select builds the ledger’s mid list' },
    { code: "from fee);", note: 'the list is {m1, m2, m3, m4} — Cara’s two rows give m3, and m5 is absent from it' },
  ], note: 'not in is the algebra’s difference −: member − π mid(fee), the same subtraction chapter 2 pinned as {m5}.' },
  { kind: 'table', caption: 'The nest’s result: exactly one survivor — Esha, m5, the member who built no pair with the ledger and whom every join of this chapter has dropped.', head: ['name'], rows: [
    ['Esha'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The null trap — the one way not in lies', text: 'The subtraction reading has a precise failure corner: if the inner list ever contains a null, not in empties. For a candidate x, the test x not in (…, null) must confirm x differs from every listed value. But ‘x differs from null’ is unknown, never true. So no candidate can pass, and the whole answer comes back empty regardless of the data. The club’s ledger carries no null mids today. But one careless insert could plant one, and a query that ran for months would silently start returning nothing. This is the standard SQL semantics, it is a standing exam question, and the null-proof spelling of the same walk is not exists — met two paragraphs down.' },
  { kind: 'para', text: 'The existence nest inverts the machinery. Instead of computing a list and testing membership, the outer query **probes**: for each candidate row, run a small inner select that mentions that row, and keep the row if the inner select returns at least one result row. The idiom is **exists** — and the inner select’s mentioning of the outer row is what makes the nest **correlated**. The inner answer can differ per candidate, so there is no computing-it-once. The club asks its standing question: which members currently hold a loan out? The inner query will look for loan rows matching the candidate’s mid. To say ‘this candidate’s mid’ it needs a **correlation name** — the alias m for member, l for loan.' },
  { kind: 'algorithm', title: 'The correlated existence probe — members holding a loan', lines: [
    { code: "select name", note: 'the outer query reads the roster: five candidates' },
    { code: "from member m", note: 'the alias m names the outer row’s table for the inner query to reference' },
    { code: "where exists (select *", note: 'the star is the idiom: exists never reads the inner columns — it only asks, did any row survive?' },
    { code: "from loan l", note: 'the alias l names the lending ledger' },
    { code: "where l.mid = m.mid);", note: 'the correlation: the inner where tests each loan row against THIS candidate’s mid' },
  ], note: 'The probe runs once per member row: at least one matching loan row — keep the member; none — drop it. The select * is deliberate: existence, not content.' },
  { kind: 'table', caption: 'The probe’s result: the four borrowers — Ana (m1), Bala (m2), Cara (m3), Divya (m4). Esha (m5) probes dark: no loan row matches her mid.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
  ] },
  { kind: 'para', text: 'Watch the machinery, because exists and in answer this query with the same four names by different roads. The membership spelling would build the ledger’s mid list — {m1, m2, m3, m4}, Cara’s double collapsed or not, indifferent — and test each member against it. The existence spelling never builds the list. It walks the outer rows and, for each, walks the ledger **stopping at the first match**. One lit corridor is enough, and Cara’s two loans light the same corridor one way or another. Modern engines routinely rewrite one form into the other, so the practical difference is style. The semantic difference lives exactly in the null corner the warn box priced. The scalar census agrees with the corridor, as it must: count(distinct mid) over loan is 4 — Cara’s doubled mid collapses, the bag-versus-set honesty this book has priced at distinct since chapter 2’s projection collapsed five city values to three.' },
  { kind: 'para', text: 'The flip is **not exists**, and it is more than not — it is the quantifiers changing guard. exists asks ‘at least one row matches’ — the existential quantifier, chapter 2’s calculus census. not exists asks ‘no row matches’ — and ‘no row matches’ is ‘all rows fail’, the universal quantifier recovered by double negation. That recovery is why not exists is SQL’s universal quantifier of choice, and why the null corner is safe with it. A null in the inner table simply fails the match test like any other non-matching value, and the corridor stays honestly dark. On the club, the flip returns the one member the joins keep dropping.' },
  { kind: 'algorithm', title: 'The flipped probe — members holding no loan (not exists)', lines: [
    { code: "select name", note: 'the outer query reads the roster again' },
    { code: "from member m", note: 'five candidates, probed one by one' },
    { code: "where not exists (select *", note: 'the flip: keep the member when NO loan row matches' },
    { code: "from loan l", note: 'the same correlated inner query as the exists walk' },
    { code: "where l.mid = m.mid);", note: 'for Esha the inner select survives zero rows — the corridor is dark, and dark is what she needs' },
  ], note: 'not exists (…matching…) reads as the universal: all loan rows fail to match this member. The null-proof spelling of the not-in walk above.' },
  { kind: 'table', caption: 'The flipped probe’s result: exactly one survivor — Esha, m5, agreeing with the not-in nest and with chapter 2’s pinned difference {m5}.', head: ['name'], rows: [
    ['Esha'],
  ] },
  { kind: 'para', text: 'The scalar nest closes the third with the seat’s flagship witness. When an uncorrelated inner select is built to return **exactly one row of one column**, the nest behaves as a value. It may then be compared with the ordinary operators — greater than, less than, equal. The flagship asks the question that motivated the whole third: which fines sit above the club’s average fine? The threshold cannot be typed — it is computed — so the computation lives inside the comparison.' },
  { kind: 'algorithm', title: 'The scalar nest — fines above the club’s average fine', lines: [
    { code: "select film, amount", note: 'the outer query reads the ledger' },
    { code: "from fee", note: 'five rows face the comparison' },
    { code: "where amount > (select avg(amount)", note: 'the nest: the inner select must return one value — avg guarantees one row, one column' },
    { code: "from fee);", note: 'the inner walk: sum 510 over count 5 — the frozen threshold is 102' },
  ], note: 'Evaluation inside out: avg collapses the ledger to 102 first; the outer where then reads where amount > 102.' },
  { kind: 'table', caption: 'The nest’s result: two rows clear the 102 line — Ana’s Sahib fine at 120 and Bala’s Ravan fine at 260. Cara’s 40 and 90 and Divya’s 0 fall below; the surviving films are exactly {Ravan, Sahib}.', head: ['film', 'amount'], rows: [
    ['Sahib', '120'],
    ['Ravan', '260'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The one-value contract — the scalar nest’s load-bearing promise', text: 'The comparison operators demand a scalar, and the engine holds the nest to it: an inner select built for a comparison must return at most one row of one column. Two result rows — say a forgotten aggregate that leaks a whole column of values — is not a truncation or a polite first-row pick. It is a runtime refusal: the query fails. And the diagonal trap on exam papers: a nest that returns one row of MANY columns is equally refused, because no single value exists to compare against. The safe habits: exactly one aggregate function in the inner select list, exactly one column, and a where-clause (or the aggregate’s own grouping) that provably narrows the inner result to one row.' },
  { kind: 'example', title: 'Illustration 2. Nest the average, then price the survivors', steps: [
    'Take the inner query alone, the way the engine does: select avg(amount) from fee. The ledger’s five amounts are 120, 260, 40, 90, 0, and seat 3.3’s census pinned their sum at 510 and their count at 5.',
    'So, the threshold freezes at $510/5 = 102$. For the rest of the query, the outer predicate reads where amount > 102 — a plain row test against a constant.',
    'Now, walk the ledger row by row under the frozen predicate: Ana’s Sahib 120 clears it, Bala’s Ravan 260 clears it, Cara’s Vastra 40 fails, Cara’s Ravan 90 fails, Divya’s Sahib 0 fails.',
    'Check the survivors against the census the seat already owns: exactly two rows pass, and seat 3.3’s pinned maximum of 260 lives in exactly one of them — the nest located WHERE the extreme lives, which the flat max alone never said.',
    'Hence the pinned answer: the surviving films are {Ravan, Sahib} — 260 and 120, both above the 102 threshold — the algebra’s two-step assignment walk, folded into one statement.',
  ], answer: 'The inner avg is 102; the rows above it are exactly (Sahib, 120) and (Ravan, 260) — the film set {Ravan, Sahib}.' },
  { kind: 'figure', caption: 'The scalar nest, drawn: the inner select avg(amount) from fee computes 102 and pipes it down as the outer predicate’s threshold. The ledger’s five amounts stand as bars against the dashed 102 line — Ravan 260 and Sahib 120 clear it; Vastra 40, Ravan 90 and Sahib 0 fall below.', svg: db34SubqueryNestSvg() },
  { kind: 'para', text: 'Two shapes remain, and they are the ones the exam uses to separate the careful from the lucky. The quantified comparison — some and all — lets a row value face a whole inner column at once, with the quantifiers made literal. And the nest need not live in a predicate at all: a full select in the from-clause builds a relation that exists for one query’s duration. That is precisely how one aggregates over aggregates — the question the first third parked. The final third walks both, and closes the seat on the equivalence echo: every nest in it, without exception, is chapter 2’s algebra wearing a suit.' },
]

// part-db34-c.ts — CS RUN 55, seat 3.4 'Aggregation, Grouping and Subqueries', final third:
// SOME/ALL (the quantified comparison — the pinned empty-of->-all and the non-minimal
// some-set), the SUBQUERY IN FROM (the derived table — aggregate over aggregate, the
// parked 170), the craft close (the equivalence echo: every nest is ch.2's algebra in a
// suit; the GATE S9 + UGC NET Unit 4 line; the ch.4 doorstep named) — then the quiz
// (key [3, 4, 1, 2, 0]) and the exercises with the two solution figures.
// Registry: the builders db34HavingGateSvg and db34ExistsCorridorSvg are defined here
// and used by this file's exercise figures only. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9;
// pins-db3.txt PIN D. OUR OWN film-club world throughout; STUDY-NEVER-REPRODUCE absolute.

function db34HavingGateSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 300

  const card = (y: number, color: string, title: string, names: string): string =>
    `<rect x="16" y="${y}" width="250" height="60" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${color}" stroke-width="1.2"/>` +
    `<path d="M 16 ${y + 22} L 16 ${y + 8} Q 16 ${y} 24 ${y} L 258 ${y} Q 266 ${y} 266 ${y + 8} L 266 ${y + 22} Z" fill="${color}"/>` +
    `<text x="141" y="${y + 15}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    `<text x="141" y="${y + 44}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">${names}</text>`

  const lane = (c: number, passes: boolean, verdict: string, kept: boolean): string =>
    `<line x1="266" y1="${c}" x2="372" y2="${c}" stroke="#64748b" stroke-width="1.4"/>` +
    `<polygon points="372,${c - 4} 380,${c} 372,${c + 4}" fill="#64748b"/>` +
    `<rect x="380" y="${c - 15}" width="100" height="30" rx="8" fill="#2563eb"/>` +
    `<text x="430" y="${c + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">count ≥ 2 ?</text>` +
    `<line x1="480" y1="${c}" x2="552" y2="${c}" stroke="${passes ? '#059669' : '#dc2626'}" stroke-width="1.4"/>` +
    `<polygon points="552,${c - 4} 560,${c} 552,${c + 4}" fill="${passes ? '#059669' : '#dc2626'}"/>` +
    `<rect x="560" y="${c - 14}" width="204" height="28" rx="8" fill="${kept ? '#059669' : '#dc2626'}" fill-opacity="${kept ? 0.08 : 0.06}" stroke="${kept ? '#059669' : '#dc2626'}" stroke-width="1.2"${kept ? '' : ' stroke-dasharray="4 3"'}/>` +
    `<text x="572" y="${c + 4}" font-family="${font}" font-size="12" font-weight="600" fill="${kept ? '#059669' : '#dc2626'}">${verdict}</text>`

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The having gate. Three city piles arrive from the left: Pune with count star 2 (Ana and Cara, emerald header), Delhi with count star 2 (Bala and Esha, violet header), Nashik with count star 1 (Divya, amber header). Each pile faces a blue gate node reading count greater than or equal to 2. Pune and Delhi pass — emerald verdict chips read kept, Pune 2 and kept, Delhi 2. Nashik is refused — a dashed red-bordered chip reads refused, Nashik 1. The caption reads: the refusal is filtering, not error; the kept piles still cover 4 of the original 5 rows.">` +
    `<text x="390" y="24" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">having count(*) &gt;= 2 — the gate opens only for groups of two or more</text>` +
    card(36, '#059669', 'Pune — count(*) = 2', 'Ana · Cara') +
    card(116, '#7c3aed', 'Delhi — count(*) = 2', 'Bala · Esha') +
    card(196, '#d97706', 'Nashik — count(*) = 1', 'Divya') +
    lane(66, true, 'kept — Pune 2', true) +
    lane(146, true, 'kept — Delhi 2', true) +
    lane(226, false, 'refused — Nashik 1', false) +
    `<text x="390" y="284" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the refusal is filtering, not error — the kept piles still cover 4 of the original 5 rows</text>` +
    `</svg>`
  )
}

function db34ExistsCorridorSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 780
  const H = 320
  const members: [string, string][] = [
    ['m1', 'Ana'],
    ['m2', 'Bala'],
    ['m3', 'Cara'],
    ['m4', 'Divya'],
    ['m5', 'Esha'],
  ]
  const loans: [string, string, string][] = [
    ['m1', 'Sahib', '03-02'],
    ['m2', 'Ravan', '03-05'],
    ['m3', 'Vastra', '03-02'],
    ['m3', 'Ravan', '03-12'],
    ['m4', 'Sahib', '03-12'],
  ]
  const cy = (i: number) => 80 + i * 26 + 13

  const memberCells = members
    .map(
      (r, i) =>
        `<text x="40" y="${cy(i) + 4}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="86" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<circle cx="258" cy="${cy(i)}" r="3" fill="${i < 4 ? '#059669' : '#d97706'}"/>`,
    )
    .join('')

  const loanCells = loans
    .map(
      (r, i) =>
        `<text x="544" y="${cy(i) + 4}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="596" y="${cy(i) + 4}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="752" y="${cy(i) + 4}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`,
    )
    .join('')

  const corridor = (path: string): string =>
    `<path d="${path}" fill="none" stroke="#059669" stroke-width="1.6"/>`

  const panel = (x: number, w: number, title: string, heads: { t: string; x: number; a: 'middle' | 'start' | 'end' }[]): string =>
    `<path d="M ${x} 62 L ${x} 48 Q ${x} 40 ${x + 8} 40 L ${x + w - 8} 40 Q ${x + w} 40 ${x + w} 48 L ${x + w} 62 Z" fill="#2563eb"/>` +
    `<text x="${x + w / 2}" y="56" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    `<rect x="${x}" y="40" width="${w}" height="174" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    heads
      .map(
        (h) =>
          `<text x="${h.x}" y="76" text-anchor="${h.a}" font-family="${font}" font-size="12" fill="#64748b">${h.t}</text>`,
      )
      .join('') +
    Array.from({ length: 4 }, (_, i) => i + 1)
      .map(
        (i) =>
          `<line x1="${x + 10}" y1="${80 + i * 26}" x2="${x + w - 10}" y2="${80 + i * 26}" stroke="#94a3b8" stroke-width="1.0" stroke-opacity="0.6"/>`,
      )
      .join('')

  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The exists corridor. The member roster on the left — m1 Ana, m2 Bala, m3 Cara, m4 Divya, m5 Esha — probes the loan ledger on the right — m1 Sahib due 03-02, m2 Ravan due 03-05, m3 Vastra due 03-02, m3 Ravan due 03-12, m4 Sahib due 03-12. Four emerald corridors light: Ana to her Sahib loan, Bala to his Ravan loan, Cara to both her loan rows, Divya to her Sahib loan. Esha's dashed amber probe ends at a chip reading no loan row — her corridor stays dark. The captions read: one match is enough, so Cara's doubled loan counts once; not exists is the same walk with every verdict flipped; count distinct mid over loan counts the lit landings only, 4.">` +
    `<text x="390" y="26" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#7c3aed">exists (select * from loan l where l.mid = m.mid) — probe every member row</text>` +
    panel(16, 250, 'member — probe every row', [
      { t: 'mid', x: 40, a: 'middle' },
      { t: 'name', x: 86, a: 'start' },
    ]) +
    memberCells +
    panel(520, 244, 'loan — where corridors land', [
      { t: 'mid', x: 544, a: 'middle' },
      { t: 'film', x: 596, a: 'start' },
      { t: 'due', x: 752, a: 'end' },
    ]) +
    loanCells +
    corridor('M 266 93 C 340 93, 420 93, 514 93') +
    corridor('M 266 119 C 340 119, 420 119, 514 119') +
    corridor('M 266 145 C 340 145, 420 145, 514 145') +
    corridor('M 266 145 C 330 145, 400 171, 514 171') +
    corridor('M 266 171 C 340 171, 420 197, 514 197') +
    `<polygon points="506,89 514,93 506,97" fill="#059669"/>` +
    `<polygon points="506,115 514,119 506,123" fill="#059669"/>` +
    `<polygon points="506,141 514,145 506,149" fill="#059669"/>` +
    `<polygon points="506,167 514,171 506,175" fill="#059669"/>` +
    `<polygon points="506,193 514,197 506,201" fill="#059669"/>` +
    `<path d="M 266 197 L 286 197 L 286 219 L 326 219" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<rect x="332" y="207" width="120" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="392" y="222" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">no loan row</text>` +
    `<text x="390" y="254" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">four corridors light — one match is enough, so Cara’s doubled loan counts once</text>` +
    `<text x="390" y="274" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">Esha’s probe finds no row and stays dark; not exists is the same walk with every verdict flipped</text>` +
    `<text x="390" y="294" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#059669">count(distinct mid) over loan counts the lit landings only: 4 — the collapse the bag honesty prices at distinct</text>` +
    `</svg>`
  )
}

export const blocks34c: Block[] = [
  { kind: 'heading', text: 'SOME and ALL: the Quantified Comparison' },
  { kind: 'para', text: 'Until now, every comparison has faced one value against one value — an amount against the scalar the nest produced. The **quantified comparison** lets a row value face an entire inner column at once. v greater than **all** (S) requires v to beat **every** value of the inner set S — the universal reading. v greater than **some** (S) requires v to beat **at least one** value of S — the existential reading. The keyword **any** is some’s twin: spelled differently, meaning the same thing, so the exam’s some-versus-any distractors are noise by definition. Chapter 2’s calculus census priced exactly these two quantifiers — ∃ at least one, ∀ every one — and the quantified comparison is where SQL makes them literal syntax, hung on an ordinary comparison operator.' },
  { kind: 'para', text: 'The discipline is pinned, and it is the most surprising pair of answers in the seat. The ledger’s amounts are {0, 40, 90, 120, 260}. Test greater-than-all against them. The best candidate is the maximum 260. But 260 must beat **every** value of the set — including 260 itself, and $260 > 260$ is false. So the greater-than-all query returns **no rows**: not the maximum, nothing. The list contains the very value any candidate would have to beat, because the inner select read the same table the outer query scans. Now test greater-than-some: beat at least one value — the minimum 0 will do. So the answer is every amount above zero: 120, 260, 40, 90, the four nonzero rows. **All is harder than it looks, because the list contains itself; some is easier, because one victim suffices.**' },
  { kind: 'algorithm', title: 'The universal test — fines greater than every fine (including their own kin)', lines: [
    { code: 'select film, amount', note: 'the outer query scans the ledger' },
    { code: 'from fee', note: 'five rows face the universal test' },
    { code: 'where amount > all (select amount', note: 'the quantified nest: the inner column is the ledger’s own amounts' },
    { code: 'from fee);', note: 'every candidate must beat 260 too — and 260 is itself a ledger value, so nothing passes' },
  ], note: 'The result is empty — honest emptiness, the algebra’s ∅: no row is strictly greater than every row of a set it belongs to.' },
  { kind: 'table', caption: 'The result of the greater-than-all test: no rows at all — the empty relation. The maximum 260 fails its own test, since 260 > 260 is false; emptiness here is the correct answer, not an error.', head: ['film', 'amount'], rows: [] },
  { kind: 'algorithm', title: 'The existential test — fines greater than at least one fine', lines: [
    { code: 'select film, amount', note: 'the outer query scans the ledger again' },
    { code: 'from fee', note: 'the same five rows face the existential test' },
    { code: 'where amount > some (select amount', note: 'beat at least one inner value — the minimum 0 is the softest target' },
    { code: 'from fee);', note: 'every nonzero amount beats 0; the zero row itself fails, since 0 > 0 is false' },
  ], note: 'The result is the non-minimal set: the four nonzero amounts — the some-reading needs only one victim in the inner column.' },
  { kind: 'table', caption: 'The result of the greater-than-some test: the four nonzero amounts — Sahib 120, Ravan 260, Vastra 40, Ravan 90. Divya’s zero row fails: 0 beats nothing in a set containing 0.', head: ['film', 'amount'], rows: [
    ['Sahib', '120'],
    ['Ravan', '260'],
    ['Vastra', '40'],
    ['Ravan', '90'],
  ] },
  { kind: 'para', text: 'The quantified forms are also the nest’s great rewriters, and the exam mines the equivalences hard. Membership is a special case. v **in** S says exactly v **= some** S — equal to at least one value. v **not in** S says exactly v **<> all** S — different from every value. So every membership nest can be recast as a quantified comparison and back, and a paper question that hides one spelling inside the other collapses the moment you see the rewrite. Keep the two readings straight by the quantifier they carry: some is ∃ — one hit suffices; all is ∀ — every value must fall.' },
  { kind: 'para', text: 'The null corner of the quantified comparison deserves one honest sentence, because the exam keeps it dark on purpose: a null inside the inner set poisons the universal test. If S contains a null, then v greater than all (S) demands v greater than null — which is unknown, never true. So the all-test can no longer return true for any candidate, whatever the known values say. The some-test only weakens: a null comparison can leave an answer unknown where a clean false would have decided it. This is the same lesson the not-in trap taught — negations and universals are where null semantics bite — and the standing remedy is unchanged: when existence is the question, spell it exists and not exists, the null-proof pair.' },

  { kind: 'heading', text: 'The Subquery in FROM: Aggregate over Aggregate' },
  { kind: 'para', text: 'A nest need not live in a predicate at all. A complete select may stand in the from-clause, exactly where a table name would stand. The engine computes the inner select first, and the outer query reads its result **as if it were a stored relation**. That result is the **derived table** — a relation that exists for the duration of one query and vanishes when the query ends. Think of it as a table you bake fresh for one meal; when the meal is over, it is gone. The as-clause gives it a name the outer query’s clauses can use; without a name, the outer clauses would have nothing to call. Nothing new is being stored — the pipe from the first third, run as a nest, is simply being handed to another query as its raw material.' },
  { kind: 'para', text: 'The question the first third parked now returns with its machinery visible: what is the **average of the per-city debts**? The join-then-group pipe produces the three piles — Pune 250, Delhi 260, Nashik 0 — and there the pipe must stop. The standard refuses to nest one aggregate function inside another at the same select level: avg over sum has no single-pass reading, and the engine will not guess one. The derived table is the honest escape. Make the grouped result a **relation** — city_totals — and relations, unlike aggregates, can be filtered, grouped, joined and aggregated again. The nest in from is how SQL asks a question about the output of another question.' },
  { kind: 'algorithm', title: 'The derived table — the average of the per-city debts', lines: [
    { code: 'select avg(city_total) as city_average', note: 'the outer aggregate runs over the derived relation, not over fee' },
    { code: 'from (select city, sum(amount) as city_total', note: 'the nest opens in the from-clause: the inner select is the join-then-group pipe' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'five pairs form; Esha’s row drops, as it has all through this seat' },
    { code: 'group by city)', note: 'the inner select closes: three piles — Pune 250, Delhi 260, Nashik 0' },
    { code: 'as city_totals;', note: 'the as-clause names the derived table so the outer from-clause can read it' },
  ], note: 'Evaluate the innermost parenthesis first — the pipe — then aggregate over its three rows. The alias city_total names the inner sum so the outer avg has a column to read.' },
  { kind: 'table', caption: 'The derived table city_totals, as the inner select computes it: the three per-city piles, one row each, still conserving the ledger’s 510.', head: ['city', 'city_total'], rows: [
    ['Pune', '250'],
    ['Delhi', '260'],
    ['Nashik', '0'],
  ] },
  { kind: 'equation', latex: '\\frac{510}{3} = 170', note: 'the outer avg over city_totals: the three piles 250, 260 and 0 collapse into one number — the average city debt, pinned at 170' },
  { kind: 'para', text: 'Notice what the derived table did and did not change. It did not change the arithmetic’s honesty — city_totals still sums to $250 + 260 + 0 = 510$, conservation riding through the nest as it rode the pipe. It changed the **denominator**. The ledger’s own average divides 510 by five fines and reads 102. The derived table’s average divides the same 510 by three cities and reads 170. Averaging averages is not averaging rows, and the two pinned numbers — 102 and 170 — are different, correct answers to different questions. That near-miss is the exam’s favorite trap on this material, and the derived table is what makes the second question askable at all.' },
  { kind: 'para', text: 'SQL also sells a reusable spelling of the same walk. The with-clause names a subquery once — **with** city_totals **as** (select city, sum(amount) … group by city) — and lets the main query use the name as often as desired, exactly as the derived table did, without re-typing the pipe. The with-name is local to its one statement: it exists for that query alone and disappears with it. Making such a named query **permanent** — stored once as its defining query, its rows materialized on demand for every future statement — is the view, seat 3.5’s opening subject: the same nesting idea, granted a life beyond the statement. The craft habit carries across unchanged. Evaluate the innermost parenthesis first. Treat the derived relation as first-class — filter it, group it, join it. And audit with conservation at every level.' },
  { kind: 'callout', tone: 'exam', title: 'The seat’s GATE close — the S9 line, served in full', text: 'The GATE CSE Section 9 database line names SQL query writing and nested subqueries as standing topics, and UGC NET’s Unit 4 asks the same walks with the same traps. This seat has now walked the nest in every clause position it takes: in the where-clause — membership (in, not in), existence (exists, not exists), the scalar comparison, the quantified some/all — and in the from-clause, the derived table. The paper’s favorite traps are all pinned here. where filters rows while having filters groups. A null in the inner list empties a not-in answer. A scalar nest that leaks two rows is refused, not truncated. Greater-than-all over a set containing the maximum is honestly empty. Averaging averages divides by piles, not rows. The rewrite habit — in as = some, not in as <> all — turns a nest question into a quantifier question in one line.' },
  { kind: 'para', text: 'Stand back, and the whole seat reads as chapter 2’s algebra wearing a suit. The membership nest is ∈. The not-in nest is the difference operator, with Esha pinned as its survivor in both chapters — the same {m5} walking out of the set in a new grammar. The correlated exists is the join’s existence probe: it keeps the left side’s rows without the duplication Cara’s doubled loan would bring into a join, which is why the corridor census and count(distinct mid) agree at 4. The scalar nest is the assignment walk folded — ρ’s temporary relation and σ’s test fused into one statement. Some and all are ∃ and ∀ made syntax. The derived table is the assignment’s temp inlined into the from-clause. Lesson 2.3’s declarative calculus said the same things in set-builder dress. Nothing in this seat is new mathematics — it is the algebra, spoken to an engine, on the same five pinned tuples the whole chapter runs on.' },
  { kind: 'para', text: 'One boundary marks the end of the seat, as it marks the end of the chapter’s query half. Everything here — the groups, the gates, the nests — ran against a schema that already existed. member, loan, fee and screening were declared before any of these queries could run, and the queries were only as honest as that declaration. Who decides the tables, the columns, the keys, the constraints a whole query arsenal stands on? That is design, and it is the named doorstep: chapter 4’s entity-relationship craft, the subject of declaring schemas that deserve the queries this chapter has taught. The doorstep stays shut until the book reaches it. The queries above close their business on the club year 2026 exactly as pinned, and the quiz and exercises below let you close yours.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'select city, count(*) from member group by city runs on the pinned roster. What comes back, and under which discipline?', options: [
      'One row carrying the single count 5, because count(*) ate the whole table in one gulp.',
      'Five rows, one per member, each carrying that member’s city.',
      'An error — count(*) cannot appear in the same select list as a plain column.',
      'Three rows — Pune 2, Delhi 2, Nashik 1 — the group-then-count discipline: sort by city first, then count each box.',
      'Three rows — Pune 2, Nashik 2, Delhi 1 — count-then-group deals the piles in scan order.',
    ], answer: 2, explain: 'The splitter makes one box per distinct city value. Pune holds Ana and Cara, Delhi holds Bala and Esha, Nashik holds Divya. Then count(*) tallies each box: 2, 2, 1, conserving the five input rows ($2 + 2 + 1 = 5$). Option 0 is seat 3.3’s ungrouped scalar aggregate — it would need the group by clause removed entirely. Option 1 is the raw roster: no group by means no collapse to one row per box. Option 2 invents a rejection — the mixed-column rule refuses a column that is neither grouped nor aggregated, and city is grouped here, so the query is legal. Option 4 misdeals the boxes — Nashik holds exactly one member, Divya — and count-then-group is precisely the forbidden order, not a reordering of results.' },
    { q: 'The treasurer wants the cities whose member count is at least two — the test count(*) >= 2. Which clause carries the test, and why? Think: at which stage does a count even exist?', options: [
      'where — because city is a column, and where is the clause that filters.',
      'the select list — compute the count there and let the reader filter it by eye.',
      'group by — the clause that forms the groups also filters them.',
      'from — a join condition can drop the single-member city before anything else runs.',
      'having — the test speaks an aggregate, and aggregates exist only after group by has formed the piles, which is exactly the stage where having runs.',
    ], answer: 0, explain: 'count(*) >= 2 is a fact about a whole pile, and piles do not exist until group by partitions the rows. having is the filter that runs after that stage, and it is the one clause outside the select list allowed to speak an aggregate. Option 0 is the standing trap: at row-filter time no count exists, and an engine refuses a where-clause that names an aggregate. Option 1 changes the job — the select list computes and displays values; it filters nothing. Option 2 assigns group by two roles; it partitions and never predicates. Option 3 is not even wrong in the right direction: member has no join partner here, and no condition on single rows can know how many rows share a city — that knowledge is born only in the grouping stage.' },
    { q: 'select name from member where mid not in (select mid from fee) runs on the pinned world. What comes back?', options: [
      'Ana and Cara — the Pune pair, because Pune’s fines are the heaviest.',
      'Esha — m5, the one member whose mid is absent from the ledger’s mid list; the algebra’s difference written as a nest.',
      'All five members — not in cannot refuse a member who exists.',
      'No rows — a not-in test against a five-row inner list is always empty.',
      'Divya — her fee row’s amount is 0, which reads as owing nothing.',
    ], answer: 3, explain: 'The inner select lists the ledger’s mids — {m1, m2, m3, m4}. The outer test keeps exactly the members absent from that list: Esha alone — the same survivor chapter 2 pinned for the algebra difference, and this seat re-pinned for both not in and not exists. Option 0 answers a city question the predicate never asked — Pune-ness appears nowhere in the test. Option 2 forgets that not in is a test: four of the five mids are in the list and fail it. Option 3 describes the null-trap behavior, which fires only when the inner list carries a null — the pinned ledger carries none. Option 4 confuses amount 0 with absence: Divya has a fee row, her mid is in the list, and the amount’s value never enters a membership test.' },
    { q: 'select film, amount from fee where amount > (select avg(amount) from fee) runs on the pinned ledger. What does the engine return?', options: [
      'All five rows — every fine contributed to the average, so every row clears it.',
      'One row — Ravan at 260, because only the maximum can exceed an average.',
      'Exactly two rows — (Sahib, 120) and (Ravan, 260): the inner avg freezes to 102, and 120 and 260 are the only amounts above it.',
      'Exactly two rows — (Ravan, 260) and (Ravan, 90), because Ravan is the most-fined film and both its rows clear the bar.',
      'No rows — 102 is the largest amount in the ledger, so nothing is strictly greater.',
    ], answer: 4, explain: 'The inner select collapses the ledger to one value — 510 over 5 is 102 — so the outer predicate reads amount > 102. The amounts 120 and 260 clear it; 40, 90 and 0 fail. That leaves Ana’s Sahib row and Bala’s Ravan row: the pinned survivor set {Ravan, Sahib}. Option 0 reverses the test — contributing to an average does not clear it, and half the ledger must sit below by construction. Option 1 undercounts: an average of 102 sits far below the maximum 260, and Ana’s 120 clears it too. Option 3 grabs the wrong rows for the wrong reason — Cara’s Ravan fine is 90, below the threshold. Option 4 swaps the threshold for the maximum: 102 is the average, and 260 is strictly greater than it.' },
    { q: 'The ledger’s amounts are {0, 40, 90, 120, 260}. The test amount > all (select amount from fee) — what does it return, and what does the all actually require?', options: [
      'No rows — all requires beating every value including 260, and 260 > 260 is false, so even the maximum fails its own test.',
      'The Ravan row at 260 — the maximum beats every other value in the list.',
      'The four nonzero amounts — each of them beats the 0 that is also in the list.',
      'All five rows — every amount beats at least one value in the list.',
      'A syntax error — all cannot follow a greater-than operator.',
    ], answer: 4, explain: 'The all reading is universal: greater than all (S) means beating every value of S, and S here contains 260 itself. So the best candidate, 260, fails at $260 > 260$, and the answer is honestly empty. Option 1 forgets the self-comparison: the maximum belongs to the very list it would have to beat. Option 2 states the some answer, not the all answer — beating one value is the existential reading. Option 3 generalizes the some reading wrongly, and it fails even as some: the zero row beats nothing in a set containing 0. Option 4 invents a grammar rule: the quantified comparison is exactly where some and all are written to live — greater-than-all is standard, legal and empty here.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'By hand, run select city, count(*) from member group by city on the pinned roster: name the boxes, tally each, and audit the tally with conservation.', solution: [
        'Take the splitter’s input first: all five member rows. No where-clause filters anything, so the boxes must account for 5 rows in the end.',
        'So, deal each row by its city value: Ana (m1, Pune) opens box Pune and Cara (m3, Pune) joins it; Bala (m2, Delhi) opens box Delhi and Esha (m5, Delhi) joins it; Divya (m4, Nashik) opens box Nashik alone.',
        'Now, tally each box with count(*): Pune 2, Delhi 2, Nashik 1 — one result row per box, and no row for any city that never appeared.',
        'Check conservation: $2 + 2 + 1 = 5$, exactly the cardinality that entered the splitter — no member lost, none counted twice.',
        'Hence the result: Pune 2, Delhi 2, Nashik 1. And had the club held no Nashik member at all, no pile and no row would exist — grouping reports only the classes that are present, never a polite zero.',
      ], answer: 'city → count(*): Pune 2, Delhi 2, Nashik 1 — three piles, conserved at 2 + 2 + 1 = 5.' },
      { q: 'Build the per-city debt by hand: join member to fee on member.mid = fee.mid, group by city, sum(amount) — and say precisely why Delhi’s number owes nothing to Esha while Nashik’s 0 still appears.', solution: [
        'Take the join first: fee’s mid list reads m1, m2, m3, m3, m4. So five pairs form — Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0 — and Esha (m5) builds no pair and drops.',
        'So, the splitter deals the five pairs by city: Pune receives Ana’s 120, Cara’s 40 and Cara’s 90; Delhi receives Bala’s 260; Nashik receives Divya’s 0.',
        'Now, sum each pile: $120 + 40 + 90 = 250$ for Pune; 260 for Delhi, Bala alone; 0 for Nashik — a real pile whose single row carries amount 0.',
        'Check the two absences separately: Nashik’s 0 is a group that sums to zero, because Divya’s row exists and joined; Esha is absent outright — no pair, no pile, no row — and a written order by city would list Delhi 260, Nashik 0, Pune 250.',
        'Check conservation too: $250 + 260 + 0 = 510$, the ledger’s whole pinned sum — the join lost Esha’s nothing and nothing else.',
        'Hence the per-city debt: Pune 250, Delhi 260, Nashik 0 — with Esha missing from the table entirely, a fact the not-exists spelling of the next set can name.',
      ], answer: 'city → sum(amount): Pune 250, Delhi 260, Nashik 0 — Esha absent for want of a pair; Nashik present with an honest zero.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Which cities have more than one member? Run the grouped query with the having gate — group by city having count(*) >= 2 — and narrate each pile’s verdict at the gate.', solution: [
        'Take the grouping stage first: the head-count piles form exactly as always — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), Nashik 1 (Divya). There is no where-clause, since no row-level test was needed.',
        'So, the gate applies having count(*) >= 2 to each pile in turn: the test speaks an aggregate, so it runs after grouping — the stage where piles exist and counts are computed facts.',
        'Now, read the verdicts: Pune’s 2 passes, Delhi’s 2 passes, Nashik’s 1 is refused — refused meaning filtered, not errored; the query ran to completion over all three piles.',
        'Check the survivors’ conservation: the kept piles cover $2 + 2 = 4$ of the original 5 rows — exactly one row dropped, with the refused singleton, as the gate diagram shows.',
        'Hence the answer: {Delhi, Pune} — the two cities whose piles carry two or more members, Nashik’s group of 1 dying at the gate it could never open.',
      ], answer: 'The cities with more than one member: Delhi and Pune — Nashik’s group of 1 refused at the having gate.', figures: [
        { caption: 'The having gate: the three city piles face the test count(*) ≥ 2 — Pune and Delhi pass (kept, emerald), and Nashik’s pile of 1 is refused (dashed, warning): filtering after the groups form, not an error.', svg: db34HavingGateSvg() },
      ] },
      { q: 'The borrowers census: walk the correlated probe exists (select * from loan l where l.mid = m.mid) over the five members; then give the not-exists answer and the scalar count that must agree with both.', solution: [
        'Take the probe’s contract first: for each member row m, the inner select asks whether at least one loan row l has l.mid = m.mid — existence only; the star is never read.',
        'So, probe the roster: Ana’s m1 lights loan row (m1, Sahib, 03-02); Bala’s m2 lights (m2, Ravan, 03-05); Cara’s m3 lights two rows — (m3, Vastra, 03-02) and (m3, Ravan, 03-12) — and one lit corridor is enough, so she counts once; Divya’s m4 lights (m4, Sahib, 03-12).',
        'Now, probe Esha: her m5 matches no loan row — the corridor stays dark, and exists drops her.',
        'Check the census from the ledger side: count(distinct mid) over loan is 4 — Cara’s doubled mid collapses — agreeing with the corridor exactly; and the flipped walk, not exists, returns exactly Esha, the dark corridor’s owner.',
        'Hence the borrowers: {Ana, Bala, Cara, Divya} — four names — and the non-borrower: {Esha}; the two answers partition the roster, $4 + 1 = 5$.', 
      ], answer: 'exists → Ana, Bala, Cara, Divya (4 borrowers); not exists → Esha; count(distinct mid) over loan = 4 agrees with both.', figures: [
        { caption: 'The exists corridor: each member row probes loan for a matching mid — four corridors light (emerald), with Cara’s doubled loan lighting one corridor; Esha’s dashed probe finds no row and stays dark (amber) — not exists is the same walk with every verdict flipped.', svg: db34ExistsCorridorSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Price the above-average fines by hand: compute the inner avg, freeze the outer predicate, walk the ledger, and reconcile the survivors with seat 3.3’s census (sum 510, count 5, max 260).', solution: [
        'Take the inner query alone, the way the engine does: select avg(amount) from fee. The amounts are 120, 260, 40, 90, 0, with the pinned sum 510 and the pinned count 5.',
        'So, the threshold freezes at $510/5 = 102$, and the outer query now reads where amount > 102 — a plain row test against a computed constant.',
        'Now, walk the five rows under the frozen predicate: Ana’s Sahib 120 clears it; Bala’s Ravan 260 clears it; Cara’s Vastra 40 fails; Cara’s Ravan 90 fails; Divya’s Sahib 0 fails.',
        'Check the reconciliation: two survivors — (Sahib, 120) and (Ravan, 260) — and the pinned maximum of 260 lives in exactly one of them, so the nest located where the extreme sits; the surviving films are {Ravan, Sahib}.',
        'Hence the answer: the rows (Sahib, 120) and (Ravan, 260), both above the frozen 102 line — the algebra’s assignment-then-select walk folded into one statement.',
      ], answer: 'The survivors: (Sahib, 120) and (Ravan, 260) — the film set {Ravan, Sahib}, both amounts above the frozen threshold 102.' },
      { q: 'The average of the per-city debts: build the derived table (select city, sum(amount) … group by city) in the from-clause, average it — and explain why the answer is not the ledger’s 102.', solution: [
        'Take the inner select first: the join-then-group pipe of the first third — member join fee on member.mid = fee.mid, grouped by city — yields the three piles Pune 250, Delhi 260, Nashik 0.',
        'So, the derived table city_totals holds exactly those three rows, a relation for the duration of one query, named by its as-clause; its rows still conserve the ledger: $250 + 260 + 0 = 510$.', 
        'Now, the outer select aggregates over the derived relation: avg(city_total) reads the three piles and computes $(250 + 260 + 0)/3 = 510/3 = 170$ — an aggregate over an aggregate, which no single select level can write.',
        'Check the near-miss that gives the question its bite: the ledger’s own average is $510/5 = 102$ — the same 510 over a different count. Averaging averages is not averaging rows: 102 divides by five fines, 170 by three cities.',
        'Hence the answer: 170 — the average per-city debt — the derived table’s whole point, and the reason SQL allows a nest in the from-clause at all.',
      ], answer: 'The average per-city debt is 170 (= 510/3) — not the ledger’s 102 (= 510/5): averaging the three piles divides by three cities, not five fines.' },
    ] },
  ] },
]


const lesson34: Lesson = {
  id: 'db-aggregation-grouping-subqueries',
  number: '3.4',
  title: 'Aggregation, Grouping and Subqueries',
  concepts: [
          'Group by: the group-then-count discipline',
          'The join-then-group pipe and the having gate',
          'The nest: in, not in, exists, not exists, the scalar subquery',
          'Some and all: the quantifier discipline',
          'Derived tables and the with clause',
  ],
  objectives: [
          'Run group-by censuses on the club: per-city counts and per-city sums',
          'Price the where-versus-having order on the six-stage pipeline',
          'Walk the nested subqueries: membership, difference, existence, the scalar compare',
          'Apply some and all to the fee ledger with the empty-set honesty',
          'Build the derived table: the average city fee 170 against the 102-per-row decoy',
  ],
  prerequisites: ['db-function-census'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks34a,
    ...blocks34b,
    ...blocks34c,
  ],
}
function db35ViewPlateSvg(): string {
  const W = 880
  const H = 320
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The view plate: the member table with its five rows sits behind, the pune_members view is a two-row window cut in front showing only Ana and Cara, and the stored query select mid, name from member where city equals Pune is written on the window frame">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the view is a window, not a copy — member behind, pune_members in front</text>`
  // member table (behind)
  s += `<rect x="60" y="60" width="330" height="210" fill="#94a3b8" opacity="0.18"/>`
  s += `<rect x="60" y="60" width="330" height="206" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="60" y="60" width="330" height="24" fill="#2563eb"/>`
  s += `<text x="225" y="77" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">member — the base table, 5 rows</text>`
  const members: Array<[string, string, string, boolean]> = [
    ['m1', 'Ana', 'Pune', true],
    ['m2', 'Bala', 'Delhi', false],
    ['m3', 'Cara', 'Pune', true],
    ['m4', 'Divya', 'Nashik', false],
    ['m5', 'Esha', 'Delhi', false],
  ]
  members.forEach((r, i) => {
    const y = 88 + i * 34
    if (r[3]) s += `<rect x="62" y="${y - 1}" width="326" height="33" fill="#2563eb" opacity="0.14"/>`
    s += `<text x="80" y="${y + 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  // the window (view, in front)
  s += `<rect x="470" y="96" width="360" height="120" fill="#ffffff" stroke="#059669" stroke-width="2.5"/>`
  s += `<rect x="470" y="96" width="360" height="24" fill="#059669"/>`
  s += `<text x="650" y="113" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">pune_members — the window, 2 rows</text>`
  s += `<text x="590" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">m1   Ana   Pune</text>`
  s += `<text x="590" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#1e293b">m3   Cara   Pune</text>`
  s += `<text x="650" y="204" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle" font-weight="bold">materializes on demand — stored once as the query</text>`
  // frame annotation
  s += `<rect x="470" y="230" width="360" height="40" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`
  s += `<text x="650" y="246" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">on the frame, the whole definition:</text>`
  s += `<text x="650" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#7c3aed" text-anchor="middle" font-weight="bold">create view pune_members as select mid, name from member where city = 'Pune'</text>`
  s += `<text x="${W / 2}" y="${H - 18}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the highlighted two member rows are exactly the window's contents — nothing is copied, the query is the storage</text>`
  s += '</svg>'
  return s
}

export const blocks35a: Block[] = [
  { kind: 'heading', text: 'Three promises over one table' },
  {
    kind: 'para',
    text: 'Seat 3.2 ended the club’s paperwork with a declaration: every column typed, every key named, every reference enforced. But a declared table is not the whole story. Real databases layer three more promises over it, and this seat walks all three on the same film club. Meet the three at home first, before any jargon. A window shows you only part of the room — the sofa side, never the kitchen. House rules hang on the fridge, and nobody in the house may break them. Your diary carries a little lock, so only you may read or write it. Now give each scene its database name. The **view** is the window: a stored query worn as a table — a window cut into an existing relation, showing a narrowed world to whoever looks through it. The **constraint** is the house rule: a promise the engine keeps — about nulls, keys, references, uniqueness, ranges — that no write may break. The **authorization** is the diary lock: a promise about people. Who may select, insert, update or delete? It is written as grants the engine enforces on every session.',
  },
  {
    kind: 'para',
    text: 'The three share one architecture. They differ only in direction. All of them sit BETWEEN you and the base table, narrowing what passes through. The view narrows what you SEE: a club clerk looking through pune_members cannot even name the Delhi members, because the window shows none of them. The constraint narrows what you may WRITE: no loan row may borrow for a member who does not exist, whatever the application intended. The privilege narrows what you may TOUCH: a grant of select-only means every insert, however innocent, is refused before it reaches any table. Chapter 1’s three-level architecture priced this layering already. The external level is exactly this seat’s view. The schema level is the declared table beneath. And the engine sits between the two, keeping every promise at once.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'View, constraint, privilege',
    text: 'A **view** is a relation defined by a query — create view v as select … — stored as the DEFINITION, materialized on demand. A **constraint** is a rule the engine enforces on every write: the five families are not null, primary key, foreign key, unique and check. A **privilege** is a permission carried by a user or role: select, insert, update, delete — granted with grant, withdrawn with revoke. In five-year-old words: a view is a window that shows only part of the room, and the glass itself is a saved question. A constraint is a house rule on the fridge — even you must keep it. A privilege is the little lock on your diary — it says who may read, and who may write. The view narrows what you see; the constraint narrows what you may write; the privilege narrows what you may touch.',
  },
  { kind: 'heading', text: 'The view: a stored query worn as a table' },
  {
    kind: 'para',
    text: 'The club’s clerk works at the front desk. They should see the Pune crowd — their own counter’s members — without the national roster. One line of DDL builds the window: create view pune_members as select mid, name from member where city = "Pune". Nothing moves at create time. No rows are computed. No copy is taken. Nothing but the DEFINITION — the query text itself — enters the catalog. The moment someone queries the view, the engine runs the stored query against the live base table and hands back the result: two rows, (m1, Ana) and (m3, Cara), the club’s Pune pair. Tomorrow, when Farid of Pune joins under m6, the same view hands back three. The window always shows what the base table currently holds, because the window IS the query.',
  },
  {
    kind: 'para',
    text: 'This is the virtual-relation honesty. It reprices ch.1’s architecture in one sentence: the view is the external level made concrete — a relation shaped for one audience, stored once as its defining query, materialized fresh on every use. The exam turns the honesty into a standing trap by asking where the view’s rows live. The pinned answer is: NOWHERE. Two rows materialize on demand and evaporate after. The only stored thing is the definition. Views cost one catalog entry and buy three distinct goods. Simplicity: the clerk queries pune_members, never re-typing the where clause. Stability: the base table may grow, and the window’s shape holds. And security — the classic use: a salary-free view of an employee table shows org charts without compensation, and a pune_members view shows the front desk its own members and nothing else. The full roster stays behind the frame.',
  },
  {
    kind: 'figure',
    caption:
      'The view plate: the member base table sits behind with its five rows, the Pune pair highlighted. In front, the pune_members window shows exactly those two rows — (m1, Ana) and (m3, Cara). The stored query is written on the frame. Nothing is copied: the window’s contents materialize on demand from the live base table.',
    svg: db35ViewPlateSvg(),
  },
  {
    kind: 'para',
    text: 'One honesty the exam drills, and the club can price immediately: updating THROUGH a view is restricted. Try insert into pune_members values ("m6", "Farid"). It names a view that shows only mid and name — where would city come from? The engine either refuses the insert outright, or — in updatable views — it inserts a row whose unseen column goes null. That is a member of no city, invisible through the very window it arrived through. SQL restricts view updates to the cases where the mapping is one-to-one. The club’s rule of thumb follows: read through windows freely, write through the base table. The transactions echo waits at the seat’s end; the constraint census comes first.',
  },

  { kind: 'heading', text: 'The catalog itself: the meta-view' },
  {
    kind: 'para',
    text: 'There is a view behind every view. The CATALOG — the database’s own dictionary of what exists — is exposed to queries as a family of system views, and the SQL standard names the family information_schema. The club can ask the database what the database knows. select table_name from information_schema.tables walks the declared tables: member, loan, fee, screening — and the catalog’s own entries. select column_name, data_type from information_schema.columns where table_name = "member" returns the type census seat 3.2 declared — mid varchar, name varchar, city varchar. The meta-view is a view in exactly this seat’s sense — a stored query over the catalog’s base data. Its existence closes a loop the DDL opened: every create, alter and drop this book has walked is a catalog edit, and the catalog edits are themselves queryable. The privilege system prices it too. information_schema shows each session only what that session is entitled to see — the meta-view narrows like every other window.',
  },
  {
    kind: 'para',
    text: 'One contrast completes the view’s story, and the exam names it without drilling it: the MATERIALIZED view. Standard SQL’s view is virtual — stored as the definition, recomputed on demand — and the club’s pune_members is exactly that. Some engines offer the materialized cousin. There, the query RESULT is stored as real rows, refreshed when the base tables change or on a schedule. The trade is read speed against freshness. A materialized view answers instantly from storage and lies until refreshed. A virtual view recomputes and never lies, but pays the query cost on every read. The GATE’s sets live on the virtual side — the definition-only storage is the pinned honesty — with the materialized cousin named as the escape hatch for aggregates too heavy to recompute. You pay for speed with truth, or for truth with speed — you choose per window. The club stays virtual: two rows recompute for free.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Walk the materialization, query by query.',
    steps: [
      'Take the morning query: the clerk runs select name from pune_members. The engine finds the view in the catalog and reads its stored definition. Then it rewrites the query as select name from (select mid, name from member where city = "Pune").',
      'So the base table answers. The where gate passes city = Pune — Ana (m1) and Cara (m3). Two rows materialize, and the clerk sees them.',
      'Now Farid joins: insert into member values ("m6", "Farid", "Pune") — the BASE table grows to six rows.',
      'And the afternoon query re-runs the same stored definition against the grown base. Three rows now (Ana, Cara, Farid). The window showed two at breakfast and three at lunch, because the window is the query and the query runs fresh.',
      'Hence the pinned honesty in one walk: the view stored its definition once and materialized 2, then 3. Nothing was copied at create time, and nothing went stale.',
    ],
    answer: 'the definition runs fresh per query: 2 rows before Farid, 3 after — the view never stored rows',
  },
  {
    kind: 'para',
    text: 'The mechanics generalize to every window this seat and the exercises build. A view on a JOIN materializes by running the whole join per query — a wide window pays the join cost every time it is opened. That is the honest price of the virtual relation, and the reason engines offer the materialized cousin for heavy aggregates. A view with an order by sorts on demand. A view with an aggregation computes the groups on demand. None of it is cached unless the engine says so. And the GATE’s sets never leave this honesty: the view is the query, and the query is the definition, and the definition is all that storage holds.',
  },  {
    kind: 'para',
    text: 'The club’s view roster rounds out with the other windows the shelf will meet again: a fees_window (select mid, film, amount from fee where paid_on is null — the unpaid fines, seat 3.4’s aggregates over it), a loanings view joining member and loan for the front desk’s circulation list, and the catalog views of information_schema behind them all. Each one is the same animal. A definition in the catalog. A materialization on demand. A grant tree of its own. The GATE’s view questions never leave this shape: what does the window show? Who may look? And what happens to a write aimed through it? The club now carries four honest examples of every answer.',
  },
]
function db35PromiseRingSvg(): string {
  const W = 640
  const H = 400
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The promise triangle as three narrowing rings around one table: the outer privilege ring narrows what you may touch, the middle constraint ring narrows what you may write, the inner view ring narrows what you see, and the declared table sits at the center">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">three promises, one table — each ring narrows in its own direction</text>`
  s += `<circle cx="${W / 2}" cy="218" r="150" fill="none" stroke="#7c3aed" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">privilege — narrows what you may TOUCH</text>`
  s += `<circle cx="${W / 2}" cy="218" r="106" fill="none" stroke="#d97706" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#d97706" text-anchor="middle">constraint — narrows what you may WRITE</text>`
  s += `<circle cx="${W / 2}" cy="218" r="62" fill="none" stroke="#059669" stroke-width="2.5"/>`
  s += `<text x="${W / 2}" y="176" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#059669" text-anchor="middle">view — narrows what you SEE</text>`
  s += `<rect x="${W / 2 - 52}" y="196" width="104" height="44" rx="6" fill="#2563eb"/>`
  s += `<text x="${W / 2}" y="215" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the declared</text>`
  s += `<text x="${W / 2}" y="230" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">table</text>`
  s += `<text x="${W / 2}" y="${H - 30}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">grant, constraint, definition — the engine keeps all three at once, on every session and every write</text>`
  s += '</svg>'
  return s
}

function db35CascadeChainSvg(): string {
  const W = 760
  const H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The cascade chain: deleting member m4 pulls loan row m4-Sahib and fee row m4-Sahib-0 down with it — three linked rows fall together; the set-null alternative leaves the loan row standing with a null mid">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">delete from member where mid = 'm4' — under on delete cascade, three rows die together</text>`
  const cols: Array<[number, string, string, string, string]> = [
    [50, 'member', 'm4  Divya  Nashik', '#dc2626'],
    [300, 'loan', 'm4  Sahib  classic  2026-03-02', '#dc2626'],
    [550, 'fee', 'm4  Sahib  0.00', '#dc2626'],
  ]
  for (const [x, label, row, color] of cols) {
    s += `<rect x="${x}" y="60" width="180" height="30" fill="${color}"/>`
    s += `<text x="${x + 90}" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>`
    s += `<rect x="${x}" y="90" width="180" height="34" fill="#ffffff" stroke="${color}" stroke-width="2"/>`
    s += `<text x="${x + 90}" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">${row}</text>`
    s += `<line x1="${x + 90}" y1="124" x2="${x + 90}" y2="168" stroke="${color}" stroke-width="2" stroke-dasharray="5,4"/>`
    s += `<polygon points="${x + 90},168 ${x + 85},158 ${x + 95},158" fill="${color}"/>`
  }
  s += `<line x1="230" y1="98" x2="300" y2="98" stroke="#dc2626" stroke-width="2"/>`
  s += `<line x1="480" y1="98" x2="550" y2="98" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="130" y="172" width="510" height="54" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<text x="385" y="194" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626" text-anchor="middle">the delete falls down the reference chain — member → loan → fee</text>`
  s += `<text x="385" y="215" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#334155" text-anchor="middle">one delete statement, three rows gone: the orphan-loan and orphan-fee worlds never get a chance to exist</text>`
  s += `<rect x="130" y="238" width="510" height="50" fill="#ffffff" stroke="#d97706" stroke-width="2"/>`
  s += `<text x="385" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#d97706" text-anchor="middle">the alternative — on delete set null</text>`
  s += `<text x="385" y="278" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#334155" text-anchor="middle">the loan row SURVIVES with a null mid: the film record stays, the borrower reference becomes the absent value</text>`
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">cascade prices forgetting (three rows die); set null prices remembering (the row stays, the link is cut)</text>`
  s += '</svg>'
  return s
}

export const blocks35b: Block[] = [
  { kind: 'heading', text: 'The constraint census: five families' },
  {
    kind: 'para',
    text: 'Constraints are the schema’s promises made enforceable, and SQL’s census counts five families — not null, primary key, foreign key, unique, and check. Picture the house rules on the fridge again. The fridge door is the table, and each rule is a promise the whole house must keep. Seat 3.2 already declared two of them: the primary keys and the foreign keys inside the create-table walks. This census names all five and prices each on the club. It also adds the syntax that NAMES a constraint, because a named promise can be dropped or altered later. The GATE asks for the violation mechanics, not the vocabulary.',
  },
  {
    kind: 'para',
    text: 'NOT NULL is the narrowest promise: this column carries no absent value — every tuple must supply one. The club’s home is mid varchar(4) not null: a member without an id is not a member the ledger can track. PRIMARY KEY is the identification promise from ch.2, made mechanical. The key columns carry no nulls — you cannot identify what is absent — and no duplicates: two tuples, one key, refused. The engine builds the lookup structure under it for free. FOREIGN KEY is the reference promise: foreign key (mid) references member(mid) on the loan table means every borrower exists. The ch.2 m9 refusal is now priced in SQL. The engine checks every insert’s mid against the member catalog and refuses orphans on sight.',
  },
  {
    kind: 'para',
    text: 'UNIQUE is the softer twin of the primary key: it promises no duplicate VALUES in a column or pair, without the identification burden. The club’s honest use is unique (name, city) — every (name, city) pair distinct across member. Two Anas may both exist, because they carry different mids. But two "Ana, Pune" tuples cannot, because at one club in one city the same person is one membership, not two. UNIQUE columns MAY hold a null (in standard SQL), while primary-key columns may not — the exam’s favorite distinction between the twins. And CHECK is the range promise: check (amount >= 0) on the fee table says a fine is never negative. The club may owe you a waiver (seat 3.3’s abs walk), but the ledger never owes itself. All five hold on the declared club: every one of the five fee rows satisfies the check, every (name, city) pair is distinct, every borrower exists.',
  },
  {
    kind: 'table',
    caption: 'The five-family census: each family with its club declaration and its pinned witness.',
    head: ['family', 'the promise', 'club declaration', 'the witness it prices'],
    rows: [
      ['not null', 'no absent values here', 'mid varchar(4) not null', 'a member without an id is untrackable'],
      ['primary key', 'identifies every tuple', 'primary key (mid, film) on loan', 'Cara’s two loans need the pair'],
      ['foreign key', 'every reference exists', 'foreign key (mid) references member(mid)', 'the m9 insert refused'],
      ['unique', 'no duplicate values', 'unique (name, city) on member', 'one "Ana, Pune" tuple only'],
      ['check', 'the value stays in range', 'check (amount >= 0) on fee', 'all 5 fee rows hold it'],
    ],
  },
  { kind: 'heading', text: 'The cascade arithmetic: what happens when the referenced row dies' },
  {
    kind: 'para',
    text: 'The foreign key’s hardest question is not the insert. It is the DELETE. You already walked the insert side many times; now walk the delete side with care. Divya (m4) leaves the club, and her member row must go. But the loan ledger holds (m4, Sahib, classic, 2026-03-02), and the fee ledger holds (m4, Sahib, 0.00). Delete the member row, and those two rows reference a member who no longer exists — orphaned. That is exactly the broken-reference world the foreign key was built to make impossible. SQL’s answer is a choice the DECLARATION makes in advance, on the foreign-key clause itself. Pick on delete cascade: the deletion falls down the reference chain, and the loan row and the fee row die with their member — three rows gone together. Pick on delete set null: the loan row SURVIVES, its mid set to the absent value — the film record stays, the borrower link is cut. Or take the default restrict: the delete is REFUSED while any referencing row exists. Divya cannot leave until her loans are settled by hand.',
  },
  {
    kind: 'para',
    text: 'The club’s pinned arithmetic prices the cascade. Deleting m4 under on delete cascade kills exactly THREE rows: the member row itself, the loan row (m4, Sahib), and the fee row (m4, Sahib, 0). One statement, three funerals, no orphans ever. The set-null alternative prices the opposite philosophy. The loan row survives with a null mid — the club keeps the film’s circulation history but loses the borrower’s name. And the null mid then trips every join that tries to recover it (seat 3.1’s three-valued walk: a null in the join key matches nothing). Which to declare is a business decision the DDL records. Cascade prices forgetting. Set null prices remembering. Restrict prices the human in the loop. The exam asks for the ROW COUNT under each — three, one-surviving, zero-deleted — and the count is the whole answer. Say it plainly: the declaration is a policy, and the row count is its receipt.',
  },
  {
    kind: 'figure',
    caption:
      'The cascade chain: one delete from member where mid = "m4" falls down the reference chain. The member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0) die together — three funerals from one statement. Below, the set-null alternative: the loan row survives with a null mid, the film record kept and the borrower link cut.',
    svg: db35CascadeChainSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Price the cascade against set null on the m4 walk.',
    steps: [
      'Take the reference chain first: member (m4, Divya, Nashik) is referenced by loan (m4, Sahib, classic, 2026-03-02), which is referenced by fee (m4, Sahib, 0.00) — three rows, two references.',
      'So under on delete cascade, the delete of the member row falls the chain. The loan row cannot outlive its member. The fee row cannot outlive its loan. Three rows die together.',
      'Now under on delete set null: the delete removes only the member row. The loan row survives with mid null — the film history kept, the borrower link cut. And the fee row survives under it untouched.',
      'And under the default restrict: the delete is refused outright while the two referencing rows exist. Divya leaves only after her loan and fee rows are settled by hand.',
      'Hence the three philosophies price three row counts: cascade 3 deleted, set null 1 deleted and 2 kept (one with a null key), restrict 0 deleted and 1 refused. The declaration decides before the data does.',
    ],
    answer: 'cascade: 3 rows die; set null: the loan row survives with a null mid; restrict: the delete is refused',
  },

  {
    kind: 'example',
    title: 'Illustration 2b. Price the m9 refusal step by step at the engine.',
    steps: [
      'Take the incoming insert: insert into loan values ("m9", "Kantara", "action", "2026-03-20") — a loan for a member the club has never declared.',
      'So the engine consults the foreign key: loan.mid references member(mid). The promise says every value shipped into loan.mid must exist in member.mid.',
      'Now the lookup: member holds m1 through m6 — "m9" matches no tuple. The promise is broken by this row.',
      'And the verdict is the WHOLE statement: no partial row, no warning. The insert is refused, and the loan ledger stays exactly as it was.',
      'Hence ch.2’s dangling-reference refusal (the m9 walk) costs one DDL line and runs forever. The constraint is the proof made mechanical.',
    ],
    answer: 'the m9 insert is refused at the foreign-key gate — every borrower must exist',
  },
  { kind: 'heading', text: 'Naming promises, and the genre-domain check' },
  {
    kind: 'para',
    text: 'Anonymous promises are hard to retire. The constraint syntax the exam expects names them: constraint fee_amount_positive check (amount >= 0). The club’s range promise now carries the name fee_amount_positive, and alter table fee drop constraint fee_amount_positive retires exactly that promise while every other stands. The club’s genre domain shows the named check’s best use: constraint loan_genre_known check (genre in ("classic", "drama", "action", "thriller")). That is the four-genre census ch.2’s screening table carried, now engine-enforced — so a loan row for a genre the club does not stock is refused at the gate. Named or not, the enforcement is identical. The name buys the DROP and the paper trail, which the DBA values far more than the parser does.',
  },
  {
    kind: 'para',
    text: 'The census closes with two honesty notes the exam asks as qualifiers. First, constraint checks can be DEFERRED in standard SQL. A transaction may promise deferrable initially deferred, so the check runs at COMMIT instead of per statement. That lets a two-step swap (move every loan from member A to member B) pass through a state that violates the promise mid-flight. The club declares nothing deferred — its writes are one-statement honest — but the exam’s identification set names the option. Second, the five families are checked in ORDER per write: not null and check on the row itself, then unique and primary key against the table, then the foreign key against the referenced tables. That is why a single bad insert can earn several violation names. The exam’s "which constraint refused it" is answered by the FIRST family whose promise the row breaks.',
  },
  {
    kind: 'para',
    text: 'The cascade arithmetic earns one worked exam shape in full, because the count question is the set’s standing form. The club declares loan’s foreign key WITH the cascade option and fee’s with set null. Divya (m4) resigns, and delete from member where mid = "m4" runs. The engine walks the two branches independently. Loan’s branch takes the cascade: the loan row (m4, Sahib) cannot outlive its member, so it dies. Fee’s branch takes the other philosophy: set null does not follow loan’s funeral, because fee.mid references MEMBER directly. So the fee row survives as (null, Sahib, 0.00) — the fine kept and the borrower link cut. The pinned count: member −1, loan −1, fee −0 with a null key gained. One delete, three tables, two philosophies priced per branch.',
  },
  {
    kind: 'para',
    text: 'And the null-key aftermath is seat 3.1’s ladder at work. The surviving fee row’s null mid matches NO join: select member.name, fee.amount from member join fee on member.mid = fee.mid passes unknown at the gate and drops the row entirely. The club keeps the fine in the ledger and loses the trace to its owner through this path. Recovering it wants the is-null walk (select the orphaned fines explicitly) or the receipt trail. This is the set-null philosophy’s price stated honestly: the row survives, but every join that assumes a borrower silently loses it — a row present to the count and absent to the algebra.',
  },  {
    kind: 'para',
    text: 'The five families also answer to a declaration ORDER the club follows on principle. Keys first: identification before anything — the primary keys of seat 3.2. References second: the foreign keys that bind the tables together. Then the row-level promises: not null, check. Then the softer uniqueness: unique, where the pair matters but the key does not. The order is not syntax — the engine checks per write, not per declaration — but it is the READING order a reviewer uses. The exam’s “list the constraints this declaration carries” is answered in exactly that walk: loan reads primary key (mid, film), foreign key (mid) references member(mid), the genre-domain check; fee reads its pair key, its member reference, and the amount check. A declaration read in order is a declaration understood.',
  },
]
function db35GrantTreeSvg(): string {
  const W = 720
  const H = 380
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The grant tree: member's four privileges select, insert, update and delete flow down to the clerk role, which flows to its users; the revoke edge cuts the select branch, leaving the clerk with insert, update and delete refused-select">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">grant select, insert, update, delete on member to clerk — then revoke the select</text>`
  // root: member
  s += `<rect x="${W / 2 - 70}" y="56" width="140" height="40" rx="6" fill="#2563eb"/>`
  s += `<text x="${W / 2}" y="74" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">member — the</text>`
  s += `<text x="${W / 2}" y="88" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">declared table</text>`
  // privilege row
  const privs = ['select', 'insert', 'update', 'delete']
  privs.forEach((p, i) => {
    const x = 120 + i * 130
    s += `<line x1="${W / 2}" y1="96" x2="${x + 50}" y2="150" stroke="#64748b" stroke-width="1.6"/>`
    s += `<rect x="${x}" y="150" width="100" height="34" rx="6" fill="#ffffff" stroke="${p === 'select' ? '#dc2626' : '#059669'}" stroke-width="2"/>`
    s += `<text x="${x + 50}" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="${p === 'select' ? '#dc2626' : '#1e293b'}" text-anchor="middle">${p}</text>`
    if (p === 'select') {
      s += `<line x1="${x + 100}" y1="167" x2="${x + 128}" y2="167" stroke="#dc2626" stroke-width="2.5"/>`
      s += `<line x1="${x + 121}" y1="160" x2="${x + 135}" y2="174" stroke="#dc2626" stroke-width="2.5"/>`
    }
  })
  s += `<text x="250" y="205" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle">revoke select — the branch is cut</text>`
  s += `<text x="570" y="205" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle">three branches still flow</text>`
  // clerk role
  s += `<line x1="${W / 2}" y1="216" x2="${W / 2}" y2="240" stroke="#64748b" stroke-width="1.6"/>`
  s += `<rect x="${W / 2 - 110}" y="240" width="220" height="40" rx="6" fill="#7c3aed"/>`
  s += `<text x="${W / 2}" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the clerk role — insert,</text>`
  s += `<text x="${W / 2}" y="272" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">update, delete (select withdrawn)</text>`
  // users
  s += `<line x1="${W / 2}" y1="280" x2="${W / 2 - 160}" y2="316" stroke="#64748b" stroke-width="1.6"/>`
  s += `<line x1="${W / 2}" y1="280" x2="${W / 2 + 160}" y2="316" stroke="#64748b" stroke-width="1.6"/>`
  s += `<rect x="${W / 2 - 230}" y="316" width="140" height="30" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2 - 160}" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">user: desk1</text>`
  s += `<rect x="${W / 2 + 90}" y="316" width="140" height="30" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2 + 160}" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">user: desk2</text>`
  s += `<text x="${W / 2}" y="${H - 12}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">grant to the role, the role to the users — and every clerk session is checked against the surviving branches</text>`
  s += '</svg>'
  return s
}

export const blocks35c: Block[] = [
  { kind: 'heading', text: 'Authorization: the privilege census' },
  {
    kind: 'para',
    text: 'The constraint narrows writes. The view narrows reads. The privilege narrows PEOPLE. Picture your diary with its little lock once more: that lock is authorization made small — it decides who may open the diary at all. SQL’s authorization census names the actions a user may carry on a table: select, insert, update, delete — the four data verbs of seats 3.1 and 3.2. Two structural neighbors complete the census. References is the right to declare a foreign key pointing at this table — seat 3.2’s loan clause needed it. All privileges is the whole set in one word. Privileges belong to users, and users may be organized into ROLES — a named bundle of privileges granted once and worn by many. Picture the bundle as a lanyard: the role is the badge, and every wearer simply clips it on. The club’s front desk is not a person; it is a role.',
  },
  {
    kind: 'para',
    text: 'The grant is the promise made: grant select on member to clerk hands the clerk role exactly one privilege on exactly one table — the right to read the member ledger, nothing else. The clerk session that runs select name from member gets seat 3.1’s five-row walk. The session that runs insert into member values ("m6", "Farid", "Pune") is refused BEFORE the engine touches any table. No privilege, no query — the authorization check runs first. The revoke is the promise withdrawn: revoke select on member from clerk cuts the read branch. From that moment the clerk’s selects fail. Whatever the clerk role’s users were mid-flight doing, the next statement finds the door shut. The exam’s standing set is the identification: which privilege does each statement need, and which user holds it? Answer it by walking the grant tree from the table to the role to the user.',
  },
  {
    kind: 'figure',
    caption:
      'The grant tree: member’s four data privileges flow down to the clerk role and through it to the desk users. The revoke cuts the select branch — the role keeps insert, update and delete but loses the read. Grant to the role, the role to the users: one revocation, every session checked.',
    svg: db35GrantTreeSvg(),
  },
  {
    kind: 'para',
    text: 'Authorization on views is the two ideas compounding, and it is where the security architecture earns its keep. The club’s DBA holds all privileges on member. The clerk holds select only. And a THIRD audience — the stat desk — should see Pune members and nothing else. The DDL builds create view pune_members as select mid, name from member where city = "Pune" and grants select on pune_members to statdesk — without any grant on the base table. The stat desk can read the window. It cannot read the roster. It cannot even NAME the Delhi members, because no path to them exists. This is the view-for-security pattern priced in the seat’s first half, now with teeth: the window is not politeness, it is the only door, and the privilege system is the lock on the door frame. The Cybersecurity shelf’s access-control arc — least privilege, the principle that every identity carries the narrowest grant that still does its job — is cross-referenced here, never duplicated. This seat prices the SQL machinery; that shelf prices the doctrine.',
  },
  {
    kind: 'para',
    text: 'The grant tree grows two finer branches the census completes. COLUMN-LEVEL grants narrow the privilege to named attributes: grant select (name) on member to desk1 lets desk1 read the NAME column alone — the roster of names without the cities. It is a window built not from a view but from the privilege itself. The exam prices it as a scope question: which table AND which columns does the privilege cover? And WITH GRANT OPTION is the re-grant right: grant select on member to clerk with grant option lets the clerk hand the same privilege onward. It is a power the DBA spends carefully, because every re-grant grows the tree the revokes must then prune (and revoke … cascade prunes the branches the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants.',
  },
  {
    kind: 'para',
    text: 'Roles complete the people-side census. create role clerk names the bundle. grant select, insert on loan to clerk fills it. grant clerk to desk1, desk2 wears it on two users at once — and revoking from the ROLE strips every wearer in one statement. Roles may nest: a role granted to a role, the senior_clerk role inheriting clerk’s privileges plus its own. And the session chooses which granted roles are ACTIVE. The exam’s standing question is the arithmetic: what can desk1 do RIGHT NOW? Answer it by walking every role the user holds and unioning their privileges. The club’s answer for desk1: select and insert on loan, nothing else anywhere — the narrowest bundle that still checks films out.',
  },
  {
    kind: 'para',
    text: 'The view-and-grant compound has one more corner the exam drills: the window on a window. The club declares create view pune_classics as select mid, name from pune_members where name like "A%" — a view defined on ANOTHER view — and grants it to a trainee. Nothing in the machinery changes. The stored definition composes the two queries. Materialization runs both against the base table. And the trainee’s window shows the Pune members whose names open with A — Ana alone, today. Chained windows inherit every rule this seat priced. Updates grow more restricted the deeper the chain, and the base table’s privileges are never implied by grants on the windows. The GATE reads the chain as an algebra composition (seat 3.1’s σ on π) wearing DDL — which is exactly what a view is: a query, stored, with a name.',
  },
  {
    kind: 'para',
    text: 'The grant tree also earns one recap, because the exam loves its two finer branches together. COLUMN-LEVEL grants narrow the privilege to named attributes: grant select (name) on member to desk1 lets desk1 read the NAME column alone — names without cities. And WITH GRANT OPTION is the re-grant right: grant select on member to clerk with grant option lets the clerk hand the same privilege onward — a power spent carefully, because every re-grant grows the tree the revokes must prune (revoke with cascade prunes the subtree the grantee granted on). The club grants no options: the DBA holds the whole tree, the roles carry the working privileges, and nobody re-grants. Roles complete the people census: create role clerk, grant select, insert on loan to clerk, grant clerk to desk1, desk2 — the bundle worn by two users, and one revocation from the role strips every wearer at once.',
  },
  {
    kind: 'para',
    text: 'The privilege census ends with the smallest grant in the room and the biggest principle behind it. revoke all privileges on fee from desk1 strips every data privilege in one statement — the nuclear revocation the census names for completeness. Its existence teaches the shape of the system: privileges are per-object, per-action, per-grantee entries in a catalog the engine consults before every statement. The club never needs the nuclear form, because it grants narrowly from the start. Roles carry bundles. Users wear roles. Windows carry reads. Procedures carry executes. So the blast radius of any compromise is the bundle that was compromised, nothing more. The GATE’s authorization set is this shape recognition: read the grants, name the reachable statements, refuse the rest — the whole system in one walking of the tree.',
  },
  { kind: 'heading', text: 'The three promises as one picture' },
  {
    kind: 'para',
    text: 'Draw the seat’s three ideas as rings around the declared table, and the architecture reads in one glance. The outer ring is the privilege: it narrows what you may TOUCH — the stat desk cannot even attempt a base-table select. The middle ring is the constraint: it narrows what you may WRITE — a clerk holding insert still cannot insert a loan for m9, because the foreign key refuses orphans regardless of privilege. The inner ring is the view: it narrows what you SEE — a full-privilege session querying pune_members still sees two rows, not five. The rings are independent, and they compose. The engine checks all three on every statement, in order. May you touch this object at all? That is the grant. Does this write keep every promise? That is the constraints. And through which lens do you read? That is the view.',
  },
  {
    kind: 'para',
    text: 'The close sets two doorsteps. First, the transactions echo. Seats 3.2 and 3.5 both promised engine enforcement, but enforcement is per-STATEMENT. The all-or-nothing guarantee that binds a whole multi-statement business act into one unit is the transaction — ch.8’s doorstep, named here and not opened. Second, the ch.4 doorstep. Every promise this chapter layered — the view, the five constraints, the grant tree — is written against a schema the club DECLARED in seat 3.2. Who decides what the schema should BE? Which relations exist, which keys identify, which references bind? That is E-R design, the next chapter’s subject and the named doorstep of the whole SQL arc. The GATE lens closes the census: the constraint-violation identification (which statement fails, and which promise it breaks) is the standing Section 9 set, and this lesson’s five families are its entire answer key.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The view pune_members stores —',
        options: ['the defining query only', 'copies of the 2 Pune rows', 'the whole member table', '2 rows and a null row', 'a hash of the query text'],
        answer: 2,
        explain: 'the view is a virtual relation: the catalog holds the DEFINITION — create view pune_members as select … — and the two rows (m1 Ana, m3 Cara) materialize on demand from the live base table, evaporating after. Copying rows would be a table, not a view. Storing the whole roster would defeat the narrowing. And the null row is seat 3.1’s absent-value story, not view storage.',
      },
      {
        q: 'The loan table declares foreign key (mid) references member(mid). The insert insert into loan values ("m9", "Kantara", "action", "2026-03-20") is —',
        options: ['accepted with a warning', 'accepted, and member grows a null row', 'accepted because m9 > m6', 'refused — m9 exists in no member tuple', 'accepted as Ana’s second loan'],
        answer: 4,
        explain: 'the foreign key promise says every borrower exists. m9 identifies nobody in member, so the engine refuses the whole insert — the ch.2 m9 orphan refusal, now engine-enforced. No warning-and-continue. No null member row is conjured. And the id ordering is irrelevant — the reference, not the arithmetic, decides.',
      },
      {
        q: 'Divya (m4) resigns. Under on delete cascade on loan.mid and fee.mid, delete from member where mid = "m4" removes exactly —',
        options: ['1 row (the member only)', '2 rows (member and loan)', 'nothing — the delete is refused', 'all five member rows', '3 rows (member, loan, fee)'],
        answer: 1,
        explain: 'the cascade falls the reference chain. The member row goes. The loan row (m4, Sahib) cannot outlive its member. And the fee row (m4, Sahib, 0) cannot outlive its loan — three funerals from one statement. Refusal is the default restrict. Set null would remove one row and leave the loan standing with a null mid.',
      },
      {
        q: 'The fee table declares check (amount >= 0). The statement update fee set amount = -30 where film = "Sahib" is —',
        options: ['accepted, the check is insert-time only', 'accepted for Ana’s row only', 'refused — the new value breaks the promise', 'accepted, and the row becomes null', 'accepted with a warning'],
        answer: 4,
        explain: 'the check holds on every write, not just inserts. An update setting a fine negative breaks the promise, so the engine refuses the whole statement. Checks apply to all five rows of the ledger equally. And acceptance-with-nulls is not a thing checks do — null is the absent value, not a fine.',
      },
      {
        q: 'The DBA runs grant select on member to clerk, then revoke select on member from clerk. A clerk session now runs select name from member. The result is —',
        options: ['the 5-row walk', 'refused — the privilege is withdrawn', 'the empty result', 'only the Pune rows', 'all but the Delhi rows'],
        answer: 0,
        explain: 'the grant gave the read, and the revoke took it back. The clerk session has no path to the base table, and the authorization check refuses the statement before any row is touched — not an empty answer, a refusal. The Pune rows would require the pune_members window AND a grant on it. Neither exists here.',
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
            q: 'Name the five constraint families, and give the club declaration that carries each.',
            solution: [
              'Take the census in enforcement order: the engine checks a write against all five at once.',
              'So not null — the no-absent promise — rides mid varchar(4) not null: a member without an id is untrackable.',
              'Now primary key — the identification promise — rides primary key (mid, film) on loan: the pair that distinguishes Cara’s two simultaneous borrowings.',
              'And foreign key — the reference promise — rides foreign key (mid) references member(mid): every borrower exists; the m9 insert is refused.',
              'Hence unique — no duplicate values — rides unique (name, city) on member: one "Ana, Pune" tuple only. And check — the range promise — rides check (amount >= 0) on fee: every fine stays settleable, all 5 rows holding it.',
            ],
            answer: 'not null; primary key; foreign key; unique; check — with mid not null, the loan pair key, the member reference, the name-city uniqueness and the non-negative amount',
          },
          {
            q: 'The clerk holds select on member. Which of these run, and which are refused: select name from member; insert into member values ("m6", "Farid", "Pune"); select city from loan?',
            solution: [
              'Take the privilege census first: the clerk holds exactly one privilege — select on member — and nothing else anywhere.',
              'So select name from member runs: the granted read on the granted table — seat 3.1’s five-row walk.',
              'Now insert into member values ("m6", "Farid", "Pune") is refused before any table is touched. The clerk holds no insert privilege on member — no privilege, no query, whatever the statement’s merit.',
              'And select city from loan is refused too. The SELECT privilege itself is fine, but the TABLE is loan — and the clerk holds nothing on loan.',
              'Hence one runs, two refuse. The grant tree is per-table and per-privilege, and the authorization check runs first on every statement.',
            ],
            answer: 'the member select runs; the member insert and the loan select are both refused',
          },
          {
            q: 'The stat desk holds select on pune_members. Which of these run: select name from pune_members; select name from member where city = "Pune"; update pune_members set name = "Aana" where mid = "m1"?',
            solution: [
              'Take the grant first: one privilege — select on the WINDOW — and nothing on the base table.',
              'So the first statement runs. The window is granted, and the read materializes Ana and Cara.',
              'Now the second is refused. The table is member — the base behind the frame — and no grant on it exists for the stat desk. The where clause is irrelevant; the object is not theirs.',
              'And the third is refused twice over. No update privilege exists anywhere in the stat desk’s tree, and view updates are restricted anyway — the window is for reading.',
              'Hence one runs, two refuse — the grant tree answers per object and per privilege, every time.',
            ],
            answer: 'the window select runs; the base-table select and the view update are both refused',
          },
          {
            q: 'Two Anas join the club: Ana Kulkarni of Pune (m7) and Ana Joshi of Nashik (m8). Does unique (name, city) refuse either insert — and which pair WOULD it refuse?',
            solution: [
              'Take the constraint’s scope first: unique (name, city) binds the PAIR, not either column alone.',
              'So Ana Kulkarni of Pune forms ("Ana", "Pune")?? — no: the club’s names carry surnames, and ("Ana Kulkarni", "Pune") is a pair the table has never seen. The insert lands.',
              'Now Ana Joshi of Nashik forms ("Ana Joshi", "Nashik") — also unseen. It lands, and the roster walks to eight with two Anas in peace.',
              'And the refused pair is the one seen before: a second ("Ana Kulkarni", "Pune") — the same person declared twice. That is the wall’s verdict.',
              'Hence uniqueness is a property of the COMBINATION. Two Anas coexist. The same Ana twice does not.',
            ],
            answer: 'neither insert is refused — distinct pairs; a second ("Ana Kulkarni", "Pune") would be refused',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club wants the stat desk to read Pune members and nothing else. Write the DDL — view and grant — and state precisely what the stat desk can and cannot do.',
            solution: [
              'Take the window first: create view pune_members as select mid, name from member where city = "Pune" — the definition enters the catalog, and no rows are computed yet.',
              'So the grant: grant select on pune_members to statdesk — the stat desk may read the window.',
              'Now what the stat desk CAN do: query the view. select * from pune_members returns (m1, Ana) and (m3, Cara), materialized fresh from the live base table at every read.',
              'And what it CANNOT do: read the base table (no grant on member — the roster, and the Delhi and Nashik members, are unreachable through any named path). Nor insert, update or delete anything (no such privilege anywhere in its tree).',
              'Hence the two-statement DDL is the whole security story. The view narrows what is SEEN, the grant narrows who may TOUCH it, and the base table behind the frame is invisible by construction.',
            ],
            answer: 'create view pune_members as select mid, name from member where city = "Pune"; grant select on pune_members to statdesk',
          },
          {
            q: 'Explain why revoke select on member from clerk does NOT revoke the clerk’s select on pune_members, and what that means for the security story.',
            solution: [
              'Take the two grants first: they are separate catalog entries — one privilege on the base table, one on the window — each granted, held and revoked independently.',
              'So revoking the base-table select leaves the window grant standing: the clerk still reads pune_members.',
              'Now the security meaning: the window is the clerk’s remaining door — the two Pune rows, and nothing else.',
              'And the composition is the defense. The clerk cannot reach the roster (the base grant is gone), the window narrows what remains, and the constraint layer still guards every write the window allowed.',
              'Hence revoke is per-object and per-privilege. The layered promises survive each other on purpose: no single revocation tears down every wall at once. That is the architecture’s whole point.',
            ],
            answer: 'the grants are independent catalog entries — the window grant survives, and the layered defense stands',
          },
          {
            q: 'The club declares fee’s foreign keys with on delete cascade. Divya (m4) resigns and delete from member where mid = "m4" runs. Recount every ledger: how many rows die in member, loan and fee — and what would the counts be under on delete set null and under the default restrict?',
            solution: [
              'Take the chain first: member (m4, Divya, Nashik) ← loan (m4, Sahib, classic, 2026-03-02) ← fee (m4, Sahib, 0.00) — three rows linked by two references.',
              'So under cascade the delete falls the chain: member loses its m4 row, loan loses (m4, Sahib), fee loses (m4, Sahib, 0) — 1 + 1 + 1 = 3 rows die.',
              'Now under set null: the member row dies (1). The loan row survives with mid null — the film history kept. And the fee row survives beneath it. Counts: 1 dead, 2 kept, one carrying the absent key.',
              'And under restrict (the default): the delete is REFUSED while any referencing row exists — 0 rows die, 1 statement refused. Divya leaves only after her loan and fee rows are settled by hand.',
              'Hence 3, 1-kept-2, 0-refused — the declaration decides the philosophy before the data decides the funeral.',
            ],
            answer: 'cascade 3 rows die; set null 1 dies and 2 survive (the loan with a null mid); restrict refuses the delete',
          },
          {
            q: 'The DBA grants, in order: grant select on member to clerk; grant select on member to clerk with grant option; revoke select on member from clerk cascade. State what the clerk could do after each, and why the cascade matters.',
            solution: [
              'Take grant one: the clerk may read member — select only, and no re-grant right.',
              'So grant two adds the OPTION. The clerk may now hand select on member onward — to a trainee account, say. The tree grows a branch the DBA did not plant.',
              'Now the revoke with cascade: it strips the clerk’s select AND every select the clerk granted onward. The trainee’s copy falls with the branch that bore it, because cascade prunes the subtree.',
              'And without cascade (the default restrict in some engines), the revoke would REFUSE while re-grants exist. The DBA would have to revoke the trainee’s copy first, by hand.',
              'Hence read, read-plus-re-grant, then everything falls together. WITH GRANT OPTION is the right to grow the tree, and cascade is the right to prune it whole.',
            ],
            answer: 'select; then select plus the re-grant right; then the revoke with cascade strips the clerk and every branch the clerk granted',
          },

        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Explain why unique (name, city) on member can hold while TWO members named Ana exist — and why the same constraint would refuse Ana-of-Pune twice. Then state which family the primary key belongs to and one property it has that unique does not.',
            solution: [
              'Take the constraint’s scope: unique (name, city) promises no duplicate PAIRS — the combination, not either column alone.',
              'So Ana of Pune and Ana of Nashik are two different pairs — ("Ana", "Pune") and ("Ana", "Nashik") — and both may exist. The constraint is silent about them.',
              'Now a second Ana of Pune forms the pair ("Ana", "Pune") a second time. The pair already identifies Ana m1’s tuple, and the engine refuses the duplicate.',
              'And the family question: the primary key is the identification family (its not-null and no-duplicate forces combined). Unique is the no-duplicate promise alone. And in standard SQL a unique column MAY hold a null, while a primary-key column may not.',
              'Hence two Anas can coexist, and Ana-of-Pune cannot. The key additionally forbids the absent value: identification is uniqueness plus not-null.',
            ],
            answer: 'unique binds the PAIR — Ana-Pune + Ana-Nashik coexist, Ana-Pune twice refused; the primary key is identification: uniqueness plus no nulls',
          },
          {
            q: 'The DBA runs: create view punefee as select mid, amount from fee where amount > 0; grant select on punefee to clerk. The clerk runs select * from punefee and then update punefee set amount = 50 where mid = "m1". Price both statements.',
            solution: [
              'Take the view first: punefee shows the fee rows with a positive amount. Of the five-row ledger (60, 260, 40, 90, 0), Divya’s zero row stays behind the frame — the window holds 4 rows.',
              'So the clerk’s select runs — the clerk holds select on punefee — and returns 4 rows: Ana 60, Bala 260, Cara 40, Cara 90 (materialized on demand).',
              'Now the update: the clerk holds ONLY select — no update privilege on punefee (and none on fee beneath it).',
              'And the engine refuses the update at the authorization gate, before any row is touched. Even WITH the privilege, SQL restricts view updates whose mapping is not one-to-one.',
              'Hence read 4 rows, write refused — the window narrows the SEE, the grant tree narrows the TOUCH, and the two compose exactly as the rings promise.',
            ],
            answer: 'the select runs (4 rows, Divya’s zero row behind the frame); the update is refused — no update privilege',
          },
        ],
      },
    ],
  },
]


const lesson35: Lesson = {
  id: 'db-views-constraints-authorization',
  number: '3.5',
  title: 'Views, Constraints and Authorization',
  concepts: [
          'The view: a stored query worn as a table',
          'The view-update honesty and views for security',
          'The five-family constraint census',
          'The cascade arithmetic: cascade, set null, restrict',
          'The privilege census: grant, revoke, roles',
  ],
  objectives: [
          'Build and query the pune_members view and price the virtual-relation honesty',
          'Census the five constraint families with the club declarations',
          'Price the cascade arithmetic: deleting m4 kills 3 rows; set null keeps 2',
          'Walk the grant tree: grant, revoke, roles, and the authorization-on-views compound',
          'Recite the three promises: the view narrows seeing, the constraint writing, the privilege touching',
  ],
  prerequisites: ['db-aggregation-grouping-subqueries'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-gate-s9'],
  blocks: [
    ...blocks35a,
    ...blocks35b,
    ...blocks35c,
  ],
}
function db36TriggerFlowSvg(): string {
  const W = 880
  const H = 330
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The trigger flow: the insert of loan m5 Gulaab lands on the loan table, the AFTER INSERT lamp lights, the trigger body runs begin atomic insert into fee values new.mid, new.film, 0, curdate end, and exactly one zero-fee row appears in the fee ledger">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the loan-arrival trigger — one insert, one lamp, one zero-fee row</text>`
  // incoming insert
  s += `<rect x="40" y="70" width="230" height="76" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  s += `<text x="155" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb" text-anchor="middle">insert into loan</text>`
  s += `<text x="155" y="114" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">values ('m5', 'Gulaab',</text>`
  s += `<text x="155" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">'drama', '2026-03-15')</text>`
  s += `<line x1="270" y1="108" x2="330" y2="108" stroke="#2563eb" stroke-width="2.5"/>`
  s += `<polygon points="330,108 320,103 320,113" fill="#2563eb"/>`
  // loan table
  s += `<rect x="330" y="70" width="220" height="76" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="330" y="70" width="220" height="24" fill="#2563eb"/>`
  s += `<text x="440" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">loan — row lands</text>`
  s += `<text x="440" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">m5  Gulaab  drama</text>`
  s += `<text x="440" y="130" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b" text-anchor="middle">2026-03-15  ← new.mid, new.film</text>`
  // AFTER INSERT lamp
  s += `<circle cx="620" cy="108" r="26" fill="#d97706"/>`
  s += `<text x="620" y="104" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">AFTER</text>`
  s += `<text x="620" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">INSERT</text>`
  s += `<line x1="550" y1="108" x2="592" y2="108" stroke="#d97706" stroke-width="2.5"/>`
  s += `<polygon points="592,108 582,103 582,113" fill="#d97706"/>`
  s += `<text x="620" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">the event lights the lamp —</text>`
  s += `<text x="620" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">exactly once, on its own</text>`
  // trigger body
  s += `<line x1="646" y1="108" x2="700" y2="108" stroke="#7c3aed" stroke-width="2.5"/>`
  s += `<polygon points="700,108 690,103 690,113" fill="#7c3aed"/>`
  s += `<rect x="700" y="62" width="164" height="92" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  s += `<text x="782" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">the trigger body</text>`
  s += `<text x="782" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">begin atomic</text>`
  s += `<text x="782" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">insert into fee values</text>`
  s += `<text x="782" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">(new.mid, new.film,</text>`
  s += `<text x="782" y="146" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">0, curdate()) end</text>`
  // fee result
  s += `<line x1="440" y1="146" x2="440" y2="220" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="440,220 435,210 445,210" fill="#059669"/>`
  s += `<rect x="330" y="220" width="220" height="56" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<rect x="330" y="220" width="220" height="22" fill="#059669"/>`
  s += `<text x="440" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">fee — one row appears</text>`
  s += `<text x="440" y="262" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">m5   Gulaab   0.00   today</text>`
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the event-condition-action census: the event is the insert, the condition is its success, the action writes the zero fine — atomic, once, unattended</text>`
  s += '</svg>'
  return s
}

function db36CallBoardSvg(): string {
  const W = 760
  const H = 260
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The procedure call board: call add_fine with three parameters m3, Vastra and 70 flows into the stored procedure body whose insert writes the sixth fee row; the ledger sum walks 510 to 580">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">call add_fine('m3', 'Vastra', 70) — the parameters flow into the body</text>`
  s += `<rect x="40" y="70" width="280" height="76" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>`
  s += `<text x="180" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb" text-anchor="middle">the call</text>`
  s += `<text x="180" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">p_mid = 'm3'   p_film = 'Vastra'</text>`
  s += `<text x="180" y="134" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">p_amount = 70</text>`
  s += `<line x1="320" y1="108" x2="400" y2="108" stroke="#2563eb" stroke-width="2.5"/>`
  s += `<polygon points="400,108 390,103 390,113" fill="#2563eb"/>`
  s += `<rect x="400" y="62" width="320" height="92" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>`
  s += `<text x="560" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">add_fine — the stored body</text>`
  s += `<text x="560" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">begin insert into fee values</text>`
  s += `<text x="560" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">(p_mid, p_film, p_amount,</text>`
  s += `<text x="560" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b" text-anchor="middle">curdate()) end — the DBA owns it</text>`
  s += `<line x1="560" y1="154" x2="560" y2="196" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="560,196 555,186 565,186" fill="#059669"/>`
  s += `<rect x="400" y="196" width="320" height="36" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<text x="560" y="219" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">fee row 6: m3   Vastra   70.00   today</text>`
  s += `<text x="${W / 2}" y="${H - 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">the ledger sum walks 510 → 580 — the procedure performs the work, the caller ships only three values</text>`
  s += '</svg>'
  return s
}

export const blocks36a: Block[] = [
  { kind: 'heading', text: 'Logic that lives in the database' },
  {
    kind: 'para',
    text: 'Six seats of SQL ran one statement at a time. A query here. An insert there. Each statement was shipped by some application and executed alone. This seat moves the logic itself INTO the database — two storage homes and one hazard. Meet the homes before we name them. Home one is a recipe card the whole kitchen shares. One cook writes it. Every cook uses it. Nobody rewrites it at the table. SQL stored under a name works like that — that is a **stored procedure**: a named block of SQL an application calls by name, instead of shipping its own statements. The DBA owns the logic; the app owns the call. Home two is a doorbell that rings by itself. You never press it — the visitor does. The event is the press. A **trigger** is that bell in code: a stored reaction that fires on its own the moment a chosen event touches a table. No caller. No schedule. The event IS the schedule. And the hazard is a stranger at the door asking tricky questions. Answer one carelessly, and the stranger walks in wearing your own words. That is the **injection**: an input value allowed to masquerade as SQL, rewriting the statement that reads it.',
  },
  {
    kind: 'para',
    text: 'The three share one ground and one discipline. The ground is the club you know. The member, loan, fee and screening tables stand as seats 3.1-3.5 declared them. The fee ledger holds its five rows, summing 510. The club year is 2026 on every date. The discipline is the boundary this seat’s title names. Code lives in procedures. Reactions live in triggers. And data NEVER lives as code — the injection section is the price of forgetting that last clause. It is told on the club’s own login form, with the OWASP census as the defense register. The Cybersecurity shelf owns the full doctrine — cross-referenced, never duplicated. This seat prices the SQL-side mechanics.',
  },
  { kind: 'heading', text: 'Functions and procedures: the stored logic' },
  {
    kind: 'para',
    text: 'A **stored procedure** is a named block of SQL kept in the catalog and executed by a call. In five-year-old words: the database keeps the recipe card, and you ask for the dish by name. The club’s finest procedure prices the concept exactly: create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values (p_mid, p_film, p_amount, curdate()); end. Read it as a contract with three clauses. The parameter list — three IN parameters, typed from seat 3.2’s census — is what you must ship. The body — one insert here, with begin … end wrapping whatever the DBA writes — is what runs. And the effect lands on the DATA. You ship three values, and the procedure writes the row, because the body carries the column knowledge you no longer need.',
  },
  {
    kind: 'para',
    text: 'Now make the call and price the arithmetic: call add_fine("m3", "Vastra", 70). That is Cara’s Vastra fine, 70 rupees. It makes the fee ledger’s sixth row: (m3, Vastra, 70.00, today). The ledger sum walks 510 to 580. Every witness of seat 3.4’s aggregation reads the new ledger differently — count 6, avg 96.67 — though this seat’s pins walk only the sum. The census words matter for the GATE, so say them slowly. IN parameters flow inward. declare names local variables the body computes with. begin and end bracket the block. And the **function** is the procedure’s twin, split from it by one word. A function RETURNS a value — usable inside a select, like seat 3.3’s abs and round, built-ins of exactly this shape. A procedure PERFORMS work — a write, a side effect — called standalone, never inside a query. In five-year-old words: a function answers a question; a procedure does a chore. The exam asks for the distinction, and the club’s answer is one line: sum_fees would be a function; add_fine is a procedure.',
  },
  {
    kind: 'para',
    text: 'Why store the logic at all, when the application could ship the insert itself? Three goods, each earned on the club. Ownership: the DBA writes add_fine ONCE, and every caller fines through the same code path — the web app, the desk tool, the audit script. The amount convention changes in one place, not five. Capability: the procedure can hold a whole business act — insert the fine, check the total, flag the third unpaid fine. No single shipped statement expresses all that. And the boundary: you ship VALUES — never SQL. That is exactly the wall the injection section shows the price of breaking. The blast-radius language comes from the OWASP register and is priced in the defense census below.',
  },
  {
    kind: 'figure',
    caption:
      'The procedure call board: you call, and three parameter values ride into the stored body — p_mid m3, p_film Vastra, p_amount 70. The body’s insert writes fee row six — (m3, Vastra, 70.00, today) — and the ledger sum walks 510 to 580. The DBA owns the body. You ship only values.',
    svg: db36CallBoardSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 1. Author and call the procedure.',
    steps: [
      'Take the contract first: three IN parameters — p_mid varchar(4), p_film varchar(20), p_amount numeric(6,2) — typed from seat 3.2’s census. The fee table’s columns demand exactly those domains.',
      'So the body is one write: insert into fee values (p_mid, p_film, p_amount, curdate()). The fine is recorded today, wrapped in begin and end.',
      'Now the call ships the club’s real values: call add_fine("m3", "Vastra", 70). Cara’s Vastra fine, 70 rupees.',
      'And the ledger answers. Row six lands as (m3, Vastra, 70.00, today). The sum walks 510 + 70 = 580.',
      'Hence you shipped three values and the engine performed the work. The logic lives in the database — owned once, called everywhere.',
    ],
    answer: 'the call adds fee row six (m3, Vastra, 70.00); the sum walks 510 → 580',
  },

  { kind: 'heading', text: 'Inside the body: the variable and control census' },
  {
    kind: 'para',
    text: 'The add_fine body was one statement. Real procedure bodies hold VARIABLES and control flow, and the SQL/PSM census names the pieces the exam wants recognized. Read the little toolkit. declare total numeric(6,2) names a local variable, typed from seat 3.2’s census. set total = total + p_amount revises it. if … then … else … end if branches. while … do … end while loops. That is the stored language’s small vocabulary of state and control. The club’s richer procedure shows the shape: add_fine_checked declares a local, sums the member’s open fines into it, and refuses the write when the sum already crosses the club’s ceiling. Logic no single statement expresses — which is precisely WHY it lives in the procedure. The GATE’s sets stay at the recognition level: read a procedure body, then say what it computes and writes.',
  },
  {
    kind: 'para',
    text: 'Two parameter words complete the signature census, and the club prices them against the IN trio add_fine already used. IN parameters flow INWARD. You ship the value, the body reads it, and assignments to it die with the call. OUT parameters flow OUTWARD. The body computes, and you receive: a count_fines(out p_n int) procedure hands back how many open fines a member carries. INOUT does both — a value arrives, is revised, and returns revised. And the permission echo ties the seat to seat 3.5: procedures are GRANTED like tables. grant execute on add_fine to clerk — so the app team may CALL the fine-writing logic without holding insert on fee directly. The privilege narrows the door to the logic, and the logic alone touches the ledger. Least privilege, priced on the procedure.',
  },
  {
    kind: 'example',
    title: 'Illustration 1b. Author add_fine_checked: the ceiling walk.',
    steps: [
      'Take the signature first: add_fine_checked(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)). Same three lanes as add_fine — plus a body that thinks before it writes.',
      'So the body declares its local: declare open_sum numeric(6,2); then fills it — select sum(amount) into open_sum from fee where mid = p_mid.',
      'Now the guard: if open_sum + p_amount > 500 then signal the refusal. Cara’s ledger holds 70 + 120 = 190. A new fine of 70 would walk the sum to 260 — well under the ceiling, so the write proceeds.',
      'And the honest call prices both routes. call add_fine_checked("m3", "Vastra", 70) lands the sixth row — sum 580, ceiling 500 untouched for THIS member. A 320-rupee attempt would be refused before the row exists.',
      'Hence the procedure is where the business rule lives. You cannot forget to run the check. The DBA cannot forget to update it. The caller cannot bypass it.',
    ],
    answer: 'add_fine_checked sums the member’s open fines (190), prices the new fine (260), and writes only under the 500 ceiling',
  },
  {
    kind: 'para',
    text: 'The ceiling walk is also the seat’s honest bridge to the GATE’s recognition set. Read the body and name four pieces: the local (open_sum), the lookup (the sum-select), the guard (the if), and the write (the insert). Four census pieces in six lines. The exam’s procedure questions are exactly this: not “write a procedure from scratch” but “what does this stored body compute, guard and write?” Answer it the way Illustration 1b answered it — clause by clause, with the arithmetic priced from the pins.',
  },  {
    kind: 'para',
    text: 'And the execute grant’s echo answers the chapter’s oldest question — who may do what — at the logic layer. The app team holds execute on add_fine and nothing on fee. The desk role holds read-only windows. The DBA holds the catalog. Now walk the surfaces. The surface an attacker meets at the login is the procedure signature. The surface the procedure meets is the body. The surface the body meets is the tables the definer’s privileges cover. Three concentric scopes, each narrower than the last. So the stored logic is not just reusable — it is the BLAST WALL between the application and the schema, and seat 3.5’s grant tree grew a new kind of branch to carry it.',
  },
]
function db36TautologyPanelSvg(): string {
  const W = 880
  const H = 360
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The tautology panel: the quote-break input slides into the built predicate turning name equals blank OR one equals one into a predicate true for every row, and all five member rows pour out of the where gate instead of one">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the quote-break: data masquerading as code rewrites the predicate</text>`
  // intended query
  s += `<rect x="40" y="60" width="380" height="66" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<text x="230" y="82" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb" text-anchor="middle">what the application meant</text>`
  s += `<text x="230" y="102" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">select * from member</text>`
  s += `<text x="230" y="118" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">where name = 'input' and pin = 'pin-input'</text>`
  // the injected input
  s += `<rect x="40" y="140" width="380" height="56" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>`
  s += `<text x="230" y="162" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">what the input box received</text>`
  s += `<text x="230" y="184" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle">' OR '1'='1</text>`
  // built predicate
  s += `<rect x="40" y="212" width="380" height="92" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>`
  s += `<text x="230" y="236" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">what the engine actually runs</text>`
  s += `<text x="230" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">where name = '' OR '1'='1' and pin = '...'</text>`
  s += `<text x="230" y="282" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#dc2626" text-anchor="middle" font-weight="bold">'1'='1' is TRUE for every row — the tautology</text>`
  s += `<text x="230" y="298" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">the quote closed the string early; the rest is new code</text>`
  // result side
  s += `<line x1="428" y1="200" x2="500" y2="200" stroke="#dc2626" stroke-width="2.5"/>`
  s += `<polygon points="500,200 490,195 490,205" fill="#dc2626"/>`
  s += `<rect x="508" y="66" width="330" height="110" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="508" y="66" width="330" height="24" fill="#dc2626"/>`
  s += `<text x="673" y="83" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the gate now passes EVERY row</text>`
  const rows: Array<[string, string, string]> = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  rows.forEach((r, i) => {
    const y = 96 + i * 15
    s += `<text x="530" y="${y + 8}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  s += `<text x="673" y="168" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">5 rows return — not 1</text>`
  s += `<rect x="508" y="184" width="330" height="120" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  s += `<rect x="508" y="184" width="330" height="24" fill="#059669"/>`
  s += `<text x="673" y="201" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">the honest gate (for contrast)</text>`
  s += `<text x="673" y="228" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">one intended member row matches name and pin</text>`
  s += `<text x="673" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the other four drop: their name or pin differs</text>`
  s += `<text x="673" y="276" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#059669" text-anchor="middle" font-weight="bold">1 row returns — the gate selects, not floods</text>`
  s += `<text x="673" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">same table, same where shape, honest data</text>`
  s += `<text x="${W / 2}" y="${H - 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the injection arithmetic, pinned: the naive login with the quote-break returns ALL 5 rows, not 1 — the predicate stopped selecting</text>`
  s += '</svg>'
  return s
}

export const blocks36b: Block[] = [
  { kind: 'heading', text: 'Triggers: logic that fires itself' },
  {
    kind: 'para',
    text: 'The procedure waits for its call. The trigger does not. A **trigger** is a stored block bound to a TABLE and an EVENT — insert, update or delete — that the engine fires AUTOMATICALLY whenever that event touches the table. In five-year-old words: you hang a bell on the door, and the door rings it by itself. The census words are event-condition-action, and each clause is a decision the declaration records. The event: which statement kind, and before or after. after insert on loan fires once the loan row is safely stored; a before variant fires first and may veto the write outright. The condition: optional — the body may run for every insert, or gate itself to the rows that matter. The action: the body, one statement or a bracketed block. Its writes ride INSIDE the triggering statement’s own transaction. If the insert fails later, the trigger’s writes roll back with it.',
  },
  {
    kind: 'para',
    text: 'The club’s own trigger prices the census on its finest everyday automation. A loan arrives, and a zero-fee record should open for it — the fine starts at nothing and grows only if the return goes unpaid. One declaration does it: create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()); end. The body reads the NEW row. new.mid and new.film are the just-inserted values — the trigger’s only memory of what caused it. The body writes the zero-fee row at today’s date. And begin atomic is the guarantee clause. The body’s write is atomic with the triggering insert: both land, or neither does. The fee ledger can never show a fine for a loan that failed to insert.',
  },
  {
    kind: 'para',
    text: 'The firing walk pins the arithmetic exactly once. insert into loan values ("m5", "Gulaab", "drama", "2026-03-15") — Esha borrows the drama. It lands as loan’s newest row. The AFTER INSERT lamp lights, and the trigger body runs EXACTLY ONCE — for each row, and one row was inserted. The fee ledger gains (m5, Gulaab, 0, today). No application code fired it. No scheduler ran it. The EVENT was the schedule. The exam’s standing questions are the count and the timing. Count: once per inserted row — a bulk insert of three loans fires three times. Timing: after the row is safely stored, so new is real. The declaration line answers both by itself.',
  },
  {
    kind: 'figure',
    caption:
      'The trigger flow: the insert of loan (m5, Gulaab, drama, 2026-03-15) lands. The AFTER INSERT lamp lights exactly once. The body — begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end — writes the zero-fee row (m5, Gulaab, 0.00). The event is the schedule. The guarantee is the atomicity.',
    svg: db36TriggerFlowSvg(),
  },
  {
    kind: 'para',
    text: 'The trigger census completes with its before/after discipline, because the two timings answer different questions. AFTER triggers REACT — they record, propagate, accrue. The club’s zero-fee opener is pure after-logic: the loan exists, so the fine may begin. BEFORE triggers GUARD. They run first. They can rewrite the incoming row — new.amount = 0 is their power — and they can raise an error that vetoes the write entirely. A before-insert guard on fee refusing negative amounts would be seat 3.5’s check constraint rebuilt as code. The exam’s trap is assigning the wrong timing to the wrong job: guards fire before, reactions fire after. The club’s rule follows the same line. A promise seat 3.5 can express as a constraint belongs in the constraint. Only logic the constraint language cannot say belongs in a trigger.',
  },
  { kind: 'heading', text: 'The SQL-injection risk: data masquerading as code' },
  {
    kind: 'para',
    text: 'Now the hazard. Every query this chapter has shown kept a clean boundary. A person wrote the SQL. The values rode inside it as quoted literals. The engine parsed the whole statement as ONE language. **SQL injection** breaks that boundary by hand. In five-year-old words: a stranger at the door slips his own words into your sentence — and your sentence obeys him. A login form builds its query by string concatenation: it glues your typed input into the SQL text. The engine sees one string, so it parses ALL of it as code. The club’s login intends: select * from member where name = "<typed>" and pin = "<typed>". The attacker types a value engineered to escape its quotes and bring new code with it: the classic quote-break, "OR 1=1" wearing its own quotes.',
  },
  {
    kind: 'para',
    text: 'The built predicate tells the whole story. The engine receives where name = "" OR "1"="1" and pin = "…". The typed value closed its quote early — the string was done after the empty name. Everything after rode in as NEW SQL. The predicate now reads: name is empty, OR the string one equals the string one. That second clause is a **tautology** — true for every row in the table. No membership required. No pin ever checked. The where gate stops selecting and starts flooding. The pinned arithmetic says the naive login with the quote-break returns ALL FIVE member rows — not the one legitimate user. And the gate is only the harmless beginning. The same hole ships ; drop table fee after a closed quote, on engines that allow stacked statements. So the risk is never a curiosity. It is the wall between the application and every table the connection can touch.',
  },
  {
    kind: 'figure',
    caption:
      'The tautology panel: the input box receives a quote-break ("OR 1=1"). The built predicate closes its string early and gains a clause true for every row. The where gate floods, and all five member rows pour out — not the one intended. Beside it, the honest gate for contrast: same table, same shape, one row.',
    svg: db36TautologyPanelSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 2. Fire the trigger exactly once — then read the tautology.',
    steps: [
      'Take the loan insert first: insert into loan values ("m5", "Gulaab", "drama", "2026-03-15"). One row, one event.',
      'So the AFTER INSERT lamp lights exactly once for the one row. The atomic body writes (m5, Gulaab, 0, today) into fee. No caller. No scheduler.',
      'Now the login form concatenates the typed value into the predicate. The quote-break closes the string early and adds OR "1"="1".',
      'And "1"="1" is true for every row of member. The where gate passes all five, the pin never checked — the pinned arithmetic of the flood.',
      'Hence one insert fired one trigger, and one login flooded five rows. Stored logic fired itself; data masquerading as code rewrote the query. The defense census is next.',
    ],
    answer: 'the trigger fired once (m5, Gulaab, 0); the tautology returned all 5 rows',
  },

  { kind: 'heading', text: 'The trigger census completed: order, mutation, discipline' },
  {
    kind: 'para',
    text: 'Three standing qualifiers finish the trigger census. FIRST, multiple triggers on one event. The loan table could carry a second after insert trigger — an audit writer, say — and standard SQL fires them in declaration order. The exam’s count question (“how many rows did the two triggers write?”) is answered by reading both declarations, one firing each per row. SECOND, the mutation-table honesty. Standard SQL FORBIDS a trigger from writing to the table that fired it. A trigger on loan cannot insert into loan — the reaction would re-trigger itself into an endless fall. The club’s loan-arrival design respects it by writing to fee, a DIFFERENT table. That is the whole architecture of the reaction. THIRD, the discipline line the seat’s title carries. A trigger is logic NO caller can forget to run. That makes it the right home for invariants every write must keep, and the wrong home for anything the business should choose to do. The fee convention is a law. A marketing email would be a choice — and choices belong in applications.',
  },
  {
    kind: 'para',
    text: 'The exam’s trigger recognition set prices all three. Count the firings — per-row semantics × the rows the event touched. Name the timing — before guards and may veto; after reacts to the stored row. Spot the mutation violation — a loan-trigger writing loan, refused by the standard and by every honest declaration. The club’s second honest trigger would ride BEFORE, not after: create trigger fee_guard before insert on fee for each row begin atomic set new.amount = greatest(new.amount, 0); end. It is a clamp: it rewrites any negative fine to zero before the row lands — the before-timing’s veto-and-rewrite power, priced on the ledger. Seat 3.5’s check constraint refuses the negative. The before-trigger REPAIRS it. That is the difference between the two timings, in one club-sized example.',
  },
  {
    kind: 'para',
    text: 'The tautology’s truth-table honesty deserves its own walk, because the exam asks for the PREDICATE’S verdict per row, not just the flood count. The broken predicate reads: name = "" OR "1"="1" AND pin = "<typed>". SQL’s operator precedence binds AND tighter than OR. So the engine parses (name = "") OR ("1"="1" AND pin = …). The first disjunct is false for every member — no name is the empty string. The second disjunct’s "1"="1" is true for EVERY row, and the pin check rides INSIDE it. So the whole predicate is true for all five rows, whatever any pin holds. The flood is not bad luck — it is the truth table: false OR true is true, five times.',
  },
  {
    kind: 'para',
    text: 'And the parameterized wall’s verdict per row completes the contrast. The honest predicate (name = ? AND pin = ?) lets the attacker’s strings ride the lanes. The engine compares every member’s actual name against the 12-character break string — a match for nobody. It compares every pin against the second lane string: false AND anything is false, per row. Five verdicts, five false, an empty result. The gate selects nothing — the correct answer for a login attempt carrying code where a name should be. Same input, same table, two truth tables. The wall did not block the input. It changed the LANGUAGE the input is read in.',
  },  {
    kind: 'para',
    text: 'The pair division also prices the FAILURE modes, because the exam’s trigger questions are mostly mis-assignment questions. A trigger doing choice-work — the marketing example — fires on writes its designer never foresaw. A bulk import fires it per row. A repair script fires it mid-maintenance. So the choice executes at moments nobody chose. A procedure doing reaction-work — a zero-fee opener called by hand — depends on every caller remembering to call it. One forgotten insert opens an unaccounted loan, and the ledger’s invariant is broken by an omission no constraint can see. So the census’s assignment rule is an invariant test. If the work must happen on EVERY write or the world lies, it is a trigger. If the work is a business act someone decides, it is a procedure. The club’s two stored objects pass the test in their assigned homes, and the exam’s recognition set is the same test applied to stranger objects.',
  },  {
    kind: 'para',
    text: 'One more membership note the count question needs. The trigger fires for the AUTHORIZED rows only. A bulk insert refused by a constraint fires nothing for the refused rows. Why? The AFTER event fires after the row is safely stored, and a refused row is never stored. The club’s three-row bulk insert with one duplicate-pair failure — seat 3.2’s atomic refusal — fires the trigger ZERO times. The whole statement died before any row existed. Fire-after-store, never fire-after-attempt. The count question and the atomicity question answer each other.',
  },
]
function db36ParameterizedWallSvg(): string {
  const W = 820
  const H = 340
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The parameterized wall: on the left the string-built query lets the quote-break input through the wall into the SQL text; on the right the prepared statement keeps the structure and the data in separate lanes — the same input arrives as a typed value, never parsed as code, and one honest row returns">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">same input, two architectures — the wall is the boundary between data and code</text>`
  // left: string building
  s += `<rect x="40" y="70" width="330" height="120" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<rect x="40" y="70" width="330" height="24" fill="#dc2626"/>`
  s += `<text x="205" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">string building — the sin</text>`
  s += `<text x="205" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">sql = "...where name = '" + typed + "'..."</text>`
  s += `<text x="205" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" text-anchor="middle" font-weight="bold">the input lands INSIDE the SQL text</text>`
  s += `<text x="205" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the engine parses it all as code</text>`
  s += `<text x="205" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#dc2626" text-anchor="middle">5 rows flood out</text>`
  s += `<line x1="205" y1="190" x2="205" y2="232" stroke="#dc2626" stroke-width="2"/>`
  s += `<polygon points="205,232 200,222 210,222" fill="#dc2626"/>`
  s += `<rect x="105" y="232" width="200" height="26" fill="#dc2626"/>`
  s += `<text x="205" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">no wall — data became code</text>`
  // right: parameterized
  s += `<rect x="450" y="70" width="330" height="120" fill="#ffffff" stroke="#059669" stroke-width="2"/>`
  s += `<rect x="450" y="70" width="330" height="24" fill="#059669"/>`
  s += `<text x="615" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">prepared statement — the wall</text>`
  s += `<text x="615" y="112" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">prepare: ...where name = ? and pin = ?</text>`
  s += `<text x="615" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669" text-anchor="middle" font-weight="bold">the structure is compiled first — ? is a lane</text>`
  s += `<text x="615" y="152" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="middle">the input arrives as a TYPED VALUE</text>`
  s += `<text x="615" y="172" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#059669" text-anchor="middle">1 honest row returns</text>`
  s += `<line x1="615" y1="190" x2="615" y2="232" stroke="#059669" stroke-width="2"/>`
  s += `<polygon points="615,232 610,222 620,222" fill="#059669"/>`
  s += `<rect x="515" y="232" width="200" height="26" fill="#059669"/>`
  s += `<text x="615" y="250" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">the wall holds — data stays data</text>`
  // bottom census
  s += `<rect x="40" y="278" width="740" height="40" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>`
  s += `<text x="410" y="296" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">the defense census: parameterized queries first — stored procedures shrink the surface — least privilege limits the blast radius — validate the input</text>`
  s += `<text x="410" y="312" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="#64748b" text-anchor="middle">the same quote-break input, delivered through the lane, is stored as a name that matches nobody — a strange name, not new code</text>`
  s += '</svg>'
  return s
}

export const blocks36c: Block[] = [
  { kind: 'heading', text: 'The defense census: the wall between data and code' },
  {
    kind: 'para',
    text: 'The injection is not defeated by clever filters. It is defeated by ARCHITECTURE — by moving the boundary so the engine never has to guess which part of the string was meant as code. The census has one primary defense and three standing supports, and the primary is pinned: PARAMETERIZED QUERIES, the prepared statements. A **parameterized query** is a lane, not a filter. In five-year-old words: you hand the engine the sentence first, and the words travel in a locked box after. The application first ships the query STRUCTURE — select * from member where name = ? and pin = ? — with the ? marking each value lane. The engine compiles the structure before any value exists. Then the inputs arrive through the lanes as TYPED VALUES. The quote-break string, delivered through the lane, is stored as a name that matches nobody — a strange name, not new code. The tautology cannot form, because the value is never parsed: the structure was compiled first, and the data rides behind the wall.',
  },
  {
    kind: 'para',
    text: 'The supports carry the rest of the census, each priced on the club. STORED PROCEDURES shrink the surface. You call add_fine with three values, and the SQL lives inside the procedure the DBA owns. The shipped text never contains SQL at all, so the concatenation hole cannot even open — the seat’s first half, now revealed as a defense. LEAST PRIVILEGE limits the blast radius. The login path runs under an account that can read member and nothing else. A flooded login reads five rows it was going to read anyway. And a drop table through that connection is refused at the grant tree — seat 3.5’s privileges are the blast wall. In five-year-old words: give the doorman one key, not the whole key ring. INPUT VALIDATION is the outer fence. A login field that accepts twenty characters and letters only has already narrowed what can even reach the lane. The OWASP register orders them as a hierarchy — parameterization first, because it makes the vulnerability structurally impossible rather than merely unlikely. The Cybersecurity shelf prices the doctrine; this seat prices the SQL machinery.',
  },
  {
    kind: 'figure',
    caption:
      'The parameterized wall: the string-built architecture lets the quote-break land INSIDE the SQL text — the engine parses data as code and five rows flood. The prepared statement compiles the structure first. The ? lanes carry the same input as a typed value, one honest row returns, and the census below names the supports.',
    svg: db36ParameterizedWallSvg(),
  },
  {
    kind: 'table',
    caption: 'The defense census, each with its club pricing.',
    head: ['defense', 'the mechanism', 'the club pricing'],
    rows: [
      ['parameterized queries', 'the structure compiles first; values ride typed lanes', 'the quote-break arrives as a name matching nobody'],
      ['stored procedures', 'the SQL lives in the catalog; the app ships values only', 'add_fine: the caller never writes SQL at all'],
      ['least privilege', 'each path runs under the narrowest grant', 'the login account reads member — a drop is refused'],
      ['input validation', 'the fence before the lane', 'a 20-character name field narrows what can arrive'],
    ],
  },
  {
    kind: 'para',
    text: 'The injection census grows two honest extensions beyond the login walk. THE LIKE-LANE variant: the same concatenation sin inside a LIKE pattern lets the wildcard characters through. An input of "%" matches EVERY name — a smaller flood with the same root. The value’s metacharacters were parsed as pattern code. The defense is the same parameterized lane, plus escaping the wildcards the lane still carries — a typed value is inert as SQL, but still legal as a pattern. THE SECOND-ORDER variant: the value that attacks need not arrive this session. A name stored through one honest form can be CONCATENATED later by a report that reads it and glues it into its own SQL. The store was clean. The reuse was the sin. So the census’s answer is the same wall applied at EVERY read site, not just the write. The Cybersecurity shelf prices both cousins fully. And the SQL-side rule is one line: no value ever enters a statement by concatenation, at any site, ever.',
  },
  {
    kind: 'para',
    text: 'The deny-list honesty belongs in the census, because the exam offers it as a distractor. Rejecting inputs containing quote characters, or rewriting "drop" to "dropdrop", is a LIST of known sins. The register is explicit: deny-listing is never the primary defense. The next clever input is not on the list, while the wall stops every input of ANY content. The club’s login ships the quote-break through the lane and returns a clean empty result. The deny-list version returns errors on legitimate names — O’Brien again — while still trusting the next unlisted trick. So: parameterize first. Validate the shape. Deny-list, if at all, as a fence inside the wall — never as the wall.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the LIKE-lane variant on the search box.',
    steps: [
      'Take the club’s search form. The clerk builds select name, city from member where name like "<typed>" by concatenation.',
      'So the honest input "An" finds the names containing An. Today that is Ana — one row.',
      'Now the wildcard input "%" is legal LIKE syntax for “any string”. Typed into the concatenated pattern, it matches EVERY name. All five rows flood the search box — no quotes broken, no code injected.',
      'And the parameterized lane ships the "%" as a typed value too. But a value inside a LIKE pattern is still a PATTERN. The flood persists until the code escapes the metacharacters (the driver’s like-escape) or bounds the input.',
      'Hence the wall stops code injection at every site. The pattern lane needs its own escape on top — the census’s rule, priced twice.',
    ],
    answer: '"%" floods the concatenated LIKE to 5 rows; the lane plus the like-escape restores the honest search',
  },
  {
    kind: 'para',
    text: 'The truth-table walk earns its place as a derivation of its own. The exam’s hardest injection question is not “what floods” but “why does THAT predicate flood”. The answer is operator precedence plus three-valued logic — both priced seats ago. Now walk it.',
  },
  {
    kind: 'derivation',
    title: 'Why the quote-break floods: precedence and the tautology',
    statement:
      'The built predicate is: name = "" OR "1"="1" AND pin = "<typed>". Claim: it is TRUE for every member row, whatever any pin holds.',
    steps: [
      {
        label: 'Bind the AND first',
        formula: '(name = "") OR ("1"="1" AND pin = "<typed>")',
        explanation:
          'SQL’s operator precedence binds AND tighter than OR. So the engine parses the two disjuncts — not the left-to-right reading the attacker’s text suggests. The pin check rides INSIDE the second disjunct, guarded by the tautology.',
      },
      {
        label: 'Price the first disjunct',
        formula: 'name = "" is FALSE for all five rows',
        explanation:
          'No member carries the empty name. The empty-string row does not exist in the club — seat 3.2’s empty-string-versus-null honesty. So the first disjunct contributes nothing.',
      },
      {
        label: 'Price the second disjunct',
        formula: '"1"="1" is TRUE — and TRUE AND anything is the anything',
        explanation:
          'The string one equals the string one: true, always. So the second disjunct reduces to the pin comparison itself — TRUE AND (pin matches) = (pin matches); TRUE AND (pin differs) = (pin differs). The disjunct is true exactly when the pin matches… which sounds safe, until the attacker ships the pin lane the same break.',
      },
      {
        label: 'Price the attacker’s full input',
        formula: "' OR '1'='1' -- on BOTH lanes collapses the AND",
        explanation:
          'The comment trick swallows the pin clause entirely. So the predicate reduces to (name = "") OR (true) — true for every row. The flood is the truth table: five false first-disjuncts, five true second-disjuncts, five rows returned.',
      },
    ],
    result:
      'The flood is not luck. Precedence groups the tautology with the pin. The tautology is true per row. The OR lets it through — the pinned arithmetic of five rows from a gate meant to pass one.',
  },
  {
    kind: 'para',
    text: 'And the honest gate’s truth table closes the contrast with the same rigor: (name = ? AND pin = ?) with both attacker strings riding lanes. name = "x" OR "1"="1" is FALSE for all five members — no name holds that 12-character string. And FALSE AND anything is FALSE, per row. Five verdicts, five false, an empty result. The wall did not block the input — it changed the grammar the input is read in. In the honest grammar, the attacker’s text is simply a name nobody has.',
  },
  { kind: 'heading', text: 'The discipline picture, and the doorstep' },
  {
    kind: 'para',
    text: 'The seat closes by assembling its three homes into one discipline. Code lives in PROCEDURES: the logic the whole club shares — the fine convention, the accrual rules — stored once, owned by the DBA, called by value. Reactions live in TRIGGERS: the automation no caller should have to remember — the zero-fee opener — bound to its table and event, firing itself exactly once, atomically with its cause. And data NEVER lives as code. Every value rides a lane. Every lane is typed. Every typed value is inert. That is the wall that makes the quote-break a harmless string instead of a second SQL statement. The GATE lens reads the same picture: the injection recognition — which input breaks the predicate, and what floods out — is the standing security-adjacent set, and the defense census is its answer key.',
  },
  {
    kind: 'para',
    text: 'Two named doorsteps close the chapter’s working arc. The transactions echo stands where it has stood since seat 3.2. The trigger’s atomicity is a taste of the transaction contract — many writes, one unit, all-or-nothing — and ch.8 owns the full price. And the ch.4 doorstep is the chapter’s true exit. Seven seats of SQL have written, moved, guarded and stored the club’s data. Every letter of that SQL answers to a schema somebody DESIGNED — which tables exist, which keys identify, which references bind. That design act — the entity-relationship craft that turns a club’s world into a schema worth declaring — is the next chapter’s subject. The standing GATE sets all ride on it: the SQL writing, the nested subqueries, the constraint violations, the injection recognition. The standard voice has been learned. The next chapter teaches what it should say.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club runs call add_fine("m3", "Vastra", 70) on the five-row fee ledger, which sums 510. After the call, the ledger —',
        options: ['still holds 5 rows; procedures only read', 'holds 6 rows, summing 580', 'holds 6 rows, summing 540', 'is refused — procedures cannot write', 'holds 7 rows, summing 580'],
        answer: 4,
        explain: 'the procedure PERFORMS work: its body inserts (m3, Vastra, 70.00, today), so the ledger walks to six rows and the sum walks 510 + 70 = 580. Procedures are write-capable by definition — the function, not the procedure, is the returning twin. Pick 540 and you priced a 30-rupee call.',
      },
      {
        q: 'The loan-arrival trigger is declared after insert on loan … begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end. A bulk insert of THREE loan rows fires the trigger —',
        options: ['never — triggers skip bulk inserts', 'once for the whole statement', 'three times, once per row', 'six times — two tables touched', 'five times — once plus the bulk bonus'],
        answer: 2,
        explain: 'for-each-row semantics: the event fires once PER ROW. Three inserted loans light the lamp three times, and three zero-fee rows appear — each atomic with its own insert. Skipping bulk inserts and once-per-statement firing are the two misreadings. Six counts the tables, not the firings.',
      },
      {
        q: 'A login builds its query by string concatenation, and the typed input is " OR "1"="1. The predicate the engine runs —',
        options: ['selects the one intended member', 'selects no row — the quote is a syntax error', 'is true for EVERY row — all 5 return', 'selects only the Pune members', 'selects every row twice'],
        answer: 3,
        explain: 'the typed quote closes the string early, and the OR "1"="1" clause rides in as new code — a tautology, true for every row, the pin never checked. The pinned flood returns all five member rows, not one. The one-row answer is the honest gate. The syntax-error answer forgets that the break forms a LEGAL statement. The Pune filter is seat 3.5’s view story.',
      },
      {
        q: 'The primary defense — the one that makes the tautology structurally impossible — is —',
        options: ['input validation on the login field', 'the parameterized query (prepared statement)', 'least privilege on the login account', 'a stored procedure for every read', 'a deny-list of quote characters'],
        answer: 1,
        explain: 'the prepared statement compiles the structure BEFORE any value exists. The input rides a typed lane and is never parsed as SQL, so the tautology cannot form — the OWASP register’s first line. Validation narrows the fence. Least privilege limits the blast radius. Procedures shrink the surface — supports all, but none makes the break structurally impossible.',
      },
      {
        q: 'Under least privilege, the login path runs under an account that can read member and nothing else. The attacker floods the login with the tautology. The blast radius is —',
        options: ['every table the connection can touch', 'read-only access to member — nothing more', 'the whole club schema — grants do not bind attacks', 'nothing — least privilege prevents the flood', 'member plus fee — the write path it needs'],
        answer: 0,
        explain: 'least privilege does not prevent the flood — the parameterized wall does that. It limits the DAMAGE: the flooded read touches member only, and any stacked drop is refused at the grant tree. The all-tables answer prices an over-privileged account. Grants-bind-nothing forgets seat 3.5 entirely.',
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
            q: 'Distinguish the function from the procedure. Give one club witness of each, and state where each may be used.',
            solution: [
              'Take the one-word distinction first. A function RETURNS a value. A procedure PERFORMS work.',
              'So the club’s function witness is a fees_total — returning the ledger sum 510, or 580 after the fine — usable INSIDE a select, exactly where seat 3.3’s built-ins lived: select name, fees_total() from member.',
              'Now the procedure witness is add_fine — it inserts the sixth fee row and is called standalone: call add_fine("m3", "Vastra", 70).',
              'And the usage law follows: a function may ride inside a query, because it produces a value. A procedure may not — it produces a side effect. The exam asks for both halves.',
              'Hence function = returns, usable in queries; procedure = performs, called standalone. Two storage homes for logic, both in the census.',
            ],
            answer: 'function returns a value (fees_total → 510, usable in select); procedure performs work (add_fine, called standalone)',
          },
          {
            q: 'State the event-condition-action census for the club’s loan-arrival trigger. Name the event, the condition and the action.',
            solution: [
              'Take the declaration: create trigger loan_arrival after insert on loan for each row begin atomic insert into fee values (new.mid, new.film, 0, curdate()) end.',
              'So the EVENT is the insert on loan — the statement kind, and the table the trigger is bound to.',
              'Now the CONDITION is the implicit success of the event — no where-style gate here. Every inserted loan row qualifies. A conditional trigger would gate the body to chosen rows.',
              'And the ACTION is the atomic body — insert the zero-fee row (new.mid, new.film, 0, curdate()) — riding inside the triggering statement’s transaction.',
              'Hence event = insert on loan, condition = every inserted row, action = the atomic zero-fee write. The census, in one declaration.',
            ],
            answer: 'event: insert on loan; condition: every inserted row; action: the atomic zero-fee insert',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The club bulk-inserts three loan rows (m6 Gulaab, m6 Beta, m2 Navrang). Count the trigger firings and the fee rows that appear. Then state what begin atomic guarantees if the THIRD insert fails its foreign-key check.',
            solution: [
              'Take the firing law first: for-each-row semantics — one firing per inserted row.',
              'So three rows inserted means three firings, and three zero-fee rows appear: (m6, Gulaab, 0), (m6, Beta, 0), (m2, Navrang, 0).',
              'Now the atomicity question: each firing’s write is atomic with ITS OWN insert. The trigger’s write rides inside that row’s transaction.',
              'And if the third insert fails its foreign-key check — say m2 Navrang references a film the loan table refuses — the third firing never happens. The first two firings’ writes STAND, because each insert was its own unit.',
              'Hence three firings and three fee rows. A failed third insert costs only the third — atomicity binds firing to insert, one unit each.',
            ],
            answer: '3 firings, 3 zero-fee rows; a failed third insert costs only its own firing — the first two stand',
          },
          {
            q: 'State what grant execute on add_fine to clerk allows and refuses, and why the arrangement is least privilege worn as architecture.',
            solution: [
              'Take the grant first: execute on ONE procedure — the clerk may call add_fine with three values.',
              'So the allowed surface: fine a member, through the body the DBA wrote. The insert inside it runs with the procedure’s own rights.',
              'Now the refusals: no select on fee — the clerk cannot browse the ledger. No direct insert — the fee table is unreachable by hand. No DDL anywhere.',
              'And the architecture point: the attacker-facing surface is the procedure’s signature — three typed parameters. The touched surface is the body. The injection has no concatenation hole to enter, because the caller never writes SQL.',
              'Hence one door, one body, values only. Least privilege narrows you to the exact work the club intended — and nothing beside it.',
            ],
            answer: 'allows the call with values; refuses ledger reads and direct writes — the signature is the whole surface',
          },
          {
            q: 'The login form builds select * from member where name = "<typed>". The typed value is x"; drop table fee; --. Explain what the engine would run, and why the parameterized wall makes the same input harmless.',
            solution: [
              'Take the string-built form first: the typed quote closes the name string early. The engine receives THREE statement pieces — the select with name = "x", then drop table fee, then a comment swallowing the rest.',
              'So on engines that allow stacked statements, the drop RUNS. The fee relation leaves the catalog — the injection has become a DDL attack.',
              'Now the parameterized wall: the structure ... where name = ? is compiled FIRST, and the typed value rides the lane as one string.',
              'And the same input through the lane is a 24-character NAME that matches nobody. The quote, the semicolon and the dash are inert characters inside a value — never parsed as code.',
              'Hence string building turns data into a second statement. The wall turns the same text into a strange name — the structural difference the census pins.',
            ],
            answer: 'string-built: the drop executes; parameterized: the input is an inert name value matching nobody',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The DBA argues the check constraint check (amount >= 0) makes a before-insert trigger on fee redundant. The app team argues the trigger adds value. Price BOTH sides and state where the boundary sits.',
            solution: [
              'Take the constraint side first: the check runs on EVERY write, insert and update alike. It is declarative, it cannot be forgotten, and the engine enforces it before the row lands.',
              'So for the promise "a fine is never negative", the check is strictly stronger. A before-insert trigger guards inserts only, unless also written for update — two declarations to maintain where one suffices.',
              'Now the trigger side’s honest value: a trigger can DO what the check cannot. It can rewrite the row — clamp a negative amount to 0. It can log the attempt. It can veto with a custom error message the check cannot phrase.',
              'And the boundary sits on seat 3.5’s own line. What the constraint language can SAY, declare as a constraint — the engine’s police, zero code. Only what it cannot say — clamping, logging, side effects — belongs in the trigger.',
              'Hence for the negative-amount promise the DBA wins — declare the check. The team’s trigger earns its keep only when the club wants the clamp or the audit: logic, not the promise itself.',
            ],
            answer: 'the check is the right home for the promise; the trigger earns its place only for clamp/log/veto behavior the constraint cannot express',
          },
          {
            q: 'Walk the full defense for the club’s login: the naive form floods all five member rows. Write the two-part fix — the prepared structure and the lane shipment. Then state what the attacker’s exact input becomes at the engine.',
            solution: [
              'Take the broken form first: sql = "...where name = \'" + typed + "\' and pin = \'" + typed2 + "\'" — the concatenation invites the quote-break.',
              'So the fix’s first part compiles the structure before any value exists: prepare select * from member where name = ? and pin = ?. Two lanes; the predicate fixed at compile time.',
              'Now the second part ships the values through the lanes: execute with ("x\" OR \"1\"=\"1", whatever-was-typed). The strings arrive as typed values.',
              'And at the engine the attacker’s exact input becomes a NAME VALUE — the 12-character string whose quote is an ordinary character. It is compared against every row’s name and matches nobody: one row returned, the empty set, no flood.',
              'Hence the tautology is structurally impossible: the predicate was compiled before the data existed. The wall holds, and least privilege plus validation stand behind it.',
            ],
            answer: 'prepare the two-lane structure, ship the values through the lanes; the quote-break becomes an inert name matching nobody',
          },
          {
            q: 'The club ships a bulk insert of two loan rows under the loan-arrival trigger. State the fee rows that appear. Then price the deny-list counter-proposal (“reject any input containing a quote character”) against the parameterized wall.',
            solution: [
              'Take the bulk event first: two loan rows inserted means two AFTER INSERT lamp-lightings — for-each-row semantics.',
              'So two zero-fee rows appear, each atomic with its own insert: (row1.mid, row1.film, 0, today) and (row2.mid, row2.film, 0, today).',
              'Now the deny-list proposal: rejecting inputs containing quote characters blocks the classic break. It also blocks the honest patron named O’Brien, whose apostrophe is simply a name.',
              'And the parameterized wall ships O’Brien safely — a typed value, inert — AND the quote-break safely, a typed value matching nobody. The wall stops every input of any content; the list stops two.',
              'Hence the deny-list is a fence inside the wall, never the wall. It denies known sins. It denies honest data. And it trusts the next unlisted trick — the census keeps parameterization primary.',
            ],
            answer: 'two firings, two zero-fee rows; the deny-list breaks honest names and misses unlisted tricks — the wall is structural',
          },
          {
            q: 'The attacker ships the tautology through the login lanes AFTER the club parameterizes. Walk the honest gate’s five verdicts. Then state the exact result the app receives.',
            solution: [
              'Take the compiled structure first: name = ? AND pin = ? — the predicate fixed before the values existed.',
              'So the lanes carry the attacker’s two strings as typed values. The name lane holds the 12-character break text; the pin lane, whatever followed.',
              'Now the engine compares per row: no member’s name equals that 12-character string. So the first conjunct is FALSE for all five rows.',
              'And FALSE AND anything is FALSE — the pin never even decides a verdict. Five rows, five false, the where gate passes nothing.',
              'Hence the app receives the empty result — a login that named nobody. That is the correct answer for an input that was code in one grammar and is merely a strange name in the other.',
            ],
            answer: 'five false verdicts, an empty result — the tautology cannot form in the lane grammar',
          },

        ],
      },
    ],
  },  {
    kind: 'para',
    text: 'The discipline picture’s last plate is the review habit. Every stored object in the catalog — procedure or trigger — is audited the way the seats audited the queries. Read the signature: what comes in, what goes out. Read the body: what it computes, what it writes, which tables it touches. Then price the failure: what happens when the body’s assumptions break. The club’s three objects audit clean. add_fine writes one row. add_fine_checked writes one row under a guard. loan_arrival writes one row per insert, atomically. Three small, legible, single-purpose bodies — the stored-logic style the chapter teaches. Procedures and triggers are infrastructure, and infrastructure earns your trust by being small enough to audit at a glance.',
  },
]

const lesson36: Lesson = {
  id: 'db-procedures-triggers-injection',
  number: '3.6',
  title: 'Stored Procedures, Triggers and the SQL-Injection Risk',
  concepts: [
          'Functions and procedures: the stored logic',
          'The add_fine walk and the function-versus-procedure split',
          'Triggers: event, condition, action, begin atomic',
          'The quote-break: the injection tautology priced at 5 rows',
          'The defense census: parameterize, procedure, least privilege, validate',
  ],
  objectives: [
          'Author and call add_fine: the ledger walks 510 to 580',
          'Distinguish function from procedure by return versus work',
          'Fire the loan-arrival trigger exactly once and price the atomicity guarantee',
          'Reconstruct the quote-break tautology: the where gate floods to all 5 rows',
          'Apply the defense census: parameterize first, then procedure, privilege, validation',
  ],
  prerequisites: ['db-views-constraints-authorization'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-sks7e-ch4-5', 'cs-db-owasp', 'cs-db-gate-s9'],
  blocks: [
    ...blocks36a,
    ...blocks36b,
    ...blocks36c,
  ],
}
// ---------------------------------------------------------------------------
// seat 37 part part-db37-a.ts
// ---------------------------------------------------------------------------

// part-db37-a.ts — CS RUN 55, seat 3.7 'The Craft Census: Queries Written',
// first third: the opening (seven seats of syntax, one seat of craft — the
// whole club world on the table, the S9 muscle built the honest way:
// write, run, check) and the single-relation set (four warm-up questions,
// four shapes: the classic-out join, the two-plus-member cities, the
// max-fine nest, the multi-copy films). Registry: the builder
// db37QueryTableSvg is defined here and used by this file's figure only;
// the lesson's other builders live in their own parts (db37TrapLadderSvg in
// part b; db37PipelineSvg and the verification board in part c, with the
// solution figures). Ground: cs-db-sks7e-ch3 + cs-db-gate-s9.
// Study-never-reproduce absolute: our own census, our own walks.

function db37QueryTableSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rows: { en: string; sql: string; res: string }[] = [
    { en: 'which members have a classic out?', sql: "member join loan · where genre = 'classic'", res: 'Ana, Divya — 2 rows' },
    { en: 'which cities hold two or more members?', sql: 'group by city · having count(*) &gt; 1', res: 'Delhi, Pune — 2 rows' },
    { en: 'which fine is the most expensive?', sql: 'amount = (select max(amount) from fee)', res: 'Ravan · 260 — m2' },
    { en: 'which films are out at two copies or more?', sql: 'group by film · having count(*) &gt; 1', res: 'Ravan, Sahib — 2 each' },
    { en: 'which members hold two discs?', sql: 'group by mid · having count(*) = 2', res: 'Cara — 1 row' },
    { en: 'which halls screen the thriller?', sql: "screening · where film = 'Vastra'", res: 'Beta — 1 row' },
    { en: 'what does each city owe, in all?', sql: 'join fee · group by city · sum(amount)', res: '250 · 260 · 0' },
    { en: 'what is the average city debt?', sql: 'avg over the three group sums', res: '170 = 510 ÷ 3' },
  ]
  const rowH = 44
  const y0 = 92
  const band = (i: number): string =>
    `<rect x="16" y="${y0 + i * rowH}" width="748" height="${rowH}" fill="#e2e8f0" fill-opacity="${i % 2 === 0 ? 0.3 : 0.14}"/>`
  const headCell = (x: number, w: number, cx: number, t: string): string =>
    `<rect x="${x}" y="56" width="${w}" height="26" rx="5" fill="#2563eb"/>` +
    `<text x="${cx}" y="74" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">${t}</text>`
  return (
    `<svg viewBox="0 0 780 496" role="img" aria-label="The craft census on one plate: eight rows, each carrying an English question, the SQL shape that answers it, and the engine-checked result. The questions run: which members have a classic out, answered by the member-loan join with the genre gate, returning Ana and Divya, two rows; which cities hold two or more members, answered by group by city with having count greater than one, returning Delhi and Pune; which fine is the most expensive, answered by the equality nest against the maximum amount, returning Ravan at 260 held by m2; which films are out at two copies or more, answered by group by film with the same having gate, returning Ravan and Sahib at two each; which members hold two discs, answered by group by mid with having count equals two, returning Cara; which halls screen the thriller, answered by a simple predicate on screening, returning Beta; what each city owes, answered by the join-group-sum roll-up, returning 250, 260 and 0; and what the average city debt is, answered by averaging the three group sums, returning 170. A footer names the plate as the lesson's map and the GATE Section 9 lens.">` +
    `<rect x="16" y="14" width="748" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="35" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE CRAFT CENSUS — eight questions · eight shapes · eight engine-checked results</text>` +
    headCell(16, 284, 158, 'the English question') +
    headCell(308, 244, 430, 'the SQL shape') +
    headCell(560, 204, 662, 'the engine-checked result') +
    rows
      .map((r, i) => {
        const y = y0 + i * rowH + 27
        return (
          band(i) +
          `<text x="30" y="${y}" font-family="${font}" font-size="11" fill="#94a3b8">${i + 1}</text>` +
          `<text x="46" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r.en}</text>` +
          `<text x="316" y="${y}" font-family="${font}" font-size="11.5" fill="#334155">${r.sql}</text>` +
          `<text x="568" y="${y}" font-family="${font}" font-size="12" font-weight="600" fill="#059669">${r.res}</text>`
        )
      })
      .join('') +
    `<rect x="16" y="452" width="748" height="34" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="466" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#334155">read the plate as the lesson’s map — the two sets below earn every line, and the close re-prints the whole register earned</text>` +
    `<text x="390" y="480" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">the examination lens: GATE CSE Section 9 — SQL query writing and nested subqueries, walked on one club</text>` +
    `</svg>`
  )
}

export const blocks37a: Block[] = [
  { kind: 'heading', text: 'The Chapter’s Gym: Seven Seats of Syntax, One Seat of Craft' },
  { kind: 'para', text: 'Six seats built machines. Say them in one breath now, because this seat exercises every one of them at once. Seat 3.1 walked the query’s basic structure — the select-from-where pipe, the bag honesty and its keyword distinct, the like patterns, order by, the set operations, the null ladder. Seat 3.2 taught the declarations and the movements — create table with its type census, insert, update, delete, alter, drop — the statements that give the club its tables and change them. Seat 3.3 opened the function toolbox: the math, text and date families and the aggregate five. Seat 3.4 built the grouping engine — group by, the having gate, and the nested subquery in its membership, correlation, scalar and derived-table forms. Seat 3.5 promised integrity and bounded access — the five constraint families, views as virtual relations, grant and revoke. Seat 3.6 stored logic in the schema — procedures, triggers — and named the injection risk with its parameterized defense. All of it syntax. Clauses and calls, each priced on the club in isolation. Here you pick the machines up and use them together.' },
  { kind: 'para', text: 'This seat runs the gym, and it runs it your way. Picture a scavenger hunt at home. Written clues tell you which drawer to open and which box to check. You walk the clues in order, then you count what you found — no guessing allowed. That is the whole skill, and it has a name: **craft**, the judgment that looks at an English question and sees, before any typing, which tables the answer must touch, which shape the query must wear, and what the engine must return. The machines are exercised together now, under examination conditions, against the whole club world at once. The craft is examined in two standing formats, and both are walked here. **Predict-the-output** hands you a query and a pinned world and asks for the result — the engine run in your head, row by row. **Find-the-bug** hands you a query that almost works and asks for the failure and its fix — the trap recognized, the clause repaired. Both formats live on one method, and the method is the seat’s spine: write, run, check. On paper, the run is a mental walk over real rows. The check is a census against a world small enough to hold in your head.' },
  { kind: 'para', text: 'The world is the whole club, and it is on the table below — all four relations, in the declared club year 2026. Nothing is invented for this seat. Member and loan are chapter 2’s pinned rosters. Fee is the fines ledger the declaration seat created and the function and aggregation seats walked. Screening is the schedule, and its March rotation is stated honestly beside the table. Why keep the world this small? So you never have to trust a query. A query answered against a world you can hold in your head can always be checked by hand. Five members, five loans, five fines, four screenings — every result in this lesson is checkable by hand, and every one was checked before this prose was written.' },
  { kind: 'terms', items: [
    { term: 'craft', def: 'your judgment as the query-writer: read an English question into tables, shape and expected result before you type, then verify the engine’s answer row by row. Plan the hunt before you walk it, and count your finds at the end. This seat’s whole subject.' },
    { term: 'predict-the-output', def: 'the examination format that hands you a query and a pinned world and asks for the result. You answer it honestly by walking the clauses in the engine’s reading order — from, then where, then select, then group, then gate. One row at a time, no skipping.' },
    { term: 'find-the-bug', def: 'the examination format that hands you a query that almost works and asks for the failure and the fix. The standing bugs are the four traps this seat prices: the bag, the clause timing, the average’s denominator, the correlation direction. Learn the four, and almost-bugs stop being scary.' },
    { term: 'query shape', def: 'the family a query belongs to — single-relation filter, join, group-and-gate, nest, roll-up. You name the shape before you type; that naming is the discipline’s step two, and the warm-up set below practices exactly it. Say the shape out loud first, then write.' },
    { term: 'verification', def: 'the audit’s last mile: the result checked twice — once against the rows that built it (conservation: nothing lost, nothing doubled), once against the question that named it (the right denominator, the right noun). Count your finds twice, then trust the count.' },
  ] },
  { kind: 'table', caption: 'The roster member as pinned — five tuples over mid, name, city. The club’s year is the declared 2026. This is the same roster chapter 2 proved with, and every seat of this chapter has walked it.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The lending ledger loan as pinned — five tuples over mid, film, genre, due. Cara rides two rows (the doubling witness). Esha rides none (the drop-out witness). The two classics — Ana’s and Divya’s Sahib — open the warm-up set below.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '2026-03-02'],
    ['m2', 'Ravan', 'drama', '2026-03-05'],
    ['m3', 'Vastra', 'thriller', '2026-03-02'],
    ['m3', 'Ravan', 'drama', '2026-03-12'],
    ['m4', 'Sahib', 'classic', '2026-03-12'],
  ] },
  { kind: 'table', caption: 'The fines ledger fee, standing since the declaration seat and walked by the function and aggregation seats — five tuples over mid, film, amount. Ana’s Sahib fined 120. Bala’s Ravan fined 260 — the maximum, the warm-up set’s third witness. Cara owes 40 for Vastra and 90 for Ravan. Divya’s Sahib sits at 0, the honest zero. The amounts sum to 510 — the number the roll-up and the average trap price below. Esha appears nowhere: the drop-out witness again.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '120'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '40'],
    ['m3', 'Ravan', '90'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'table', caption: 'The screening schedule for the March rotation — 4 tuples over hall, hour, film: two halls against two evening slots, one screening per cell. The {hall, hour} composite key is the same shape chapter 2 priced on opening week’s grid. The March bill rotates. The hit Sahib still plays twice. Ravan holds Aurora’s late slot. And the thriller Vastra — the club’s thriller by loan’s own genre census — has booked Beta’s early hour. One warm-up in the next section lives on this table.', head: ['hall', 'hour', 'film'], rows: [
    ['Aurora', '18:00', 'Sahib'],
    ['Aurora', '21:00', 'Ravan'],
    ['Beta', '18:00', 'Vastra'],
    ['Beta', '21:00', 'Sahib'],
  ] },
  { kind: 'para', text: 'The figure below is the seat’s wall chart: the whole craft census on one plate. Eight questions in the English the club’s treasurer would actually ask, the SQL shape each one wears, and the result each returns — every result engine-checked on the world you just read. Nothing on the plate is proved yet; that is what the lesson is for. Treat the plate as a treasure map with steps: you walk the steps in order, and each step earns the next. The next section walks the first four lines — the warm-up set, where the craft is learning to name a shape — and the section after walks the last four, where the shapes stack into joins over groups and averages over groups of sums. The close returns to this plate and re-prints the whole register with every line earned. That habit is what the examination rewards: the register exists twice, once as a promise and once as a proof.' },
  { kind: 'figure', caption: 'The craft census on one plate: eight questions in English (left), the SQL shape each wears (middle) and the engine-checked result each returns (right). The plate is the lesson’s treasure map with steps — the two sets below walk the lines in order, and the close re-prints the whole register with every line earned.', svg: db37QueryTableSvg() },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lines cross this seat', text: 'GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 carries the same ground in its own wording. This seat is the rung’s whole service. The predict-the-output and find-the-bug formats are its two halves. The four standing traps get a ladder of their own in the middle third. And every query on the census plate is the kind of line the papers set — short English, small world, exact result. The nest on line 3 and the roll-up on lines 7 and 8 serve the subquery half of the S9 line.' },

  { kind: 'heading', text: 'The Single-Relation Set: Four Warm-Ups, Four Shapes' },
  { kind: 'para', text: 'The warm-up set is four questions. Each is short enough to hold in one clause-family, and each wears a different shape — that is the point of the set. Your first move is naming the shape before you type. Is this a plain filter over one relation? A join with a row gate? A count-per-class with a group gate? Or a nest that computes a value before the rows are tested? Two of the four questions here are genuinely single-relation. The other two only look so, and the look lies. A fact split across two ledgers forces the join. A fact defined as the largest of something forces the nest. Seeing that split in the English, before a word of SQL is written, is the warm-up’s whole lesson — and the census plate’s first four lines are its witnesses.' },
  { kind: 'para', text: 'First question: *which members have a classic out?* Read the English as the discipline’s step one — name the tables. The answer must carry a name, and names live in member. It must also test a genre, and genres live in loan. No single ledger holds both facts, so the join is forced. Pair them like socks from two drawers, matched on the same mid thread: member join loan — the same five matched pairs the join seat priced: Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Step four fills the predicate: the genre gate, where genre = ‘classic’, read once per matched pair. Two pairs pass — Ana’s Sahib and Divya’s Sahib, the ledger’s two classic rows — and the projection hands back their names. The shape: a join with a row gate. Nothing subtler is needed.' },
  { kind: 'algorithm', title: 'The classic-out query — a join with a row gate', lines: [
    { code: 'select name', note: 'the projection — the name column, from member’s side of the join' },
    { code: 'from member join loan on member.mid = loan.mid', note: 'the join — five matched pairs form on the mid thread; Esha builds no pair and drops' },
    { code: "where genre = 'classic';", note: "the row gate — read once per pair; the two classic rows pass, the thriller and the dramas fail" },
  ], note: 'The result is two rows: Ana and Divya, the pinned classic holders. The gate runs after the join, so it sees matched pairs, not members. That is the craft point the derivation prices next.' },
  { kind: 'table', caption: 'The result of the classic-out query: 2 rows — Ana and Divya, the two members whose loan rows carry genre classic. Cara has two loan rows, but neither is a classic. Bala’s is a drama. Esha has no loan rows at all.', head: ['name'], rows: [
    ['Ana'],
    ['Divya'],
  ] },
  { kind: 'derivation', title: 'The classic-out census, priced', statement: 'The query’s whole arithmetic is a four-stage census — pair, match, gate, project. Each stage is one clause of the written form.', steps: [
    { label: 'Pair the ledgers', formula: '5 \\times 5 = 25', explanation: 'the comma-shaped product of the two five-tuple relations would build 25 pairings before any test runs. The join spelling skips this stage; the engine’s reading never forgets it.' },
    { label: 'Keep the matches', formula: '25 \\rightarrow 5', explanation: 'the mid gate keeps exactly the matched pairs — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. These are the five rows the join seat pinned, with Esha dropping and Cara doubling.' },
    { label: 'Gate the genre', formula: '5 \\rightarrow 2', explanation: 'the where clause reads genre once per pair. The two classic rows pass (m1’s Sahib, m4’s Sahib). Cara’s thriller and drama both fail. Bala’s drama fails.' },
    { label: 'Project the names', formula: '2 \\text{ rows: } \\{\\text{Ana}, \\text{Divya}\\}', explanation: 'the select clause hands back one name per surviving pair. No duplicate arises, because each classic row belongs to a different member. Notice the luck; do not assume it.' },
  ], result: '25 pairings → 5 matches → 2 classics → 2 names — the query’s whole census. Each stage is one clause of the written form, and every count is checkable on the pinned ledgers.' },
  { kind: 'para', text: 'The derivation’s last step hides the warm-up’s first trap, so say it plainly. Before the genre gate, the join holds 5 rows for 4 borrowers — Cara rides twice, the doubling witness in its natural home. The genre gate happens to keep one row per member, so the final answer lists no one twice. But that is a fact about this world, not a law of the shape. Had Cara held two classics, the query would have printed her twice — and the English, *which members*, is a set question that wants her once. So train the reflex: read the question’s noun. **Which** names a set, and a set answer wants distinct or the confidence that no duplication can arise. **How many** and **the rows** name a bag, and the multiplicities are the honest answer. Seat 3.1 priced the bag-versus-set choice on one column. The join multiplies the same choice — and the multiplication is exactly why the trap earns its rung on the ladder ahead.' },
  { kind: 'para', text: 'Second question: *which cities hold two or more members?* Read the English for its verb. Hold more than one is a count per class, tested after the count — the grouping engine’s exact job, seat 3.4’s machine re-run as craft. The groups form first: Pune holds Ana and Cara, Delhi holds Bala and Esha, Nashik holds Divya alone — counts 2, 2, 1. Then the group gate: having count(*) > 1 refuses the group whose count is 1. Picture three piles of mail sorted by street, then keep only the streets that got two letters. The row gate cannot do this job, and the reason is timing. Where reads rows one at a time, and no single row of member has a count. The count exists only after the groups form. That timing distinction is the ladder’s second rung. Here it is enough to feel the shape: group, then gate the groups.' },
  { kind: 'algorithm', title: 'The multi-member cities — a group with a group gate', lines: [
    { code: 'select city, count(*)', note: 'the class and its count — one row per group, the count as evidence' },
    { code: 'from member', note: 'one relation — the shape is honest this time' },
    { code: 'group by city', note: 'the splitter forms one group per distinct city: Pune, Delhi, Nashik' },
    { code: 'having count(*) > 1;', note: 'the group gate — read once per group, after the groups exist; Nashik’s 1 is refused' },
  ], note: 'The result carries the counts as evidence. An answer that shows its arithmetic is an answer a treasurer can audit — and the examination can mark.' },
  { kind: 'table', caption: 'The result of the multi-member cities query: 2 rows — Delhi and Pune, each counting 2. Nashik’s group formed with count 1 and failed the gate. The group-by also collapsed the city bag (Pune twice, Delhi twice in the raw column) into one row per class.', head: ['city', 'count(*)'], rows: [
    ['Delhi', '2'],
    ['Pune', '2'],
  ] },
  { kind: 'para', text: 'Third question: *which fine is the most expensive — and who owes it?* The English hides two questions in one breath, and the craft hears both. First compute the largest fine — a value, not a row. Then find the row or rows that carry that value. Only then reach for the name. The value is the nest’s work. The inner query select max(amount) from fee reads the ledger’s five amounts — 120, 260, 40, 90, 0 — and freezes 260, one value, before the outer query runs a single row. The outer test is the equality the freeze earns: where amount = (select max(amount) from fee). Step four fills the rest: the join back to member on the mid thread converts the surviving mid into the name the treasurer asked for. And one craft note is worth its own sentence: the equality is not the greater-than. where amount > (select avg(amount) from fee) answers a different question — the above-average fines, which on this ledger are Ravan’s 260 and Ana’s Sahib at 120. The equality answers *the* maximum, exactly and only.' },
  { kind: 'algorithm', title: 'The max-fine query — a nest plus the join back', lines: [
    { code: 'select name, film, amount', note: 'the name for the treasurer, the film and amount as evidence' },
    { code: 'from fee join member on member.mid = fee.mid', note: 'the join back — the fine carries a mid; the name lives one thread away in member' },
    { code: 'where amount = (select max(amount) from fee);', note: 'the nest — the inner query freezes 260 first; the equality keeps exactly the row or rows that carry it' },
  ], note: 'The result is one row: Bala, Ravan, 260 — the pinned maximum, m2’s fine. Had two members tied at the top, the equality would keep both rows. The shape is honest about ties by construction.' },
  { kind: 'table', caption: 'The result of the max-fine query: 1 row — Bala’s Ravan at 260, the ledger’s largest fine. The nest computed 260 before the outer where read a single row. The join back translated m2 into the name.', head: ['name', 'film', 'amount'], rows: [
    ['Bala', 'Ravan', '260'],
  ] },
  { kind: 'para', text: 'Fourth question: *which films are out at two copies or more?* Read the shape, and it is the second question again, re-keyed: a count per class, tested after the count. But the class is now the film, and the relation is now loan. The groups form over the ledger’s five rows: Sahib holds m1’s and m4’s rows, Ravan holds m2’s and m3’s, Vastra holds m3’s single thriller — counts 2, 2, 1. The gate count(*) > 1 refuses Vastra’s group. The craft’s quiet reward is the reuse. One shape, learned once on cities, answers again on films with only the key changed. That reuse is what the exam’s predict-the-output format actually tests: can you see the old shape inside the new English?' },
  { kind: 'algorithm', title: 'The multi-copy films — the same shape, re-keyed', lines: [
    { code: 'select film, count(*) as copies_out', note: 'the class and its count — the alias names the evidence column' },
    { code: 'from loan', note: 'the ledger is the range — the copies are loan rows, one per disc out' },
    { code: 'group by film', note: 'the splitter forms one group per distinct film: Sahib, Ravan, Vastra' },
    { code: 'having count(*) > 1;', note: 'the group gate — Vastra’s single row is refused; two groups pass' },
  ], note: 'The result is two rows: Ravan and Sahib, two copies out each. The pin’s phrasing — films out at more than one copy — is the gate written in English. The query is its translation.' },
  { kind: 'table', caption: 'The result of the multi-copy films query: 2 rows — Ravan (m2’s and m3’s rows) and Sahib (m1’s and m4’s rows), each counting 2. Vastra’s group of 1 failed the gate. Note the counts are of loan ROWS — the bag discipline again: two members holding one copy each make one film count 2.', head: ['film', 'copies_out'], rows: [
    ['Ravan', '2'],
    ['Sahib', '2'],
  ] },
  { kind: 'example', title: 'Illustration 1. Run the single-relation set cold — four questions, four shapes, one census each.', steps: [
    'Take the world as pinned: five members over three cities, five loans over four films, five fines summing to 510, four screenings over two halls. The four English questions sit on the census plate’s top half.',
    'So, question one, the classic out: the join builds five matched pairs, the genre gate keeps the two classic rows, and the projection returns {Ana, Divya}. A join with a row gate, 2 rows.',
    'Now, question two, the multi-member cities: group by city forms Pune 2, Delhi 2, Nashik 1, and having count(*) > 1 refuses Nashik. A group with a group gate, returning {Delhi, Pune}.',
    'Check questions three and four, the nest and the re-key: the inner max freezes 260 from the amounts 120, 260, 40, 90, 0, and the equality plus the join back returns Bala · Ravan · 260. Then group by film over loan returns Ravan 2 and Sahib 2 — one shape learned on cities, re-keyed to films.',
    'Hence the warm-up’s lesson: four English questions, four shapes — join-with-gate, group-with-gate, nest-plus-join-back, group-re-keyed. Every result is priced by a census small enough to run in your head.',
  ], answer: '{Ana, Divya} · {Delhi, Pune} · Bala, Ravan, 260 · {Ravan 2, Sahib 2} — four shapes named before typing, four results checked after walking.' },
  { kind: 'callout', tone: 'warn', title: 'The distinct reflex — the question’s noun decides', text: 'The warm-up set’s quiet trap is the one the bag honesty sets. When the English says *which members*, *which cities*, *which films*, it names a set — and a set answer must not print a name twice. When it says *how many*, *the rows*, *list every loan*, it names a bag — and the multiplicities are the honest answer. The classic-out query survived without distinct only because this world’s two classic rows belong to two different members. The same query on a world where one member holds two classics needs distinct, or it lies. So read the noun before you trust a result — and read it again after, because the join can double what the gate then keeps.' },
  { kind: 'para', text: 'The warm-up set is behind you. Its four shapes — join with a row gate, group with a group gate, nest plus join back, the re-keyed group — are the vocabulary the rest of the lesson speaks without pausing. What the set did not yet do is stack the shapes. No question asked for groups built across two ledgers. No answer needed an average whose denominator was itself a count of groups. Those are the multi-relation set’s questions — the roll-up, the join back from a group, and the average trap that prices the difference between rows and cities. They are the census plate’s bottom half, waiting below. Name your shape first, then type — that habit carries every paper question.' },
]

// ---------------------------------------------------------------------------
// seat 37 part part-db37-b.ts
// ---------------------------------------------------------------------------

// part-db37-b.ts — CS RUN 55, seat 3.7 'The Craft Census: Queries Written',
// middle third: the multi-relation set (the two-loan walk with the join back,
// the thriller halls' plain filter hiding in the English, the fees-per-city
// roll-up with its conservation check, and the average city fee — 170, the
// average of the group sums, priced against the 102 average of rows) and the
// exam craft (the five-step discipline as the S9 register, the four standing
// traps as a ladder with one-line escapes). Registry: the builder
// db37TrapLadderSvg is defined here and used by this file's figure only.
// Ground: cs-db-sks7e-ch3 + cs-db-gate-s9. Study-never-reproduce absolute:
// our own census, our own walks.

function db37TrapLadderSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rungs: { color: string; name: string; bug: string; club: string; escape: string; rule: string }[] = [
    {
      color: '#7c3aed',
      name: 'THE BAG',
      bug: 'duplicates ride the default — joins multiply rows',
      club: 'the join answers 5 rows for 4 borrowers — Cara twice',
      escape: 'read the noun — distinct when the set is meant',
      rule: '‘which’ names a set · ‘the rows’ names a bag',
    },
    {
      color: '#d97706',
      name: 'WHERE–HAVING',
      bug: 'a group test written in where — before groups exist',
      club: 'where count(*) &gt; 1 on member — the engine refuses',
      escape: 'row tests in where · group tests in having',
      rule: 'timing decides: rows first, groups after',
    },
    {
      color: '#2563eb',
      name: 'AVG MIX-UP',
      bug: 'avg of rows offered as the average of groups',
      club: '102 = 510 ÷ 5 rows · the city mean = 510 ÷ 3 = 170',
      escape: 'average the group sums in a derived table',
      rule: 'the denominator names the unit — rows or cities',
    },
    {
      color: '#dc2626',
      name: 'CORRELATION',
      bug: 'the inner probe judged against the whole table',
      club: 'exists (select * from loan) — true for every member',
      escape: 'the inner where must touch the outer row',
      rule: 'one probe per outer row — verdicts flip per row',
    },
  ]
  const y0 = 84
  const rungH = 70
  return (
    `<svg viewBox="0 0 780 440" role="img" aria-label="The trap ladder: four rungs, one per standing find-the-bug trap, each carrying the bug, the club-priced instance, and the one-line escape. Rung one, the bag: duplicates ride the default result, the join answers five rows for four borrowers because Cara rides twice, and the escape is reading the question's noun and writing distinct when the set is meant. Rung two, the where-having mix: a group test written in the where clause before any group exists, such as count greater than one applied to member, which the engine refuses; the escape is row tests in where and group tests in having. Rung three, the average mix-up: the average of rows, 102, offered as the average of groups, which is 510 divided by three cities, 170; the escape is averaging the group sums in a derived table. Rung four, the correlation direction: the inner probe judged against the whole table, so an uncorrelated exists reads true for every member; the escape is an inner where that touches the outer row, one probe per outer row.">` +
    `<rect x="16" y="14" width="748" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="35" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE TRAP LADDER — four standing traps, each with its one-line escape</text>` +
    `<defs><marker id="db37tl-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>` +
    rungs
      .map((r, i) => {
        const y = y0 + i * (rungH + 12)
        const mid = y + rungH / 2
        return (
          `<rect x="16" y="${y}" width="118" height="${rungH}" rx="8" fill="${r.color}" fill-opacity="0.12" stroke="${r.color}" stroke-width="1.3"/>` +
          `<text x="75" y="${y + 22}" text-anchor="middle" font-family="${font}" font-size="11" font-weight="600" fill="#64748b">TRAP ${i + 1}</text>` +
          `<text x="75" y="${y + 44}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${r.color}">${r.name}</text>` +
          `<text x="150" y="${mid - 6}" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${r.bug}</text>` +
          `<text x="150" y="${mid + 14}" font-family="${font}" font-size="11.5" fill="#64748b">${r.club}</text>` +
          `<line x1="470" y1="${mid}" x2="484" y2="${mid}" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#db37tl-arr)"/>` +
          `<text x="492" y="${mid - 6}" font-family="${font}" font-size="12" font-weight="600" fill="#059669">${r.escape}</text>` +
          `<text x="492" y="${mid + 14}" font-family="${font}" font-size="11.5" fill="#64748b">${r.rule}</text>`
        )
      })
      .join('') +
    `<rect x="16" y="406" width="748" height="26" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="423" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the ladder is find-the-bug’s key: four traps, four escapes — each priced on the club before the paper needs it</text>` +
    `</svg>`
  )
}

export const blocks37b: Block[] = [
  { kind: 'heading', text: 'The Multi-Relation Set: Groups, Roll-Ups and the Average Trap' },
  { kind: 'para', text: 'The census plate’s bottom half asks the questions the warm-up set could not: a count built over one ledger and translated back into a name; a schedule question that turns out to be a plain filter once the tables are named; a **roll-up** — join two ledgers, group the pairs, sum each pile; and an average taken over the groups themselves — the trap the whole set exists to price. The shapes stack now. The discipline does not change: read the English, name the tables, name the shape, fill the predicates, then run the whole thing mentally row by row. What changes is that the mental run now crosses ledgers. So the run needs a census of its own — pairs formed, pairs dropped, piles filled. That census is where the craft’s honesty lives.' },
  { kind: 'para', text: 'Fifth question: *which members have exactly two discs out?* Step one names one table — the count of discs out is a property of loan rows. So the groups form over loan: group by mid builds four groups, m1 with 1, m2 with 1, m3 with 2, m4 with 1, and the gate count(*) = 2 keeps exactly m3. But the English asked for *members*, not mids — and the name lives one thread away in member. The join back is the membership nest from seat 3.4 doing craft work. The inner query produces the mid set, like a written clue that names a code. The outer query turns each code into its name. Esha, who holds no disc, never appears. No test refused her. A member with no loan rows forms no group for the gate to judge. Keep that in reach: the same silence becomes a bug the moment the question is *at most one*, and the trap is priced in the exercises below.' },
  { kind: 'algorithm', title: 'The two-loan walk — a group over loan, joined back for the name', lines: [
    { code: 'select name', note: 'the name the English asked for — the outer query’s projection' },
    { code: 'from member', note: 'the roster is the outer range; the ledger is the inner one' },
    { code: 'where mid in (select mid', note: 'the membership nest — the inner query answers first, producing a set of mids' },
    { code: 'from loan', note: 'the inner range — groups form over loan rows only, so m5 forms no group' },
    { code: 'group by mid', note: 'the inner splitter — one group per borrowing member' },
    { code: 'having count(*) = 2);', note: 'the inner gate — exactly two, as the English said; m1, m2 and m4 fail, m3 passes' },
  ], note: 'The inner query returns {m3}; the membership test keeps Cara’s row; the projection returns the name. The nesting is the shape. Each level is audited separately — inner first, outer second.' },
  { kind: 'table', caption: 'The inner query’s walk, shown as the groups it built and the gate’s verdicts: m3 alone carries count 2 and survives. The outer query then translates the surviving mid into the name — Cara.', head: ['mid (inner group)', 'count(*)', 'gate count(*) = 2'], rows: [
    ['m1', '1', 'refused'],
    ['m2', '1', 'refused'],
    ['m3', '2', 'kept'],
    ['m4', '1', 'refused'],
  ] },
  { kind: 'table', caption: 'The result of the two-loan query: 1 row — Cara, the pinned witness. The inner gate said m3; the join back said the name.', head: ['name'], rows: [
    ['Cara'],
  ] },
  { kind: 'para', text: 'Sixth question: *which halls screen the thriller?* Read the English, and step one — name the tables — is doing more work than it looks like. The word *screening* in the English is not a verb asking for a join. It is the schedule table’s own name. And the thriller is the film whose genre is thriller by loan’s census — Vastra. So the question, once the tables are named, is a single-relation filter after all: one predicate on one table, no join, no group. The craft lesson is that step one is where the shape is decided. A question that sounds relational can be a plain filter. A question that sounds plain can be a nest. The English does not wear its shape on its sleeve, and the tables it silently names decide the shape for you. The schedule below is the March rotation from the world table. Exactly one row carries Vastra, and the hall on that row is the answer.' },
  { kind: 'algorithm', title: 'The thriller halls — a plain filter hiding in the English', lines: [
    { code: 'select hall', note: 'the answer’s column — the hall on the screening that shows the thriller' },
    { code: 'from screening', note: 'step one paid off: the schedule is the range, and no second table is needed' },
    { code: "where film = 'Vastra';", note: "the simple predicate — read once per screening; three rows fail, one passes" },
  ], note: 'The result is one row: Beta, the pinned witness. The genre fact lives in loan and the title lives in screening. The craft connected them by reading the world before writing a word.' },
  { kind: 'table', caption: 'The result of the thriller-halls query: 1 row — Beta, the hall whose 18:00 slot carries Vastra, the club’s thriller. Aurora’s two slots carry Sahib and Ravan. Beta’s late slot carries Sahib.', head: ['hall'], rows: [
    ['Beta'],
  ] },
  { kind: 'para', text: 'Seventh question: *what does each city owe, in all?* Now the shapes genuinely stack, so slow down and deal the pairs like coins into piles — one pile per city. The amounts live in fee; the cities live in member; so the pipe must join first. Member join fee on the mid thread builds exactly five pairs: Ana with her 120, Bala with his 260, Cara with her 40 and her 90, Divya with her 0, and Esha building no pair at all. Then the splitter deals the five pairs by city. Pune’s pile collects Ana’s 120 and Cara’s two rows. Delhi’s pile collects Bala’s 260 alone. Nashik’s pile collects Divya’s single 0. And sum(amount) tallies each pile. The pipe is the aggregation seat’s join-then-group machine, re-run as craft. The census that verifies it is the **conservation check** — count the coins back, and the three piles must rebuild the ledger’s whole sum.' },
  { kind: 'algorithm', title: 'The fees-per-city roll-up — join, then group, then sum', lines: [
    { code: 'select city, sum(amount) as city_total', note: 'one row per city, the pile’s total as evidence — the alias names it' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'five pairs form on the mid thread; Esha builds no pair and drops, as she has all chapter' },
    { code: 'group by city', note: 'the splitter deals the five pairs into three city piles' },
    { code: 'order by city;', note: 'the display sort — the roll-up reads city by city, so say so' },
  ], note: 'The result is the pinned per-city ledger: Delhi 260, Nashik 0, Pune 250. The order by is honesty about display. A grouped result has no natural row order until one is declared.' },
  { kind: 'table', caption: 'The result of the fees-per-city roll-up: 3 rows. Pune’s pile is Ana’s 120 plus Cara’s 40 and 90. Delhi’s pile is Bala’s 260 alone. Nashik’s pile is Divya’s 0 — the honest zero that says returned on time. Esha contributed no pair, so nothing of hers can be summed.', head: ['city', 'city_total'], rows: [
    ['Delhi', '260'],
    ['Nashik', '0'],
    ['Pune', '250'],
  ] },
  { kind: 'para', text: 'The conservation check is the roll-up’s audit, and it takes one line — like counting the coins back: the piles together must hold what the purse held. The three piles must rebuild what the ledger held — $250 + 260 + 0 = 510$, exactly the pinned sum(amount) over fee, seat 3.3’s census. Nothing entered a pile twice: Cara’s two rows are two amounts, both collected. Nothing went missing: Esha’s absence costs the piles nothing, because she carried no amount to lose. That double check — no doubling, no loss — is what the seat’s terms block called verification against the rows that built the result. Every roll-up in every paper deserves the same one-line audit before its answer is trusted.' },
  { kind: 'para', text: 'Eighth question: *what is the average city debt?* Here the craft earns its keep, because the question hides a denominator. The roll-up just produced three piles summing to 510, and the English asks for their average — the average of the group sums, $510 / 3 = 170$. The engine’s plain avg(amount) cannot do this. Run over the five joined rows, it divides the same 510 by 5 and answers 102 — the average fine per ROW, a different question wearing the same number. And the standard refuses the direct attempt to nest one aggregate inside another at the same select level — avg over sum has no single-pass reading. The honest form is seat 3.4’s **derived table**. Think of a named scrap of paper: build the roll-up on it first, give the scrap a name, then average its three rows in the outer query. The derivation prices the two averages once, side by side, because the examination will offer both numbers and only the noun decides.' },
  { kind: 'derivation', title: 'The average trap, priced — two averages, one sum, two nouns', statement: 'The same 510 answers two different averages. The denominator — five rows or three cities — decides which question is actually being answered.', steps: [
    { label: 'Read the ledger whole', formula: '\\text{sum(amount)} = 510,\\ \\ \\text{count(*)} = 5', explanation: 'the five amounts — 120, 260, 40, 90, 0 — sum to the pinned 510 over five rows. This is the raw material both averages are built from.' },
    { label: 'The per-row average', formula: '510 / 5 = 102', explanation: 'avg(amount) over the joined rows divides by the ROW count. This is the average fine, one value per fee row — the number seat 3.3 pinned.' },
    { label: 'The groups and their sums', formula: '\\{250,\\ 260,\\ 0\\}', explanation: 'the roll-up’s three piles — Pune’s 250, Delhi’s 260, Nashik’s 0 — are the derived table’s three rows, and 3 is the count that matters next.' },
    { label: 'The per-city average', formula: '(250 + 260 + 0) / 3 = 510 / 3 = 170', explanation: 'the outer average runs over the derived table’s rows, dividing by the GROUP count. This is the average city debt — the question the English actually asked.' },
  ], result: '102 answers average-per-row. 170 answers average-per-city. The noun in the English — fine or city — picks the denominator, and the derived table is the only honest form for the city mean.' },
  { kind: 'formula', name: 'The average of the group sums — the derived table’s job', latex: '\\text{avg-of-groups} = \\frac{\\text{sum}_1 + \\text{sum}_2 + \\cdots + \\text{sum}_k}{k} = \\frac{250 + 260 + 0}{3} = 170', note: 'k is the number of GROUPS — here the three cities. avg(amount) over the joined rows divides the same 510 by the five ROWS and answers 102, a different question with a different noun.' },
  { kind: 'algorithm', title: 'The average city debt — the roll-up averaged in a derived table', lines: [
    { code: 'select avg(city_total) as average_city_debt', note: 'the outer aggregate — one value over the derived table’s three rows' },
    { code: 'from (select city, sum(amount) as city_total', note: 'the inner query is the roll-up — the from clause wears a whole select' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'the same five pairs as before; Esha builds none' },
    { code: 'group by city) as per_city;', note: 'the derived table gets a name — three rows of (city, total) — and the outer query averages them' },
  ], note: 'The inner query produces the three piles; the outer average divides their sum, 510, by their count, 3. Two select levels, each audited alone — inner first, exactly as the two-loan walk taught.' },
  { kind: 'table', caption: 'The result of the average-city query: 1 row, 170 — 510 divided by 3 groups. The per-row decoy, 102, is what avg(amount) over the five joined rows would have answered. The noun decides.', head: ['average_city_debt'], rows: [
    ['170'],
  ] },
  { kind: 'example', title: 'Illustration 2. Walk the per-city ledger and its average trap — the roll-up, the conservation check, and the denominator that decides.', steps: [
    'Take the join: fee’s mid list reads m1, m2, m3, m3, m4 — five pairs form (Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0) and Esha builds none.',
    'So, deal the pairs by city: Pune’s pile takes Ana’s 120 and Cara’s 40 and 90. Delhi’s pile takes Bala’s 260 alone. Nashik’s pile takes Divya’s 0 — three piles, five amounts, nothing lost and nothing doubled.',
    'Now, sum each pile: $120 + 40 + 90 = 250$ for Pune, 260 for Delhi, 0 for Nashik — the pinned ledger — and check conservation: $250 + 260 + 0 = 510$, the ledger’s whole sum.',
    'Check the average’s noun: the English says *average city debt*, so the denominator is the three cities — the derived table averages its three rows: $510 / 3 = 170$.',
    'Hence the trap priced: avg(amount) over the five joined rows divides the same 510 by 5 and answers 102 — the average per row. The question’s noun picks the denominator, and the exam offers the wrong one on purpose.',
  ], answer: 'Pune 250 · Delhi 260 · Nashik 0 — conservation holds at 510; the average city debt is 170 (510 ÷ 3), and the per-row average 102 is a different question’s answer.' },

  { kind: 'heading', text: 'The Exam Craft: The Five-Step Discipline and the Four Standing Traps' },
  { kind: 'para', text: 'Eight questions have been written, run and checked, and every one of them was answered by the same five moves. That is the point of the census: the moves are the discipline, and the discipline is what the examination actually tests. GATE CSE’s Section 9 keeps SQL query writing and nested subqueries as standing subjects. Its papers ask in exactly the two formats this seat opened with: predict the output of a given query on a given world, or find the bug in a query that almost works. Both formats are the discipline performed on someone else’s typing. Predict-the-output is step five done cold. Find-the-bug is step two failing loudly in someone else’s draft. Learn the five steps as a fixed order, and the formats collapse into the same skill. You already own the five moves; the papers only ask you to show them.' },
  { kind: 'list', items: [
    '**Read the English, name the tables.** Every fact the question mentions lives somewhere — the name in member, the genre in loan, the amount in fee, the hall in screening. Naming the tables first decides everything downstream, including whether a join is forced at all.',
    '**Name the shape.** A row filter, a join with a gate, a count-per-class with a group gate, a nest, a roll-up, an average over groups — six shapes cover the census plate, and the question’s verbs (which, how many, in all, on average) point at the shape before any typing.',
    '**Write the skeleton.** The fixed clause order — select, from, where, group by, having, order by — with the clauses the shape needs and no others. The skeleton is where the timing is chosen: row tests in where, group tests in having.',
    '**Fill the predicates.** The concrete comparisons and the concrete nest — the genre gate, the equality against the frozen maximum, the correlation that touches the outer row. Each predicate gets its world values: literal strings quoted, column names plain.',
    '**Run it mentally, row by row.** The engine’s reading order — from builds the range, where keeps rows, group by piles them, having gates the piles, select projects, order by sorts — walked on the pinned world until the result is counted, not guessed. The club is small enough. Always verify.',
  ] },
  { kind: 'algorithm', title: 'The skeleton every query grows from — the clauses in engine order', lines: [
    { code: 'select   …', note: 'step 3 begins here in writing, but the engine reads it last — the projection, after everything else' },
    { code: 'from     …', note: 'the range — one table, or the join that two named tables force; derived tables wear a whole select' },
    { code: 'where    …', note: 'the row gate — read once per row, before any group exists; aggregates may not appear here' },
    { code: 'group by …', note: 'the splitter — one group per distinct class value; optional, and shape-deciding' },
    { code: 'having   …', note: 'the group gate — read once per group, after the aggregates run; the only home of a group test' },
    { code: 'order by …;', note: 'the display sort — declared, because no grouped result has a natural row order' },
  ], note: 'Fixed grammar order, opposite reading order: the engine runs from → where → group by → having → select → order by. The discipline’s step five walks that reading order on real rows.' },
  { kind: 'para', text: 'The skeleton carries the timing in its bones, and timing is where the standing bugs live. That is why the four traps deserve a ladder of their own. Each trap is a clause-level confusion with a one-line escape, and each is already priced on the club in this lesson: the bag, priced at the classic-out join’s near-miss; the clause mix, priced at the multi-member cities; the average mix-up, priced at 102 against 170; the correlation direction, priced here in full. The figure below is the ladder. The table after it is the same four as a census, because a census is how this book audits everything — including its own warnings.' },
  { kind: 'figure', caption: 'The trap ladder: four rungs, one per standing find-the-bug trap — the bag (duplicates ride the default; the join answers 5 rows for 4 borrowers), the where–having mix (a group test before groups exist, refused), the average mix-up (102 = 510 ÷ 5 rows offered for the cities’ 170 = 510 ÷ 3) and the correlation direction (an inner probe judged against the whole table reads true for every member). Each rung carries its one-line escape in emerald.', svg: db37TrapLadderSvg() },
  { kind: 'para', text: 'The **correlation** direction deserves its full walk, because it is the subtlest rung. Picture a row of doors: the inner query is one knock per door, and each knock asks about that door only. The exists test from seat 3.4 reads one verdict per outer row: the inner query runs once per member, and loan.mid = member.mid makes each run ask about THAT member’s loans — four members light a corridor, Esha’s stays dark, so not exists keeps her alone. Now delete the correlation — exists (select * from loan) with no matching predicate. The inner query stops depending on the outer row. It asks one question about the whole ledger: is there any loan row at all? The answer is yes for every member. The result flips from {Esha} to all five names, and nothing in the query text is syntactically wrong — which is exactly why the trap survives into real papers. The escape is the rule on the ladder’s fourth rung: the inner where must touch the outer row, one probe per outer row, verdicts flipping per row.' },
  { kind: 'table', caption: 'The trap census — the four standing traps as this seat priced them on the club: the bug, the club instance, and the escape, one row per rung of the ladder.', head: ['the trap', 'the bug', 'the club instance', 'the escape'], rows: [
    ['the bag', 'duplicates ride the default result', 'the join holds 5 rows for 4 borrowers — Cara twice', 'read the noun; distinct when the set is meant'],
    ['where–having', 'a group test before groups exist', 'where count(*) > 1 on member — refused', 'row tests in where, group tests in having'],
    ['average mix-up', 'avg of rows offered as avg of groups', '102 = 510 ÷ 5 rows, offered for the cities’ 510 ÷ 3 = 170', 'average the group sums in a derived table'],
    ['correlation', 'the inner probe read against the whole table', 'exists (select * from loan) — true for every member', 'the inner where must touch the outer row'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'The discipline is the answer method', text: 'On the paper, predict-the-output is step five performed on the examiner’s query. Walk the reading order over the given world and count the survivors — never answer from the query’s appearance. Find-the-bug is step two plus the ladder: name the shape the question needs, then run the four trap checks — multiplicities, clause timing, the denominator, the correlation. The bug falls out named, which is what the marks reward. The four traps are the papers’ standing distractors in five-option forms: one option per trap, plus the honest answer. Rehearse them as a fixed checklist and the options sort themselves.' },
  { kind: 'para', text: 'The craft census is nearly closed. Take a breath: you have walked every line yourself. Eight questions have been walked — four warm-ups that named shapes, four multi-relation walks that stacked them — and the discipline behind all eight is five steps and a ladder. What remains is the chapter’s own closing habit: the register re-printed whole, the doorstep named, and the examination lens drawn over the rung this seat served. The plate promised eight lines; the close keeps that promise earned. Then the quiz and exercises let you run the discipline on queries nobody has walked for you yet — which is the only rehearsal that transfers to the paper.' },
]

// ---------------------------------------------------------------------------
// seat 37 part part-db37-c.ts
// ---------------------------------------------------------------------------

// part-db37-c.ts — CS RUN 55, seat 3.7 'The Craft Census: Queries Written',
// last third: the close (the whole register re-printed earned — the chapter's
// seven engines recapped, the ch.4 E-R doorstep named, the injection echo
// cross-referenced to the Cybersecurity shelf, the S9 lens drawn over the
// whole rung), then the quiz (pinned key V-DB37: [4, 3, 0, 1, 2]) and the
// exercises. Builders: db37PipelineSvg (the five-step discipline walked on
// the max-fine query) and db37VerifyBoardSvg (the per-city roll-up
// cross-checked row by row) — both used only by this file's exercise
// solution figures. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9.
// Study-never-reproduce absolute: our own census, our own walks.

function db37PipelineSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const stations: { color: string; title: string; out: string }[] = [
    { color: '#2563eb', title: 'step 1 — read the English, name the tables', out: 'the fine lives in fee · the name lives in member — two tables named' },
    { color: '#7c3aed', title: 'step 2 — name the shape', out: 'a scalar nest for the maximum + a join back for the name — not a plain row filter' },
    { color: '#334155', title: 'step 3 — write the skeleton', out: 'select name, film, amount from fee join member … where amount = (select max(amount) from fee)' },
    { color: '#d97706', title: 'step 4 — fill the predicates', out: 'the nest freezes 260 first · the join runs on member.mid = fee.mid · literals quoted' },
    { color: '#059669', title: 'step 5 — run it mentally, row by row', out: 'five amounts read — 120, 260, 40, 90, 0 — one row survives: Bala · Ravan · 260' },
  ]
  const y0 = 88
  const stH = 56
  return (
    `<svg viewBox="0 0 780 470" role="img" aria-label="The craft pipeline: the five-step discipline walked on the max-fine query. The English banner reads: name the member who owes the most, and say how much. Station one, read the English and name the tables: the fine lives in fee, the name lives in member — two tables named. Station two, name the shape: a scalar nest for the maximum plus a join back for the name, not a plain row filter. Station three, write the skeleton: select name, film, amount from fee join member, where amount equals the nested maximum of amount. Station four, fill the predicates: the nest freezes 260 first, the join runs on member mid equals fee mid, literals quoted. Station five, run it mentally row by row: five amounts read — 120, 260, 40, 90, 0 — and one row survives: Bala, Ravan, 260. A footer reminds that the club is small enough to run in your head, and the audit is step five, never an afterthought.">` +
    `<rect x="16" y="14" width="748" height="32" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="35" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE CRAFT PIPELINE — the five-step discipline walked on the max-fine query</text>` +
    `<rect x="16" y="54" width="748" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#d97706" stroke-width="1.1"/>` +
    `<text x="390" y="70" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#d97706">the English: name the member who owes the most — and say how much</text>` +
    `<defs><marker id="db37pl-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#94a3b8"/></marker></defs>` +
    stations
      .map((s, i) => {
        const y = y0 + i * (stH + 10)
        return (
          `<rect x="16" y="${y}" width="748" height="${stH}" rx="8" fill="#e2e8f0" fill-opacity="0.4" stroke="#94a3b8" stroke-width="1.2"/>` +
          `<circle cx="46" cy="${y + 28}" r="14" fill="${s.color}"/>` +
          `<text x="46" y="${y + 32.5}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">${i + 1}</text>` +
          `<text x="72" y="${y + 24}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${s.title}</text>` +
          `<text x="72" y="${y + 44}" font-family="${font}" font-size="12" fill="${s.color}">${s.out}</text>` +
          (i < 4 ? `<line x1="390" y1="${y + stH + 1}" x2="390" y2="${y + stH + 8}" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#db37pl-arr)"/>` : '')
        )
      })
      .join('') +
    `<rect x="16" y="416" width="748" height="28" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="434" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the club is small enough to run in your head — always verify: the audit is step five, never an afterthought</text>` +
    `</svg>`
  )
}

function db37VerifyBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const pairs: { p: string; city: string; color: string; cy: number }[] = [
    { p: 'Ana · m1 · 120', city: 'Pune', color: '#2563eb', cy: 82 },
    { p: 'Bala · m2 · 260', city: 'Delhi', color: '#d97706', cy: 112 },
    { p: 'Cara · m3 · 40', city: 'Pune', color: '#2563eb', cy: 142 },
    { p: 'Cara · m3 · 90', city: 'Pune', color: '#2563eb', cy: 172 },
    { p: 'Divya · m4 · 0', city: 'Nashik', color: '#7c3aed', cy: 202 },
  ]
  const targets: Record<string, number> = { Pune: 96, Delhi: 158, Nashik: 214 }
  const pile = (y: number, h: number, color: string, name: string, value: string, y1: number, y2: number): string =>
    `<rect x="560" y="${y}" width="204" height="${h}" rx="8" fill="${color}" fill-opacity="0.1" stroke="${color}" stroke-width="1.3"/>` +
    `<text x="662" y="${y1}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="${color}">${name}</text>` +
    `<text x="662" y="${y2}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${value}</text>`
  return (
    `<svg viewBox="0 0 780 330" role="img" aria-label="The verification board: the per-city fee roll-up cross-checked row by row. On the left, the five join pairs with their cities — Ana m1 120 to Pune, Bala m2 260 to Delhi, Cara m3 40 to Pune, Cara m3 90 to Pune, Divya m4 0 to Nashik. On the right, the three city piles — Pune at 250 from 120 plus 40 plus 90, Delhi at 260 alone, Nashik at 0, the honest zero. Curved arrows carry each pair to its pile in the pile's color. An amber note records that Esha builds no pair, so no pile gains or loses anything of hers. The footer holds the two checks: conservation — 250 plus 260 plus 0 equals 510, the ledger's whole sum — and the denominator — three cities give 510 divided by 3 equals 170 per city, not 102 per row.">` +
    `<rect x="16" y="14" width="748" height="30" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="390" y="34" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">THE VERIFICATION BOARD — the per-city ledger cross-checked row by row</text>` +
    `<text x="158" y="60" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">the five join pairs</text>` +
    `<text x="662" y="60" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#64748b">the three city piles</text>` +
    `<defs>` +
    `<marker id="db37vb-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker>` +
    `<marker id="db37vb-d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#d97706"/></marker>` +
    `<marker id="db37vb-n" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker>` +
    `</defs>` +
    pairs
      .map((r, i) => {
        const y = 70 + i * 30
        const marker = r.city === 'Pune' ? 'db37vb-p' : r.city === 'Delhi' ? 'db37vb-d' : 'db37vb-n'
        return (
          `<rect x="16" y="${y}" width="284" height="24" rx="6" fill="#e2e8f0" fill-opacity="0.35" stroke="#94a3b8" stroke-width="1.0"/>` +
          `<text x="28" y="${y + 16.5}" font-family="${font}" font-size="12" fill="#1e293b">${r.p}</text>` +
          `<text x="290" y="${y + 16.5}" text-anchor="end" font-family="${font}" font-size="12" font-weight="600" fill="${r.color}">${r.city}</text>` +
          `<path d="M 302 ${r.cy} C 430 ${r.cy}, 430 ${targets[r.city]}, 556 ${targets[r.city]}" fill="none" stroke="${r.color}" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#${marker})"/>`
        )
      })
      .join('') +
    pile(68, 56, '#2563eb', 'PUNE', '120 + 40 + 90 = 250', 88, 108) +
    pile(136, 44, '#d97706', 'DELHI', '260', 154, 172) +
    pile(192, 44, '#7c3aed', 'NASHIK', '0 — the honest zero', 210, 228) +
    `<rect x="16" y="240" width="528" height="24" rx="6" fill="#d97706" fill-opacity="0.1" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/>` +
    `<text x="280" y="256" text-anchor="middle" font-family="${font}" font-size="11.5" fill="#d97706">Esha builds no pair — no pile gains her, none loses her</text>` +
    `<rect x="16" y="274" width="748" height="44" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="291" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#059669">check 1 — conservation holds: 250 + 260 + 0 = 510, the ledger’s whole sum</text>` +
    `<text x="390" y="309" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">check 2 — the denominator names the unit: three cities → 510 ÷ 3 = 170 per city, not 102 per row</text>` +
    `</svg>`
  )
}

export const blocks37c: Block[] = [
  { kind: 'heading', text: 'The Whole Register on One Page: The Close' },
  { kind: 'para', text: 'The plate that opened the seat promised eight lines, and the promise is now kept earned. Every question has been read into tables, named into a shape, written as a skeleton, filled with predicates and run row by row on a world small enough to hold in your head. Every result has been checked twice — once against the rows that built it and once against the question that named it. The register below re-prints the whole census in one table, the way a treasurer files a finished ledger: the English question, the SQL shape, the engine-checked result, and the shape each line taught. It is the seat’s one-page summary and the chapter’s craft inventory — worth returning to the night before any paper that mentions SQL.' },
  { kind: 'table', caption: 'The whole register, earned: eight questions, eight shapes, eight engine-checked results — the craft census this seat walked, from the warm-up join to the average of the group sums. Every row was verified on the pinned club world before it was printed.', head: ['the English question', 'the SQL shape', 'the result (engine-checked)', 'the shape it taught'], rows: [
    ['which members have a classic out?', 'member join loan · where genre = ‘classic’', 'Ana, Divya — 2 rows', 'join with a row gate'],
    ['which cities hold two or more members?', 'group by city · having count(*) > 1', 'Delhi, Pune — 2 rows', 'group with a group gate'],
    ['which fine is the most expensive?', 'amount = (select max(amount) from fee)', 'Ravan · 260 — Bala (m2)', 'nest plus the join back'],
    ['which films are out at two copies or more?', 'group by film · having count(*) > 1', 'Ravan, Sahib — 2 each', 'the shape re-keyed'],
    ['which members have exactly two discs out?', 'mid in (group by mid · having count(*) = 2)', 'Cara', 'nest over groups, joined back'],
    ['which halls screen the thriller?', 'screening · where film = ‘Vastra’', 'Beta', 'the plain filter hiding in the English'],
    ['what does each city owe, in all?', 'join fee · group by city · sum(amount)', 'Delhi 260 · Nashik 0 · Pune 250', 'the roll-up, conservation-checked'],
    ['what is the average city debt?', 'avg over the derived table’s three rows', '170 — 510 ÷ 3', 'the denominator named'],
  ] },
  { kind: 'para', text: 'Look back along the chapter and the seven seats line up as one machine with seven rooms. Seat 3.1 gave the language its voice — the select-from-where sentence and its bag honesty. Seat 3.2 gave the data its frames — the declarations and the movements that create and change the tables. Seat 3.3 gave the values their toolbox — the math, text and date calls and the aggregate five. Seat 3.4 gave the questions their engine — grouping, gating and nesting. Seat 3.5 gave the schema its promises — views, the five constraint families, the grant ladder. Seat 3.6 gave the database its stored logic and named its risk. And this seat ran everything at once, because craft is what the rooms produce together. Seven rooms, one factory: walk through all seven, and a finished query comes out the door. Underneath all seven runs sits the algebra’s old mirror. Every query in the register is a σ keeping rows, a π keeping columns and a ⋈ threading values, wearing keywords where chapter 2 wore symbols — the same mathematics, now employed.' },
  { kind: 'callout', tone: 'definition', title: 'The named doorstep — chapter 4, E-R design', text: 'Everything this chapter built ran against a schema that already existed: member, loan, fee and screening were declared before any query could run, and the queries were only as honest as that declaration. In five-year-old words: before you hunt for treasure, someone must draw the map — the game needs its board drawn first. Who decides the tables, the columns, the keys, the relationships a whole query arsenal stands on? That is design, and it is the named doorstep: chapter 4’s entity-relationship craft — the schema designed before the queries, the entities and relationships drawn before the create-tables are written. The doorstep stays shut until the book reaches it. What this chapter certifies is the need for it: a world worth querying is a world worth designing first.' },
  { kind: 'para', text: 'One echo belongs here, because craft owns its craft-side. Seat 3.6 named the injection risk and its defense — the quote-break that turns a row gate into a tautology, and the parameterized query that keeps data out of the parser. The Cybersecurity shelf owns that arc, and this seat adds only the writer’s half of it: filling predicates is discipline step four, and the filling is where the risk lives. A predicate filled by pasting strings lets a value change the query’s shape. A predicate filled by parameters keeps the shape fixed and the data inert. The find-the-bug eye this seat trained is the same eye. A tautology in a where clause is a bug with security consequences, and recognizing it is one skill priced once and spent twice.' },
  { kind: 'para', text: 'The examination lens closes the seat, because it opened it. GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and this seat served the whole rung in one lesson. The eight register lines are query writing walked honestly. The nest on line 3 and the derived table on line 8 are the subquery half. The four-trap ladder is the find-the-bug key the five-option forms draw their distractors from. UGC NET’s Unit 4 carries the same ground in its own wording. The rehearsal habit that transfers is the one this seat modeled and the exercises now demand: write, run, check — never answer from a query’s appearance, always walk the rows. The rows never lie.' },
  { kind: 'callout', tone: 'insight', title: 'A query is written three times', text: 'Once in English, once in SQL, once in the walking — and only the third writing can be trusted. The census plate showed the first two writings side by side; the discipline added the third, row by row, until every result on the plate was counted rather than believed. Carry the three writings to every query you ever meet. Read the English into tables and shape. Write the clauses in engine order. Then walk the result against the world — because the engine answers whatever was asked, and only the walker knows what that was.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'select name from member join loan on member.mid = loan.mid where genre = ‘classic’ runs on the pinned world. What does the engine return?',
      options: [
        'All five members — the join keeps every member, and the classic gate filters nothing.',
        'Ana only — a classic must be due back soon, and Divya’s Sahib is due 2026-03-12.',
        'Ana twice and Divya once — the join doubles Ana because she appears in both ledgers.',
        'Cara twice — her two loan rows both pass the genre gate.',
        'Ana once and Divya once — exactly the ledger’s two classic rows, one name each.',
      ],
      answer: 3,
      explain: 'The join builds the five matched pairs, and the genre gate keeps the two whose genre is classic — m1’s Sahib and m4’s Sahib — so the projection returns Ana and Divya, one row each. Option 0 forgets both the gate and the join’s drop: Esha builds no pair at all, and the two dramas never pass. Option 1 invents a date test. The predicate reads genre, not due, and the due date appears nowhere in the query. Option 2 doubles Ana. She holds one loan row, and doubling would need two classic rows for the same member — rung one’s trap avoided here, not fallen into. Option 3 confuses Cara’s two rows — thriller and drama — with classics. Both fail the gate.',
    },
    {
      q: 'The treasurer wants the cities whose members owe more than 100 in all and writes: select city from member join fee on member.mid = fee.mid where sum(amount) > 100 group by city. What does the engine say?',
      options: [
        'It runs and returns Delhi alone — Bala’s 260 is the only city total over 100.',
        'It runs and returns Delhi and Pune — the totals 260 and 250 both clear 100.',
        'It runs but returns all three cities — the where clause cannot see the groups, so the test is silently ignored.',
        'It refuses: sum(amount) is an aggregate, and aggregates may not appear in where. The honest form moves the test to having, which runs after the groups form.',
        'It refuses because the join is missing a distinct keyword.',
      ],
      answer: 2,
      explain: 'Timing is the whole bug. Where reads rows one at a time before any group exists, and sum(amount) prices a whole column — the engine refuses the mix rather than guess. The honest form is having sum(amount) > 100, which gates the piles after they form and returns Pune 250 and Delhi 260. Option 0 and option 1 assume the query runs — and option 0 is doubly wrong, since Pune’s 250 clears 100 too. Option 2 invents silent ignoring: the engine never pretends a test passed. Option 4 reaches for distinct, rung one’s escape, when the failure is rung two’s. The ladder exists precisely to keep the rungs distinct.',
    },
    {
      q: 'The club asks: what is the average city debt? The roll-up’s three piles are Pune 250, Delhi 260 and Nashik 0, over five fee rows summing to 510. Which answer and which form are correct?',
      options: [
        '170 — 510 ÷ 3, the average of the three group sums, computed by averaging the derived table’s three rows.',
        '102 — 510 ÷ 5, because the average of the group sums is the average of the rows.',
        '170 — and avg(amount) over the joined rows computes it directly, since the join pairs the cities with the amounts.',
        '86 — 510 ÷ 6, because Cara’s doubled row makes six groups.',
        '102 — because Esha’s drop-out leaves only four rows to average.',
      ],
      answer: 3,
      explain: 'The question’s noun is city, so the denominator is the three groups: 510 ÷ 3 = 170. The derived table — the roll-up named in the from clause, averaged in the outer query — is the honest form. Option 1 equates the two averages: 102 is 510 ÷ 5, the average fine per row, a different question. Option 2 claims the direct form computes 170. It computes 102, because the join still holds five rows, one per fee row, not one per city. Option 3 invents six groups: the join forms five pairs over three cities, and Cara’s doubling adds a pile amount, not a pile. Option 4 scrambles both counts — Esha’s drop costs the join nothing on the fee side, the row count stays five, and the city count stays three.',
    },
    {
      q: 'select name from member where not exists (select * from loan where loan.mid = member.mid) runs on the pinned world. What comes back, and why?',
      options: [
        'All five members — not exists passes whenever the inner query finds rows.',
        'Esha alone — she is the one member for whom the correlated inner query finds no loan row, so not exists reads true only for her.',
        'Ana, Bala, Cara and Divya — the four members the inner query finds loan rows for.',
        'Cara twice — her two loan rows make the inner query fire twice for her.',
        'No rows at all — not exists is the empty test, and the loan ledger is not empty.',
      ],
      answer: 0,
      explain: 'The inner probe runs once per outer row, testing loan.mid = member.mid. Ana, Bala, Cara and Divya each light a corridor, so exists reads true and not exists reads false for them. Esha lights none, so not exists reads true exactly for her — {Esha}. Option 0 flips the verdict. Option 2 answers the exists form, not the not exists form — the mirror mistake. Option 3 misreads the probe: one verdict per outer row, however many inner rows match — Cara’s two rows still only make exists true once. Option 4 confuses a question about the whole ledger with the per-row test. The ledger being non-empty says nothing about any single member’s corridors.',
    },
    {
      q: 'select film from loan group by film having count(*) > 1 runs on the pinned ledger. What does the engine return?',
      options: [
        'Sahib only — it is the only film two different members hold.',
        'Ravan only — Cara’s second row doubles it past the gate.',
        'Ravan and Sahib, two rows — each film’s group counts 2, and Vastra’s group of 1 fails the gate.',
        'All three films — every group has at least one row, so the gate passes them all.',
        'One row reading 2 — count(*) collapses the whole ledger to one value before the films are named.',
      ],
      answer: 4,
      explain: 'group by film forms three groups — Sahib with m1’s and m4’s rows, Ravan with m2’s and m3’s, Vastra with her single thriller — and having count(*) > 1 keeps exactly the two 2-groups: Ravan and Sahib. Option 0 adds a condition the query never states: the count is over rows, and Ravan’s two rows qualify exactly as Sahib’s do. Option 1 forgets Sahib’s two rows. Option 3 ignores the gate — Vastra’s group of 1 fails it. Option 4 describes the un-grouped scalar aggregate. With a group by present, count(*) prices each group separately, not the whole ledger.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'The predict-the-output warm-up census. Run cold, on the pinned world: (a) select name from member join loan on member.mid = loan.mid where genre = ‘classic’; (b) select city from member group by city having count(*) > 1; (c) select hall from screening where film = ‘Vastra’. Give each result with its row count, and name the shape each query wears.',
          solution: [
            'Take the world as pinned: five members over three cities, five loans over four films, four screenings over two halls. Three queries to run before anything is trusted.',
            'So, (a): the join builds the five matched pairs, the genre gate keeps the two classic rows (m1’s and m4’s Sahib), and the projection returns Ana and Divya — 2 rows, a join with a row gate.',
            'Now, (b): group by city forms Pune 2, Delhi 2, Nashik 1, and having count(*) > 1 refuses Nashik’s group of 1 — Delhi and Pune, 2 rows, a group with a group gate.',
            'Check (c): screening’s four rows read one at a time against film = ‘Vastra’ — Aurora’s two rows and Beta’s late row fail, Beta’s 18:00 row passes — Beta, 1 row, a plain filter that only looked relational.',
            'Hence the census: (a) 2 rows, (b) 2 rows, (c) 1 row — three shapes named before typing, three results counted after walking, the discipline run end to end on the pinned world.',
          ],
          answer: '(a) Ana, Divya — 2 rows; (b) Delhi, Pune — 2 rows; (c) Beta — 1 row; the shapes: join with a row gate, group with a group gate, plain filter.',
        },
        {
          q: 'The find-the-bug warm-up. Two queries, two refusals: (a) select name from member where genre = ‘classic’ — why is it refused, and what is the fix? (b) select city, count(*) from member where count(*) > 1 group by city — why is it refused, and what is the fix? Give each fixed query’s result.',
          solution: [
            'Take (a) and read the schema before the engine does: member holds mid, name and city — no genre column exists in it.',
            'So, (a)’s refusal: the engine rejects an unknown column before any row is read — the bug is the wrong table for a fact, discipline step one skipped.',
            'Now, (a)’s fix: the genre lives in loan — join member to loan on the mid thread, gate genre = ‘classic’, project the name: Ana and Divya, the honest 2 rows.',
            'Check (b): count(*) prices a whole group, but where reads rows one at a time before groups exist. The engine refuses the aggregate-in-where mix, and timing is the whole bug, not the spelling.',
            'Hence (b)’s fix: move the test to having — group by city, then having count(*) > 1 — which returns Pune and Delhi, 2 and 2. Both bugs are discipline steps, not typos: the wrong range in (a), the wrong clause in (b).',
          ],
          answer: '(a) unknown column — join loan first; the fix returns Ana and Divya. (b) aggregate in where — move it to having; the fix returns Pune and Delhi.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'The craft walk. Write and verify the query for: *name the member who owes the most, and say how much.* Walk the five-step discipline aloud on the club — tables, shape, skeleton, predicates, mental run — and say why the equality against the frozen maximum is not the same test as the greater-than against the average.',
          solution: [
            'Take step one: the amounts live in fee, the names in member — two tables named before anything is written, and a join forced the moment the name is wanted.',
            'So, step two: the question needs the maximum computed first, then the row or rows carrying it — a scalar nest plus a join back. No single row filter can know the maximum before the ledger is read.',
            'Now, step three, the skeleton: select name, film, amount from fee join member on member.mid = fee.mid where amount = (select max(amount) from fee) — clauses in engine order, the nest inside the row gate.',
            'Check step four and five: the inner query freezes 260 from the five amounts — 120, 260, 40, 90, 0 — the equality keeps exactly the rows at 260, the join hands m2’s fine its name, and the mental run lands on one row: Bala, Ravan, 260.',
            'Hence the distinction priced: the equality answers the maximum — exactly and only — while where amount > (select avg(amount) from fee) answers the above-average set, {Ravan 260, Sahib 120} on this ledger. Two tests, two questions, and the English said maximum.',
          ],
          answer: 'Bala, Ravan, 260 — via the equality nest where amount = (select max(amount) from fee) joined back to member; the greater-than-avg form answers the above-average set instead.',
          figures: [
            {
              caption: 'The craft pipeline: the five-step discipline walked on the max-fine query — tables named (fee and member), shape named (the scalar nest plus the join back), skeleton written in engine order, predicates filled (the nest freezing 260, the join on the mid thread), and the mental run landing on one row: Bala, Ravan, 260.',
              svg: db37PipelineSvg(),
            },
          ],
        },
        {
          q: 'The roll-up and the average trap. Build the per-city fee ledger by hand — join, group, sum — then compute the average city debt, and state precisely what avg(amount) over the joined rows would answer instead, with the arithmetic of both.',
          solution: [
            'Take the join: fee’s mid list reads m1, m2, m3, m3, m4 — five pairs form (Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0) and Esha builds none.',
            'So, the groups: Pune holds 120, 40 and 90; Delhi holds 260; Nashik holds 0 — three piles, five amounts, nothing lost and nothing doubled.',
            'Now, the sums: $120 + 40 + 90 = 250$; 260; 0 — the pinned per-city ledger. And the conservation check rebuilds the whole: $250 + 260 + 0 = 510$.',
            'Check the average: the English says city, so the denominator is three — the derived table averages its three rows: $510 / 3 = 170$, the average city debt.',
            'Hence the decoy named: avg(amount) over the five joined rows divides the same 510 by 5 and answers 102 — the average fine per row. The noun decides the denominator, and the examination offers the other number on purpose.',
          ],
          answer: 'Delhi 260 · Nashik 0 · Pune 250; the average city debt 170 = 510 ÷ 3; avg(amount) answers 102 = 510 ÷ 5 — average per row, a different question.',
        },
        {
          q: 'The two-loan walk with the join back. Write the query for: *which members have exactly two discs out, by name?* Walk the inner group, the gate and the membership join back — and explain why the gate must say count(*) = 2 rather than count(*) >= 2, even though both give the same answer on today’s ledger.',
          solution: [
            'Take the English: exactly two discs out names a count per member — a group question over loan — and the word exactly pins the gate at equality.',
            'So, the inner walk: group by mid over loan forms m1 1, m2 1, m3 2, m4 1 — and having count(*) = 2 keeps m3 alone. m5 forms no group and is correctly absent, since zero discs is not two.',
            'Now, the join back: the inner result is a mid and the English asked for a name — mid in (select …) against member converts m3 to Cara, one row.',
            'Check the exactness: had the gate been count(*) >= 2, today’s answer would not change — but the predicate would promise more than the English said, and a future world with a three-loan member would silently change what the query means.',
            'Hence the craft: the shape (a nest over groups), the gate (equality on the count), the join back (mid to name) — three moves, each auditable alone, and the result is Cara, the pinned witness.',
          ],
          answer: 'Cara — select name from member where mid in (select mid from loan group by mid having count(*) = 2); the equality states the question the English asked.',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'The at-most-one bug. The club wants *members holding at most one disc*. A clerk writes select mid from loan group by mid having count(*) <= 1 and reports Ana, Bala and Divya. Which member does the answer miss, why does the form miss her, and what are the two honest fixes — each returning the complete answer?',
          solution: [
            'Take the clerk’s walk: group by mid over loan forms groups only for mids that appear — m1, m2, m3, m4 — and having count(*) <= 1 keeps m1, m2 and m4: Ana, Bala, Divya. The arithmetic inside the query is flawless.',
            'So, find the miss: Esha holds zero discs. She has no loan rows, so no group forms for her, and a query ranging over loan cannot see a member the ledger never mentions. The honest answer holds four names; the clerk’s holds three.',
            'Now, fix one — the correlated count: where (select count(*) from loan where loan.mid = member.mid) <= 1 counts each member’s loans in place — 1, 1, 2, 1, 0 over the roster — so the roster is the range and Esha’s count of 0 passes: Ana, Bala, Divya, Esha.',
            'Check fix two — the left join: member left join loan keeps all five members and fills Esha’s loan columns with nulls. count(loan.mid) counts non-null values, so her row counts 0 and passes the same gate — the two fixes agree at 4 rows.',
            'Hence the trap named: a group-by answers over the groups that exist, but the question’s universe was the roster — match the range to the question’s noun, and the drop-out witness can never be silently lost again.',
          ],
          answer: 'Esha is missed — no loan rows, no group; the correlated count form or the left-join count(loan.mid) form both return Ana, Bala, Divya and Esha.',
        },
        {
          q: 'The verification board. Verify the per-city ledger row by row: list the five join pairs with their cities, pile them, sum them, run the conservation check — then verify BOTH averages with their arithmetic and state which one answers *what does the average city owe?*',
          solution: [
            'Take the pairs: member join fee on the mid thread builds five — Ana 120, Bala 260, Cara 40, Cara 90, Divya 0 — each carrying its city: Pune, Delhi, Pune, Pune, Nashik.',
            'So, the piles: Pune collects Ana’s 120 and Cara’s two rows. Delhi collects Bala’s 260. Nashik collects Divya’s 0 — and Esha built no pair, so no pile gains or loses anything of hers.',
            'Now, sum and conserve: $120 + 40 + 90 = 250$; 260; 0 — and $250 + 260 + 0 = 510$, the ledger’s pinned whole sum: nothing entered a pile twice, nothing went missing.',
            'Check the two averages: three piles average $510 / 3 = 170$ — the average city debt. Five rows average $510 / 5 = 102$ — the average fine per row. The English names the cities, so 170 answers the question and 102 is the decoy.',
            'Hence the board’s law: a result is verified twice — once against the rows that built it (conservation) and once against the question that named it (the denominator) — and on a world this small, each check is one line.',
          ],
          answer: 'The piles: Pune 250, Delhi 260, Nashik 0 — conservation holds at 510; the city average is 170 (510 ÷ 3) and the row average 102 (510 ÷ 5) is the decoy; 170 answers the question.',
          figures: [
            {
              caption: 'The verification board: the five join pairs (left, each tagged with its city) carried by colored arrows into the three city piles (right) — Pune 120 + 40 + 90 = 250, Delhi 260, Nashik 0 — with Esha’s amber note and the two footer checks: conservation at 510 and the denominator’s 170 per city.',
              svg: db37VerifyBoardSvg(),
            },
          ],
        },
      ],
    },
  ] },
]


const lesson37: Lesson = {
  id: 'db-craft-census-queries-written',
  number: '3.7',
  title: 'The Craft Census: Queries Written',
  concepts: [
          'The craft census: English to SQL to result to shape',
          'The single-relation set walked',
          'The multi-relation set: joins, roll-ups, the 170-versus-102 denominator',
          'The five-step discipline and the four standing traps',
          'The register re-printed and the GATE lens',
  ],
  objectives: [
          'Translate every census query from English to SQL to exact result, checked by hand',
          'Price the conservation checks: the join count, the group sum, the average denominator',
          'Apply the five-step query discipline and escape the four standing traps',
          'Re-print the whole register with results earned, not quoted',
          'Carry the GATE S9 lens: query writing and nested subqueries as the standing set',
  ],
  prerequisites: ['db-procedures-triggers-injection'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks37a,
    ...blocks37b,
    ...blocks37c,
  ],
}
// ---------------------------------------------------------------------------
// seat 3R part part-db3R-a.ts
// ---------------------------------------------------------------------------

// part-db3R-a.ts — CS RUN 55, seat 3.R 'Unit 3 Completion Review', first third:
// the opening (what a completion review owes: nothing new, everything recalled)
// and the unit census, seats 3.1 through 3.4 recalled seat by seat with the
// pinned witnesses (the pipe and the bag, the declaration and the lifecycle,
// the function toolbox, the grouping and nesting engine). Registry: the builder
// db3RConceptMapSvg is defined here and used by the concept-map figure in
// part-b, as the orchestrator concatenates the three parts. Ground:
// cs-db-sks7e-ch3 + cs-db-gate-s9; pins-db3.txt PINs A-D. OUR OWN film-club
// world throughout (member, loan, fee, screening — the club year 2026);
// study-never-reproduce absolute.

function db3RConceptMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const W = 780
  const H = 468
  const boxW = 160
  const boxH = 96
  const row1Y = 88
  const row2Y = 240
  const xs = [16, 212, 408, 604]
  const stations: { x: number; y: number; color: string; tag: string; name: string; lines: string[] }[] = [
    { x: xs[0], y: row1Y, color: '#7c3aed', tag: 'ch.2 ·', name: 'the algebra', lines: ['σ · π · ∪ ∩ − ×', '⋈ · ρ · ← · closure', 'the counts, proved', 'the root of the voice'] },
    { x: xs[1], y: row1Y, color: '#2563eb', tag: '3.1 ·', name: 'the pipe', lines: ['from → where → select', 'the bag · distinct', 'join · like · order by', '∪ ∩ − · the null ladder'] },
    { x: xs[2], y: row1Y, color: '#059669', tag: '3.2 ·', name: 'the declaration', lines: ['7 types · char/varchar', 'numeric(3,1) · 44.5', 'insert · update · delete', 'alter · drop · the keys'] },
    { x: xs[3], y: row1Y, color: '#d97706', tag: '3.3 ·', name: 'the toolbox', lines: ['math · text · date', 'ABS · CONCAT · DATEDIFF', 'the aggregate five', 'avg 102 · sum 510'] },
    { x: xs[3], y: row2Y, color: '#2563eb', tag: '3.4 ·', name: 'the engine', lines: ['group by · having', 'in · exists · some/all', 'the scalar nest', '> all ∅ · > some 4'] },
    { x: xs[2], y: row2Y, color: '#059669', tag: '3.5 ·', name: 'the promises', lines: ['the pune view', '5 constraint families', 'cascade · set null', 'grant · revoke · roles'] },
    { x: xs[1], y: row2Y, color: '#dc2626', tag: '3.6 ·', name: 'stored logic', lines: ['add_fine · the call', 'trigger fires once', 'the tautology', 'prepared statements'] },
    { x: xs[0], y: row2Y, color: '#7c3aed', tag: '3.7 ·', name: 'the craft', lines: ['the gym · 8 answers', 'the four traps', 'verify row by row', 'the S9 register'] },
  ]
  const station = (s: (typeof stations)[number]): string => {
    const barTop = s.y
    const bodyTop = s.y + 22
    return (
      `<rect x="${s.x}" y="${barTop}" width="${boxW}" height="${boxH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${s.color}" stroke-width="1.4"/>` +
      `<path d="M ${s.x} ${barTop + 22} L ${s.x} ${barTop + 8} Q ${s.x} ${barTop} ${s.x + 8} ${barTop} L ${s.x + boxW - 8} ${barTop} Q ${s.x + boxW} ${barTop} ${s.x + boxW} ${barTop + 8} L ${s.x + boxW} ${barTop + 22} Z" fill="${s.color}"/>` +
      `<text x="${s.x + boxW / 2}" y="${barTop + 15}" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">${s.tag} · ${s.name}</text>` +
      s.lines
        .map((l, i) => `<text x="${s.x + boxW / 2}" y="${bodyTop + 18 + i * 15}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>${l}</text>`)
        .join('')
    )
  }
  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="1.8" marker-end="url(#db3Rcm-arr)"/>`
  const edgeTop = [
    { cx: 194, l1: 'σ → where · π → select', l2: '⋈ → the from-join · set ops → union/intersect/except' },
    { cx: 388, l1: 'the schema → the DDL', l2: '' },
    { cx: 582, l1: 'the declared types feed the calls', l2: '' },
  ]
  const edgeTopSvg = edgeTop
    .map((e) => {
      const l2 = e.l2 ? `<text x="${e.cx}" y="${row1Y - 20}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>${e.l2}</text>` : ''
      return `<text x="${e.cx}" y="${row1Y - 6}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#64748b" ${halo}>${e.l1}</text>` + l2
    })
    .join('')
  const edgeBottom = [
    { cx: 586, l1: 'the query is stored as the view', l2: 'the writes get guarded' },
    { cx: 390, l1: 'the promises grow', l2: 'stored logic — and a risk' },
    { cx: 194, l1: 'everything converges', l2: 'in the craft' },
  ]
  const edgeBottomSvg = edgeBottom
    .map(
      (e) =>
        `<text x="${e.cx}" y="${row2Y + boxH + 20}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#64748b" ${halo}>${e.l1}</text>` +
        `<text x="${e.cx}" y="${row2Y + boxH + 36}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>${e.l2}</text>`,
    )
    .join('')
  const chips = [
    { x: 16, w: 252, label: '1 · the algebra under the syntax', color: '#7c3aed' },
    { x: 280, w: 200, label: '2 · the bag honesty', color: '#d97706' },
    { x: 492, w: 252, label: '3 · data-never-code', color: '#059669' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="${c.x}" y="414" width="${c.w}" height="24" rx="12" fill="none" stroke="${c.color}" stroke-width="1.5"/>` +
        `<text x="${c.x + c.w / 2}" y="430" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>`,
    )
    .join('')
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Unit 3 concept map: eight stations in two rows — the algebra of chapter 2 at the root, then seat 3.1 the pipe, seat 3.2 the declaration, seat 3.3 the toolbox across the top row, and seat 3.4 the engine, seat 3.5 the promises, seat 3.6 the stored logic, seat 3.7 the craft across the bottom row. Seven named edges join them: the algebra's operators wear syntax (sigma to where, pi to select, the join to the from-join, the set operations to union, intersect and except); the schema arrives as the DDL; the declared types feed the calls; the aggregate five become per-group as the nests open; the query is stored as the view and the writes get guarded; the promises grow stored logic and a risk; everything converges in the craft. Three bloodline chips ride beneath: the algebra under the syntax, the bag honesty, data-never-code." font-family="${font}">` +
    `<defs><marker id="db3Rcm-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Unit 3 · SQL: the Standard Voice — the concept map</text>` +
    `<text x="390" y="46" text-anchor="middle" font-size="12" fill="#64748b">eight stations, seven named edges — the algebra at the root, the bloodlines riding beneath</text>` +
    edgeTopSvg +
    stations.filter((s) => s.y === row1Y).map(station).join('') +
    arrow(xs[0] + boxW + 3, xs[1] - 3, row1Y + boxH / 2, '#7c3aed') +
    arrow(xs[1] + boxW + 3, xs[2] - 3, row1Y + boxH / 2, '#2563eb') +
    arrow(xs[2] + boxW + 3, xs[3] - 3, row1Y + boxH / 2, '#059669') +
    `<line x1="${xs[3] + boxW / 2}" y1="${row1Y + boxH + 3}" x2="${xs[3] + boxW / 2}" y2="${row2Y - 3}" stroke="#d97706" stroke-width="1.8" marker-end="url(#db3Rcm-arr)"/>` +
    `<text x="560" y="196" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#64748b" ${halo}>the five become per-group</text>` +
    `<text x="560" y="212" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>the nests open</text>` +
    stations.filter((s) => s.y === row2Y).map(station).join('') +
    arrow(xs[3] - 3, xs[2] + boxW + 3, row2Y + boxH / 2, '#2563eb') +
    arrow(xs[2] - 3, xs[1] + boxW + 3, row2Y + boxH / 2, '#059669') +
    arrow(xs[1] - 3, xs[0] + boxW + 3, row2Y + boxH / 2, '#dc2626') +
    edgeBottomSvg +
    `<rect x="16" y="388" width="728" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="32" y="406" font-size="12" font-weight="700" fill="#334155" ${halo}>THE THREE BLOODLINES — what rides the edges forward</text>` +
    chipSvg +
    `</svg>`
  )
}

export const blocks3Ra: Block[] = [
  { kind: 'heading', text: 'The Unit Census: Seven Seats, One Voice' },
  { kind: 'para', text: 'This lesson is the completion review of Unit 3 — SQL: the Standard Voice. A **completion review** is a look back at a whole unit, with nothing new added. Chapter 2 proved the algebra as mathematics. This chapter turned that mathematics into a language. It ran the language on one small world, seat by seat. Now the chapter closes in the eight-seat shape the shelf set on the DLD precedent: seat 3.1 walked the basic structure, seat 3.2 declared the tables and moved their rows, seat 3.3 opened the function toolbox, seat 3.4 built the grouping and nesting engine, seat 3.5 layered the promises, seat 3.6 stored the logic and met the risk, seat 3.7 exercised the whole craft. What does a review introduce? Nothing. What does it recall? Everything. Every number printed below was pinned in its own seat. The unit’s verification engine re-checked each one. So the census you are about to read is a green ledger. Walk it seat by seat.' },
  { kind: 'para', text: 'The world does not change for a review. And this chapter had one world all along — the film club. Picture it. The club stands in its declared year 2026 with four relations. First, the roster. The member table holds 5 tuples over mid, name and city: m1 Ana of Pune, m2 Bala of Delhi, m3 Cara of Pune, m4 Divya of Nashik, m5 Esha of Delhi. Second, the lending ledger. The loan table holds 5 tuples over mid, film, genre and due. Cara rides two rows there. Esha rides none. Third, the fines ledger. The fee table holds 5 tuples over mid, film and amount, with paid_on beside them: Sahib fined Ana 120, Ravan fined Bala 260, Cara owing 40 for Vastra and 90 for Ravan, Divya’s Sahib row sitting at 0. Fourth, the screening schedule — the composite-key grid of two halls against two hours that chapter 2 priced. It stands ready for the craft seat’s simple predicate. Now meet the two witnesses. They ride every seat. Cara’s doubled loan is the duplication witness — one person, two rows. Esha’s empty side is the drop-out witness — one person, no rows. Watch them return in the join board, the count-distinct walk, the exists probes and the fees-per-city roll-up. How should you use this lesson? In its planned passes. Take the census first, recalled seat by seat. Then walk the concept map, edge by edge. Then the bloodlines — the three laws the voice keeps. After the passes come the nine-day week plan, the doorstep to chapter 4, and the self-test ladder.' },
  { kind: 'para', text: 'Now a word about the exam. The examination lines this book serves name this unit’s ground explicitly, and the review is where the rung is checked whole. GATE CSE’s Section 9 lists SQL query writing and nested subqueries as standing sets. UGC NET’s Unit 4 asks the same walks in its own wording. The craft seat’s closing census made that mapping a line item. Every query above was engine-checked on the club world. Every exercise below is written to the same register: a question, a query, an honest result. Where do the marks sit on this rung? On the walk from question to result. So the quiz and exercises at this lesson’s end rehearse exactly that walk.' },

  { kind: 'para', text: 'Recall seat 3.1 cold: the basic structure — the sentence every SQL query grows from. Home first: a query is a little machine with three stations. One station names the tables. One keeps rows. One keeps columns. The written order is select, from, where. The reading order is from → where → select — the **pipe**, the reading order your eyes follow. from names the range. where keeps the rows whose predicate passes. select keeps the columns named. Now price it on the roster. select name from member returns 5 rows, one per tuple. select city from member returns the bag — 5 rows with Pune twice, Delhi twice, Nashik once. Why the repeats? SQL’s default result keeps multiplicities. select distinct city collapses the bag to its set — 3 rows: Delhi, Nashik, Pune. And where city = ‘Pune’ keeps 2 of 5: Ana and Cara. The **bag honesty** was the seat’s first law: chapter 2’s π deduplicated by definition, while SQL’s select deduplicates only when asked. distinct is the keyword that buys the set back.' },
  { kind: 'para', text: 'The seat’s extensions filled the grammar out. First, the **join board** — the matching game where two ledgers glue together on a shared key. from member, loan with the matching mid glues the two ledgers into 5 rows: Ana with Sahib, Bala with Ravan, Cara with Vastra and with Ravan, Divya with Sahib. Why does Cara come twice? She lent twice. Why is Esha absent? She lent never. Second, the pattern and sort crafts. name like ‘A%’ keeps 1 row: Ana. film like ‘%an’ keeps 2 — the Ravan rows twice over. order by city, name arranges the whole roster as Bala, Esha, Divya, Ana, Cara. The cities sort Delhi, Delhi, Nashik, Pune, Pune, with names breaking the ties. Third, the set operations. The union of the Pune selection with the Delhi selection answers 2 — {Delhi, Pune}. Why only 2? Union is a set operation, and it collapses each arm before the merge. The intersect form asking for classics due 2026-03-02 answers {Sahib} — Vastra being a thriller. Fourth, the null ladder. A null city is neither = ‘Pune’ nor <> ‘Pune’. Both tests read unknown, and the row drops from both arms. That is **three-valued logic** — true, false, and a third answer, unknown — with is null the rescue.' },
  { kind: 'table', caption: 'Seat 3.1’s census at a glance — each clause walk, and its pinned result beside it.', head: ['the walk (seat 3.1)', 'the pinned result'], rows: [
    ['select name from member', '5 rows — one per tuple; the pipe with the identity predicate'],
    ['select city from member', 'the bag — 5 rows: Pune ×2, Delhi ×2, Nashik ×1'],
    ['select distinct city from member', '3 rows — Delhi, Nashik, Pune: the set bought with a keyword'],
    ['select name … where city = ‘Pune’', '2 rows — Ana, Cara'],
    ['from member, loan — the join board', '5 rows — Ana–Sahib, Bala–Ravan, Cara–Vastra, Cara–Ravan, Divya–Sahib'],
    ['name like ‘A%’ · film like ‘%an’', '1 row (Ana) · 2 rows (Ravan, Ravan)'],
    ['order by city, name', 'Bala, Esha, Divya, Ana, Cara — Delhi ×2, Nashik, Pune ×2'],
    ['the Pune arm union the Delhi arm', '2 rows — {Delhi, Pune}; the set discipline collapses both arms'],
    ['classics due 2026-03-02 — the intersect form', '1 row — {Sahib}'],
    ['a null city against = and <>', 'unknown both ways — the row drops from both arms; is null the rescue'],
  ] },
  { kind: 'algorithm', title: 'The pipe, recalled in four lines', lines: [
    { code: 'select name, city', note: 'the select clause — it keeps the columns the result names (π’s job)' },
    { code: 'from member', note: 'the range — one relation, five tuples' },
    { code: "where city = 'Pune'", note: 'the gate — keep the rows whose city passes; 2 of 5 survive' },
    { code: 'order by name;', note: 'the arrangement — a display choice, priced last' },
  ], note: 'The result is the pinned Pune pair — Ana and Cara, arranged alphabetically. The clause order is fixed by the grammar; you may not swap it. The reading order from → where → select is the pipe the census walked. Say both orders aloud once — they differ, and both matter.' },

  { kind: 'para', text: 'Recall seat 3.2: the declaration. It sets the DDL against chapter 1’s schema-versus-instance contract. Home first: the schema is the club’s empty form. The instance is the form filled in. The **DDL** — the data definition language — writes the schema. The **DML** — the data manipulation language — moves the instance. The type census pinned seven basic types: char, varchar, int, smallint, numeric, real/double precision, float. Two of them bite, so price them. char(10) holding ‘Avi’ appends 7 spaces to fill the fixed width. varchar(10) holds the 3 letters and nothing more. numeric(3,1) stores 44.5 exactly — 3 digits total, 1 after the point — and refuses 444.5, one digit over the budget. Now the create-table walks. They declared the club. member has 3 columns and primary key (mid). loan has 4 — mid, film, genre, due — and primary key (mid, film). That pair is the **composite key** chapter 2 predicted. And foreign key (mid) references member(mid) is the referential promise, typed at last. fee carried mid, film, amount numeric(6,2) and paid_on date.' },
  { kind: 'para', text: 'The DML trio then moved the instance, each walk priced on the pinned world. insert into member values (‘m6’, ‘Farid’, ‘Pune’) grows the roster to 6 tuples. Now try the trick. A second insert reuses m1. The primary key refuses it outright. That is the duplicate-mid refusal — chapter 2’s identification craft, now enforced by an engine. The insert-select form copied its rows from the ledger: insert into fee (select mid, film, 0 from loan where due = ‘2026-03-12’) seats 2 zero rows, one per loan due the twelfth. The update walk: update fee set amount = amount + 30 where mid = ‘m3’ walks Cara’s rows 40→70 and 90→120. The arithmetic is applied set-level — chapter 2’s rule-7 promise at work. The delete walk: delete from fee where amount = 0 takes the zero row away, and 4 remain. Last, the reshape pair. alter table member add join_year int declares a 4th column. drop table fee removes the relation itself. Three different destructions — and only one of them touches the schema.' },
  { kind: 'table', caption: 'Seat 3.2’s census at a glance — the type ledger, then the lifecycle walks.', head: ['the walk (seat 3.2)', 'the pinned result'], rows: [
    ['the type census', '7 basic types — char, varchar, int, smallint, numeric, real/double, float'],
    ['char(10) holding ‘Avi’', '7 spaces appended — the fixed-length law; varchar(10) holds 3'],
    ['numeric(3,1)', '44.5 stored exactly; 444.5 refused — one digit over the budget'],
    ['create table member · create table loan', 'member 3 columns + primary key (mid); loan 4 + primary key (mid, film) + foreign key (mid) references member(mid)'],
    ['insert (‘m6’, ‘Farid’, ‘Pune’)', '6 tuples — and the duplicate-mid insert refused by the primary key'],
    ['insert into fee (select mid, film, 0 …)', '2 rows — the zero rows seated for the loans due 2026-03-12'],
    ['update fee set amount = amount + 30 where mid = ‘m3’', 'Cara’s rows walk 40→70 and 90→120'],
    ['delete from fee where amount = 0', 'the zero row gone — 4 remain'],
    ['alter table member add join_year int · drop table fee', '4 columns declared · the relation itself removed'],
  ] },

  { kind: 'para', text: 'Recall seat 3.3: the function census — the **toolbox** that transforms values. Home first: a toolbox is a drawer of small helpers. Hand one a value; it hands you the changed value back. Three scalar families price per row. The math family: ABS(-40) → 40, the waived fine’s magnitude. ROUND(102.6) → 103. CEIL(2.1) → 3 and FLOOR(2.9) → 2 — the pair choosing sides of the fraction. MOD(7,2) → 1. POWER(2,10) → 1024. The text family: CONCAT(‘Sahib’, ‘ disc’) assembles ‘Sahib disc’. UPPER(‘classic’) folds to ‘CLASSIC’. LENGTH(‘Ravan’) counts 5. SUBSTRING(‘Vastra’, 1, 3) slices ‘Vas’. REPLACE(‘classic’, ‘c’, ‘k’) swaps to ‘klassik’. TRIM strips the padding char(10) would have kept. The date family declared the club’s calendar: YEAR(‘2026-03-02’) → 2026, MONTH → 3, DAY → 2. DATEDIFF(‘2026-03-05’, ‘2026-03-02’) → 3 — Ravan’s due sits three days after the 03-02 pair. DATEDIFF(‘2026-03-12’, ‘2026-03-02’) → 10 — the return wave, ten days on. DATE_FORMAT(‘2026-03-02’, ‘%d/%m’) dresses the date as 02/03.' },
  { kind: 'para', text: 'The fourth family is different in kind, and the seat made that shift the lesson’s hinge. Home first: the three families above taste one row at a time. The aggregate five drink a whole column. The **aggregate five** — avg, sum, max, min, count — eat a whole column and return one value. Priced on the fee ledger: avg(amount) → 102, sum → 510, max → 260, min → 0, count → 5. Two disciplines rode home. First, distinct works inside the aggregate. count(distinct mid) over fee returns 4 of 5 — Cara’s two rows collapse to one borrower. Second, the **retention honesty**. Add one more row — m1’s Sahib at 120 again — and the average walks 102 → 105. Why? Not because any single fine changed. Because the aggregate counts the bag. SQL’s aggregates retain duplicates unless told otherwise — the bag honesty, priced in money. Nulls, the seat added, are skipped by the aggregates rather than absorbed. count(*) alone never skips.' },
  { kind: 'table', caption: 'Seat 3.3’s census at a glance — three scalar families, and the aggregate five.', head: ['the family (seat 3.3)', 'the pinned calls'], rows: [
    ['math — magnitude · rounding · remainder · power', 'ABS(-40) → 40 · ROUND(102.6) → 103 · CEIL(2.1) → 3 · FLOOR(2.9) → 2 · MOD(7,2) → 1 · POWER(2,10) → 1024'],
    ['text — assembly · case · length · slice · swap · trim', 'CONCAT(‘Sahib’, ‘ disc’) → ‘Sahib disc’ · UPPER(‘classic’) → ‘CLASSIC’ · LENGTH(‘Ravan’) → 5 · SUBSTRING(‘Vastra’, 1, 3) → ‘Vas’ · REPLACE(‘classic’, ‘c’, ‘k’) → ‘klassik’ · TRIM padded → clean'],
    ['date — extractors · day gaps · display', 'YEAR → 2026 · MONTH → 3 · DAY → 2 · DATEDIFF(03-05, 03-02) → 3 · DATEDIFF(03-12, 03-02) → 10 · DATE_FORMAT → 02/03'],
    ['the aggregate five — the column collapses to one value', 'avg 102 · sum 510 · max 260 · min 0 · count 5 · count(distinct mid) → 4 · the 120-again walk: avg 105, not 102'],
  ] },

  { kind: 'para', text: 'Recall seat 3.4: the grouping and nesting engine. Here the aggregates turn per-group, and queries nest inside queries. Home first: sorting laundry. You split the clothes into piles, then count each pile. group by city does exactly that to the roster: Pune 2, Delhi 2, Nashik 1. One row per pile, and the counters sum back to 5. The join-then-group pipe priced the money. member joined to fee on the shared mid, grouped by city: Pune 250 (Ana’s 120 plus Cara’s 40 and 90), Delhi 260 (Bala alone), Nashik 0 (Divya’s zero row — a real pile that sums to zero). And Esha appears nowhere. She has no pair to deal. Now the gate. having count(*) >= 2 filters the groups the where clause never saw: Pune and Delhi pass; Nashik’s single member is refused. The order is law. where filters rows before grouping. having filters groups after.' },
  { kind: 'para', text: 'The **nests** come next — a select inside another select, the inner query computed first. The scalar nest froze a threshold: films with amount > (select avg(amount) from fee). The inner avg is 102. The outer walk keeps the 120 and the 260: {Ravan, Sahib}. The membership nest: films due 2026-03-02 → {Sahib, Vastra} by in. not in named the members with no fee row → {Esha} — the drop-out witness returned. The existence probes: exists finds the members with a loan — Ana, Bala, Cara, Divya, 4 of 5 — and not exists returns Esha. count(distinct mid) over loan agrees at 4, with Cara’s doubling collapsed. The quantified comparison closed the seat. amount > all (the ledger’s amounts) is honestly empty — the maximum 260 would have to beat itself. amount > some (the ledger’s amounts) returns the non-maximal set, the four nonzero rows. Remember the exam’s favorite emptiness: greater-than-all over a set containing the maximum. And remember some needs only one victim — one matching row is enough to say yes.' },
  { kind: 'table', caption: 'Seat 3.4’s census at a glance — the grouping walks, and every nest position.', head: ['the walk (seat 3.4)', 'the pinned result'], rows: [
    ['group by city (the head-count)', 'Pune 2 · Delhi 2 · Nashik 1 — the counters sum back to 5'],
    ['fees per city — the join-then-group pipe', 'Pune 250 · Delhi 260 · Nashik 0 — Esha absent for want of a pair'],
    ['having count(*) >= 2', 'Pune, Delhi — Nashik’s pile of 1 refused'],
    ['amount > (select avg(amount) from fee)', '{Ravan, Sahib} — the frozen threshold 102, cleared by 120 and 260'],
    ['films due 2026-03-02 — the membership nest', '{Sahib, Vastra}'],
    ['not in (the fee mids)', '{Esha} — no fee row'],
    ['exists (a loan) · not exists', 'Ana, Bala, Cara, Divya (4) · {Esha} — count(distinct mid) over loan agrees at 4'],
    ['amount > all … · amount > some …', 'empty — 260 cannot beat itself · the four nonzero rows'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Recall before you reread', text: 'The seats earned their numbers one at a time. A review earns them again by producing them cold. Try it now. Recite the seven census lines before you reread a single paragraph of the seats: the pipe and its bag; the declaration and its lifecycle; the toolbox and its aggregate five; the engine’s piles and nests; the promises; the stored logic and the risk; the craft’s gym. Whatever line will not come is not lost. It is simply the seat your week plan starts with. In five-year-old words: say your counting rhymes out loud before you open the book. The rhymes you already know prove what stuck. The one that trips is tomorrow’s first practice.' },
]

// ---------------------------------------------------------------------------
// seat 3R part part-db3R-b.ts
// ---------------------------------------------------------------------------

// part-db3R-b.ts — CS RUN 55, seat 3.R 'Unit 3 Completion Review', middle third:
// the census completed (seats 3.5 the promises, 3.6 the stored logic and its
// risk, 3.7 the craft), Illustration 1 (the census recalled seat by seat), the
// census-at-a-glance board, the four standing confusions, and the concept map —
// the eight stations walked edge by edge with Illustration 2. The builder
// db3RWeekSvg is defined here and used by the week-plan figure in part-c, as
// the orchestrator concatenates the three parts. Ground: cs-db-sks7e-ch3 +
// cs-db-gate-s9; pins-db3.txt PINs E-G. Study-never-reproduce absolute.

function db3RWeekSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const days: { tag: string; l1: string; l2: string; l3: string }[] = [
    { tag: 'Day 1 · 3.1', l1: 'the pipe', l2: 'bag · gate · join', l3: 'recount the walks' },
    { tag: 'Day 2 · 3.2', l1: 'the declaration', l2: '7 types · lifecycle', l3: 're-price refusals' },
    { tag: 'Day 3 · 3.3', l1: 'the toolbox', l2: 'math · text · date', l3: 're-run the calls' },
    { tag: 'Day 4 · 3.4', l1: 'the engine', l2: 'piles · nests · all', l3: 're-deal the groups' },
    { tag: 'Day 5 · 3.5', l1: 'the promises', l2: 'view · 5 families', l3: 're-walk the cascade' },
    { tag: 'Day 6 · 3.6', l1: 'stored logic', l2: 'call, trigger, risk', l3: 're-price the wall' },
    { tag: 'Day 7 · 3.7', l1: 'the craft', l2: 'gym · four traps', l3: 're-walk the steps' },
    { tag: 'Day 8', l1: 'map + self-test', l2: 'redraw the 7 edges', l3: 'then take the quiz' },
    { tag: 'Day 9', l1: 'the doorstep', l2: 'preview ch.4 E-R', l3: 'read ahead, lightly' },
  ]
  const w = 126
  const h = 96
  const pitch = 136
  const x0 = 12
  const floor = 430
  const yOf = (i: number) => 318 - 25 * i
  const stemSvg = days
    .map((_, i) => {
      const x = x0 + i * pitch
      const fill = i < 7 ? '#2563eb' : '#059669'
      return `<rect x="${x}" y="${yOf(i)}" width="${w}" height="${floor - yOf(i)}" fill="${fill}" opacity="0.10"/>`
    })
    .join('')
  const panelSvg = days
    .map((d, i) => {
      const x = x0 + i * pitch
      const y = yOf(i)
      const stroke = i < 7 ? '#2563eb' : '#059669'
      return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
        `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>${d.tag}</text>` +
        `<text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${d.l1}</text>` +
        `<text x="${x + w / 2}" y="${y + 61}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${d.l2}</text>` +
        `<text x="${x + w / 2}" y="${y + 78}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${d.l3}</text>`
      )
    })
    .join('')
  return (
    `<svg viewBox="0 0 1240 468" role="img" aria-label="The nine-day spaced-repetition plan: nine day panels rising left to right. Days one to seven recall one seat each in census order — seat 3.1 the pipe, seat 3.2 the declaration, seat 3.3 the toolbox, seat 3.4 the engine, seat 3.5 the promises, seat 3.6 the stored logic, seat 3.7 the craft — day eight redraws the concept map from memory with its seven edges and then takes the quiz, and day nine previews chapter 4 E-R design at the doorstep. The seven seat days carry the blue of the census; the two closing days carry the green of the map and the door." font-family="${font}">` +
    `<text x="620" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The nine-day week plan — one seat a day</text>` +
    `<text x="620" y="52" text-anchor="middle" font-size="12" fill="#64748b">days 1-7 recall the seven seats in census order · day 8 redraws the map and takes the quiz · day 9 reads ahead at the doorstep</text>` +
    stemSvg +
    `<line x1="14" y1="${floor}" x2="1226" y2="${floor}" stroke="#94a3b8" stroke-width="1.5"/>` +
    panelSvg +
    `<text x="620" y="452" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>revisit each seat once — every count above is the unit’s own pinned census, not new material</text>` +
    `</svg>`
  )
}

export const blocks3Rb: Block[] = [
  { kind: 'para', text: 'Recall seat 3.5: the promises — three layers laid over the table. Home first: a promise is a rule the club writes down once, and every visit must obey. Layer one, the view. create view pune_members as select mid, name from member where city = ‘Pune’ stores the QUERY, not the rows. That is the **view** — a saved question that cooks its rows fresh on demand. Its 2 rows, Ana and Cara, materialize at every future select. The classic security use prices the same idea: a salary-free view narrows what a clerk can see. Layer two, the constraint census. It counted 5 families: not null, primary key, foreign key, unique, check. The foreign key priced chapter 2’s dangling refusal in SQL. loan.mid references member(mid), so a loan naming m9 — a mid member has never heard of — is refused at the door. Layer three, the cascade arithmetic. It gave the refusal its two honest policies. With on delete cascade, deleting m4 takes three rows together: the member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0). With on delete set null, the loan row survives, carrying a null mid. Same departure, two declared consequences.' },
  { kind: 'para', text: 'The remaining families and the privilege walk closed the seat. unique on (name, city) holds across the roster — every name-city pair distinct. check (amount >= 0) holds on all 5 fee rows. Each is a schema fact no single row can prove; each is verified against the pinned instance. Then authorization said who may touch what. The **privilege census** — select, insert, update, delete, with references and all privileges rounding out the family — moves by grant and revoke. grant select on member to clerk hands the read and nothing else. No privilege, no query. The seat’s closing picture held all three layers in one sentence. The view narrows what you SEE. The constraint narrows what you may WRITE. The privilege narrows what you may TOUCH.' },
  { kind: 'table', caption: 'Seat 3.5’s census at a glance — the view, the five constraint families, the privilege walk.', head: ['the walk (seat 3.5)', 'the pinned result'], rows: [
    ['create view pune_members …', '2 rows on demand — (m1, Ana), (m3, Cara); stored once as the query'],
    ['the 5 constraint families', 'not null · primary key · foreign key · unique · check'],
    ['loan.mid references member(mid)', 'the m9 refusal, SQL-priced — the row would dangle'],
    ['on delete cascade at m4', '3 rows die together — member, loan (m4, Sahib), fee (m4, Sahib, 0)'],
    ['on delete set null', 'the loan row survives with a null mid'],
    ['unique (name, city) · check (amount >= 0)', 'every pair distinct across member · the check holds on all 5 fee rows'],
    ['grant select on member to clerk', 'the read handed over, nothing else — revoke takes it back'],
  ] },

  { kind: 'para', text: 'Recall seat 3.6: the stored logic and its risk. Home first: some helpers live in the club’s office. You call them; they work inside. A **procedure** stores a statement block IN the database: create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values (p_mid, p_film, p_amount, curdate()); end. Parameters in, work done, no value returned. The declare/begin/end census frames the body. call add_fine(‘m3’, ‘Vastra’, 70) seats the 6th fee row, and the ledger’s sum walks 510 → 580. Why call the procedure instead of shipping SQL? The logic lives where the data lives. The database administrator owns it. One audited door replaces many hand-built ones. A **trigger** stores a REACTION: after insert on loan, the body inserts the zero-fee row automatically. begin atomic makes the pairing indivisible. The walk: inserting loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’) fires the trigger exactly once. The zero row (m5, Gulaab, 0) appears with no application code at all.' },
  { kind: 'para', text: 'The risk was born where data is allowed to masquerade as code. Build the login check by string concatenation — where name = ‘…’ and password = ‘…’ — and watch what one hostile input can do. An input carrying the quote-break ‘ OR ‘1’=‘1 rewrites the predicate into a **tautology** — a claim true for every row, true no matter what. The OR-truth is true for every row. So the query returns all 5 member rows, not the 1 intended. The defense census answered with structure, not vigilance. **Parameterized queries** — prepared statements — separate the statement from the data at the API. The ? slot receives the input as a value that is never parsed as code. Stored procedures shrink the blast radius. Least privilege bounds what any single compromised query can touch. The discipline in one line: code lives in procedures, reactions live in triggers, data never lives as code. The Cybersecurity shelf owns the deeper injection arc — cross-referenced here, never duplicated.' },
  { kind: 'table', caption: 'Seat 3.6’s census at a glance — the procedure, the trigger, the tautology and the defense.', head: ['the walk (seat 3.6)', 'the pinned result'], rows: [
    ['the procedure census', 'create procedure · IN parameters · declare · begin/end · the table effect'],
    ['call add_fine(‘m3’, ‘Vastra’, 70)', 'the 6th fee row — the ledger’s sum walks 510 → 580'],
    ['the trigger census', 'after insert on loan — the zero-fine row auto-created, begin atomic'],
    ['insert loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’)', 'the trigger fires once — the zero row (m5, Gulaab, 0)'],
    ['the quote-break ‘ OR ‘1’=‘1', 'the tautology — the predicate true for every row'],
    ['the naive login check, broken', 'ALL 5 member rows return, not 1'],
    ['the defense', 'parameterized queries / prepared statements — the data never parsed as code · least privilege bounds the blast radius'],
  ] },

  { kind: 'para', text: 'Recall seat 3.7: the craft census — seven seats of syntax exercised as one discipline. Home first: a gym is a room where the whole season’s practice comes together. The gym ran the query families against the whole world. The members with a classic out: {Ana, Divya}. The join carries a genre predicate, and Sahib comes back twice. The cities with more than one member: {Delhi, Pune} — group by with a having gate. The most expensive fine: Ravan at 260, m2’s row. max found it, then the join back named it. The films out at more than one copy: {Ravan, Sahib}, 2 each — a group by film with a count. The members with two loans: {Cara} alone. The halls screening the thriller: {Beta} — the screening table’s simple predicate. The fees-per-city ledger: Delhi 260, Nashik 0, Pune 250. And the average city fee: 170. That is the same 510 divided by 3 piles — NOT the 102 average of rows.' },
  { kind: 'para', text: 'Then the craft discipline and its traps. Five steps, one habit. Read the English and name the tables. Name the shape — single relation, join, group, or nest. Write the select-from-where skeleton. Fill the predicates. Then run it mentally, row by row. The club is small enough to verify, and verification is the habit the whole unit trained. The four standing traps each carry an escape. The bag-versus-set: distinct forgotten where the question wants a set. Where-versus-having: the group filter written as a row filter. The average-of-groups against the average-of-rows: 170 against 102 — the denominator priced. And the correlated-subquery direction: which query runs per row of which. The S9 lens closed the census. SQL query writing and nested subqueries are standing GATE sets, and the gym above is the rehearsal — every query engine-checked on the club world.' },
  { kind: 'algorithm', title: 'The craft seat’s worked query, recalled', lines: [
    { code: 'select m.name, l.film', note: 'the columns the question needs. No more.' },
    { code: 'from member m join loan l', note: 'the range — two relations, renamed for the walk' },
    { code: 'on m.mid = l.mid', note: 'the glue — the shared mid, the join board of seat 3.1' },
    { code: "where l.genre = 'classic';", note: 'the gate — keep only the classic rows. Sahib comes back twice; Cara’s rows refuse' },
  ], note: 'The result: Ana with Sahib and Divya with Sahib — the pinned pair {Ana, Divya} over the duplication witness. Every clause above was priced in an earlier seat. The craft seat’s work was composing them under pressure. Check the rows yourself — the club is small enough to walk.' },
  { kind: 'table', caption: 'The worked query’s result as pinned: 2 rows — the members with a classic out.', head: ['name', 'film'], rows: [
    ['Ana', 'Sahib'],
    ['Divya', 'Sahib'],
  ] },
  { kind: 'table', caption: 'Seat 3.7’s census at a glance — the gym, every answer engine-checked.', head: ['the question (seat 3.7)', 'the pinned answer'], rows: [
    ['members with a classic out', '{Ana, Divya} — Sahib ×2, the join with a genre predicate'],
    ['cities with more than one member', '{Delhi, Pune} — group by + having'],
    ['the most expensive fine', 'Ravan at 260 — m2’s row, max then the join back'],
    ['films out at more than one copy', '{Ravan, Sahib} — 2 each'],
    ['members with two loans', '{Cara}'],
    ['halls screening the thriller', '{Beta} — the screening predicate'],
    ['the fees-per-city ledger', 'Delhi 260 · Nashik 0 · Pune 250'],
    ['the average city fee', '170 — 510 over 3 piles, not 102 over 5 rows'],
  ] },

  { kind: 'example', title: 'Illustration 1. The census recalled — seven engines, seat by seat', steps: [
    'Take the unit as one voice with seven registers, not seven separate lessons: the pipe, the declaration, the toolbox, the engine, the promises, the stored logic, the craft. One voice, seven accents.',
    'So, seat 3.1 first: from → where → select; the city bag of 5 with Pune ×2 and Delhi ×2; distinct → 3; the Pune gate → Ana and Cara; the join board → 5 pairs; like → 1 and 2; the sort → Bala, Esha, Divya, Ana, Cara; the union → {Delhi, Pune}; the intersect → {Sahib}; a null drops from both arms.',
    'Now, seat 3.2: seven types; char(10) pads ‘Avi’ with 7 spaces; numeric(3,1) takes 44.5 and refuses 444.5; the create walks key the club; then the lifecycle — the m6 insert to 6 tuples, the duplicate-mid refusal, the insert-select’s 2 zero rows, the +30 walk of 40→70 and 90→120, the delete to 4, the alter to 4 columns, the drop.',
    'Check seat 3.3: the math calls from ABS(-40) → 40 to POWER(2,10) → 1024; CONCAT assembles, LENGTH counts 5, DATEDIFF walks 3 and 10; the aggregate five read avg 102 · sum 510 · max 260 · min 0 · count 5, with count(distinct mid) → 4 and the 120-again walk pricing retention: avg 105.',
    'And seat 3.4: the piles 2-2-1; the fees per city 250/260/0; having keeps Pune and Delhi; the scalar nest freezes 102 and keeps {Ravan, Sahib}; in and not in return {Sahib, Vastra} and {Esha}; exists agrees with count(distinct) at 4; > all is empty, > some is the four nonzero.',
    'Then seats 3.5 with 3.6: the pune view stores its query and answers 2; five constraint families with the m9 refusal and the cascade’s 3 rows; grant select to clerk; add_fine seats the 6th row and 510 → 580; the trigger fires once for Gulaab’s zero row; the quote-break tautology returns 5 — prepared statements the wall.',
    'Hence seat 3.7, the convergence: the gym’s eight answers and the four traps — and the whole census is the unit compressed to its skeleton; any line that will not come unaided is your first day in the week plan below.',
  ], answer: 'Seven engines, one skeleton: the pipe · the declaration · the toolbox · the engine · the promises · the stored logic · the craft — every count the unit pinned.' },
  { kind: 'table', caption: 'The unit census on one board — seven seats, their engines, their pinned lines. The board is the review’s first plate: read it, cover it, reproduce it.', head: ['Seat', 'Engine', 'Pinned census'], rows: [
    ['3.1 — the basic structure', 'the pipe: from → where → select', 'name → 5 · the city bag 5 (Pune 2, Delhi 2, Nashik 1) · distinct → 3 · where ‘Pune’ → 2 (Ana, Cara) · the join → 5 pairs · like ‘A%’ → 1 · ‘%an’ → 2 · order by city, name → Bala, Esha, Divya, Ana, Cara · union → {Delhi, Pune} · intersect → {Sahib} · a null drops from both arms'],
    ['3.2 — the declaration', 'DDL/DML: create · insert · update · delete · alter · drop', '7 types · char(10) pads ‘Avi’ with 7 spaces · numeric(3,1) takes 44.5, refuses 444.5 · member 3 columns + PK(mid) · loan 4 + PK(mid, film) + FK · insert m6 → 6 · the duplicate refused · insert-select → 2 · +30 walks 40→70, 90→120 · delete → 4 remain · alter → 4 columns'],
    ['3.3 — the toolbox', 'math · text · date · the aggregate five', 'ABS(-40) → 40 · ROUND(102.6) → 103 · CEIL(2.1) → 3 · FLOOR(2.9) → 2 · MOD(7,2) → 1 · POWER(2,10) → 1024 · LENGTH(‘Ravan’) → 5 · DATEDIFF → 3 and 10 · DATE_FORMAT → 02/03 · avg 102 · sum 510 · max 260 · min 0 · count 5 · count(distinct mid) → 4 · the 120-again walk: avg 105'],
    ['3.4 — the engine', 'group by · having · the nests · some/all', 'piles 2-2-1 · fees per city 250/260/0 · having ≥ 2 → Pune, Delhi · > avg → {Ravan, Sahib} · due-02 films {Sahib, Vastra} · not in → {Esha} · exists → 4 members · count(distinct mid) over loan → 4 · > all empty · > some the four nonzero'],
    ['3.5 — the promises', 'views · 5 constraint families · grant/revoke', 'pune_members → (m1, Ana), (m3, Cara) · stored as the query, rows on demand · the m9 refusal SQL-priced · cascade: m4 takes 3 rows · set null the alternative · (name, city) unique · amount >= 0 on 5 rows · grant select on member to clerk'],
    ['3.6 — the stored logic', 'procedures · triggers · the injection risk', 'add_fine(‘m3’, ‘Vastra’, 70) → the 6th row, sum 510 → 580 · after insert on loan fires once → (m5, Gulaab, 0) · the tautology ‘ OR ‘1’=‘1 · the quote-break returns 5 rows, not 1 · the defense: prepared statements · least privilege'],
    ['3.7 — the craft', 'the gym · the four traps', 'classic members {Ana, Divya} · multi-member cities {Delhi, Pune} · the max fine Ravan 260 (m2) · multi-copy films {Ravan, Sahib} · two-loan members {Cara} · thriller halls {Beta} · fees per city 260/0/250 · the city average 170'],
  ] },
  { kind: 'callout', tone: 'warn', title: 'The four confusions the census keeps catching', text: 'The seats share one small stage, and the exam draws its favorite traps from the crossings. **where versus having**: where filters rows before the piles exist. having filters the piles after. Nashik’s pile of 1 is refused by having — never by where. **The two averages**: 102 is 510 over 5 fee rows. 170 is 510 over 3 city piles. Both correct, different denominators — and the trap is quoting one for the other. **distinct versus the set operations**: distinct is a choice written into the select clause. union, intersect and except deduplicate by definition. union all is the bag form that keeps 4. **The procedure versus the trigger**: add_fine waits for its call, and does nothing until one arrives. The loan-arrival trigger fires itself, exactly once, the moment the insert lands. Say each distinction aloud once. A review that cannot kill these four confusions has not finished its census. In five-year-old words: four twins stand in one hallway, and the exam asks you to tell them apart. Rows are picked first; piles are picked second. Averages divide by rows or by piles. distinct is a word you choose; the set operations come with it built in. A called helper waits; a trigger helper jumps. Learn each twin’s face once, and the traps stay shut.' },

  { kind: 'heading', text: 'The Concept Map: Eight Stations, Seven Edges' },
  { kind: 'para', text: 'A census is a list. A map is a structure. The unit’s seven seats are not neighbors by accident. Each exists because the previous seat forced a question into the open, and the concept map draws those answers as edges. Read left to right and down. The algebra of chapter 2 sits at the root. Its operators wear SQL syntax at seat 3.1. The working queries demand a declared ground at seat 3.2. The declared values invite transformation at seat 3.3. The aggregate five turn per-group and the nests open at seat 3.4. The stored query and the guarded writes arrive at seat 3.5. The promises grow stored logic and a risk at seat 3.6. Everything converges in the craft at seat 3.7. The figure below is the whole unit on one plate. Walk each edge by name. Why? Because the edge names, not the station names, are what the exam and the later chapters will actually ask you to produce.' },
  { kind: 'figure', caption: 'The Unit 3 concept map, walked left to right and down: the algebra at the root, then the pipe, the declaration, the toolbox, the engine, the promises, the stored logic and the craft. Eight stations joined by seven named edges, with the three bloodlines banded beneath.', svg: db3RConceptMapSvg() },
  { kind: 'para', text: 'Walk edges 1 through 3. Edge 1, the operators wear syntax: σ becomes where, π becomes select, ⋈ becomes the from-join, and ∪, ∩ and − become union, intersect and except. Seat 3.1 was nothing more than chapter 2’s algebra learning to spell. That is why every count matched the algebra’s — the Pune gate 2, the join 5 with Cara doubled and Esha dropped. Edge 2, the schema arrives as the DDL: the pipe ran all chapter on tables nobody had declared. Seat 3.2 paid that debt — the type census, the create walks, the primary and foreign keys typed where chapter 2 had only promised them. Edge 3, the declared types feed the calls: numeric(3,1) and the date columns are what the toolbox’s functions eat. The declaration seat did not merely permit seat 3.3. It supplied its raw material.' },
  { kind: 'para', text: 'Walk edges 4 through 6. Edge 4, the five become per-group as the nests open: seat 3.3’s aggregates priced whole columns (avg 102, sum 510). Seat 3.4’s group by turned them into per-pile instruments — the fees per city, the having gate — while the subquery taught one query to consume another. The scalar nest freezing 102. The membership and existence probes returning {Sahib, Vastra} and {Esha}. Edge 5, the query is stored as the view and the writes get guarded: seat 3.5 took the query object itself and made it permanent (pune_members, 2 rows on demand). Then it fenced the writes with the five constraint families, and fenced the touchers with grant and revoke. Edge 6, the promises grow stored logic — and a risk: seat 3.6 moved logic INTO the database (the procedure called, the trigger fired once). It priced the boundary crossed: the tautology that returns 5 rows, and the prepared statement that stops it.' },
  { kind: 'para', text: 'Walk edge 7, then walk the whole map backward. Edge 7, everything converges in the craft: seat 3.7 exercised every station at once. A join with a predicate (edge 1). A group by with a having gate (edge 4). A roll-up whose average has two honest answers (edges 3 and 4). And the four traps standing over all of them. Now walk it home, question by question. Why does the craft seat exist? Because every earlier seat left its walk unrehearsed under pressure. Why could seat 3.7 join member to loan so casually? Because seat 3.2 declared the keys the join glues on. Why do the traps bite at all? Because the bag honesty, the where-having order and the two averages are laws with prices, not style preferences. And why is there a map at all? Because the algebra sits at the root: every station speaks σ, π and ⋈ in some accent. The three bloodlines banded beneath the figure are what the next section makes explicit.' },
  { kind: 'example', title: 'Illustration 2. The map walked — one chain, seven edges', steps: [
    'Take the map as the census re-joined: eight stations, seven edges. Every edge is a name you can say without the figure.',
    'So, edges 1 through 3 — the operators wear syntax (σ → where, π → select, ⋈ → the from-join, the set ops → union/intersect/except); the schema arrives as the DDL; the declared types feed the calls.',
    'Now, edges 4 through 6 — the aggregate five become per-group as the nests open; the query is stored as the view and the writes get guarded; the promises grow stored logic, and the data-as-code risk is born at the boundary.',
    'Check edge 7 — everything converges in the craft: the gym’s eight answers retrace the edges, and the four traps are the edges’ laws with prices attached.',
    'And walk it backward — the craft exists because the walks were unrehearsed; the keys were declared because the join needs them; the toolbox eats the declared types; the syntax spells the algebra.',
    'Hence the map is one sentence: the algebra learned to spell, the spelling learned to declare, the declarations learned to compute, group and nest, the queries learned to promise, the promises learned to act — and the whole chain learned to be exercised.',
  ], answer: 'Eight stations, seven named edges: the algebra → the pipe → the declaration → the toolbox → the engine → the promises → the stored logic → the craft.' },
  { kind: 'list', marker: 'decimal', items: [
    'Edge 1 — the operators wear syntax: σ → where · π → select · ⋈ → the from-join · ∪ ∩ − → union/intersect/except; the counts match the algebra’s.',
    'Edge 2 — the schema arrives as the DDL: 7 types, the create walks, PK(mid) and PK(mid, film), the FK typed.',
    'Edge 3 — the declared types feed the calls: numeric(3,1) and the date columns are the toolbox’s raw material.',
    'Edge 4 — the five become per-group, the nests open: the piles 2-2-1, having’s gate, the frozen 102, {Sahib, Vastra} and {Esha}.',
    'Edge 5 — the query is stored as the view; the writes get guarded: pune_members on demand, the 5 constraint families, grant and revoke.',
    'Edge 6 — the promises grow stored logic and a risk: add_fine called, the trigger fired once, the tautology refused by prepared statements.',
    'Edge 7 — everything converges in the craft: the gym’s eight answers, the four traps, the S9 register.',
  ] },
  { kind: 'callout', tone: 'insight', title: 'The map is the rung’s floor plan', text: 'Hold this map and no seat of the unit is an island. When a later chapter feels isolated, find its station on the map. Name the edge that brought you there. The examiner’s first question about SQL is always an edge question: which station does it stand on, and which edge did it ride in on? The map also plans repair. A failed census line points at a station. The week plan below walks the stations one day at a time, in exactly this order. In five-year-old words: the map is the town’s bus route. Every new lesson boards at some stop. Name the stop, name the ride, and you are never lost in a new chapter. When a line fails, the route tells you which stop to revisit first.' },
]

// ---------------------------------------------------------------------------
// seat 3R part part-db3R-c.ts
// ---------------------------------------------------------------------------

// part-db3R-c.ts — CS RUN 55, seat 3.R 'Unit 3 Completion Review', last third:
// the three bloodlines (the algebra under the syntax, the bag honesty,
// data-never-code), the nine-day week plan (the builder db3RWeekSvg lives in
// part-db3R-b.ts and is referenced bare here, as the orchestrator concatenates
// the three parts), the doorstep to ch.4 'Database Design and E-R Modeling'
// with the GATE census recited, and the self-test ladder — the quiz (pinned key
// V-DB3R: [4, 3, 1, 0, 2]) and eleven exercises across three sets spanning all
// seven content seats. Builders db3RCousinPanelSvg (the worked-cousin panel)
// and db3RDependencySvg (the unit dependency graph) are defined here and used
// by this file's solution figures. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9;
// pins-db3.txt PINs D-H. Study-never-reproduce absolute.

function db3RCousinPanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const W = 780
  const H = 402
  const top = 48
  const barH = 22
  const headH = 18
  const rowH = 24
  const n = 5
  const bodyY = top + barH + headH
  const panelH = barH + headH + n * rowH + 8
  const cy = (i: number) => bodyY + i * rowH + rowH / 2 + 4
  const members: [string, string, string][] = [
    ['c1', 'Ila', 'Pune'],
    ['c2', 'Jai', 'Delhi'],
    ['c3', 'Kiran', 'Pune'],
    ['c4', 'Lalit', 'Nashik'],
    ['c5', 'Mohan', 'Delhi'],
  ]
  const loans: [string, string, string, string][] = [
    ['c1', 'Mira', 'classic', '03-02'],
    ['c2', 'Tara', 'drama', '03-05'],
    ['c3', 'Mira', 'classic', '03-12'],
    ['c4', 'Neel', 'thriller', '03-12'],
    ['c5', 'Tara', 'drama', '03-02'],
  ]
  const verdicts: { t: string; keep: boolean }[] = [
    { t: 'keep', keep: true },
    { t: 'refuse', keep: false },
    { t: 'keep', keep: true },
    { t: 'refuse', keep: false },
    { t: 'refuse', keep: false },
  ]
  const memberX = 16
  const memberW = 200
  const loanX = 240
  const loanW = 300
  const verdictX = 556
  const verdictW = 86
  const panel = (x: number, w: number, color: string, title: string, heads: { t: string; x: number; a: 'middle' | 'start' | 'end' }[]): string =>
    `<rect x="${x}" y="${top}" width="${w}" height="${panelH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${top + barH} L ${x} ${top + 8} Q ${x} ${top} ${x + 8} ${top} L ${x + w - 8} ${top} Q ${x + w} ${top} ${x + w} ${top + 8} L ${x + w} ${top + barH} Z" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${top + 15.5}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    heads.map((h) => `<text x="${h.x}" y="${top + barH + 13.5}" text-anchor="${h.a}" font-family="${font}" font-size="12" fill="#64748b">${h.t}</text>`).join('') +
    Array.from({ length: n - 1 }, (_, i) => i + 1)
      .map((i) => `<line x1="${x + 10}" y1="${bodyY + i * rowH}" x2="${x + w - 10}" y2="${bodyY + i * rowH}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`)
      .join('')
  const strike = (cx: number, y: number): string =>
    `<line x1="${cx - 26}" y1="${y - 4}" x2="${cx + 26}" y2="${y - 4}" stroke="#dc2626" stroke-width="1.3" stroke-opacity="0.75"/>`
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The lending cousin, the five-step craft walked on a fresh roster. member2 holds five tuples: c1 Ila Pune, c2 Jai Delhi, c3 Kiran Pune, c4 Lalit Nashik, c5 Mohan Delhi. loan2 holds five tuples: c1 Mira classic 03-02, c2 Tara drama 03-05, c3 Mira classic 03-12, c4 Neel thriller 03-12, c5 Tara drama 03-02 — with c5's row tinted amber as the one new row, because every cousin lends where Esha dropped in the club's own world. A verdict column tests each loan row against genre equals classic: keep, refuse, keep, refuse, refuse. The query box below spells the join with the predicate and the sort, and the result reads Ila and Kiran, both Pune, five candidates surviving as two. The craft footer lists the five steps: read the English and name the tables, name the shape, write the skeleton, fill the predicates, verify row by row." font-family="${font}">` +
    `<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The lending cousin — the five-step craft on a fresh roster</text>` +
    panel(memberX, memberW, '#2563eb', 'member2 — the cousin roster', [
      { t: 'cid', x: memberX + 24, a: 'middle' },
      { t: 'name', x: memberX + 58, a: 'start' },
      { t: 'city', x: memberX + 132, a: 'start' },
    ]) +
    members
      .map(
        (r, i) =>
          `<text x="${memberX + 24}" y="${cy(i)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
          `<text x="${memberX + 58}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          `<text x="${memberX + 132}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`,
      )
      .join('') +
    panel(loanX, loanW, '#059669', 'loan2 — the cousin ledger', [
      { t: 'cid', x: loanX + 24, a: 'middle' },
      { t: 'film', x: loanX + 58, a: 'start' },
      { t: 'genre', x: loanX + 156, a: 'start' },
      { t: 'due', x: loanX + loanW - 12, a: 'end' },
    ]) +
    `<rect x="${loanX + 1}" y="${bodyY + 4 * rowH + 1}" width="${loanW - 2}" height="${rowH - 2}" fill="#d97706" fill-opacity="0.12"/>` +
    loans
      .map(
        (r, i) =>
          `<text x="${loanX + 24}" y="${cy(i)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
          `<text x="${loanX + 58}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          `<text x="${loanX + 156}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>` +
          `<text x="${loanX + loanW - 12}" y="${cy(i)}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[3]}</text>`,
      )
      .join('') +
    `<text x="${loanX + loanW / 2}" y="${bodyY + n * rowH + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706" ${halo}>c5’s row — the one new row: every cousin lends, nobody drops</text>` +
    verdicts
      .map((v, i) => {
        const y = cy(i)
        const color = v.keep ? '#059669' : '#64748b'
        return (
          `<text x="${verdictX + verdictW / 2}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="${v.keep ? '600' : '400'}" fill="${color}" ${halo}>${v.t}</text>` +
          (v.keep ? '' : strike(verdictX + verdictW / 2, y))
        )
      })
      .join('') +
    `<text x="${verdictX + verdictW / 2}" y="${top + barH + 13.5}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">genre = ‘classic’</text>` +
    `<rect x="16" y="244" width="748" height="80" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="32" y="266" font-family="${font}" font-size="12.5" fill="#1e293b">select m.name, m.city</text>` +
    `<text x="32" y="284" font-family="${font}" font-size="12.5" fill="#1e293b">from member2 m join loan2 l on m.cid = l.cid</text>` +
    `<text x="32" y="302" font-family="${font}" font-size="12.5" fill="#1e293b">where l.genre = 'classic' order by m.city, m.name;</text>` +
    `<text x="748" y="302" text-anchor="end" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669" ${halo}>→ Ila, Kiran — 5 candidates, 2 survivors</text>` +
    `<rect x="16" y="336" width="748" height="40" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="352" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>the five steps — 1 read the English, name the tables · 2 name the shape (join + predicate + sort)</text>` +
    `<text x="390" y="368" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>3 write the skeleton · 4 fill the predicates · 5 verify row by row — the craft the club rehearsed, on a world one row away</text>` +
    `</svg>`
  )
}

function db3RDependencySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const W = 780
  const H = 262
  const boxW = 84
  const boxH = 56
  const y = 110
  const pitch = 106
  const x0 = 24
  const seats: { x: number; n: string; name: string; missed: boolean }[] = [
    { x: x0, n: 'seat 3.1', name: 'the pipe', missed: true },
    { x: x0 + pitch, n: 'seat 3.2', name: 'declaring', missed: false },
    { x: x0 + 2 * pitch, n: 'seat 3.3', name: 'the toolbox', missed: false },
    { x: x0 + 3 * pitch, n: 'seat 3.4', name: 'the engine', missed: false },
    { x: x0 + 4 * pitch, n: 'seat 3.5', name: 'the promises', missed: true },
    { x: x0 + 5 * pitch, n: 'seat 3.6', name: 'stored logic', missed: false },
    { x: x0 + 6 * pitch, n: 'seat 3.7', name: 'the craft', missed: false },
  ]
  const center = (s: (typeof seats)[number]) => s.x + boxW / 2
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The unit dependency graph for planning a restudy route. The chain runs seat 3.1 the pipe, seat 3.2 the declaration, seat 3.3 the toolbox, seat 3.4 the engine, seat 3.5 the promises, seat 3.6 the stored logic, seat 3.7 the craft, joined left to right by arrows. Two dashed violet cross edges ride above: seat 3.1 to seat 3.4, the where-grammar the nests reuse, and seat 3.2 to seat 3.5, the constraint clauses born with the create walks. Seats 3.1 and 3.5 carry red borders as the missed seats, and the emerald restudy route runs 3.1 to 3.2 along the chain, then hops beneath the boxes from 3.2 straight to 3.5 through the cross edge — with seats 3.3 and 3.4 waiting this pass." font-family="${font}">` +
    `<defs><marker id="db3Rdg-v" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker><marker id="db3Rdg-e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="db3Rdg-i" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph — a restudy route read off it</text>` +
    `<text x="390" y="44" text-anchor="middle" font-size="12" fill="#64748b">the chain 3.1 → … → 3.7, two cross edges dashed above, the missed seats marked, the route in emerald</text>` +
    `<path d="M ${center(seats[0])} ${y - 2} L ${center(seats[0])} 92 L ${center(seats[3])} 92 L ${center(seats[3])} ${y - 2}" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db3Rdg-v)"/>` +
    `<text x="${(center(seats[0]) + center(seats[3])) / 2}" y="86" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>the where-grammar the nests reuse</text>` +
    `<path d="M ${center(seats[1])} ${y - 2} L ${center(seats[1])} 70 L ${center(seats[4])} 70 L ${center(seats[4])} ${y - 2}" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db3Rdg-v)"/>` +
    `<text x="${(center(seats[1]) + center(seats[4])) / 2}" y="64" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>the constraint clauses born with the tables</text>` +
    seats
      .map(
        (s) =>
          `<rect x="${s.x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${s.missed ? '#dc2626' : '#94a3b8'}" stroke-width="${s.missed ? 2 : 1.2}"/>` +
          `<text x="${center(s)}" y="${y + 22}" text-anchor="middle" font-size="12" fill="${s.missed ? '#dc2626' : '#64748b'}" ${halo}>${s.n}</text>` +
          `<text x="${center(s)}" y="${y + 40}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>${s.name}</text>`,
      )
      .join('') +
    seats
      .slice(0, 6)
      .map(
        (s, i) =>
          `<line x1="${s.x + boxW + 3}" y1="${y + boxH / 2}" x2="${seats[i + 1].x - 3}" y2="${y + boxH / 2}" stroke="${i === 0 ? '#059669' : '#334155'}" stroke-width="${i === 0 ? 2.2 : 1.4}" marker-end="url(#${i === 0 ? 'db3Rdg-e' : 'db3Rdg-i'})"/>`,
      )
      .join('') +
    `<path d="M ${center(seats[1])} ${y + boxH + 2} L ${center(seats[1])} 196 L ${center(seats[4])} 196 L ${center(seats[4])} ${y + boxH + 2}" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#db3Rdg-e)"/>` +
    `<text x="${(center(seats[1]) + center(seats[4])) / 2}" y="212" text-anchor="middle" font-size="12" font-weight="600" fill="#059669" ${halo}>the restudy route — 3.1 → 3.2 → 3.5</text>` +
    `<text x="390" y="234" text-anchor="middle" font-size="12" fill="#334155" ${halo}>red border — the seats this route repairs (the set-op collapse at 3.1, the cascade at 3.5) · dashed violet — the cross edges</text>` +
    `<text x="390" y="250" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>seats 3.3 and 3.4 wait this pass — the misses touch neither the toolbox nor the nests</text>` +
    `</svg>`
  )
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'The Bloodlines: Three Laws the Voice Keeps' },
  { kind: 'para', text: 'A census tells you what Unit 3 said. A **bloodline** tells you what the rest of the book will keep saying. Home first: some ideas are threads sewn into a sweater. Pull any chapter, and the same thread shows. In this book’s sense, a bloodline is a law that entered quietly in one seat and then recurs everywhere later — the connective tissue that makes many chapters one book rather than separate furniture. The unit leaves exactly three: the algebra under the syntax, the bag honesty, and data-never-code. Each deserves a full recall here. From chapter 4 onward, each will be assumed — used, relied on, built upon — and never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours.' },
  { kind: 'para', text: 'The first bloodline is the algebra under the syntax. Every SQL query IS a σ/π/⋈ expression wearing keywords, and the unit proved the claim by matching counts, seat after seat. Home first: a keyword is a costume. The algebra is the body underneath. The Pune gate is π over σ — the selection keeping 2 of 5, the projection keeping the named columns. The join board is ⋈ spelled out: the shared mid gluing member to loan into the same 5 pairs chapter 2 counted. Cara doubled and Esha dropped, in both voices. The set operations are ∪, ∩ and − typed as keywords, deduplicating by definition exactly as the algebra’s set law demands. And the nests are the calculus’s quantified predicates wearing industry clothes — in, exists, some and all walking the same ∃ and ∀ the Mathematics shelf owns. When chapter 4 asks what a schema is FOR, the answer stands on this bloodline: schemas exist so that expressions over them have meaning.' },
  { kind: 'equation', latex: "\\pi_{name}(\\sigma_{city = \\text{Pune}}(member)) \\;\\equiv\\; \\text{select name from member where city = 'Pune'}", note: 'Bloodline 1 on the pinned walk: the algebra’s Pune selection and projection, and the SQL sentence that computes them. The same 2 rows — Ana and Cara. One wearing notation, one wearing keywords. The join board’s 5 pairs are $member \\bowtie loan$ spelled out, and the not-in nest is the difference wearing syntax.' },
  { kind: 'para', text: 'The second bloodline is the **bag honesty**: SQL keeps duplicates — in results, in tables, and inside the aggregates — and the two contracts with the set law are distinct and the retention discipline. Home first: a marble bag can hold two red marbles. A set box holds each color once. The bag was the first price the unit paid: select city from member answers 5 rows where chapter 2’s π answered 3, and distinct is the keyword that buys the set back. The set operations keep their side of the law automatically — the union of two 2-row bags answering 2 — while union all sells the bag form back for those who want it. The aggregates keep the other side: they read every row, duplicates included. That is why count over fee says 5 while count(distinct mid) says 4. And that is why one duplicated 120 walks the average from 102 to 105. The examination habit follows: answer in the bag’s discipline unless distinct is written or the question says otherwise.' },
  { kind: 'equation', latex: '\\text{select distinct city}:\\ 5 \\rightarrow 3 \\qquad \\text{union of two 2-row bags}:\\ 4 \\rightarrow 2 \\qquad \\text{the 120-again walk}:\\ 102 \\rightarrow 105', note: 'Bloodline 2’s three pinned witnesses. distinct buys the set back: 5 rows → 3 cities. The set operations deduplicate by definition: 4 input rows → 2 output rows. And the aggregates retain the bag unless told otherwise — one duplicated 120 walks the average from 102 to 105.' },
  { kind: 'derivation', title: 'The two averages, priced once', statement: 'The ledger’s own average and the average of the city piles both start from the same 510. They land on different numbers, because the denominators differ.', steps: [
    { label: 'Take the rows', formula: '120 + 260 + 40 + 90 + 0 = 510', explanation: 'sum the fee ledger’s five amounts. The count is 5 rows, so the row average is $510/5 = 102$.' },
    { label: 'So, the piles', formula: '250 + 260 + 0 = 510', explanation: 'grouped by city, the same money deals into three piles — Pune 250, Delhi 260, Nashik 0. Conservation holds: Esha’s absence cost nothing, because she held nothing.' },
    { label: 'Now, the denominator moves', formula: '510/3 = 170', explanation: 'the average of the piles divides by 3 cities, not 5 rows. Nashik’s zero is a real pile and a real row. The pile count is the new denominator.' },
    { label: 'Check both', formula: '102 \\ne 170', explanation: 'neither number is wrong. 102 answers the average fine. 170 answers the average city debt. Quoting one for the other is the standing trap the craft seat named.' },
  ], result: 'Two honest averages, one trap: 102 over 5 rows, 170 over 3 piles. The denominator is the question.' },
  { kind: 'para', text: 'The third bloodline is **data-never-code** — data must never be read as code. It is the unit’s widest arc, from the type census through the parameterized defense. Home first: a word written on a form is an answer. The same word shouted into the engine room could be an order. Keep answers on the form, and nobody can shout orders. It began as typing. Seat 3.2 declared what a value IS before any value existed — char(10) padding, numeric(3,1) refusing the four-digit 444.5. Typing is the first wall between data and code: a declared cell cannot silently become syntax. It sharpened at seat 3.6, where the wall’s absence was priced. Input concatenated into a predicate becomes PART of the predicate. The quote-break welds an OR-truth onto the login check. The tautology returns all 5 member rows instead of the 1 intended. The defense was structural, not vigilant. Prepared statements separate the statement from the data at the API. The same hostile input arrives as a value, compares against nothing, and returns no rows.' },
  { kind: 'algorithm', title: 'The parameterized shape, recalled', lines: [
    { code: "prepare stmt from 'select name from member where mid = ?'", note: 'the structure. Compiled once, with a ? slot where the data will enter' },
    { code: "set @who = 'm3'", note: 'the data. A typed value, kept separate — never spliced into the statement text' },
    { code: 'execute stmt using @who;', note: 'the run. The engine compares m3 against the mids and returns Cara, 1 row' },
  ], note: 'The pinned defense in its working shape. Had the input carried the quote-break, it would arrive as a VALUE to compare. It would match no member. It would return no rows. Why? The slot’s contents are never parsed as code. Least privilege (seat 3.5’s grants) bounds what any single compromised query could touch.' },
  { kind: 'equation', latex: "(\\text{name} = '\\text{Ana}' \\wedge \\text{password} = '') \\;\\vee\\; (1 = 1) \\;\\equiv\\; \\text{true}", note: 'Bloodline 3 priced once. The quote-break welds an OR-truth onto the login predicate, and a tautology is true for every row — 5 rows return where 1 was intended. The parameterized query keeps the same input on the data side of the wall. There it matches no member.' },
  { kind: 'terms', items: [
    { term: 'query pipe', def: 'the reading order of every select statement: from names the range, where keeps the rows that pass, select keeps the columns named. The written order (select, from, where) is fixed by the grammar; the reading order is fixed by the engine. In five-year-old words: a water pipe runs one way — the water enters at from, passes the where sieve, and leaves dressed by select.' },
    { term: 'bag (multiset)', def: 'the collection that keeps multiplicities — SQL’s honest default result and the aggregates’ honest input; distinct buys the set back, and the set operations deduplicate by definition. In five-year-old words: a marble bag can hold two red marbles, and SQL hands you the bag unless you ask for the set box.' },
    { term: 'DDL / DML', def: 'the two halves of the voice: the DDL writes the schema (create, alter, drop), the DML moves the instance (insert, update, delete) — chapter 1’s schema-versus-instance contract typed as statements. In five-year-old words: one half draws the empty form; the other half writes on it.' },
    { term: 'group-then-count', def: 'the grouping engine’s law: split the rows into piles first, compute each aggregate within its pile second; where filters rows before the piles exist, having filters the piles after. In five-year-old words: sort your toys into boxes, then count each box — and pick broken toys one by one (where) before you judge whole boxes (having).' },
    { term: 'virtual relation', def: 'the view: a query stored once as a query, its rows materialized on demand — pune_members holds (m1, Ana) and (m3, Cara) at every future select, never frozen. In five-year-old words: the view is a recipe card, not a lunch box — it cooks its 2 rows fresh every time you ask.' },
    { term: 'trigger', def: 'a reaction stored IN the database: after insert on loan, the body runs itself — exactly once per event, begin atomic binding the pairing; the procedure waits for a call, the trigger does not. In five-year-old words: a procedure is a doorbell you press; a trigger is the trap that springs itself the moment the event steps in.' },
    { term: 'tautology', def: 'a predicate true for every row — the injection’s payload: the quote-break’s OR-truth turned a one-row login check into a five-row leak. In five-year-old words: a tautology is a question with only one answer, yes — so every row walks through the door.' },
    { term: 'parameterized query', def: 'the defense: statement and data separated at the API, the ? slot receiving input as a value that is never parsed as code — data-never-code, enforced structurally. In five-year-old words: the hostile words go into a sealed envelope, never onto the letter itself — the engine reads the envelope as a thing to compare, never as an order to obey.' },
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The unit’s bloodline theorem', text: 'Every SQL query is an algebra expression wearing keywords. SQL keeps duplicates until told otherwise. Data never lives as code. Hold the three laws, and the chapter is not a syntax list but one machine you can run. Break the first and the queries lose their meanings. Break the second and every count lies by the duplicates. Break the third and the interface leaks. The rest of the book assumes all three without re-arguing them. In five-year-old words: three rules keep the whole town safe. Every sign you write means what the algebra says. Every bag keeps its double marbles until you ask for the set. A word on a form is an answer, never an order. Keep all three, and the machine runs.' },

  { kind: 'heading', text: 'The Week Plan: One Seat a Day, Nine Days' },
  { kind: 'para', text: 'A completion review that ends at the last page is only half scheduled. Recall decays. That is ordinary memory, not moral failure. The honest fix is spacing: short passes on separate days outlast one long reread, by a margin every student eventually meets. Home first: watering a plant a little each day beats one flood a month. The unit was built to be spaced. Seven seats, one engine each. Every engine carries its own small set of pinned counts. So nine days carry the whole unit at one seat a day, without any day growing heavy. The plan below assumes roughly twenty minutes a day. Recurrence is the mechanism, not endurance.' },
  { kind: 'para', text: 'The design is mechanical on purpose. Days 1 through 7 each recall one seat, in census order. Day 1 the pipe — the bag, the gate, the join board. Day 2 the declaration — the seven types and the lifecycle. Day 3 the toolbox — the three scalar families and the aggregate five. Day 4 the engine — the piles, the gates, the nests, the quantified pair. Day 5 the promises — the view, the five constraint families, the grants. Day 6 the stored logic — the call, the trigger, the tautology and the wall. Day 7 the craft — the gym and the four traps. Day 8 redraws the concept map from memory, all seven edges named, and then takes this lesson’s quiz. Day 9 is the doorstep: read chapter 4’s opening ahead, so the design craft arrives already half-familiar.' },
  { kind: 'figure', caption: 'The nine-day spaced-repetition plan: Days 1-7 recall one seat each in census order — the pipe, the declaration, the toolbox, the engine, the promises, the stored logic, the craft. Day 8 redraws the map and takes the quiz. Day 9 previews chapter 4 at the doorstep.', svg: db3RWeekSvg() },
  { kind: 'para', text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page. Only then open the seat to verify. The gap between what you produced and what is pinned is the day’s actual work. What comes easily can be shortened. What fails marks the next week’s first pass. What does the plan forbid? The passive reread — it feels like progress precisely because it asks nothing. Day 8 is where the ladder ahead lands. The quiz runs five items with five options each. The exercises climb three sets: L1 for census recall; L2 for the cascade, the stored logic, the craft and the fresh cousin; L3 for the restudy route, the bloodlines and the doorstep — spanning all seven content seats. Adapt honestly rather than abandoning the plan. Fold a clean day’s minutes forward. Restudy only the pinned line that would not come. Keep Day 9 light — a preview, not a session.' },

  { kind: 'heading', text: 'The Doorstep: Chapter 4, Database Design and E-R Modeling' },
  { kind: 'para', text: 'A completion review owes you a direction to walk next. The unit’s closing census promised one explicitly: the query craft ends where the design craft begins. So stand on the doorstep and look back first. Behind you is one voice in seven seats — the pipe, the declaration, the toolbox, the engine, the promises, the stored logic and its risk, the craft. Spread over the nine days just planned is a schedule that keeps it yours. In front of you is chapter 4, Database Design and E-R Modeling — the subject that decides what the queries of this whole unit stood on.' },
  { kind: 'para', text: 'The doorway’s question is the one the unit ran past. Every query you wrote — the gate, the join, the roll-up, the nests — ran against tables designed before it: member, loan, fee, screening, their columns, their keys, their constraints. Who decided that mid identifies a member? Who decided that loan’s key is the pair (mid, film)? Who decided that fee’s amounts may not go negative? Not the query craft. The query craft inherited those decisions and priced them. That decision-making is DESIGN, and the **E-R model** is its notation: entities and the relationships between them, drawn first and translated into the schemas the queries stand on. Nothing this unit taught is wasted at that door. The keys the joins glue on, the constraints the writes obey, the views that narrow what users see — these are design’s OUTPUT. Chapter 4 teaches the craft that produces them.' },
  { kind: 'para', text: 'Recite the unit’s examination census before walking through. GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing sets. UGC NET’s Unit 4 asks the same walks in its own wording. The seven seats served the rung clause by clause. Seat 3.7 rehearsed it whole. This review’s quiz and exercises are the rung’s own self-test. The S9 ledger’s other subjects wait in their own chapters: normalization grows from the identification craft of chapter 2, and the transactions from the declaration seat’s all-or-nothing echo. The rung’s SQL line, though, is served. The doorstep is where you claim it.' },
  { kind: 'callout', tone: 'exam', title: 'Where Unit 3 served the exam line', text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names SQL query writing and nested subqueries as standing sets, and Unit 3 served the rung whole. Seats 3.1 through 3.4 built the muscle: the clause walks, the declared ground, the toolbox, the grouping and the nests. Seat 3.5 added the constraint and authorization identifications the papers ask as violation questions. Seat 3.6 added the trigger and injection recognitions. Seat 3.7 rehearsed the whole register under pressure. Every exercise below is written to that register: a question, a query, an honest result. The walk from question to result is the skill the marks are for. In five-year-old words: the exam keeps a list of skills it wants from you, and this unit fed it the whole list. The exercises below are your rehearsal room. Walk in, ask, answer, check — the marks follow the walk.' },

  { kind: 'heading', text: 'The Self-Test Ladder: Quiz, Then Exercises' },
  { kind: 'para', text: 'The ladder has two rungs and one rule. The quiz is the first rung: five items, five options each, spread across the unit’s seats. Take it cold, before the exercises. Its job is to find the soft seats, not to teach them. The exercises are the rest of the ladder: eleven questions across three sets, spanning all seven content seats. The rule is the house’s own. Every solution below is a worked chain — Take, So, Now, Check, Hence. Demand the same chain of yourself. Why? An answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the lending cousin’s craft panel, and the unit dependency graph for planning a restudy route.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Two arms run on the pinned roster: select city from member where city = ‘Pune’ union select city from member where city = ‘Delhi’. What does the engine return, and under which discipline?',
      options: [
        'Four rows — Pune, Pune, Delhi, Delhi: the two bags merge with their multiplicities intact.',
        'Three rows — Delhi, Nashik, Pune: every city of the roster eventually appears in a union.',
        'One row — the union collapses the merged bag to a single tuple.',
        'Two rows — Pune and Delhi — because the where clauses run after the union has merged the arms.',
        'Two rows — Delhi and Pune: union is a set operation, each arm collapses to a set before the merge, and the multiplicities die there.',
      ],
      answer: 4,
      explain:
        'Option 4 is right. Union is chapter 2’s ∪ typed as a keyword, and a set holds each element once. The Pune arm’s bag of Pune, Pune collapses. The Delhi arm’s bag of Delhi, Delhi collapses. The merge holds {Delhi, Pune} — 2 rows, the pinned census. Option 0 describes union all, the bag form the seat priced against it: keep the all, and 4 rows return. Option 1 invents Nashik. Nashik failed both arms’ predicates and never entered either bag — a union cannot add rows no arm produced. Option 2 confuses the set collapse with aggregation: a set of two elements is two rows, and nothing in a union sums or counts. Option 3 reverses the pipeline. The where clauses price each arm BEFORE the union merges them. The arms are full queries, and the merge is the last station, not the first.',
    },
    {
      q: 'The fee ledger sums to 510 over 5 rows. Grouped by city it reads Pune 250, Delhi 260, Nashik 0. A colleague reports the ‘average city fee’. What is it — and why is it not 102?',
      options: [
        '102 — averaging the city sums must return the same number as averaging the rows, since both start from 510.',
        '260 — the average city fee is the largest city sum, since Delhi alone carries the biggest pile.',
        '85 — Nashik contributes a zero, so the average drops below the rows’ 102 by exactly that discount.',
        '170 — the same 510 divided by 3 city piles, not by 5 rows: averaging the group sums divides by piles.',
        '510 — the grouping conserves the total, so the reported average is the total itself.',
      ],
      answer: 1,
      explain:
        'Option 3 is right. The per-city sums are 250, 260 and 0, and their average is 510 over 3 piles — 170, the pinned census. Both averages are honest answers to different questions: 102 is 510 over 5 fines, 170 is 510 over 3 cities. The denominator is the whole difference. Option 0 is the trap itself — same total, different denominator, so the two averages cannot agree. Option 1 confuses the average with the maximum: Delhi’s 260 is the largest pile, but an average of 250, 260 and 0 cannot equal the largest member. Option 2 invents arithmetic — the zero pile lowers no denominator; 510 divided by 3 is 170 regardless of what any pile holds. Option 4 confuses the sum with the average. Conservation guarantees the total survives the grouping. The average is that total divided by the pile count, not the total itself.',
    },
    {
      q: 'loan’s mid was declared with on delete cascade toward member. fee carries the same declaration. The member row for m4 is deleted. What does the engine do?',
      options: [
        'Refuses the delete — a member with rows in child tables cannot be removed.',
        'Deletes three rows together — the member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0).',
        'Deletes the member row and leaves the loan and fee rows standing with null mids.',
        'Deletes only the member row — a cascade stops after one level.',
        'Deletes the member row and the loan row, but the fee row survives — cascades never cross two tables.',
      ],
      answer: 1,
      explain:
        'Option 1 is right. The cascade follows every declared reference, and the pinned arithmetic counts three. Divya’s member row, her loan row (m4, Sahib) and her fee row (m4, Sahib, 0) die together. Option 0 describes the restrict or no-action behavior: an honest policy and the foreign key’s default refusal — but not the one declared here. The cascade was written into the schema precisely so the departure is not refused. Option 2 describes on delete set null, the alternative walk the seat priced against the cascade: the loan row survives carrying a null mid — a different promise, not this one. Option 3 invents a one-level limit; the cascade follows the declarations wherever they lead, level after level. Option 4 invents a two-table limit — fee’s declaration fires exactly as loan’s did, and the chain only stops where the references stop.',
    },
    {
      q: 'A login check builds its predicate by string concatenation: where name = ‘…’ and password = ‘…’. The password input arrives carrying the quote-break ‘ OR ‘1’=‘1. What does the query return?',
      options: [
        'All five member rows — the OR-truth makes the predicate a tautology, true for every row.',
        'One row — the intended member, since the name test still compares honestly.',
        'No rows — the broken quoting is a syntax error, and the engine refuses the statement.',
        'Only the rows whose stored password is literally the text 1=1.',
        'Five rows — but only because the engine silently repairs the quote before running.',
      ],
      answer: 3,
      explain:
        'Option 0 is right. Concatenation splices the input into the predicate text, so the engine reads name = ‘…’ and password = ‘’ OR ‘1’=‘1. The AND-pair fails honestly for every row. But the OR-truth 1 = 1 is true for every row, the whole disjunction is a tautology, and all 5 member rows return where 1 was intended — the pinned arithmetic. Option 1 forgets that the OR-truth outranks the failing pair: one true disjunct is enough. Option 2 is the comfortable lie. The classic quote-break composes a legal, if hostile, statement — which is precisely the danger, since the engine cannot tell attack from query. Option 3 misreads the tautology as a value comparison; 1 = 1 was never compared against stored data. Option 4 invents a repair that does not happen. Engines parse what they are handed — which is why the defense is structural: the parameterized query hands the same input to a ? slot as a VALUE. It matches no member, and no rows return.',
    },
    {
      q: 'create view pune_members as select mid, name from member where city = ‘Pune’. What is stored, and what does a later select * from pune_members return?',
      options: [
        'A frozen copy of the two rows at creation time; the later select returns that snapshot.',
        'Nothing — a view stores no query and no rows; it is only a name in the catalog.',
        'Only the defining query is stored; the later select returns the 2 rows (m1, Ana), (m3, Cara), materialized on demand.',
        'The whole member table — a view always exposes its base relation without narrowing.',
        'The two rows as they were at creation; later changes to member never reach the view.',
      ],
      answer: 0,
      explain:
        'Option 2 is right. The view is a virtual relation — stored once as its defining query, with its rows computed fresh at every use. The later select walks the stored query against the live member table and materializes (m1, Ana) and (m3, Cara) — the pinned 2 rows. Options 0 and 4 describe a materialized snapshot — a table copy — which is exactly what a view in this census is not. The rows are never stored, so they can never go stale. Option 1 erases the wrong half: the rows are not stored, but the QUERY is. That stored query is the whole content of the view. Option 3 erases the where clause: the view narrows to the Pune rows, 2 of the roster’s 5. Narrowing what a user can see is the view’s classic security use.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Recount seat 3.1’s census cold — one line per walk. The walks: the name projection, the city projection and its distinct form, the Pune gate, the two like patterns, the two-key sort, the union of the two city arms, the classics-due-03-02 intersect, and the null ladder.',
          solution: [
            'Take the roster as pinned: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
            'So, the projections. select name from member returns 5 rows, one per tuple. select city from member returns the bag — 5 rows with Pune twice and Delhi twice. select distinct city collapses it to 3: Delhi, Nashik, Pune.',
            'Now, the gate and the patterns. where city = ‘Pune’ keeps 2 of 5: Ana and Cara. name like ‘A%’ keeps Ana alone. film like ‘%an’ keeps the two Ravan rows.',
            'Check the arrangement and the set ops. order by city, name reads Bala, Esha, Divya, Ana, Cara — Delhi ×2, Nashik, Pune ×2. The Pune arm union the Delhi arm answers {Delhi, Pune}, 2 rows from 4. The intersect of the classic titles with the 03-02 dues answers {Sahib} — Vastra being a thriller.',
            'Hence the null ladder. A null city satisfies neither = ‘Pune’ nor <> ‘Pune’. Unknown both ways. The row drops from both arms — is null the rescue.',
          ],
          answer: '5 · the bag 5 (2-2-1) · distinct 3 · {Ana, Cara} · like 1 and 2 · the sort and {Delhi, Pune} and {Sahib} as pinned · the null drops from both arms.',
        },
        {
          q: 'Re-price seat 3.2’s declaration cold. Three things: the type census and its two priced types; the club’s create-table walks; and the whole lifecycle — insert, the refusal, the insert-select, the update, the delete, the alter, the drop.',
          solution: [
            'Take the type census: 7 basic types — char, varchar, int, smallint, numeric, real/double precision, float.',
            'So, the two priced. char(10) holding ‘Avi’ appends 7 spaces to fill the fixed width. numeric(3,1) stores 44.5 exactly — 3 digits total, 1 after the point — and refuses 444.5, one digit over the budget.',
            'Now, the declarations. member: 3 columns and primary key (mid). loan: 4 columns and primary key (mid, film), plus foreign key (mid) references member(mid) — chapter 2’s identification craft typed at last.',
            'Check the lifecycle on the pinned world. insert (‘m6’, ‘Farid’, ‘Pune’) grows member to 6 tuples; the duplicate-mid insert is refused by the primary key. The insert-select seats 2 zero rows for the loans due 2026-03-12. update amount = amount + 30 walks Cara’s rows 40→70 and 90→120. The delete of the zero rows leaves 4. alter declares a 4th column. drop removes the relation itself.',
            'Hence the split. The DDL wrote the schema once (create, alter, drop). The DML moved the instance many times (insert, update, delete). Chapter 1’s contract priced in statements — with the transaction echo waiting beyond this unit.',
          ],
          answer: '7 types · 7 spaces · 44.5 yes, 444.5 no · the keyed declarations · 6 tuples, the duplicate refused, 2 zero rows, [70, 120], 4 remain, 4 columns, the relation gone.',
        },
        {
          q: 'Re-run seat 3.3’s toolbox cold. Four things: the six math calls, the six text calls, the date walk, and the aggregate five with its two disciplines — the distinct count and the retention honesty.',
          solution: [
            'Take the math family: ABS(-40) → 40 · ROUND(102.6) → 103 · CEIL(2.1) → 3 · FLOOR(2.9) → 2 · MOD(7,2) → 1 · POWER(2,10) → 1024.',
            'So, the text family: CONCAT(‘Sahib’, ‘ disc’) → ‘Sahib disc’ · UPPER(‘classic’) → ‘CLASSIC’ · LENGTH(‘Ravan’) → 5 · SUBSTRING(‘Vastra’, 1, 3) → ‘Vas’ · REPLACE(‘classic’, ‘c’, ‘k’) → ‘klassik’ · TRIM padded → clean.',
            'Now, the date family: YEAR(‘2026-03-02’) → 2026 with MONTH → 3 and DAY → 2 — the club year declared; DATEDIFF(‘2026-03-05’, ‘2026-03-02’) → 3 and DATEDIFF(‘2026-03-12’, ‘2026-03-02’) → 10; DATE_FORMAT(‘2026-03-02’, ‘%d/%m’) → 02/03.',
            'Check the kind shift. The aggregate five read the whole column — avg 102, sum 510, max 260, min 0, count 5. And count(distinct mid) over fee returns 4, with Cara’s two rows collapsed to one borrower.',
            'Hence the retention honesty. Add m1’s Sahib at 120 again, and the average walks 102 → 105. The aggregates count the bag unless told otherwise. Nulls are skipped; count(*) alone never skips.',
          ],
          answer: 'the six math calls · the six text calls · 2026/3/2 · 3 · 10 · 02/03 · avg 102 · sum 510 · max 260 · min 0 · count 5 · count(distinct) 4 · the 120-again walk: avg 105.',
        },
        {
          q: 'Re-deal seat 3.4’s engine cold. Six things: the city head-count, the fees-per-city pipe, the having gate, the scalar nest, the membership and existence probes, and the quantified pair — with the where-versus-having order stated as law.',
          solution: [
            'Take the splitter: group by city deals the roster into three piles — Pune 2, Delhi 2, Nashik 1 — one row per pile, the counters summing back to 5.',
            'So, the money pipe: member joined to fee on the shared mid, grouped by city — Pune 250 (Ana’s 120 plus Cara’s 40 and 90), Delhi 260, Nashik 0 — and Esha builds no pair, so no pile, so no row.',
            'Now, the gates and nests. having count(*) >= 2 keeps Pune and Delhi. The scalar nest freezes the inner avg at 102, and the outer walk keeps 120 and 260 — {Ravan, Sahib}. in over the 03-02 dues returns {Sahib, Vastra}. not in over the fee mids returns {Esha}.',
            'Check the probes and the quantifiers. exists finds Ana, Bala, Cara, Divya — 4 of 5, and count(distinct mid) over loan agrees at 4 with Cara’s doubling collapsed. not exists finds Esha. amount > all (the ledger’s amounts) is empty, because 260 cannot beat itself. amount > some (the ledger’s amounts) returns the four nonzero rows.',
            'Hence the order as law. where filtered the rows before the piles existed; having filtered the piles after. And the quantified pair priced the calculus’s ∃ and ∀ in plain syntax.',
          ],
          answer: 'piles 2-2-1 · fees 250/260/0 · having keeps two · {Ravan, Sahib} · {Sahib, Vastra} · {Esha} twice · exists 4 · > all empty · > some the four nonzero.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Walk seat 3.5’s departure arithmetic twice. First: with on delete cascade on both child tables, what happens to m4’s rows? Second: under on delete set null, what survives and how? Third: where do the unique and check families stand on the pinned instance?',
          solution: [
            'Take the declaration as pinned: loan and fee each reference member, m4 is Divya of Nashik, and she holds one loan row (m4, Sahib) and one fee row (m4, Sahib, 0).',
            'So, the cascade walk. Deleting m4 removes the member row, and the declared references fire in turn: the loan row and the fee row die with it. 3 rows gone together — the pinned arithmetic.',
            'Now, the alternative. Under on delete set null the child rows are not deleted: the loan row survives carrying a null mid, its reference erased instead of its existence. Same departure, a different declared consequence.',
            'Check the other families on the pinned instance. Every (name, city) pair across member is distinct — the unique promise holds. amount >= 0 holds on all 5 fee rows — the check promise holds. Each is a schema fact no single row can prove.',
            'Hence the seat’s picture. The constraint narrows what you may WRITE, and the cascade arithmetic is that narrowing at its sharpest. The schema — not the application — decides what a departure costs.',
          ],
          answer: '3 rows die together under cascade; set null leaves the loan row alive with a null mid; unique and check hold on the pinned instance.',
        },
        {
          q: 'Re-walk seat 3.6’s stored logic. Three things: the procedure call and its effect on the ledger; the trigger firing and its exactly-once guarantee; and the quote-break that turns a login check into a leak — with the defense named structurally.',
          solution: [
            'Take the procedure: add_fine carries three IN parameters and inserts into fee; call add_fine(‘m3’, ‘Vastra’, 70) seats the 6th fee row, and the ledger’s sum walks 510 → 580.',
            'So, the distinction in kind. A procedure performs work when CALLED — the application knocks. A trigger performs work when the EVENT lands: after insert on loan, with begin atomic binding the insert and its reaction into one indivisible step.',
            'Now, the trigger walk. Inserting loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’) fires the body exactly once. One zero-fee row (m5, Gulaab, 0) appears, with no application code involved at all.',
            'Check the risk on the same world. The login check built by concatenation meets the quote-break ‘ OR ‘1’=‘1. The AND-pair fails honestly. The OR-truth is true for every row. So the query returns all 5 member rows instead of the 1 intended.',
            'Hence the defense and the discipline. The prepared statement hands the input to a ? slot as a value, never parsed as code. Least privilege bounds the blast radius. Code lives in procedures, reactions live in triggers, data never lives as code.',
          ],
          answer: 'the call seats the 6th row (510 → 580); the trigger fires once for (m5, Gulaab, 0); the tautology leaks 5 rows — the parameterized wall and least privilege stop the class, not the instance.',
        },
        {
          q: 'Run four of the craft gym’s questions cold, naming the shape before each query. The members with a classic out. The cities with more than one member. The most expensive fine. And the average city fee — with the denominator trap priced.',
          solution: [
            'Take the questions one at a time, shape first. (a) A join with a genre predicate. (b) A group by with a having gate. (c) max, then the join back for the name. (d) The group sums averaged.',
            'So, (a): member joined to loan on the shared mid, where genre = ‘classic’. The surviving pairs are Ana–Sahib and Divya–Sahib: {Ana, Divya}. Sahib twice; Cara’s rows refuse.',
            'Now, (b) and (c). group by city with having count(*) >= 2 reads the piles Pune 2, Delhi 2, Nashik 1 and keeps {Delhi, Pune}. max(amount) reads 260, and the join back names m2’s row: the most expensive fine is Ravan at 260.',
            'Check (d) against the trap. The group sums are Pune 250, Delhi 260, Nashik 0. The average city fee is 510 over 3 piles — 170, NOT the 102 average of rows. The denominator is the whole question.',
            'Hence the discipline. Read the English, name the tables, name the shape, fill the predicates, verify row by row — the five steps that turned seven seats of syntax into one craft.',
          ],
          answer: '{Ana, Divya} · {Delhi, Pune} · Ravan at 260 · the city average 170, not 102.',
        },
        {
          q: 'A lending cousin of the club keeps member2(cid, name, city) — (c1, Ila, Pune), (c2, Jai, Delhi), (c3, Kiran, Pune), (c4, Lalit, Nashik), (c5, Mohan, Delhi) — and loan2(cid, film, genre, due) — (c1, Mira, classic, 2026-03-02), (c2, Tara, drama, 2026-03-05), (c3, Mira, classic, 2026-03-12), (c4, Neel, thriller, 2026-03-12), (c5, Tara, drama, 2026-03-02). The question: list the members with a classic out, arranged by city then name. Walk the five-step craft. Give the result. Say what the cousin’s one new row changes against our own club.',
          solution: [
            'Take step one: read the English and name the tables. Two relations — member2 and loan2 — glued by the shared cid, exactly as member and loan are.',
            'So, step two names the shape: a join with a genre predicate and a sort — not a group, not a nest, no aggregate anywhere.',
            'Now, steps three and four: write the skeleton — select m.name, m.city from member2 m join loan2 l on m.cid = l.cid where l.genre = ‘classic’ order by m.city, m.name — with the predicates filled from the question’s own words.',
            'Check step five row by row. c1’s Mira is classic (keep). c2’s Tara is drama (refuse). c3’s Mira is classic (keep). c4’s Neel is thriller (refuse). c5’s Tara is drama (refuse). 5 candidates, 2 survivors, both of Pune — and the sort reads Ila then Kiran.',
            'Hence the cousin’s one new row. c5 lends, so nobody drops. Where our own club’s join lost Esha, the cousin’s join loses no one. The craft is identical; the world differs by exactly one row.',
          ],
          answer: 'Ila, Kiran — 5 candidates, 2 survivors, both Pune; the new c5 row means nobody drops where Esha dropped.',
          figures: [
            {
              caption: 'The lending cousin: member2 and loan2 on one board, with c5’s row tinted as the one new row. The verdict column tests each loan against genre = ‘classic’. The query is spelled in full. The result: Ila, Kiran — 5 candidates surviving as 2.',
              svg: db3RCousinPanelSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Suppose this lesson’s quiz found two soft seats in your recall: the set-operation collapse (seat 3.1’s ground) and the cascade arithmetic (seat 3.5’s ground). Using the unit dependency graph, plan the minimal restudy route. Which seats, in which order? What does each hop recap? And what can wait?',
          solution: [
            'Take the graph as the map’s chain plus its cross edges: 3.1 → 3.2 → 3.3 → 3.4 → 3.5 → 3.6 → 3.7. Above it ride 3.1 → 3.4 (the where-grammar the nests reuse) and 3.2 → 3.5 (the constraint clauses born with the create walks).',
            'So, the first miss points at 3.1, the chain’s head. The route opens there: the pipe, the bag, the union’s collapse. The set-op discipline is the whole of that miss.',
            'Now, the second miss points at 3.5, and the cross edge carries the route from 3.2 straight there. Restudy 3.2’s declaration first (the keys and references the constraints bind). Then take the cross edge into the cascade arithmetic.',
            'Check what can wait. 3.3 and 3.4 sit on the chain between 3.2 and 3.5, but neither miss touches the toolbox or the nests. The cross edge lets this pass skip them honestly. And 3.6 with 3.7 stand on the route’s result rather than feeding it.',
            'Hence the minimal route: 3.1 → 3.2 → 3.5, entered through the cross edge the create walks already opened. The collapse re-priced. The declarations re-walked. The cascade re-arithmetic’d.',
          ],
          answer: 'Restudy 3.1 → 3.2 → 3.5 in dependency order; 3.3 and 3.4 wait this pass.',
          figures: [
            {
              caption: 'The unit dependency graph: the chain 3.1 through 3.7, the cross edges 3.1 → 3.4 and 3.2 → 3.5 dashed above. The missed seats 3.1 and 3.5 wear red borders and red labels. The restudy route 3.1 → 3.2 → 3.5 reads straight off the plate — with 3.3 and 3.4 waiting this pass.',
              svg: db3RDependencySvg(),
            },
          ],
        },
        {
          q: 'Recite the three bloodlines with their witnesses. Then wear the algebra openly: for each of three queries — the Pune gate, the fees-per-city roll-up, and the members with no fee row — name the σ/π/⋈/− expression it wears and its pinned result.',
          solution: [
            'Take the bloodlines in order. The algebra under the syntax: every query is σ, π, ⋈ dressed. The bag honesty: duplicates retained until distinct, and retained by the aggregates. Data-never-code: from the type census through the parameterized defense.',
            'So, the first query: select name from member where city = ‘Pune’ is π over σ — the Pune selection projected to names. The count is the algebra’s own: 2 rows, Ana and Cara.',
            'Now, the second: the roll-up is the join ⋈ (member with fee on the shared mid) feeding the grouping — a growth the algebra honestly lacked. The pinned piles: Pune 250, Delhi 260, Nashik 0, with Esha dropped at the join, the drop-out witness again.',
            'Check the third: select name from member where mid not in (select mid from fee) is the difference wearing syntax. The fee mids {m1, m2, m3, m4} subtract from the roster’s {m1, m2, m3, m4, m5}. And {m5} walks out: Esha, in yet another accent.',
            'Hence the thread. The bag honesty rode the roll-up: the aggregates counted every row, and count(distinct mid) said 4 of 5. Data-never-code stands behind all three: every query ran on declared types, with no input spliced into any predicate.',
          ],
          answer: 'π over σ → 2; ⋈ then the grouping → 250/260/0 with Esha dropped; the difference → {m5} — three bloodlines, three accents, one algebra.',
        },
        {
          q: 'Close the unit the way the review does. First, recite the S9 lens whole: what the GATE CSE Section 9 line names, and which seats served it. Then state the chapter 4 doorstep: what design adds that query craft cannot, and why the E-R model is the right next station.',
          solution: [
            'Take the exam line first: GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing sets; UGC NET’s Unit 4 asks the same walks in its own wording.',
            'So, the service map. Seats 3.1 through 3.4 built the query-writing muscle clause by clause: the pipe, the declarations, the toolbox, the grouping and the nests. And seat 3.7 rehearsed it all under pressure in the gym.',
            'Now, the whole-rung claim: every exercise in this lesson was written to that register — a question, a query, an honest result — because the marks are for the walk from question to result, and the walk has now been rehearsed across all seven seats.',
            'Check the doorstep. The unit ran every query against tables designed before it — member, loan, fee, screening — and never once asked who decided those tables, their columns, their keys, their constraints. That decision is design. Chapter 4’s subject is the E-R model: entities and the relationships between them, drawn first and translated into the schemas the queries stand on.',
            'Hence the close. The query craft ends where the design craft begins: the schema before the queries, the E-R model the next station. And the week plan’s Day 9 reads ahead, so the door opens on a familiar room.',
          ],
          answer: 'S9’s SQL rung served whole by the seven seats; the doorstep is chapter 4’s E-R design — the schema before the queries.',
        },
      ],
    },
  ],
},
]



const lesson3R: Lesson = {
  id: 'db-unit-3-completion-review',
  number: '3.R',
  title: 'Unit 3 Completion Review',
  concepts: [
          'The chapter recited seat by seat with the pinned witnesses',
          'The concept map: eight stations, seven named edges',
          'The cousin census and the dependency boards',
          'The exam lens and the craft census re-printed',
          'The ch.4 E-R doorstep',
  ],
  objectives: [
          'Recite every pinned witness of seats 3.1-3.7 in the club world, from memory, cold',
          'Walk the concept map edge by edge, naming the question each seat forced',
          'Re-run the census arithmetic: 510, 102, 170, the cascades, the tautology flood',
          'Answer the exam-lens plates: query writing, subqueries, constraints, injection',
          'Name the doorstep: the E-R design craft that decides what the schema should be',
  ],
  prerequisites: ['db-craft-census-queries-written'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks3Ra,
    ...blocks3Rb,
    ...blocks3Rc,
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'sql-the-standard-voice',
  title: 'SQL: the Standard Voice',
  summary: 'This chapter teaches the language the whole database industry speaks, one small step at a time. You start with the basic walk (select, from, where — three words that ask almost every question), then learn to DECLARE data, not just ask for it: the DDL/DML/DQL split priced on MySQL, with CREATE TABLE, DROP, ALTER and the data-type census, then INSERT, UPDATE, DELETE. The function census hands you little helpers — math, text, date and the aggregate five (count, sum, avg, min, max). Then the craft: GROUP BY sorts rows into boxes, HAVING gates the boxes, ORDER BY lines them up; joins marry tables; set operations stack and subtract; null values follow their three-valued discipline; nested subqueries tuck a small question inside a big one (correlated and not); views are windows onto part of a room; constraints are the house rules; authorization is the diary lock; stored procedures are recipe cards, triggers are self-ringing doorbells, and the SQL-injection risk is the stranger at the door (Cybersecurity cross-referenced); indexes declared in SQL close the census.',
  status: 'complete',
  lessons: [
  lesson31,
  lesson32,
  lesson33,
  lesson34,
  lesson35,
  lesson36,
  lesson37,
  lesson3R
  ],
  plannedLessons: [],
}
