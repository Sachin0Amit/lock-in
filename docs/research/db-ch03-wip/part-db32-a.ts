import type { Block } from '../../../src/data/library/types'

function db32TypeLedgerSvg(): string {
  const rows: Array<[string, string, string, string]> = [
    ['char(n)', 'fixed-length string', "char(10) holds 'Avi' as 'Avi' + 7 spaces", '7 spaces appended'],
    ['varchar(n)', 'variable-length string', "varchar(10) holds 'Avi' as 'Avi'", '4 bytes of value, no pad'],
    ['int', 'exact integer', 'mid-count, join_year', 'whole numbers only'],
    ['smallint', 'narrow integer', 'a copy count', 'smaller range than int'],
    ['numeric(p,d)', 'exact decimal', 'numeric(3,1) holds 44.5', '3 digits total, 1 after the point'],
    ['real / double', 'approximate float', 'a measured rating', 'approximate arithmetic'],
    ['float(n)', 'float with precision', 'a scientific reading', 'at least n binary digits'],
  ]
  const W = 880
  const rowH = 46
  const top = 58
  const H = top + rows.length * rowH + 40
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The seven basic SQL types as a ledger plate: char, varchar, int, smallint, numeric, real and double, float, each with its law and its club witness; the char versus varchar contrast and the numeric precision geometry are called out">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the seven-type ledger — every declared column picks one row</text>`
  const cols: Array<[number, number, string]> = [
    [24, 130, 'type'],
    [162, 200, 'the law'],
    [370, 250, 'club witness'],
    [628, 240, 'the fine print'],
  ]
  for (const [x, w, label] of cols) {
    s += `<rect x="${x}" y="${top - 26}" width="${w}" height="24" fill="#2563eb"/>`
    s += `<text x="${x + w / 2}" y="${top - 9}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>`
  }
  rows.forEach((r, i) => {
    const y = top + i * rowH
    s += `<rect x="24" y="${y}" width="844" height="${rowH - 8}" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>`
    s += `<text x="32" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">${r[0]}</text>`
    s += `<text x="170" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${r[1]}</text>`
    s += `<text x="378" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r[2]}</text>`
    s += `<text x="636" y="${y + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${r[3]}</text>`
  })
  const gy = top + rows.length * rowH + 6
  s += `<text x="${W / 2}" y="${gy + 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">the two contrasts the exam drills: char pads, varchar does not — numeric(3,1) takes 44.5 but refuses 444.5 (four digits)</text>`
  s += '</svg>'
  return s
}

export const blocks32a: Block[] = [
  { kind: 'heading', text: 'The declaration: from querying to declaring' },
  {
    kind: 'para',
    text: 'Seat 3.1 performed a small sleight of hand that this seat now pays for: every query there — the five-row name walk, the join board, the union census — ran against tables that were never declared. The member table simply existed, five rows and three columns, as if it had always been there. A real database earns no such courtesy. Before a single row can be inserted, updated or queried, somebody must say what the table IS: which columns it carries, what type each column holds, which column or combination identifies a tuple beyond doubt. That act of saying is the Data Definition Language, and seat 3.2 is where the club finally signs its own paperwork.',
  },
  {
    kind: 'para',
    text: 'The split runs exactly along ch.1’s contract. Chapter 1 separated the SCHEMA — the permanent structure, the relation’s name, its attributes, their domains — from the INSTANCE — the transient contents, the tuples that occupy the structure at one moment. The DDL is the language of the schema: `create table` builds a structure, `alter table` rewrites one, `drop table` retires one. The DML is the language of the instance: `insert` places tuples, `update` revises them, `delete` removes them. The distinction is not pedantry — it is the difference between renovating a building and moving furniture inside it. Renovations are rare, deliberate and structural; furniture moves happen every day. The exam tests the split constantly, because confusing the two is the fastest way to destroy a database: there is no undo for `drop table`, and no `alter` will bring back a mis-declared domain’s data.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'DDL and DML',
    text: 'The **Data Definition Language (DDL)** is the SQL subset that defines and redefines the schema: `create table`, `alter table`, `drop table` and their kin. The **Data Manipulation Language (DML)** is the subset that moves the instance: `insert`, `update`, `delete` — with the query portion (`select`) sometimes called the DQL and handled by seat 3.1. In ch.1’s contract: the DDL writes the SCHEMA; the DML moves the INSTANCE. The two never swap jobs — a `create` cannot place rows and an `insert` cannot add a column.',
  },
  {
    kind: 'para',
    text: 'One more piece of ground before the census. The club’s world stays exactly as seat 3.1 left it: the member table (Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi), the loan ledger (Sahib, Ravan, Vastra riding their mids), the fee ledger with its five rows summing 510, the screening rotation across halls Alpha, Beta and Gamma. What changes in this seat is not the world but its paperwork: by the end of this lesson, all of it is DECLARED — every column typed, every key named, every relationship written as a reference the engine itself will police. The club year is 2026 throughout, and every date the DDL meets carries that year.',
  },
  { kind: 'heading', text: 'The type census: seven basic types' },
  {
    kind: 'para',
    text: 'A column’s type is its domain made enforceable — the set of values the engine will accept, minus everything else. SQL’s basic type census, the one this book pins and the exam drills, counts seven entries: `char(n)`, `varchar(n)`, `int`, `smallint`, `numeric(p,d)`, `real`/`double precision`, and `float(n)`. Each is a different trade between exactness, space and honesty, and each gets a club witness so the census is never memorized as a bare list.',
  },
  {
    kind: 'para',
    text: 'The string pair comes first because their contrast is the exam’s favorite. `char(n)` is the FIXED-LENGTH law: the engine stores exactly n characters, padding with spaces if the value falls short. Declare `name char(10)` and insert "Avi" — the engine stores "Avi" followed by seven trailing spaces, because the cell is ten characters wide no matter what walks into it. `varchar(n)` is the VARIABLE-LENGTH contract: the value occupies only the characters it actually carries — "Avi" costs four, not ten — with n as the ceiling, never the bill. The fixed form buys predictability (every row the same width, which old storage engines loved) and pays in padding; the variable form buys space and pays in a small per-value length record. Modern practice leans varchar for almost everything human-named, and the club follows: `name varchar(20)` holds "Ana" and "Divya" at their own lengths, no padding anywhere.',
  },
  {
    kind: 'para',
    text: 'The exact-decimal entry gets the most arithmetic, because its precision notation is a standing GATE trap. `numeric(p,d)` declares p TOTAL digits, d of them after the decimal point. `numeric(3,1)` — three digits total, one after the point — stores 44.5 exactly: two digits before the point, one after, three in all. It cannot store 444.5: four digits before the point would need precision 4, and the declaration refuses it. The same geometry explains the fee ledger’s home, `amount numeric(6,2)`: up to six digits with two after the point, so 260.00 fits and 123456.78 does not (eight digits). The float family — `real`, `double precision`, `float(n)` — trades that exactness for range: approximations good for measured quantities, never for money the club actually owes, because an approximate fine is a fine nobody can settle. And `int` versus `smallint` split the integer range by width: both exact, whole-number only, `smallint` the narrower cage for counts that will never grow large — a copy count, say, against a library-wide transaction id.',
  },
  {
    kind: 'figure',
    caption:
      'The seven-type ledger, each row with its law and its club witness. The two contrasts the exam drills ride the callout: char pads and varchar does not; numeric(3,1) stores 44.5 exactly (three digits, one after the point) but refuses 444.5, whose four digits exceed the declared precision.',
    svg: db32TypeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'One special value sits outside the census and inside every column that permits it: null, the ABSENT value. Null is not zero, not the empty string, not "unknown by default" — it is the honest marker that this cell carries no value at all, whether because the value does not exist, is not yet known, or does not apply. Seat 3.1 already priced null’s three-valued behavior in the where clause; this seat meets it earlier, at declaration time, because every type declaration implicitly answers the question "may this column be absent?" — and seat 3.5’s not-null constraint turns that implicit answer into an explicit promise. The type census and null together are the raw material of the create-table walk that follows.',
  },
  { kind: 'heading', text: 'The date family, and the two string hazards' },
  {
    kind: 'para',
    text: 'The census’s seven types carry the club’s numbers and names, but the club’s most honest column type sits beside them: `date`, the type the loan ledger’s `due` column already declared and the fee ledger’s `paid_on` borrows. SQL’s date family has three standing entries and the club uses exactly one of them well: `date` — a calendar day with no clock attached ("2026-03-12" is a DATE, the day Esha’s Sahib loan falls due); `time` — a clock reading with no day; `timestamp` (called `datetime` in some dialects) — the two fused, the instant a payment actually landed. The club pins the plain date everywhere: a due date is a day, not a moment, and the year is 2026 throughout. The engine stores dates in a canonical internal form and prints them in the ISO shape the club writes — year, dash, month, dash, day — which is why seat 3.3’s date functions (year, month, day, datediff) can decompose them without any parsing ceremony.',
  },
  {
    kind: 'para',
    text: 'The string types carry two hazards the declaration cannot fix and the WRITER must. First, the quote problem: SQL string literals are single-quoted, so a name carrying an apostrophe — the patron "O’Brien", if the club ever signs one — cannot be typed naively, because the second quote closes the string early and the rest of the name becomes syntax. The SQL law is the doubled quote ("O’’Brien" inside the literal), and every modern driver instead ships values as parameters — seat 3.6’s prepared wall — so the apostrophe arrives as DATA, inert. The forward link is deliberate: the same early-quote mechanics that make O’Brien hard to type make the injection possible when the input is hostile; the defense is the same wall. Second, the empty-string-versus-null honesty: a varchar cell holding "" is a PRESENT value (a name that is zero characters long — the engine stored it, the comparison `name = ""` finds it), while a null name is the ABSENT value (`name = ""` does not match it — three-valued logic, seat 3.1’s ladder). The exam drills the distinction as a standing pair: which rows does `where city = ""` find? Exactly the rows where somebody stored an empty city — never the rows where city was never given.',
  },
  {
    kind: 'table',
    caption: 'The club’s declared columns, each with its type and the census law it exercises.',
    head: ['table.column', 'declared type', 'the law it carries', 'a live value'],
    rows: [
      ['member.mid', 'varchar(4)', 'variable-length, ceiling 4', '"m3"'],
      ['member.name', 'varchar(20)', 'variable-length, no padding', '"Divya"'],
      ['member.city', 'varchar(15)', 'variable-length, ceiling 15', '"Nashik"'],
      ['loan.due', 'date', 'calendar day, club year 2026', '"2026-03-12"'],
      ['fee.amount', 'numeric(6,2)', '6 digits total, 2 after the point', '260.00'],
      ['fee.paid_on', 'date', 'the day the fine was recorded', '"2026-03-11"'],
    ],
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The type-census GATE set',
    text: 'The Section 9 sets drill the census three ways: identify the type that fits a stated value ("a product code of fixed width 8" — char(8); "a salary to the rupee" — numeric, never float); compute the numeric-geometry refusal (which value breaks numeric(3,1) — 444.5, four digits); and pick the row count a where clause returns over typed values (the empty-string-versus-null pair). The club’s six columns above are the practice roster — each is one question shape, and the census table is its answer key.',
  },
  {
    kind: 'derivation',
    title: 'The numeric-geometry refusal, proved digit by digit',
    statement:
      'A column is declared `numeric(3,1)` — three total digits, one after the point. Claim: 44.5 is stored exactly, 444.5 is refused, and the rule generalizes to any numeric(p,d) declaration.',
    steps: [
      {
        label: 'Count the digits before the point',
        formula: 'p - d = 3 - 1 = 2',
        explanation:
          'The declaration splits the precision budget: of the 3 total digits, 1 lives after the point, leaving exactly 2 for the whole-number part. The integer range of numeric(3,1) is therefore -99.9 to 99.9.',
      },
      {
        label: 'Test 44.5 against the budget',
        formula: '44.5: 2 digits before, 1 after — fits',
        explanation:
          'Two whole-number digits (4, 4) and one decimal digit (5): the value uses the whole budget and nothing more, so the engine stores it EXACTLY — no rounding, no approximation, the exact-decimal promise kept.',
      },
      {
        label: 'Test 444.5 against the budget',
        formula: '444.5: 3 digits before — exceeds p - d = 2',
        explanation:
          'Three whole-number digits need precision 4 total (numeric(4,1) would take it). The engine refuses the insert outright: a stored value that silently rounded 444.5 to 99.9 would corrupt the ledger — refusal is the only honest verdict.',
      },
      {
        label: 'Generalize to any numeric(p,d)',
        formula: 'whole-part ≤ p - d, decimals = d',
        explanation:
          'The same two-line test prices every declaration: numeric(6,2) takes 5 whole digits and 2 decimal digits (the fee amount’s home — 260.00 fits, 123456.78 does not); numeric(4,0) is an integer with a fixed display width.',
      },
    ],
    result:
      'The numeric(p,d) declaration is a two-number budget: p - d digits before the point, d after. 44.5 fits numeric(3,1) exactly; 444.5 exceeds the whole-part budget and is refused — and the refusal, not a silent round, is what makes the type exact.',
  },
]
