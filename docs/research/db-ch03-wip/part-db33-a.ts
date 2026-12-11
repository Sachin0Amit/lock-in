import type { Block } from '../../../src/data/library/types'

// part-db33-a.ts — CS RUN 55, seat 3.3 'The Function Census: Math, Text, Date,
// Aggregates', first third: the opening (SQL grows a toolbox; the four-family
// census declared; MySQL 8 the named dialect with the reference manual cited;
// the scalar/aggregate kind-shift previewed) and the first two families — the
// math family (ABS, ROUND, the CEIL/FLOOR pair, MOD, POWER, and arithmetic in
// select expressions priced on the fine ledger) and the text family (CONCAT,
// UPPER/LOWER, LENGTH, SUBSTRING, REPLACE, TRIM, with the like echo from seat
// 3.1) — closing with Illustration 1, which prices both families in one walk.
// Registry: the builder db33FunctionShelfSvg is defined here and used by this
// file's figure only. Ground: cs-db-sks7e-ch3 + cs-db-mysql-ref + cs-db-gate-s9.
// Study-never-reproduce absolute: every call, result and walk below is OUR OWN,
// priced on the film club (member, loan, fee — seat 3.1 and 3.2's world).

function db33FunctionShelfSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720

  const shelf = (
    y0: number,
    barColor: string,
    family: string,
    tag: string,
    call: string,
    arrow: string,
    result: string,
    note: string,
  ): string =>
    `<rect x="16" y="${y0}" width="688" height="26" rx="6" fill="${barColor}"/>` +
    `<text x="30" y="${y0 + 17.5}" font-family="${font}" font-size="13" font-weight="600" fill="#ffffff">${family}</text>` +
    `<text x="690" y="${y0 + 17.5}" text-anchor="end" font-family="${font}" font-size="12" fill="#ffffff">${tag}</text>` +
    `<text x="30" y="${y0 + 50}" font-family="${font}" font-size="12.5">` +
    `<tspan fill="#334155">${call}</tspan>` +
    `<tspan fill="#059669" font-weight="600"> ${arrow} </tspan>` +
    `<tspan fill="#1e293b" font-weight="600">${result}</tspan>` +
    `<tspan fill="#64748b"> — ${note}</tspan>` +
    `</text>` +
    `<line x1="16" y1="${y0 + 62}" x2="704" y2="${y0 + 62}" stroke="#94a3b8" stroke-width="1" stroke-opacity="0.6"/>`

  return (
    `<svg viewBox="0 0 ${W} 372" role="img" aria-label="The function shelf: the four families of this lesson as four labelled shelves, each carrying one pinned worked example. Shelf one, the math family — magnitude, rounding, remainder, power, 6 calls walked — with abs of minus 40 returning 40, the waived fine's magnitude. Shelf two, the text family — assembly, case, length, slice, swap, trim, 7 calls walked — with concat of 'Sahib' and ' disc' returning 'Sahib disc', the display label assembled. Shelf three, the date family — extractors, day gaps, display code, 5 calls plus the clock named — with datediff of 2026-03-12 and 2026-03-02 returning 10, the return wave ten days on. Shelf four, in violet because these five are different in kind — the column collapses to one value, 5 walkers plus distinct — with avg of amount returning 102 over the ledger's five rows. Footer: every call takes arguments in parentheses and returns one value.">` +
    shelf(16, '#2563eb', 'THE MATH FAMILY — magnitude · rounding · remainder · power', '6 calls walked',
      'abs(-40)', '→', '40', 'the waived fine’s magnitude') +
    shelf(100, '#2563eb', 'THE TEXT FAMILY — assembly · case · length · slice · swap · trim', '7 calls walked',
      "concat('Sahib', ' disc')", '→', "'Sahib disc'", 'the display label assembled') +
    shelf(184, '#2563eb', 'THE DATE FAMILY — extractors · day gaps · display code', '5 calls + the clock named',
      "datediff('2026-03-12', '2026-03-02')", '→', '10', 'the return wave, ten days on') +
    shelf(268, '#7c3aed', 'THE AGGREGATE FIVE — the column collapses to one value', '5 walkers + distinct',
      'avg(amount)', '→', '102', 'over the ledger’s five rows') +
    `<text x="360" y="352" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">every call: arguments in parentheses, one value back — the census below prices each family on the club’s own values</text>` +
    `</svg>`
  )
}

export const blocks33a: Block[] = [
  { kind: 'heading', text: 'The Language Grows a Toolbox' },
  { kind: 'para', text: 'Two seats have taught SQL’s grammar. Seat 3.1 taught the query clauses — select, from, where, like, distinct, order by, and the set operations — and seat 3.2 taught the statements that declare and move — create table, insert, update, delete, alter, drop. But look closely at what the grammar moves: values. A fine to round to a whole rupee, a name to assemble for a display label, a gap of days to price between two dues, a column of amounts to total. The grammar moves values; by itself it does not transform them. For that, SQL — like every serious language — ships a toolbox: named operations that take arguments, compute, and hand back a value, callable anywhere an expression slot opens. This lesson opens the toolbox and walks its census.' },
  { kind: 'para', text: 'The census runs in four families, and the film club will price every one of them on its own values. The **math family** repairs and rounds numbers: abs strips a sign, round snaps a fraction to the nearest whole, ceil and floor choose sides, mod prices remainders, power raises. The **text family** shapes strings: concat assembles, upper and lower fold case, length counts, substring slices, replace swaps, trim strips padding. The **date family** reads the calendar: year, month and day extract a date’s parts, datediff measures the gap between two dates, date_format dresses a date for display — and with this family the club’s year 2026 finally gets declared. The **aggregate five** — avg, min, max, sum, count — are different in kind, and the difference is worth stating now: the first three families eat one row’s value and return one value, while the aggregates eat a whole column and return a single value for the relation. They are the bridge to seat 3.4’s grouping engine, and the census ends on them.' },
  { kind: 'callout', tone: 'definition', title: 'A function, priced once', text: 'A **function** is a named operation: arguments in, one value back, and the same input always yielding the same output — the purity that makes this whole census auditable by hand. A **scalar function** prices per row: feed it one row’s value, get one value back. An **aggregate function** prices per column: feed it every row’s value in a column, get one value back for the relation. Everything else in this lesson is that shape walked, family by family, on the club.' },
  { kind: 'para', text: 'Name the dialect honestly before the first call. The club’s engine speaks **MySQL 8**, and this seat’s web register is that engine’s reference manual — the built-in function reference at dev.mysql.com — whose function index runs page after page; no lesson should try to walk it all, and this one does not. What the census walks is the shape of the toolbox and the calls that do the daily work. Most of them are the standard-SQL core, portable across engines: the aggregate five, the arithmetic rounders, the string shapers. The display-format function is where dialects diverge most visibly: MySQL speaks date_format with % codes, Oracle and PostgreSQL answer with to_char, SQL Server with convert. Learn the census shape once; check the named dialect’s manual per call.' },
  { kind: 'para', text: 'How a call reads, once and for all: name(arguments) — the arguments comma-separated inside parentheses, their order fixed by the manual, the return value’s type announced by the family. The calls appear wherever an expression is legal: in the select list, computing a column; in the where clause, testing a computed value; in order by, sorting on one; even inside insert values, where seat 3.2’s walk already slipped a computed 0 into a new fee row without saying so. The one boundary to keep in sight is the kind-shift: a scalar call in the select list runs once per surviving row; an aggregate call runs once for the whole relation. Everything in the first three families is scalar; the aggregate five wait at the census’s end.' },
  { kind: 'para', text: 'The route is five beats. First the math family, priced on a waived fine, a drifting average and a remainder. Second the text family, priced on the club’s titles, genres and padded columns, closing with Illustration 1, which prices both families in one walk. Third the date family — where the club year 2026 is declared and the two datediff walks are taken — closing with Illustration 2 and the date line. Fourth the aggregate five over the fine ledger, the column collapsing to one value. Fifth the retention honesty: aggregates are bag operators, duplicates are kept, and chapter 2’s set law returns priced on the ledger. The examination lens stays live throughout: GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 keeps the same ground — this census is the vocabulary under both, and its two classic traps, distinct inside an aggregate and nulls skipped by one, are this lesson’s own closing work.' },
  { kind: 'terms', items: [
    { term: 'function', def: 'a named operation that takes arguments and returns one value: abs(-40) returns 40. The toolbox’s unit, callable anywhere an expression slot opens.' },
    { term: 'scalar function', def: 'a function priced per row — one row’s value in, one value out. Every call in the math, text and date families is scalar.' },
    { term: 'aggregate function', def: 'a function priced per column — a whole column’s values in, one value out for the relation. The five: avg, min, max, sum, count.' },
    { term: 'argument', def: 'one input to a call, comma-separated inside the parentheses; order is fixed by the manual. mod(7, 2) takes two arguments and is not the same call as mod(2, 7).' },
    { term: 'dialect', def: 'an engine’s own voice for the shared language. The club’s is MySQL 8; the standard-SQL core travels, but display formats and clock names diverge per engine — the manual decides.' },
  ] },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lines cross this seat', text: 'GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 carries the same ground. The census serves both directly: exam questions name a function and an input and ask for the return, or hand you a where clause with a computed test and ask what survives. Mark the two standing traps now — count(distinct …) inside the parentheses, and the aggregate-null behavior (aggregates skip nulls; count(*) never does). Both are priced in the closing section, and seat 3.4’s grouping engine builds directly on the aggregate five.' },

  { kind: 'heading', text: 'The Math Family: Magnitude, Rounding, Remainder, Power' },
  { kind: 'para', text: 'The math family opens the census because its members are the smallest to state and the easiest to audit — every result recoverable with primary-school arithmetic, which is exactly why the family is worth walking slowly: each call hides one small decision. Start with **abs**, the absolute value, the sign-stripper. Seat 3.2’s ledger stores amounts as numeric(6,2), and nothing in the declaration forbids a negative: when the club once refunded a fine, the clerk wrote a reversal row carrying amount −40 — a credit riding the same column the debts ride. abs(-40) returns 40: the magnitude, the how-much with the direction stripped. The mathematics shelf writes the same operation |−40| = 40; SQL writes it as a call. The club’s reading: the reversal cost the treasury exactly as much as a 40-rupee fine collects — the column’s sign records which way the money moved, and abs prices how much.' },
  { kind: 'para', text: 'Next **round**, the nearest-integer snapper. round(102.6) returns 103: the input sits 0.6 past the integer 102, and round snaps to the nearest whole — fractions of 0.5 and beyond round up, smaller fractions round down. The club’s reading is a display honesty: when a computed average lands on 102.6 — say a future fee row nudges the mean off its pinned 102 — a whole-rupee answer displayed as 102.6 embarrasses the treasurer’s report, and round prices it at 103. The call also wears a two-argument form, round(x, d), which snaps to d decimal places instead of zero; name it and move on — the census’s work is the nearest-integer form.' },
  { kind: 'para', text: 'Then the rounding pair, and the pair is where the family hides its favorite examination trap. **ceil** rounds up: the ceiling is the smallest whole number not below the input, so ceil(2.1) returns 3 — never mind that 2.1 is nearer to 2; the ceiling never looks down. **floor** rounds down: the floor is the largest whole number not above the input, so floor(2.9) returns 2 — never mind that 2.9 is nearer to 3; the floor never looks up. The pair exists because real computations land on fractions and policy must pick a side: whenever the club converts a computed charge into a billed one, ceil never undercharges and floor never overcharges. Hold the three calls together — for a computed charge sitting between two whole rupees, round, ceil and floor offer three different policies — and you hold the trap: the exam names the input and asks which call, and the answer is whichever side the policy picks.' },
  { kind: 'para', text: '**mod** is the remainder operator: mod(7, 2) returns 1, because 7 divided by 2 is 3 with 1 left over — 7 = 3 × 2 + 1, the identity the call computes the last term of. Its daily work is parity: mod(n, 2) returns 0 exactly when n is even and 1 exactly when n is odd — SQL’s way of asking odd-or-even, and the standing trick behind every alternate-day or every-other-row rule. The club’s reading: any batching rule that splits the ledger into alternate days, alternate slips or two piles reaches for mod before anything else. It is the census’s smallest call and one of the most used.' },
  { kind: 'para', text: '**power** is the exponent machine: power(x, e) raises x to the e-th power, and power(2, 10) returns 1024. Walk the ladder rather than memorize the landing: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$, the same ladder the storage chapters price when they explain why a byte’s addressing runs in powers of two. Two notes and the family closes. First, the superscript habit: mathematics writes 2¹⁰, but SQL has no caret operator — power is the caret’s industrial form, and in code the call is power(2, 10). Second, the family’s honesty: every member returns one value per input, the scalar contract, and every result above is re-derivable by hand in one line — which is the audit habit’s demand and the reason these six calls opened the census.' },
  { kind: 'algorithm', title: 'The math family, priced on literals (MySQL 8)', lines: [
    { code: "select abs(-40);", note: 'the waived reversal’s magnitude → 40' },
    { code: "select round(102.6);", note: 'the nearest whole rupee → 103' },
    { code: "select ceil(2.1), floor(2.9);", note: 'the rounding pair → 3 up, 2 down' },
    { code: "select mod(7, 2);", note: 'the remainder after dividing by 2 → 1' },
    { code: "select power(2, 10);", note: 'the doubling ladder’s tenth rung → 1024' },
    { code: "select mid, film, amount, amount + 30 from fee;", note: 'arithmetic in the select list — the what-if column, walked below' },
  ], note: 'MySQL 8 answers a from-less select on bare literals; the calls shown are the standard-SQL core except where the manual says otherwise.' },
  { kind: 'table', caption: 'The math family’s census: six calls, six returns, each with its club reading — every row hand-auditable in one line.', head: ['call', 'returns', 'the club reading'], rows: [
    ['abs(-40)', '40', 'the waived reversal’s magnitude — the sign was direction, not amount'],
    ['round(102.6)', '103', 'the drifting mean displayed to the whole rupee'],
    ['ceil(2.1)', '3', 'the ceiling — never below the input, even when nearer'],
    ['floor(2.9)', '2', 'the floor — never above the input, even when nearer'],
    ['mod(7, 2)', '1', '7 = 3 × 2 + 1 — the remainder prices parity'],
    ['power(2, 10)', '1024', '2¹⁰ — ten doublings of the ladder'],
  ] },
  { kind: 'para', text: 'One more member of this section, and it is not a call at all: plain arithmetic in the select list. The operators +, −, × and ÷ (SQL writes the last two * and /) mix freely with function calls, and the engine evaluates them per surviving row — multiplication and division first, addition and subtraction second, parentheses when you mean it. The witness is the what-if walk: select mid, film, amount, amount + 30 from fee asks what the fine ledger would look like if every fine rose another 30 rupees, without touching a stored row. This is the seat where the DDL/DML honesty from seat 3.2 pays again: an update writes; a select-list expression only computes. The stored amount column walks out of the query exactly as it went in, and the computed column exists only inside the result.' },
  { kind: 'algorithm', title: 'The what-if walk over the fine ledger', lines: [
    { code: "select mid, film, amount, amount + 30", note: 'the stored column rides; the computed column answers the what-if' },
    { code: "from fee;", note: "the ledger declared in seat 3.2 — fee(mid, film, amount numeric(6,2), paid_on date)" },
  ], note: 'The computed column carries no name of its own; MySQL would print its header as amount + 30, and an alias — as after_raise — would give it one. Named and moved on.' },
  { kind: 'table', caption: 'The what-if walk’s result: five rows, the stored amount column untouched, the computed column reading 30 more on every row. The ledger as seat 3.2’s walk left it — the m3 pair already raised once (40→70 and 90→120), Cara’s two rows riding doubled, Divya’s Sahib riding at 0.', head: ['mid', 'film', 'amount', 'amount + 30'], rows: [
    ['m1', 'Sahib', '60', '90'],
    ['m2', 'Ravan', '260', '290'],
    ['m3', 'Vastra', '70', '100'],
    ['m3', 'Ravan', '120', '150'],
    ['m4', 'Sahib', '0', '30'],
  ] },
  { kind: 'para', text: 'Read the five rows as the chapter’s standing ledger, because the aggregate section will walk exactly these amounts. m1’s Sahib carries 60, m2’s Ravan carries 260 — the club’s most expensive fine, seat 3.4’s ground already knows — m3’s pair carries 70 and 120 after seat 3.2’s raise, and m4’s Sahib carries 0, the honest zero that says returned on time, not value missing. Chapter 2’s projection echo is worth pricing once: a computed column is π of a derived value — the algebra projected stored attributes; SQL projects expressions over them, and the closure law holds either way. The figure below sets the whole census on one shelf before the text family opens.' },
  { kind: 'figure', caption: 'The function shelf: the lesson’s four families as four shelves, one pinned worked example each — abs(-40) → 40 on the math shelf, concat(‘Sahib’, ‘ disc’) → ‘Sahib disc’ on the text shelf, datediff(‘2026-03-12’, ‘2026-03-02’) → 10 on the date shelf, and avg(amount) → 102 on the aggregate shelf, drawn in violet because the aggregate five are different in kind: a whole column in, one value out.', svg: db33FunctionShelfSvg() },

  { kind: 'heading', text: 'The Text Family: Assembly, Case, Length, Slice, Swap, Trim' },
  { kind: 'para', text: 'The text family shapes the club’s strings, and the club is full of strings: names and titles and genres ride varchar columns by seat 3.2’s type census, and display wants shapes storage never promised. Open with **concat**, the assembler: concat(‘Sahib’, ‘ disc’) returns ‘Sahib disc’ — the arguments glued left to right in order, and the single space is a character like any other, carried inside the second argument’s opening quote. Forget that space and the label comes out Sahibdisc, the classic first-week bug. The call takes any number of string arguments — two here, five just as legally — and the result’s length is the sum of the parts. The club’s reading: storage holds the bare title in film varchar(20), and the display label is assembled at query time, never stored twice — chapter 1’s one-fact law applied to a space.' },
  { kind: 'para', text: 'Case folding is a pair: **upper** and **lower**, the mirror calls. upper(‘classic’) returns ‘CLASSIC’ and lower(‘CLASSIC’) returns ‘classic’ — the same genre in two cases, one call each way. Two uses and both are the club’s. For display, a shelf header wants capitals and gets them at query time. For comparison, one canonical case beats scattered ones: a where clause carrying upper(genre) = ‘CLASSIC’ prices its intent explicitly, whatever the schema’s collation decides. That word collation is the honest caveat: seat 3.2’s declaration fixed how the club’s columns compare, and whether like folds case before matching depends on that choice — seat 3.1’s pattern walk (name like A% finding Ana, film like %an finding Ravan twice) ran under the club’s declared collation, whatever it folds. The explicit upper() wrapper is the habit that never has to care.' },
  { kind: 'para', text: '**length** counts: length(‘Ravan’) returns 5 — five characters, comfortably inside film varchar(20) with fifteen to spare. One dialect honesty belongs to this call and it is worth the sentence: MySQL 8’s length() counts bytes, and its sibling char_length() counts characters; for Ravan’s five ASCII letters the two agree at 5, and they part ways the day a title carries multi-byte script — the manual is the referee, as it is for every call in this census. The club’s reading: length is the quick fit-check — does this assembled label fit the column it will display in — run before the insert, not after the error.' },
  { kind: 'para', text: '**substring** slices: substring(‘Vastra’, 1, 3) returns ‘Vas’ — three characters starting at position 1. Walk it letter by letter: position 1 holds V, position 2 holds a, position 3 holds s — take three, stop, ‘Vas’. The one-based honesty is the call’s real lesson: SQL counts string positions from 1, not 0, and the programmer arriving from a zero-based language breaks exactly here, asking for three characters from position 1 and mentally reaching for index 0. Two small laws complete the call: a slice that runs past the string’s end simply stops at the end — substring(‘Vastra’, 1, 30) would return the whole title — and a start position past the end returns the empty string. The club’s reading: prefixes and codes — a shelf tag, a short code carved from a title — are slices, and slices are one-based.' },
  { kind: 'para', text: '**replace** swaps: replace(‘classic’, ‘c’, ‘k’) returns ‘klassik’ — every occurrence of the search string swapped for the replacement, and the every is the point. The c at the head and the c at the tail both turn to k — two swaps, no third, because ‘classic’ carries exactly two c’s — and the call scans the whole string doing it. The club’s reading: replace is the bulk editor — a genre respelled across a display, a stray character scrubbed from imported titles — and its power is also its warning: it does not ask which occurrence, it takes them all. The census’s other calls all respect the whole string; replace is the one that rewrites it.' },
  { kind: 'para', text: '**trim** strips padding, and the padding is seat 3.2’s own legacy. The fixed-length law said char(n) pads its values to width — char(10) holding Avi appended seven spaces — and padded storage is invisible until it meets a display or a comparison, where seven trailing spaces are suddenly very visible. trim(‘ Ravan ’) returns ‘Ravan’: the padding gone, the token clean. Name the variants and move on — leading-only and trailing-only flavors exist in the manual alongside the both-sides default — but the census’s work is the plain both-sides strip. The club’s reading: char columns feed trim, and the call is the bridge between the fixed-length storage law and the variable-length display world.' },
  { kind: 'para', text: 'One habit closes the family, and it is the habit that makes a toolbox a language: the calls compose. Any call’s return is a legal argument to any call whose parameter fits, so the family nests — upper(concat(‘Sahib’, ‘ disc’)) returns ‘SAHIB DISC’, assemble first and fold second — and the engine evaluates inside-out, innermost call first. The same composition law runs the arithmetic family: round(amount / 3) divides first and snaps second. Nothing new is being computed by composition — each inner call is still the auditable one-value machine — but the habit is what separates a toolbox user from a query writer, and the date family ahead will need it: extract, then format, in one nested breath.' },
  { kind: 'algorithm', title: 'The text family, priced on club strings (MySQL 8)', lines: [
    { code: "select concat('Sahib', ' disc');", note: "the display label assembled → 'Sahib disc'" },
    { code: "select upper('classic'), lower('CLASSIC');", note: "the case mirror → 'CLASSIC' and 'classic'" },
    { code: "select length('Ravan');", note: 'five characters — MySQL 8 counts bytes, char_length counts characters; ASCII agrees' },
    { code: "select substring('Vastra', 1, 3);", note: "the one-based slice → 'Vas'" },
    { code: "select replace('classic', 'c', 'k');", note: "every occurrence swapped → 'klassik'" },
    { code: "select trim(' Ravan ');", note: "seat 3.2’s padding, stripped → 'Ravan'" },
    { code: "select film, upper(genre) from loan where mid = 'm1';", note: "the family inside a real query — Ana’s classic rides out as CLASSIC" },
  ], note: 'Every call is scalar: one row’s string in, one string out. The last line runs per surviving row — m1’s single loan row.' },
  { kind: 'table', caption: 'The text family’s census: seven calls, seven returns, each read on a club string.', head: ['call', 'returns', 'the reading'], rows: [
    ["concat('Sahib', ' disc')", '‘Sahib disc’', 'the space rides inside the second argument'],
    ["upper('classic')", '‘CLASSIC’', 'the shelf normalized for display'],
    ["lower('CLASSIC')", '‘classic’', 'the mirror — one canonical case for comparison'],
    ["length('Ravan')", '5', 'five characters, inside varchar(20) with room'],
    ["substring('Vastra', 1, 3)", '‘Vas’', 'three characters from position 1 — one-based'],
    ["replace('classic', 'c', 'k')", '‘klassik’', 'both c’s swapped — every occurrence'],
    ["trim(' Ravan ')", '‘Ravan’', 'the char law’s padding, stripped for display'],
  ] },
  { kind: 'example', title: 'Illustration 1. Price the math and text families on club values — assemble, normalize, count and slice a title; price a magnitude, a rounding, a remainder and a power', steps: [
    '**Take** the census shape both families share: a call is name(arguments) and returns one value — six math calls and seven text calls in this lesson’s register, each priced on a club string or a ledger number, each hand-auditable.',
    '**So,** the text side first: concat(‘Sahib’, ‘ disc’) assembles the display label ‘Sahib disc’ with the space riding inside the second argument; upper(‘classic’) and lower(‘CLASSIC’) fold the genre to one canonical case each way; length(‘Ravan’) counts 5; substring(‘Vastra’, 1, 3) slices ‘Vas’ one-based; replace(‘classic’, ‘c’, ‘k’) swaps both c’s for ‘klassik’; trim(‘ Ravan ’) strips the padding.',
    '**Now,** the math side: abs(-40) prices the waived reversal’s magnitude at 40; round(102.6) snaps the drifting mean to 103; the rounding pair splits sides — ceil(2.1) = 3 never looking down, floor(2.9) = 2 never looking up; mod(7, 2) = 1 prices 7 as odd, since 7 = 3 × 2 + 1; power(2, 10) = 1024 — $2^{10}$, the tenth rung of the doubling ladder.',
    '**Check** the audit habit on both families at once: the space in ‘Sahib disc’ is one character; the slice stops at three because position 3 holds s; the ceiling’s 3 exceeds its input and the floor’s 2 falls short; the ladder 2, 4, 8, …, 1024 has exactly ten rungs. Nothing above needed the engine — the shape plus the inputs decide.',
    '**Hence** the toolbox is priced: thirteen calls, one shared contract — arguments in, one value out — and the two families to come extend the same contract to dates (the club year 2026, the day gaps) and to whole columns (the aggregate five, where one value answers for the relation).',
  ], answer: 'Text: ‘Sahib disc’, ‘CLASSIC’/‘classic’, 5, ‘Vas’, ‘klassik’, ‘Ravan’. Math: 40, 103, 3, 2, 1, 1024 — thirteen calls, one value each, every one hand-auditable.' },
]
