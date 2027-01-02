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
  { kind: 'heading', text: 'SQL Grows a Toolbox of Little Helpers' },
  { kind: 'para', text: 'You already speak some SQL. Seat 3.1 taught you how to ask for rows — select, from, where, like, distinct, order by, and the set operations. Seat 3.2 taught you how to build and move — create table, insert, update, delete, alter, drop. But look closely at what the grammar moves: values. A fine to round to a whole rupee. A name to assemble for a display label. A gap of days to price between two dues. A column of amounts to total. The grammar can carry a value; by itself it does not transform one. So think of a kitchen drawer of small tools, each doing one small job. For that, SQL — like every serious language — ships a **toolbox**: named helpers that take arguments, compute, and hand back one value, callable anywhere an expression slot opens. This lesson opens the drawer and walks its census.' },
  { kind: 'para', text: 'The census runs in four families, and the film club will price every one of them on its own values. The **math family** repairs and rounds numbers. abs strips a sign. round snaps a fraction to the nearest whole. ceil and floor choose sides. mod prices remainders. power raises. The **text family** shapes strings. concat assembles. upper and lower fold case. length counts. substring slices. replace swaps. trim strips padding. The **date family** reads the calendar: year, month and day extract a date’s parts, datediff measures the gap between two dates, date_format dresses a date for display — and with this family the club’s year 2026 finally gets declared. The **aggregate five** — avg, min, max, sum, count — are different in kind, and the difference is worth stating now. The first three families eat one row’s value and return one value; the aggregates eat a whole column and return one value for the relation. They are the bridge to seat 3.4’s grouping engine, and the census ends on them.' },
  { kind: 'callout', tone: 'definition', title: 'A function, priced once', text: 'A **function** is a named operation: arguments in, one value back, and the same input always yielding the same output — the purity that makes this whole census auditable by hand. In five-year-old words: a function is a little machine. You feed it. It does one small job. It hands you one answer. Same in, same out. A **scalar function** prices per row: feed it one row’s value, get one value back. An **aggregate function** prices per column: feed it every row’s value in a column, get one value back for the relation. Everything else in this lesson is that shape walked, family by family, on the club.' },
  { kind: 'para', text: 'Name the dialect honestly before the first call. The club’s engine speaks **MySQL 8** — its own voice for the shared language. This seat’s web register is that engine’s reference manual, the built-in function reference at dev.mysql.com. Its function index runs page after page; no lesson should try to walk it all, and this one does not. What the census walks is the shape of the toolbox and the calls that do the daily work. Most of them are the standard-SQL core, portable across engines: the aggregate five, the arithmetic rounders, the string shapers. The display-format function is where dialects diverge most visibly: MySQL speaks date_format with % codes, Oracle and PostgreSQL answer with to_char, SQL Server with convert. Learn the census shape once. Then check the named dialect’s manual per call.' },
  { kind: 'para', text: 'How a call reads, once and for all: name(arguments) — the arguments comma-separated inside parentheses, their order fixed by the manual, the return value’s type announced by the family. Where do calls appear? Wherever an expression is legal. In the select list, computing a column. In the where clause, testing a computed value. In order by, sorting on one. Even inside insert values, where seat 3.2’s walk already slipped a computed 0 into a new fee row without saying so. Keep one boundary in sight — the kind-shift. A scalar call in the select list runs once per surviving row. An aggregate call runs once for the whole relation. Everything in the first three families is scalar. The aggregate five wait at the census’s end.' },
  { kind: 'para', text: 'The route is five beats. First the math family, priced on a waived fine, a drifting average and a remainder. Second the text family, priced on the club’s titles, genres and padded columns, closing with Illustration 1, which prices both families in one walk. Third the date family — where the club year 2026 is declared and the two datediff walks are taken — closing with Illustration 2 and the date line. Fourth the aggregate five over the fine ledger, the column collapsing to one value. Fifth the retention honesty: aggregates are bag operators, duplicates are kept, and chapter 2’s set law returns priced on the ledger. The examination lens stays live throughout: GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 keeps the same ground — this census is the vocabulary under both. Its two classic traps, distinct inside an aggregate and nulls skipped by one, are this lesson’s own closing work.' },
  { kind: 'terms', items: [
    { term: 'function', def: 'a named operation that takes arguments and returns one value: abs(-40) returns 40. One little machine, callable anywhere an expression slot opens — same in, same out.' },
    { term: 'scalar function', def: 'a function priced per row — one row’s value in, one value out. Every call in the math, text and date families is scalar. One row, one answer.' },
    { term: 'aggregate function', def: 'a function priced per column — a whole column’s values in, one value out for the relation. The five: avg, min, max, sum, count. The piggy-bank counters.' },
    { term: 'argument', def: 'one input to a call, comma-separated inside the parentheses; order is fixed by the manual. mod(7, 2) takes two arguments and is not the same call as mod(2, 7) — swap them and the question changes.' },
    { term: 'dialect', def: 'an engine’s own voice for the shared language. The club’s is MySQL 8; the standard-SQL core travels, but display formats and clock names diverge per engine. The manual decides.' },
  ] },
  { kind: 'callout', tone: 'exam', title: 'Where the exam lines cross this seat', text: 'GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing subjects, and UGC NET’s Unit 4 carries the same ground. The census serves both directly: exam questions name a function and an input and ask for the return, or hand you a where clause with a computed test and ask what survives. Mark the two standing traps now — count(distinct …) inside the parentheses, and the aggregate-null behavior (aggregates skip nulls; count(*) never does). Both are priced in the closing section, and seat 3.4’s grouping engine builds directly on the aggregate five.' },

  { kind: 'heading', text: 'The Math Family: Magnitude, Rounding, Remainder, Power' },
  { kind: 'para', text: 'The math family opens the census because its members are the smallest to state and the easiest to audit — every result recoverable with primary-school arithmetic, which is exactly why the family is worth walking slowly: each call hides one small decision. Home scene: the kitchen calculator, one button per small job. Start with **abs**, the absolute value — the sign-stripper. Seat 3.2’s ledger stores amounts as numeric(6,2), and nothing in the declaration forbids a negative: when the club once refunded a fine, the clerk wrote a reversal row carrying amount −40 — a credit riding the same column the debts ride. abs(-40) returns 40: the magnitude, the how-much with the direction stripped. The mathematics shelf writes the same operation |−40| = 40; SQL writes it as a call. The club’s reading: the reversal cost the treasury exactly as much as a 40-rupee fine collects — the column’s sign records which way the money moved, and abs prices how much.' },
  { kind: 'para', text: 'Next **round**, the nearest-integer snapper — and home has one already: the bathroom scale, which never shows eleven decimal places. It snaps to the nearest whole; so does the call. round(102.6) returns 103: the input sits 0.6 past the integer 102, and round snaps to the nearest whole — fractions of 0.5 and beyond round up, smaller fractions round down. The club’s reading is a display honesty. Say a future fee row nudges the mean off its pinned 102 and a computed average lands on 102.6. A whole-rupee answer displayed as 102.6 embarrasses the treasurer’s report, and round prices it at 103. The call also wears a two-argument form, round(x, d), which snaps to d decimal places instead of zero. Name it and move on — the census’s work is the nearest-integer form.' },
  { kind: 'para', text: 'Then the rounding pair, and the pair is where the family hides its favorite examination trap. Think of a tall cupboard: the shelf above you, the floor under you — neither moves. **ceil** rounds up: the ceiling is the smallest whole number not below the input, so ceil(2.1) returns 3 — never mind that 2.1 is nearer to 2; the ceiling never looks down. **floor** rounds down: the floor is the largest whole number not above the input, so floor(2.9) returns 2 — never mind that 2.9 is nearer to 3; the floor never looks up. The pair exists because real computations land on fractions and policy must pick a side: whenever the club converts a computed charge into a billed one, ceil never undercharges and floor never overcharges. Hold the three calls together — for a computed charge sitting between two whole rupees, round, ceil and floor offer three different policies — and you hold the trap. The exam names the input and asks which call; the answer is whichever side the policy picks.' },
  { kind: 'para', text: '**mod** is the remainder operator, and you have run it at home without knowing its name. Share seven sweets two at a time: three rounds, one sweet left in the tin. mod(7, 2) returns 1, because 7 divided by 2 is 3 with 1 left over — 7 = 3 × 2 + 1, the identity the call computes the last term of. Its daily work is parity: mod(n, 2) returns 0 exactly when n is even and 1 exactly when n is odd — SQL’s way of asking odd-or-even, and the standing trick behind every alternate-day or every-other-row rule. The club’s reading: any batching rule that splits the ledger into alternate days, alternate slips or two piles reaches for mod before anything else. It is the census’s smallest call and one of the most used.' },
  { kind: 'para', text: '**power** is the exponent machine, and home has the game that explains it: double your pocket money every day and watch it run away. power(x, e) raises x to the e-th power, and power(2, 10) returns 1024. Walk the ladder rather than memorize the landing: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$, the same ladder the storage chapters price when they explain why a byte’s addressing runs in powers of two. Two notes and the family closes. First, the superscript habit: mathematics writes 2¹⁰, but SQL has no caret operator — power is the caret’s industrial form, and in code the call is power(2, 10). Second, the family’s honesty: every member returns one value per input, the scalar contract, and every result above is re-derivable by hand in one line — which is the audit habit’s demand and the reason these six calls opened the census.' },
  { kind: 'algorithm', title: 'The math family, priced on literals (MySQL 8)', lines: [
    { code: "select abs(-40);", note: 'the waived reversal’s magnitude → 40' },
    { code: "select round(102.6);", note: 'the nearest whole rupee → 103' },
    { code: "select ceil(2.1), floor(2.9);", note: 'the rounding pair → 3 up, 2 down' },
    { code: "select mod(7, 2);", note: 'the remainder after dividing by 2 → 1' },
    { code: "select power(2, 10);", note: 'the doubling ladder’s tenth rung → 1024' },
    { code: "select mid, film, amount, amount + 30 from fee;", note: 'arithmetic in the select list — the what-if column, walked below' },
  ], note: 'MySQL 8 answers a from-less select on bare literals. The calls shown are the standard-SQL core except where the manual says otherwise.' },
  { kind: 'table', caption: 'The math family’s census: six calls, six returns, each with its club reading — every row hand-auditable in one line, by you.', head: ['call', 'returns', 'the club reading'], rows: [
    ['abs(-40)', '40', 'the waived reversal’s magnitude — the sign was direction, not amount'],
    ['round(102.6)', '103', 'the drifting mean displayed to the whole rupee'],
    ['ceil(2.1)', '3', 'the ceiling — never below the input, even when nearer'],
    ['floor(2.9)', '2', 'the floor — never above the input, even when nearer'],
    ['mod(7, 2)', '1', '7 = 3 × 2 + 1 — the remainder prices parity'],
    ['power(2, 10)', '1024', '2¹⁰ — ten doublings of the ladder'],
  ] },
  { kind: 'para', text: 'One more member of this section, and it is not a call at all: plain arithmetic in the select list. Home scene: pocket money is 10, and someone asks what if it rose by 30. You do the sum in your head; nothing in your purse changes. SQL does the same trick. The operators +, −, × and ÷ (SQL writes the last two * and /) mix freely with function calls, and the engine evaluates them per surviving row — multiplication and division first, addition and subtraction second, parentheses when you mean it. The witness is the what-if walk: select mid, film, amount, amount + 30 from fee asks what the fine ledger would look like if every fine rose another 30 rupees, without touching a stored row. This is the seat where the DDL/DML honesty from seat 3.2 pays again: an update writes; a select-list expression only computes. The stored amount column walks out of the query exactly as it went in, and the computed column exists only inside the result.' },
  { kind: 'algorithm', title: 'The what-if walk over the fine ledger', lines: [
    { code: "select mid, film, amount, amount + 30", note: 'the stored column rides; the computed column answers the what-if' },
    { code: "from fee;", note: "the ledger declared in seat 3.2 — fee(mid, film, amount numeric(6,2), paid_on date)" },
  ], note: 'The computed column carries no name of its own. MySQL would print its header as amount + 30, and an alias — as after_raise — would give it one. Named and moved on.' },
  { kind: 'table', caption: 'The what-if walk’s result: five rows, the stored amount column untouched, the computed column reading 30 more on every row. The ledger is as seat 3.2’s walk left it — the m3 pair already raised once (40→70 and 90→120), Cara’s two rows riding doubled, Divya’s Sahib riding at 0.', head: ['mid', 'film', 'amount', 'amount + 30'], rows: [
    ['m1', 'Sahib', '60', '90'],
    ['m2', 'Ravan', '260', '290'],
    ['m3', 'Vastra', '70', '100'],
    ['m3', 'Ravan', '120', '150'],
    ['m4', 'Sahib', '0', '30'],
  ] },
  { kind: 'para', text: 'Read the five rows as the chapter’s standing ledger, because the aggregate section will walk exactly these amounts. m1’s Sahib carries 60. m2’s Ravan carries 260 — the club’s most expensive fine, seat 3.4’s ground already knows. m3’s pair carries 70 and 120 after seat 3.2’s raise. m4’s Sahib carries 0, the honest zero that says returned on time, not value missing. Chapter 2’s projection echo is worth pricing once: a computed column is π of a derived value — the algebra projected stored attributes; SQL projects expressions over them, and the closure law holds either way. The figure below sets the whole census on one shelf before the text family opens.' },
  { kind: 'figure', caption: 'The function shelf: the lesson’s four families as four shelves, one pinned worked example each — abs(-40) → 40 on the math shelf, concat(‘Sahib’, ‘ disc’) → ‘Sahib disc’ on the text shelf, datediff(‘2026-03-12’, ‘2026-03-02’) → 10 on the date shelf, and avg(amount) → 102 on the aggregate shelf, drawn in violet because the aggregate five are different in kind: a whole column in, one value out.', svg: db33FunctionShelfSvg() },

  { kind: 'heading', text: 'The Text Family: Assembly, Case, Length, Slice, Swap, Trim' },
  { kind: 'para', text: 'The text family shapes the club’s strings, and the club is full of strings: names and titles and genres ride varchar columns by seat 3.2’s type census, and display wants shapes storage never promised. Home scene: glue two paper cards into one door sign — the little space between the words is part of the sign. Open with **concat**, the assembler: concat(‘Sahib’, ‘ disc’) returns ‘Sahib disc’ — the arguments glued left to right in order, and the single space is a character like any other, carried inside the second argument’s opening quote. Forget that space and the label comes out Sahibdisc, the classic first-week bug. The call takes any number of string arguments — two here, five just as legally — and the result’s length is the sum of the parts. The club’s reading: storage holds the bare title in film varchar(20), and the display label is assembled at query time, never stored twice — chapter 1’s one-fact law applied to a space.' },
  { kind: 'para', text: 'Case folding is a pair: **upper** and **lower**, the mirror calls — home knows both voices: CAPITALS to shout, small letters to whisper. upper(‘classic’) returns ‘CLASSIC’ and lower(‘CLASSIC’) returns ‘classic’ — the same genre in two cases, one call each way. Two uses, and both are the club’s. For display, a shelf header wants capitals and gets them at query time. For comparison, one canonical case beats scattered ones: a where clause carrying upper(genre) = ‘CLASSIC’ prices its intent explicitly, whatever the schema’s collation decides. That word collation is the honest caveat: seat 3.2’s declaration fixed how the club’s columns compare, and whether like folds case before matching depends on that choice — seat 3.1’s pattern walk (name like A% finding Ana, film like %an finding Ravan twice) ran under the club’s declared collation, whatever it folds. The explicit upper() wrapper is the habit that never has to care.' },
  { kind: 'para', text: '**length** counts — count the letters of your own name and you have run it. length(‘Ravan’) returns 5 — five characters, comfortably inside film varchar(20) with fifteen to spare. One dialect honesty belongs to this call and it is worth the sentence: MySQL 8’s length() counts bytes, and its sibling char_length() counts characters. For Ravan’s five ASCII letters the two agree at 5. They part ways the day a title carries multi-byte script — the manual is the referee, as it is for every call in this census. The club’s reading: length is the quick fit-check — does this assembled label fit the column it will display in — run before the insert, not after the error.' },
  { kind: 'para', text: '**substring** slices — like snipping the first three letters off a name card. substring(‘Vastra’, 1, 3) returns ‘Vas’ — three characters starting at position 1. Walk it letter by letter: position 1 holds V, position 2 holds a, position 3 holds s — take three, stop, ‘Vas’. The one-based honesty is the call’s real lesson: SQL counts string positions from 1, not 0 — like book pages, which start at page 1 — and the programmer arriving from a zero-based language breaks exactly here, asking for three characters from position 1 and mentally reaching for index 0. Two small laws complete the call. A slice that runs past the string’s end simply stops at the end — substring(‘Vastra’, 1, 30) would return the whole title. And a start position past the end returns the empty string. The club’s reading: prefixes and codes — a shelf tag, a short code carved from a title — are slices, and slices are one-based.' },
  { kind: 'para', text: '**replace** swaps: replace(‘classic’, ‘c’, ‘k’) returns ‘klassik’ — every occurrence of the search string swapped for the replacement, and the every is the point. The c at the head and the c at the tail both turn to k — two swaps, no third, because ‘classic’ carries exactly two c’s — and the call scans the whole string doing it. The club’s reading: replace is the bulk editor — a genre respelled across a display, a stray character scrubbed from imported titles. Its power is also its warning: it does not ask which occurrence. It takes them all. The census’s other calls all respect the whole string; replace is the one that rewrites it.' },
  { kind: 'para', text: '**trim** strips padding, and the padding is seat 3.2’s own legacy. Home scene: wipe the crumbs off the table edge — the clean surface was there all along. The fixed-length law said char(n) pads its values to width — char(10) holding Avi appended seven spaces — and padded storage is invisible until it meets a display or a comparison, where seven trailing spaces are suddenly very visible. trim(‘ Ravan ’) returns ‘Ravan’: the padding gone, the token clean. Name the variants and move on — leading-only and trailing-only flavors exist in the manual alongside the both-sides default — but the census’s work is the plain both-sides strip. The club’s reading: char columns feed trim, and the call is the bridge between the fixed-length storage law and the variable-length display world.' },
  { kind: 'para', text: 'One habit closes the family, and it is the habit that makes a toolbox a language: the calls compose. One call’s answer becomes the next call’s input — at home you wash the apple, slice it, serve it. Any call’s return is a legal argument to any call whose parameter fits, so the family nests — upper(concat(‘Sahib’, ‘ disc’)) returns ‘SAHIB DISC’, assemble first and fold second — and the engine evaluates inside-out, innermost call first. The same composition law runs the arithmetic family: round(amount / 3) divides first and snaps second. Nothing new is being computed by composition — each inner call is still the auditable one-value machine — but the habit is what separates a toolbox user from a query writer, and the date family ahead will need it: extract, then format, in one nested breath.' },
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
  { kind: 'example', title: 'Illustration 1. Price the math and text families on club values — assemble, normalize, count and slice a title; then price a magnitude, a rounding, a remainder and a power', steps: [
    '**Take** the census shape both families share: a call is name(arguments) and returns one value — six math calls and seven text calls in this lesson’s register, each priced on a club string or a ledger number. Each one is hand-auditable: you, not the engine, check it.',
    '**So,** the text side first: concat(‘Sahib’, ‘ disc’) assembles the display label ‘Sahib disc’, the space riding inside the second argument. upper(‘classic’) and lower(‘CLASSIC’) fold the genre to one canonical case each way. length(‘Ravan’) counts 5. substring(‘Vastra’, 1, 3) slices ‘Vas’ one-based. replace(‘classic’, ‘c’, ‘k’) swaps both c’s for ‘klassik’. trim(‘ Ravan ’) strips the padding.',
    '**Now,** the math side: abs(-40) prices the waived reversal’s magnitude at 40. round(102.6) snaps the drifting mean to 103. The rounding pair splits sides — ceil(2.1) = 3 never looking down, floor(2.9) = 2 never looking up. mod(7, 2) = 1 prices 7 as odd, since 7 = 3 × 2 + 1. power(2, 10) = 1024 — $2^{10}$, the tenth rung of the doubling ladder.',
    '**Check** the audit habit on both families at once: the space in ‘Sahib disc’ is one character; the slice stops at three because position 3 holds s; the ceiling’s 3 exceeds its input and the floor’s 2 falls short; the ladder 2, 4, 8, …, 1024 has exactly ten rungs. Nothing above needed the engine — the shape plus the inputs decide, and you can say so on paper.',
    '**Hence** the toolbox is priced: thirteen calls, one shared contract — arguments in, one value out. The two families to come extend the same contract to dates (the club year 2026, the day gaps) and to whole columns (the aggregate five, where one value answers for the relation).',
  ], answer: 'Text: ‘Sahib disc’, ‘CLASSIC’/‘classic’, 5, ‘Vas’, ‘klassik’, ‘Ravan’. Math: 40, 103, 3, 2, 1, 1024 — thirteen calls, one value each, every one hand-auditable.' },
]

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
  { kind: 'para', text: 'The date family opens with a declaration rather than a call. Home first: the kitchen wall calendar, twelve squares, every plan pinned on one. Chapter 2’s printed ledger wrote the dues as bare tokens — 03-02, 05-02, 12-02 — shorthand good enough for a table on paper, and silent about the one thing a date cannot go without: the year. Seat 3.2 declared better. The loan table’s fourth column is due date — a true date type, the type census’s own — and a date column demands a calendar. The club’s is now declared: the year is 2026, and with it the dues fix as full dates. The 03-02 pair is due 2026-03-02, the second of March; Bala’s Ravan is due 2026-03-05; the 03-12 pair is due 2026-03-12, and the treasurer’s wall calendar finally agrees with the ledger. From here to the chapter’s end, the club year is 2026 and every date in the ledger is a March date of that year. The tokens never changed their numbers; the declaration gave them the year they never carried, and the functions below read the full value, never the shorthand.' },
  { kind: 'para', text: 'Here is the type honesty the family rests on. A date prints as 2026-03-02 — ISO order, year first, zero-padded — but the print is not the value: the engine stores a date as a date, and the family reads the value, not the string. The extractors prove it, like naming the calendar’s squares. year(‘2026-03-02’) returns 2026, month(‘2026-03-02’) returns 3, day(‘2026-03-02’) returns 2 — three calls, one date, three parts, each part a number. The number honesty matters: month returns 3, not the string ‘03’, and a number is arithmetic-legal where a string is not — the treasurer’s monthly digest can compute on month directly, and the year-end report can compare years with = rather than with string surgery. Extraction is the family’s first habit: a date is one stored value, and the parts are readings of it.' },
  { kind: 'para', text: 'Where the family appears in queries, it appears in the same slots every other value does. The where clause compares dates to literals: where due = ‘2026-03-02’ over loan returns exactly the two rows of the pair — Sahib for Ana, Vastra for Cara — the same walk seat 3.1 priced with city literals, now carrying a date in the predicate slot. order by due arranges the ledger chronologically, earliest first. And the extractors step inside predicates: where year(due) = 2026 is a clause every ledger row survives today — all five dues live in the declared year — and it becomes a real slice the day the club holds a second year, which seat 3.4’s grouping engine will price properly. The habit to keep: compare and compute with the functions and the literals; never compare a date to a hand-torn string.' },
  { kind: 'para', text: 'Now the family’s headline call, **datediff** — the day gap. Home scene: a child asks how many sleeps until the trip; you count the nights. datediff(later, earlier) returns the number of days from the earlier date to the later. The first walk is the club’s own: datediff(‘2026-03-05’, ‘2026-03-02’) returns 3 — Bala’s Ravan is due 3 days after the 03-02 pair. Walk it on the calendar: the 2nd, then the 3rd, then the 4th, then the 5th — three day-steps, and inside one month the count is simply the difference of the day numbers, 5 − 2 = 3. The club’s daily use is exactly this shape, run on the fine ledger: fee declares paid_on date, seat 3.2’s column for the day a fine was settled, so days-between-settlement-and-due is datediff(paid_on, due) — the late-fee arithmetic in one call.' },
  { kind: 'para', text: 'The second walk doubles the span: datediff(‘2026-03-12’, ‘2026-03-02’) returns 10 — the 03-12 pair, the return wave, lands ten days after the 03-02 pair. Same month, same subtraction: 12 − 2 = 10, no calendar trap in the way. And with two walks priced, the call’s sharpest honesty can be said: the argument order is the caller’s burden — yours, not the engine’s. datediff(later, earlier) is positive; swap the arguments and the sign flips — datediff(‘2026-03-02’, ‘2026-03-05’) returns −3, the same three days priced in the losing direction. The engine does not normalize the order, does not take an absolute value, does not guess. It subtracts the second argument from the first, and hands you the signed result. Of everything in this family, that is the examination trap: the question swaps the arguments and waits to see who was watching.' },
  { kind: 'para', text: 'Both walks stayed inside March, which hid the hard part: month lengths differ. March carries 31 days, February 2026 carries 28 — 2026 is not a leap year, since it is not divisible by 4 — and a datediff that crosses a month boundary counts the days the calendar actually has, not a flat thirty. That is the call’s quiet virtue: the function owns the calendar so the query does not have to. The same honesty cuts the other way: a month later is not 30 days later, and no query should pretend it is — the engines that offer month-arithmetic do it in the calendar’s own units. Inside the club’s March, the walks above never meet the boundary; the audit habit simply notes that they did not need to.' },
  { kind: 'para', text: 'Display is the family’s last worked call, and the one where the dialects diverge most loudly. Home scene: grandma reads the date day-first, the machine writes it year-first — same day. date_format(‘2026-03-02’, ‘%d/%m’) returns ‘02/03’ — and the second argument is a format code string, walked piece by piece: %d reads the two-digit day, 02; %m reads the two-digit month, 03; and the slashes ride through literally, punctuation the call copies as it finds it. The club’s reading is chapter 1’s independence echo in miniature: storage keeps the ISO year-first value, the member app and the wall calendar want 02/03, day-first and local, and the conversion happens at display time — a call in the select list, never a rewrite of the stored value. %Y would read the four-digit year, 2026; the code list runs long and the manual owns it. The divergence: MySQL speaks date_format with these % codes; Oracle and PostgreSQL answer with to_char; SQL Server with convert. Same job, different voices — cite the named dialect’s manual and move on.' },
  { kind: 'para', text: 'The clock functions close the family, and they close it by refusing the census’s own terms. curdate() returns today’s date as the machine’s clock reads it; now() returns the date and the time. Ask the clock at home: true this morning, stale by tomorrow. Both are named here and deliberately not walked with a pinned result, because the clock answers with the machine’s today — different the day you read this than the day it was written, and wrong tomorrow if printed today. That is why every worked example in this lesson runs on literal date constants: ‘2026-03-02’ is a pin, and curdate() never can be. The club’s reading: the nightly job that stamps a settlement into paid_on reaches for curdate(), because its whole job is the machine’s today; the audit that replays this lesson reaches for literals, because its whole job is reproducibility. Know which job you are doing, and the choice makes itself.' },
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
  { kind: 'figure', caption: 'The club’s March 2026 due line: the axis numbered 1 through 12 with the pinned dues marked — the 03-02 pair (Sahib for m1 Ana, Vastra for m3 Cara), Bala’s Ravan on 03-05, and the 03-12 pair (Ravan for m3 Cara, Sahib for m4 Divya). Below the axis sit the two datediff spans, like two counting walks on the kitchen calendar: 3 days from the pair to the 03-05 due in emerald, and 10 days from the pair to the 03-12 return wave in violet.', svg: db33DateLineSvg() },
  { kind: 'example', title: 'Illustration 2. Walk the date line — extract the parts, price both day gaps, mirror the order, and dress the date for display', steps: [
    '**Take** the declared calendar: the club year is 2026 and the dues are the 2nd, the 5th and the 12th of March — 2026-03-02 for the pair, 2026-03-05 for Bala’s Ravan, 2026-03-12 for the return wave. Three literals, one month, everything pinned.',
    '**So,** the extractors first, like a calendar read aloud: year(‘2026-03-02’) = 2026, month(‘2026-03-02’) = 3, day(‘2026-03-02’) = 2 — the full date read part by part, numbers back, each one arithmetic-legal.',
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
  { kind: 'para', text: 'One more honesty belongs to the date family, and it quietly sets up the census’s close: what a scalar call does with a missing value. Home scene: an empty coin purse — the pocket exists, the coin does not. The fee ledger’s paid_on waits empty on every unsettled fine — the null seat 3.2 named — and datediff(null, due) returns null, not a number, not zero: the null flows through a scalar call and comes out null. That is the standard behavior and the named dialect agrees, and it is exactly the right instinct to carry into the last family — because the aggregate five face the same question with higher stakes. When a whole column carries a null, does the average absorb it, skip it, or collapse? The scalar answer — propagate — turns out not to be the aggregate answer, and the difference is one of the exam’s standing traps. The ledger is waiting: five rows, amounts 60, 260, 70, 120 and 0. Time to collapse the column.' },
]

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
  { kind: 'para', text: 'Everything before this section kept one contract: one row in, one value out. The aggregate five break the contract on purpose, and the break is the whole point. Home scene: the piggy bank — you do not weigh one coin; you shake out the whole bank and say one number. avg(amount) takes the entire amount column of the fine ledger — every surviving row’s value at once — and answers with a single number for the relation. The five are named plainly, each with its plain gloss. **sum** adds the column, **avg** divides it, **max** and **min** pick its extremes, **count** counts it. Each takes one argument, the column, written bare inside the parentheses — avg(amount), not avg of some row. And the kind-shift has a timing consequence that the whole family hangs on: a scalar call rides the per-row pipeline, computing as each row passes; an aggregate call cannot run until every row is present, because its answer is about all of them. Hold that timing thought — the examination’s most famous aggregate trap is exactly this boundary, and it is priced at this section’s end.' },
  { kind: 'para', text: 'The ledger the census collapses is the chapter’s own. Seat 3.2 declared fee(mid, film, amount numeric(6,2), paid_on date) and its DML walk left five rows standing: m1’s Sahib at 60, m2’s Ravan at 260, m3’s pair at 70 and 120 after the raise, and m4’s Sahib at 0. The audit habit prices every number before it is used, and you can re-derive each one. The 70 and 120 are seat 3.2’s own witnesses (the m3 pair walked 40→70 and 90→120); the 260 is this census’s max; the 0 is its min; and m1’s 60 is the one-step recovery from the pinned total — 510 − 260 − 70 − 120 − 0 = 60. Two witnesses ride along for free: Cara’s pair rides doubled, the loan walk’s duplication witness carried into the fine ledger, and m4’s zero rides as the honest value that says returned on time — not value missing. The paid_on column travels with the rows unpinned; today’s census prices amounts only.' },
  { kind: 'table', caption: 'The fee ledger as seat 3.3 receives it: five rows over mid, film and amount (amount numeric(6,2), seat 3.2’s declaration; paid_on rides along unpinned). Cara’s two rows are the duplication witness. Divya’s zero is the honest value that will price min.', head: ['mid', 'film', 'amount'], rows: [
    ['m1', 'Sahib', '60'],
    ['m2', 'Ravan', '260'],
    ['m3', 'Vastra', '70'],
    ['m3', 'Ravan', '120'],
    ['m4', 'Sahib', '0'],
  ] },
  { kind: 'para', text: 'Walk the five in the order the census prices them, like emptying the piggy bank onto the table and counting in a line. **sum(amount)** is the whole column added: 60 + 260 = 320, then + 70 = 390, then + 120 = 510, then + 0 = 510 — four additions, one total, 510 rupees of outstanding fines. The zero contributes nothing to the sum, and that is correct: adding no money changes no total. But notice what the sum did NOT do — it did not skip the row; it added the row’s value, and the row’s value happens to be 0. The distinction sounds pedantic until the next walker makes it sharp.' },
  { kind: 'para', text: '**count(*)** returns 5 — and the asterisk is the tell. count(*) counts rows, never looking inside them, so Divya’s zero row counts exactly as much as Bala’s 260. The treasury holds five fine records, whatever the amounts say. Its sibling count(amount) counts values: it looks inside the rows and counts the non-null amounts — over this ledger, also 5, because every row carries an amount. The two walkers agree today and will part ways the day a null arrives — the trap priced a few paragraphs on. For now, hold the pairing: count(*) asks how many rows; count(amount) asks how many amounts. They are different questions that happen to share an answer on a clean ledger.' },
  { kind: 'para', text: '**avg(amount)** is the column’s center of mass — the fair-share number when sweets are shared evenly: sum over count, 510 ÷ 5 = 102 — exact, no rounding needed, which is why the pinned census can state it flat. The treasurer’s whole report is this one number: the club’s fines average 102 rupees. And the census’s calls compose when the world is less kind: a future ledger whose mean lands on 102.6 meets round from the math family, and the displayed answer is 103 — the toolbox assembling itself, exactly as Illustration 1 promised.' },
  { kind: 'para', text: '**max(amount)** and **min(amount)** pick the extremes: 260 and 0. Lay the coins in a line: the biggest and the smallest show themselves. The max is Bala’s Ravan row — the club’s most expensive fine, the number seat 3.4’s ground already knows. The min is Divya’s Sahib row, and here is the value-versus-void honesty the family turns on: 0 is a VALUE — returned on time, nothing due — sitting in a real row, and min reads the column’s smallest value, which is 0. A null would be treated differently: not as 0, not as a value at all, but as something to skip. min returning 0 says the club’s cheapest fine is free; min skipping nulls says an unpriced fine is invisible to the question. Two different silences, and only one of them is a zero.' },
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
  { kind: 'para', text: 'The sixth walker is where chapter 2 returns. count(distinct mid) reads the ledger’s mid column — m1, m2, m3, m3, m4 — collapses the duplicates first, and counts what survives: 4. Cara’s pair counts once. Like twins in matching shirts: two people, one different shirt. The collapse is an old friend wearing new syntax: chapter 2’s projection collapsed five city values to three, seat 3.1’s distinct clause collapsed the city column in a query, and now the same set law runs INSIDE the aggregate’s parentheses — the word distinct sits between count and its argument, and the engine deduplicates before counting. The mirror call, count(mid) without the distinct, is the bag count: 5, one per row. Five against four — the bag and the set, one call apart, and the ledger holds both answers because both are honest about what they counted.' },
  { kind: 'heading', text: 'The Retention Honesty: Bag Operators Keep Duplicates' },
  { kind: 'para', text: 'Now the census closes on its deepest law, and the club will pay for it. Chapter 2 proved a relation is a set — no duplicates — and seat 3.1 priced the set law at select distinct. But the fee ledger quietly broke the set law already: fee declares no primary key, and Cara’s two rows ride doubled. The aggregate five read the relation as it IS — duplicates and all — because they are bag operators, multiset arithmetic, the textbook’s standing warning being that one duplicated salary row inflates a payroll total without anyone noticing. Watch it happen on the club: the clerk’s terminal adds a sixth row — another Sahib fine for m1, priced 120, a fine the ledger’s shape was never too proud to hold. Nothing refuses it. Nothing collapses it. The bag simply grows by one row.' },
  { kind: 'para', text: 'Re-run the census over the bag of six and watch each walker move or hold. The sum adds the new 120: 510 becomes 630. The count adds the row: 5 becomes 6. The average divides the new sum by the new count: 630 ÷ 6 = 105 — and the average has MOVED, 102 → 105, without a single existing row changing. That is the retention honesty in one sentence: nothing about avg ignores duplicates; the duplicate is a row like any other row, and the average answers average-over-rows. The extremes hold — max stays 260, since 120 does not pass it; min stays 0, since the zero row survives. And count(distinct mid) stays 4, because the new row repeats m1: the set law still collapses what the bag law kept. One arrival, six walkers, three moved and three held — the full census is the instrument that sees exactly which is which.' },
  { kind: 'para', text: 'The set route is the honest reply, and it lives inside the same parentheses. sum(distinct amount) over the six-row bag collapses the duplicate 120 before adding — the distinct amounts are 0, 60, 70, 120 and 260 — and returns 510, against the bag’s 630. The bag and the set diverge by exactly the duplicated 120, no more and no less, and the query writer chooses which question to ask: sum(amount) answers what the ledger holds, sum(distinct amount) answers what the ledger’s distinct fines add to. The same choice applies to avg(distinct amount) — named and left to the exercises — and to the moral the exam prices: an aggregate is honest about the bag it was given, so the caller must be honest about which bag to give it. If you mean average-over-discs, the tool is distinct — or seat 3.4’s grouping engine, which slices before it aggregates.' },
  { kind: 'para', text: 'The last trap is the null one, promised since the date family closed. The aggregates skip nulls: sum, avg, max and min never see them, and the value-counts count only non-null values — while count(*) alone counts rows blind. On the pinned ledger nothing moves, because the ledger carries no null; run the hypothetical and the split appears: one fee row holding amount null leaves count(*) at 5, count(amount) at 4, and sum(amount) at 510 — the total unchanged, because a missing value contributes no money. The same skip drives avg’s denominator — it divides by the non-null count, not by 5 — and max and min ignore the void, so the extremes stay 260 and 0. Two boundary laws complete the trap. Count over an empty or all-null column returns 0 — the only walker with a number for nothing. But sum, avg, max and min return null over nothing, there being nothing to price. The display guard is coalesce, the standard’s first-non-null call: coalesce(amount, 0) in the select list shows the missing fine as 0, and the SQL ground’s own pattern — a sum wrapped in coalesce against a null-day — is exactly that guard at work.' },
  { kind: 'callout', tone: 'exam', title: 'The aggregate trap trio, priced on the club', text: 'First, distinct inside: count(distinct mid) = 4 against count(mid) = 5 — Cara’s pair collapses only when the word distinct sits inside the parentheses. Second, nulls skipped: one null amount leaves count(*) at 5, count(amount) at 4 and sum at 510 — count(*) never skips, the value-counts and the arithmetic walkers always do, and an all-null column returns 0 for count but null for sum. Third, the timing refusal: select film from fee where amount > avg(amount) is refused — where runs per row, avg needs all rows. The honest routes are the subquery form seat 3.4 opens (amount > (select avg(amount) from fee)) or the having clause, which filters after the aggregates run. GATE Section 9 and UGC NET Unit 4 ask all three as standing lines.' },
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
            'Take the calls one at a time, each its own one-line audit. The family is scalar, so no row order matters and every result stands alone — you check each line by hand as you go.',
            'So, the magnitude and the snap: abs(-40) = 40, the sign was direction; round(102.6) = 103, since 0.6 past the integer rounds up.',
            'Now, the pair and the remainder: ceil(2.1) = 3 — never looking down; floor(2.9) = 2 — never looking up; mod(7, 2) = 1, since 7 = 3 × 2 + 1.',
            'Check the ladder: power(2, 10) climbs 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024 — ten doublings, $2^{10} = 1024$.',
            'Hence the what-if column: over 60, 260, 70, 120, 0 the computed amount + 30 reads 90, 290, 100, 150, 30 — computed per row, nothing stored, seat 3.2’s update never re-run. The purse never changed; only the printed column did.',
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
            'Take the literals: three March dates of the declared year 2026 — the pair’s 2026-03-02, Bala’s Ravan 2026-03-05, the return wave 2026-03-12. Pin them on the kitchen calendar first; everything below reads off them.',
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
            'Take the column as a bag: five amounts — 60, 260, 70, 120, 0 — read row by row in the ledger’s walk order, the way you empty the piggy bank and line the coins up.',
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


const lesson33: Lesson = {
  id: 'db-function-census',
  number: '3.3',
  title: 'The Function Census: Math, Text, Date, Aggregates',
  concepts: [
          'The toolbox: scalar versus aggregate functions',
          'The math family: abs, round, ceil, floor, mod, power',
          'The text family: concat, upper, length, substring, replace, trim',
          'The date family: year, month, day, datediff, date_format, curdate',
          'The aggregate five over the fee ledger, with the retention honesty',
  ],
  objectives: [
          'Walk the four function families, with the MySQL 8 register as the named dialect',
          'Compute every pinned function walk on the club values, and audit it by hand',
          'Price the aggregate five on the ledger: sum 510, count 5, avg 102, max 260, min 0, count-distinct 4',
          'Apply the retention honesty: what a sixth row changes and what it does not',
          'Guard the null-skip trap with the coalesce bridge to grouping',
  ],
  prerequisites: ['db-ddl-dml-census'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-mysql-ref', 'cs-db-gate-s9'],
  blocks: [
    ...blocks33a,
    ...blocks33b,
    ...blocks33c,
  ],
}
