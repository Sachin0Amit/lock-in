import type { Block } from '../../../src/data/library/types'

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
    text: 'The create-table statement is the DDL’s centerpiece, and its shape deserves a slow read before any club table leans on it. A declaration names the relation, then lists its attributes, each with its domain from the census, and finally the integrity clauses — which column(s) identify a tuple, which columns reference other tables. Everything after the closing parenthesis is a PROMISE the engine keeps forever: not documentation, not convention, an enforced contract that refuses every row that breaks it.',
  },
  { kind: 'algorithm', title: 'The member table, declared', lines: [{ code: "create table member (" }, { code: "  mid varchar(4)," }, { code: "  name varchar(20)," }, { code: "  city varchar(15)," }, { code: "  primary key (mid)" }, { code: ")" }], note: 'three columns, each from the seven-type census, plus the identification clause: mid is the primary key — ch.2’s identification craft made enforceable.' },
  {
    kind: 'para',
    text: 'The member declaration prices three decisions at once. First, the domains: mid is varchar(4) because every club id ("m1" through "m6") is short; name is varchar(20) because human names fit twenty characters and padding is waste; city is varchar(15) because "Nashik" is the longest name the club knows. Second, the primary key: `(mid)` names the attribute whose value identifies a member tuple beyond doubt — Ana appears once under m1, always. Third, what is NOT declared: no not-null clauses yet (seat 3.5 makes those promises explicit), no references (member references nothing — it is the club’s root table).',
  },
  { kind: 'algorithm', title: 'The loan table, declared with its reference', lines: [{ code: "create table loan (" }, { code: "  mid varchar(4)," }, { code: "  film varchar(20)," }, { code: "  genre varchar(12)," }, { code: "  due date," }, { code: "  primary key (mid, film)," }, { code: "  foreign key (mid) references member(mid)" }, { code: ")" }], note: 'four columns; the identification is a PAIR — one member may borrow two films, so mid alone cannot identify a loan tuple; and the foreign key writes ch.2’s referential craft as an engine-enforced reference.' },
  {
    kind: 'para',
    text: 'The loan declaration carries the seat’s two deepest ideas. The primary key here is a COMPOSITE — `(mid, film)` — because the club’s own history demands it: Cara holds Vastra and Ravan at once, so no single column distinguishes her two loans; the PAIR does, and ch.2’s pair-identification witness becomes a declaration. The foreign key clause is the newer idea: `foreign key (mid) references member(mid)` tells the engine that every value in loan.mid must exist in member.mid — the referential integrity ch.2 proved by hand (the m9 refusal) now costs one line of DDL and is enforced by the engine itself, forever, on every insert. The fee table completes the paperwork the same way — `create table fee (mid varchar(4), film varchar(20), amount numeric(6,2), paid_on date)` — its amount column finally carrying the exact-decimal home the census promised it.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Declare the club: the three create-table walks.',
    steps: [
      'Take the three relations ch.2 identified — member (the people), loan (the borrowings), fee (the fines owed) — and write each one’s declaration from its ch.2 heading alone.',
      'So member gets mid varchar(4), name varchar(20), city varchar(15), primary key (mid) — three columns, one identification clause, no references.',
      'Now loan gets its four columns mid, film, genre, due — with primary key (mid, film) because Cara’s two simultaneous loans force the composite, and foreign key (mid) references member(mid) because every borrower must exist.',
      'And fee gets mid, film, amount numeric(6,2), paid_on date — the pair (mid, film) also its key, since one loan carries one fine, and amount typed exact-decimal because money that is approximate is money that cannot be settled.',
      'Hence the club is declared: 3 tables, 3 + 4 + 4 columns, 2 composite keys and 2 foreign-key references — every ch.2 witness now written as engine-enforced paperwork.',
    ],
    answer: '3 declared tables carrying 11 columns, 2 composite primary keys, 2 foreign keys',
  },
  { kind: 'heading', text: 'The lifecycle: five stations, one table' },
  {
    kind: 'para',
    text: 'The fee table’s whole life — from nothing to nothing — walks the DDL and DML stations in one picture, and the picture is worth pinning because the exam asks for row counts at every station. `create table fee` opens the life: the relation EXISTS with zero rows, a filled ledger with no entries. The five inserts fill it — Ana’s 60, Bala’s 260, Cara’s 70 and 120, Divya’s 0 — the five-row ledger summing 510 that seats 3.3 and 3.4 will aggregate. The update revises without adding: the m3 pair walks 40→70 and 90→120, still five rows. The delete removes without revising: m4’s zero-amount row leaves, four remain. And `drop table fee` ends the life — not four rows gone, not five, but the RELATION ITSELF, structure and contents together, from the catalog entirely.',
  },
  {
    kind: 'figure',
    caption:
      'The fee table’s lifecycle at five stations: create table holds 0 rows (structure without contents — the schema exists, the instance is empty); the five inserts fill it to the 510-sum ledger; the +30 update walks the m3 pair 40→70 and 90→120 at five rows; the amount-equals-zero delete leaves four; drop table removes the relation itself. DDL owns the first and last stations, DML the middle three.',
    svg: db32LifecycleSvg(),
  },
  {
    kind: 'para',
    text: 'The lifecycle also fixes the delete-versus-drop distinction that the exam turns into a standing trap. `delete from fee where amount = 0` is DML: it removes ROWS matching a predicate — m4’s row — and the table, now four rows, lives on, ready to receive inserts. `drop table fee` is DDL: it removes the relation from the schema — rows, structure, declaration, everything — and after it, even `select * from fee` fails, because there is no fee for the select to read. Delete empties; drop erases. The transaction echo is named here on purpose: a `drop` inside a transaction can still be rolled back before commit (ch.8’s doorstep — the all-or-nothing contract), but once committed, the erasure is total. Renovations are rare and structural; the club treats them that way.',
  },
  { kind: 'heading', text: 'The insert forms: three ways rows arrive' },
  {
    kind: 'para',
    text: 'Seat’s first insert walked the plain VALUES form, but the DML gives the insert three shapes and the club exercises all of them. The BULK form ships several tuples in one statement — `insert into member values ("m6", "Farid", "Pune"), ("m7", "Gita", "Delhi")` — and the engine places both or neither: the multi-row insert is atomic as a unit (ch.8’s contract in miniature), and a duplicate mid ANYWHERE in the list refuses the WHOLE statement, not just the offending row. The member census would walk five to seven in one statement, and the duplicate-refusal arithmetic works identically at bulk scale — the wall does not care how many rows travel together.',
  },
  {
    kind: 'para',
    text: 'The COLUMN-LIST form names the columns that receive values: `insert into fee (mid, film, amount) values ("m5", "Sahib", 15)` — three values, three named columns — and the fourth column, `paid_on`, is simply omitted. What does the engine store there? Null — the absent value — unless the declaration carries a default, in which case the default. The form is how partial records arrive honestly: the club knows the fine amount at booking time but not the payment date, and the column-list insert says exactly that — these three cells are known, the rest is absent. The exam prices the form by asking what the omitted column holds, and the answer is always one of the two: the declared default, or null. Never zero — zero is a PRESENT value a writer would have to type, and the DML never invents present values.',
  },
  {
    kind: 'para',
    text: 'The third shape is the INSERT-SELECT revisited at depth: `insert into fee (select mid, film, 0 from loan where due = "2026-03-12")` — the select is a full seat-3.1 query (predicates, joins, even order by are legal inside), and its RESULT is what the insert receives, column by column in position order. The arithmetic the pins demand: the where gate passes exactly the two loan rows due 12 March (the m3 Vastra and the m3 Ravan — Ana’s Sahib fell due 02 March, Bala’s Ravan 05 March, Divya’s Sahib 02 March), so TWO zero-fee rows arrive and the ledger walks five to seven. One honest constraint rides the shape: the select’s column COUNT and TYPES must match the target — three columns here, numeric-compatible amount — and the engine refuses an arity mismatch exactly as ch.2’s union arity law refused misaligned unions. The query engine and the manipulation engine are one engine, and this shape is its proof.',
  },
  {
    kind: 'example',
    title: 'Illustration 2b. Price the bulk insert against the duplicate wall.',
    steps: [
      'Take the two-row bulk insert: insert into member values ("m6", "Farid", "Pune"), ("m1", "Fake Ana", "Surat") — one legal row and one forged row in a single statement.',
      'So the engine checks EVERY tuple before placing any: m6 is new — legal; m1 already identifies Ana — the wall stands.',
      'Now the refusal is WHOLESALE: the statement fails, m6 does NOT sneak in, and the member census stays at five — atomicity means all-or-nothing, even for the innocent row.',
      'And the honest rerun ships m6 alone: the census walks to six, Pune reads 3 / Delhi 2 / Nashik 1, exactly as the pin walks.',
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
    text: 'One quiet marvel rides the lifecycle’s last station. After `drop table fee`, the fee rows are gone and the fee STRUCTURE is gone — but the CATALOG, the database’s own dictionary of what exists, survives and remembers everything else: member and loan remain declared, their columns and types and keys intact, every constraint and privilege still on file. The catalog is itself queryable — seat 3.5’s information_schema note names it — and it is the reason the DDL’s promises can be enforced at all: the engine consults its own dictionary before every statement, and the dictionary is kept by the same DDL this seat walks. Declare a table and the catalog grows; alter it and the catalog is edited; drop it and the entry is removed — schema work is catalog work, and the catalog is the schema.',
  },
]
