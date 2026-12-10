import type { Block } from '../../../src/data/library/types'

// part-db21-a.ts — CS RUN 44, seat 2.1 'Relations, Tuples and Keys', first third:
// the opening (chapter 1's contract repriced as mathematics), the film club —
// OUR OWN two-relation world walked row by row — and the census dictionary on
// both tables. Registry: the builder db21FilmClubSvg is defined here and used
// by this file's figure only.

function db21FilmClubSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const memberRows: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const loanRows: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const W = 760
  const top = 64
  const barH = 24
  const headH = 20
  const rowH = 26
  const n = 5
  const memberX = 16
  const memberW = 312
  const loanX = 360
  const loanW = 384
  const bodyY = top + barH + headH
  const panelH = barH + headH + n * rowH + 8
  const cy = (i: number) => bodyY + i * rowH + rowH / 2 + 4

  const arityTag = (x1: number, x2: number, label: string, cx: number): string =>
    `<text x="${cx}" y="30" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#2563eb">${label}</text>` +
    `<path d="M ${x1} 44 L ${x1} 38 L ${x2} 38 L ${x2} 44" fill="none" stroke="#2563eb" stroke-width="1.2"/>`

  const panel = (
    x: number,
    w: number,
    title: string,
    heads: { t: string; x: number; a: 'middle' | 'start' | 'end' }[],
  ): string => {
    const bar =
      `<path d="M ${x} ${top + barH} L ${x} ${top + 8} Q ${x} ${top} ${x + 8} ${top} L ${x + w - 8} ${top} Q ${x + w} ${top} ${x + w} ${top + 8} L ${x + w} ${top + barH} Z" fill="#2563eb"/>` +
      `<text x="${x + w / 2}" y="${top + 16.5}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>`
    const frame = `<rect x="${x}" y="${top}" width="${w}" height="${panelH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>`
    const headTexts = heads
      .map(
        (h) =>
          `<text x="${h.x}" y="${top + barH + 14}" text-anchor="${h.a}" font-family="${font}" font-size="12" fill="#64748b">${h.t}</text>`,
      )
      .join('')
    const seps = Array.from({ length: n - 1 }, (_, i) => i + 1)
      .map(
        (i) =>
          `<line x1="${x + 10}" y1="${bodyY + i * rowH}" x2="${x + w - 10}" y2="${bodyY + i * rowH}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`,
      )
      .join('')
    return frame + bar + headTexts + seps
  }

  const midTint = (x: number): string =>
    `<rect x="${x + 1}" y="${bodyY}" width="50" height="${n * rowH}" fill="#7c3aed" fill-opacity="0.08"/>`

  const memberCells = memberRows
    .map((r, i) => {
      const y = cy(i)
      return (
        `<text x="${memberX + 26}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="${memberX + 62}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="${memberX + 182}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`
      )
    })
    .join('')

  const caraTint = `<rect x="${loanX + 54}" y="${bodyY + 2 * rowH + 1}" width="${loanW - 56}" height="${2 * rowH - 2}" fill="#d97706" fill-opacity="0.08"/>`

  const loanCells = loanRows
    .map((r, i) => {
      const y = cy(i)
      return (
        `<text x="${loanX + 26}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="${loanX + 62}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="${loanX + 172}" y="${y}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>` +
        `<text x="${loanX + loanW - 10}" y="${y}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[3]}</text>`
      )
    })
    .join('')

  const thread = (a: number, b: number): string =>
    `<path d="M ${memberX + memberW} ${a} C ${memberX + memberW + 16} ${a}, ${loanX - 16} ${b}, ${loanX} ${b}" fill="none" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<circle cx="${memberX + memberW}" cy="${a}" r="2.4" fill="#7c3aed"/>` +
    `<circle cx="${loanX}" cy="${b}" r="2.4" fill="#7c3aed"/>`

  const connectors =
    thread(cy(0), cy(0)) +
    thread(cy(1), cy(1)) +
    thread(cy(2), cy(2)) +
    thread(cy(2), cy(3)) +
    thread(cy(3), cy(4))

  const eshaDrop =
    `<path d="M ${memberX + memberW} ${cy(4)} C ${memberX + memberW + 30} ${cy(4)}, ${loanX - 24} 287, ${loanX + 16} 287" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>` +
    `<circle cx="${memberX + memberW}" cy="${cy(4)}" r="2.4" fill="#d97706"/>` +
    `<rect x="${loanX + 16}" y="276" width="96" height="22" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<text x="${loanX + 64}" y="291" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">no loan row</text>`

  const foot =
    `<text x="${memberX + memberW / 2}" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">cardinality 5 — five tuples today</text>` +
    `<text x="${loanX + loanW / 2}" y="262" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">cardinality 5 — five tuples today</text>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">the mid thread: every loan names its member by a matching value — no pointer anywhere</text>` +
    `<text x="380" y="342" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#d97706">Cara (m3) carries two loans — the duplication witness · Esha (m5) carries none — the drop-out witness</text>`

  return (
    `<svg viewBox="0 0 ${W} 356" role="img" aria-label="The film club's two relations side by side. member has the attributes mid, name and city with five tuples: m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi — annotated degree 3 and cardinality 5. loan has the attributes mid, film, genre and due with five tuples: m1 Sahib classic 03-02, m2 Ravan drama 05-02, m3 Vastra thriller 03-02, m3 Ravan drama 12-02, m4 Sahib classic 12-02 — annotated degree 4 and cardinality 5. Dashed violet connectors join each member row to its loan rows by matching mid; Cara's two loan rows carry an amber tint, and Esha's amber connector ends at a marker reading no loan row.">` +
    arityTag(memberX, memberX + memberW, 'degree 3 — the attribute count', memberX + memberW / 2) +
    arityTag(loanX, loanX + loanW, 'degree 4 — the attribute count', loanX + loanW / 2) +
    panel(memberX, memberW, 'member — the roster', [
      { t: 'mid', x: memberX + 26, a: 'middle' },
      { t: 'name', x: memberX + 62, a: 'start' },
      { t: 'city', x: memberX + 182, a: 'start' },
    ]) +
    panel(loanX, loanW, 'loan — the lending ledger', [
      { t: 'mid', x: loanX + 26, a: 'middle' },
      { t: 'film', x: loanX + 62, a: 'start' },
      { t: 'genre', x: loanX + 172, a: 'start' },
      { t: 'due', x: loanX + loanW - 10, a: 'end' },
    ]) +
    midTint(memberX) +
    midTint(loanX) +
    memberCells +
    caraTint +
    loanCells +
    connectors +
    eshaDrop +
    foot +
    `</svg>`
  )
}

export const blocks21a: Block[] = [
  { kind: 'heading', text: 'From the Contract to the Mathematics' },
  { kind: 'para', text: 'Chapter 1 ended with a promise, priced on a six-employee firm: store each shared fact once, and hold the shape of the store steady while the values move underneath it. That promise — the database idea — was argued in the coin of failure, with redundancy, inconsistency and isolation each counted on a roster small enough to audit. This chapter begins the payment schedule, because the shared store of that contract needs a shape, the shape needs laws, and the laws need to be strong enough to build a query language on and prove that language correct. The shape is the table. This chapter makes the tables mathematics — which is why it is called The Relational Model, and why it is the spine of this whole book: every later chapter stands on the six lessons in here.' },
  { kind: 'para', text: 'The mathematics was a deliberate act of design, not an accident of notation. In 1970, Edgar Codd — a mathematician at IBM’s research laboratory — published the paper that defined the relational model: data in tables, relationships expressed by values that match, and queries stated as operations on whole tables rather than as walks through pointers. The idea was slow at first, argued against for years on performance, and it won anyway, because it was right in a way its rivals were not: simple for programmers to reason about, honest about what was stored, and indifferent to whatever the machine below was doing with its files. Half a century later, essentially every commercial database product speaks it, and both examination lines this book serves — GATE CSE’s Section 9 and UGC NET’s Unit 4 — build their database ground directly on it. Chapter 1 called the relational family the spine of the industry; this chapter is the vertebrae.' },
  { kind: 'para', text: 'The chapter stacks six seats, and they stack like a proof. This lesson, 2.1, fixes the objects themselves — relation, tuple, attribute, domain, degree, cardinality — and takes the first honest pass at keys, on a film club of five members that we keep for the chapter’s whole run. Lesson 2.2 proves the relational algebra operation by operation on that same club: select the rows you want, project the columns you want, pair, subtract and join. Lesson 2.3 mirrors the algebra in the relational calculus, its declarative twin, and shows the two interchangeable. Lesson 2.4 builds the full identification craft — superkeys, candidate keys, alternates and foreign keys — and lesson 2.5 audits Codd’s twelve rules, the compliance census of everything before. The unit review, 2.R, walks it again from above. Nothing in the stack is decorative: SQL, the industrial voice you will actually type, is chapter 3’s subject, and SQL makes sense exactly to the degree this chapter is already in your bones.' },
  { kind: 'para', text: 'This lesson’s route is five beats, and you should hold them as a map. First, the film club: two small relations, member and loan, five tuples each, ours alone, walked row by row. Second, the first great law: a relation is a set of tuples — no duplicates, no order. Third, the discipline of the cells: every attribute draws from a domain, and the domains are atomic. Fourth, the identification question — which attribute names a row? — answered for member and honestly deferred for loan. Fifth, chapter 1’s schema-versus-instance contract repriced on the club, and the algebra’s doorstep. Every number in what follows was engine-checked before a word of prose was written, and every claim can be re-checked by hand on five rows — the audit habit chapter 1 trained you to demand stays in force here.' },
  { kind: 'callout', tone: 'historical', title: 'Why the strange words?', text: 'The model’s vocabulary — relation, tuple, attribute, domain — is not database jargon; it is mathematics borrowed whole. A relation in the mathematical sense is a set of ordered lists of values drawn from declared sets, and Codd’s insight was that a table of business data is exactly that structure wearing office clothes. The borrowing pays off as this chapter’s subject: once a table is a mathematical object, a query is an expression, an expression has laws, and the laws can be proved. The Mathematics shelf of this library owns the underlying ground — Set Theory for the sets of this lesson, first-order logic for the calculus later — so this book uses that ground and cross-references it, never re-teaching it.' },

  { kind: 'heading', text: 'The Film Club: A World Small Enough to Audit' },
  { kind: 'para', text: 'Here is the running world for the whole chapter, ours alone — never a borrowed university schema of instructors and courses. A neighbourhood film club keeps a lending shelf: five members, a handful of discs, and a ledger of what is out and when it is due. The club is deliberately tiny because the chapter’s discipline is the one chapter 1 installed: every claim countable, every census walkable by hand. Five members, five loans, three cities, three genres — small enough to hold in your head, and therefore small enough that when a later lesson claims the natural join returns five tuples, you can verify it row by row instead of trusting it. Nothing in the club is decorative either: each little fact pinned here — Cara’s two discs, Esha’s none, the two members holding Sahib — was chosen because some later law will lean on it.' },
  { kind: 'para', text: 'The club keeps two relations. The first, **member**, holds one row per person: the identifier the club issued, the member’s name, and a home city. Its schema — the attribute list that fixes its shape — is member(mid, name, city), so its degree is 3: three attributes. Here is the whole relation exactly as the engine pinned it, five tuples for five members.' },
  { kind: 'table', caption: 'The member relation as pinned: 5 tuples over the attributes mid, name and city — degree 3, cardinality 5.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'para', text: 'Walk the five tuples slowly, because every operation in this chapter runs over them. The first tuple is (m1, Ana, Pune): the member the club knows as m1 is named Ana and lives in Pune. The second is (m2, Bala, Delhi); the third is (m3, Cara, Pune) — and notice that Pune now appears twice, once for Ana and once for Cara, with nothing wrong, because cities were never promised unique. The fourth is (m4, Divya, Nashik), that city’s only appearance. The fifth is (m5, Esha, Delhi) — Delhi repeats too, for Bala and for Esha. Count what you just walked: five tuples, five distinct identifiers m1 through m5, and only three distinct cities — Pune, Delhi, Nashik — a collapse from five rows to three values that lesson 2.2’s projection operation will make a whole lesson-moment out of.' },
  { kind: 'para', text: 'The second relation, **loan**, is the lending ledger: one row per disc out, recording which member holds it, which film it is, the genre the club shelves it under, and the date it is due back — dates written day–month. Read the two relations together in the figure below before the walk: the club’s entire world on one board, each relation’s degree and cardinality annotated, and every loan row tied to its member by nothing but a matching value in the mid columns.' },
  { kind: 'figure', caption: 'The film club on one board. member(mid, name, city) — degree 3, cardinality 5 — and loan(mid, film, genre, due) — degree 4, cardinality 5. The mid columns are tinted: each loan names its member by a matching value, never by a pointer. Cara’s two loan rows carry the amber tint (the duplication witness), and Esha’s dashed connector ends at no loan row at all (the drop-out witness).', svg: db21FilmClubSvg() },
  { kind: 'table', caption: 'The loan relation as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5. Cara rides two rows (m3 twice); Esha rides none.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Now walk the ledger the way the engine walks it. (m1, Sahib, classic, 03-02): Ana has the classic Sahib out, due on the 3rd of February. (m2, Ravan, drama, 05-02): Bala has the drama Ravan, due on the 5th. (m3, Vastra, thriller, 03-02): Cara has the thriller Vastra, due on the 3rd as well — the two 03-02 dues that the chapter’s calculus seat will single out as its worked query. (m3, Ravan, drama, 12-02): Cara again, a second disc out — the duplication witness, and the reason five tuples serve four borrowers. (m4, Sahib, classic, 12-02): Divya has Sahib out too — the same film as Ana’s row, held by a different member, so the film repeats while no whole row does. And Esha is nowhere in the ledger: five members, four borrowers, one member who never took a disc out — the drop-out witness, whose absence lesson 2.2’s difference operation will return as a result, and whose empty side the join will let fall away.' },
  { kind: 'para', text: 'Name what you have just walked, because the rest of the book speaks these words without pausing. A **relation** is a table: member and loan are both relations. A **tuple** is a row: (m1, Ana, Pune) is one tuple of member. An **attribute** is a column: mid, name and city are member’s three attributes; mid, film, genre and due are loan’s four. The **degree** of a relation is its attribute count, and it is a schema fact — fixed by the declaration, identical at every moment: member’s degree is 3, loan’s is 4. The **cardinality** is the tuple count at one moment, and it is an instance fact: both relations hold 5 tuples today, and both counts will move the first time the club changes. Lesson 1.2 met this dictionary on a four-attribute instructor table; from here to the chapter’s end, the film club owns it.' },
  { kind: 'terms', items: [
    { term: 'relation', def: 'a table of the relational model: a named set of tuples over a fixed attribute list. member and loan are this lesson’s two relations.' },
    { term: 'tuple', def: 'one row of a relation: an ordered list of values, one per attribute. (m3, Cara, Pune) is a tuple of member; (m3, Vastra, thriller, 03-02) is a tuple of loan.' },
    { term: 'attribute', def: 'one column of a relation: a named slot that every tuple fills. member has 3 attributes — mid, name, city; loan has 4 — mid, film, genre, due.' },
    { term: 'degree', def: 'the number of attributes of a relation — a schema fact, fixed by the declaration. member’s degree is 3; loan’s is 4.' },
    { term: 'cardinality', def: 'the number of tuples a relation holds at one moment — an instance fact, moved by insertions and deletions. member and loan each hold 5 tuples today.' },
  ] },
  { kind: 'table', caption: 'The census dictionary, read on both relations of the club.', head: ['The question you ask', 'The word', 'member', 'loan'], rows: [
    ['How many columns does it have?', 'degree', '3 — mid, name, city', '4 — mid, film, genre, due'],
    ['How many rows does it hold today?', 'cardinality', '5', '5'],
    ['What is one row called?', 'tuple', 'e.g. (m1, Ana, Pune)', 'e.g. (m3, Vastra, thriller, 03-02)'],
    ['What is the whole table called?', 'relation', 'member', 'loan'],
  ] },
  { kind: 'formula', name: 'Degree and cardinality — the club’s census', latex: '\\deg(member) = 3,\\ \\ |member| = 5; \\qquad \\deg(loan) = 4,\\ \\ |loan| = 5', note: 'degree asks the frame — the attribute list, fixed by the schema; cardinality asks the moment — the rows on hand today.' },
  { kind: 'example', title: 'Illustration 1. Walk the two relations and price the census.', steps: [
    'Take member as pinned: 5 tuples over the attributes mid, name and city, so its degree is 3 and its cardinality is 5.',
    'So, count its stored values: every member tuple carries 3 values, one per attribute, giving $5 \\times 3 = 15$ stored values in the member relation.',
    'Now, take loan as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5 — hence $5 \\times 4 = 20$ stored values.',
    'Check the identifiers: the member tuples carry 5 distinct mids — m1, m2, m3, m4, m5, each exactly once — while the loan tuples carry only 4 distinct mids, because m3 rides two rows.',
    'Hence the whole club today prices at $15 + 20 = 35$ stored values across two relations — small enough to audit by hand, exactly as designed.',
  ], answer: 'member: degree 3, 5 tuples, 15 stored values; loan: degree 4, 5 tuples, 20 stored values; 5 distinct member mids; 35 stored values in all.' },
  { kind: 'callout', tone: 'insight', title: 'Small on purpose', text: 'Five members, five loans, thirty-five stored values — the club is small so that every claim in this chapter can be audited by hand, and the audit habit scales by substitution. Admit the club’s hundredth member and the degree does not move, the set law does not weaken, and a key is still a key; only the cardinality does what cardinality does, which is move. When a later lesson makes a claim, your first reflex should still be chapter 1’s reflex: what does this price on the roster?' },
  { kind: 'callout', tone: 'exam', title: 'How this seat is examined', text: 'The exam ledger for this book — GATE CSE Section 9 and UGC NET Unit 4 — names its database lines: ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson is the vocabulary every one of those lines runs on, and the standing opener form is identification: given a small relation, name its degree, its cardinality, a tuple, an attribute, the domain a value draws from, the attribute that names a row. Examiners return to these openers year after year precisely because everything harder collapses without them, and the five-option forms below — in the quiz and again in the exercises — rehearse exactly that dress.' },
  { kind: 'para', text: 'Two honest notes before the laws arrive. First, the figure tinted the mid columns on purpose: the two relations are linked by nothing but values that match — the design decision chapter 1 named as the relational family’s answer to pointers — and the whole apparatus of lesson 2.2, the join, the difference and the drop-out, runs on that thread. Second, the tables above were listed tidily, m1 before m2, loans grouped by member, and you should already distrust that tidiness, because the next section takes it away. A relation is not a filing cabinet, and the order you just saw is about to be declared meaningless.' },
]
