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
