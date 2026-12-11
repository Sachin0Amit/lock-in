import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The date family opens with a declaration rather than a call. Chapter 2’s printed ledger wrote the dues as bare tokens — 03-02, 05-02, 12-02 — shorthand good enough for a table on paper, and silent about the one thing a date cannot go without: the year. Seat 3.2 declared better. The loan table’s fourth column is due date — a true date type, the type census’s own — and a date column demands a calendar. The club’s is now declared: the year is 2026, and with it the dues fix as full dates. The 03-02 pair is due 2026-03-02, the second of March; Bala’s Ravan is due 2026-03-05; the 03-12 pair is due 2026-03-12, and the treasurer’s wall calendar finally agrees with the ledger. From here to the chapter’s end, the club year is 2026 and every date in the ledger is a March date of that year. The tokens never changed their numbers; the declaration gave them the year they never carried, and the functions below read the full value, never the shorthand.' },
  { kind: 'para', text: 'Here is the type honesty the family rests on. A date prints as 2026-03-02 — ISO order, year first, zero-padded — but the print is not the value: the engine stores a date as a date, and the family reads the value, not the string. The extractors prove it. year(‘2026-03-02’) returns 2026, month(‘2026-03-02’) returns 3, day(‘2026-03-02’) returns 2 — three calls, one date, three parts, each part a number. The number honesty matters: month returns 3, not the string ‘03’, and a number is arithmetic-legal where a string is not — the treasurer’s monthly digest can compute on month directly, and the year-end report can compare years with = rather than with string surgery. Extraction is the family’s first habit: a date is one stored value, and the parts are readings of it.' },
  { kind: 'para', text: 'Where the family appears in queries, it appears in the same slots every other value does. The where clause compares dates to literals: where due = ‘2026-03-02’ over loan returns exactly the two rows of the pair — Sahib for Ana, Vastra for Cara — the same walk seat 3.1 priced with city literals, now carrying a date in the predicate slot. order by due arranges the ledger chronologically, earliest first. And the extractors step inside predicates: where year(due) = 2026 is a clause every ledger row survives today — all five dues live in the declared year — and it becomes a real slice the day the club holds a second year, which seat 3.4’s grouping engine will price properly. The habit to keep: compare and compute with the functions and the literals; never compare a date to a hand-torn string.' },
  { kind: 'para', text: 'Now the family’s headline call, **datediff** — the day gap: datediff(later, earlier) returns the number of days from the earlier date to the later. The first walk is the club’s own: datediff(‘2026-03-05’, ‘2026-03-02’) returns 3 — Bala’s Ravan is due 3 days after the 03-02 pair. Walk it on the calendar: the 2nd, then the 3rd, then the 4th, then the 5th — three day-steps, and inside one month the count is simply the difference of the day numbers, 5 − 2 = 3. The club’s daily use is exactly this shape, run on the fine ledger: fee declares paid_on date, seat 3.2’s column for the day a fine was settled, so days-between-settlement-and-due is datediff(paid_on, due) — the late-fee arithmetic in one call.' },
  { kind: 'para', text: 'The second walk doubles the span: datediff(‘2026-03-12’, ‘2026-03-02’) returns 10 — the 03-12 pair, the return wave, lands ten days after the 03-02 pair. Same month, same subtraction: 12 − 2 = 10, no calendar trap in the way. And with two walks priced, the call’s sharpest honesty can be said: the argument order is the caller’s burden. datediff(later, earlier) is positive; swap the arguments and the sign flips — datediff(‘2026-03-02’, ‘2026-03-05’) returns −3, the same three days priced in the losing direction. The engine does not normalize the order, does not take an absolute value, does not guess. It subtracts the second argument from the first, and hands you the signed result. Of everything in this family, that is the examination trap: the question swaps the arguments and waits to see who was watching.' },
  { kind: 'para', text: 'Both walks stayed inside March, which hid the hard part: month lengths differ. March carries 31 days, February 2026 carries 28 — 2026 is not a leap year, since it is not divisible by 4 — and a datediff that crosses a month boundary counts the days the calendar actually has, not a flat thirty. That is the call’s quiet virtue: the function owns the calendar so the query does not have to. The same honesty cuts the other way: a month later is not 30 days later, and no query should pretend it is — the engines that offer month-arithmetic do it in the calendar’s own units. Inside the club’s March, the walks above never meet the boundary; the audit habit simply notes that they did not need to.' },
  { kind: 'para', text: 'Display is the family’s last worked call, and the one where the dialects diverge most loudly. date_format(‘2026-03-02’, ‘%d/%m’) returns ‘02/03’ — and the second argument is a format code string, walked piece by piece: %d reads the two-digit day, 02; %m reads the two-digit month, 03; and the slashes ride through literally, punctuation the call copies as it finds it. The club’s reading is chapter 1’s independence echo in miniature: storage keeps the ISO year-first value, the member app and the wall calendar want 02/03, day-first and local, and the conversion happens at display time — a call in the select list, never a rewrite of the stored value. %Y would read the four-digit year, 2026; the code list runs long and the manual owns it. The divergence: MySQL speaks date_format with these % codes; Oracle and PostgreSQL answer with to_char; SQL Server with convert. Same job, different voices — cite the named dialect’s manual and move on.' },
  { kind: 'para', text: 'The clock functions close the family, and they close it by refusing the census’s own terms. curdate() returns today’s date as the machine’s clock reads it; now() returns the date and the time. Both are named here and deliberately not walked with a pinned result, because the clock answers with the machine’s today — different the day you read this than the day it was written, and wrong tomorrow if printed today. That is why every worked example in this lesson runs on literal date constants: ‘2026-03-02’ is a pin, and curdate() never can be. The club’s reading: the nightly job that stamps a settlement into paid_on reaches for curdate(), because its whole job is the machine’s today; the audit that replays this lesson reaches for literals, because its whole job is reproducibility. Know which job you are doing, and the choice makes itself.' },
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
  { kind: 'figure', caption: 'The club’s March 2026 due line: the axis numbered 1 through 12 with the pinned dues marked — the 03-02 pair (Sahib for m1 Ana, Vastra for m3 Cara), Bala’s Ravan on 03-05, and the 03-12 pair (Ravan for m3 Cara, Sahib for m4 Divya). Below the axis, the two datediff spans: 3 days from the pair to the 03-05 due in emerald, and 10 days from the pair to the 03-12 return wave in violet.', svg: db33DateLineSvg() },
  { kind: 'example', title: 'Illustration 2. Walk the date line — extract the parts, price both day gaps, mirror the order, and dress the date for display', steps: [
    '**Take** the declared calendar: the club year is 2026 and the dues are the 2nd, the 5th and the 12th of March — 2026-03-02 for the pair, 2026-03-05 for Bala’s Ravan, 2026-03-12 for the return wave. Three literals, one month, everything pinned.',
    '**So,** the extractors first: year(‘2026-03-02’) = 2026, month(‘2026-03-02’) = 3, day(‘2026-03-02’) = 2 — the full date read part by part, numbers back, each one arithmetic-legal.',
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
  { kind: 'para', text: 'One more honesty belongs to the date family, and it quietly sets up the census’s close: what a scalar call does with a missing value. The fee ledger’s paid_on waits empty on every unsettled fine — the null seat 3.2 named — and datediff(null, due) returns null, not a number, not zero: the null flows through a scalar call and comes out null. That is the standard behavior and the named dialect agrees, and it is exactly the right instinct to carry into the last family — because the aggregate five face the same question with higher stakes. When a whole column carries a null, does the average absorb it, skip it, or collapse? The scalar answer — propagate — turns out not to be the aggregate answer, and the difference is one of the exam’s standing traps. The ledger is waiting: five rows, amounts 60, 260, 70, 120 and 0. Time to collapse the column.' },
]
