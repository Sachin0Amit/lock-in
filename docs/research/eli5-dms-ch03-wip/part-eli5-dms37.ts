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
