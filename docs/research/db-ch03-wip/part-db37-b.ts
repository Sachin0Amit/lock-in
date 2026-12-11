import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The census plate’s bottom half asks the questions the warm-up set could not: a count built over one ledger and translated back into a name; a schedule question that turns out to be a plain filter once the tables are named; a roll-up that joins two ledgers, groups the pairs and sums each pile; and an average taken over the groups themselves — the trap the whole set exists to price. The shapes stack now, but the discipline does not change: read the English, name the tables, name the shape, fill the predicates, then run the whole thing mentally row by row. What changes is that the mental run now crosses ledgers, so the run needs a census of its own — pairs formed, pairs dropped, piles filled — and that census is where the craft’s honesty lives.' },
  { kind: 'para', text: 'Fifth question: *which members have exactly two discs out?* Step one names one table — the count of discs out is a property of loan rows, so the groups form over loan: group by mid builds four groups, m1 with 1, m2 with 1, m3 with 2, m4 with 1, and the gate count(*) = 2 keeps exactly m3. But the English asked for *members*, not mids — and the name lives one thread away in member. The join back is the membership nest from seat 3.4 doing craft work: the inner query produces the mid set, the outer query converts each surviving mid into its name. Esha, who holds no disc, never appears — not because a test refused her, but because a member with no loan rows forms no group for the gate to judge. Keep that in reach: the same silence becomes a bug the moment the question is *at most one*, and the trap is priced in the exercises below.' },
  { kind: 'algorithm', title: 'The two-loan walk — a group over loan, joined back for the name', lines: [
    { code: 'select name', note: 'the name the English asked for — the outer query’s projection' },
    { code: 'from member', note: 'the roster is the outer range; the ledger is the inner one' },
    { code: 'where mid in (select mid', note: 'the membership nest — the inner query answers first, producing a set of mids' },
    { code: 'from loan', note: 'the inner range — groups form over loan rows only, so m5 forms no group' },
    { code: 'group by mid', note: 'the inner splitter — one group per borrowing member' },
    { code: 'having count(*) = 2);', note: 'the inner gate — exactly two, as the English said; m1, m2 and m4 fail, m3 passes' },
  ], note: 'The inner query returns {m3}; the membership test keeps Cara’s row; the projection returns the name. The nesting is the shape, and each level is audited separately — inner first, outer second.' },
  { kind: 'table', caption: 'The inner query’s walk, shown as the groups it built and the gate’s verdicts: m3 alone carries count 2 and survives. The outer query then translates the surviving mid into the name — Cara.', head: ['mid (inner group)', 'count(*)', 'gate count(*) = 2'], rows: [
    ['m1', '1', 'refused'],
    ['m2', '1', 'refused'],
    ['m3', '2', 'kept'],
    ['m4', '1', 'refused'],
  ] },
  { kind: 'table', caption: 'The result of the two-loan query: 1 row — Cara, the pinned witness. The inner gate said m3; the join back said the name.', head: ['name'], rows: [
    ['Cara'],
  ] },
  { kind: 'para', text: 'Sixth question: *which halls screen the thriller?* Read the English and step one — name the tables — is doing more work than it looks like. The word *screening* in the English is not a verb asking for a join; it is the schedule table’s own name, and the thriller is the film whose genre is thriller by loan’s census — Vastra. So the question, once the tables are named, is a single-relation filter after all: one predicate on one table, no join, no group. The craft lesson is that step one is where the shape is decided — a question that sounds relational can be a plain filter, and a question that sounds plain can be a nest; the English does not wear its shape on its sleeve, and the tables it silently names decide the shape for you. The schedule below is the March rotation from the world table; exactly one row carries Vastra, and the hall on that row is the answer.' },
  { kind: 'algorithm', title: 'The thriller halls — a plain filter hiding in the English', lines: [
    { code: 'select hall', note: 'the answer’s column — the hall on the screening that shows the thriller' },
    { code: 'from screening', note: 'step one paid off: the schedule is the range, and no second table is needed' },
    { code: "where film = 'Vastra';", note: "the simple predicate — read once per screening; three rows fail, one passes" },
  ], note: 'The result is one row: Beta, the pinned witness. The genre fact lives in loan and the title lives in screening — the craft connected them by reading the world before writing a word.' },
  { kind: 'table', caption: 'The result of the thriller-halls query: 1 row — Beta, the hall whose 18:00 slot carries Vastra, the club’s thriller. Aurora’s two slots carry Sahib and Ravan; Beta’s late slot carries Sahib.', head: ['hall'], rows: [
    ['Beta'],
  ] },
  { kind: 'para', text: 'Seventh question: *what does each city owe, in all?* Now the shapes genuinely stack. The amounts live in fee; the cities live in member; so the pipe must join first — member join fee on the mid thread builds exactly five pairs, Ana with her 120, Bala with his 260, Cara with her 40 and her 90, Divya with her 0, and Esha building no pair at all. Then the splitter deals the five pairs by city — Pune’s pile collects Ana’s 120 and Cara’s two rows, Delhi’s pile collects Bala’s 260 alone, Nashik’s pile collects Divya’s single 0 — and sum(amount) tallies each pile. The pipe is the aggregation seat’s join-then-group machine, re-run as craft; the census that verifies it is the conservation check, and the arithmetic is one line: the three piles must rebuild the ledger’s whole sum.' },
  { kind: 'algorithm', title: 'The fees-per-city roll-up — join, then group, then sum', lines: [
    { code: 'select city, sum(amount) as city_total', note: 'one row per city, the pile’s total as evidence — the alias names it' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'five pairs form on the mid thread; Esha builds no pair and drops, as she has all chapter' },
    { code: 'group by city', note: 'the splitter deals the five pairs into three city piles' },
    { code: 'order by city;', note: 'the display sort — the roll-up reads city by city, so say so' },
  ], note: 'The result is the pinned per-city ledger: Delhi 260, Nashik 0, Pune 250. The order by is honesty about display — a grouped result has no natural row order until one is declared.' },
  { kind: 'table', caption: 'The result of the fees-per-city roll-up: 3 rows. Pune’s pile is Ana’s 120 plus Cara’s 40 and 90; Delhi’s pile is Bala’s 260 alone; Nashik’s pile is Divya’s 0 — the honest zero that says returned on time. Esha contributed no pair, so nothing of hers can be summed.', head: ['city', 'city_total'], rows: [
    ['Delhi', '260'],
    ['Nashik', '0'],
    ['Pune', '250'],
  ] },
  { kind: 'para', text: 'The conservation check is the roll-up’s audit, and it takes one line: the three piles must rebuild what the ledger held — $250 + 260 + 0 = 510$, exactly the pinned sum(amount) over fee, seat 3.3’s census. Nothing entered a pile twice: Cara’s two rows are two amounts, both collected; nothing went missing: Esha’s absence costs the piles nothing, because she carried no amount to lose. That double check — no doubling, no loss — is what the seat’s terms block called verification against the rows that built the result, and every roll-up in every paper deserves the same one-line audit before its answer is trusted.' },
  { kind: 'para', text: 'Eighth question: *what is the average city debt?* Here the craft earns its keep, because the question hides a denominator. The roll-up just produced three piles summing to 510, and the English asks for their average — the average of the group sums, $510 / 3 = 170$. The engine’s plain avg(amount) cannot do this: run over the five joined rows it divides the same 510 by 5 and answers 102 — the average fine per ROW, a different question wearing the same number. And the standard refuses the direct attempt to nest one aggregate inside another at the same select level — avg over sum has no single-pass reading. The honest form is seat 3.4’s derived table: build the roll-up in the from clause, give it a name, and average its three rows in the outer query. The derivation prices the two averages once, side by side, because the examination will offer both numbers and only the noun decides.' },
  { kind: 'derivation', title: 'The average trap, priced — two averages, one sum, two nouns', statement: 'The same 510 answers two different averages, and the denominator — five rows or three cities — decides which question is actually being answered.', steps: [
    { label: 'Read the ledger whole', formula: '\\text{sum(amount)} = 510,\\ \\ \\text{count(*)} = 5', explanation: 'the five amounts — 120, 260, 40, 90, 0 — sum to the pinned 510 over five rows: the raw material both averages are built from.' },
    { label: 'The per-row average', formula: '510 / 5 = 102', explanation: 'avg(amount) over the joined rows divides by the ROW count: this is the average fine, one value per fee row — the number seat 3.3 pinned.' },
    { label: 'The groups and their sums', formula: '\\{250,\\ 260,\\ 0\\}', explanation: 'the roll-up’s three piles — Pune’s 250, Delhi’s 260, Nashik’s 0 — are the derived table’s three rows, and 3 is the count that matters next.' },
    { label: 'The per-city average', formula: '(250 + 260 + 0) / 3 = 510 / 3 = 170', explanation: 'the outer average runs over the derived table’s rows, dividing by the GROUP count: this is the average city debt — the question the English actually asked.' },
  ], result: '102 answers average-per-row; 170 answers average-per-city; the noun in the English — fine or city — picks the denominator, and the derived table is the only honest form for the city mean.' },
  { kind: 'formula', name: 'The average of the group sums — the derived table’s job', latex: '\\text{avg-of-groups} = \\frac{\\text{sum}_1 + \\text{sum}_2 + \\cdots + \\text{sum}_k}{k} = \\frac{250 + 260 + 0}{3} = 170', note: 'k is the number of GROUPS — here the three cities. avg(amount) over the joined rows divides the same 510 by the five ROWS and answers 102, a different question with a different noun.' },
  { kind: 'algorithm', title: 'The average city debt — the roll-up averaged in a derived table', lines: [
    { code: 'select avg(city_total) as average_city_debt', note: 'the outer aggregate — one value over the derived table’s three rows' },
    { code: 'from (select city, sum(amount) as city_total', note: 'the inner query is the roll-up — the from clause wears a whole select' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'the same five pairs as before; Esha builds none' },
    { code: 'group by city) as per_city;', note: 'the derived table gets a name — three rows of (city, total) — and the outer query averages them' },
  ], note: 'The inner query produces the three piles; the outer average divides their sum, 510, by their count, 3. Two select levels, each audited alone — inner first, exactly as the two-loan walk taught.' },
  { kind: 'table', caption: 'The result of the average-city query: 1 row, 170 — 510 divided by 3 groups. The per-row decoy, 102, is what avg(amount) over the five joined rows would have answered; the noun decides.', head: ['average_city_debt'], rows: [
    ['170'],
  ] },
  { kind: 'example', title: 'Illustration 2. Walk the per-city ledger and its average trap — the roll-up, the conservation check, and the denominator that decides.', steps: [
    'Take the join: fee’s mid list reads m1, m2, m3, m3, m4 — five pairs form (Ana with 120, Bala with 260, Cara with 40 and with 90, Divya with 0) and Esha builds none.',
    'So, deal the pairs by city: Pune’s pile takes Ana’s 120 and Cara’s 40 and 90; Delhi’s pile takes Bala’s 260 alone; Nashik’s pile takes Divya’s 0 — three piles, five amounts, nothing lost and nothing doubled.',
    'Now, sum each pile: $120 + 40 + 90 = 250$ for Pune, 260 for Delhi, 0 for Nashik — the pinned ledger — and check conservation: $250 + 260 + 0 = 510$, the ledger’s whole sum.',
    'Check the average’s noun: the English says *average city debt*, so the denominator is the three cities — the derived table averages its three rows: $510 / 3 = 170$.',
    'Hence the trap priced: avg(amount) over the five joined rows divides the same 510 by 5 and answers 102 — the average per row; the question’s noun picks the denominator, and the exam offers the wrong one on purpose.',
  ], answer: 'Pune 250 · Delhi 260 · Nashik 0 — conservation holds at 510; the average city debt is 170 (510 ÷ 3), and the per-row average 102 is a different question’s answer.' },

  { kind: 'heading', text: 'The Exam Craft: The Five-Step Discipline and the Four Standing Traps' },
  { kind: 'para', text: 'Eight questions have been written, run and checked, and every one of them was answered by the same five moves — which is the point of the census: the moves are the discipline, and the discipline is what the examination actually tests. GATE CSE’s Section 9 keeps SQL query writing and nested subqueries as standing subjects, and its papers ask in exactly the two formats this seat opened with: predict the output of a given query on a given world, or find the bug in a query that almost works. Both formats are the discipline performed on someone else’s typing — predict-the-output is step five done cold, and find-the-bug is step two failing loudly in someone else’s draft. Learn the five steps as a fixed order and the formats collapse into the same skill.' },
  { kind: 'list', items: [
    '**Read the English, name the tables.** Every fact the question mentions lives somewhere — the name in member, the genre in loan, the amount in fee, the hall in screening. Naming the tables first decides everything downstream, including whether a join is forced at all.',
    '**Name the shape.** A row filter, a join with a gate, a count-per-class with a group gate, a nest, a roll-up, an average over groups — six shapes cover the census plate, and the question’s verbs (which, how many, in all, on average) point at the shape before any typing.',
    '**Write the skeleton.** The fixed clause order — select, from, where, group by, having, order by — with the clauses the shape needs and no others. The skeleton is where the timing is chosen: row tests in where, group tests in having.',
    '**Fill the predicates.** The concrete comparisons and the concrete nest — the genre gate, the equality against the frozen maximum, the correlation that touches the outer row. Each predicate gets its world values: literal strings quoted, column names plain.',
    '**Run it mentally, row by row.** The engine’s reading order — from builds the range, where keeps rows, group by piles them, having gates the piles, select projects, order by sorts — walked on the pinned world until the result is counted, not guessed. The club is small enough; always verify.',
  ] },
  { kind: 'algorithm', title: 'The skeleton every query grows from — the clauses in engine order', lines: [
    { code: 'select   …', note: 'step 3 begins here in writing, but the engine reads it last — the projection, after everything else' },
    { code: 'from     …', note: 'the range — one table, or the join that two named tables force; derived tables wear a whole select' },
    { code: 'where    …', note: 'the row gate — read once per row, before any group exists; aggregates may not appear here' },
    { code: 'group by …', note: 'the splitter — one group per distinct class value; optional, and shape-deciding' },
    { code: 'having   …', note: 'the group gate — read once per group, after the aggregates run; the only home of a group test' },
    { code: 'order by …;', note: 'the display sort — declared, because no grouped result has a natural row order' },
  ], note: 'Fixed grammar order, opposite reading order: the engine runs from → where → group by → having → select → order by. The discipline’s step five walks that reading order on real rows.' },
  { kind: 'para', text: 'The skeleton carries the timing in its bones, and timing is where the standing bugs live — which is why the four traps deserve a ladder of their own. Each trap is a clause-level confusion with a one-line escape, and each is already priced on the club in this lesson: the bag, priced at the classic-out join’s near-miss; the clause mix, priced at the multi-member cities; the average mix-up, priced at 102 against 170; the correlation direction, priced here in full. The figure below is the ladder; the table after it is the same four as a census, because a census is how this book audits everything — including its own warnings.' },
  { kind: 'figure', caption: 'The trap ladder: four rungs, one per standing find-the-bug trap — the bag (duplicates ride the default; the join answers 5 rows for 4 borrowers), the where–having mix (a group test before groups exist, refused), the average mix-up (102 = 510 ÷ 5 rows offered for the cities’ 170 = 510 ÷ 3) and the correlation direction (an inner probe judged against the whole table reads true for every member). Each rung carries its one-line escape in emerald.', svg: db37TrapLadderSvg() },
  { kind: 'para', text: 'The correlation direction deserves its full walk, because it is the subtlest rung. The exists test from seat 3.4 reads one verdict per outer row: the inner query runs once per member, and loan.mid = member.mid makes each run ask about THAT member’s loans — four members light a corridor, Esha’s stays dark, so not exists keeps her alone. Now delete the correlation — exists (select * from loan) with no matching predicate — and the inner query stops depending on the outer row: it asks one question about the whole ledger, is there any loan row at all, and the answer is yes for every member. The result flips from {Esha} to all five names, and nothing in the query text is syntactically wrong — which is exactly why the trap survives into real papers. The escape is the rule on the ladder’s fourth rung: the inner where must touch the outer row, one probe per outer row, verdicts flipping per row.' },
  { kind: 'table', caption: 'The trap census — the four standing traps as this seat priced them on the club: the bug, the club instance, and the escape, one row per rung of the ladder.', head: ['the trap', 'the bug', 'the club instance', 'the escape'], rows: [
    ['the bag', 'duplicates ride the default result', 'the join holds 5 rows for 4 borrowers — Cara twice', 'read the noun; distinct when the set is meant'],
    ['where–having', 'a group test before groups exist', 'where count(*) > 1 on member — refused', 'row tests in where, group tests in having'],
    ['average mix-up', 'avg of rows offered as avg of groups', '102 = 510 ÷ 5 rows, offered for the cities’ 510 ÷ 3 = 170', 'average the group sums in a derived table'],
    ['correlation', 'the inner probe read against the whole table', 'exists (select * from loan) — true for every member', 'the inner where must touch the outer row'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'The discipline is the answer method', text: 'On the paper, predict-the-output is step five performed on the examiner’s query: walk the reading order over the given world and count the survivors — never answer from the query’s appearance. Find-the-bug is step two plus the ladder: name the shape the question needs, then run the four trap checks — multiplicities, clause timing, the denominator, the correlation — and the bug falls out named, which is what the marks reward. The four traps are the papers’ standing distractors in five-option forms: one option per trap, plus the honest answer. Rehearse them as a fixed checklist and the options sort themselves.' },
  { kind: 'para', text: 'The craft census is nearly closed. Eight questions have been walked — four warm-ups that named shapes, four multi-relation walks that stacked them — and the discipline behind all eight is five steps and a ladder. What remains is the chapter’s own closing habit: the register re-printed whole, the doorstep named, and the examination lens drawn over the rung this seat served. The plate promised eight lines; the close keeps that promise earned, and then the quiz and exercises let you run the discipline on queries nobody has walked for you yet — which is the only rehearsal that transfers to the paper.' },
]
