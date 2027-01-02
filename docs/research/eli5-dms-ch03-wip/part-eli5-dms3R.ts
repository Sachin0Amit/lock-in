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
