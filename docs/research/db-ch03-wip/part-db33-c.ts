import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Everything before this section kept one contract: one row in, one value out. The aggregate five break the contract on purpose, and the break is the whole point. avg(amount) takes the entire amount column of the fine ledger — every surviving row’s value at once — and answers with a single number for the relation. The five are named plainly: **sum** adds the column, **avg** divides it, **max** and **min** pick its extremes, **count** counts it. Each takes one argument, the column, written bare inside the parentheses — avg(amount), not avg of some row. And the kind-shift has a timing consequence that the whole family hangs on: a scalar call rides the per-row pipeline, computing as each row passes; an aggregate call cannot run until every row is present, because its answer is about all of them. Hold that timing thought — the examination’s most famous aggregate trap is exactly this boundary, and it is priced at this section’s end.' },
  { kind: 'para', text: 'The ledger the census collapses is the chapter’s own. Seat 3.2 declared fee(mid, film, amount numeric(6,2), paid_on date) and its DML walk left five rows standing: m1’s Sahib at 60, m2’s Ravan at 260, m3’s pair at 70 and 120 after the raise, and m4’s Sahib at 0. The audit habit prices every number before it is used: the 70 and 120 are seat 3.2’s own witnesses (the m3 pair walked 40→70 and 90→120); the 260 is this census’s max; the 0 is its min; and m1’s 60 is the one-step recovery from the pinned total — 510 − 260 − 70 − 120 − 0 = 60. Two witnesses ride along for free: Cara’s pair rides doubled, the loan walk’s duplication witness carried into the fine ledger, and m4’s zero rides as the honest value that says returned on time — not value missing. The paid_on column travels with the rows unpinned; today’s census prices amounts only.' },
  { kind: 'table', caption: 'The fee ledger as seat 3.3 receives it: five rows over mid, film and amount (amount numeric(6,2), seat 3.2’s declaration; paid_on rides along unpinned). Cara’s two rows are the duplication witness; Divya’s zero is the honest value that will price min.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'para', text: 'Walk the five in the order the census prices them. **sum(amount)** is the whole column added: 60 + 260 = 320, then + 70 = 390, then + 120 = 510, then + 0 = 510 — four additions, one total, 510 rupees of outstanding fines. The zero contributes nothing to the sum, and that is correct: adding no money changes no total. But notice what the sum did NOT do — it did not skip the row; it added the row’s value, and the row’s value happens to be 0. The distinction sounds pedantic until the next walker makes it sharp.' },
  { kind: 'para', text: '**count(*)** returns 5 — and the asterisk is the tell. count(*) counts rows, never looking inside them, so Divya’s zero row counts exactly as much as Bala’s 260. The treasury holds five fine records, whatever the amounts say. Its sibling count(amount) counts values: it looks inside the rows and counts the non-null amounts — over this ledger, also 5, because every row carries an amount. The two walkers agree today and will part ways the day a null arrives — the trap priced a few paragraphs on. For now, hold the pairing: count(*) asks how many rows; count(amount) asks how many amounts. They are different questions that happen to share an answer on a clean ledger.' },
  { kind: 'para', text: '**avg(amount)** is the column’s center of mass: sum over count, 510 ÷ 5 = 102 — exact, no rounding needed, which is why the pinned census can state it flat. The treasurer’s whole report is this one number: the club’s fines average 102 rupees. And the census’s calls compose when the world is less kind: a future ledger whose mean lands on 102.6 meets round from the math family, and the displayed answer is 103 — the toolbox assembling itself, exactly as Illustration 1 promised.' },
  { kind: 'para', text: '**max(amount)** and **min(amount)** pick the extremes: 260 and 0. The max is Bala’s Ravan row — the club’s most expensive fine, the number seat 3.4’s ground already knows. The min is Divya’s Sahib row, and here is the value-versus-void honesty the family turns on: 0 is a VALUE — returned on time, nothing due — sitting in a real row, and min reads the column’s smallest value, which is 0. A null would be treated differently: not as 0, not as a value at all, but as something to skip. min returning 0 says the club’s cheapest fine is free; min skipping nulls says an unpriced fine is invisible to the question. Two different silences, and only one of them is a zero.' },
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
  { kind: 'para', text: 'The sixth walker is where chapter 2 returns. count(distinct mid) reads the ledger’s mid column — m1, m2, m3, m3, m4 — collapses the duplicates first, and counts what survives: 4. Cara’s pair counts once. The collapse is an old friend wearing new syntax: chapter 2’s projection collapsed five city values to three, seat 3.1’s distinct clause collapsed the city column in a query, and now the same set law runs INSIDE the aggregate’s parentheses — the word distinct sits between count and its argument, and the engine deduplicates before counting. The mirror call, count(mid) without the distinct, is the bag count: 5, one per row. Five against four — the bag and the set, one call apart, and the ledger holds both answers because both are honest about what they counted.' },
  { kind: 'heading', text: 'The Retention Honesty: Bag Operators Keep Duplicates' },
  { kind: 'para', text: 'Now the census closes on its deepest law, and the club will pay for it. Chapter 2 proved a relation is a set — no duplicates — and seat 3.1 priced the set law at select distinct. But the fee ledger quietly broke the set law already: fee declares no primary key, and Cara’s two rows ride doubled. The aggregate five read the relation as it IS — duplicates and all — because they are bag operators, multiset arithmetic, the textbook’s standing warning being that one duplicated salary row inflates a payroll total without anyone noticing. Watch it happen on the club: the clerk’s terminal adds a sixth row — another Sahib fine for m1, priced 120, a fine the ledger’s shape was never too proud to hold. Nothing refuses it. Nothing collapses it. The bag simply grows by one row.' },
  { kind: 'para', text: 'Re-run the census over the bag of six and watch each walker move or hold. The sum adds the new 120: 510 becomes 630. The count adds the row: 5 becomes 6. The average divides the new sum by the new count: 630 ÷ 6 = 105 — and the average has MOVED, 102 → 105, without a single existing row changing. That is the retention honesty in one sentence: nothing about avg ignores duplicates; the duplicate is a row like any other row, and the average answers average-over-rows. The extremes hold — max stays 260, since 120 does not pass it; min stays 0, since the zero row survives. And count(distinct mid) stays 4, because the new row repeats m1: the set law still collapses what the bag law kept. One arrival, six walkers, three moved and three held — the full census is the instrument that sees exactly which is which.' },
  { kind: 'para', text: 'The set route is the honest reply, and it lives inside the same parentheses. sum(distinct amount) over the six-row bag collapses the duplicate 120 before adding — the distinct amounts are 0, 60, 70, 120 and 260 — and returns 510, against the bag’s 630. The bag and the set diverge by exactly the duplicated 120, no more and no less, and the query writer chooses which question to ask: sum(amount) answers what the ledger holds, sum(distinct amount) answers what the ledger’s distinct fines add to. The same choice applies to avg(distinct amount) — named and left to the exercises — and to the moral the exam prices: an aggregate is honest about the bag it was given, so the caller must be honest about which bag to give it. If you mean average-over-discs, the tool is distinct — or seat 3.4’s grouping engine, which slices before it aggregates.' },
  { kind: 'para', text: 'The last trap is the null one, promised since the date family closed. The aggregates skip nulls: sum, avg, max and min never see them, and the value-counts count only non-null values — while count(*) alone counts rows blind. On the pinned ledger nothing moves, because the ledger carries no null; run the hypothetical and the split appears: one fee row holding amount null leaves count(*) at 5, count(amount) at 4, and sum(amount) at 510 — the total unchanged, because a missing value contributes no money. The same skip drives avg’s denominator — it divides by the non-null count, not by 5 — and max and min ignore the void, so the extremes stay 260 and 0. Two boundary laws complete the trap: count over an empty or all-null column returns 0 — the only walker with a number for nothing — while sum, avg, max and min return null over nothing, there being nothing to price. The display guard is coalesce, the standard’s first-non-null call: coalesce(amount, 0) in the select list shows the missing fine as 0, and the SQL ground’s own pattern — a sum wrapped in coalesce against a null-day — is exactly that guard at work.' },
  { kind: 'callout', tone: 'exam', title: 'The aggregate trap trio, priced on the club', text: 'First, distinct inside: count(distinct mid) = 4 against count(mid) = 5 — Cara’s pair collapses only when the word distinct sits inside the parentheses. Second, nulls skipped: one null amount leaves count(*) at 5, count(amount) at 4 and sum at 510 — count(*) never skips, the value-counts and the arithmetic walkers always do, and an all-null column returns 0 for count but null for sum. Third, the timing refusal: select film from fee where amount > avg(amount) is refused — where runs per row, avg needs all rows — and the honest routes are the subquery form seat 3.4 opens (amount > (select avg(amount) from fee)) or the having clause, which filters after the aggregates run. GATE Section 9 and UGC NET Unit 4 ask all three as standing lines.' },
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
            'Take the calls one at a time, each its own one-line audit — the family is scalar, so no row order matters and every result stands alone.',
            'So, the magnitude and the snap: abs(-40) = 40, the sign was direction; round(102.6) = 103, since 0.6 past the integer rounds up.',
            'Now, the pair and the remainder: ceil(2.1) = 3 — never looking down; floor(2.9) = 2 — never looking up; mod(7, 2) = 1, since 7 = 3 × 2 + 1.',
            'Check the ladder: power(2, 10) climbs 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$.',
            'Hence the what-if column: over 60, 260, 70, 120, 0 the computed amount + 30 reads 90, 290, 100, 150, 30 — computed per row, nothing stored, seat 3.2’s update never re-run.',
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
            'Take the literals: three March dates of the declared year 2026 — the pair’s 2026-03-02, Bala’s Ravan 2026-03-05, the return wave 2026-03-12.',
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
            'Take the column as a bag: five amounts — 60, 260, 70, 120, 0 — read row by row in the ledger’s walk order.',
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
