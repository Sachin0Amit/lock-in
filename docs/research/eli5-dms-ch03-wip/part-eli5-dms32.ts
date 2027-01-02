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
  { kind: 'heading', text: 'The declaration: from asking to declaring' },
  {
    kind: 'para',
    text: 'Seat 3.1 pulled a small trick, and this seat now pays for it. Every query there — the five-row name walk, the join board, the union census — ran on tables nobody had declared. The member table simply existed. Five rows, three columns, as if it had always been there. A real database earns no such courtesy. Before a single row can be inserted, updated or queried, somebody must say what the table IS: which columns it carries, what type each column holds, which column or combination identifies a tuple beyond doubt. That act of saying has a name: the **Data Definition Language (DDL)** — SQL’s declaring half. Seat 3.2 is where the club finally signs its own paperwork.',
  },
  {
    kind: 'para',
    text: 'The split runs exactly along ch.1’s contract. Chapter 1 separated the SCHEMA — the permanent structure, the relation’s name, its attributes, their domains — from the INSTANCE — the transient contents, the tuples that occupy the structure at one moment. Picture the club’s printed notice board: the shelf names are painted on. That is the schema. Picture the day’s borrowings penciled onto a slip. That is the instance. The DDL is the language of the schema: ‘create table’ builds a structure, ‘alter table’ rewrites one, ‘drop table’ retires one. The **Data Manipulation Language (DML)** — SQL’s moving half — is the language of the instance: ‘insert’ places tuples, ‘update’ revises them, ‘delete’ removes them. The distinction is not pedantry. It is the difference between renovating a building and moving furniture inside it. Renovations are rare, deliberate and structural. Furniture moves happen every day. The exam tests the split constantly, because confusing the two is the fastest way to destroy a database: there is no undo for ‘drop table’, and no ‘alter’ will bring back a mis-declared domain’s data.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'DDL and DML',
    text: 'The **Data Definition Language (DDL)** is the SQL subset that defines and redefines the schema: ‘create table’, ‘alter table’, ‘drop table’ and their kin. The **Data Manipulation Language (DML)** is the subset that moves the instance: ‘insert’, ‘update’, ‘delete’ — with the query portion (‘select’) sometimes called the DQL and handled by seat 3.1. In ch.1’s contract: the DDL writes the SCHEMA; the DML moves the INSTANCE. The two never swap jobs — a ‘create’ cannot place rows and an ‘insert’ cannot add a column. In five-year-old words: the DDL is the toy-box builder. It makes the boxes, and it can change a box’s shape. The DML is the tidying helper. It puts toys in, swaps them around, and takes them out. The builder never tidies. The tidier never builds.',
  },
  {
    kind: 'para',
    text: 'One more piece of ground before the census. The club’s world stays exactly as seat 3.1 left it. The member table holds Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi. The loan ledger rides with Sahib, Ravan and Vastra on their mids. The fee ledger keeps its five rows summing 510. The screenings rotate across halls Alpha, Beta and Gamma. What changes in this seat is not the world but its paperwork. By the end of this lesson, all of it is DECLARED: every column typed, every key named, every relationship written as a reference the engine itself will police. The club year is 2026 throughout. Every date the DDL meets carries that year.',
  },
  { kind: 'heading', text: 'The type census: seven basic types' },
  {
    kind: 'para',
    text: 'A column’s type is its domain made enforceable — the set of values the engine will accept, minus everything else. Picture a shape-sorter toy. Each hole takes one shape of block. Push a triangle at a round hole, and the lid says no. A column’s type is that lid. SQL’s basic type census, the one this book pins and the exam drills, counts seven entries: ‘char(n)’, ‘varchar(n)’, ‘int’, ‘smallint’, ‘numeric(p,d)’, ‘real’/‘double precision’, and ‘float(n)’. Each is a different trade between exactness, space and honesty. Each gets a club witness too, so the census is never memorized as a bare list.',
  },
  {
    kind: 'para',
    text: 'The string pair comes first because their contrast is the exam’s favorite. Picture a printed admission form with exactly ten little boxes for the name. ‘char(n)’ is that form: the FIXED-LENGTH law. The engine stores exactly n characters, padding with spaces if the value falls short. Declare ‘name char(10)’ and insert "Avi" — the engine stores "Avi" followed by seven trailing spaces. The cell is ten characters wide, no matter what walks into it. ‘varchar(n)’ is the VARIABLE-LENGTH contract. It is a strip of paper you trim to fit. The value occupies only the characters it actually carries — "Avi" costs four, not ten — with n as the ceiling, never the bill. The fixed form buys predictability (every row the same width, which old storage engines loved) and pays in padding. The variable form buys space and pays in a small per-value length record. Modern practice leans varchar for almost everything human-named, and the club follows: ‘name varchar(20)’ holds "Ana" and "Divya" at their own lengths, no padding anywhere.',
  },
  {
    kind: 'para',
    text: 'The exact-decimal entry gets the most arithmetic, because its precision notation is a standing GATE trap. ‘numeric(p,d)’ declares p TOTAL digits, d of them after the decimal point. So ‘numeric(3,1)’ — three digits total, one after the point — stores 44.5 exactly: two digits before the point, one after, three in all. It cannot store 444.5. Four digits before the point would need precision 4, and the declaration refuses it. The same geometry explains the fee ledger’s home, ‘amount numeric(6,2)’: up to six digits with two after the point, so 260.00 fits and 123456.78 does not (eight digits). The float family — ‘real’, ‘double precision’, ‘float(n)’ — trades that exactness for range: approximations good for measured quantities, never for money the club actually owes. Why never for money? An approximate fine is a fine nobody can settle. And ‘int’ versus ‘smallint’ split the integer range by width: both exact, whole-number only. ‘smallint’ is the narrower cage for counts that will never grow large — a copy count, say, against a library-wide transaction id.',
  },
  {
    kind: 'figure',
    caption:
      'The seven-type ledger: each row carries its law and its club witness. The two contrasts the exam drills ride the amber strip: char pads and varchar does not; numeric(3,1) stores 44.5 exactly (three digits, one after the point) but refuses 444.5, whose four digits exceed the declared precision.',
    svg: db32TypeLedgerSvg(),
  },
  {
    kind: 'para',
    text: 'One special value sits outside the census and inside every column that permits it: **null**, the ABSENT value. Null is not zero. It is not the empty string. It is not "unknown by default". It is the honest marker that this cell carries no value at all — whether because the value does not exist, is not yet known, or does not apply. Seat 3.1 already priced null’s three-valued behavior in the where clause. This seat meets it earlier, at declaration time. Why? Every type declaration implicitly answers the question "may this column be absent?" — and seat 3.5’s not-null constraint turns that implicit answer into an explicit promise. The type census and null together are the raw material of the create-table walk that follows.',
  },
  { kind: 'heading', text: 'The date family, and the two string hazards' },
  {
    kind: 'para',
    text: 'The census’s seven types carry the club’s numbers and names. But the club’s most honest column type sits beside them: **date**, the calendar-day type. The loan ledger’s ‘due’ column already declared it, and the fee ledger’s ‘paid_on’ borrows it. SQL’s date family has three standing entries, and the club uses exactly one of them well. ‘date’ — a calendar day with no clock attached ("2026-03-12" is a DATE, the day Esha’s Sahib loan falls due). ‘time’ — a clock reading with no day. ‘timestamp’ (called ‘datetime’ in some dialects) — the two fused, the instant a payment actually landed. The club pins the plain date everywhere. Why? A due date is a day, not a moment. And the year is 2026 throughout. The engine stores dates in a canonical internal form and prints them in the ISO shape the club writes — year, dash, month, dash, day. That is why seat 3.3’s date functions (year, month, day, datediff) can decompose them without any parsing ceremony.',
  },
  {
    kind: 'para',
    text: 'The string types carry two hazards the declaration cannot fix and the WRITER must. First, the quote problem. SQL string literals are single-quoted. So a name carrying an apostrophe — the patron "O’Brien", if the club ever signs one — cannot be typed naively. The second quote closes the string early, and the rest of the name becomes syntax. The SQL law is the doubled quote ("O’’Brien" inside the literal). Every modern driver instead ships values as parameters — seat 3.6’s prepared wall — so the apostrophe arrives as DATA, inert. The forward link is deliberate: the same early-quote mechanics that make O’Brien hard to type make the injection possible when the input is hostile, and the defense is the same wall. Second, the empty-string-versus-null honesty. A varchar cell holding "" is a PRESENT value — a name that is zero characters long. The engine stored it, and the comparison ‘name = ""’ finds it. A null name is the ABSENT value: ‘name = ""’ does not match it — three-valued logic, seat 3.1’s ladder. The exam drills the distinction as a standing pair: which rows does ‘where city = ""’ find? Exactly the rows where somebody stored an empty city. Never the rows where city was never given.',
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
    text: 'The Section 9 sets drill the census three ways. One: identify the type that fits a stated value ("a product code of fixed width 8" — char(8); "a salary to the rupee" — numeric, never float). Two: compute the numeric-geometry refusal (which value breaks numeric(3,1) — 444.5, four digits). Three: pick the row count a where clause returns over typed values (the empty-string-versus-null pair). The club’s six columns above are the practice roster. Each is one question shape, and the census table is its answer key.',
  },
  {
    kind: 'derivation',
    title: 'The numeric-geometry refusal, proved digit by digit',
    statement:
      'A column is declared ‘numeric(3,1)’ — three total digits, one after the point. Claim: 44.5 is stored exactly, 444.5 is refused, and the rule generalizes to any numeric(p,d) declaration.',
    steps: [
      {
        label: 'Count the digits before the point',
        formula: 'p - d = 3 - 1 = 2',
        explanation:
          'The declaration splits the precision budget. Of the 3 total digits, 1 lives after the point. That leaves exactly 2 for the whole-number part. So the integer range of numeric(3,1) is -99.9 to 99.9.',
      },
      {
        label: 'Test 44.5 against the budget',
        formula: '44.5: 2 digits before, 1 after — fits',
        explanation:
          'Two whole-number digits (4, 4) and one decimal digit (5). The value uses the whole budget and nothing more. So the engine stores it EXACTLY — no rounding, no approximation, the exact-decimal promise kept.',
      },
      {
        label: 'Test 444.5 against the budget',
        formula: '444.5: 3 digits before — exceeds p - d = 2',
        explanation:
          'Three whole-number digits need precision 4 total (numeric(4,1) would take it). The engine refuses the insert outright. Why refuse? A stored value that silently rounded 444.5 to 99.9 would corrupt the ledger — refusal is the only honest verdict.',
      },
      {
        label: 'Generalize to any numeric(p,d)',
        formula: 'whole-part ≤ p - d, decimals = d',
        explanation:
          'The same two-line test prices every declaration. numeric(6,2) takes 5 whole digits and 2 decimal digits — the fee amount’s home, where 260.00 fits and 123456.78 does not. numeric(4,0) is an integer with a fixed display width.',
      },
    ],
    result:
      'The numeric(p,d) declaration is a two-number budget: p - d digits before the point, d after. 44.5 fits numeric(3,1) exactly. 444.5 exceeds the whole-part budget and is refused — and the refusal, not a silent round, is what makes the type exact.',
  },
]

function db32LifecycleSvg(): string {
  const stations: Array<[string, string, string, string]> = [
    ['create table fee', '0 rows', 'the structure exists, empty', '#2563eb'],
    ['insert × 5', '5 rows', 'the ledger fills: 60, 260, 70, 120, 0', '#059669'],
    ['update +30 (m3)', '5 rows', 'the m3 pair walks 40→70, 90→120', '#d97706'],
    ['delete amount = 0', '4 rows', "m4's zero row leaves", '#dc2626'],
    ['drop table fee', '—', 'the relation itself is gone', '#1e293b'],
  ]
  const W = 880
  const stW = 156
  const gap = 22
  const x0 = (W - (stations.length * stW + (stations.length - 1) * gap)) / 2
  const y0 = 96
  const H = 250
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The fee table lifecycle walked on five stations: create table empties in zero rows, insert fills five rows summing 510, the update walks the m3 pair 40 to 70 and 90 to 120, delete removes the zero row leaving four, drop removes the relation itself">`
  s += `<text x="${W / 2}" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the fee table’s whole life — row counts at every station</text>`
  s += `<line x1="${x0 - 6}" y1="${y0 + 100}" x2="${x0 + stations.length * (stW + gap) - gap + 6}" y2="${y0 + 100}" stroke="#64748b" stroke-width="1.4"/>`
  s += `<polygon points="${x0 + stations.length * (stW + gap) - gap + 6},${y0 + 100} ${x0 + stations.length * (stW + gap) - gap - 4},${y0 + 96} ${x0 + stations.length * (stW + gap) - gap - 4},${y0 + 104}" fill="#64748b"/>`
  stations.forEach((st, i) => {
    const x = x0 + i * (stW + gap)
    s += `<rect x="${x}" y="${y0}" width="${stW}" height="78" rx="8" fill="#ffffff" stroke="${st[3]}" stroke-width="2"/>`
    s += `<rect x="${x}" y="${y0}" width="${stW}" height="22" rx="8" fill="${st[3]}"/>`
    s += `<text x="${x + stW / 2}" y="${y0 + 15}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">${st[0]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 44}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">${st[1]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 60}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#334155" text-anchor="middle">${st[2].length > 34 ? st[2].slice(0, 33) : st[2]}</text>`
    s += `<text x="${x + stW / 2}" y="${y0 + 72}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="#334155" text-anchor="middle">${st[2].length > 34 ? st[2].slice(33) : ''}</text>`
    if (i < stations.length - 1) {
      const ax = x + stW + 3
      s += `<text x="${ax + (gap - 6) / 2}" y="${y0 + 46}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155" text-anchor="middle">→</text>`
    }
  })
  s += `<text x="${W / 2}" y="${H - 16}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#d97706" text-anchor="middle" font-weight="bold">DDL moves the first and last stations (create, drop); DML moves the middle three (insert, update, delete)</text>`
  s += '</svg>'
  return s
}

export const blocks32b: Block[] = [
  { kind: 'heading', text: 'CREATE TABLE: the club declares itself' },
  {
    kind: 'para',
    text: 'The create-table statement is the DDL’s centerpiece. Its shape deserves a slow read before any club table leans on it. Picture the club filling out its own admission form, in triplicate, before a single member row may exist. A declaration names the relation. Then it lists its attributes, each with its domain from the census. Finally it adds the integrity clauses: which column(s) identify a tuple, which columns reference other tables. Everything after the closing parenthesis is a PROMISE the engine keeps forever. Not documentation. Not convention. An enforced contract that refuses every row that breaks it.',
  },
  { kind: 'algorithm', title: 'The member table, declared', lines: [{ code: "create table member (" }, { code: "  mid varchar(4)," }, { code: "  name varchar(20)," }, { code: "  city varchar(15)," }, { code: "  primary key (mid)" }, { code: ")" }], note: 'Three columns, each from the seven-type census, plus the identification clause: mid is the primary key — ch.2’s identification craft made enforceable.' },
  {
    kind: 'para',
    text: 'The member declaration prices three decisions at once. First, the domains. mid is varchar(4), because every club id ("m1" through "m6") is short. name is varchar(20), because human names fit twenty characters and padding is waste. city is varchar(15), because "Nashik" is the longest name the club knows. Second, the primary key: ‘(mid)’ names the attribute whose value identifies a member tuple beyond doubt — Ana appears once under m1, always. Third, what is NOT declared: no not-null clauses yet (seat 3.5 makes those promises explicit), and no references (member references nothing — it is the club’s root table).',
  },
  { kind: 'algorithm', title: 'The loan table, declared with its reference', lines: [{ code: "create table loan (" }, { code: "  mid varchar(4)," }, { code: "  film varchar(20)," }, { code: "  genre varchar(12)," }, { code: "  due date," }, { code: "  primary key (mid, film)," }, { code: "  foreign key (mid) references member(mid)" }, { code: ")" }], note: 'Four columns. The identification is a PAIR — one member may borrow two films, so mid alone cannot name a loan tuple. And the foreign key writes ch.2’s referential craft as an engine-enforced reference.' },
  {
    kind: 'para',
    text: 'The loan declaration carries the seat’s two deepest ideas. The primary key here is a COMPOSITE — ‘(mid, film)’ — because the club’s own history demands it. Cara holds Vastra and Ravan at once, so no single column distinguishes her two loans. The PAIR does, and ch.2’s pair-identification witness becomes a declaration. The foreign key clause is the newer idea: ‘foreign key (mid) references member(mid)’ tells the engine that every value in loan.mid must exist in member.mid. The referential integrity ch.2 proved by hand (the m9 refusal) now costs one line of DDL — and the engine enforces it itself, forever, on every insert. The fee table completes the paperwork the same way — ‘create table fee (mid varchar(4), film varchar(20), amount numeric(6,2), paid_on date)’ — its amount column finally carrying the exact-decimal home the census promised it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Declare the club: the three create-table walks.',
    steps: [
      'Take the three relations ch.2 identified — member (the people), loan (the borrowings), fee (the fines owed). Write each one’s declaration from its ch.2 heading alone.',
      'So, member gets mid varchar(4), name varchar(20), city varchar(15), primary key (mid) — three columns, one identification clause, no references.',
      'Now, loan gets its four columns mid, film, genre, due — with primary key (mid, film), because Cara’s two simultaneous loans force the composite, and foreign key (mid) references member(mid), because every borrower must exist.',
      'Check fee too: mid, film, amount numeric(6,2), paid_on date — the pair (mid, film) also its key, since one loan carries one fine. Amount is typed exact-decimal, because money that is approximate is money that cannot be settled.',
      'Hence the club is declared: 3 tables, 3 + 4 + 4 columns, 2 composite keys and 2 foreign-key references — every ch.2 witness now written as engine-enforced paperwork.',
    ],
    answer: '3 declared tables carrying 11 columns, 2 composite primary keys, 2 foreign keys',
  },
  { kind: 'heading', text: 'The lifecycle: five stations, one table' },
  {
    kind: 'para',
    text: 'The fee table’s whole life — from nothing to nothing — walks the DDL and DML stations in one picture. Pin the picture, because the exam asks for row counts at every station. ‘create table fee’ opens the life: the relation EXISTS with zero rows — a filled ledger with no entries. The five inserts fill it: Ana’s 60, Bala’s 260, Cara’s 70 and 120, Divya’s 0 — the five-row ledger summing 510 that seats 3.3 and 3.4 will aggregate. The update revises without adding: the m3 pair walks 40→70 and 90→120, still five rows. The delete removes without revising: m4’s zero-amount row leaves, four remain. And ‘drop table fee’ ends the life — not four rows gone, not five, but the RELATION ITSELF, structure and contents together, from the catalog entirely.',
  },
  {
    kind: 'figure',
    caption:
      'The fee table’s lifecycle at five stations. create table holds 0 rows (structure without contents — the schema exists, the instance is empty). The five inserts fill it to the 510-sum ledger. The +30 update walks the m3 pair 40→70 and 90→120 at five rows. The amount-equals-zero delete leaves four. drop table removes the relation itself. DDL owns the first and last stations; DML owns the middle three.',
    svg: db32LifecycleSvg(),
  },
  {
    kind: 'para',
    text: 'The lifecycle also fixes the delete-versus-drop distinction that the exam turns into a standing trap. ‘delete from fee where amount = 0’ is DML: it removes ROWS matching a predicate — m4’s row — and the table, now four rows, lives on, ready to receive inserts. ‘drop table fee’ is DDL: it removes the relation from the schema — rows, structure, declaration, everything — and after it, even ‘select * from fee’ fails, because there is no fee for the select to read. Delete empties. Drop erases. The transaction echo is named here on purpose: a ‘drop’ inside a transaction can still be rolled back before commit (ch.8’s doorstep — the all-or-nothing contract), but once committed, the erasure is total. Renovations are rare and structural; the club treats them that way.',
  },
  { kind: 'heading', text: 'The insert forms: three ways rows arrive' },
  {
    kind: 'para',
    text: 'Seat 3.1’s first insert walked the plain VALUES form. But the DML gives the insert three shapes, and the club exercises all of them. The BULK form ships several tuples in one statement — ‘insert into member values ("m6", "Farid", "Pune"), ("m7", "Gita", "Delhi")’. The engine places both or neither. Why? The multi-row insert is atomic as a unit (ch.8’s contract in miniature). And a duplicate mid ANYWHERE in the list refuses the WHOLE statement, not just the offending row. The member census would walk five to seven in one statement, and the duplicate-refusal arithmetic works identically at bulk scale — the wall does not care how many rows travel together.',
  },
  {
    kind: 'para',
    text: 'The COLUMN-LIST form names the columns that receive values: ‘insert into fee (mid, film, amount) values ("m5", "Sahib", 15)’ — three values, three named columns. The fourth column, ‘paid_on’, is simply omitted. What does the engine store there? Null — the absent value — unless the declaration carries a default, in which case the default. The form is how partial records arrive honestly. The club knows the fine amount at booking time but not the payment date. The column-list insert says exactly that: these three cells are known, the rest is absent. The exam prices the form by asking what the omitted column holds, and the answer is always one of two: the declared default, or null. Never zero. Zero is a PRESENT value a writer would have to type, and the DML never invents present values.',
  },
  {
    kind: 'para',
    text: 'The third shape is the INSERT-SELECT revisited at depth: ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’. The select is a full seat-3.1 query — predicates, joins, even order by are legal inside. Its RESULT is what the insert receives, column by column in position order. Now the arithmetic the pins demand. The where gate passes exactly the two loan rows due 12 March: the m3 Vastra and the m3 Ravan (Ana’s Sahib fell due 02 March, Bala’s Ravan 05 March, Divya’s Sahib 02 March). So TWO zero-fee rows arrive, and the ledger walks five to seven. One honest constraint rides the shape: the select’s column COUNT and TYPES must match the target — three columns here, numeric-compatible amount. The engine refuses an arity mismatch exactly as ch.2’s union arity law refused misaligned unions. The query engine and the manipulation engine are one engine, and this shape is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the bulk insert against the duplicate wall.',
    steps: [
      'Take the two-row bulk insert: insert into member values ("m6", "Farid", "Pune"), ("m1", "Fake Ana", "Surat") — one legal row and one forged row, traveling together in a single statement.',
      'So, the engine checks EVERY tuple before placing any. m6 is new — legal. m1 already identifies Ana — the wall stands.',
      'Now, the refusal is WHOLESALE: the statement fails, m6 does NOT sneak in, and the member census stays at five. Atomicity means all-or-nothing — even for the innocent row.',
      'Check the honest rerun, shipping m6 alone: the census walks to six, Pune reads 3 / Delhi 2 / Nashik 1, exactly as the pin walks.',
      'Hence the bulk form costs nothing when clean and refuses everything when dirty — the wall’s verdict binds the whole statement, never the single row.',
    ],
    answer: 'the two-row bulk insert is refused whole (m1 collides); the clean rerun walks the census to six',
  },
  {
    kind: 'table',
    caption: 'The lifecycle with the ledger sum at every station — row count AND sum, the exam’s double ledger.',
    head: ['station', 'rows', 'fee sum', 'the arithmetic'],
    rows: [
      ['create table fee', '0', '—', 'structure without contents'],
      ['insert × 5', '5', '510', '60 + 260 + 40 + 90 + 0'],
      ['update +30 where mid = m3', '5', '570', '510 + 30 × 2 matched rows'],
      ['delete where amount = 0', '4', '570', 'a zero row leaves; the sum untouched'],
      ['insert-select (2 zero rows)', '6', '570', 'zeros add rows, never rupees'],
      ['drop table fee', '0', '—', 'the relation itself retires'],
    ],
  },

  {
    kind: 'para',
    text: 'One quiet marvel rides the lifecycle’s last station. After ‘drop table fee’, the fee rows are gone and the fee STRUCTURE is gone. But the **CATALOG** — the database’s own dictionary of what exists — survives and remembers everything else. member and loan remain declared, their columns and types and keys intact, every constraint and privilege still on file. The catalog is itself queryable — seat 3.5’s information_schema note names it — and it is the reason the DDL’s promises can be enforced at all. The engine consults its own dictionary before every statement, and the dictionary is kept by the same DDL this seat walks. Declare a table and the catalog grows. Alter it and the catalog is edited. Drop it and the entry is removed. Schema work is catalog work, and the catalog is the schema.',
  },
]

function db32InsertSelectSvg(): string {
  const W = 880
  const H = 300
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The insert-select board: the loan table on the left with two rows due 2026-03-12 highlighted, the select pipeline carrying mid, film and the literal 0 across, and the fee table on the right receiving exactly two new zero rows">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">insert into fee (select mid, film, 0 from loan where due = '2026-03-12') — two rows cross</text>`
  // loan table (left)
  s += `<rect x="40" y="70" width="300" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="40" y="70" width="300" height="24" fill="#2563eb"/>`
  s += `<text x="190" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">loan — where due = '2026-03-12'</text>`
  const loanRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '2026-03-02', false],
    ['m2', 'Ravan', '2026-03-05', false],
    ['m3', 'Vastra', '2026-03-12', true],
    ['m3', 'Ravan', '2026-03-12', true],
    ['m4', 'Sahib', '2026-03-02', false],
  ]
  loanRows.forEach((r, i) => {
    const y = 94 + i * 25
    if (r[3]) s += `<rect x="42" y="${y - 1}" width="296" height="23" fill="#d97706" opacity="0.25"/>`
    s += `<text x="60" y="${y + 14}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}</text>`
  })
  // pipeline arrow
  s += `<line x1="348" y1="145" x2="530" y2="145" stroke="#059669" stroke-width="2.5"/>`
  s += `<polygon points="530,145 518,139 518,151" fill="#059669"/>`
  s += `<text x="440" y="132" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="bold" fill="#059669" text-anchor="middle">select mid, film, 0</text>`
  s += `<text x="440" y="165" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#64748b" text-anchor="middle">2 rows survive the where gate</text>`
  // fee table (right)
  s += `<rect x="540" y="70" width="300" height="150" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>`
  s += `<rect x="540" y="70" width="300" height="24" fill="#059669"/>`
  s += `<text x="690" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">fee — after the insert-select</text>`
  const feeRows: Array<[string, string, string, boolean]> = [
    ['m1', 'Sahib', '60.00', false],
    ['m2', 'Ravan', '260.00', false],
    ['m3', 'Vastra', '70.00', false],
    ['m3', 'Ravan', '120.00', false],
    ['m4', 'Sahib', '0.00', false],
    ['m3', 'Vastra', '0.00', true],
    ['m3', 'Ravan', '0.00', true],
  ]
  feeRows.slice(0, 6).forEach((r, i) => {
    const y = 94 + i * 20
    if (r[3]) s += `<rect x="542" y="${y - 1}" width="296" height="19" fill="#059669" opacity="0.22"/>`
    s += `<text x="560" y="${y + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#1e293b">${r[0]}   ${r[1]}   ${r[2]}${r[3] ? '  ← new' : ''}</text>`
  })
  s += `<text x="690" y="212" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#d97706" text-anchor="middle" font-weight="bold">+2 zero rows: (m3, Vastra, 0) and (m3, Ravan, 0)</text>`
  s += `<text x="${W / 2}" y="${H - 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the select runs first, its result feeds the insert — one statement, two tables touched, no values typed by hand</text>`
  s += '</svg>'
  return s
}

function db32DuplicateWallSvg(): string {
  const W = 640
  const H = 260
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The refused-duplicate panel: an insert of a second m1 row meets the primary key wall and is refused, while the original five member rows stand unchanged">`
  s += `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>`
  s += `<text x="${W / 2}" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">the primary key is a wall, not advice</text>`
  // incoming insert
  s += `<rect x="40" y="70" width="240" height="64" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>`
  s += `<text x="160" y="94" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626" text-anchor="middle">insert into member</text>`
  s += `<text x="160" y="116" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">values ('m1', 'Fake Ana', 'Surat')</text>`
  // wall
  s += `<rect x="300" y="60" width="26" height="90" fill="#dc2626"/>`
  s += `<text x="313" y="170" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">primary key (mid)</text>`
  // refused marker
  s += `<line x1="286" y1="88" x2="294" y2="112" stroke="#dc2626" stroke-width="3"/>`
  s += `<line x1="294" y1="88" x2="286" y2="112" stroke="#dc2626" stroke-width="3"/>`
  // member table standing
  s += `<rect x="360" y="70" width="240" height="150" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>`
  s += `<rect x="360" y="70" width="240" height="24" fill="#2563eb"/>`
  s += `<text x="480" y="87" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">member — untouched, 5 rows</text>`
  const members: Array<[string, string]> = [['m1', 'Ana'], ['m2', 'Bala'], ['m3', 'Cara'], ['m4', 'Divya'], ['m5', 'Esha']]
  members.forEach((r, i) => {
    const y = 100 + i * 23
    s += `<text x="380" y="${y + 12}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="#1e293b">${r[0]}   ${r[1]}${r[0] === 'm1' ? '   ← m1 already here' : ''}</text>`
  })
  s += `<text x="${W / 2}" y="${H - 20}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12.5" fill="#334155" text-anchor="middle">the engine refuses the whole insert: mid = 'm1' already identifies a tuple, and no update, warning or partial row ever lands</text>`
  s += '</svg>'
  return s
}

export const blocks32c: Block[] = [
  { kind: 'heading', text: 'The DML trio: insert, update, delete' },
  {
    kind: 'para',
    text: 'With the club declared, the instance can finally move. The DML’s three verbs are small enough to state in a breath and precise enough to run a ledger on. Picture the club’s address book: ‘insert’ adds a new friend’s page, ‘update’ fixes what a page says, ‘delete’ removes a page. Each verb gets its club walk below, with the exact row arithmetic the pins demand.',
  },
  {
    kind: 'para',
    text: '‘insert into member values ("m6", "Farid", "Pune")’ places one tuple. The member census walks five rows to six, and the city census that seat 3.1 pinned at Pune 2 / Delhi 2 / Nashik 1 becomes Pune 3, Delhi 2, Nashik 1. The values arrive IN COLUMN ORDER — mid, name, city — because without an explicit column list, the engine maps by position, not by name. The second insert never lands at all: ‘insert into member values ("m1", "Fake Ana", "Surat")’ names the primary key mid = "m1", and m1 already identifies Ana’s tuple. The engine refuses the WHOLE statement — no partial row, no warning-and-continue. Why so strict? The primary key is not advice; it is the identification promise. Ch.2’s identification craft ends exactly here: two tuples with the same key are not two facts. They are one fact written twice — and the DDL was built to make saying it twice impossible.',
  },
  {
    kind: 'para',
    text: 'The third insert shows the DML’s compositional power. The VALUES clause is optional, and a full ‘select’ may feed the insert instead: ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’. The select runs first. Two loan rows carry the 12 March due date — the m3 Vastra and the m3 Ravan — and the insert adds one zero-amount fee row for each. The fee ledger walks five rows to seven, the two new rows carrying the literal 0 in the amount column. Not fines yet. This is the club’s own accrual convention: a fine record opens at zero the day the due date passes unpaid. One statement, two tables touched, zero values typed by hand. The query engine and the manipulation engine are one engine.',
  },
  {
    kind: 'figure',
    caption:
      'The insert-select board. On the left, the loan table with its where gate — only the two rows due 2026-03-12 survive (the m3 Vastra and the m3 Ravan, highlighted). The select carries mid, film and the literal 0 across. On the right, the fee ledger receives exactly those two rows as zero fines, walking five rows to seven.',
    svg: db32InsertSelectSvg(),
  },
  {
    kind: 'para',
    text: '‘update’ revises in place. ‘update fee set amount = amount + 30 where mid = "m3"’ is the pin’s exact arithmetic. The where gate selects Cara’s two rows — Vastra at 40 and Ravan at 90 — and each walks up by 30, to 70 and 120. The row COUNT does not change (two rows before, two after). The VALUES do, and the ledger sum walks 510 to 570, because 30 was added twice — once per matched row. That "once per row" honesty is the update trap. Forget the where gate and ‘update fee set amount = amount + 30’ walks ALL five rows, the sum to 660, the club’s books quietly wrong. And ‘delete from fee where amount = 0’ closes the trio: exactly one row matches — Divya’s zero fine on Sahib — and the ledger walks seven to six in this seat’s post-insert world, or five to four in the pre-insert world the pins pin. The predicate discipline of seat 3.1 is not a query luxury. It is the safety catch on every write.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Walk the update arithmetic on the m3 pair.',
    steps: [
      'Take the fee ledger before the update: Ana’s Sahib fine at 60, Bala’s Ravan at 260, Cara’s Vastra at 40, Cara’s Ravan at 120, Divya’s Sahib at 0 — five rows summing 510.',
      'So, the statement is ‘update fee set amount = amount + 30 where mid = "m3"’. The where gate passes only mid = m3 — Cara’s two rows.',
      'Now, the arithmetic walks row by row: 40 + 30 = 70 for the Vastra row, and 90 + 30 = 120 for the Ravan row — two rows revised, none added, none removed.',
      'Check the ledger sum: 70 + 120 + 60 + 260 + 0 = 570 — exactly 30 added per matched row, twice, so 510 + 60 = 570.',
      'Hence the update walk lands at [70, 120] for the m3 pair and 570 for the sum — and without the where gate the same statement would have walked all five rows to 510 + 150 = 660.',
    ],
    answer: 'the m3 pair walks 40→70 and 90→120; the sum walks 510→570 (and 660 without the where gate)',
  },
  { kind: 'heading', text: 'ALTER and DROP: rewriting the schema' },
  {
    kind: 'para',
    text: 'The DML moves rows; the DDL moves structure. ‘alter table member add join_year int’ extends the member relation with a fourth column. Every existing tuple — Ana, Bala, Cara, Divya, Esha, and Farid if he has joined by now — instantly carries a join_year of null, because the club never recorded it. No data moves. No row is rewritten by hand. The SCHEMA changed, and the instance stretched to fit, null filling every cell the new column finds. The symmetric removals exist too — ‘alter table ... drop column’ retires a column (and its data with it) — and other alter forms rename columns and retune types. Each one is a renovation to the building while the furniture stays.',
  },
  {
    kind: 'para',
    text: '‘drop table fee’ is the DDL’s exit: the relation leaves the catalog entirely — structure, contents, declaration, every index and privilege attached to it. After the drop, ‘select * from fee’ is not an empty answer but an ERROR, because there is no fee table for the engine to read. The census table below fixes the whole seat’s vocabulary in one plate, and the GATE lens rides it: identifying which statement belongs to which language — and which statement destroys data against which destroys structure — is a standing Section 9 set. The transaction echo closes the seat honestly: updates, inserts and deletes can be undone inside a transaction (ch.8’s all-or-nothing contract), and even a drop can be rolled back before its commit — but a committed drop is total. That is why the club’s DBA, not its clerk, holds the DDL privilege at all. Seat 3.5 writes that privilege down.',
  },
  {
    kind: 'table',
    caption: 'The DDL/DML census: what each statement moves, and what it leaves behind.',
    head: ['statement', 'language', 'moves', 'leaves behind'],
    rows: [
      ['create table', 'DDL', 'the schema: a new relation, declared', 'the catalog grows; zero rows exist'],
      ['alter table … add', 'DDL', 'the schema: a new column, null-filled', 'every existing tuple, stretched'],
      ['drop table', 'DDL', 'the schema: the relation, entirely', 'nothing — even selects now error'],
      ['insert', 'DML', 'the instance: new tuples arrive', 'the structure untouched'],
      ['update … set', 'DML', 'the instance: matched tuples revised', 'the row count unchanged'],
      ['delete from … where', 'DML', 'the instance: matched tuples removed', 'the structure, ready for inserts'],
    ],
  },
  {
    kind: 'para',
    text: 'The alter family completes its census with the forms beyond add. ‘alter table member rename to patrons’ renames the RELATION — every query against member now errors until it is rewritten; the catalog entry changed, the data untouched. ‘alter table member rename column city to home_city’ renames an attribute — same tuples, new label. The exam asks which queries break, and the answer is exactly those naming the old column. ‘alter table fee modify amount numeric(8,2)’ widens a domain — the geometry grows from 6.2 to 8.2, and every existing value still fits, since the budget only grew. Narrowing is the dangerous direction, and the engine refuses it when rows would fall outside the smaller cage. Each form is a renovation the DDL prices precisely, and each costs nothing at the row level unless the data must move.',
  },
  {
    kind: 'exercises',
    title: 'Extra drills',
    sets: [
      {
        level: 'L2',
        questions: [
          {
            q: 'The club runs, in order on the FIVE-row fee ledger (sum 510): (i) ‘insert into fee (mid, film, amount) values ("m5", "Navrang", 35)’; (ii) ‘update fee set amount = amount - 10 where film = "Sahib"’; (iii) ‘delete from fee where mid = "m5"’. State the row count and the sum after each step.',
            solution: [
              'Take step (i): the column-list insert names mid, film, amount — paid_on rides null. The ledger walks to 6 rows, and the sum walks 510 + 35 = 545.',
              'So, step (ii): the gate passes film = Sahib — Ana’s 60 and Divya’s 0, both Sahib fines. Each walks -10: 60→50 and 0→-10… wait. The check constraint amount >= 0 (seat 3.5’s promise) refuses an update that drives a fine negative. The whole statement fails; the ledger stays 6 rows at 545.',
              'Now, step (iii) runs on the untouched ledger: the gate passes mid = m5 — the one Navrang row — and the ledger walks back to 5 rows, sum 545 - 35 = 510.',
              'Check the honest what-if: had the club not declared the check, the negative -10 would have landed and the sums would read 535 then 500. The constraint changes the story — which is exactly why seat 3.5 declares it.',
              'Hence (i) 6 rows / 545; (ii) refused by the check (6 rows / 545 standing); (iii) 5 rows / 510 — the ledger returns home.',
            ],
            answer: '(i) 6 rows, sum 545; (ii) refused (the check guards the negative); (iii) 5 rows, sum 510',
          },
          {
            q: 'Reconstruct the member declaration from the census evidence alone. The club’s roster holds ids "m1"…"m6", names of 3-5 letters, exactly three cities (Pune, Delhi, Nashik), and the primary-key wall refused a duplicate m1. Write the create-table statement, and justify every choice from the evidence.',
            solution: [
              'Take the ids first: "m1" through "m6" are 2 characters. But the census pins the ATTRIBUTE domain — ids may grow with the membership. So varchar(4) declares headroom, not the current max: char(2) would be the current max dressed as a law.',
              'So, the names: 3-5 letters today, human names tomorrow. varchar(20) declares the ceiling the club will never plausibly cross, and the variable-length form costs only the characters carried.',
              'Now, the cities: exactly three values today, but cities are an open-ended domain — a patron from Surat rode through this seat’s exercises. varchar(15) beats any enum-like fix, because the check-constraint alternative (city in a list) hard-codes the roster and defeats Farid of Surat.',
              'Check the key: the duplicate-m1 refusal is the primary-key wall’s witness. primary key (mid) is the identification promise ch.2’s craft chose — one attribute, no nulls, no duplicates.',
              'Hence create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every token of the declaration justified by a pinned witness. That is the DDL craft: declarations are arguments, not conventions.',
            ],
            answer: 'create table member (mid varchar(4), name varchar(20), city varchar(15), primary key (mid)) — every choice priced from the census evidence',
          },
        ],
      },
    ],
  },
  {
    kind: 'para',
    text: 'One arithmetic habit finishes the write side honestly: after ANY multi-row write, re-read the ledger. ‘select count(*), sum(amount) from fee’ is the accountant’s breath, and the pins give the resting values (5 rows, 510 — or 6 and 570 once the insert-select has run). The habit catches what the row-count report cannot. An update that matched the WRONG rows reports its count cheerfully; only the sum tells the truth. The exam’s arithmetic questions are this habit formalized — every write walk this seat priced ended in a count AND a sum, and neither alone is the ledger.',
  },
  { kind: 'heading', text: 'What the engine reports, and what the gate drills' },
  {
    kind: 'para',
    text: 'Every DML statement RETURNS an answer the application reads, and the census prices each. An insert reports how many rows it placed: one for the plain form, two for the bulk pair, two for the club’s insert-select. An update reports how many rows CHANGED. The m3 walk reports two. And an update whose where gate matches nothing reports ZERO rows changed, successfully — an update that matches nothing is not an error; it is an empty edit. A delete reports how many rows it removed: one for the club’s zero-row walk. The exam turns the report into the question: "how many rows does the statement affect?" — and the answer is the where gate’s census, nothing more. One dialect note rides with the gate’s favorites: MySQL’s multi-table update can revise TWO tables in one statement (‘update member join fee on member.mid = fee.mid set fee.amount = fee.amount + 30’), a shape standard SQL reaches with subqueries instead. The dialect census is named, never drilled — the GATE’s standing sets live in the single-table shapes this seat walked.',
  },
  {
    kind: 'para',
    text: 'The GATE lens closes the seat the way the opening promised. Section 9’s DDL identification set — which statement is DDL, which DML, which destroys data against which destroys structure — is the census table read backward. The type census set (char versus varchar, the numeric geometry, the empty string versus null) is the ledger plate. Both are standing sets, and both are answerable from this seat’s two plates without any new vocabulary. The split lives in what each statement MOVES. The types live in what each column HOLDS. The transaction echo is the honest forward pointer one more time: every DML statement this seat walked is atomic alone, and ch.8 will make many statements atomic together — the all-or-nothing contract scaled from the row to the business act.',
  },
  { kind: 'heading', text: 'Check yourself' },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The column ‘name char(10)’ stores the value "Avi". What the engine actually holds is —',
        options: ['"Avi" with no padding', '"Avi" followed by 10 spaces', 'the insert is refused', '"Avi" followed by 7 spaces', '"Avi" stored as null'],
        answer: 0,
        explain: 'char(n) is the fixed-length law. The cell is 10 characters wide, "Avi" costs 3, so 7 spaces pad the tail. "No padding" describes varchar, not char. The 10-space option miscounts the pad — 10 extra would make 13 characters. And refusal is what an over-long value earns, never a short one.',
      },
      {
        q: 'A column declared ‘numeric(3,1)’ — which value is stored EXACTLY?',
        options: ['444.5 (four digits)', '4.45 (two decimals)', '4445 (no point)', 'cannot be said', '44.5 (three digits, one after the point)'],
        answer: 3,
        explain: 'numeric(p,d) means p total digits, d after the point. numeric(3,1) takes 44.5 exactly — two digits before the point, one after, three total. 444.5 needs four digits before the point. 4.45 needs two after. 4445 has a digit in the wrong place and no point at all.',
      },
      {
        q: 'The club runs ‘delete from fee where amount = 0’. What disappears?',
        options: ['only rows whose amount is 0', 'the fee table entirely', 'all five fee rows', 'the amount column', 'nothing — delete only hides rows'],
        answer: 3,
        explain: 'delete is DML over the INSTANCE: only the matched rows go — m4’s zero row — and the table lives on, ready for inserts. The table itself leaves only under ‘drop table’ (DDL). The amount column leaves only under ‘alter table … drop column’.',
      },
      {
        q: 'The fee ledger holds Ana 60, Bala 260, Cara 40, Cara 90, Divya 0 — five rows summing 510. After ‘update fee set amount = amount + 30 where mid = "m3"’, the ledger sums to —',
        options: ['540', '570', '660', 'still 510', 'the statement is refused'],
        answer: 4,
        explain: 'The where gate matches Cara’s two rows only: 40→70 and 90→120. So 30 is added twice, and 510 + 60 = 570. 540 adds once. 660 is the no-gate walk over all five rows. "Still 510" forgets that update revises values.',
      },
      {
        q: 'After ‘insert into fee (select mid, film, 0 from loan where due = "2026-03-12")’ on the five-row fee ledger, the ledger holds —',
        options: ['5 rows', '6 rows', '7 rows', 'the insert is refused', '6 rows and one null'],
        answer: 2,
        explain: 'The select returns exactly two loan rows due 2026-03-12 — the m3 Vastra and the m3 Ravan. Two zero-amount rows join the ledger: five walk to seven. The insert succeeds — no key collision, since fee’s pair key (mid, film) has no zero-fine rows yet.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Classify each statement by language and by what it moves: ‘create table screening (hall varchar(8), hour int)’; ‘insert into screening values ("Alpha", 6)’; ‘drop table screening’.',
            solution: [
              'Take the three statements one at a time, against the DDL/DML contract.',
              'So, ‘create table screening (hall varchar(8), hour int)’ is DDL: it declares a new relation — two columns from the seven-type census — and the catalog grows while zero rows exist.',
              'Now, ‘insert into screening values ("Alpha", 6)’ is DML: it places one tuple into the instance — hall "Alpha", hour 6 — leaving the structure untouched.',
              'Check the last one: ‘drop table screening’ is DDL again. The relation leaves the catalog entirely — structure, the one row, everything — and any later select on it errors.',
              'Hence DDL, DML, DDL; schema, instance, schema — the contract holds at every station.',
            ],
            answer: 'DDL (schema grows) / DML (instance gains a row) / DDL (relation removed)',
          },
          {
            q: 'The club declares ‘city varchar(15)’ and inserts "Mumbai Suburban District". What does the engine do, and why does the answer not depend on the char/varchar split?',
            solution: [
              'Take the value’s length first: "Mumbai Suburban District" carries 24 characters.',
              'So, the declaration varchar(15) sets 15 as the CEILING, not the bill — and 24 exceeds the ceiling.',
              'Now, the engine refuses the insert outright: value too long for the column. In strict SQL the statement errors. Some engines truncate with a warning — and the exam expects the strict answer named.',
              'Check why the split never enters: char(15) would pad a short value with spaces, but neither form accepts a value past its declared n.',
              'Hence the insert is refused (or warned-truncated only in lenient dialects) — the ceiling binds both string forms.',
            ],
            answer: 'refused — 24 characters exceed the declared ceiling of 15 (ceiling binds char and varchar alike)',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Write the declaration for the screening table the club actually needs — hall, hour, film, and the day — with film referencing the loan ledger’s film values, and state which column(s) form the primary key.',
            solution: [
              'Take the columns first: hall varchar(8), hour int, film varchar(20), day date — four columns, three types from the census.',
              'So, the identification question: can one hall at one hour show two films on one day? No — a hall shows one film per slot. So the pair (hall, hour) with the day pins it: primary key (hall, hour, day).',
              'Now, the reference: film names a film the club owns, declared in loan’s film column. So ‘foreign key (film) references loan(film)’ would be the clause if loan.film were a declared key. In the club’s world the reference is declared conceptually, the engine clause reserved for the real key columns.',
              'Check the census: 4 columns, 1 composite key of 3 attributes, the date type carrying the club year 2026.',
              'Hence ‘create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))’ — the DDL answers "what identifies a screening" before any row exists.',
            ],
            answer: 'create table screening (hall varchar(8), hour int, film varchar(20), day date, primary key (hall, hour, day))',
          },
          {
            q: 'The fee ledger holds 60, 260, 40, 90, 0 (sum 510). Walk BOTH statements: ‘update fee set amount = amount + 30’ (no where) and ‘update fee set amount = amount * 2 where amount >= 100’. What does the ledger sum to after each, run independently from the original ledger?',
            solution: [
              'Take statement one: no where gate — every row matches.',
              'So, each of the five amounts walks +30: 60→90, 260→290, 40→70, 90→120, 0→30. The sum walks 510 + 5×30 = 510 + 150 = 660.',
              'Now, statement two, from the original ledger again: the gate passes amounts ≥ 100. Bala’s 260 passes; Cara’s 120-row at 90 is BELOW 100 — so only 260 matches.',
              'Check the doubling: 260 × 2 = 520. The ledger reads 60, 520, 40, 90, 0 — summing 60 + 520 + 40 + 90 + 0 = 710.',
              'Hence 660 after the blind update, 710 after the gated doubling — the where gate is the difference between bookkeeping and accident.',
            ],
            answer: '660 (all five rows +30); 710 (only the 260 row doubles)',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The club runs, in order: ‘insert into member values ("m6", "Farid", "Pune")’; then ‘insert into member values ("m1", "Fake Ana", "Surat")’; then ‘update member set city = "Surat" where mid = "m1"’. State the final member census and the fate of each statement.',
            solution: [
              'Take the world before: five members — m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi — with primary key (mid).',
              'So, statement one inserts m6 Farid Pune: no collision — m6 is new. The census walks to six members: Pune 3 / Delhi 2 / Nashik 1.',
              'Now, statement two inserts m1 Fake Ana Surat: the primary key wall stands — m1 already identifies Ana. The WHOLE insert is refused, and no partial row lands.',
              'Check statement three, which updates m1’s city to Surat: m1 exists (it is Ana), the gate passes one row, and the census reads Pune 2 / Delhi 2 / Nashik 1 / Surat 1 over six members. Ana has moved cities — she has not been forged.',
              'Hence the final census: six members, cities Pune 2 / Delhi 2 / Nashik 1 / Surat 1 — one insert landed, one refused by the wall, one update moved a real tuple.',
            ],
            answer: '6 members; Pune 2, Delhi 2, Nashik 1, Surat 1; insert 1 lands, insert 2 refused (duplicate key), update moves Ana',
            figures: [
              {
                caption:
                  'The refused-duplicate wall: the forged insert carrying mid = "m1" meets the primary key and is refused whole. The member table’s five (later six) rows stand untouched — two tuples with one key are one fact written twice.',
                svg: db32DuplicateWallSvg(),
              },
            ],
          },
          {
            q: 'Explain, with the club’s own rows, why the foreign key clause ‘foreign key (mid) references member(mid)’ on the loan table would refuse ‘insert into loan values ("m9", "Kantara", "action", "2026-03-20")’ — and what ch.2 witness this prices.',
            solution: [
              'Take the reference first: the clause promises that every value in loan.mid exists in member.mid. The engine polices the promise on EVERY insert.',
              'So, the incoming row carries mid = "m9". The member table holds m1 through m6 — m9 identifies nobody.',
              'Now, the engine refuses the insert: the row would reference a member tuple that does not exist — a loan by a member who never joined.',
              'Check the ch.2 witness it prices: the m9 refusal was the relational model’s referential-integrity walk, proved by hand from the heading set. Here the SAME refusal costs one DDL line and runs forever.',
              'Hence the refusal is the constraint made mechanical — ch.2’s craft became the engine’s own police, and no query-side check can ever be forgotten again.',
            ],
            answer: 'refused — m9 exists in no member tuple; ch.2’s m9 referential refusal now engine-enforced',
          },
          {
            q: 'The census table in this lesson lists six station rows. Which stations move the SCHEMA and which move the INSTANCE, and which single station erases data AND structure together?',
            solution: [
              'Take the split first: the DDL moves the schema — create table, alter table, drop table.',
              'So, the lifecycle’s schema stations are the first (create: the structure is declared) and the last (drop: the structure retires).',
              'Now, the instance stations: the five inserts, the +30 update, the zero-row delete, and the insert-select — all DML, all moving tuples while the structure holds.',
              'Check the eraser: drop table removes the relation ENTIRELY — rows, structure, catalog entry. It is the single station that erases both at once (delete takes rows only).',
              'Hence schema: create and drop; instance: every insert, update and delete; and drop is the only station whose undo is the catalog itself.',
            ],
            answer: 'schema: create and drop; instance: the inserts, the update, the delete; drop erases both together',
          },
        ],
      },
    ],
  },
]


const lesson32: Lesson = {
  id: 'db-ddl-dml-census',
  number: '3.2',
  title: 'DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE',
  concepts: [
          'The schema-instance contract as the DDL/DML split',
          'The seven-type census with the char/varchar and numeric-precision laws',
          'The create-table walk with composite and foreign keys',
          'The DML trio: insert, the insert-select, update, delete',
          'Alter and drop: renovating and retiring the structure',
  ],
  objectives: [
          'Declare the club: three create-table walks, with keys and references',
          'Price the seven basic types: the char-pad and numeric-precision arithmetic',
          'Walk the DML trio: exact row and sum arithmetic at every station',
          'Distinguish delete from drop and alter from insert by what each leaves behind',
          'Recite the lifecycle: create, insert, update, delete, drop with row counts',
  ],
  prerequisites: ['db-basic-structure-walked'],
  sources: ['cs-db-sks7e-ch3', 'cs-db-gate-s9'],
  blocks: [
    ...blocks32a,
    ...blocks32b,
    ...blocks32c,
  ],
}
