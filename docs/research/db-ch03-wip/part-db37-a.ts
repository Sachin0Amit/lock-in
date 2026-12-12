import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Six seats have built the machines, and it is worth recalling them in one breath, because this seat exercises all of them at once. Seat 3.1 walked the query’s basic structure — the select-from-where pipe, the bag honesty and its keyword distinct, the like patterns, order by, the set operations, the null ladder. Seat 3.2 taught the declarations and the movements — create table with its type census, insert, update, delete, alter, drop — the statements that give the club its tables and change them. Seat 3.3 opened the function toolbox: the math, text and date families and the aggregate five. Seat 3.4 built the grouping engine — group by, the having gate, and the nested subquery in its membership, correlation, scalar and derived-table forms. Seat 3.5 promised integrity and bounded access — the five constraint families, views as virtual relations, grant and revoke. Seat 3.6 stored logic in the schema — procedures, triggers — and named the injection risk with its parameterized defense. Syntax, all of it: clauses and calls, each priced on the club in isolation.' },
  { kind: 'para', text: 'This seat runs the gym. The machines are exercised together, under examination conditions, against the whole club world at once — and the skill it trains has a name: **craft**, the judgment that looks at an English question and sees, before any typing, which tables the answer must touch, which shape the query must wear, and what the engine must return. The craft is examined in two standing formats, and both are walked here. **Predict-the-output** hands you a query and a pinned world and asks for the result — the engine run in your head, row by row. **Find-the-bug** hands you a query that almost works and asks for the failure and its fix — the trap recognized, the clause repaired. Both formats live on one method, and the method is the seat’s spine: write, run, check — where on paper the run is a mental walk over real rows and the check is a census against a world small enough to hold in your head.' },
  { kind: 'para', text: 'The world is the whole club, and it is on the table below — all four relations, in the declared club year 2026. Nothing is invented for this seat: member and loan are chapter 2’s pinned rosters; fee is the fines ledger the declaration seat created and the function and aggregation seats walked; screening is the schedule, whose March rotation is stated honestly beside the table. The point of the smallness is the point the whole chapter has made: a query answered against a world you can hold in your head never needs to be trusted. Five members, five loans, five fines, four screenings — every result in this lesson is checkable by hand, and every one was checked before this prose was written.' },
  { kind: 'terms', items: [
    { term: 'craft', def: 'the query-writer’s judgment: reading an English question into tables, shape and expected result before typing — then verifying the engine’s answer row by row. This seat’s whole subject.' },
    { term: 'predict-the-output', def: 'the examination format that hands you a query and a pinned world and asks for the result. Answered honestly by walking the clauses in the engine’s reading order — from, then where, then select, then group, then gate.' },
    { term: 'find-the-bug', def: 'the examination format that hands you a query that almost works and asks for the failure and the fix. The standing bugs are the four traps this seat prices: the bag, the clause timing, the average’s denominator, the correlation direction.' },
    { term: 'query shape', def: 'the family a query belongs to — single-relation filter, join, group-and-gate, nest, roll-up. Naming the shape before typing is the discipline’s step two, and the warm-up set below practices exactly that naming.' },
    { term: 'verification', def: 'the audit’s last mile: the result checked twice — once against the rows that built it (conservation: nothing lost, nothing doubled), once against the question that named it (the right denominator, the right noun).' },
  ] },
  { kind: 'table', caption: 'The roster member as pinned — five tuples over mid, name, city. The club’s year is the declared 2026; this is the same roster chapter 2 proved with and every seat of this chapter has walked.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The lending ledger loan as pinned — five tuples over mid, film, genre, due. Cara rides two rows (the doubling witness); Esha rides none (the drop-out witness); the two classics — Ana’s and Divya’s Sahib — open the warm-up set below.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '2026-03-02'],
    ['m2', 'Ravan', 'drama', '2026-03-05'],
    ['m3', 'Vastra', 'thriller', '2026-03-02'],
    ['m3', 'Ravan', 'drama', '2026-03-12'],
    ['m4', 'Sahib', 'classic', '2026-03-12'],
  ] },
  { kind: 'table', caption: 'The fines ledger fee, standing since the declaration seat and walked by the function and aggregation seats — five tuples over mid, film, amount: Ana’s Sahib fined 120, Bala’s Ravan fined 260 (the maximum, the warm-up set’s third witness), Cara owing 40 for Vastra and 90 for Ravan, Divya’s Sahib sitting at 0, the honest zero. The amounts sum to 510 — the number the roll-up and the average trap price below. Esha appears nowhere: the drop-out witness again.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '120'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '40'],
    ['m3', 'Ravan', '90'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'table', caption: 'The screening schedule for the March rotation — 4 tuples over hall, hour, film: two halls against two evening slots, one screening per cell. The {hall, hour} composite key is the same shape chapter 2 priced on opening week’s grid; the March bill rotates — the hit Sahib still plays twice, Ravan holds Aurora’s late slot, and the thriller Vastra — the club’s thriller by loan’s own genre census — has booked Beta’s early hour. One warm-up in the next section lives on this table.', head: ['hall', 'hour', 'film'], rows: [
    ['Aurora', '18:00', 'Sahib'],
    ['Aurora', '21:00', 'Ravan'],
    ['Beta', '18:00', 'Vastra'],
    ['Beta', '21:00', 'Sahib'],
  ] },
  { kind: 'para', text: 'The figure below is the seat’s wall chart: the whole craft census on one plate. Eight questions in the English the club’s treasurer would actually ask, the SQL shape each one wears, and the result each returns — every result engine-checked on the world you just read. Nothing on the plate is proved yet; that is what the lesson is for. Read it as a map: the next section walks the first four lines — the warm-up set, where the craft is learning to name a shape — and the section after walks the last four, where the shapes stack into joins over groups and averages over groups of sums. The close returns to this plate and re-prints the whole register with every line earned, which is the habit the examination rewards: the register exists twice, once as a promise and once as a proof.' },
  { kind: 'figure', caption: 'The craft census on one plate: eight questions in English (left), the SQL shape each wears (middle) and the engine-checked result each returns (right). The plate is the lesson’s map — the two sets below walk the lines in order, and the close re-prints the whole register with every line earned.', svg: db37QueryTableSvg() },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lines cross this seat', text: 'GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 carries the same ground in its own wording. This seat is the rung’s whole service: the predict-the-output and find-the-bug formats are its two halves, the four standing traps get a ladder of their own in the middle third, and every query on the census plate is the kind of line the papers set — short English, small world, exact result. The nest on line 3 and the roll-up on lines 7 and 8 are where the subquery half of the S9 line is served.' },

  { kind: 'heading', text: 'The Single-Relation Set: Four Warm-Ups, Four Shapes' },
  { kind: 'para', text: 'The warm-up set is four questions, each short enough to hold in one clause-family, and each wearing a different shape — which is the point of the set. The craft’s opening discipline is to name the shape before typing: is this a plain filter over one relation, a join with a row gate, a count-per-class with a group gate, or a nest that computes a value before the rows are tested? Two of the four questions here are genuinely single-relation; the other two only look so, and the look lies — a fact split across two ledgers forces the join, and a fact defined as the largest of something forces the nest. Learning to see that split in the English, before a word of SQL is written, is the warm-up’s whole lesson, and the census plate’s first four lines are its witnesses.' },
  { kind: 'para', text: 'First question: *which members have a classic out?* Read the English as the discipline’s step one — name the tables. The answer must carry a name, and names live in member; it must also test a genre, and genres live in loan. No single ledger holds both facts, so the join is forced: member join loan on the mid thread, the same five matched pairs the join seat priced — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib. Step four fills the predicate: the genre gate, where genre = ‘classic’, read once per matched pair. Two pairs pass — Ana’s Sahib and Divya’s Sahib, the ledger’s two classic rows — and the projection hands back their names. The shape: a join with a row gate, and nothing subtler is needed.' },
  { kind: 'algorithm', title: 'The classic-out query — a join with a row gate', lines: [
    { code: 'select name', note: 'the projection — the name column, from member’s side of the join' },
    { code: 'from member join loan on member.mid = loan.mid', note: 'the join — five matched pairs form on the mid thread; Esha builds no pair and drops' },
    { code: "where genre = 'classic';", note: "the row gate — read once per pair; the two classic rows pass, the thriller and the dramas fail" },
  ], note: 'The result is two rows: Ana and Divya, the pinned classic holders. The gate runs after the join, so it sees matched pairs, not members — the craft point the derivation prices next.' },
  { kind: 'table', caption: 'The result of the classic-out query: 2 rows — Ana and Divya, the two members whose loan rows carry genre classic. Cara has two loan rows but neither is a classic; Bala’s is a drama; Esha has no loan rows at all.', head: ['name'], rows: [
    ['Ana'],
    ['Divya'],
  ] },
  { kind: 'derivation', title: 'The classic-out census, priced', statement: 'The query’s whole arithmetic is a four-stage census — pair, match, gate, project — and each stage is one clause of the written form.', steps: [
    { label: 'Pair the ledgers', formula: '5 \\times 5 = 25', explanation: 'the comma-shaped product of the two five-tuple relations would build 25 pairings before any test runs — the stage the join spelling skips but the engine’s reading never forgets.' },
    { label: 'Keep the matches', formula: '25 \\rightarrow 5', explanation: 'the mid gate keeps exactly the matched pairs — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib — the five rows the join seat pinned, with Esha dropping and Cara doubling.' },
    { label: 'Gate the genre', formula: '5 \\rightarrow 2', explanation: 'the where clause reads genre once per pair: the two classic rows pass (m1’s Sahib, m4’s Sahib); Cara’s thriller and drama both fail; Bala’s drama fails.' },
    { label: 'Project the names', formula: '2 \\text{ rows: } \\{\\text{Ana}, \\text{Divya}\\}', explanation: 'the select clause hands back one name per surviving pair — and no duplicate arises, because each classic row belongs to a different member. The luck is worth noticing, not assuming.' },
  ], result: '25 pairings → 5 matches → 2 classics → 2 names — the query’s whole census, each stage one clause of the written form, every count checkable on the pinned ledgers.' },
  { kind: 'para', text: 'The derivation’s last step hides the warm-up’s first trap, so say it plainly. The join, before the genre gate, holds 5 rows for 4 borrowers — Cara rides twice, the doubling witness in its natural home. The genre gate happens to keep one row per member, so the final answer lists no one twice — but that is a fact about this world, not a law of the shape. Had Cara held two classics, the query would have printed her twice, and the English — *which members*, a set question — would have wanted her once. The reflex the craft trains is to read the question’s noun: **which** names a set, and a set answer wants distinct or the confidence that no duplication can arise; **how many** and **the rows** name a bag, and the multiplicities are the honest answer. Seat 3.1 priced the bag-versus-set choice on one column; the join multiplies the same choice, and the multiplication is exactly why the trap earns its rung on the ladder ahead.' },
  { kind: 'para', text: 'Second question: *which cities hold two or more members?* Read the English for its verb: hold more than one is a count per class, tested after the count — the grouping engine’s exact job, seat 3.4’s machine re-run as craft. The groups form first: Pune holds Ana and Cara, Delhi holds Bala and Esha, Nashik holds Divya alone — counts 2, 2, 1. Then the group gate: having count(*) > 1 refuses the group whose count is 1. The row gate cannot do this job, and the reason is timing — where reads rows one at a time and no single row of member has a count; the count exists only after the groups form. That timing distinction is the ladder’s second rung; here it is enough to feel the shape: group, then gate the groups.' },
  { kind: 'algorithm', title: 'The multi-member cities — a group with a group gate', lines: [
    { code: 'select city, count(*)', note: 'the class and its count — one row per group, the count as evidence' },
    { code: 'from member', note: 'one relation — the shape is honest this time' },
    { code: 'group by city', note: 'the splitter forms one group per distinct city: Pune, Delhi, Nashik' },
    { code: 'having count(*) > 1;', note: 'the group gate — read once per group, after the groups exist; Nashik’s 1 is refused' },
  ], note: 'The result carries the counts as evidence — an answer that shows its arithmetic is the answer a treasurer can audit, and the examination can mark.' },
  { kind: 'table', caption: 'The result of the multi-member cities query: 2 rows — Delhi and Pune, each counting 2. Nashik’s group formed with count 1 and failed the gate; the group-by also collapsed the city bag (Pune twice, Delhi twice in the raw column) into one row per class.', head: ['city', 'count(*)'], rows: [
    ['Delhi', '2'],
    ['Pune', '2'],
  ] },
  { kind: 'para', text: 'Third question: *which fine is the most expensive — and who owes it?* The English hides two questions in one breath, and the craft hears both. First compute the largest fine — a value, not a row. Then find the row or rows that carry that value, and only then reach for the name. The value is the nest’s work: the inner query select max(amount) from fee reads the ledger’s five amounts — 120, 260, 40, 90, 0 — and freezes 260, one value, before the outer query runs a single row. The outer test is the equality the freeze earns: where amount = (select max(amount) from fee). Step four fills the rest — the join back to member on the mid thread converts the surviving mid into the name the treasurer asked for. And the craft note worth its own sentence: the equality is not the greater-than. where amount > (select avg(amount) from fee) answers a different question — the above-average fines, which on this ledger are Ravan’s 260 and Ana’s Sahib at 120 — while the equality answers *the* maximum, exactly and only.' },
  { kind: 'algorithm', title: 'The max-fine query — a nest plus the join back', lines: [
    { code: 'select name, film, amount', note: 'the name for the treasurer, the film and amount as evidence' },
    { code: 'from fee join member on member.mid = fee.mid', note: 'the join back — the fine carries a mid; the name lives one thread away in member' },
    { code: 'where amount = (select max(amount) from fee);', note: 'the nest — the inner query freezes 260 first; the equality keeps exactly the row or rows that carry it' },
  ], note: 'The result is one row: Bala, Ravan, 260 — the pinned maximum, m2’s fine. Had two members tied at the top, the equality would keep both rows: the shape is honest about ties by construction.' },
  { kind: 'table', caption: 'The result of the max-fine query: 1 row — Bala’s Ravan at 260, the ledger’s largest fine. The nest computed 260 before the outer where read a single row; the join back translated m2 into the name.', head: ['name', 'film', 'amount'], rows: [
    ['Bala', 'Ravan', '260'],
  ] },
  { kind: 'para', text: 'Fourth question: *which films are out at two copies or more?* Read the shape and it is the second question again, re-keyed: a count per class, tested after the count — but the class is now the film, and the relation is now loan. The groups form over the ledger’s five rows: Sahib holds m1’s and m4’s rows, Ravan holds m2’s and m3’s, Vastra holds m3’s single thriller — counts 2, 2, 1. The gate count(*) > 1 refuses Vastra’s group. The craft’s quiet reward is the reuse: one shape, learned once on cities, answers again on films with only the key changed — and that reuse is what the exam’s predict-the-output format actually tests, whether you can see the old shape inside the new English.' },
  { kind: 'algorithm', title: 'The multi-copy films — the same shape, re-keyed', lines: [
    { code: 'select film, count(*) as copies_out', note: 'the class and its count — the alias names the evidence column' },
    { code: 'from loan', note: 'the ledger is the range — the copies are loan rows, one per disc out' },
    { code: 'group by film', note: 'the splitter forms one group per distinct film: Sahib, Ravan, Vastra' },
    { code: 'having count(*) > 1;', note: 'the group gate — Vastra’s single row is refused; two groups pass' },
  ], note: 'The result is two rows: Ravan and Sahib, two copies out each. The pin’s phrasing — films out at more than one copy — is the gate written in English; the query is its translation.' },
  { kind: 'table', caption: 'The result of the multi-copy films query: 2 rows — Ravan (m2’s and m3’s rows) and Sahib (m1’s and m4’s rows), each counting 2. Vastra’s group of 1 failed the gate. Note the counts are of loan ROWS — the bag discipline again: two members holding one copy each make one film count 2.', head: ['film', 'copies_out'], rows: [
    ['Ravan', '2'],
    ['Sahib', '2'],
  ] },
  { kind: 'example', title: 'Illustration 1. Run the single-relation set cold — four questions, four shapes, one census each.', steps: [
    'Take the world as pinned: five members over three cities, five loans over four films, five fines summing to 510, four screenings over two halls — and the four English questions on the census plate’s top half.',
    'So, question one, the classic out: the join builds five matched pairs, the genre gate keeps the two classic rows, and the projection returns {Ana, Divya} — a join with a row gate, 2 rows.',
    'Now, question two, the multi-member cities: group by city forms Pune 2, Delhi 2, Nashik 1, and having count(*) > 1 refuses Nashik — a group with a group gate, returning {Delhi, Pune}.',
    'Check questions three and four, the nest and the re-key: the inner max freezes 260 from the amounts 120, 260, 40, 90, 0 and the equality plus the join back returns Bala · Ravan · 260; then group by film over loan returns Ravan 2 and Sahib 2 — one shape learned on cities, re-keyed to films.',
    'Hence the warm-up’s lesson: four English questions, four shapes — join-with-gate, group-with-gate, nest-plus-join-back, group-re-keyed — and every result priced by a census small enough to run in your head.',
  ], answer: '{Ana, Divya} · {Delhi, Pune} · Bala, Ravan, 260 · {Ravan 2, Sahib 2} — four shapes named before typing, four results checked after walking.' },
  { kind: 'callout', tone: 'warn', title: 'The distinct reflex — the question’s noun decides', text: 'The warm-up set’s quiet trap is the one the bag honesty sets. When the English says *which members*, *which cities*, *which films*, it names a set — and a set answer must not print a name twice. When it says *how many*, *the rows*, *list every loan*, it names a bag — and the multiplicities are the honest answer. The classic-out query survived without distinct only because this world’s two classic rows belong to two different members; the same query on a world where one member holds two classics needs distinct, or it lies. Read the noun before you trust a result — and read it again after, because the join can double what the gate then keeps.' },
  { kind: 'para', text: 'The warm-up set is behind you, and its four shapes — join with a row gate, group with a group gate, nest plus join back, the re-keyed group — are the vocabulary the rest of the lesson speaks without pausing. What the set did not yet do is stack the shapes: no question asked for groups built across two ledgers, no answer needed an average whose denominator was itself a count of groups. Those are the multi-relation set’s questions — the roll-up, the join back from a group, and the average trap that prices the difference between rows and cities — and they are the census plate’s bottom half, waiting below.' },
]
