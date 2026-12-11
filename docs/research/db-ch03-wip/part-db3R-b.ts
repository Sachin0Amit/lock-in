import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Recall seat 3.5: the promises — three layers laid over the table. The view: create view pune_members as select mid, name from member where city = ‘Pune’ stores the QUERY, not the rows — a virtual relation whose 2 rows, Ana and Cara, materialize on demand at every future select; the classic security use prices the same idea, a salary-free view narrowing what a clerk can see. The constraint census counted 5 families: not null, primary key, foreign key, unique, check. The foreign key priced chapter 2’s dangling refusal in SQL: loan.mid references member(mid), so a loan naming m9 — a mid member has never heard of — is refused at the door. The cascade arithmetic gave the refusal its two honest policies: with on delete cascade, deleting m4 takes three rows together — the member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0); with on delete set null, the loan row survives carrying a null mid. Same departure, two declared consequences.' },
  { kind: 'para', text: 'The remaining families and the privilege walk closed the seat. unique on (name, city) holds across the roster — every name-city pair distinct; check (amount >= 0) holds on all 5 fee rows — each promise a schema fact no single row can prove, verified against the pinned instance. Authorization then said who may touch what: the privilege census — select, insert, update, delete, with references and all privileges rounding out the family — moves by grant and revoke. grant select on member to clerk hands the read and nothing else; no privilege, no query. The seat’s closing picture held all three layers in one sentence: the view narrows what you SEE, the constraint narrows what you may WRITE, the privilege narrows what you may TOUCH.' },
  { kind: 'table', caption: 'Seat 3.5’s census at a glance — the view, the five constraint families, the privilege walk.', head: ['the walk (seat 3.5)', 'the pinned result'], rows: [
    ['create view pune_members …', '2 rows on demand — (m1, Ana), (m3, Cara); stored once as the query'],
    ['the 5 constraint families', 'not null · primary key · foreign key · unique · check'],
    ['loan.mid references member(mid)', 'the m9 refusal, SQL-priced — the row would dangle'],
    ['on delete cascade at m4', '3 rows die together — member, loan (m4, Sahib), fee (m4, Sahib, 0)'],
    ['on delete set null', 'the loan row survives with a null mid'],
    ['unique (name, city) · check (amount >= 0)', 'every pair distinct across member · the check holds on all 5 fee rows'],
    ['grant select on member to clerk', 'the read handed over, nothing else — revoke takes it back'],
  ] },

  { kind: 'para', text: 'Recall seat 3.6: the stored logic and its risk. A procedure stores a statement block IN the database: create procedure add_fine(in p_mid varchar(4), in p_film varchar(20), in p_amount numeric(6,2)) begin insert into fee values (p_mid, p_film, p_amount, curdate()); end — parameters in, work done, no value returned; the declare/begin/end census frames the body. call add_fine(‘m3’, ‘Vastra’, 70) seats the 6th fee row and the ledger’s sum walks 510 → 580. The application calls the procedure instead of shipping SQL: the logic lives where the data lives, the database administrator owns it, and one audited door replaces many hand-built ones. A trigger stores a REACTION: after insert on loan, the body inserts the zero-fee row automatically, begin atomic making the pairing indivisible. The walk: inserting loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’) fires the trigger exactly once, and the zero row (m5, Gulaab, 0) appears with no application code at all.' },
  { kind: 'para', text: 'The risk was born where data is allowed to masquerade as code. Build the login check by string concatenation — where name = ‘…’ and password = ‘…’ — and an input carrying the quote-break ‘ OR ‘1’=‘1 rewrites the predicate into a tautology: the OR-truth is true for every row, so the query returns all 5 member rows, not the 1 intended. The defense census answered with structure, not vigilance: parameterized queries — prepared statements — separate the statement from the data at the API, the ? slot receiving the input as a value that is never parsed as code; stored procedures shrink the blast radius; least privilege bounds what any single compromised query can touch. The discipline in one line: code lives in procedures, reactions live in triggers, data never lives as code — and the Cybersecurity shelf owns the deeper injection arc, cross-referenced here, never duplicated.' },
  { kind: 'table', caption: 'Seat 3.6’s census at a glance — the procedure, the trigger, the tautology and the defense.', head: ['the walk (seat 3.6)', 'the pinned result'], rows: [
    ['the procedure census', 'create procedure · IN parameters · declare · begin/end · the table effect'],
    ['call add_fine(‘m3’, ‘Vastra’, 70)', 'the 6th fee row — the ledger’s sum walks 510 → 580'],
    ['the trigger census', 'after insert on loan — the zero-fine row auto-created, begin atomic'],
    ['insert loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’)', 'the trigger fires once — the zero row (m5, Gulaab, 0)'],
    ['the quote-break ‘ OR ‘1’=‘1', 'the tautology — the predicate true for every row'],
    ['the naive login check, broken', 'ALL 5 member rows return, not 1'],
    ['the defense', 'parameterized queries / prepared statements — the data never parsed as code · least privilege bounds the blast radius'],
  ] },

  { kind: 'para', text: 'Recall seat 3.7: the craft census — seven seats of syntax exercised as one discipline. The gym ran the query families against the whole world. The members with a classic out: {Ana, Divya}, the join carrying a genre predicate, Sahib twice. The cities with more than one member: {Delhi, Pune}, group by with a having gate. The most expensive fine: Ravan at 260, m2’s row — max found, then joined back for the name. The films out at more than one copy: {Ravan, Sahib}, 2 each, a group by film with a count. The members with two loans: {Cara} alone. The halls screening the thriller: {Beta}, the screening table’s simple predicate. The fees-per-city ledger: Delhi 260, Nashik 0, Pune 250. And the average city fee: 170 — the same 510 divided by 3 piles, NOT the 102 average of rows.' },
  { kind: 'para', text: 'The craft discipline and its traps. Five steps: read the English and name the tables; name the shape — single relation, join, group, or nest; write the select-from-where skeleton; fill the predicates; run it mentally row by row, because the club is small enough to verify, and verification is the habit the whole unit trained. The four standing traps, each with its escape: the bag-versus-set — distinct forgotten where the question wants a set; where-versus-having — the group filter written as a row filter; the average-of-groups against the average-of-rows — 170 against 102, the denominator priced; and the correlated-subquery direction — which query runs per row of which. The S9 lens closed the census: SQL query writing and nested subqueries are standing GATE sets, and the gym above is the rehearsal — every query engine-checked on the club world.' },
  { kind: 'algorithm', title: 'The craft seat’s worked query, recalled', lines: [
    { code: 'select m.name, l.film', note: 'the columns the question needs — no more' },
    { code: 'from member m join loan l', note: 'the range — two relations, renamed for the walk' },
    { code: 'on m.mid = l.mid', note: 'the glue — the shared mid, the join board of seat 3.1' },
    { code: "where l.genre = 'classic';", note: 'the gate — keep only the classic rows; Sahib twice, Cara’s rows refuse' },
  ], note: 'The result: Ana with Sahib and Divya with Sahib — the pinned pair {Ana, Divya} over the duplication witness. Every clause above was priced in an earlier seat; the craft seat’s work was composing them under pressure.' },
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
    'Take the unit as one voice with seven registers rather than seven separate lessons: the pipe, the declaration, the toolbox, the engine, the promises, the stored logic, the craft.',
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
  { kind: 'callout', tone: 'warn', title: 'The four confusions the census keeps catching', text: 'The seats share one small stage, and the exam draws its favorite traps from the crossings. **where versus having**: where filters rows before the piles exist, having filters the piles after — Nashik’s pile of 1 is refused by having, never by where. **The two averages**: 102 is 510 over 5 fee rows; 170 is 510 over 3 city piles — both correct, different denominators, and the trap is quoting one for the other. **distinct versus the set operations**: distinct is a choice written into the select clause, while union, intersect and except deduplicate by definition — union all is the bag form that keeps 4. **The procedure versus the trigger**: add_fine waits for its call and does nothing until one arrives; the loan-arrival trigger fires itself, exactly once, the moment the insert lands. Say each distinction aloud once; a review that cannot kill these four confusions has not finished its census.' },

  { kind: 'heading', text: 'The Concept Map: Eight Stations, Seven Edges' },
  { kind: 'para', text: 'A census is a list; a map is a structure. The unit’s seven seats are not neighbors by accident — each exists because the previous seat forced a question into the open — and the concept map draws those answers as edges. Read left to right and down: the algebra of chapter 2 sits at the root, its operators wear SQL syntax at seat 3.1, the working queries demand a declared ground at seat 3.2, the declared values invite transformation at seat 3.3, the aggregate five turn per-group and the nests open at seat 3.4, the stored query and the guarded writes arrive at seat 3.5, the promises grow stored logic and a risk at seat 3.6, and everything converges in the craft at seat 3.7. The figure below is the whole unit on one plate — walk each edge by name, because the edge names, not the station names, are what the exam and the later chapters will actually ask you to produce.' },
  { kind: 'figure', caption: 'The Unit 3 concept map, walked left to right and down: the algebra at the root, then the pipe, the declaration, the toolbox, the engine, the promises, the stored logic and the craft — eight stations joined by seven named edges, with the three bloodlines banded beneath.', svg: db3RConceptMapSvg() },
  { kind: 'para', text: 'Walk edges 1 through 3. Edge 1, the operators wear syntax: σ becomes where, π becomes select, ⋈ becomes the from-join, and ∪, ∩ and − become union, intersect and except — seat 3.1 was nothing more than chapter 2’s algebra learning to spell, which is why every count matched the algebra’s (the Pune gate 2, the join 5 with Cara doubled and Esha dropped). Edge 2, the schema arrives as the DDL: the pipe ran all chapter on tables nobody had declared, and seat 3.2 paid that debt — the type census, the create walks, the primary and foreign keys typed where chapter 2 had only promised them. Edge 3, the declared types feed the calls: numeric(3,1) and the date columns are what the toolbox’s functions eat — the declaration seat did not merely permit seat 3.3, it supplied its raw material.' },
  { kind: 'para', text: 'Walk edges 4 through 6. Edge 4, the five become per-group as the nests open: seat 3.3’s aggregates priced whole columns (avg 102, sum 510), and seat 3.4’s group by turned them into per-pile instruments (the fees per city, the having gate) while the subquery taught one query to consume another — the scalar nest freezing 102, the membership and existence probes returning {Sahib, Vastra} and {Esha}. Edge 5, the query is stored as the view and the writes get guarded: seat 3.5 took the query object itself and made it permanent (pune_members, 2 rows on demand), then fenced the writes with the five constraint families and fenced the touchers with grant and revoke. Edge 6, the promises grow stored logic — and a risk: seat 3.6 moved logic INTO the database (the procedure called, the trigger fired once) and priced the risk of the boundary crossed — the tautology that returns 5 rows, the prepared statement that stops it.' },
  { kind: 'para', text: 'Walk edge 7, then walk the whole map backward. Edge 7, everything converges in the craft: seat 3.7 exercised every station at once — a join with a predicate (edge 1), a group by with a having gate (edge 4), a roll-up whose average has two honest answers (edges 3 and 4), the four traps standing over all of them. Now walk it home. Why does the craft seat exist? Because every earlier seat left its walk unrehearsed under pressure. Why could seat 3.7 join member to loan so casually? Because seat 3.2 declared the keys the join glues on. Why do the traps bite at all? Because the bag honesty, the where-having order and the two averages are laws with prices, not style preferences. And why is there a map at all? Because the algebra sits at the root: every station speaks σ, π and ⋈ in some accent, and the three bloodlines banded beneath the figure are what the next section makes explicit.' },
  { kind: 'example', title: 'Illustration 2. The map walked — one chain, seven edges', steps: [
    'Take the map as the census re-joined: eight stations, seven edges, every edge a name you can say without the figure.',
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
  { kind: 'callout', tone: 'insight', title: 'The map is the rung’s floor plan', text: 'Hold this map and no seat of the unit is an island. When a later chapter feels isolated, find its station on the map and name the edge that brought you there — the examiner’s first question about SQL is always an edge question: which station does it stand on, and which edge did it ride in on? The map also plans repair: a failed census line points at a station, and the week plan below walks the stations one day at a time in exactly this order.' },
]
