import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Seat 3.3 closed with the aggregate five — average 102, sum 510, maximum 260, minimum 0, count 5 — computed over the club’s whole fines ledger in one gulp. Each of those five is a **scalar aggregate**: a function that reads an entire column of values and collapses it to a single number, so the result set of such a query is one row, no matter how many rows fed it. That one-row shape is exactly right for some questions — how much does the club owe in total — and exactly wrong for others. The treasurer does not want to know that the club owes 510 in all; she wants to know what each city owes, how many members each city has, which cities carry two or more members. Every one of those questions shares a shape: not one number over the whole table, but one number **per class of rows**. This seat is about the machine that produces such numbers.' },
  { kind: 'para', text: 'The machine is the **grouping** engine. Where seat 3.3’s aggregates read the whole relation as one pile, grouping first **partitions** the rows into classes — groups — such that every row lands in exactly one class, and only then lets an aggregate run, once per class. Split first, tally second: the discipline is worth naming now, because every error this seat will price is some corruption of it. The aggregate five you already own are the tallies; grouping is the new hand that deals the piles. Nothing else about the aggregates changes — average still divides a sum by a count, maximum still scans — it is just that the scan now stops at each pile’s edge instead of running to the table’s end.' },
  { kind: 'para', text: 'Place the seat in the chapter’s arc. Chapter 2 proved the relational algebra as mathematics — selection σ, projection π, the set operations, the cartesian product, the natural join, renaming and assignment — and this chapter has been teaching the same operations as SQL, the algebra’s industrial voice: seat 3.1 declared the club’s tables, seat 3.2 moved rows with insert, update and delete, seat 3.3 built the function vocabulary and the scalar aggregates. The standing mirrors hold throughout: where is σ, select is π, the from-clause join is ⋈. What this seat adds is the one power the five algebra operators of chapter 2 do not have: **aggregation computes new values from column values** — σ and π only choose and reshape whole rows, and neither can halve a number — and then the seat adds SQL’s most distinctive syntactic act, the **nested subquery**, a complete select statement living inside another. Together they form the exam ground this chapter exists to serve.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE CSE Section 9 + UGC NET Unit 4 lens', text: 'The GATE CSE Section 9 database line and UGC NET’s Unit 4 both name **SQL query writing** and **nested subqueries** as standing topics — this lesson serves both halves directly. The group-by/having machinery is the workhorse: expect a query, five options and a where-versus-having trap. The nest is the tiebreaker: expect in against not in, exists against not exists, and a scalar subquery whose inner value must be computed before the outer predicate can even be read. The quiz and the exercises at the seat’s end dress exactly these shapes, with the pinned film-club world as the fixture.' },
  { kind: 'terms', items: [
    { term: 'aggregate function', def: 'a function that reads a collection of column values and returns one value — the club’s five: count, sum, avg, max, min. Seat 3.3 pinned them over the whole ledger; this seat runs them per group.' },
    { term: 'grouping', def: 'partitioning a relation’s rows into classes (groups) so that every row lands in exactly one class, before any aggregate is computed — SQL spells the splitter group by.' },
    { term: 'group', def: 'one class of the partition: all the rows sharing one value of the grouping column. member grouped by city today holds three groups — Pune, Delhi, Nashik.' },
    { term: 'group by clause', def: 'the select-statement clause naming the splitting column(s): select city, count(*) from member group by city. Every column in the select list must then be grouped or aggregated.' },
    { term: 'group-then-count discipline', def: 'the evaluation order this seat enforces: split the rows into groups first, compute each aggregate within its group second — never the reverse. The counters must sum back to the row count that entered the splitter.' },
  ] },
  { kind: 'para', text: 'Restate the world, because every number this seat prints is one of its tuples or one step from them. The film club stands in its year 2026. The roster member holds five tuples over mid, name and city: m1 Ana of Pune, m2 Bala of Delhi, m3 Cara of Pune, m4 Divya of Nashik, m5 Esha of Delhi. The lending ledger loan holds five tuples over mid, film, genre and due: Ana has Sahib out (classic, due 2026-03-02), Bala has Ravan (drama, 2026-03-05), Cara has Vastra (thriller, 2026-03-02) and Ravan (drama, 2026-03-12) — the doubling witness — and Divya has Sahib (classic, 2026-03-12). The fines ledger fee, standing since this chapter’s declaration seat, holds five tuples over mid, film and amount: Sahib fined Ana 120, Ravan fined Bala 260, Cara owes 40 for Vastra and 90 for Ravan, and Divya’s Sahib row sits at 0. Esha appears in fee nowhere at all — the same drop-out witness the natural join priced in chapter 2.' },

  { kind: 'heading', text: 'GROUP BY: Split the Rows, Then Tally Each Pile' },
  { kind: 'para', text: 'The syntax is one clause. Writing group by city after the from-clause tells the engine: read the rows that survive the where-clause (here, all five), and deal them into piles by the value of city — one pile per distinct value. The aggregates in the select list then compute **per pile**, and the result carries one row per pile. The query below is the seat’s first pinned witness: the head-count of the club, city by city.' },
  { kind: 'algorithm', title: 'The first grouping query — the member head-count per city', lines: [
    { code: 'select city, count(*)', note: 'the select list: the grouping column, and an aggregate to tally each pile' },
    { code: 'from member', note: 'the whole roster enters the splitter — no where-clause filters anything today' },
    { code: 'group by city;', note: 'the splitter: three distinct city values, so three piles form, so three result rows come out' },
  ], note: 'Read the result shape before the numbers: one row per group, and nothing else. count(*) counts the rows inside each pile.' },
  { kind: 'table', caption: 'The result: three groups, three rows — one per distinct city value (the engine’s row order without an order by clause is not guaranteed; this is the logical result).', head: ['city', 'count(*)'], rows: [
    ['Pune', '2'],
    ['Delhi', '2'],
    ['Nashik', '1'],
  ] },
  { kind: 'para', text: 'Read the tally the way the engine reads it. The splitter meets the five city values Pune, Delhi, Pune, Nashik, Delhi in scan order; the distinct values — Pune, Delhi, Nashik — name the piles; Ana and Cara land in Pune’s pile, Bala and Esha in Delhi’s, Divya in Nashik’s alone. Then count(*) runs three times, once per pile, and each run emits one row. The star in count(*) is the idiom for **count the rows of the group** — it never looks inside any column. Its siblings from seat 3.3 all inherit the per-group reading: sum(amount) would add the amounts within each pile, and count(distinct mid) would count distinct mid values per pile — the collapse that let seat 3.3 report 4 distinct mids over fee’s 5 rows, because Cara’s two fee rows share one mid.' },
  { kind: 'callout', tone: 'warn', title: 'The mixed-column rule — the first grouping error everyone commits', text: 'The moment group by names a column, every other select-list column must be either named in the group by or wrapped in an aggregate. select name, count(*) from member group by city is rejected: within Pune’s pile, name varies — Ana and Cara — so no single name can label the pile’s row. The engine refuses rather than guess. The legal spellings are select city, count(*) (city is grouped) or select name, count(*) over the whole table with no group by at all (the whole table is then one pile, and the result is one row).' },
  { kind: 'para', text: 'The discipline is group-then-count, never count-then-group, and the difference is not pedantry — it is the evaluation order itself. A grouped query runs from the inside out: the from-clause builds the input relation; a where-clause, if present, filters **rows** before any pile exists; group by then partitions the survivors; the aggregates collapse each pile to one row. An aggregate computed before the split has nothing to be per-group of — that is the whole trap. And the discipline hands you a free audit, which this seat will use every time: **conservation**. The counters must sum back to the cardinality that entered the splitter — $2 + 2 + 1 = 5$, and 5 is exactly member’s row count. A grouped answer that fails the sum-back test is not a subtlety; it is a wrong answer.' },
  { kind: 'example', title: 'Illustration 1. Walk the grouping engine on member, pile by pile', steps: [
    'Take the splitter’s input first: all five member rows, since no where-clause stands between from and group by — the piles must be built from the full roster of 5.',
    'So, read each row’s city value in scan order and deal it to its pile: Ana’s Pune opens pile Pune, Bala’s Delhi opens pile Delhi, Cara’s Pune joins Ana, Divya’s Nashik opens pile Nashik, Esha’s Delhi joins Bala.',
    'Now, count each pile with count(*): Pune holds Ana and Cara — 2; Delhi holds Bala and Esha — 2; Nashik holds Divya alone — 1.',
    'Check conservation: $2 + 2 + 1 = 5$, which is exactly the cardinality that entered the splitter — no row was lost or counted twice, so the tally is honest.',
    'Hence the pinned answer: Pune 2, Delhi 2, Nashik 1 — and note what would happen if the club had no Nashik member at all: no pile, no row — grouping reports only the classes that exist, never a polite zero for the absent ones.',
  ], answer: 'city → count(*): Pune 2, Delhi 2, Nashik 1 — three rows, one per existing group, conserving the 5 input rows.' },
  { kind: 'figure', caption: 'The grouping engine: member’s five rows fan into three city piles — Pune (Ana, Cara), Delhi (Bala, Esha), Nashik (Divya) — each pile carrying its count(*) counter. The counters sum back to the cardinality: 2 + 2 + 1 = 5.', svg: db34GroupingEngineSvg() },
  { kind: 'para', text: 'Counting rows is the gentlest aggregate; the treasurer’s real question needs the fines ledger. What does each city **owe**? The amounts live in fee, but the cities live in member — no single relation holds both, so the pipe must join first and group second. The join member join fee on member.mid = fee.mid builds exactly five pairs, the same shape as chapter 2’s natural join census: Ana with her 120, Bala with his 260, Cara twice — her 40 and her 90 — and Divya with her 0. Esha’s row builds no pair and drops out — the drop-out witness priced in chapter 2’s algebra, priced again wherever a join meets a loanless or feeless member.' },
  { kind: 'para', text: 'Then the splitter deals the five pairs by city, and sum(amount) tallies each pile. Pune’s pile holds Ana’s 120 plus Cara’s 40 and Cara’s 90; Delhi’s pile holds Bala’s 260 alone — Esha contributed no pair, so nothing of hers can be summed; Nashik’s pile holds Divya’s single 0. The result is the seat’s second pinned witness, and it is worth pre-reading the numbers before the query runs: Pune 250, Delhi 260, Nashik 0.' },
  { kind: 'algorithm', title: 'Fees per city — the join-then-group pipe', lines: [
    { code: 'select city, sum(amount)', note: 'the tally: sum runs per pile, not per table — the grouping reading of seat 3.3’s scalar sum' },
    { code: 'from member join fee on member.mid = fee.mid', note: 'the join builds the pairs first: five pairs, Esha’s row dropping for want of a fee row' },
    { code: 'group by city;', note: 'the splitter deals the five pairs by city: Pune 3 pairs, Delhi 1, Nashik 1' },
  ], note: 'The pipe has two stages in one statement: ⋈ builds pairs, group by piles them, sum(amount) collapses each pile. Order is load-bearing: join first, group second.' },
  { kind: 'table', caption: 'The result: the per-city debt — Pune 250 from Ana’s 120 plus Cara’s 40 and 90; Delhi 260 from Bala alone; Nashik 0 from Divya’s single zero row.', head: ['city', 'sum(amount)'], rows: [
    ['Pune', '250'],
    ['Delhi', '260'],
    ['Nashik', '0'],
  ] },
  { kind: 'para', text: 'Two absences hide in that little table, and they are **different facts** that look identical until you read the pipe. Nashik’s 0 is a **group that sums to zero**: Divya has a fee row — it exists, it joined — and its amount happens to be 0, so her pile is real and its tally is honestly 0. Esha has **no row at all** in the answer: no fee row means no pair, no pair means no pile, no pile means no result row — her name is not present with a zero; it is absent, full stop. Engines do not manufacture empty groups for members who built no pairs. When the seat’s final third reaches not exists, you will meet the spelling that finds Esha without asking any join to carry her.' },
  { kind: 'para', text: 'Conservation prices the pipe, as it priced the head-count. The three piles sum to $250 + 260 + 0 = 510$ — exactly the ledger’s whole sum, seat 3.3’s pinned sum(amount) over fee. The join lost Esha’s nothing, and nothing else: every amount that entered a pair entered a pile. But notice the question this pipe still cannot answer: what is the **average of the per-city debts** — one number summarizing the three piles? The pipe produces the piles; averaging the piles is an aggregate **over an aggregate**, and no single select level can write it honestly. The standard refuses to nest one aggregate function inside another at the same level — avg over sum has no single-pass reading. The escape is the seat’s final-third machine, the subquery in the from-clause; the number itself is already pinned: $510/3 = 170$. Hold the question; the answer arrives on schedule.' },

  { kind: 'heading', text: 'HAVING: the Gate That Filters Groups' },
  { kind: 'para', text: 'One more question finishes the grouping engine: which cities have **two or more members**? The head-count query already computes the numbers — Pune 2, Delhi 2, Nashik 1 — so the task is to keep some piles and refuse others. No where-clause can do it, and the reason is the pipeline: where filters **rows before the splitter runs**, and before the splitter runs, the count of any city does not exist — a row knows only its own values. SQL’s answer is a second filter that runs **after** the split: the having clause. A having-clause predicate is evaluated **per group**, and it is the one place outside the select list where an aggregate may be spoken — count(*), sum(amount), any of the five — because by the time having runs, each group’s aggregates are computed facts.' },
  { kind: 'algorithm', title: 'The having gate — cities with at least two members', lines: [
    { code: 'select city, count(*)', note: 'the same select list as the head-count query — city grouped, count(*) aggregated' },
    { code: 'from member', note: 'all five rows enter the splitter' },
    { code: 'group by city', note: 'three piles form: Pune 2, Delhi 2, Nashik 1 — exactly as Illustration 1 walked them' },
    { code: 'having count(*) >= 2;', note: 'the gate: each pile’s counter is tested — two piles pass, one is refused' },
  ], note: 'The gate speaks an aggregate that never appears in the select list — legal, and the standard idiom: having tests any per-group fact, listed or not.' },
  { kind: 'table', caption: 'The result: the piles whose count reaches 2 — Nashik’s pile of 1 is refused at the gate. Refusal is filtering, not error: the query ran to completion over all three groups.', head: ['city', 'count(*)'], rows: [
    ['Pune', '2'],
    ['Delhi', '2'],
  ] },
  { kind: 'para', text: 'Now the census that the exam papers mine year after year: **where filters rows before grouping; having filters groups after**. Each clause sees a different world. The where-clause world is the raw pair — one row, its column values, no aggregates in sight; a where-clause naming count(*) is not merely wrong, it is meaningless, because at row-filter time no count exists. The having-clause world is a whole pile — its grouping column’s value and every aggregate computed over it; a having-clause naming a plain unaggregated column is suspect, because the column must be constant within the pile (in practice: it must be the grouping column). The standing trap writes one clause in the other’s costume — filter count(*) >= 2 into where, and the engine rejects it; park city = ‘Pune’ in having, and most engines accept it only because Pune’s value happens to be constant per pile, at the cost of filtering rows with a group tool. The honest spellings: row tests in where, group tests in having.' },
  { kind: 'derivation', title: 'The life of a grouped query — the six-stage pipeline', statement: 'A grouped select is read by the engine in one fixed order, and every trap this seat prices is a claim about who sees what at which stage. Name the stages once, in order, and the where-versus-having census stops being memorization and becomes geography.', steps: [
    { label: 'from', explanation: 'build the input relation — a single table, or the join’s pairs when two tables meet (chapter 2’s × and ⋈ now wearing syntax). For the fees-per-city pipe this stage produces exactly five pairs.' },
    { label: 'where', explanation: 'filter rows: each surviving row still knows only its own column values. No aggregate may appear here — no count exists yet, and that absence is the whole where-versus-having census.' },
    { label: 'group by', explanation: 'partition the surviving rows into piles, one per distinct value of the grouping column. Conservation is born here: the piles’ rows still sum to the stage’s input.' },
    { label: 'having', explanation: 'filter groups: each pile presents its grouping value and its aggregates, and the gate keeps or refuses the pile. Nashik’s 1 dies here, not in where.' },
    { label: 'select', explanation: 'project each surviving pile to one result row — the grouping column(s) plus the listed aggregates. Every select-list column must be grouped or aggregated, or this stage has nothing constant to print.' },
    { label: 'order by', explanation: 'sort the result rows for presentation. The engine’s output order without this stage is not guaranteed — the honest tables of this lesson list the logical result, order left to a written order by.' },
  ], result: 'from → where → group by → having → select → order by — the reading order, and the memory line: where sees rows, having sees groups.' },
  { kind: 'para', text: 'The engine is complete, and the census gives you a checking habit that costs one line: when a grouped answer surprises you, ask which stage it came from — a wrong row count is a from-or-where problem, a missing group is a having problem, a rejected query is usually the mixed-column rule at the select stage. The third that follows adds the machine this chapter is named for on the exam line: the nested subquery, a whole select living inside another’s predicate — where the grouping engine’s outputs become other queries’ inputs, and the algebra’s two-step walks fold into one statement.' },
]
