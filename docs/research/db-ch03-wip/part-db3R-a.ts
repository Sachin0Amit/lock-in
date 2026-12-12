import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'This lesson is the completion review of Unit 3 — SQL: the Standard Voice, the chapter where the relational model learned to speak to an engine. Chapter 2 proved the algebra as mathematics; the seven content seats of this unit turned that mathematics into a language and ran it, seat by seat, on one small world. With this review the chapter closes in the eight-seat shape the shelf set on the DLD precedent: seat 3.1 walked the basic structure, seat 3.2 declared the tables and moved their rows, seat 3.3 opened the function toolbox, seat 3.4 built the grouping and nesting engine, seat 3.5 layered the promises, seat 3.6 stored the logic and met the risk, seat 3.7 exercised the whole craft. A completion review introduces nothing new: every number printed below was pinned in its own seat and re-checked by the unit’s verification engine — the census you are about to read is that green ledger, walked seat by seat.' },
  { kind: 'para', text: 'The world does not change for a review, and this chapter’s world was one world all along. The film club stands in its declared year 2026 with four relations. The roster member holds 5 tuples over mid, name and city — m1 Ana of Pune, m2 Bala of Delhi, m3 Cara of Pune, m4 Divya of Nashik, m5 Esha of Delhi. The lending ledger loan holds 5 tuples over mid, film, genre and due, with Cara riding two rows and Esha none. The fines ledger fee holds 5 tuples over mid, film and amount, with paid_on beside them: Sahib fined Ana 120, Ravan fined Bala 260, Cara owing 40 for Vastra and 90 for Ravan, Divya’s Sahib row sitting at 0. The screening schedule — the composite-key grid of two halls against two hours that chapter 2 priced — stands ready for the craft seat’s simple predicate. Two witnesses ride every seat: Cara’s doubled loan, the duplication witness, and Esha’s empty side, the drop-out witness. Watch them return in the join board, the count-distinct walk, the exists probes and the fees-per-city roll-up. Use the lesson in its planned passes: the census first, recalled seat by seat; then the concept map, walked edge by edge; then the bloodlines, the three laws the voice keeps. After the passes come the nine-day week plan, the doorstep to chapter 4, and the self-test ladder.' },
  { kind: 'para', text: 'The examination lines this book serves name this unit’s ground explicitly, and the review is where the rung is checked whole. GATE CSE’s Section 9 lists SQL query writing and nested subqueries as standing sets; UGC NET’s Unit 4 asks the same walks in its own wording. The craft seat’s closing census made that mapping a line item — every query above engine-checked on the club world — and every exercise below is written to the same register: a question, a query, an honest result. On this rung the marks are for the walk from question to result, and the quiz and exercises at this lesson’s end are the rehearsal of exactly that walk.' },

  { kind: 'para', text: 'Recall seat 3.1 cold: the basic structure — the sentence every SQL query grows from. The written order is select, from, where; the reading order is from → where → select, the pipe: from names the range, where keeps the rows whose predicate passes, select keeps the columns named. Its single-relation census, priced on the roster: select name from member returns 5 rows, one per tuple; select city from member returns the bag — 5 rows with Pune twice, Delhi twice, Nashik once, because SQL’s default result keeps multiplicities; select distinct city collapses the bag to its set — 3 rows, Delhi, Nashik, Pune; and where city = ‘Pune’ keeps 2 of 5, Ana and Cara. The bag honesty was the seat’s first law: chapter 2’s π deduplicated by definition, while SQL’s select deduplicates only when asked — distinct is the keyword that buys the set back.' },
  { kind: 'para', text: 'The seat’s extensions filled the grammar out. The join board: from member, loan with the matching mid glues the two ledgers into 5 rows — Ana with Sahib, Bala with Ravan, Cara with Vastra and with Ravan, Divya with Sahib — Cara doubled because she lent twice, Esha absent because she lent never. The pattern and sort crafts: name like ‘A%’ keeps 1 row, Ana; film like ‘%an’ keeps 2, the Ravan rows twice over; order by city, name arranges the whole roster as Bala, Esha, Divya, Ana, Cara — the cities sorted Delhi, Delhi, Nashik, Pune, Pune with names breaking the ties. The set operations: the union of the Pune selection with the Delhi selection answers 2 — {Delhi, Pune} — because union is a set operation and collapses each arm before the merge; the intersect form asking for classics due 2026-03-02 answers {Sahib}, Vastra being a thriller. And the null ladder closed the seat: a null city is neither = ‘Pune’ nor <> ‘Pune’ — both tests read unknown, and the row drops from both arms — three-valued logic, with is null the rescue.' },
  { kind: 'table', caption: 'Seat 3.1’s census at a glance — the clause walks and their pinned results.', head: ['the walk (seat 3.1)', 'the pinned result'], rows: [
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
  { kind: 'algorithm', title: 'The pipe, recalled in one sentence', lines: [
    { code: 'select name, city', note: 'the select clause — the columns the result keeps (π’s job)' },
    { code: 'from member', note: 'the range — one relation, five tuples' },
    { code: "where city = 'Pune'", note: 'the gate — keep the rows whose city passes; 2 of 5' },
    { code: 'order by name;', note: 'the arrangement — a display choice, priced last' },
  ], note: 'The result is the pinned Pune pair — Ana and Cara, arranged alphabetically. The clause order is fixed by the grammar; the reading order from → where → select is the pipe the census walked.' },

  { kind: 'para', text: 'Recall seat 3.2: the declaration — the DDL set against chapter 1’s schema-versus-instance contract. The DDL writes the schema; the DML moves the instance. The type census pinned seven basic types — char, varchar, int, smallint, numeric, real/double precision, float — and priced the two that bite: char(10) holding ‘Avi’ appends 7 spaces to fill the fixed width, while varchar(10) holds the 3 letters and nothing more; numeric(3,1) stores 44.5 exactly — 3 digits total, 1 after the point — and refuses 444.5, one digit over the budget. The create-table walks declared the club: member with 3 columns and primary key (mid); loan with 4 — mid, film, genre, due — and primary key (mid, film), the composite key chapter 2 predicted, with foreign key (mid) references member(mid), the referential promise typed at last; fee carried mid, film, amount numeric(6,2) and paid_on date.' },
  { kind: 'para', text: 'The DML trio then moved the instance, each walk priced on the pinned world. insert into member values (‘m6’, ‘Farid’, ‘Pune’) grows the roster to 6 tuples — and a second insert reusing m1 is refused outright by the primary key: the duplicate-mid refusal, chapter 2’s identification craft now enforced by an engine. The insert-select form copied its rows from the ledger: insert into fee (select mid, film, 0 from loan where due = ‘2026-03-12’) seats 2 zero rows, one per loan due the twelfth. The update walk: update fee set amount = amount + 30 where mid = ‘m3’ walks Cara’s rows 40→70 and 90→120 — arithmetic applied set-level, chapter 2’s rule-7 promise at work. The delete walk: delete from fee where amount = 0 takes the zero row away and 4 remain. And the reshape pair closed the census: alter table member add join_year int declares a 4th column, while drop table fee removes the relation itself — three different destructions, only one of which touches the schema.' },
  { kind: 'table', caption: 'Seat 3.2’s census at a glance — the type ledger and the lifecycle walks.', head: ['the walk (seat 3.2)', 'the pinned result'], rows: [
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

  { kind: 'para', text: 'Recall seat 3.3: the function census — the toolbox that transforms values. Three scalar families price per row. The math family: ABS(-40) → 40, the waived fine’s magnitude; ROUND(102.6) → 103; CEIL(2.1) → 3 and FLOOR(2.9) → 2, the pair choosing sides of the fraction; MOD(7,2) → 1; POWER(2,10) → 1024. The text family: CONCAT(‘Sahib’, ‘ disc’) assembles ‘Sahib disc’; UPPER(‘classic’) folds to ‘CLASSIC’; LENGTH(‘Ravan’) counts 5; SUBSTRING(‘Vastra’, 1, 3) slices ‘Vas’; REPLACE(‘classic’, ‘c’, ‘k’) swaps to ‘klassik’; TRIM strips the padding char(10) would have kept. The date family declared the club’s calendar: YEAR(‘2026-03-02’) → 2026, MONTH → 3, DAY → 2; DATEDIFF(‘2026-03-05’, ‘2026-03-02’) → 3, Ravan’s due sitting three days after the 03-02 pair; DATEDIFF(‘2026-03-12’, ‘2026-03-02’) → 10, the return wave ten days on; DATE_FORMAT(‘2026-03-02’, ‘%d/%m’) dresses the date as 02/03.' },
  { kind: 'para', text: 'The fourth family is different in kind, and the seat made that shift the lesson’s hinge: the aggregate five — avg, sum, max, min, count — eat a whole column and return one value. Priced on the fee ledger: avg(amount) → 102, sum → 510, max → 260, min → 0, count → 5. Two disciplines rode home. First, distinct works inside the aggregate: count(distinct mid) over fee returns 4 of 5, Cara’s two rows collapsing to one borrower. Second, the retention honesty: add one more row — m1’s Sahib at 120 again — and the average walks 102 → 105, not because any single fine changed but because the aggregate counts the bag; SQL’s aggregates retain duplicates unless told otherwise, the bag honesty priced in money. Nulls, the seat added, are skipped by the aggregates rather than absorbed — count(*) alone never skips.' },
  { kind: 'table', caption: 'Seat 3.3’s census at a glance — the three scalar families and the aggregate five.', head: ['the family (seat 3.3)', 'the pinned calls'], rows: [
    ['math — magnitude · rounding · remainder · power', 'ABS(-40) → 40 · ROUND(102.6) → 103 · CEIL(2.1) → 3 · FLOOR(2.9) → 2 · MOD(7,2) → 1 · POWER(2,10) → 1024'],
    ['text — assembly · case · length · slice · swap · trim', 'CONCAT(‘Sahib’, ‘ disc’) → ‘Sahib disc’ · UPPER(‘classic’) → ‘CLASSIC’ · LENGTH(‘Ravan’) → 5 · SUBSTRING(‘Vastra’, 1, 3) → ‘Vas’ · REPLACE(‘classic’, ‘c’, ‘k’) → ‘klassik’ · TRIM padded → clean'],
    ['date — extractors · day gaps · display', 'YEAR → 2026 · MONTH → 3 · DAY → 2 · DATEDIFF(03-05, 03-02) → 3 · DATEDIFF(03-12, 03-02) → 10 · DATE_FORMAT → 02/03'],
    ['the aggregate five — the column collapses to one value', 'avg 102 · sum 510 · max 260 · min 0 · count 5 · count(distinct mid) → 4 · the 120-again walk: avg 105, not 102'],
  ] },

  { kind: 'para', text: 'Recall seat 3.4: the grouping and nesting engine — the aggregates turned per-group, and queries nested inside queries. group by city splits the roster into piles and counts each: Pune 2, Delhi 2, Nashik 1 — one row per pile, the counters summing back to 5. The join-then-group pipe priced the money: member joined to fee on the shared mid, grouped by city — Pune 250 (Ana’s 120 plus Cara’s 40 and 90), Delhi 260 (Bala alone), Nashik 0 (Divya’s zero row, a real pile that sums to zero) — and Esha appears nowhere, having no pair to deal. having count(*) >= 2 then filters the groups the where clause never saw: Pune and Delhi pass, Nashik’s single member is refused. The order is law: where filters rows before grouping, having filters groups after.' },
  { kind: 'para', text: 'The nests: a select inside another select, the inner query computed first. The scalar nest froze a threshold: films with amount > (select avg(amount) from fee) — the inner avg is 102, and the outer walk keeps the 120 and the 260: {Ravan, Sahib}. The membership nest: films due 2026-03-02 → {Sahib, Vastra} by in; not in named the members with no fee row → {Esha}, the drop-out witness returned. The existence probes: exists finds the members with a loan — Ana, Bala, Cara, Divya, 4 of 5 — and not exists returns Esha; count(distinct mid) over loan agrees at 4, Cara’s doubling collapsed. The quantified comparison closed the seat: amount > all (the ledger’s amounts) is honestly empty — the maximum 260 would have to beat itself — while amount > some (the ledger’s amounts) returns the non-maximal set, the four nonzero rows. Greater-than-all over a set containing the maximum is the exam’s favorite emptiness; some needs only one victim.' },
  { kind: 'table', caption: 'Seat 3.4’s census at a glance — the grouping walks and every nest position.', head: ['the walk (seat 3.4)', 'the pinned result'], rows: [
    ['group by city (the head-count)', 'Pune 2 · Delhi 2 · Nashik 1 — the counters sum back to 5'],
    ['fees per city — the join-then-group pipe', 'Pune 250 · Delhi 260 · Nashik 0 — Esha absent for want of a pair'],
    ['having count(*) >= 2', 'Pune, Delhi — Nashik’s pile of 1 refused'],
    ['amount > (select avg(amount) from fee)', '{Ravan, Sahib} — the frozen threshold 102, cleared by 120 and 260'],
    ['films due 2026-03-02 — the membership nest', '{Sahib, Vastra}'],
    ['not in (the fee mids)', '{Esha} — no fee row'],
    ['exists (a loan) · not exists', 'Ana, Bala, Cara, Divya (4) · {Esha} — count(distinct mid) over loan agrees at 4'],
    ['amount > all … · amount > some …', 'empty — 260 cannot beat itself · the four nonzero rows'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Recall before you reread', text: 'The seats earned their numbers one at a time; a review earns them again by producing them cold. Recite the seven census lines — the pipe and its bag; the declaration and its lifecycle; the toolbox and its aggregate five; the engine’s piles and nests; the promises; the stored logic and the risk; the craft’s gym — before you reread a single paragraph of the seats. Whatever line will not come is not lost; it is simply the seat your week plan starts with.' },
]
