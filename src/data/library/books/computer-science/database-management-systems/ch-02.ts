import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Database Management Systems - chapter 2 "The Relational Model"
 * (whole-chapter 6-of-6: CS RUN 44, 2026-12-10 — the book's SPINE
 * chapter. The pins engine ALL GREEN 51/51 before any prose: OUR OWN
 * film-club world (member 5 x 3 with Ana Pune, Bala Delhi, Cara Pune,
 * Divya Nashik, Esha Delhi; loan 5 x 4 with Cara doubled and Esha
 * loanless), the relational algebra PROVED operation by operation
 * (sigma Pune 2 / Delhi 2, pi name 5, pi city 5-to-3, pi genre 3, the
 * union 4 under the arity law, the difference {m5}, the cartesian 25,
 * the natural join 5 with the duplication and drop-out witnesses, rho
 * and the assignment named), the relational calculus as the declarative
 * mirror (the tuple walk 2 loans due 03-02, the domain walk the same 2
 * films, the completeness equivalence, the quantifier census), the
 * identification craft (the patron roster with Ravi twice killing the
 * name column, pid and email the two candidates, the {pid, name}
 * non-minimal superkey, the screening composite {hall, hour} at 4
 * distinct pairs, the m9 dangling refusal) and Codd's twelve rules +
 * rule zero audited on the club. The palette is the DLD slate scheme
 * authored from the start — the library-wide standard since 2284c81f.)
 *
 * PROVENANCE: ground = cs-db-sks7e-ch2 (Silberschatz, Korth, Sudarshan,
 * Database System Concepts 7e ch.2 'Introduction to the Relational
 * Model', the banked extract) + cs-db-gate-s9 (the GATE CSE Section 9
 * exam line). STUDY-NEVER-REPRODUCE absolute: every roster, walk,
 * table, figure, quiz item and exercise below is OUR OWN, engine-pinned
 * in scripts/pins_db2.py and closed per-lesson by the Z census
 * (verify-cs-db-ch02.ts).
 */
// ---------------------------------------------------------------------------
// seat 21 part part-db21-a.ts
// ---------------------------------------------------------------------------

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
  { kind: 'heading', text: 'From a Promise to Tables with Laws' },
  { kind: 'para', text: 'Chapter 1 ended with a promise. It was priced on a small firm with six workers. The promise said: store each shared fact once. And hold the shape of the store steady while the values move underneath it. That promise — the database idea — was argued in the coin of failure. Chapter 1 counted redundancy, inconsistency and isolation on a roster small enough to audit. This chapter begins the payment schedule. Why? The shared store of that contract needs a shape. The shape needs laws. And the laws need to be strong enough to build a query language on — and to prove that language correct. The shape is the table. This chapter makes the tables mathematics. That is why it is called The Relational Model. And that is why it is the spine of this whole book: every later chapter stands on the six lessons in here.' },
  { kind: 'para', text: 'The mathematics was a deliberate act of design. It was not an accident of notation. In 1970, Edgar Codd — a mathematician at IBM’s research laboratory — published the paper that defined the relational model. Its ideas are easy to say. Data lives in tables. Relationships are expressed by values that match. And queries are stated as operations on whole tables, rather than as walks through pointers. The idea was slow at first. People argued against it for years on performance. It won anyway. Why? It was right in a way its rivals were not. It was simple for programmers to reason about. It was honest about what was stored. And it did not care what the machine below was doing with its files. Half a century later, essentially every commercial database product speaks it. And both examination lines this book serves — GATE CSE’s Section 9 and UGC NET’s Unit 4 — build their database ground directly on it. Chapter 1 called the relational family the spine of the industry. This chapter is the vertebrae.' },
  { kind: 'para', text: 'The chapter stacks six seats, and they stack like a proof. This lesson, 2.1, fixes the objects themselves — relation, tuple, attribute, domain, degree, cardinality. It also takes the first honest pass at keys. It does all this on a film club of five members that we keep for the chapter’s whole run. Lesson 2.2 proves the relational algebra operation by operation on that same club: select the rows you want, project the columns you want, pair, subtract and join. Lesson 2.3 mirrors the algebra in the relational calculus, its declarative twin, and shows the two interchangeable. Lesson 2.4 builds the full identification craft — superkeys, candidate keys, alternates and foreign keys. Lesson 2.5 audits Codd’s twelve rules, the compliance census of everything before. The unit review, 2.R, walks it again from above. Nothing in the stack is decorative. SQL is the industrial voice you will actually type, and it is chapter 3’s subject. SQL makes sense exactly to the degree this chapter is already in your bones.' },
  { kind: 'para', text: 'This lesson’s route is five beats, and you should hold them as a map. First, the film club: two small relations, member and loan, five tuples each, ours alone, walked row by row. Second, the first great law: a relation is a set of tuples — no duplicates, no order. Third, the discipline of the cells: every attribute draws from a domain, and the domains are atomic. Fourth, the identification question — which attribute names a row? We answer it for member and honestly defer it for loan. Fifth, chapter 1’s schema-versus-instance contract repriced on the club, and the algebra’s doorstep. Every number in what follows was engine-checked before a word of prose was written. And every claim can be re-checked by hand on five rows. The audit habit chapter 1 trained you to demand stays in force here.' },
  { kind: 'callout', tone: 'historical', title: 'Why the strange words?', text: 'The model’s vocabulary — relation, tuple, attribute, domain — is not database jargon. It is mathematics borrowed whole. In the mathematics, a relation is a set of ordered lists of values drawn from declared sets. And Codd’s insight was that a table of business data is exactly that structure wearing office clothes. Why borrow? The borrowing pays off, and the payoff is this chapter’s subject. Once a table is a mathematical object, a query is an expression. An expression has laws. And the laws can be proved. The Mathematics shelf of this library owns the underlying ground — Set Theory for the sets of this lesson, first-order logic for the calculus later. So this book uses that ground and cross-references it. It never re-teaches it.' },

  { kind: 'heading', text: 'The Film Club: A World Small Enough to Count' },
  { kind: 'para', text: 'Here is the running world for the whole chapter. It is ours alone — never a borrowed university schema of instructors and courses. A neighbourhood film club keeps a lending shelf: five members, a handful of discs, and a ledger of what is out and when it is due. The club is deliberately tiny. Why so tiny? Because the chapter’s discipline is the one chapter 1 installed: every claim countable, every census walkable by hand. Five members, five loans, three cities, three genres — small enough to hold in your head. So when a later lesson claims the natural join returns five tuples, you can verify it row by row instead of trusting it. Nothing in the club is decorative either. Each little fact pinned here was chosen on purpose — Cara’s two discs, Esha’s none, the two members holding Sahib. Some later law will lean on each one.' },
  { kind: 'para', text: 'The club keeps two relations. The first, **member**, holds one row per person. Each row tells you three things: the identifier the club issued, the member’s name, and a home city. Its schema — the attribute list that fixes its shape — is member(mid, name, city). Picture it as a form with three boxes, one box per attribute. It has degree 3 — three attributes. Here is the whole relation exactly as the engine pinned it, five tuples for five members.' },
  { kind: 'table', caption: 'The member relation as pinned: 5 tuples over the attributes mid, name and city — degree 3, cardinality 5.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'para', text: 'Walk the five tuples slowly, because every operation in this chapter runs over them. The first tuple is (m1, Ana, Pune): the member the club knows as m1 is named Ana, and she lives in Pune. The second is (m2, Bala, Delhi). The third is (m3, Cara, Pune) — and notice that Pune now appears twice, once for Ana and once for Cara, with nothing wrong, because cities were never promised unique. The fourth is (m4, Divya, Nashik), that city’s only appearance. The fifth is (m5, Esha, Delhi) — Delhi repeats too, for Bala and for Esha. Now count what you just walked. Five tuples. Five distinct identifiers, m1 through m5. Only three distinct cities — Pune, Delhi, Nashik. That is a collapse from five rows to three values, and lesson 2.2’s projection operation will make a whole lesson-moment out of it.' },
  { kind: 'para', text: 'The second relation, **loan**, is the lending ledger. It holds one row per disc out. Each row records which member holds it, which film it is, the genre the club shelves it under, and the date it is due back — dates written day–month. Read the two relations together in the figure below before the walk. The figure is the club’s entire world on one board, each relation’s degree and cardinality annotated. And every loan row is tied to its member by nothing but a matching value in the mid columns.' },
  { kind: 'figure', caption: 'The film club on one board. member(mid, name, city) — degree 3, cardinality 5 — and loan(mid, film, genre, due) — degree 4, cardinality 5. The mid columns are tinted: each loan names its member by a matching value, never by a pointer. Cara’s two loan rows carry the amber tint (the duplication witness), and Esha’s dashed connector ends at no loan row at all (the drop-out witness).', svg: db21FilmClubSvg() },
  { kind: 'table', caption: 'The loan relation as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5. Cara rides two rows (m3 twice); Esha rides none.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Now walk the ledger the way the engine walks it. Row one: (m1, Sahib, classic, 03-02). Ana has the classic Sahib out, due on the 3rd of February. Row two: (m2, Ravan, drama, 05-02). Bala has the drama Ravan, due on the 5th. Row three: (m3, Vastra, thriller, 03-02). Cara has the thriller Vastra, due on the 3rd as well — keep those two 03-02 dues in mind, because the chapter’s calculus seat will single them out as its worked query. Row four: (m3, Ravan, drama, 12-02). Cara again, a second disc out. This row is the duplication witness, and it is the reason five tuples serve four borrowers. Row five: (m4, Sahib, classic, 12-02). Divya has Sahib out too — the same film as Ana’s row, held by a different member. So the film repeats while no whole row does. And where is Esha? Nowhere in the ledger. Five members, four borrowers, one member who never took a disc out — the drop-out witness. Lesson 2.2’s difference operation will return her absence as a result, and the join will let her empty side fall away.' },
  { kind: 'para', text: 'Name what you have just walked, because the rest of the book speaks these words without pausing. A **relation** is a table: member and loan are both relations. A **tuple** is a row: (m1, Ana, Pune) is one tuple of member. An **attribute** is a column: mid, name and city are member’s three attributes; mid, film, genre and due are loan’s four. The **degree** of a relation is its attribute count. Gloss it like this: the degree is the number of boxes on the form, and the form never changes. It is a schema fact — fixed by the declaration, identical at every moment. member’s degree is 3, loan’s is 4. The **cardinality** is the tuple count at one moment. Gloss: it is how many filled rows sit in the table today. It is an instance fact. Both relations hold 5 tuples today, and both counts will move the first time the club changes. Lesson 1.2 met this dictionary on a four-attribute instructor table; from here to the chapter’s end, the film club owns it.' },
  { kind: 'terms', items: [
    { term: 'relation', def: 'a table of the relational model: a named set of tuples over a fixed attribute list — and a set keeps each element at most once. member and loan are this lesson’s two relations.' },
    { term: 'tuple', def: 'one row of a relation: an ordered list of values, one per attribute, in order. (m3, Cara, Pune) is a tuple of member; (m3, Vastra, thriller, 03-02) is a tuple of loan.' },
    { term: 'attribute', def: 'one column of a relation: a named slot that every tuple fills — one box on the form. member has 3 attributes — mid, name, city; loan has 4 — mid, film, genre, due.' },
    { term: 'degree', def: 'the number of attributes of a relation — the number of boxes on the form. A schema fact, fixed by the declaration. member’s degree is 3; loan’s is 4.' },
    { term: 'cardinality', def: 'the number of tuples a relation holds at one moment — how many filled rows today. An instance fact, moved by insertions and deletions. member and loan each hold 5 tuples today.' },
  ] },
  { kind: 'table', caption: 'The census dictionary, read on both relations of the club.', head: ['The question you ask', 'The word', 'member', 'loan'], rows: [
    ['How many columns does it have?', 'degree', '3 — mid, name, city', '4 — mid, film, genre, due'],
    ['How many rows does it hold today?', 'cardinality', '5', '5'],
    ['What is one row called?', 'tuple', 'e.g. (m1, Ana, Pune)', 'e.g. (m3, Vastra, thriller, 03-02)'],
    ['What is the whole table called?', 'relation', 'member', 'loan'],
  ] },
  { kind: 'formula', name: 'Degree and cardinality — the club’s census', latex: '\\deg(member) = 3,\\ \\ |member| = 5; \\qquad \\deg(loan) = 4,\\ \\ |loan| = 5', note: 'degree asks the frame — the attribute list, fixed by the schema, the boxes on the form. cardinality asks the moment — the filled rows on hand today.' },
  { kind: 'example', title: 'Illustration 1. Walk both relations and count the census.', steps: [
    'Take member as pinned: 5 tuples over the attributes mid, name and city. Its degree is 3, and its cardinality is 5.',
    'So, count its stored values: every member tuple carries 3 values, one per attribute — one per box — giving $5 \\times 3 = 15$ stored values in the member relation.',
    'Now, take loan as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5 — hence $5 \\times 4 = 20$ stored values.',
    'Check the identifiers: the member tuples carry 5 distinct mids — m1, m2, m3, m4, m5, each exactly once. The loan tuples carry only 4 distinct mids, because m3 rides two rows.',
    'Hence the whole club today prices at $15 + 20 = 35$ stored values across two relations. Small enough to audit by hand — exactly as designed.',
  ], answer: 'member: degree 3, 5 tuples, 15 stored values; loan: degree 4, 5 tuples, 20 stored values; 5 distinct member mids; 35 stored values in all.' },
  { kind: 'callout', tone: 'insight', title: 'Small on purpose', text: 'Five members, five loans, thirty-five stored values. The club is small so that every claim in this chapter can be audited by hand. And the audit habit scales by substitution. Admit the club’s hundredth member. What moves? The degree does not move. The set law does not weaken. A key is still a key. Only the cardinality does what cardinality does, which is move. When a later lesson makes a claim, keep chapter 1’s reflex. Ask: what does this price on the roster?' },
  { kind: 'callout', tone: 'exam', title: 'How this seat is examined', text: 'The exam ledger for this book — GATE CSE Section 9 and UGC NET Unit 4 — names its database lines: ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson is the vocabulary every one of those lines runs on. The standing opener form is identification. Here is a small relation. Name its degree, its cardinality, a tuple, an attribute, the domain a value draws from, and the attribute that names a row. Examiners return to these openers year after year. Why? Because everything harder collapses without them. The five-option forms below — in the quiz and again in the exercises — rehearse exactly that dress.' },
  { kind: 'para', text: 'Two honest notes before the laws arrive. First, the figure tinted the mid columns on purpose. The two relations are linked by nothing but values that match. That design decision is chapter 1’s answer to pointers — the relational family’s answer — and the whole apparatus of lesson 2.2 runs on that thread: the join, the difference, the drop-out. Second, the tables above were listed tidily. m1 came before m2, and the loans were grouped by member. You should already distrust that tidiness, because the next section takes it away. A relation is not a filing cabinet. The order you just saw is about to be declared meaningless.' },
]

// ---------------------------------------------------------------------------
// seat 21 part part-db21-b.ts
// ---------------------------------------------------------------------------

/* part-db21-b.ts — CS RUN 44, seat 2.1 'Relations, Tuples and Keys', middle third:
   the set law — a relation is a set of tuples, no duplicates and no order, with
   the duplicate-refusal priced — and then the tuple itself as an ordered list of
   values. Registry: the builder db21SetLawSvg is defined here and used by this
   file's figure only. */

function db21SetLawSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 720
  const cards: { x: number; y: number; t: string }[] = [
    { x: 36, y: 108, t: '(m2, Bala, Delhi)' },
    { x: 214, y: 124, t: '(m4, Divya, Nashik)' },
    { x: 36, y: 168, t: '(m1, Ana, Pune)' },
    { x: 214, y: 184, t: '(m5, Esha, Delhi)' },
    { x: 125, y: 240, t: '(m3, Cara, Pune)' },
  ]
  const card = (c: { x: number; y: number; t: string }): string =>
    `<rect x="${c.x}" y="${c.y}" width="172" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${c.x + 86}" y="${c.y + 19}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${c.t}</text>`
  const setCards = cards.map(card).join('')
  return (
    `<svg viewBox="0 0 ${W} 368" role="img" aria-label="The member relation drawn as a set, and a duplicate refused. Left: a set panel holding five tuple cards in a deliberately shuffled order — (m2, Bala, Delhi), (m4, Divya, Nashik), (m1, Ana, Pune), (m5, Esha, Delhi), (m3, Cara, Pune) — with the note that no order lives among them. Right: a sixth card reading (m4, Divya, Nashik) — the clerk's retype — sends a violet arrow toward the set and is blocked by a red cross: refused, because the set already holds it, and the cardinality stays 5.">` +
    `<text x="214" y="52" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">drawn as a set — the card order is deliberately shuffled</text>` +
    `<rect x="16" y="64" width="396" height="240" rx="10" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.4"/>` +
    `<text x="214" y="88" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the member relation — a set of five tuples</text>` +
    setCards +
    `<text x="214" y="290" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">no order — the same relation however the cards are listed</text>` +
    `<text x="574" y="52" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the clerk retypes Divya’s row</text>` +
    `<rect x="468" y="64" width="212" height="30" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="574" y="83" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">(m4, Divya, Nashik)</text>` +
    `<line x1="468" y1="79" x2="452" y2="79" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#db21sl-arr)"/>` +
    `<line x1="435" y1="72" x2="449" y2="86" stroke="#dc2626" stroke-width="2"/>` +
    `<line x1="435" y1="86" x2="449" y2="72" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="574" y="122" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#dc2626">REFUSED</text>` +
    `<text x="574" y="142" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the set already holds (m4, Divya, Nashik)</text>` +
    `<text x="574" y="162" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">a set admits an element at most once</text>` +
    `<text x="574" y="182" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">cardinality stays 5 — retyping adds nothing</text>` +
    `<text x="360" y="344" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the set law: no duplicates, no order — the relation is the set, not the listing</text>` +
    `<defs><marker id="db21sl-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks21b: Block[] = [
  { kind: 'heading', text: 'A Relation Is a Set of Tuples' },
  { kind: 'para', text: 'The model’s first law is here, and in the long run it is the deepest one. A relation is not a sequence of rows. It is a **set** of tuples. The word is the mathematician’s, and it carries both of its meanings at once. Meaning one: a set holds each of its elements at most once. No duplicates, ever. Meaning two: a set keeps no order among its elements. The member relation is not ‘Ana’s row first, then Bala’s’. It is the five tuples, full stop. The Mathematics shelf’s Set Theory book owns this ground from first principles, and the relational model borrows it whole. This section prices what the borrowing means for a table with real rows in it. The price is one refusal and one liberation.' },
  { kind: 'figure', caption: 'The same member relation drawn as a set: five tuple cards in a deliberately shuffled listing — the order carries no meaning. A sixth card, (m4, Divya, Nashik), knocks and is refused with a red cross: the set already holds it, so the retype adds nothing and the cardinality stays 5.', svg: db21SetLawSvg() },
  { kind: 'para', text: 'Read the left panel of the figure first. The five member tuples sit as cards, shuffled on purpose: (m2, Bala, Delhi) near the top, (m3, Cara, Pune) low, the rest scattered between. Did anything about the club change when the cards were rearranged? No. The relation is the set, not the listing. Any two listings of the same five tuples denote exactly the same relation. Now read the right panel. A clerk retypes Divya’s row at the end of a long day. The model refuses the second copy before it can exist as data. Why? (m4, Divya, Nashik) is already an element of the set, and a set cannot hold an element twice. So the cardinality stays 5. Now notice what the refusal is not. It is not an error message bolted on afterwards. It is not a cleanup job for the night batch. It is what the word set means, applied to data.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the set law', text: 'A relation is a **set** of tuples. Each tuple is held at most once — an attempted insertion of a tuple the relation already holds is refused, changing nothing — and no order exists among the tuples: two listings denote the same relation exactly when they hold the same set of tuples. In five-year-old words: a relation is a sticker album. Each sticker goes in once — a second copy is turned away at the door — and the pages keep no order. However you flip the album, it is the same collection.' },
  { kind: 'para', text: 'A word on what ‘the same tuple’ means. The whole refusal hangs on it, and the precision will save you from a standard trap. Two tuples are the same exactly when they agree in every position: same values, same order, all the way along. So (m4, Divya, Nashik) and (m4, Divya, Pune) are different tuples. They state different facts — Divya in two cities. And the set law says nothing against a relation holding both. What it refuses is only the exact double. The distinction matters because the set law is honest about its own reach. It bans repetition, not contradiction. The pair ‘Divya in Nashik’ and ‘Divya in Pune’ is a contradiction the set law alone would tolerate. What forbids it is the key discipline — the declaration that mid names a row — which the section after next takes up. One law at a time. Each law does its own work.' },
  { kind: 'para', text: 'Why forbid duplicates at all? Chapter 1’s answer and this chapter’s are the same answer at two scales. Chapter 1 priced the same fact stored in two files: six addresses living as twelve stored values. Every extra home was a chance to disagree, and a bill to pay on update day. A duplicate row inside one relation is the same disease at one remove. The same tuple stored twice states a fact that is already stated. It adds nothing. And it quietly inflates every count that touches it. Ask the club how many discs are out: a retyped Ravan row would answer 6 for a shelf of 5. Ask how many members: a doubled Divya row would answer 6 for a club of 5. The set law refuses the duplicate at the door. So the question ‘how many tuples?’ always means ‘how many facts?’. The census habit survives contact with the data.' },
  { kind: 'list', marker: 'disc', items: [
    '**Counting stays honest:** the cardinality is the number of distinct facts held. So every count, total and average downstream counts each fact exactly once.',
    '**Equality stays simple:** two relations are equal exactly when they hold the same set of tuples. No listing to compare. No order to reconstruct.',
    '**Updates stay pointed:** an insertion adds a tuple the set lacks. A deletion removes one it holds. And a retype of a tuple already held changes nothing at all.',
    '**The algebra stays closed:** lesson 2.2’s operations take relations in and hand relations back out. Sets to sets. That is what lets them compose into pipelines.',
  ] },
  { kind: 'algorithm', title: 'Refusing a duplicate — the insert test the set law imposes', lines: [
    { code: 'on insert(t) into r:', note: 'a tuple t knocks at the door of relation r' },
    { code: '  if t ∈ r:', note: 'set membership — compare t with every tuple already held, position by position' },
    { code: '    refuse: r already holds t', note: 'the set law — an element is held at most once' },
    { code: '  else:', note: 'the newcomer is genuinely new' },
    { code: '    r ← r ∪ {t}', note: 'admit it; the cardinality rises by exactly one' },
  ], note: 'The test is why a retype can never grow the relation. Whatever the clerk types, the relation after the attempt is the same set as before.' },
  { kind: 'example', title: 'Illustration 2. Price the set law on a duplicate refusal.', steps: [
    'Take the member relation as pinned: 5 tuples, one of which is $t = (m4, Divya, Nashik)$.',
    'So, suppose the clerk retypes that row at day’s end. The proposed insertion is the tuple $t$, a second time.',
    'Now, apply the set law: $t \\in member$ already, and a set holds each element at most once. The retype is refused. Nothing is stored. The cardinality stays 5.',
    'Check the shuffle face of the same law: relist the five tuples in any order — Divya first, Esha second, the rest however. The set is unchanged, so the relation is unchanged.',
    'Hence the refusal and the order blindness are one law wearing two faces. The relation is the set of its tuples, not the listing of them. The clerk’s retype and the tutor’s reorder touch only listings.',
  ], answer: 'The retype is refused — member still holds exactly 5 tuples; every reordering of the five denotes the same relation.' },
  { kind: 'para', text: 'The order blindness deserves its own paragraph. It is where the model breaks most sharply from the file habits chapter 1 audited. In payroll.txt, position was meaning. Fields sat at fixed byte offsets. The program that read the thirtieth byte expected a salary. The Operating Systems book’s chapter 7 can tell you exactly how those bytes were laid out. In a relation, no tuple is ‘first’. A listing you see on screen — sorted by mid, say — is a display choice made for your eyes. It is a convenience of the reader, not a property of the data. The engine may keep the rows on disk in whatever arrangement makes its files fast. But it must answer every question as if only the set existed. That provision is not a small one. It is lesson 1.3’s data-independence shields in miniature: the storage may be rearranged freely beneath a logical structure that does not move. You will meet the shields again when Codd’s rules are audited in lesson 2.5.' },
  { kind: 'callout', tone: 'warn', title: 'The honest footnote: real SQL allows duplicates', text: 'The pure model of this chapter is a set discipline — no duplicates, ever. The industrial voice, SQL, is honestly looser. In practice its tables may carry duplicate rows — the trade calls those bags or multisets. Ask for DISTINCT, and the bag collapses back to a set. The looseness was bought deliberately, mostly for counting over bulk data. It is chapter 3’s story, named here at the doorstep and not opened early. The examination line follows the pure model — a relation is a set of tuples. So does this book, until SQL proper arrives to confess its differences.' },
  { kind: 'callout', tone: 'insight', title: 'The set law is a constraint, not a service', text: 'It is worth pausing on who does the refusing. A file system would have stored the clerk’s second copy without complaint. The operating system that owns the bytes cannot see that two rows state one fact, and chapter 1 priced exactly that blindness. A database-management system is different in kind. Part of its job is to say no. The schema declares the shape and the laws. The engine enforces them on every insertion, every update, every batch load. The refusal of a duplicate is the smallest example of the pattern. The same pattern will refuse a dangling member id in lesson 2.4, and a half-finished change later in the book. The model does not trust the clerk’s habits. It checks.' },
  { kind: 'para', text: 'So the relation is a set. A set of what? Of tuples — and the tuple deserves its own careful sentence. A **tuple** is an ordered list of values, one per attribute of the schema, in the schema’s order. (m1, Ana, Pune) is three values. The first is the mid. The second is the name. The third is the city. The order inside the tuple is real and fixed. Swap the first two values and you get (Ana, m1, Pune) — which is not a member tuple of a harsher kind, but not a member tuple at all. Yet the order among tuples, as the last section insisted, means nothing. Keep the two orders apart, and the model stops being confusing. Within a tuple, position is meaning. Among tuples, position is nothing.' },
  { kind: 'formula', name: 'The tuple as an ordered draw', latex: 't = (v_1, v_2, \\ldots, v_n) \\in D_1 \\times D_2 \\times \\cdots \\times D_n', note: 'one value per attribute, in the schema’s order — one draw from each well. The number of positions $n$ is the relation’s degree — 3 for member, 4 for loan.' },
  { kind: 'para', text: 'The arity is a discipline, not a description. Every member tuple carries exactly 3 values. The engine’s census checked each of the five, tuple by tuple. The same discipline holds 4 values in every loan tuple. Now try a proposed row with two values. Or with five. It is not a member tuple of a harsher kind — it is not a member tuple at all. The relation refuses it the way a typed variable refuses the wrong shape. This is the schema-versus-instance contract of lesson 1.2 wearing arithmetic clothes. The schema is a type. The instance is a value of that type. And a value that does not fit the type simply is not one. The degree is the type’s arity. The cardinality is the value’s size. The model never lets you forget which is which.' },
  { kind: 'para', text: 'A tuple can be read two ways, and both readings have careers ahead of them. Read it **positionally**: (m3, Cara, Pune) says the first value is m3, the second is Cara, the third is Pune. Read it **by name**: it says mid is m3, name is Cara, city is Pune. The positional reading is the relational algebra’s dialect. Lesson 2.2’s operations address positions and columns by order, and the algebra takes its name from the mathematics of relations. The by-name reading is SQL’s dialect. Chapter 3’s language asks for name = ‘Cara’ and never for ‘the second column’. That is precisely why relation schemas carry attribute names at all. A professional reads both without conscious translation — the way you read two dialects of one language. The exercises below make you practise while the stakes are still low.' },
  { kind: 'para', text: 'One question is now standing in the room, and it is the right door to the next section. The values inside the tuples — m3, Cara, Pune, Sahib, 03-02 — where are they allowed to come from? The positions are typed by the schema’s arity. But what types the values? A name is not a date. A genre is not an id. Nothing in the attribute list says so yet. The answer is the **domain** — the declared set of permitted values for one attribute. With it comes the model’s second law, the atomic-value law. The set law disciplined the rows. The domain law disciplines the cells. That is the next section’s work. And it is where part of the club’s design finally gets its reason — why one film per cell, why two tuples for Cara.' },
  { kind: 'terms', items: [
    { term: 'set law', def: 'a relation is a set of tuples: each tuple held at most once — an exact re-insertion is refused, like a second copy of one sticker turned away — and no order among tuples, so any two listings of the same tuples denote the same relation.' },
    { term: 'duplicate refusal', def: 'the set law’s enforcement face: inserting a tuple the relation already holds changes nothing — the door says no, and the cardinality cannot rise by retyping.' },
    { term: 'tuple (formal)', def: 'an ordered list of values, one per attribute, in the schema’s order — one value per box. (m1, Ana, Pune) for member; (m3, Vastra, thriller, 03-02) for loan.' },
    { term: 'arity', def: 'the number of positions in each tuple — the degree, the number of boxes on the form. Every member tuple carries exactly 3 values; every loan tuple exactly 4.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 21 part part-db21-c.ts
// ---------------------------------------------------------------------------

// part-db21-c.ts — CS RUN 44, seat 2.1 'Relations, Tuples and Keys', last third:
// the domains and the atomic-value law (builder db21DomainSvg), the keys first
// pass, the schema-versus-instance contract repriced on the film club, the quiz
// (pinned key V-DB21: [2, 3, 4, 0, 1]) and the exercises. Solution builders:
// db21KeyGridSvg, db21SchemaSvg.

function db21DomainSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const W = 740
  const well = (
    x: number,
    title: string,
    sub: string,
    values: { t: string; drawn: boolean }[],
    notes: string[],
  ): string => {
    const cx = x + 110
    const chips = values
      .map((v, i) => {
        const y = 170 + i * 27
        const stroke = v.drawn ? '#7c3aed' : '#94a3b8'
        const fill = v.drawn ? '#7c3aed' : '#2563eb'
        const fillOp = v.drawn ? '0.10' : '0.08'
        const weight = v.drawn ? ' font-weight="600"' : ''
        const color = v.drawn ? '#7c3aed' : '#1e293b'
        return (
          `<rect x="${x + 78}" y="${y}" width="64" height="20" rx="4" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${v.drawn ? '1.6' : '1'}"/>` +
          `<text x="${cx}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12"${weight} fill="${color}">${v.t}</text>`
        )
      })
      .join('')
    const noteText = notes
      .map((t, i) => `<text x="${cx}" y="${254 + i * 18}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${t}</text>`)
      .join('')
    return (
      `<rect x="${x}" y="116" width="220" height="184" rx="8" fill="#e2e8f0" fill-opacity="0.55" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<text x="${cx}" y="140" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">${title}</text>` +
      `<text x="${cx}" y="158" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${sub}</text>` +
      chips +
      noteText
    )
  }
  const arrow = (x1: number, x2: number): string =>
    `<line x1="${x1}" y1="62" x2="${x2}" y2="110" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#db21dm-arr)"/>`
  return (
    `<svg viewBox="0 0 ${W} 384" role="img" aria-label="The domain census for the member relation. A tuple card reads the tuple (m3, Cara, Pune) — three values, one per attribute — and three violet arrows drop into three domain wells: the mid domain holding m1, m2, m3, m4, m5 with m3 drawn; the name domain holding Ana, Bala, Cara, Divya, Esha with Cara drawn; the city domain holding Pune, Delhi, Nashik with Pune drawn, and the notes that only 3 lived values serve 5 tuples, Pune repeating for Ana and Cara, Delhi repeating for Bala and Esha. Below, the atomic-value law: a dashed red-crossed cell holding the set {Sahib, Vastra} is refused — not a legal value.">` +
    `<rect x="200" y="24" width="340" height="36" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="370" y="39" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the tuple (m3, Cara, Pune)</text>` +
    `<text x="370" y="53" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">three values — one per attribute</text>` +
    arrow(300, 126) +
    arrow(370, 370) +
    arrow(440, 614) +
    well(16, 'the mid domain', 'the ids the club issues', [
      { t: 'm1', drawn: false },
      { t: 'm2', drawn: false },
      { t: 'm3', drawn: true },
      { t: 'm4', drawn: false },
      { t: 'm5', drawn: false },
    ], []) +
    well(260, 'the name domain', 'the permitted names', [
      { t: 'Ana', drawn: false },
      { t: 'Bala', drawn: false },
      { t: 'Cara', drawn: true },
      { t: 'Divya', drawn: false },
      { t: 'Esha', drawn: false },
    ], []) +
    well(504, 'the city domain', 'the cities the club records', [
      { t: 'Pune', drawn: true },
      { t: 'Delhi', drawn: false },
      { t: 'Nashik', drawn: false },
    ], ['only 3 lived values for 5 tuples', 'Pune repeats — Ana and Cara', 'Delhi repeats — Bala and Esha']) +
    `<rect x="16" y="318" width="184" height="28" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 3"/>` +
    `<text x="108" y="336" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">{Sahib, Vastra}</text>` +
    `<line x1="209" y1="325" x2="223" y2="339" stroke="#dc2626" stroke-width="2"/>` +
    `<line x1="209" y1="339" x2="223" y2="325" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="236" y="326" font-family="${font}" font-size="12" font-weight="600" fill="#dc2626">NOT a legal value — the atomic-value law:</text>` +
    `<text x="236" y="344" font-family="${font}" font-size="12" fill="#334155">every element of a domain is an indivisible unit —</text>` +
    `<text x="236" y="362" font-family="${font}" font-size="12" fill="#334155">one film per cell; two films out are two tuples, never one cell</text>` +
    `<defs><marker id="db21dm-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker></defs>` +
    `</svg>`
  )
}

function db21KeyGridSvg(): string {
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
  const member = memberRows
    .map((r, i) => {
      const y = 123 + i * 26
      const sep = i === 0 ? '' : `<line x1="24" y1="${y - 17}" x2="340" y2="${y - 17}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return (
        sep +
        `<text x="46" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
        `<text x="86" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="210" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>` +
        `<path d="M 321 ${y + 1} L 326 ${y + 6} L 336 ${y - 6}" fill="none" stroke="#059669" stroke-width="1.8"/>`
      )
    })
    .join('')
  const loan = loanRows
    .map((r, i) => {
      const y = 123 + i * 26
      const isCara = r[0] === 'm3'
      const sep = i === 0 ? '' : `<line x1="380" y1="${y - 17}" x2="696" y2="${y - 17}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      const mid = isCara
        ? `<text x="400" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#d97706">${r[0]}</text>`
        : `<text x="400" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${r[0]}</text>`
      return (
        sep +
        (isCara ? `<rect x="374" y="${y - 17}" width="328" height="26" fill="#d97706" fill-opacity="0.08"/>` : '') +
        mid +
        `<text x="438" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
        `<text x="548" y="${y}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>` +
        `<text x="696" y="${y}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[3]}</text>`
      )
    })
    .join('')
  return (
    `<svg viewBox="0 0 720 324" role="img" aria-label="The key-first-pass grid. Above, the primary-key convention: the schema member with mid underlined. Left, the member table with a seen-once column of emerald ticks — every one of the 5 mids, m1 to m5, appears exactly once. Right, the loan table where m3 rides two rows, both tinted amber — so mid alone does not identify a loan row. The full identification craft is lesson 2.4's subject.">` +
    `<text x="360" y="26" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the primary-key convention — underline the attribute that names the row</text>` +
    `<text x="360" y="52" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">member(<tspan text-decoration="underline">mid</tspan>, name, city)</text>` +
    `<text x="182" y="76" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">member — 5 rows, 5 distinct mids</text>` +
    `<rect x="16" y="84" width="332" height="158" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="46" y="99" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="86" y="99" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="210" y="99" font-family="${font}" font-size="12" fill="#64748b">city</text>` +
    `<text x="328" y="99" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">once</text>` +
    member +
    `<text x="182" y="262" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">every mid appears exactly once</text>` +
    `<text x="538" y="76" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#d97706">loan — 5 rows, m3 rides two of them</text>` +
    `<rect x="372" y="84" width="332" height="158" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="400" y="99" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="438" y="99" font-family="${font}" font-size="12" fill="#64748b">film</text>` +
    `<text x="548" y="99" font-family="${font}" font-size="12" fill="#64748b">genre</text>` +
    `<text x="696" y="99" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">due</text>` +
    loan +
    `<text x="538" y="262" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">mid repeats — it does not identify a loan row</text>` +
    `<text x="360" y="300" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">the full identification craft — superkeys, candidate keys, alternates, foreign keys — is lesson 2.4’s subject</text>` +
    `</svg>`
  )
}

function db21SchemaSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const roster: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const mini = (x: number, moved: boolean): string => {
    const midX = x + 44
    const nameX = x + 74
    const cityX = x + 196
    const rows = roster
      .map((r, i) => {
        const y = 173 + i * 26
        const sep = i === 0 ? '' : `<line x1="${x + 14}" y1="${y - 17}" x2="${x + 318}" y2="${y - 17}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
        const cityCell =
          moved && i === 0
            ? `<rect x="${cityX - 8}" y="${y - 15}" width="60" height="22" rx="4" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.4"/>` +
              `<text x="${cityX + 22}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">Delhi</text>`
            : `<text x="${cityX}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`
        return (
          sep +
          `<text x="${midX}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${r[0]}</text>` +
          `<text x="${nameX}" y="${y}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          cityCell
        )
      })
      .join('')
    return (
      `<rect x="${x}" y="108" width="332" height="196" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<text x="${x + 166}" y="130" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${moved ? 'after Ana moves to Delhi — still 5 tuples' : 'the instance today — 5 tuples'}</text>` +
      `<text x="${midX}" y="150" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
      `<text x="${nameX}" y="150" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
      `<text x="${cityX}" y="150" font-family="${font}" font-size="12" fill="#64748b">city</text>` +
      rows
    )
  }
  return (
    `<svg viewBox="0 0 720 364" role="img" aria-label="The schema-versus-instance panel. Above, a schema card: the schema — declared once, it holds — reading member with mid underlined, degree 3, the type, not the values. Below, two instance snapshots of the same schema: the instance today with the five pinned tuples; and the instance after Ana moves to Delhi, where Ana's city cell is rewritten to Delhi and the cardinality is still 5. The schema does not move.">` +
    `<rect x="150" y="20" width="420" height="54" rx="8" fill="#e2e8f0" fill-opacity="0.6" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M 150 44 L 150 28 Q 150 20 158 20 L 562 20 Q 570 20 570 28 L 570 44 Z" fill="#2563eb"/>` +
    `<text x="360" y="36" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">the schema — declared once, it holds</text>` +
    `<text x="360" y="63" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">member(<tspan text-decoration="underline">mid</tspan>, name, city) · degree 3 · the type, not the values</text>` +
    `<line x1="250" y1="74" x2="182" y2="104" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db21sc-arr)"/>` +
    `<line x1="470" y1="74" x2="538" y2="104" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db21sc-arr)"/>` +
    mini(16, false) +
    mini(372, true) +
    `<text x="360" y="330" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">an update rewrites one value (5 → 5); an insertion adds a tuple (5 → 6)</text>` +
    `<text x="360" y="350" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">the schema member(mid, name, city) does not move — the type outlives every value it holds</text>` +
    `<defs><marker id="db21sc-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks21c: Block[] = [
  { kind: 'heading', text: 'Domains and the Atomic-Value Law' },
  { kind: 'para', text: 'Every attribute draws its values from a **domain**. A domain is the set of permitted values for that attribute, declared with the schema and fixed exactly as the attribute list is. member’s three attributes give it three domains — call them the mid domain, the name domain and the city domain. loan has four, adding the titles, the genres and the due dates. A domain is a type in the fullest sense. Gloss it like this: a domain is the bag of allowed answers for one box on the form. The mid domain is the set of identifiers the club issues. The name domain is the set of permitted names. The city domain is the set of cities the club will record. When a tuple fills a position, the value must come from that position’s domain. So a tuple is not merely an ordered list. It is an ordered list of typed positions, drawn one value per well.' },
  { kind: 'figure', caption: 'The domain census for member: three domain wells — the ids the club issues, the permitted names, the cities — and the tuple (m3, Cara, Pune) drawing one value from each. The city well holds only 3 lived values for 5 tuples (Pune repeats for Ana and Cara, Delhi for Bala and Esha); the domain itself is larger. Below, the atomic-value law refuses a set-valued cell.', svg: db21DomainSvg() },
  { kind: 'para', text: 'The figure makes two distinctions visible, and both are examination staples. First, lived values against the domain. Today’s city column holds 3 distinct values — Pune, Delhi, Nashik. Why only 3? Because Pune repeats for Ana and Cara, and Delhi for Bala and Esha. The domain itself is every city the club would ever record, and today’s instance lives on only 3 of them. Lesson 2.2’s projection is exactly the act of listing a domain’s lived values. Its census — 5 tuples collapsing to 3 values — is already pinned for that seat. Second, every member tuple carries exactly 3 values, one per well. The engine’s census again, now seen as what it truly is. It is an arity check, position by position, domain by domain. The degree tells you how many wells there are. The tuple tells you how many draws it makes. And the two counts must agree.' },
  { kind: 'para', text: 'Now the law that keeps the cells honest. A domain is **atomic** if each of its elements is an indivisible unit. Say it more plainly: a thing the model agrees to store whole and never to take apart. The test is not about the value’s internal structure. It is about how the database uses the value. A due date like 03-02 is atomic if the club treats a due date as one thing, asked about whole. It stops being atomic the day the queries start splitting it into day and month to compute on the parts — at which point the honest design gives the parts their own attributes. The classic failure is the set-valued cell. Our own club shows why it tempts. Cara has two films out. So why not one row with a films column holding {Vastra, Ravan}? Because that cell’s domain would be sets of titles. Its elements have subparts. The subparts are what every real question is about. And every answer becomes a little parsing job before it can begin.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the atomic-value law', text: 'The domains of a relation’s attributes must be atomic: each element of each domain is an indivisible unit, so far as the database is concerned. The test is use, not substance — a value is atomic exactly when the model stores it whole and the queries treat it whole. Sets of titles are not atomic; one title is. In five-year-old words: each box holds one whole thing — one sticker, one film, one city. A box never holds a little bag of things. A bag has pieces, and the pieces are what we ask about.' },
  { kind: 'para', text: 'The relational answer to Cara’s two films is already standing in front of us, and it uses this lesson’s two laws together. The atomic-value law says one film per cell. The set law says a relation may hold as many tuples as the facts require. So Cara’s two discs out are two tuples of loan: (m3, Vastra, thriller, 03-02) and (m3, Ravan, drama, 12-02). Distinct rows, nothing duplicated, each stating one clean fact. The set-valued cell is not merely unlawful. It is unnecessary. And Esha’s zero discs are zero tuples. Absence is expressed by the set holding nothing on her side — not by a special value doing absence’s work inside a cell. This is the model’s quiet genius. Flat cells, as many rows as the facts need, and the two laws doing between them the work that weaker designs push into the values themselves.' },
  { kind: 'para', text: 'Now the whole lesson closes into one formal line. Each member tuple is one point of the cartesian product of the three domains. And the relation is the set of points that are currently true:' },
  { kind: 'equation', latex: 'member \\subseteq D_{mid} \\times D_{name} \\times D_{city}', note: 'every member tuple is an ordered triple of values, one drawn from each domain. Today’s instance is the 5 points of the product that hold. The degree is the number of factors in the product — 3 for member, 4 for loan.' },
  { kind: 'callout', tone: 'warn', title: 'The null marker, named and deferred', text: 'Real data has holes. A member may decline to give a city. A due date may not be set yet. The model has a special marker for such holes: **null**, a value that is unknown or does not exist. Nulls are honest trouble. They make counting and comparing subtle, and the SQL chapters price that trouble properly. This chapter’s club is kept null-free on purpose, so that the laws land clean. When you meet nulls for real, you will meet them standing on a structure you already own.' },

  { kind: 'heading', text: 'Keys: A First Pass' },
  { kind: 'para', text: 'Ask the model’s most practical question: what names a row? Say the clerk wants to change Cara’s city. The instruction must pick out exactly one tuple of member. But ‘the row that says Cara’ will not do. Why not? Nothing in the model forbids a second Cara from enrolling next season. The attribute that does the picking is called a **key** — the name-tag that points at one row and only one row. In member the answer is pinned and engine-checked. The mid column carries 5 distinct values across 5 tuples — m1, m2, m3, m4, m5, each exactly once. So a mid names exactly one member row. Say ‘the member with mid m3’, and no ambiguity survives. mid identifies every member tuple. And that identification is worth a declared status, with a printing convention of its own.' },
  { kind: 'para', text: 'The convention is old and simple. In print, the primary key is underlined inside the schema — $member(\\underline{mid},\\ name,\\ city)$. The underline says two things at once. Every tuple’s mid is unique: no two rows share one value. And every tuple’s mid exists: no row lacks one. Be precise about what the underline is. It is a designer’s declaration, made in the schema. The engine then enforces it on every instance. It is not a discovery the engine makes on its own. The attribute list alone would never tell you mid is special. city is every bit as much an attribute. And city repeats — Pune twice, Delhi twice. That is exactly why city cannot name a row. The key is a promise the schema makes. The uniqueness census is the engine checking the promise against today’s five tuples. And the promise is only as good as the census behind it.' },
  { kind: 'para', text: 'The same column name in the other relation is not a key, and seeing why is the sharpest thing this section teaches. loan’s mid column repeats. m3 rides two rows — Cara’s Vastra and Cara’s Ravan. So ‘the loan with mid m3’ fails to name a row. It names two. The ledger’s own identification is subtler, and the engine checked it. The loan rows are unique as pairs — no (mid, film) combination repeats. So the thread that names a loan row is a composite of two attributes. Is that pair the right key? Or is it merely one candidate among several? That is a genuine craft question with real design consequences. It is not this lesson’s to settle. The full identification craft — superkeys, candidate keys, alternate keys, and the foreign key that points loan’s mid at member’s mid — is lesson 2.4’s whole subject. Named here honestly, deferred there. This lesson keeps only the first fact. A relation needs something that names its rows. And in member, that something is mid.' },
  { kind: 'callout', tone: 'warn', title: 'The first column is not automatically the key', text: 'Examiners love this superstition. Nothing about being first makes an attribute a key. Nothing about being shortest. Nothing about being a number. mid names member because the mids happen to be unique — the census of 5 rows against 5 distinct values. And it fails for loan because m3 repeats there. The underline is a declaration the designer is accountable for. Underline an attribute whose values repeat, and the engine will refuse honest data on the altar of a bad promise. The full test — uniqueness plus minimality — is lesson 2.4’s. The habit of demanding the census first starts here.' },
  { kind: 'callout', tone: 'insight', title: 'The whole chapter runs on this thread', text: 'The mid thread tinted in this lesson’s first figure is the chapter’s circulatory system. Lesson 2.2’s join will build every combined fact — Ana and her Sahib, Cara and her two discs. How? By matching member’s mid values against loan’s. Lesson 2.4 will name the discipline that keeps the two mid columns honest about each other: the foreign key. And when the data grows, keys are what let one row be found once and changed once. That is chapter 1’s one-fact-once contract, kept enforceable. Identification is not bookkeeping before the real work. It is the real work, wearing its simplest face.' },

  { kind: 'heading', text: 'The Contract Repriced: The Schema Holds, the Instance Moves' },
  { kind: 'para', text: 'Chapter 1’s deepest distinction now lands on the film club. It is the schema versus the instance — the type versus the value — lesson 1.2’s contract. And it lands harder here, because the club has laws underneath it. The **schema** is what the club declared once: member(mid, name, city) with its three domains and mid underlined as the key; loan(mid, film, genre, due) with its four. Degree fixed. Domains fixed. Key declared. It is a type definition, and like any type it does not care which values exist. The **instance** is what exists now: these particular 5 tuples in each relation, a snapshot with a timestamp. Tomorrow the world moves. Ana relocates to Delhi. A sixth member enrolls. The instance moves with it. Her update rewrites one value inside one tuple. The insertion adds a whole tuple. And member’s cardinality goes from 5 to 6. The schema does not move at all. The type outlives every value it ever held. And that is precisely the property that lets programs outlive the data.' },
  { kind: 'para', text: 'Stand where the chapter now stands. You own the objects — relation, tuple, attribute, domain, degree, cardinality. You own the two first laws — the set law and the atomic-value law. You own the first idea of a key. Lesson 2.2 walks through the next door and proves the relational algebra on this exact club. select picks rows. project picks columns and collapses the city column’s five tuples to its three values. The set operations combine whole relations. The cartesian product pairs every member with every loan — 25 pairs. The join keeps only the matched ones: 5 tuples, Cara doubled, Esha dropped, exactly as the engine pinned them. Lesson 2.3 shows the calculus saying the same things declaratively. Lesson 2.4 returns to build the identification craft in full. Lesson 2.5 audits Codd’s twelve rules. The review walks it all again from above. Every one of those lessons assumes today’s five words the way algebra assumes numbers.' },
  { kind: 'para', text: 'One last turn of the examination lens, because this seat genuinely is the standing opener. GATE CSE Section 9’s database line and UGC NET’s Unit 4 open their relational questions with identification. Here is a relation. Name its degree, its cardinality, a tuple, an attribute, the domain a value draws from, and the attribute that names a row. The quiz and exercises below rehearse exactly that dress. Five options. One pinned answer. Distractors built from the neighbouring ideas that look like the right ones. Answer them without looking back, then look back. The club is small enough that ‘I think’ is always one count away from ‘I know’. The mathematics starts in earnest in the next lesson. And it starts on today’s five tuples.' },
  { kind: 'terms', items: [
    { term: 'domain', def: 'the set of permitted values for one attribute, declared with the schema — the bag of allowed answers for one box. member’s city draws from the city domain; today’s instance lives on 3 of its values — Pune, Delhi, Nashik.' },
    { term: 'atomic domain', def: 'a domain whose elements are indivisible units so far as the database is concerned — stored whole, asked about whole, never split for convenience. Sets of titles are not atomic; one title is.' },
    { term: 'primary key', def: 'the attribute, or attributes, whose value names each tuple — unique in every row, present in every row. member’s key is mid: 5 tuples, 5 distinct mids, each seen once. In print: $member(\\underline{mid},\\ name,\\ city)$. The underline is the printed promise.' },
    { term: 'relation schema', def: 'the type: the relation’s name, its attribute list, the domains they draw from, and the key declaration — written once and held, like the blank form before any row is filled. $member(\\underline{mid},\\ name,\\ city)$. The form is the type.' },
    { term: 'relation instance', def: 'the value: the actual set of tuples at one moment — member’s 5 tuples today. The filled form is today’s picture. Instances move; the schema holds.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'This lesson pins the film club’s loan relation. What are its degree and its cardinality?', options: [
      'Degree 3 and cardinality 5 — mid, film and genre over five rows.',
      'Degree 4 and cardinality 4 — the four members who hold a disc out.',
      'Degree 4 and cardinality 5 — mid, film, genre and due over five rows.',
      'Degree 5 and cardinality 4 — five attributes over the four borrowing members.',
      'Degree 4 and cardinality 3 — the three genres classic, drama and thriller.',
    ], answer: 2, explain: 'The degree counts the attributes — mid, film, genre and due. So loan’s degree is 4. The cardinality counts the tuples on hand today. The ledger holds 5: Ana’s Sahib, Bala’s Ravan, Cara’s Vastra, Cara’s Ravan and Divya’s Sahib. Option 0 drops the due attribute, so it reads member’s shape. Option 1 counts the 4 distinct borrowing mids. But Cara rides two rows, so the tuples number 5, not 4. Option 3 swaps the two words and invents a fifth attribute no census supports. Option 4 confuses the cardinality with the genre census — the 3 distinct genres, classic, drama and thriller, are what the genre column collapses to, not the row count.' },
    { q: 'A clerk retypes Cara’s loan row (m3, Vastra, thriller, 03-02) a second time into loan. What does loan hold afterwards, and why?', options: [
      'Six tuples — a retype is an insertion like any other, and files grow.',
      'Six tuples, but only until a nightly cleanup deletes the duplicate.',
      'Five tuples — the second copy is stored, but queries are taught to skip it.',
      'Five tuples — a relation is a set, a set holds each element at most once, and the retype is refused outright.',
      'Ten tuples — every existing row is duplicated to keep the ledger balanced.',
    ], answer: 3, explain: 'The set law is the whole answer. (m3, Vastra, thriller, 03-02) is already an element of loan. A set admits an element at most once. So the retype changes nothing — the cardinality stays 5. Option 0 thinks in file terms, where appending is always possible — precisely the habit chapter 1 priced. Option 1 invents a cleanup service. Nothing needs deleting, because nothing was admitted. Option 2 describes a bag with the duplicates hidden from queries. That is real SQL’s honest looseness, not the pure model this chapter teaches. Option 4 is arithmetic without a law behind it: duplicating every row is not anything the model or any file system does.' },
    { q: 'Which one of these would violate the atomic-value law if used as a single attribute of the film club’s relations?', options: [
      'due — the date 03-02, stored whole and asked about whole.',
      'genre — short strings such as classic, drama and thriller.',
      'mid — the indivisible identifiers m1 through m5.',
      'film — one title per row, such as Vastra.',
      'titles — a column holding the set {Sahib, Vastra} of all the discs a member has out.',
    ], answer: 4, explain: 'The atomic-value law demands that each element of a domain be an indivisible unit, so far as the database is concerned. A set of titles is not. {Sahib, Vastra} has subparts. Every real question — which disc, what genre, when due — is a question about the subparts. So the honest design splits it into rows, exactly as the club does with Cara’s two tuples. Options 0 to 3 each hold one value used as one thing: a date treated whole, a genre string, an identifier, a title. All atomic in this club’s use. The tempting one is option 0, since a date plainly has internal structure. But atomicity is about use. So long as the club never splits 03-02 into day and month to compute on the parts, the domain is atomic.' },
    { q: 'mid is declared the primary key of member, but the same attribute name is NOT the primary key of loan. What is the exact reason?', options: [
      'member’s five tuples carry five distinct mids, so mid names each row; loan’s mid column repeats — m3 rides two rows — so mid alone names nothing unique there.',
      'mid is the first attribute in both schemas, and the first attribute is only allowed to be a key in the relation where it was declared first.',
      'member has degree 3 and loan has degree 4, and keys are only permitted in relations of degree 3.',
      'mid is underlined in member(mid, name, city), and the underline forces the column’s values to be unique everywhere the column name appears.',
      'Every loan mid exists among the member mids, and existence is the same property as uniqueness.',
    ], answer: 0, explain: 'A key must identify. member’s mid column holds 5 distinct values over 5 tuples — m1, m2, m3, m4, m5, each exactly once. That is the engine’s uniqueness census, so a mid names exactly one member row. loan’s mid column reads m1, m2, m3, m3, m4. So ‘the loan with mid m3’ names two rows. mid fails the very test it passed in member. Option 1 is the first-column superstition — position carries no such privilege. Option 2 invents a degree restriction that has never existed. Option 3 has the underline backwards. The underline is a designer’s declaration that the engine enforces on that relation’s instances. It forces nothing anywhere else, and it is accountable to a census that loan’s mid column fails. Option 4 confuses referential integrity — every loan mid exists in member, true, and lesson 2.4’s foreign-key thread — with uniqueness. Existence and uniqueness are different promises.' },
    { q: 'Next season the club admits a sixth member, and Ana moves her home from Pune to Delhi. According to the schema-versus-instance contract, what changes and what holds?', options: [
      'The schema must be redeclared with six attributes, because the club now has six members.',
      'The schema member(mid, name, city) holds; the instance moves — the enrolment adds a tuple (cardinality 5 to 6), and Ana’s update rewrites one value inside her tuple.',
      'The schema must be redeclared, because a value inside an existing tuple has changed.',
      'The cardinality stays 5, because an insertion and an update cancel each other out.',
      'The degree rises to 4, because the sixth member needs somewhere to live in the type.',
    ], answer: 1, explain: 'The schema is the type — attribute list, domains, key declaration. None of it mentions how many members exist or where Ana lives. The instance is the value, and values move. The enrolment inserts one whole tuple, so member’s cardinality goes 5 to 6. Ana’s move rewrites one value inside her existing tuple, changing no count at all. Options 0 and 4 confuse the headcount with the type. The degree is fixed by the attribute list. A sixth member is a sixth row, not a fourth column. Option 2 makes the classic schema-versus-instance error. Updates change values, and the schema never hears about them. Option 3 invents an arithmetic with no meaning. Insertions and updates are independent events, and nothing cancels.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Census the club. For member and for loan, state the degree, the cardinality and the count of stored values. Then give the club’s total stored values across both relations.', solution: [
        'Take member as pinned: 5 tuples over the three attributes mid, name and city — degree 3, cardinality 5.',
        'So, count its stored values: every tuple carries one value per attribute — one per box — giving $5 \\times 3 = 15$ stored values in the member relation.',
        'Now, take loan as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5 — hence $5 \\times 4 = 20$ stored values.',
        'Check the arity behind the arithmetic: the engine verified every member tuple carries exactly 3 values and every loan tuple exactly 4. So the counts hold row by row.',
        'Hence the whole club today prices at $15 + 20 = 35$ stored values across two relations. Auditable by hand — exactly as designed.',
      ], answer: 'member: degree 3, 5 tuples, 15 values; loan: degree 4, 5 tuples, 20 values; 35 stored values in all.' },
      { q: 'The listing trap. A tutor lists member in the order m3, m1, m5, m2, m4 and claims the club ‘changed its relation’. A clerk retypes (m4, Divya, Nashik) into member and claims the club ‘grew by a tuple’. Audit both claims against the set law.', solution: [
        'Take the tutor’s listing first: it shows the same five tuples — (m1, Ana, Pune), (m2, Bala, Delhi), (m3, Cara, Pune), (m4, Divya, Nashik), (m5, Esha, Delhi) — merely in a different order.',
        'So, by the set law, no order lives among the tuples. Two listings of the same set denote the same relation. The tutor’s claim is false — nothing changed.',
        'Now, take the clerk’s retype: the proposed new tuple is $(m4, Divya, Nashik)$, which member already holds as an element.',
        'Check the refusal face of the same law: a set holds each element at most once. So the retype is refused outright and the cardinality stays 5 — the club grew by nothing.',
        'Hence both claims fail for one reason. The relation is the set of its tuples — not a listing, and not a bag that can hold a fact twice.',
      ], answer: 'Both claims are false — the reorder denotes the same relation, and the retype is refused; member still holds exactly 5 tuples.' },
    ] },
    { level: 'L2', questions: [
      { q: 'The identification audit. Show that mid names every tuple of member. Show that the same attribute fails to name tuples of loan. Then state where the full craft of identification lives.', solution: [
        'Take member’s mid column: the 5 tuples carry m1, m2, m3, m4 and m5 — 5 distinct values, each exactly once, the engine’s uniqueness census.',
        'So, any mid names at most one member tuple, and every tuple has one. mid identifies every row — the key promise, written $member(\\underline{mid},\\ name,\\ city)$.',
        'Now, take loan’s mid column: it reads m1, m2, m3, m3, m4 — only 4 distinct values across 5 tuples. Why? Because m3 rides two rows, Cara’s Vastra and Cara’s Ravan.',
        'Check what that breaks: ‘the loan with mid m3’ names two rows, so mid alone cannot be loan’s key. The ledger’s rows are unique as (mid, film) pairs — a composite thread.',
        'Hence the full identification craft — superkeys, candidate keys, alternates, and the foreign key pointing loan’s mid at member’s mid — is lesson 2.4’s subject, as the grid shows.',
      ], answer: 'mid is member’s key (5 rows, 5 distinct mids, each seen once); mid fails for loan (m3 twice) — the composite craft is lesson 2.4’s.', figures: [
        { caption: 'The key-first-pass grid: member with 5 rows and 5 distinct mids, each seen exactly once (emerald ticks); loan with m3 riding two tinted rows — mid alone does not identify a loan row, and the composite craft is lesson 2.4’s subject.', svg: db21KeyGridSvg() },
      ] },
      { q: 'The domain audit. Name the domains of member and of loan. Count the lived values in the city domain, and explain why 5 tuples give only 3 lived city values. Then say why a films column holding {Vastra, Ravan} would break the atomic-value law.', solution: [
        'Take member’s attributes one by one: mid draws from the ids the club issues, name from the permitted names, city from the cities the club records — 3 domains for degree 3.',
        'So, loan needs 4 domains: the ids again, the titles the shelf holds, the genres, and the due dates.',
        'Now, count the city well’s lived values: the 5 member tuples carry Pune — Ana and Cara — Delhi — Bala and Esha — and Nashik for Divya alone. That is 3 distinct values for 5 tuples, the projection census pinned for lesson 2.2.',
        'Check the atomic-value law on the proposed films column: its elements would be sets of titles, and sets have subparts — not indivisible units.',
        'Hence the club keeps one film per cell — Cara’s two discs are two tuples of loan. The domain stays atomic, as the panel shows.',
      ], answer: 'member: 3 domains; loan: 4; the city domain lives on 3 values (Pune, Delhi, Nashik) for 5 tuples; a set-valued films column breaks the atomic-value law.', figures: [
        { caption: 'The domain census panel: member’s three wells, with the tuple (m3, Cara, Pune) drawing one value from each; the city well holds 3 lived values for 5 tuples, and the atomic-value law refuses the set-valued cell {Sahib, Vastra}.', svg: db21DomainSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'The contract on the club. State member’s schema and today’s instance. Then say, for each event — Ana moves from Pune to Delhi, and a sixth member enrols — what moves, what holds, and what the cardinality does. Why does the degree never move?', solution: [
        'Take the schema: $member(\\underline{mid},\\ name,\\ city)$ — degree 3, domains declared, key underlined; a type, declared once.',
        'So, the instance today is the pinned 5 tuples — Ana, Bala, Cara, Divya and Esha — a snapshot with a timestamp.',
        'Now, price Ana’s move: an update rewrites one value inside one tuple, (m1, Ana, Pune) becoming (m1, Ana, Delhi). The cardinality stays 5, and no line of the schema moves.',
        'Check the enrolment: an insertion adds a whole tuple, new mid and all. The cardinality goes 5 to 6, the instance moves again, and the schema still holds.',
        'Hence the degree cannot move: it is a schema fact, fixed by the attribute list and not by the rows. The type outlives every value it holds — which is what lets programs outlive the data.',
      ], answer: 'Ana’s move: one value rewritten, cardinality 5. The enrolment: one tuple added, cardinality 6. The schema — degree 3 — holds throughout.', figures: [
        { caption: 'The schema-versus-instance panel: the schema card member(mid, name, city) declared once above; two instance snapshots below — today’s 5 tuples, and the instance after Ana moves to Delhi, one cell rewritten, cardinality still 5. The schema does not move.', svg: db21SchemaSvg() },
      ] },
      { q: 'Audit a rival design. A rival club keeps one table, entry(mid, name, city, films). The films column holds the set of titles out — so Cara’s row reads (m3, Cara, Pune, {Vastra, Ravan}) and Esha’s reads (m5, Esha, Delhi, {}). Name every law of this lesson the design breaks, and rebuild the same facts relationally.', solution: [
        'Take the films column first: its elements are sets of titles — {Vastra, Ravan} has subparts — so the domain is not atomic, and the atomic-value law is broken.',
        'So, look at Esha’s row next: the empty set is a value doing absence’s work. The model expresses no-discs-out by holding no tuple in a lending relation at all.',
        'Now, check the arity discipline: entry has degree 4, with one column doing the work of a whole relation. So every question about one disc becomes a parse of a cell rather than a read of a row.',
        'Rebuild relationally: member(mid, name, city) with degree 3, and loan(mid, film, genre, due) with degree 4 — Cara’s two discs become two tuples, Esha’s zero become zero tuples, every cell atomic, every row a set member.',
        'Check the census: the rival prices at $5 \\times 4 = 20$ stored values, but it cannot answer ‘which discs are due on 03-02?’ without opening sets. Ours price at $15 + 20 = 35$ across two relations and answer it by reading rows — the two 03-02 dues are Ana’s Sahib and Cara’s Vastra.',
        'Hence the two laws are not decoration. Flat cells plus as many rows as the facts need do cleanly what the set-valued cell does dirtily.',
      ], answer: 'The rival breaks the atomic-value law with set-valued cells and misuses arity to smuggle a relation inside a column; the rebuild is member + loan, with Cara’s two films as two tuples and Esha’s absence as zero tuples.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.1 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson21: Lesson = {
  id: 'db-relations-tuples-keys',
  number: '2.1',
  title: 'Relations, Tuples and Keys',
  concepts: [
    'the film club: member(mid, name, city) 5 tuples degree 3 and loan(mid, film, genre, due) 5 tuples degree 4 — the chapter world walked row by row',
    'the relation as a SET: no duplicates, order carries no meaning — the retype refused at the door',
    'the domain discipline: every attribute draws from a declared set of permitted values, the atomic-value law against set-valued cells',
    'the tuple as the ordered value list matching the schema’s arity — every member tuple 3 values, one per well',
    'the keys first pass: mid’s 5 distinct values name every member row, the primary-key underline convention, loan’s (mid, film) pairs',
    'the schema-vs-instance contract repriced on the club: the schema declared once, the instance these 5 rows today',
  ],
  objectives: [
    'walk the club’s two relations row by row and read the degree against the cardinality',
    'price the set law on a clerk’s duplicate refusal and a tutor’s order shuffle',
    'state the atomic-value law and refuse a set-valued cell — one film per cell',
    'run the domain census: 3 lived city values for 5 tuples',
    'underline member’s primary key honestly and say why loan’s mid is not one',
  ],
  prerequisites: [
    'db-schemas-instances-data-models',
    'db-three-schema-data-independence',
    'db-unit-1-completion-review',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks21a, ...blocks21b, ...blocks21c],
}

// ---------------------------------------------------------------------------
// seat 22 part part-db22-a.ts
// ---------------------------------------------------------------------------

// part-db22-a.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', first third:
// the opening (a query language as mathematics — the closure law, the pinned film-club
// roster, the exam ledger) and the unary-pair engine (σ the row keeper, π the column
// keeper, the 5-to-3 city collapse). Registry: db22SigmaPiSvg, used by the figure below.

function db22SigmaPiSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const cityInk = (c: string): string => (c === 'Pune' ? '#7c3aed' : c === 'Delhi' ? '#2563eb' : '#059669')

  // — the member table, left —
  const tx = 16
  const tw = 190
  const tTop = 48
  const tBar = 22
  const tHead = 18
  const tRow = 26
  const tBody = tTop + tBar + tHead
  const midW = 40
  const nameW = 78
  const cityX = tx + midW + nameW
  const tH = tBar + tHead + members.length * tRow + 8

  const memberRows = members
    .map((m, i) => {
      const y = tBody + i * tRow
      const cy = y + tRow / 2 + 4
      const sep = i === 0 ? '' : `<line x1="${tx + 6}" y1="${y}" x2="${tx + tw - 6}" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      const tick = `<rect x="${tx}" y="${y + 2}" width="3.5" height="${tRow - 4}" fill="${cityInk(m[2])}"/>`
      return (
        sep +
        tick +
        `<text x="${tx + 12}" y="${cy}" font-family="${font}" font-size="12" fill="#64748b">${m[0]}</text>` +
        `<text x="${tx + midW + 6}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${m[1]}</text>` +
        `<text x="${cityX + 10}" y="${cy}" font-family="${font}" font-size="12" fill="${cityInk(m[2])}">${m[2]}</text>`
      )
    })
    .join('')

  const memberPanel =
    `<rect x="${tx}" y="${tTop}" width="${tw}" height="${tH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${tx} ${tTop + tBar} L ${tx} ${tTop + 8} Q ${tx} ${tTop} ${tx + 8} ${tTop} L ${tx + tw - 8} ${tTop} Q ${tx + tw} ${tTop} ${tx + tw} ${tTop + 8} L ${tx + tw} ${tTop + tBar} Z" fill="#2563eb"/>` +
    `<text x="${tx + tw / 2}" y="${tTop + 15}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">member — as stored</text>` +
    `<text x="${tx + 12}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="${tx + midW + 6}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="${cityX + 10}" y="${tBody - 6}" font-family="${font}" font-size="12" fill="#64748b">city</text>` +
    `<rect x="${cityX + 2}" y="${tBody}" width="${tw - midW - nameW - 4}" height="${members.length * tRow}" rx="3" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    memberRows +
    `<text x="${tx + tw / 2}" y="${tTop + tH + 20}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the city column — π’s target</text>`

  // — the two σ panels, top right —
  const sigma = (x: number, w: number, pred: string, ink: string, picks: string[][]): string => {
    const y = 48
    const bar = 22
    const rH = 24
    const h = bar + picks.length * rH + 22
    const body = picks
      .map((p, i) => {
        const ry = y + bar + i * rH
        const cy = ry + rH / 2 + 4
        return (
          `<rect x="${x + 8}" y="${ry + 2}" width="${w - 16}" height="${rH - 4}" rx="4" fill="${ink}" fill-opacity="0.12"/>` +
          `<text x="${x + 16}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[0]} · ${p[1]} · ${p[2]}</text>`
        )
      })
      .join('')
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${ink}" stroke-width="1.4"/>` +
      `<path d="M ${x} ${y + bar} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + bar} Z" fill="${ink}"/>` +
      `<text x="${x + w / 2}" y="${y + 15}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${pred}</text>` +
      body +
      `<text x="${x + w / 2}" y="${y + h - 8}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${picks.length} tuples — rows kept whole</text>`
    )
  }

  const sigmaPanels =
    sigma(246, 244, "σ city = 'Pune' (member)", '#7c3aed', [['m1', 'Ana', 'Pune'], ['m3', 'Cara', 'Pune']]) +
    sigma(506, 246, "σ city = 'Delhi' (member)", '#2563eb', [['m2', 'Bala', 'Delhi'], ['m5', 'Esha', 'Delhi']]) +
    `<text x="520" y="156" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">σ keeps whole tuples — the heading stays; rows fall 5 → 2</text>`

  // — the π panel, bottom right —
  const px = 246
  const py = 184
  const pw = 506
  const chipX = 300
  const chipW = 150
  const chips: { name: string; ink: string; note: string; y: number }[] = [
    { name: 'Pune', ink: '#7c3aed', note: 'Ana · Cara — 2 stored, 1 kept', y: 214 },
    { name: 'Delhi', ink: '#2563eb', note: 'Bala · Esha — 2 stored, 1 kept', y: 252 },
    { name: 'Nashik', ink: '#059669', note: 'Divya — 1 stored, 1 kept', y: 290 },
  ]
  const chipRow = (c: { name: string; ink: string; note: string; y: number }): string =>
    `<rect x="${chipX}" y="${c.y}" width="${chipW}" height="26" rx="6" fill="#e2e8f0" stroke="${c.ink}" stroke-width="1.4"/>` +
    `<text x="${chipX + 14}" y="${c.y + 17}" font-family="${font}" font-size="12.5" fill="${c.ink}">${c.name}</text>` +
    `<text x="${chipX + chipW + 16}" y="${c.y + 17}" font-family="${font}" font-size="12" fill="#334155">${c.note}</text>`

  const piPanel =
    `<rect x="${px}" y="${py}" width="${pw}" height="170" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${px + 14}" y="${py + 20}" font-family="${font}" font-size="13" fill="#1e293b">π city (member) — the column kept, the set collapsed</text>` +
    chips.map(chipRow).join('') +
    `<text x="${px + 14}" y="${py + 156}" font-family="${font}" font-size="12" fill="#64748b">5 rows carry 5 stored city values — the set keeps 3: Pune, Delhi, Nashik</text>`

  // — convergence arrows: each stored city value to its chip —
  const arrow = (sy: number, ty: number, ink: string): string => {
    const sx = tx + tw
    return (
      `<path d="M ${sx} ${sy} C ${sx + 30} ${sy}, ${chipX - 30} ${ty}, ${chipX} ${ty}" fill="none" stroke="${ink}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
      `<circle cx="${sx}" cy="${sy}" r="2.4" fill="${ink}"/>` +
      `<circle cx="${chipX}" cy="${ty}" r="2.4" fill="${ink}"/>`
    )
  }
  const arrows =
    arrow(101, 227, '#7c3aed') +
    arrow(127, 265, '#2563eb') +
    arrow(153, 227, '#7c3aed') +
    arrow(179, 303, '#059669') +
    arrow(205, 265, '#2563eb')

  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The unary pair on the member roster: the member table of five tuples on the left with the city column outlined as the projection target; selection panels on the right for city equals Pune, keeping Ana and Cara as two whole tuples, and city equals Delhi, keeping Bala and Esha as two tuples; below, the projection of the city column collapses the five stored values Pune, Delhi, Pune, Nashik, Delhi into three distinct chips — Pune, Delhi and Nashik.">` +
    memberPanel +
    sigmaPanels +
    piPanel +
    arrows +
    `<text x="380" y="376" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">σ keeps rows · π keeps columns — both return a relation, ready for the next operation</text>` +
    `<text x="380" y="394" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the 5-to-3 collapse is the set discipline made visible — Pune twice and Delhi twice land once each</text>` +
    `</svg>`
  )
}

export const blocks22a: Block[] = [
  { kind: 'heading', text: 'Asking Questions with Mathematics' },
  { kind: 'para', text: 'Lesson 2.1 handed you the relational model’s nouns — the relation, the tuple, the attribute, the key. You left with an honest warehouse: two film-club tables, member and loan, each a set of tuples under a fixed heading. This lesson builds the verbs. Picture your kitchen recipe box first. The cards just sit there — until you ask them things. *Which card feeds four? Which card has no nuts?* A stored table is the same. It is useless until something can ask questions of it. The relational model’s first answer to *how do we ask* is not a product feature. It is a piece of mathematics: the **relational algebra** — a short list of operations that take relations in, return relations out, and compose the way addition and multiplication compose. By the end of the lesson you will have run every one of them on the film club’s own roster, with every count engine-checked. That is what the word *Proved* in the title is doing there.' },
  { kind: 'para', text: 'First, the family the algebra belongs to — “query language” is a broader term than beginners expect. A **query language** is a language in which a user requests information from the database. Picture a very obedient helper who holds every card in the house. The field sorts query languages by how you boss that helper. An **imperative** query language instructs the system to perform a specific sequence of operations, updating state variables as the computation runs — a numbered to-do list; the programmer owns the order. A **functional** query language expresses the computation as the evaluation of operations that may run on stored data or on the results of other operations — free of side effects: nothing is mutated. You pass the helper one recipe card, then the next. A **declarative** query language describes the desired information — typically in some form of mathematical logic — and leaves it to the system to work out how to obtain it. You say what you want; the helper finds how. The relational algebra is the functional one: a query is an expression, the expression evaluates to a relation, and nothing anywhere gets updated.' },
  { kind: 'para', text: 'The algebra’s definition fits in one sentence, and it is worth memorising — everything else in the lesson is that sentence unfolding. Picture a recipe book with very few recipes. Each recipe takes one or two dishes and returns one brand-new dish. The **relational algebra** is a set of operations that take one or two relations as input and produce a new relation as their result. The operations that take one relation — selection, projection, rename — are called **unary** (one relation in). The operations that take two — union, set difference, cartesian product, join — are called **binary** (two relations in). Intersection arrives shortly, as a derived convenience. And the sentence’s last clause is the load-bearing one: *produce a new relation as their result*. Every output is legal input to the next operation. That single fact — the closure law — is what turns a short list of operations into a language.' },
  { kind: 'list', marker: 'disc', items: [
    '**σ — selection (unary):** keep the tuples whose predicate holds; rows only, the heading untouched.',
    '**π — projection (unary):** keep the listed attributes; the set discipline collapses duplicate values.',
    '**ρ — rename (unary):** give an expression’s result — or a relation — a name; nothing inside changes.',
    '**∪ — union (binary):** the tuples in either input or both, under the arity gate.',
    '**− — set difference (binary):** the tuples in the first input and not in the second, under the same gate.',
    '**∩ — intersection (derived):** the tuples in both inputs; expressible as $r - (r - s)$.',
    '**× — cartesian product (binary):** every tuple of one relation beside every tuple of the other.',
    '**⋈ — join (binary):** the product, selected — the workhorse under SQL’s FROM.',
  ] },
  { kind: 'para', text: 'The laboratory is the one lesson 2.1 pinned, and we keep it for the whole lesson. Picture the class register on the teacher’s desk — that is how small this club is. It stores its membership in one relation and its DVD loans in another: the schemas are member(mid, name, city) and loan(mid, film, genre, due). Here is the roster exactly as the engine holds it. Every count in this lesson is computed on these very rows. Every figure draws from them.' },
  { kind: 'table', caption: 'The member relation — 5 tuples over the heading (mid, name, city): degree 3. mid is the key. The city column carries three distinct values — Pune, Delhi and Nashik — across five stored rows.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples over the heading (mid, film, genre, due): degree 4. Five loans, four distinct borrowers. Cara (m3) carries two, and Esha (m5) carries none — both facts become this lesson’s witnesses.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Read the loan roster the way the algebra will. Four distinct members appear in the mid column: m1, m2, m3 and m4. The m3 row appears twice — Cara carries both *Vastra* (thriller, due 03-02) and *Ravan* (drama, due 12-02). Esha (m5) appears nowhere in it. The genres on loan read classic, drama, thriller, drama, classic — three distinct values out of five rows. Hold those three facts: four borrowers, one doubled borrower, three genres. The operations ahead will rediscover each of them mechanically. Watching that is deeply satisfying.' },
  { kind: 'callout', tone: 'insight', title: 'Closure — the law that makes it a language', text: '**The closure law:** every relational-algebra operation takes relation(s) as input and returns a relation as output, so the output of any operation is legal input to the next. The kitchen gives the picture: stir one dish into the next, and the pot still holds food. The algebra composes the same way — every output feeds the next operation — exactly as arithmetic expressions compose from $+$, $-$, $\\times$ and $\\div$. A query, in this language, is not a program that runs. It is an expression that evaluates.' },
  { kind: 'para', text: 'Two honest notes before the machinery starts. First, no commercial database system lets you type algebra at it. Practice implementations exist for students. The algebra’s day job is being the theory underneath: it forms the theoretical basis of the SQL query language you will meet in chapter 3. Every SQL SELECT you will ever write is this mathematics wearing industry clothes. Second, the algebra is deliberately terse — formal, sugar-free, no conveniences. Its job is to expose the fundamental techniques for extracting data, not to be pleasant to type. This book treats it like every engine: run it on real rows, count the output, and trust the count.' },
  { kind: 'callout', tone: 'historical', title: 'Codd’s algebra', text: 'Edgar Codd’s 1970 paper defined the relational model and nonprocedural ways of querying it. The querying mathematics split into two temperaments, and both are still with us. The **relational algebra** is procedural in spirit — one explicit operation after another. The **relational calculus** is declarative — it describes what is wanted with no operation order at all (lesson 2.3’s subject). SQL inherited from both. And because the algebra is mathematics rather than notation, it carries equivalences and laws. Those laws are exactly what a modern query optimizer shuffles when it decides how to execute your statement. Chapter 1’s engine census promised engines that plan. This lesson is the grammar those plans are written in.' },
  { kind: 'callout', tone: 'exam', title: 'How this seat serves the exam ledger', text: 'This book’s examination lines are live: GATE CSE Section 9 and UGC NET Unit 4. Their ledger reads ER model, relational algebra, SQL, normalization, transactions, concurrency control. The relational-algebra line is a standing question set. You are given two small relations, asked to compute $\\sigma$, $\\pi$, $\\cup$, $-$, $\\times$ and $\\bowtie$, and to count the tuples. Every walk in this lesson is exactly that question form, on a roster small enough to verify by hand. The Mathematics shelf’s Set Theory book owns the set operations formally — union, difference, intersection as laws — and this lesson cross-references that ground without repeating it.' },
  { kind: 'para', text: 'Here is the route, so you can hold the map while you walk. The next section runs the unary pair — σ the row keeper and π the column keeper — this seat’s first engine. The section after runs the set operations, union and difference, under their arity gate. Then comes the second engine: the cartesian product that pairs everything, and the join that keeps the truth. Two named witnesses wait there — the doubled member and the dropped one. The final section composes expressions through the closure law and names their parts honestly with ρ and ←. Every count along the way is engine-checked against the pin census. Nothing in this lesson is hand-waved.' },
  { kind: 'heading', text: 'The Unary Pair: σ Keeps Rows, π Keeps Columns' },
  { kind: 'para', text: 'Begin with the unary pair — the two operations that do all their work inside a single relation. Selection answers questions of truth: *which rows satisfy a condition?* Projection answers questions of relevance: *which columns do we need?* Neither can do the other’s job. Between them, the pair covers most single-table asking. Think of the class register again. The teacher runs a finger down the rows and keeps the children who walk to school — that is **selection**: keeping rows. The test each row must pass is a **predicate** — one yes-or-no question, the same for every row. Formally, **selection**, written with the lowercase Greek sigma σ, returns the tuples of one relation that satisfy a predicate — the predicate sits as a subscript on the σ, and the argument relation follows in parentheses.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — selection', text: 'For a relation $r$ and a predicate $\\theta$ over $r$’s attributes, the **selection** $\\sigma_{\\theta}(r)$ is the set of tuples $t$ of $r$ for which $\\theta(t)$ holds. In five-year-old words: run your finger down the register, row by row, and keep every row that answers yes — whole rows, nothing trimmed off them. The predicate may compare attributes with constants using $=$, $\\neq$, $<$, $\\leq$, $>$ and $\\geq$, may compare two attributes of the tuple with each other, and may be built up with the connectives $\\wedge$ (and), $\\vee$ (or) and $\\neg$ (not). Selection keeps whole tuples — the heading is untouched.' },
  { kind: 'formula', name: 'Selection', latex: '\\sigma_{\\theta}(r) \\;=\\; \\{\\, t \\in r \\mid \\theta(t) \\text{ holds} \\,\\}', note: 'the row keeper — the heading stays, the row count falls: on the roster, 5 tuples → 2.' },
  { kind: 'para', text: 'Run it. To ask for the members who live in Pune, write $\\sigma_{city=\\text{Pune}}(member)$ and evaluate. The predicate tests each of the 5 tuples in turn: Ana’s row holds, Bala’s fails (Delhi), Cara’s holds, Divya’s fails (Nashik), Esha’s fails. So the result keeps exactly 2 tuples — Ana’s and Cara’s — each whole, under the unchanged heading (mid, name, city). Run the same walk for Delhi: it keeps Bala (m2) and Esha (m5), again 2 tuples. Two selections, two honest counts. Now notice what did *not* happen. No column vanished. No row was invented. No order was promised. Selection is a subset operation — and a subset of a set is a set, so duplicates cannot appear even if we wanted them.' },
  { kind: 'table', caption: 'The result of σ city = Pune (member) — 2 tuples, still degree 3: the heading is inherited unchanged, and the row count fell 5 → 2.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m3', 'Cara', 'Pune'],
  ] },
  { kind: 'table', caption: 'The result of σ city = Delhi (member) — 2 tuples: Bala and Esha. Selection is symmetric in effort — any predicate, the same finger-down-the-rows walk.', head: ['mid', 'name', 'city'], rows: [
    ['m2', 'Bala', 'Delhi'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'para', text: 'Predicates compound — the algebra inherits the and, the or and the not from logic. The Mathematics shelf’s logic books own the formal ground. Ask for the members who live in Pune or Delhi: $\\sigma_{city=\\text{Pune} \\vee city=\\text{Delhi}}(member)$ keeps 4 tuples — everyone but Divya, who alone holds Nashik. Ask for the Pune members who are not Ana: $\\sigma_{city=\\text{Pune} \\wedge name \\neq \\text{Ana}}(member)$ keeps exactly 1 tuple, Cara’s. Negation works the same way: $\\sigma_{\\neg(city=\\text{Pune})}(member)$ keeps the 3 tuples whose city is anything but Pune. A predicate may also compare two attributes of the tuple with each other. Our flat roster has no natural example, but a payroll relation could ask for the rows where one column exceeds another. The form is $\\sigma_{A=B}(r)$, and it is legal whenever the two attributes’ types are comparable.' },
  { kind: 'para', text: 'Selection is not confined to member. On the loan relation, $\\sigma_{due=\\text{03-02}}(loan)$ keeps the 2 loans due on the third of February — Sahib (m1’s classic) and Vastra (m3’s thriller). File that pair away carefully. Lesson 2.3 will meet the same two loans again, written in the declarative mirror called the tuple calculus. The counts will agree to the tuple — the algebra and the calculus are two notations for one mathematics.' },
  { kind: 'algorithm', title: 'The selection walk — σ city = Pune (member)', lines: [
    { code: 'r ← member', note: 'the input: 5 tuples under (mid, name, city)' },
    { code: 'r2 ← { t ∈ r : t.city = \'Pune\' }', note: 'test the predicate on every tuple; keep each whole tuple that qualifies' },
    { code: 'return r2', note: 'the output: 2 tuples — (m1, Ana, Pune) and (m3, Cara, Pune)' },
  ], note: 'selection is the row keeper — the degree stays 3, the row count falls 5 → 2, and no duplicate can appear, because a subset of a set is a set.' },
  { kind: 'callout', tone: 'warn', title: 'The select trap — read the name twice', text: 'The algebra’s **select** is not SQL’s SELECT. Selection σ keeps rows — it corresponds to SQL’s WHERE clause. SQL’s SELECT keyword lists the columns you want — it corresponds to the algebra’s projection π. Examiners know this muddle: it is the most reliable one-mark generator in the relational-algebra line. So, when a paper says *selection*, think rows. When it says *projection*, think columns. When it shows you SQL, translate SELECT to π and WHERE to σ before answering anything.' },
  { kind: 'para', text: 'Now the column keeper. Sort your toy cards by their color stickers alone — that is **projection**: keeping columns, and each sticker is one **atomic** value you never cut in half. Formally, **projection**, written with the Greek pi π, returns its argument relation restricted to the listed attributes — the attribute list sits as a subscript, the relation in parentheses. The moment the last unwanted column falls away, the set discipline bites. A relation is a set of tuples, so if the surviving columns now show the same value twice on what used to be different rows, those rows have become the *same* tuple, and the set keeps it once. Projection is where lesson 2.1’s set law stops being a definition and starts being a force.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — projection', text: 'For a relation $r$ with attributes $A_1, \\ldots, A_n$ and a sublist of them, the **projection** $\\pi_{L}(r)$ is the set of tuples of $r$ restricted to the attributes in $L$ — with duplicate results eliminated, because the result is a relation and a relation is a set. In five-year-old words: look only at the one sticker on each card, pour them all into one bowl, and identical stickers land just once. A generalized form allows expressions over attributes in the list; this lesson keeps to plain attribute names.' },
  { kind: 'formula', name: 'Projection', latex: '\\pi_{city}(member) \\;=\\; \\{\\, \\text{Pune}, \\; \\text{Delhi}, \\; \\text{Nashik} \\,\\}', note: 'the column keeper and the deduplicator — 5 rows carry 5 stored city values; the set keeps 3.' },
  { kind: 'para', text: 'Project the member names: $\\pi_{name}(member)$ reads the name column — Ana, Bala, Cara, Divya, Esha. All five are distinct, so the result holds 5 values. Nothing collapses, because there is nothing to collapse: projection only deduplicates, it never invents. The count is honest in both directions — five rows, five names, five values. That coincidence is a property of this roster, not of the operation.' },
  { kind: 'table', caption: 'The result of π name (member) — 5 values, no collapse: the roster’s names are pairwise distinct, so the set discipline has no work to do.', head: ['name'], rows: [
    ['Ana'],
    ['Bala'],
    ['Cara'],
    ['Divya'],
    ['Esha'],
  ] },
  { kind: 'para', text: 'Project the cities instead, and the discipline finally has work to do. The city column stores 5 values: Pune, Delhi, Pune, Nashik, Delhi. And $\\pi_{city}(member)$ keeps 3 — Pune, Delhi, Nashik. Two members live in Pune and two in Delhi, but a set cannot hold Pune twice. The projection collapses 5 stored values to 3 distinct ones. This is the **5-to-3 collapse** — the cleanest witness in the whole chapter to what “a relation is a set” actually costs an operation. The same collapse on the loan side: the genre column stores classic, drama, thriller, drama, classic, so $\\pi_{genre}(loan)$ keeps 3 values — classic, drama, thriller.' },
  { kind: 'table', caption: 'The result of π city (member) — 3 values. The 5-to-3 collapse: Pune (Ana, Cara) and Delhi (Bala, Esha) each land once — the set-dedup witness.', head: ['city'], rows: [
    ['Pune'],
    ['Delhi'],
    ['Nashik'],
  ] },
  { kind: 'table', caption: 'The result of π genre (loan) — 3 values from 5 rows: the classic column repeats (m1, m4) and the drama column repeats (m2, m3); the set collapses both.', head: ['genre'], rows: [
    ['classic'],
    ['drama'],
    ['thriller'],
  ] },
  { kind: 'figure', caption: 'The unary pair walked on the member roster. Left: the stored relation, with the city column outlined as π’s target. Top right: σ city = Pune keeps 2 whole tuples (Ana, Cara) and σ city = Delhi keeps 2 (Bala, Esha) — the heading untouched in both. Bottom right: π city keeps the column and collapses the 5 stored values to the 3 distinct chips — Pune (Ana, Cara), Delhi (Bala, Esha), Nashik (Divya).', svg: db22SigmaPiSvg() },
  { kind: 'para', text: 'One sentence for the pair’s division of labor: σ chooses by truth, π chooses by relevance, and every single-table question is some composition of the two — the rows that qualify, the columns that matter. One honesty note before moving on. The formal algebra insists on sets, because mathematics does. Commercial systems, in practice, permit tables to carry duplicate rows unless a constraint prohibits it, and SQL works on those multisets — chapter 3 tells that story: when the dedup happens, and when it is skipped. In this lesson the formal law rules. Every result is a set. Every count is a distinct count. The 5-to-3 collapse is not a bug to work around — it is the model’s discipline showing its teeth.' },
  { kind: 'example', title: 'Illustration 1. Walk the unary pair on the film-club roster.', steps: [
    'Take the member relation as pinned: 5 tuples — (m1, Ana, Pune), (m2, Bala, Delhi), (m3, Cara, Pune), (m4, Divya, Nashik), (m5, Esha, Delhi).',
    'So, apply $\\sigma_{city=\\text{Pune}}(member)$: the predicate tests each tuple’s city, and only Ana’s and Cara’s hold — the result is 2 whole tuples under the unchanged heading (mid, name, city).',
    'Now, apply $\\pi_{city}(member)$ instead: the operation keeps the city column alone, and the 5 stored values read Pune, Delhi, Pune, Nashik, Delhi.',
    'Check the set discipline: duplicates collapse — Pune twice and Delhi twice land once each — so the result holds 3 values, not 5.',
    'Hence the pair’s census: σ keeps rows (5 tuples → 2 tuples) while π keeps columns and collapses values (5 rows → 3 distinct cities) — selection is truth, projection is relevance.',
  ], answer: 'σ city = Pune: 2 tuples (Ana m1, Cara m3) · π city: 3 values (Pune, Delhi, Nashik) — the 5-to-3 collapse is the set law made visible.' },
  { kind: 'para', text: 'The unary pair has a boundary, and the boundary is structural. σ and π look at one relation at a time. But the film club’s interesting questions cross tables — *who has a classic DVD out?* needs member and loan together. Even some one-table questions need help. “The mids of the Pune members together with the mids of the Delhi members” is two selections whose answers must then be merged. Merging is not something σ or π can do. The next section gives the algebra its merging operations — union, difference, and the derived intersection — and the gate all three must pass.' },
  { kind: 'terms', items: [
    { term: 'query language', def: 'a language in which a user requests information from the database; by temperament imperative, functional or declarative — the relational algebra is the functional one.' },
    { term: 'relational algebra', def: 'a set of operations that take one or two relations as input and produce a new relation as their result; the theoretical basis of SQL.' },
    { term: 'closure (of the algebra)', def: 'the law that every operation returns a relation, so every output is legal input to the next operation — the algebra composes, like arithmetic.' },
    { term: 'selection σ', def: 'σθ(r) — the whole tuples of r whose predicate θ holds; the heading untouched. On the roster: σ city = Pune (member) → 2 tuples (Ana, Cara).' },
    { term: 'projection π', def: 'πL(r) — the listed attributes of r, duplicates eliminated. On the roster: π city collapses 5 stored values to the 3 distinct cities Pune, Delhi, Nashik.' },
    { term: 'predicate', def: 'a condition built from comparisons (=, ≠, <, ≤, >, ≥) with the connectives ∧, ∨ and ¬, tested once per tuple.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 22 part part-db22-b.ts
// ---------------------------------------------------------------------------

// part-db22-b.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', middle third:
// the set operations under the arity gate (the union census 4, the loanless difference
// {m5}, the derived intersection) and the cartesian product (the 25-pairing census,
// the naming discipline on shared attributes) — ending on the bridge to the join.
// Registry: db22SetOpsSvg, used by the figure below.

function db22SetOpsSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const chip = (x: number, y: number, label: string, ink: string): string =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${ink}" fill-opacity="0.14" stroke="${ink}" stroke-width="1.2"/>` +
    `<text x="${x + 18}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${label}</text>`
  const chipRow = (x: number, y: number, labels: string[], ink: string): string =>
    labels.map((l, i) => chip(x + i * 44, y, l, ink)).join('')
  const bandPanel = (x: number, y: number, w: number, h: number, bandInk: string, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${y + 20} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + 20} Z" fill="${bandInk}"/>` +
    `<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${title}</text>`

  // — left half: the union story —
  const panelA =
    bandPanel(16, 44, 204, 90, '#7c3aed', 'A — the Pune mids') +
    `<text x="26" y="78" font-family="${font}" font-size="12" fill="#64748b">π mid(σ city='Pune'(member))</text>` +
    chipRow(32, 86, ['m1', 'm3'], '#7c3aed') +
    `<text x="118" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">2 values · arity 1</text>`
  const panelB =
    bandPanel(236, 44, 204, 90, '#2563eb', 'B — the Delhi mids') +
    `<text x="246" y="78" font-family="${font}" font-size="12" fill="#64748b">π mid(σ city='Delhi'(member))</text>` +
    chipRow(252, 86, ['m2', 'm5'], '#2563eb') +
    `<text x="338" y="102" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">2 values · arity 1</text>`
  const unionPanel =
    bandPanel(16, 148, 424, 100, '#059669', 'A ∪ B — the union census') +
    chipRow(32, 180, ['m1', 'm2', 'm3', 'm5'], '#059669') +
    `<text x="228" y="226" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">4 mids — the lists are disjoint: 2 + 2 = 4</text>` +
    `<text x="228" y="242" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">a shared mid would land once — the union is a set</text>`

  // — right half: the difference story —
  const memberMids =
    `<rect x="456" y="44" width="288" height="64" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="470" y="62" font-family="${font}" font-size="12.5" fill="#1e293b">π mid (member) — all 5 mids</text>` +
    chipRow(472, 68, ['m1', 'm2', 'm3', 'm4', 'm5'], '#2563eb')
  const borrowers =
    `<rect x="456" y="118" width="288" height="70" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="470" y="136" font-family="${font}" font-size="12.5" fill="#1e293b">π mid (loan) — the borrowers</text>` +
    chipRow(472, 142, ['m1', 'm2', 'm3', 'm4'], '#7c3aed') +
    `<text x="470" y="180" font-family="${font}" font-size="12" fill="#64748b">the m3 double collapses — 4 values</text>`
  const difference =
    bandPanel(456, 198, 288, 92, '#d97706', 'π mid (member) − π mid (loan)') +
    chip(472, 228, 'm5', '#d97706') +
    `<text x="516" y="246" font-family="${font}" font-size="12" fill="#1e293b">Esha alone — the member with no loan</text>` +
    `<text x="600" y="274" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">5 − 4 = 1 — the loanless witness</text>`

  // — bottom band: the arity gate —
  const gate =
    `<rect x="16" y="304" width="728" height="100" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the arity gate — ∪, ∩ and − all demand union compatibility</text>` +
    `<rect x="32" y="336" width="340" height="52" rx="6" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1"/>` +
    `<circle cx="56" cy="362" r="12" fill="none" stroke="#059669" stroke-width="1.6"/>` +
    `<path d="M 50 362 l 4.5 4.5 l 8 -9" fill="none" stroke="#059669" stroke-width="2"/>` +
    `<text x="78" y="359" font-family="${font}" font-size="12.5" fill="#059669">PASSES — arity 1 ∪ arity 1</text>` +
    `<text x="78" y="377" font-family="${font}" font-size="12" fill="#64748b">two mid lists — the gate opens</text>` +
    `<rect x="392" y="336" width="340" height="52" rx="6" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1"/>` +
    `<circle cx="416" cy="362" r="12" fill="none" stroke="#dc2626" stroke-width="1.6"/>` +
    `<path d="M 410 356 l 12 12 M 422 356 l -12 12" stroke="#dc2626" stroke-width="2"/>` +
    `<text x="438" y="359" font-family="${font}" font-size="12.5" fill="#dc2626">REFUSED — member ∪ loan: arity 3 vs arity 4</text>` +
    `<text x="438" y="377" font-family="${font}" font-size="12" fill="#64748b">a result tuple would not know its own heading</text>`

  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The set-operation board: A the Pune mids m1 and m3, and B the Delhi mids m2 and m5, with the union A union B holding four mids m1, m2, m3, m5 — the disjoint lists add, two plus two equals four. On the right the loanless census: the five member mids minus the four borrower mids leaves m5, Esha alone. Below, the arity gate: an arity-one union passes, while member union loan, arity three against arity four, is refused.">` +
    panelA +
    panelB +
    unionPanel +
    memberMids +
    borrowers +
    difference +
    gate +
    `</svg>`
  )
}

export const blocks22b: Block[] = [
  { kind: 'heading', text: 'The Set Operations under the Arity Gate' },
  { kind: 'para', text: 'The unary pair met its boundary: merging is not its business. The algebra’s merging operations are the binary set operations — **union** ∪, **set difference** −, and **intersection** ∩, which arrives shortly as a derived convenience — and they operate on two relations at once. You already know them from mathematics — the Mathematics shelf’s Set Theory book owns their laws. Here they move from sets of elements to sets of tuples. Pour two toy boxes into one bigger box — everything in either box lands there, kept once: that is **union** ∪. The move forces one new discipline, and it has a name worth learning cold: the inputs must be **union-compatible** — same shape, same number of columns — which working programmers call the arity gate.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — union, and the arity gate', text: 'The **union** $r \\cup s$ is the set of tuples in $r$, in $s$, or in both. In five-year-old words: tip two same-shaped boxes into one bigger box — a toy sitting in both boxes still gets counted once. The operation is legal only when $r$ and $s$ are **union-compatible**: the two relations have the same number of attributes — the same **arity** — and, attribute by attribute, the types agree. Same arity is the gate’s first check; type agreement is its second. Union, difference and intersection all pass through the same gate.' },
  { kind: 'formula', name: 'Union', latex: 'r \\cup s \\;=\\; \\{\\, t \\mid t \\in r \\;\\vee\\; t \\in s \\,\\}', note: 'both inputs must pass the arity gate — and the result is a set: a tuple shared by both inputs lands once.' },
  { kind: 'para', text: 'Run the census. The Pune mids and the Delhi mids are each one selection-and-projection away. $A = \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ evaluates to {m1, m3} — a 2-value relation of arity 1. And $B = \\pi_{mid}(\\sigma_{city=\\text{Delhi}}(member))$ evaluates to {m2, m5}, also arity 1. Both are mid lists, so the gate opens, and $A \\cup B$ holds {m1, m2, m3, m5} — 4 mids, engine-checked. Now give the count a second look. $2 + 2 = 4$ here only because the lists are disjoint. They are disjoint because a member has exactly one home city — no mid can be both a Pune mid and a Delhi mid. Had the lists overlapped, the union would still have counted the shared mid once. The census of a union is never the sum of the censuses unless the inputs are disjoint. That “never the sum” is the set law charging rent, and examinations collect on it constantly.' },
  { kind: 'table', caption: 'The union census on the roster — two arity-1 mid lists, disjoint, so the count is the sum: 2 + 2 = 4, and the shared-attribute heading of each list keeps the gate open.', head: ['expression', 'values', 'count'], rows: [
    ['A — the Pune mids', 'm1, m3', '2'],
    ['B — the Delhi mids', 'm2, m5', '2'],
    ['A ∪ B', 'm1, m2, m3, m5', '4 — disjoint, so the sum holds'],
  ] },
  { kind: 'para', text: 'Why the gate exists is easier to remember than the gate itself. A relation is not a bag of rows. It is a set of tuples *under a heading* — each column means something. member has degree 3 — mid, name, city. loan has degree 4 — mid, film, genre, due. If union were allowed to marry them, a result tuple would have either three values or four, and no heading could name its columns — the left input’s third column names a city, while the right input’s third names a genre. The union of member and loan is not merely a bad idea. It is not an expression in this language at all. The same gate guards difference and intersection: all three operations stack tuples vertically, and vertically stacked tuples must have the same shape.' },
  { kind: 'callout', tone: 'insight', title: 'The arity gate is a typing discipline', text: 'Union, difference and intersection require union-compatible inputs: same arity, pairwise-agreeing attribute types. This is not a stylistic preference. It is what makes each result readable under a single heading. On the roster: the 4-mid union above passes the gate (arity 1 against arity 1). member ∪ loan (arity 3 against arity 4) is refused at it — the arity discipline, engine-checked.' },
  { kind: 'para', text: 'Set difference is the algebra’s subtraction: $r - s$ keeps the tuples in $r$ that are not in $s$, and it passes through the same gate. Think of your toy box minus the toys you lent to a friend — what stays home is **set difference** −. The film club’s most useful difference answers a question every rental business asks: *which members hold nothing out right now?* Project both sides to mid lists and subtract. $\\pi_{mid}(member)$ is the 5 mids {m1, m2, m3, m4, m5}. $\\pi_{mid}(loan)$ reads the loan mid column — m1, m2, m3, m3, m4 — and, being a projection, collapses Cara’s double to a single m3, holding {m1, m2, m3, m4}. The difference keeps exactly the mids that never borrowed: {m5}. Esha alone has no DVD out — one member, engine-checked, the loanless witness.' },
  { kind: 'table', caption: 'The loanless census as one difference — 5 member mids minus 4 borrower mids leaves {m5}: Esha alone. Both inputs are arity-1 mid lists, so the gate opens.', head: ['expression', 'values', 'count'], rows: [
    ['π mid (member)', 'm1, m2, m3, m4, m5', '5'],
    ['π mid (loan)', 'm1, m2, m3, m4 — the m3 double collapses', '4'],
    ['π mid (member) − π mid (loan)', 'm5 — Esha alone', '1'],
  ] },
  { kind: 'derivation', title: 'The loanless-member census', statement: 'Which members currently hold no loan? The difference answers in three honest steps, and its single survivor is pinned.', steps: [
    { label: 'All member mids', formula: '\\pi_{mid}(member)', explanation: 'project the key column of the roster — 5 values, m1 through m5, arity 1.' },
    { label: 'The borrower mids', formula: '\\pi_{mid}(loan)', explanation: 'project the loan mid column — it stores m1, m2, m3, m3, m4, and the projection collapses Cara’s double: 4 values.' },
    { label: 'Subtract', formula: '\\pi_{mid}(member) - \\pi_{mid}(loan)', explanation: 'remove every mid that appears in the loan column; what survives never borrowed at all.' },
  ], result: '$\\{m5\\}$ — Esha alone carries no loan: the difference census, 1 mid, engine-checked.' },
  { kind: 'para', text: 'Difference is honest in one more way worth pausing on: it has a direction. Reversing it asks a different question. $\\pi_{mid}(loan) - \\pi_{mid}(member)$ — the borrowers who are not members — is empty on our roster. It is empty for a principled reason: every loan’s mid exists in member. That is exactly the referential-integrity discipline lesson 2.1 installed, and lesson 2.4 will name it as a foreign key. The forward difference finds Esha. The reverse difference finds nothing — and the nothing is itself a fact the algebra has now computed.' },
  { kind: 'callout', tone: 'warn', title: 'Difference is not commutative', text: '$r - s$ and $s - r$ are different queries with different answers. On the roster, member mids minus borrower mids is {m5} — Esha, the loanless member. Borrower mids minus member mids is empty: every borrower is a member, which is referential integrity doing its work. Examinations love the reversed difference. Before answering, always ask which side of the $-$ the question’s leftovers live on.' },
  { kind: 'para', text: 'Intersection rounds out the trio: $r \\cap s$ keeps the tuples in both inputs, under the same union-compatibility gate. Toys in both boxes — that is **intersection** ∩. On the roster, the borrowers who are also Pune residents are $\\pi_{mid}(loan) \\cap \\pi_{mid}(\\sigma_{city=\\text{Pune}}(member))$ = {m1, m2, m3, m4} ∩ {m1, m3} = {m1, m3} — 2 mids: Ana and Cara both hold DVDs out. Check the other pairing for contrast: the Pune mids and the Delhi mids are disjoint, so their intersection is empty. And here is the quiet surprise. The algebra does not actually need intersection as a primitive, because difference can build it, twice over.' },
  { kind: 'equation', latex: 'r \\cap s \\;=\\; r - (r - s)', note: 'intersection is difference done twice: remove from r everything that is not shared, and what remains is exactly the shared tuples. ∩ is convenience, not power — the algebra’s primitive set stays small.' },
  { kind: 'para', text: 'Three operations, one law. Union merges. Difference removes. Intersection double-checks. Every one of them returns a set, so a tuple shared by both inputs lands exactly once in the union and is judged once in each difference. The discipline you watched bite the projection — the 5-to-3 city collapse — is the same law wearing three more coats. That consistency is not decoration. It is why these operations can be reasoned about, and why an algebraic equivalence proved once holds everywhere.' },
  { kind: 'figure', caption: 'The set-operation board on the roster. Left: A the Pune mids {m1, m3} united with B the Delhi mids {m2, m5} — the union census 4, the lists disjoint so 2 + 2 holds. Right: the loanless census — the 5 member mids minus the 4 borrower mids leaves {m5}, Esha alone. Below: the arity gate — an arity-1 union passes; member ∪ loan, arity 3 against arity 4, is refused.', svg: db22SetOpsSvg() },
  { kind: 'para', text: 'The set operations stack tuples vertically — they merge lists of like-shaped rows. But the film club’s central question is horizontal: *member facts and loan facts live in different tables, and the interesting rows pair one of each.* Who is renting what? No vertical stack can answer that. The algebra needs an operation that walks two relations side by side and pairs their tuples. Once you have seen that operation’s honest, indiscriminate bulk, you will understand why the section after it exists to civilize it.' },
  { kind: 'heading', text: 'The Product and the Join: 25 Pairings, 5 Survivors' },
  { kind: 'para', text: 'Try every shirt on every pair of shorts, and count the outfits — that is the **cartesian product**: pairing everything with everything. Formally, the **cartesian product** of relations $r_1$ and $r_2$, written $r_1 \\times r_2$, concatenates the two schemas into one longer heading and then, for every tuple of $r_1$ and every tuple of $r_2$, concatenates the two tuples into one longer tuple under that heading. One deliberate refinement separates it from the product of raw sets: the mathematical product would build ordered pairs $(t_1, t_2)$, while the relational product welds each pair into a single flat tuple. If $r_1$ holds $n_1$ tuples and $r_2$ holds $n_2$, the product holds $n_1 \\times n_2$ of them — every pairing, true or false, relevant or absurd.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — cartesian product', text: 'For relations $r_1(R_1)$ and $r_2(R_2)$, the **cartesian product** $r_1 \\times r_2$ is the relation over the concatenated schema $R_1 R_2$ that contains, for every tuple $t_1$ of $r_1$ and every tuple $t_2$ of $r_2$, the concatenated tuple $t_1 t_2$. In five-year-old words: every shirt with every pair of shorts — and no outfit skipped, however silly it looks. Its cardinality — its row count — is $|r_1| \\cdot |r_2|$ — on the roster, 5 × 5 = 25.' },
  { kind: 'formula', name: 'Product cardinality', latex: '|\\, r_1 \\times r_2 \\,| \\;=\\; |r_1| \\cdot |r_2|', note: 'on the roster: 5 × 5 = 25 tuples — every member row beside every loan row, matched or not.' },
  { kind: 'para', text: 'One discipline before the census. The two schemas here share an attribute name — mid appears in both member and loan — and the product must be able to tell the two mids apart. The convention attaches the source relation’s name. That gives the product the 7-attribute heading (member.mid, name, city, loan.mid, film, genre, due). The convention also quietly requires the two arguments to carry distinct relation names. That becomes a real problem the moment we want member beside member — and it is exactly why the rename operation ρ exists, in the lesson’s final section. Count the census now: the product’s degree is $3 + 4 = 7$, and its cardinality is $5 \\times 5 = 25$.' },
  { kind: 'table', caption: 'Three of the 25 pairings in member × loan — one true, two false. The product keeps all 25 with perfect indifference; truth content is not its business.', head: ['member.mid', 'name', 'city', 'loan.mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'm1', 'Sahib', 'classic', '03-02'],
    ['m1', 'Ana', 'Pune', 'm2', 'Ravan', 'drama', '05-02'],
    ['m5', 'Esha', 'Delhi', 'm3', 'Vastra', 'thriller', '03-02'],
  ] },
  { kind: 'para', text: 'Read those three rows again — the product’s whole character is there. The first pairing is true: Ana (m1) really did borrow Sahib. The second is false: Ana’s row welded to Bala’s loan (m2), a pairing that never happened. The third is false too: Esha (m5) beside Cara’s thriller. The product is honest but indiscriminate. It hands you every possible pairing and asserts nothing about which pairings describe the world. On the roster, of the 25 pairings only 5 are true — 1 for Ana, 1 for Bala, 2 for Cara (she holds two loans), 1 for Divya. The other $25 - 5 = 20$ are false. Esha’s five pairings are false to a member: she has no loan row for any of them to match.' },
  { kind: 'para', text: 'The fix is already in the toolbox, and it is the best one-sentence preview of the next section: select the true pairs. $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly the 5 honest pairings and discards the 20 false ones. That composition — a selection over a product, done so often it earned its own name — is the **join**: the second engine of this lesson, the operation under every multi-table query you will ever write. Walk it once, carefully, in the next section. Then compose it, push selections into it, and name its parts.' },
  { kind: 'terms', items: [
    { term: 'union ∪', def: 'r ∪ s — the tuples in r, in s or in both; legal only between union-compatible inputs. On the roster: the Pune mids ∪ the Delhi mids = 4 mids (m1, m2, m3, m5).' },
    { term: 'union compatibility', def: 'the arity gate: same number of attributes and pairwise-agreeing types — the discipline every one of ∪, − and ∩ demands before it will evaluate.' },
    { term: 'set difference −', def: 'r − s — the tuples of r that are not in s; direction matters. On the roster: member mids − borrower mids = {m5}, Esha alone.' },
    { term: 'intersection ∩', def: 'r ∩ s — the tuples in both inputs; a derived convenience, since r ∩ s = r − (r − s).' },
    { term: 'cartesian product ×', def: 'r1 × r2 — every tuple of r1 concatenated with every tuple of r2, over the concatenated heading; |r1| · |r2| tuples. On the roster: member × loan = 25.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 22 part part-db22-c.ts
// ---------------------------------------------------------------------------

// part-db22-c.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', last third:
// the join engine (the 25-cell pairing grid, Cara doubled, Esha dropped), the
// composition and naming census (closure, equivalent queries, ρ and ←), then the quiz
// and the exercises. Registry: db22JoinSvg (body) plus the solution builders
// db22UnionBoardSvg, db22CompositionPipeSvg and db22SameCitySvg (exercise figures).

function db22JoinSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const cols: [string, string, string][] = [
    ['L1', 'm1', 'Sahib'],
    ['L2', 'm2', 'Ravan'],
    ['L3', 'm3', 'Vastra'],
    ['L4', 'm3', 'Ravan'],
    ['L5', 'm4', 'Sahib'],
  ]
  const sub: string[] = ['classic · 03-02', 'drama · 05-02', 'thriller · 03-02', 'drama · 12-02', 'classic · 12-02']
  const kept = ['1 tuple', '1 tuple', '2 tuples', '1 tuple', '0 — dropped']
  const gx = 132
  const gy = 84
  const cw = 106
  const ch = 44

  const header =
    `<text x="16" y="36" font-family="${font}" font-size="13" fill="#1e293b">member × loan — the pairing census: 5 × 5 = 25</text>` +
    `<text x="16" y="62" font-family="${font}" font-size="12" fill="#64748b">member rows ↓ · loan columns →</text>` +
    cols
      .map((c, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="62" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${c[0]} · ${c[1]} · ${c[2]}</text>` +
          `<text x="${cx}" y="76" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${sub[j]}</text>`
        )
      })
      .join('') +
    `<text x="674" y="76" font-family="${font}" font-size="12" fill="#64748b">rows out</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (m[i][0] === cols[j][1]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">${m[i][0]} = ${cols[j][1]}</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 4 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="674" y="${cy}" font-family="${font}" font-size="12" fill="${i === 4 ? '#dc2626' : '#334155'}">${kept[i]}</text>`
      )
    })
    .join('')

  const eshaOutline = `<rect x="${gx + 1}" y="${gy + 4 * ch + 1}" width="${5 * cw - 2}" height="${ch - 2}" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>`

  const census =
    `<text x="380" y="326" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">25 pairing cells · 5 survive (emerald) · 20 discarded (grey)</text>` +
    `<text x="380" y="346" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">Ana 1 · Bala 1 · Cara 2 · Divya 1 · Esha 0 — the per-row census of true pairings</text>` +
    `<text x="380" y="366" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Cara’s two cells — the duplication witness · Esha’s outlined empty row — the drop-out witness</text>`

  return (
    `<svg viewBox="0 0 760 380" role="img" aria-label="The cartesian product member times loan as a five-by-five grid: rows are the member tuples Ana, Bala, Cara, Divya and Esha; columns are the five loan tuples L1 to L5; five emerald cells survive the mid test — Ana with L1, Bala with L2, Cara with L3 and L4, Divya with L5; Esha’s row is outlined in red with no survivor; the twenty grey cells are the discarded false pairings.">` +
    header +
    cells.join('') +
    rowLabels +
    eshaOutline +
    census +
    `</svg>`
  )
}

function db22UnionBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const chip = (x: number, y: number, label: string, ink: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${hot ? '#d97706' : ink}" fill-opacity="${hot ? 0.18 : 0.14}" stroke="${hot ? '#d97706' : ink}" stroke-width="1.2"/>` +
    `<text x="${x + 18}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${label}</text>`
  const bandPanel = (x: number, y: number, w: number, h: number, bandInk: string, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${y + 20} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + 20} Z" fill="${bandInk}"/>` +
    `<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${title}</text>`

  const panelA =
    bandPanel(16, 44, 352, 84, '#2563eb', 'A — the borrowers: π mid (loan)') +
    ['m1', 'm2', 'm3', 'm4'].map((l, i) => chip(32 + i * 44, 78, l, '#2563eb', false)).join('') +
    `<text x="192" y="118" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">4 values — Cara’s double collapsed by the projection</text>`
  const panelB =
    bandPanel(16, 140, 352, 84, '#7c3aed', "B — the Delhi mids: π mid(σ city='Delhi'(member))") +
    ['m2', 'm5'].map((l, i) => chip(32 + i * 44, 174, l, '#7c3aed', false)).join('') +
    `<text x="192" y="214" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">2 values — Bala and Esha</text>`
  const unionPanel =
    bandPanel(384, 44, 360, 180, '#059669', 'A ∪ B — the shared mid counted once') +
    `<text x="564" y="78" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">every mid of either list, each exactly once</text>` +
    ['m1', 'm2', 'm3', 'm4', 'm5'].map((l, i) => chip(400 + i * 44, 88, l, '#059669', l === 'm2')).join('') +
    `<text x="564" y="140" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">m2 sits in BOTH lists — kept once, not twice</text>` +
    `<text x="564" y="160" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">4 + 2 = 6 would double him — the set holds 5</text>` +
    `<text x="564" y="180" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the union covers all 5 members — Esha rides in through B</text>`

  const strip =
    `<text x="380" y="248" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">A ∪ B = {m1, m2, m3, m4, m5} — 5 mids: every member either borrowed or lives in Delhi</text>` +
    `<text x="380" y="268" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">both inputs arity 1 — the arity gate opens for this union</text>`

  return (
    `<svg viewBox="0 0 760 280" role="img" aria-label="The union board: A the borrower mids m1, m2, m3, m4; B the Delhi mids m2 and m5; the union holds five mids m1 through m5 with the shared m2 highlighted and counted once — four plus two would be six, but the set keeps five; both inputs are arity-one mid lists, so the arity gate opens.">` +
    panelA +
    panelB +
    unionPanel +
    strip +
    `</svg>`
  )
}

function db22CompositionPipeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const stage = (x: number, band: string, ink: string, rows: string[], tint: boolean[], badge: string): string => {
    const w = 212
    const y = 44
    const bar = 24
    const rH = 19
    const h = 150
    const body = rows
      .map((r, i) => {
        const ry = y + bar + 10 + i * rH
        const mark = tint[i] ? `<rect x="${x + 6}" y="${ry - 12}" width="${w - 12}" height="17" rx="3" fill="#059669" fill-opacity="0.12"/>` : ''
        return mark + `<text x="${x + 14}" y="${ry}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r}</text>`
      })
      .join('')
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<path d="M ${x} ${y + bar} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + bar} Z" fill="${ink}"/>` +
      `<text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${band}</text>` +
      body +
      `<text x="${x + w / 2}" y="${y + h - 10}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">${badge}</text>`
    )
  }

  const stage1 = stage(16, 'member ⋈ loan — on mid', '#2563eb', ['Ana · Sahib', 'Bala · Ravan', 'Cara · Vastra', 'Cara · Ravan', 'Divya · Sahib'], [true, false, false, false, true], '5 tuples')
  const stage2 = stage(272, "σ genre = 'classic'", '#7c3aed', ['Ana · Sahib · classic', 'Divya · Sahib · classic'], [false, false], '2 tuples')
  const stage3 = stage(528, 'π name', '#059669', ['Ana', 'Divya'], [false, false], '2 values')

  const arrows =
    `<line x1="232" y1="119" x2="262" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="248" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">5 → 2</text>` +
    `<line x1="488" y1="119" x2="518" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="504" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">2 → 2</text>`

  const strip =
    `<text x="380" y="222" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">closure carries the pipe — every stage’s output is a relation, legal input to the next</text>` +
    `<text x="380" y="240" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">5 tuples → 2 tuples → 2 values — one composed expression, one answer: {Ana, Divya}</text>`

  return (
    `<svg viewBox="0 0 760 254" role="img" aria-label="The composition pipe: stage one, member join loan, five tuples — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib, with the classic rows tinted; stage two, sigma genre equals classic, two tuples; stage three, pi name, the two values Ana and Divya; amber arrows carry the counts five to two and two to two.">` +
    stage1 +
    stage2 +
    stage3 +
    arrows +
    `<defs><marker id="db22cp-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    strip +
    `</svg>`
  )
}

function db22SameCitySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const matches = ['1 match', '1 match', '1 match', '0 — alone', '1 match']
  const gx = 132
  const gy = 94
  const cw = 100
  const ch = 40

  const header =
    `<text x="16" y="34" font-family="${font}" font-size="13" fill="#1e293b">ρ a (member) × ρ b (member) — the same-city board</text>` +
    `<text x="16" y="56" font-family="${font}" font-size="12" fill="#64748b">a-side ↓</text>` +
    `<text x="132" y="56" font-family="${font}" font-size="12" fill="#64748b">b-side →</text>` +
    m
      .map((r, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="72" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${r[0]} · ${r[1]}</text>` +
          `<text x="${cx}" y="86" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${r[2]}</text>`
        )
      })
      .join('') +
    `<text x="646" y="86" font-family="${font}" font-size="12" fill="#64748b">matches</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (i === j) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">self</text>`
        )
      } else if (m[i][2] === m[j][2]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">share</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 3 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="646" y="${cy}" font-family="${font}" font-size="12" fill="${i === 3 ? '#dc2626' : '#334155'}">${matches[i]}</text>`
      )
    })
    .join('')

  const legend =
    `<rect x="16" y="308" width="12" height="12" rx="3" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
    `<text x="34" y="318" font-family="${font}" font-size="12" fill="#64748b">self — excluded</text>` +
    `<rect x="170" y="308" width="12" height="12" rx="3" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1"/>` +
    `<text x="188" y="318" font-family="${font}" font-size="12" fill="#64748b">shares a city — kept</text>` +
    `<rect x="360" y="308" width="12" height="12" rx="3" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
    `<text x="378" y="318" font-family="${font}" font-size="12" fill="#64748b">no match</text>`

  const census =
    `<text x="380" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">9 city-matched cells − 5 self-pairs = 4 true sharings — kept by σ a.city = b.city ∧ a.mid ≠ b.mid</text>` +
    `<text x="380" y="362" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">π a.name over the survivors → {Ana, Cara, Bala, Esha} — Divya (Nashik) matches nobody</text>`

  return (
    `<svg viewBox="0 0 760 372" role="img" aria-label="The same-city board for the renamed self-pairing: member against member as a five-by-five grid; the diagonal holds the five excluded self-pairs; four emerald cells are the true city sharings — m1 with m3, m3 with m1, m2 with m5, m5 with m2; the remaining cells do not match; the projection of a-side names yields Ana, Cara, Bala and Esha.">` +
    header +
    cells.join('') +
    rowLabels +
    legend +
    census +
    `</svg>`
  )
}

export const blocks22c: Block[] = [
  { kind: 'para', text: 'Pair socks from the laundry basket — two socks make one pair when their patterns match. The join is that move, done on relations. The join begins as a compression of two operations you have already run. A **theta join** over predicate θ is $r \\bowtie_{\\theta} s = \\sigma_{\\theta}(r \\times s)$ — pair everything, then keep what the predicate passes. The **natural join**, written plainly $member \\bowtie loan$, is the everyday form: θ is taken to be equality on every attribute name the two schemas share — here mid — and the shared attribute is reported once instead of twice. So the natural join member ⋈ loan evaluates as: pair each of the 5 member rows with each of the 5 loan rows (25 candidates), keep the pairings where the mids agree, and print the merged heading (mid, name, city, film, genre, due) — 6 attributes, the product’s 7 with the twin mid columns welded into one.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — join (theta and natural)', text: 'The **theta join** $r \\bowtie_{\\theta} s$ is $\\sigma_{\\theta}(r \\times s)$: the product, selected. The **natural join** $r \\bowtie s$ takes θ to be equality on all attributes shared by the two schemas, and reports the shared attributes once. In five-year-old words: pair the socks, keep only the matching pairs, and let the matched pattern stand for both socks — written once, not twice. The join is the workhorse of multi-table asking — SQL’s FROM–WHERE machinery in one symbol.' },
  { kind: 'formula', name: 'Join — the product selected', latex: 'r \\bowtie_{\\theta} s \\;=\\; \\sigma_{\\theta}(r \\times s)', note: 'on the roster: 25 pairings in, 5 tuples out — the join is never the product.' },
  { kind: 'algorithm', title: 'The natural join step — member ⋈ loan on mid', lines: [
    { code: 'P ← member × loan', note: 'the pairing census: 5 × 5 = 25 candidate pairings under 7 attributes' },
    { code: 'P2 ← σ member.mid = loan.mid (P)', note: 'keep the true pairings only — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0: 5 survive' },
    { code: 'merge the twin mid columns', note: 'the shared attribute prints once — the natural join’s economy: 7 attributes → 6' },
    { code: 'return P2', note: 'the output: 5 tuples under (mid, name, city, film, genre, due)' },
  ], note: 'the join is the product selected — count survivors per member row, and Esha’s zero is as loud as Cara’s two.' },
  { kind: 'para', text: 'Evaluate it row by row, and the two named witnesses fall out. Ana (m1) matches exactly one loan row — Sahib, classic, due 03-02 — so she lands once. Bala (m2) matches one — Ravan, drama, 05-02 — once. Cara (m3) matches two — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so she lands twice. Divya (m4) matches one — Sahib, classic, 12-02 — once. Esha (m5) matches none, so she lands zero times. The count: $1 + 1 + 2 + 1 + 0 = 5$ tuples, engine-checked, under the 6-attribute heading.' },
  { kind: 'table', caption: 'The result of member ⋈ loan — the natural join on mid — 5 tuples. Cara (m3) appears in two rows, the duplication witness; Esha (m5) appears in none, the drop-out witness; four distinct members joined, five rows resulted.', head: ['mid', 'name', 'city', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'Sahib', 'classic', '03-02'],
    ['m2', 'Bala', 'Delhi', 'Ravan', 'drama', '05-02'],
    ['m3', 'Cara', 'Pune', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Cara', 'Pune', 'Ravan', 'drama', '12-02'],
    ['m4', 'Divya', 'Nashik', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'figure', caption: 'The cartesian product member × loan as a 5 × 5 board: 25 pairing cells, one per member row and loan row. The 5 emerald cells are the true pairings that survive the mid test — Ana 1, Bala 1, Cara 2, Divya 1; the 20 grey cells are discarded. Esha’s row is outlined in red and carries no survivor — the drop-out witness; Cara’s two cells are the duplication witness.', svg: db22JoinSvg() },
  { kind: 'para', text: 'Cara’s double deserves its own paragraph, because it teaches the join’s most-missed lesson. The result is a relation — a set — yet it holds Cara twice. The set law permits this, because the two tuples are *different*: they agree on mid, name and city but differ in film and due (Vastra against Ravan, 03-02 against 12-02). The set discipline collapses identical tuples only. It never merges tuples that merely share a member. So a join can return more rows than one of its inputs has — one member row met two loan rows and became two result rows. The join is not a lookup. It is a pairing, and pairing multiplies.' },
  { kind: 'para', text: 'Esha’s zero teaches the opposite lesson. She is a member — five tuples in the member relation, Esha among them — and she is absent from the join, because no pairing of hers survives the mid test. The join answered “which members have a loan, with the loan’s details,” and it answered correctly. But it silently lost the loanless, and a report that must show every member would be wrong to use it bare. The repair — an outer join that keeps Esha with nulls where her loans would be — belongs to a later chapter of this book. The honest habit now is to notice the drop. The join is the product *selected*, and selection can only keep what is there.' },
  { kind: 'callout', tone: 'warn', title: 'The counting trap: 25 is not 5', text: 'Three different numbers live inside this one operation, and examinations shuffle them for sport. The product member × loan is 25. The join member ⋈ loan is 5. And the join’s 5 is not “the members who borrowed, counted once”: four distinct members appear (m1, m2, m3, m4), but Cara’s two loans make five rows. Product 25, join 5, distinct joiners 4 — say all three before answering any question that contains the word *join*.' },
  { kind: 'example', title: 'Illustration 2. Walk the join against the product.', steps: [
    'Take the product first: $member \\times loan$ pairs each of the 5 member rows with each of the 5 loan rows — $5 \\times 5 = 25$ candidate pairings, most of them false.',
    'So, count each member row’s true pairings: Ana (m1) matches only the Sahib classic row — 1; Bala (m2) matches only Ravan — 1; Cara (m3) matches Vastra and Ravan — 2; Divya (m4) matches only the Sahib row due 12-02 — 1; Esha (m5) matches nothing — 0.',
    'Now, select: $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly those 5 pairings and discards the other $25 - 5 = 20$.',
    'Check the survivors: $1 + 1 + 2 + 1 + 0 = 5$ tuples under the merged heading (mid, name, city, film, genre, due) — Cara in two rows, Esha in none.',
    'Hence the join census: 25 pairings → 5 tuples, Cara doubled and Esha dropped — the join is the product selected, and both witnesses are engine-checked.',
  ], answer: 'member ⋈ loan = 5 tuples: Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — of 25 pairings, 5 true.' },
  { kind: 'para', text: 'Stand back, and the join’s shape is general. Its result can never exceed the product — selection only removes. And each left row contributes exactly as many result rows as it has matches on the right: zero, one, two, as many as it has loans. That “as many as” is why the join is the workhorse under every multi-table ask. SQL’s FROM and WHERE are this operation in industry dress — chapter 3 opens that door; this lesson only names it. What matters here is what the join is *made of*: a product and a selection, two operations from this lesson, composed. Which is the cue for the section that was promised all along.' },
  { kind: 'heading', text: 'Composing and Naming: the Closure Law at Work' },
  { kind: 'para', text: 'Closure was stated in the opening as a law; now watch it work. A recipe can start from yesterday’s stew: cook it down, season it, serve — and every step still handles food. The film club’s everyday ask — *the names of members with a classic DVD out* — crosses both tables, filters by truth, and trims to relevance: three operations, one expression, $\\pi_{name}(\\sigma_{genre=\\text{classic}}(member \\bowtie loan))$. Evaluate inside-out: the join delivers 5 tuples (the census above). The selection keeps the classic rows — Ana’s Sahib (03-02) and Divya’s Sahib (12-02), 2 tuples. The projection keeps the name column — {Ana, Divya}, 2 values. Five to two to two, and at no stage did any operation receive anything but a relation. That is the whole trick: because every output is a relation, every output can be the next input, and arbitrarily deep nestings are just expressions.' },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the closure law', text: 'Every operation of the relational algebra maps relations — one or two — to a relation. Therefore algebra operations compose into algebra expressions without limit, exactly as arithmetic operations compose, and any expression’s result may itself be an argument. Engine-checked: the algebra composes — every output feeds the next operation. This is not a convenience; it is the property that makes the algebra a query language.' },
  { kind: 'para', text: 'Composition brings a freedom beginners rarely expect: the same ask usually has more than one correct expression. Compare $\\sigma_{city=\\text{Pune}}(member \\bowtie loan)$ — join everything, then keep Pune — with $(\\sigma_{city=\\text{Pune}}(member)) \\bowtie loan$ — keep Pune first, then join. Both evaluate to the same 3 tuples on our roster: Pune’s members are Ana and Cara, and their pairings number $1 + 2 = 3$. When a predicate touches only one input’s attributes, the selection commutes with the join, and the equivalence holds in general, not just on this roster. The industry consequence is enormous. The engine may evaluate whichever shape is cheaper — filter 5 tuples then pair, rather than pair 25 then filter. A query optimizer is, at heart, a machine that rewrites your expression into an equivalent one it likes better. The algebra is silent about storage throughout: no index is named, no file is read. That silence bottoms out in the Operating Systems book’s file systems — and it is exactly what leaves the engine free to plan beneath the mathematics.' },
  { kind: 'para', text: 'Deep expressions create a naming problem, and the algebra solves it with honest bookkeeping. Think of identical twins on the first day of school: until each wears a name tag, the register cannot tell them apart. The result of $member \\bowtie loan$ has no name you can use in the next operation — and worse, some expressions need the *same* relation twice, where the plain product would collide with itself: member × member cannot even name its columns, two mid columns with nothing to tell them apart. The **rename** operator ρ fixes both — it is the name tag: $\\rho_{x}(E)$ returns the result of expression E under the name x, and the longer form $\\rho_{x}(A_1, \\ldots, A_n)(E)$ renames the attributes too. Rename changes names and never tuples — the same set under a new label — and it adds no power, only reference: after it, $\\rho_{a}(member) \\times \\rho_{b}(member)$ can say a.mid against b.mid and mean something.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — rename', text: 'For an expression $E$ of arity $n$: $\\rho_{x}(E)$ is E’s result under the relation name x, and $\\rho_{x}(A_1, \\ldots, A_n)(E)$ also renames the attributes to $A_1, \\ldots, A_n$. In five-year-old words: stick a fresh name tag on the box — nothing inside moves, but everyone can now call the box by name. Rename never changes a tuple — it changes what the next operation may call things.' },
  { kind: 'para', text: 'The final piece of bookkeeping is not an operation on relations at all, but a notation for writing long queries readably. Cook from written-out steps: one card per stage, and the last card is the dish — that is **assignment**, written ←. It binds the result of an expression to a temporary relation variable: it works like assignment in a programming language, and it lets a query be written as a short sequential program — assign the stages, display the last line. Two disciplines keep it honest. Assignments go to temporaries only: assigning to a permanent relation is a database modification, a different animal entirely. And the assignment adds no power to the algebra — anything writable with ← was already writable as one nested expression. It is convenience, and it is exactly the convenience a long expression wants.' },
  { kind: 'algorithm', title: 'The assignment program — the loanless census, written readably', lines: [
    { code: 'all_mids ← π mid (member)', note: 'a temporary: the 5 member mids' },
    { code: 'borrowers ← π mid (loan)', note: 'a temporary: the 4 borrower mids — Cara’s double collapsed by the projection' },
    { code: 'all_mids − borrowers', note: 'the displayed line: {m5} — Esha alone, the loanless witness' },
  ], note: 'the first two lines evaluate silently and name their results; only the final line’s relation is the query’s answer — and the same census was one nested expression all along.' },
  { kind: 'para', text: 'So the census of names, stated honestly, because the algebra never lets a name lie: **ρ renames** — a relation, or an expression’s result, under a new label, attributes included when needed; **← names temporaries** — stages of a computation bound to variables for readability. Neither touches a tuple; both exist so that the next expression can refer to what the last one produced. The engine-checked pin says it in seven words: rho renames, the assignment arrow names temporaries — both named honestly.' },
  { kind: 'para', text: 'The lesson promised *proved*, and the census is now complete enough to print as one table. Every operation was run on the film club’s own two relations; every count was checked by the engine before it was written; and the two witnesses — Cara doubled, Esha dropped — were computed, not asserted. Read the table as the lesson’s receipt.' },
  { kind: 'table', caption: 'The lesson’s receipt — every operation computed on the pinned film-club roster, every count engine-checked.', head: ['operation', 'expression on the roster', 'engine-checked result'], rows: [
    ['selection σ', 'σ city = Pune (member)', '2 tuples — Ana, Cara'],
    ['selection σ', 'σ city = Delhi (member)', '2 tuples — Bala, Esha'],
    ['projection π', 'π name (member)', '5 values — no collapse'],
    ['projection π', 'π city (member)', '3 values — the 5-to-3 collapse'],
    ['projection π', 'π genre (loan)', '3 values — classic, drama, thriller'],
    ['union ∪', 'the Pune mids ∪ the Delhi mids', '4 mids — m1, m2, m3, m5'],
    ['difference −', 'π mid (member) − π mid (loan)', '{m5} — Esha alone'],
    ['product ×', 'member × loan', '25 tuples — 5 × 5'],
    ['join ⋈', 'member ⋈ loan (on mid)', '5 tuples — Cara 2, Esha 0'],
  ] },
  { kind: 'para', text: 'Where this sits in the book’s arc. The algebra is the procedural half of the relational model’s query mathematics. Lesson 2.3 builds the declarative mirror — the relational calculus, where you describe the loans you want (the same two 03-02 films will appear, asked for without any operation order), and a completeness equivalence guarantees that everything sayable in one notation is sayable in the other. Chapter 3 then hands the mathematics an industrial voice: every expression of this lesson has an SQL counterpart, and learning SQL will be, in large part, recognizing this algebra under new keywords. And for the examination ledger — GATE CSE Section 9 and UGC NET Unit 4 — the walked expressions of this lesson *are* the standing question form: two small relations, six symbols, honest counting.' },
  { kind: 'callout', tone: 'exam', title: 'The standing S9 set, and its distractor factory', text: 'Relational-algebra questions on GATE CSE Section 9 and UGC NET Unit 4 hand you two small relations and ask for an expression’s value or a count. The distractor factory has three favorite products: the product count where the join count belongs (25 for 5), the un-deduplicated projection count (5 for 3), and the once-per-member count where the join duplicates (4 for 5). This lesson’s receipt table is the antidote — rehearse it until each count arrives with its witness attached.' },
  { kind: 'terms', items: [
    { term: 'theta join ⋈θ', def: 'r ⋈θ s = σθ(r × s) — the product, selected by the predicate θ; the general form.' },
    { term: 'natural join ⋈', def: 'equality on the shared attribute names, the shared attribute reported once; on the roster: member ⋈ loan = 5 tuples, Cara doubled, Esha dropped.' },
    { term: 'rename ρ', def: 'ρx(E) — the result of E under the name x, attributes renameable too; changes names, never tuples.' },
    { term: 'assignment ←', def: 'temp ← expression — binds a temporary relation variable; a readability device that adds no power.' },
  ] },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'On the pinned member roster, what does σ city = ‘Pune’ (member) return?', options: [
      '1 tuple — only Ana, because Pune keeps one row per city',
      '3 tuples — Ana, Cara and Divya',
      '2 tuples — Ana (m1) and Cara (m3), whole rows under (mid, name, city)',
      '4 tuples — everyone except Divya',
      '5 tuples — the entire roster, because selection never drops rows',
    ], answer: 2, explain: 'The predicate city = ‘Pune’ tests each of the 5 tuples. Exactly Ana’s (m1) and Cara’s (m3) hold, so 2 whole tuples survive — the engine-checked pin. The 1-tuple option undercounts: it would take an added conjunct such as ∧ name ≠ ‘Ana’ to lose Ana. The 3-tuple option smuggles in Divya, who lives in Nashik, not Pune. The 4-tuple option is the ∨ census (city = ‘Pune’ ∨ city = ‘Delhi’) or the union census — a different operation entirely. The 5-tuple option denies selection its purpose: σ exists precisely to drop the rows that fail.' },
    { q: 'π city (member) collapses the 5 member tuples to how many values — and why?', options: [
      '2 values, because two members live in Pune',
      '4 values, because four members have borrowed',
      '5 values, one per tuple — projection never changes counts',
      '3 values — Pune, Delhi, Nashik: the set discipline collapses the repeats',
      '1 value, because every member shares one city',
    ], answer: 3, explain: 'The city column stores 5 values — Pune, Delhi, Pune, Nashik, Delhi — but a relation is a set, so π city keeps each distinct value once: 3 values, the 5-to-3 collapse witness, engine-checked. The 2-value option forgets Nashik, where Divya lives alone. The 4-value option confuses projection with the borrower census. The 5-value option describes a multiset — the formal algebra deduplicates, and SQL’s duplicate story is chapter 3’s. The 1-value option would need every member in one city. The collapse is the set law made visible.' },
    { q: 'How many tuples does the cartesian product member × loan contain?', options: [
      '5 tuples — the product pairs each member with the right loan',
      '10 tuples — the sum 5 + 5',
      '20 tuples — the discarded false pairings',
      '6 tuples — one per column of the joined heading',
      '25 tuples — every member row beside every loan row, 5 × 5',
    ], answer: 4, explain: 'The product is indiscriminate: it welds every member tuple to every loan tuple. That gives 5 × 5 = 25 pairings, true and false alike — the pairing census. The 5-tuple option reports the JOIN — the classic trap; the join is the product selected, 25 → 5. The 10-tuple option adds where the operation multiplies. The 20-tuple option counts only the discarded false pairings, 25 − 5. The 6-tuple option misreads the natural join’s attribute count (6 columns after the twin mid columns merge) as a tuple count.' },
    { q: 'In member ⋈ loan — the natural join on mid — which member appears twice in the result, and why?', options: [
      'Ana (m1), because Sahib is a classic',
      'Cara (m3), because she carries two loans — Vastra and Ravan',
      'Bala (m2), because Ravan is a drama',
      'Divya (m4), because her loan is due 12-02',
      'Esha (m5), because she has no loan at all',
    ], answer: 1, explain: 'The join keeps one result row per matching loan row. Cara (m3) holds two loans — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so her single member row pairs with two loan rows and lands twice: the duplication witness. The two result tuples are different (they differ in film and due), so the set law does not merge them. Ana, Bala and Divya each hold exactly one loan, so each lands once. Esha holds none — she is not doubled but dropped, 0 rows: the drop-out witness. The genre and due-date facts quoted in the distractors are true but irrelevant to doubling.' },
    { q: 'π mid (member) − π mid (loan) evaluates to —', options: [
      '{m5} — Esha alone, the member holding no loan',
      '{m4} — Divya alone, the loanless member',
      '∅ — the empty relation, because every member has borrowed',
      '{m1, m3} — the Pune mids, both active borrowers',
      '{m2, m5} — the Delhi mids',
    ], answer: 0, explain: 'The member mids number 5 (m1 through m5). The borrower mids number 4 after π collapses Cara’s double (m1, m2, m3, m4). The difference keeps the mids that never borrowed: {m5} — Esha alone, the loanless witness, engine-checked. The {m4} option slanders Divya, who holds Sahib (classic, due 12-02). The empty option would require every member to have borrowed — Esha breaks it. The {m1, m3} option is the Pune mid list — the answer to an intersection question, not a difference. The {m2, m5} option is the Delhi mid list, which contains the true answer plus one borrower too many.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute σ genre = ‘drama’ (loan) on the pinned loan roster: how many tuples, and which films?', solution: [
        'Take the loan roster as pinned: 5 tuples — Sahib (m1, classic, 03-02), Ravan (m2, drama, 05-02), Vastra (m3, thriller, 03-02), Ravan (m3, drama, 12-02), Sahib (m4, classic, 12-02).',
        'So, test the predicate genre = ‘drama’ on each tuple in turn: only the second and fourth rows hold.',
        'Now, read the survivors whole: (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02) — Bala’s row and one of Cara’s two.',
        'Check the heading: σ keeps (mid, film, genre, due) untouched — the cardinality falls 5 → 2 while the degree stays 4.',
        'Hence σ genre = ‘drama’ (loan) = 2 tuples, both Ravan rows — one held by Bala, one by Cara.',
      ], answer: '2 tuples — (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02).' },
      { q: 'Let A = π mid (loan) — the borrower mids — and B = π mid (σ city = ‘Delhi’ (member)). Compute A ∪ B, and explain why the count is not 6.', solution: [
        'Take A first: the loan mid column reads m1, m2, m3, m3, m4, and π collapses Cara’s double — A = {m1, m2, m3, m4}, 4 values, arity 1.',
        'So, take B: σ city = ‘Delhi’ (member) keeps Bala (m2) and Esha (m5), and π mid gives B = {m2, m5} — 2 values, arity 1.',
        'Now, pass the arity gate: both inputs are mid lists of degree 1, so the union is legal.',
        'Check the members: m1, m3 and m4 live only in A; m5 lives only in B; m2 lives in BOTH — and the union keeps a shared value exactly once.',
        'Hence A ∪ B = {m1, m2, m3, m4, m5} — 5 mids, not 4 + 2 = 6: the shared m2 is counted once, the set discipline at work.',
      ], answer: 'A ∪ B = {m1, m2, m3, m4, m5} — 5 values; the shared m2 is counted once.', figures: [
        { caption: 'The union board: A the borrower mids (4) and B the Delhi mids (2) united to 5 mids, the shared m2 highlighted and counted once — both inputs arity 1, so the arity gate passes.', svg: db22UnionBoardSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute π name (σ genre = ‘classic’ (member ⋈ loan)) — the names of members with a classic DVD out.', solution: [
        'Take the join first: member ⋈ loan on mid pairs each member row with its matching loan rows — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — 5 tuples under (mid, name, city, film, genre, due).',
        'So, apply σ genre = ‘classic’: only the classic rows survive — Ana’s Sahib row (03-02) and Divya’s Sahib row (12-02); Cara’s rows are thriller and drama, so both fall.',
        'Now, apply π name: keep the name column alone — Ana and Divya, 2 values.',
        'Check the closure discipline: each stage ate a relation and returned one — 5 tuples → 2 tuples → 2 values — which is exactly why the three stages could compose into a single expression.',
        'Hence the pipe’s census is 5 → 2 → 2, and the answer is {Ana, Divya}.',
      ], answer: '{Ana, Divya} — 2 names; the pipe runs 5 tuples → 2 tuples → 2 values.', figures: [
        { caption: 'The composition pipe: member ⋈ loan (5 tuples, the classic rows tinted) → σ genre = ‘classic’ (2 tuples) → π name (2 values) — every stage’s output is a relation, so the pipe never breaks.', svg: db22CompositionPipeSvg() },
      ] },
      { q: 'Two students write the same ask differently: E1 = σ city = ‘Pune’ (member ⋈ loan) and E2 = (σ city = ‘Pune’ (member)) ⋈ loan. Do they agree on the roster? Count both.', solution: [
        'Take E1 from the inside out: member ⋈ loan = 5 tuples by the join census — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0.',
        'So, filter after the join: only Pune rows survive — Ana’s 1 row and Cara’s 2 rows — 3 tuples.',
        'Now, take E2 the pushed-down way: σ city = ‘Pune’ (member) keeps {m1 Ana, m3 Cara}, 2 tuples, and joining with loan gives m1 × 1 loan plus m3 × 2 loans — 3 tuples.',
        'Check: both expressions deliver the same 3 tuples, tuple for tuple — the Pune pairings only.',
        'Hence E1 and E2 agree: a predicate over member’s attributes commutes with the join. The push-down form is the query optimizer’s favourite lever — filtering 5 tuples before pairing beats pairing 25 and filtering after.',
      ], answer: 'Both give 3 tuples — the expressions are equivalent (in general, for predicates over one side); the push-down form is the cheaper evaluation.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Use the rename operator ρ to find, in one expression, the members who live in the same city as some other member.', solution: [
        'Take the two scans first: the member relation must appear twice — once as the seeker, once as the neighbour — and the bare product member × member is ambiguous, two mid columns with nothing to tell them apart.',
        'So, rename: ρ a (member) × ρ b (member) gives 25 pairings under honest attribute names — a.mid, a.name, a.city beside b.mid, b.name, b.city.',
        'Now, select the true sharings: σ a.city = b.city ∧ a.mid ≠ b.mid keeps pairings where the cities agree but the members differ. The five self-pairs on the diagonal are excluded, and Divya, alone in Nashik, has nothing to keep.',
        'Check the count: the city-matched cells number 9 on the 5 × 5 board — the 5 self-pairs plus 4 true sharings — so the ∧ conjunct leaves 4 tuples: (m1, m3), (m3, m1), (m2, m5), (m5, m2).',
        'Hence π a.name over the survivors gives {Ana, Cara, Bala, Esha} — 4 names, and Divya shares her city with no one.',
      ], answer: '4 tuples survive the selection — π a.name gives {Ana, Cara, Bala, Esha}; Divya (Nashik) matches nobody.', figures: [
        { caption: 'The same-city board: ρ a (member) × ρ b (member) as a 5 × 5 grid — 9 city-matched cells, of which 5 are the excluded self-pairs on the diagonal; the 4 emerald cells off the diagonal are the true sharings.', svg: db22SameCitySvg() },
      ] },
      { q: 'Write the ask “the names of members with a classic loan due 12-02” as a sequential program using the assignment operation ←, and give the answer.', solution: [
        'Take the loan side first, with a compound predicate: σ due = ‘12-02’ ∧ genre = ‘classic’ (loan). Of the two 12-02 rows (Cara’s Ravan drama and Divya’s Sahib classic), only Divya’s row holds — so d2 ← that row: 1 tuple.',
        'So, join with the membership: j ← member ⋈ d2 — m4 pairs with Divya’s row, giving 1 tuple (m4, Divya, Nashik, Sahib, classic, 12-02).',
        'Now, project the answer: π name (j) = {Divya} — 1 value.',
        'Check the census: 1 loan row → 1 join tuple → 1 name; the assignments named the temporaries d2 and j honestly, and only the final line is displayed.',
        'Hence the program’s answer is Divya — and note the honesty: the assignment added convenience (two readable temporaries) but no power, since the same ask was one nested expression all along.',
      ], answer: '{Divya} — 1 name; the temporaries d2 and j carry the stages, and π name (j) is the displayed line.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.2 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson22: Lesson = {
  id: 'db-relational-algebra-proved',
  number: '2.2',
  title: 'The Relational Algebra, Proved',
  concepts: [
    'the unary pair: σ selection — Pune 2 (Ana, Cara), Delhi 2 (Bala, Esha), predicates compounding with ∧ ∨ ¬',
    'π projection — name 5 values, city the 5-to-3 collapse (Pune, Delhi, Nashik), genre 3 — the set-dedup witness',
    'the set operations: ∪ the union 4 (m1, m2, m3, m5) under the arity discipline; − the difference {m5}, Esha the alone witness',
    '× the cartesian product 25 (5 × 5) and ⋈ the natural join 5 — Cara doubled (the duplication witness), Esha dropped (the drop-out witness)',
    'the closure law: every output a relation again — π over σ over ⋈ composes like arithmetic',
    'ρ the rename and ← the assignment: temporaries named honestly, the expression census proved on the club',
  ],
  objectives: [
    'you can walk σ and π on the member relation, tuple by tuple',
    'you can price the union’s arity gate and the difference’s direction',
    'you can compute the product 25 and the join 5 against each other',
    'you can compose a three-stage expression and name every temporary',
    'you can recite the closure law and say why it makes the algebra a query language',
  ],
  prerequisites: [
    'db-relations-tuples-keys',
    'db-schemas-instances-data-models',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks22a, ...blocks22b, ...blocks22c],
}

// ---------------------------------------------------------------------------
// seat 23 part part-db23-a.ts
// ---------------------------------------------------------------------------

// part-db23-a.ts — CS RUN 44, seat 2.3 'Relational Calculus: the Tuple and Domain
// Flavors'. First third: the opening (the procedural against the declarative, the
// query-language census), the pinned film-club world, and THE TUPLE FLAVOR — the
// membership predicate, the attribute access, Illustration 1 (the walk: 2 loans
// due 03-02). Builder registry: db23TupleSvg (the tuple query walked) lives here.

function db23TupleSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const colX = [68, 150, 251, 345]
  const vlines = [96, 204, 298]
    .map(x => `<line x1="${x}" y1="106" x2="${x}" y2="282" stroke="#94a3b8" stroke-width="1"/>`)
    .join('')
  const head = ['mid', 'film', 'genre', 'due']
    .map(
      (h, i) =>
        `<text x="${colX[i]}" y="124" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${h}</text>`
    )
    .join('')
  const rows = loans
    .map((r, i) => {
      const top = 132 + i * 30
      const cy = top + 19
      const keep = r[3] === '03-02'
      const mark = keep
        ? `<text x="26" y="${cy}" text-anchor="middle" font-family="${font}" font-size="13" fill="#059669">✓</text>`
        : `<text x="26" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#94a3b8">✗</text>`
      const shade = keep
        ? `<rect x="41" y="${top + 1}" width="350" height="28" fill="#7c3aed" fill-opacity="0.12"/>`
        : ''
      const cells = r
        .map(
          (c, j) =>
            `<text x="${colX[j]}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="${keep ? '#1e293b' : '#334155'}"${keep ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3"' : ''}>${c}</text>`
        )
        .join('')
      const sep =
        i === 0
          ? ''
          : `<line x1="41" y1="${top}" x2="391" y2="${top}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return mark + shade + cells + sep
    })
    .join('')
  const card = (y: number, title: string, l1: string, l2: string): string =>
    `<rect x="440" y="${y}" width="292" height="74" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.2"/>` +
    `<text x="456" y="${y + 24}" font-family="${font}" font-size="12.5" fill="#2563eb">${title}</text>` +
    `<text x="456" y="${y + 44}" font-family="${font}" font-size="12" fill="#334155">${l1}</text>` +
    `<text x="456" y="${y + 62}" font-family="${font}" font-size="12" fill="#334155">${l2}</text>`
  const connector = (y: number): string =>
    `<line x1="436" y1="${y}" x2="396" y2="${y}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="436" cy="${y}" r="2.4" fill="#d97706"/>` +
    `<circle cx="396" cy="${y}" r="2.4" fill="#d97706"/>`
  return (
    `<svg viewBox="0 0 760 404" role="img" aria-label="The tuple relational calculus query walked on the loan relation: the query asks for tuples t with t a row of loan and t due equals 03-02. The loan table of 5 rows is framed in blue with the due column outlined in violet as the attribute access; the two rows reading 03-02 — m1 Sahib classic and m3 Vastra thriller — are shaded and ticked, the three other rows are greyed with crosses. Two cards name the clauses: the membership predicate ranging t over whole tuples, and the attribute access reading one field. The emerald band reports the walk: 5 candidates tested, 2 survive.">` +
    `<rect x="40" y="16" width="680" height="58" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#2563eb" stroke-width="1.2"/>` +
    `<text x="380" y="37" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">the tuple flavor — one variable, whole rows · the query names WHAT, never HOW</text>` +
    `<text x="380" y="60" text-anchor="middle" font-family="${font}" font-size="14" font-weight="600" fill="#1e293b">{ t | t ∈ loan ∧ t[due] = ‘03-02’ }</text>` +
    `<text x="40" y="98" font-family="${font}" font-size="13" fill="#1e293b">loan — 5 tuples · degree 4</text>` +
    `<rect x="40" y="106" width="352" height="26" fill="#e2e8f0"/>` +
    `<rect x="40" y="106" width="352" height="176" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
    `<line x1="40" y1="132" x2="392" y2="132" stroke="#2563eb" stroke-width="1.2"/>` +
    vlines +
    `<rect x="299" y="107" width="91" height="174" fill="#7c3aed" fill-opacity="0.06"/>` +
    `<rect x="298" y="106" width="94" height="176" fill="none" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    head +
    rows +
    connector(143) +
    connector(229) +
    card(106, 't ∈ loan — the membership predicate', 'the tuple variable t ranges over whole', 'tuples of loan — all 4 attributes at once.') +
    card(192, 't[due] — the attribute access', 'reads the due field of each candidate;', '∧ demands BOTH clauses hold at once.') +
    `<rect x="40" y="300" width="692" height="88" rx="8" fill="#059669" fill-opacity="0.10" stroke="#059669" stroke-width="1.4"/>` +
    `<text x="380" y="322" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#059669">the walk: 5 candidates tested → 2 survive</text>` +
    `<text x="380" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(m1, Sahib, classic, 03-02) — Ana’s loan · (m3, Vastra, thriller, 03-02) — Cara’s loan</text>` +
    `<text x="380" y="366" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the engine chose the plan; the predicate pinned the answer — the declarative contract</text>` +
    `</svg>`
  )
}

export const blocks23a: Block[] = [
  { kind: 'heading', text: 'Two Ways to Ask: Say the Steps, or Say What You Want' },
  { kind: 'para', text: 'Lesson 2.2 built answers the way a joiner builds a chair: one operation at a time, each feeding the next. The relational algebra names its steps — select the Pune rows, project the genre column, join on the shared attribute — and an algebra expression is a chain of those steps, guaranteed composable by the closure law. That style of asking is procedural in spirit, and the reference census calls it *functional*: computation as the evaluation of functions over the database, side-effect free, one output feeding the next input. This lesson opens the other door. The **relational calculus** is a *declarative* language. A calculus query names no operation. It gives no order. It builds no chain. It is a single mathematical statement about what the answer must satisfy — and the engine’s job begins exactly where your sentence ends. Same model, same film club, same answers. A different way of asking.' },
  { kind: 'para', text: 'The census behind that door is worth stating precisely, because the examination lines quote it. Query languages fall into three broad families. Think of them as three ways to boss a very obedient helper. An *imperative* query language instructs the system to perform a specific sequence of operations on the database — do this, then this, then this — usually keeping state variables that the computation updates along the way. A *functional* query language expresses the computation as the evaluation of functions: functions over the stored data, or over the results of other functions, free of side effects. A *declarative* query language describes the desired information without giving a specific sequence of steps or function calls — typically in some form of mathematical logic — and it is the system’s job to figure out how to obtain the information. Now place our two friends. The relational algebra sits in the functional family. The relational calculus — in both of its flavors — is declarative to the bone. SQL, which you meet in chapter 3, mixes elements of all three, which is exactly why its ground must be laid by the two pure languages first.' },
  { kind: 'para', text: 'You have met the declarative promise before, in lesson 1.2’s history: Codd’s 1970 paper defined the relational model *together with* nonprocedural ways of querying it — ask for what you want, not for the path to it. The calculus is that promise made mathematical. When you write a calculus query, you hand the engine a specification and a blank planner. Any execution path that returns exactly the specified set is a correct path. The freedom is not decorative. A query written as steps locks in one plan. A query written as a predicate leaves the engine free — free to scan, to use an index, to reorder tests, to pick the cheapest route the internal level offers. The query-optimization arc of the field exists because the declarative door was opened. Chapter 1’s engine census already showed you where that work lives. This lesson shows you the language that licenses it.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the relational calculus', text: 'A **relational calculus** query is a mathematical predicate applied to the relations of a schema: the answer is the set of all values that satisfy the predicate. No operations are named and no order is given — the query states *what* the answer must satisfy, never *how* to compute it. In five-year-old words: you describe who belongs in the answer, the way you might describe the stickers you want found in the album — and the engine goes and finds exactly those, every one, nothing else. The calculus comes in two flavors of equal power: the **tuple relational calculus**, whose variables range over whole tuples, and the **domain relational calculus**, whose variables range over attribute domains. Both are declarative; together with the relational algebra they are the model’s two pure query languages — terse and formal, no commercial syntax anywhere, but exactly the techniques every industrial query language runs on.' },
  { kind: 'para', text: 'Now meet the running example — the chapter’s own, and it stays pinned for the whole seat. A small film club keeps two relations. The relation **member** lists the club’s 5 members. It is a degree-3 relation, with attributes mid, name and city. The relation **loan** lists the club’s 5 outstanding film loans. It is a degree-4 relation, with attributes mid, film, genre and due — the return date. Every lesson of this chapter walks this same club, so the numbers below are the same numbers lesson 2.1 typed and lesson 2.2 computed. The engine verified them all before a word of this lesson was written. Ready to meet the members? Both tables are just below.' },
  { kind: 'table', caption: 'The member relation — 5 tuples, degree 3. The mid column is the key lesson 2.1 declared; the city column feeds this lesson’s mirror walks.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples, degree 4, attributes mid, film, genre and due. Two of the five rows read 03-02 in the due column. Those two — m1’s Sahib and m3’s Vastra — are this lesson’s walking pair.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Here is the question both flavors of this lesson will answer, asked on this roster: *which loans fall due on 03-02?* The algebra answers in one step — $\\sigma_{\\text{due} = \\text{03-02}}(loan)$ selects the matching rows — and lesson 2.2 walked exactly that selection. The tuple calculus answers with a predicate: $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ — the set of all tuples $t$ such that $t$ is a row of loan *and* $t$’s due field reads 03-02. The domain calculus answers with a predicate built from attribute variables instead: $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$ — the films for which a due-03-02 loan row exists. Three writings, one answer: exactly 2 loans — Ana’s Sahib loan (m1) and Cara’s Vastra loan (m3) — with the domain form returning the films alone, Sahib and Vastra.' },
  { kind: 'para', text: 'Here is the route, so the map is in hand before the walk. Section 2 teaches the tuple flavor from first principles — the tuple variable, the membership predicate, the attribute access — and walks the query above row by row on the pinned roster: 5 candidates, 2 survivors. Section 3 teaches the domain flavor — attribute variables, the existential binder $\\exists$, the free-variable discipline — and rewrites the same query in it as Illustration 2. Section 4 is the payoff: the equivalence census, the mirror map that pairs every algebra expression with a calculus mirror and back, the completed quantifier census, and the safety boundary that separates honest queries from meaningless ones. Section 5 closes the ledger — the Mathematics shelf that owns the formal ground, the GATE lens, and the SQL doorstep. Along the way the lesson serves the examination lines this book carries: GATE CSE Section 9 and UGC NET Unit 4 keep relational query languages in their ledgers, and calculus identification is a standing trap in both.' },
  { kind: 'heading', text: 'The Tuple Flavor: One Variable Carries a Whole Row' },
  { kind: 'para', text: 'A tuple-calculus query has the shape of a set-builder expression: a target variable, a vertical bar, and a formula. Read $\\{\\,t \\mid \\varphi(t)\\,\\}$ as *the set of all tuples t for which the formula φ(t) holds* — the whole query is that one sentence. The variable $t$ is a **tuple variable**: it does not stand for a number or a name. It stands for a whole tuple — every attribute of one row, all at once. Now, what may appear inside $\\varphi$? A small, strict census, and you can count it on your fingers. **Atoms** are the basic claims. A membership atom $t \\in loan$ says: the tuple named by $t$ is a row of loan. An attribute access $t[\\text{due}]$ names one field of that tuple. A comparison such as $t[\\text{due}] = \\text{03-02}$ claims the field equals a value. **Connectives** — $\\wedge$ for and, $\\vee$ for or, $\\neg$ for not — combine atoms into larger claims, exactly as propositional logic combines its own. **Quantifiers** $\\exists$ and $\\forall$ bind further tuple variables; they arrive in full in Section 4, because our query needs none of them yet.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the tuple relational calculus', text: 'The **tuple relational calculus** is the query language whose queries are sets $\\{\\,t \\mid \\varphi(t)\\,\\}$, where $t$ is a tuple variable and $\\varphi$ is a formula built from membership atoms ($t \\in R$), attribute accesses ($t[A]$) and comparisons, combined with the connectives $\\wedge$, $\\vee$, $\\neg$ and the quantifiers $\\exists$, $\\forall$ over further tuple variables. The answer is every tuple that satisfies $\\varphi$; the free variable of the target — here $t$ itself — is the answer, and nothing else may escape the formula. In five-year-old words: hand the engine one shopping list — a row shape and a rule — and it hands back every row in the shop that obeys the rule, whole and untrimmed.' },
  { kind: 'equation', latex: '\\{\\,t \\mid t \\in loan \\ \\wedge\\ t[\\text{due}] = \\text{`03-02\'}\\,\\}', note: 'Read the query clause by clause. $t \\in loan$ — the candidate must be a row of the loan relation. $\\wedge$ — and at the same time. $t[\\text{due}] = \\text{03-02}$ — its due field must read 03-02. The answer is the set of every candidate satisfying both claims.' },
  { kind: 'formula', name: 'The tuple-calculus query shape', latex: '\\{\\,t \\mid \\varphi(t)\\,\\}', note: 'One tuple variable, one formula, one set: everything the tuple flavor asks with. The algebra composes operators into chains. The calculus never composes anything — it declares a predicate and lets the set-builder do the collecting.' },
  { kind: 'list', marker: 'disc', items: [
    '**The target $t$** — the answer’s shape: whole loan tuples, degree 4. Nothing is trimmed away.',
    '**The membership $t \\in loan$** — the ranging clause: $t$ tries each of the 5 loan rows, one at a time.',
    '**The access $t[\\text{due}]$** — the reading clause: one field of the candidate gets looked at.',
    '**The test $= \\text{03-02}$** — the filter: only candidates whose due field reads 03-02 survive.',
    '**The connective $\\wedge$** — the demand: both clauses must hold of the same candidate, at the same time.',
    '**No quantifier** — nothing hides behind the scenes; the query is a plain, direct test of each candidate.',
  ] },
  { kind: 'para', text: 'Hold the ranging discipline exact, because everything later depends on it. The membership predicate $t \\in loan$ is what gives $t$ its values. Think of it as a leash. $t$ ranges over the tuples of loan — all 5 of them on the pinned roster, each a full 4-attribute row, from (m1, Sahib, classic, 03-02) through (m4, Sahib, classic, 12-02). The variable never visits any other relation, any other shape, any value outside the table. The membership is the leash, and the leash is the law. This is why the flavor is called *tuple*-relational — the calculus does not know that loan has attributes until an attribute access names one; it thinks in whole rows first and fields second. It is also why the answer of a bare tuple query is always whole rows of the ranged relation. The free variable $t$ is a row, so what escapes the formula is a row.' },
  { kind: 'para', text: 'Now notice what the expression never says. It never says *test membership first*. It never says *scan in row order*. It never says *stop at the first hit*. The predicate is a claim about each candidate, and the calculus is indifferent to how the engine checks it — this is the WHAT/HOW contract of the opening, now with syntax attached. The engine may walk the 5 rows top to bottom. It may keep an internal-level index on due — the Operating Systems book’s chapter 7 owns the files that hold it — and jump straight to the 03-02 rows. It may even test the cheap field comparison before the membership, since $\\wedge$ is commutative in the mathematics. Every plan returns the same 2 survivors. The predicate, not the plan, pins the answer.' },
  { kind: 'example', title: 'Illustration 1. Walk the tuple query, row by row.', steps: [
    'Lay out the loan roster exactly as pinned — 5 tuples: (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
    'So, the membership clause $t \\in loan$ admits all 5 candidates. Each one is genuinely a row of loan, so the ranging clause filters nothing on this roster.',
    'Now, the test clause reads the due field of each candidate. Row one reads 03-02 — pass. Row two reads 05-02 — fail. Row three reads 03-02 — pass. Rows four and five read 12-02 — fail, both of them.',
    'Check the count: 5 candidates tested against $t[\\text{due}] = \\text{03-02}$, exactly 2 survivors — the two rows whose due field reads 03-02.',
    'Hence the answer is the 2-tuple set { (m1, Sahib, classic, 03-02), (m3, Vastra, thriller, 03-02) } — Ana’s Sahib loan and Cara’s Vastra loan, the pinned walk.',
  ], answer: '2 tuples survive — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02).' },
  { kind: 'figure', caption: 'The tuple query walked on the loan roster: the relation framed in blue with its 5 rows, the due column outlined in violet as the attribute access t[due]. The two rows reading 03-02 are shaded and ticked emerald, while the three failures grey out. The cards on the right name the two clauses — the membership predicate that ranges t over whole tuples, and the attribute access that reads one field. The emerald band reports the walk: 5 candidates tested, 2 survive.', svg: db23TupleSvg() },
  { kind: 'para', text: 'Read the figure once more, for the discipline it encodes. The tuple variable never floats free. Every arrow of meaning runs through the membership clause — that is why the figure draws the whole table inside the expression’s world. The attribute access is the only place a *field* is named: the calculus’s version of the algebra’s selection condition, wearing different syntax. And look at the survivors — they are whole rows. The answer has loan’s degree, 4, because $t$ is a loan tuple and nothing in the formula shapes the answer smaller. What if you want the films without the rest of the row? The tuple flavor has no native way to say so. That omission is not a weakness but a design, and the domain flavor of Section 3 exists precisely to fill it.' },
  { kind: 'algorithm', title: 'How an engine may evaluate a declarative query (the plan is the engine’s, never the query’s)', lines: [
    { code: 'parse the predicate: t ∈ loan ∧ t[due] = 03-02', note: 'the WHAT, read once — no plan yet' },
    { code: 'plan A — full scan: test all 5 loan rows against both clauses', note: 'one honest HOW: 5 membership checks, 5 due tests, 2 survivors' },
    { code: 'plan B — index on due: jump to the 03-02 rows directly', note: 'another HOW: 2 rows found, the other 3 never touched' },
    { code: 'plan C — reorder: run the cheap field test first', note: '∧ is commutative in the mathematics, so the order is free' },
    { code: 'return the survivors: (m1, Sahib, classic, 03-02), (m3, Vastra, thriller, 03-02)', note: 'every plan returns the same 2 tuples — the predicate pins the answer' },
  ], note: 'The calculus names no plan; the engine picks one and pays for its choice. This division of labor — you state the predicate, the engine finds the HOW — is the declarative contract. And finding good HOWs efficiently is the query-optimization problem the field has studied since the first relational engines.' },
  { kind: 'para', text: 'The algebra mirror of this query is now a one-liner: $\\sigma_{\\text{due} = \\text{03-02}}(loan)$ — the selection lesson 2.2 proved on this very roster, returning the same 2 tuples. Set the two writings side by side, and the difference in speech acts stands out. The algebra *names the operation* — σ, the select — and its expression is the program. The calculus *names the criterion* — membership plus a field test — and its expression is the specification. Same answer, different grammar. One is a recipe. The other is a promise. Section 4 grows this one-liner into a census: every operator of the algebra, without exception, has a predicate mirror, and every honest predicate has an operator mirror — the equivalence that makes the two languages equal in power.' },
  { kind: 'callout', tone: 'warn', title: 'Drop the membership clause and watch the query break', text: 'Try the formula without its leash: $\\{\\,t \\mid t[\\text{due}] = \\text{03-02}\\,\\}$, with no $t \\in loan$. What does $t$ range over now? Nothing in the expression says. So, read literally, the answer would be *every 4-attribute tuple in the universe whose fourth field reads 03-02* — calendar rows, strangers’ records, anything at all. Unbounded and uncomputable. A formula without a ranging clause is not a wrong query. It is not a query at all. Section 4 makes this precise with the range-restriction test and the safety boundary, and the examination lines love exactly this honesty. Memorize the symptom now: **a variable with no positive membership behind it is a query with no floor under it**.' },
  { kind: 'terms', items: [
    { term: 'relational calculus', def: 'The declarative query language of the relational model. A query is a predicate, and the answer is everything that satisfies it. Two flavors — tuple and domain — of equal expressive power.' },
    { term: 'tuple relational calculus', def: 'The flavor whose variables range over whole tuples of a relation: $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ ranges $t$ over loan’s 5 rows.' },
    { term: 'tuple variable', def: 'A variable, such as $t$, standing for one whole tuple — every attribute of one row at once. Its values come from the membership clause that binds it.' },
    { term: 'membership atom', def: 'The claim $t \\in R$: the tuple named by $t$ is a row of the relation $R$. It is the tuple flavor’s only ranging discipline — the leash that keeps queries finite.' },
    { term: 'attribute access', def: 'The expression $t[A]$: the field of tuple $t$ under attribute $A$, as in $t[\\text{due}]$ — the calculus’s way of naming the value a selection condition will test.' },
  ] },
  { kind: 'para', text: 'One shape question is left, and it opens the next section. The tuple flavor answered *which loans* with whole loan rows — degree 4, mid, film, genre and due all riding out together. Now suppose the club’s desk actually wants only the film names — a one-column answer, the degree-1 shape. The algebra would select and then project: two steps. The tuple calculus has no projection at all. The domain flavor’s move is radical: put the variables *inside* the tuple, one per attribute, and let the query name exactly which of them the answer keeps. The mathematics changes dialect. The answers keep agreeing.' },
]

// ---------------------------------------------------------------------------
// seat 23 part part-db23-b.ts
// ---------------------------------------------------------------------------

// part-db23-b.ts — CS RUN 44, seat 2.3 'Relational Calculus: the Tuple and Domain
// Flavors'. Middle third: THE DOMAIN FLAVOR — attribute variables, the ∃ witness
// binder, the free-variable discipline, Illustration 2 (the same 2 films from the
// shared attribute), the two-flavors panel, and the translation recipe. Builder
// registry: db23DomainSvg (the two writings of one query) lives here.

function db23DomainSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const bar = (x: number, fill: string, label: string, cx: number): string =>
    `<rect x="${x}" y="42" width="330" height="30" rx="10" fill="${fill}"/>` +
    `<rect x="${x}" y="58" width="330" height="14" fill="${fill}"/>` +
    `<text x="${cx}" y="62" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#ffffff">${label}</text>`
  const leftPanel =
    `<rect x="36" y="42" width="330" height="286" rx="10" fill="#e2e8f0" fill-opacity="0.45" stroke="#2563eb" stroke-width="1.4"/>` +
    bar(36, '#2563eb', 'THE TUPLE FLAVOR — whole rows', 201) +
    `<text x="201" y="98" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">{ t | t ∈ loan ∧ t[due] = ‘03-02’ }</text>` +
    `<text x="52" y="126" font-family="${font}" font-size="12" fill="#334155">one variable t — ranges over whole tuples</text>` +
    `<text x="52" y="144" font-family="${font}" font-size="12" fill="#334155">t ∈ loan — the membership predicate</text>` +
    `<text x="52" y="162" font-family="${font}" font-size="12" fill="#334155">t[due] — the attribute access</text>` +
    `<text x="52" y="180" font-family="${font}" font-size="12" fill="#334155">the answer is t itself — degree 4</text>` +
    `<text x="52" y="208" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">the answer — 2 whole loan tuples (degree 4):</text>` +
    `<rect x="52" y="218" width="298" height="52" fill="#2563eb" fill-opacity="0.08"/>` +
    `<text x="201" y="238" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(m1, Sahib, classic, 03-02)</text>` +
    `<text x="201" y="258" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">(m3, Vastra, thriller, 03-02)</text>` +
    `<text x="52" y="308" font-family="${font}" font-size="12" fill="#64748b">Ana’s loan · Cara’s loan — whole rows out</text>`
  const rightPanel =
    `<rect x="394" y="42" width="330" height="286" rx="10" fill="#e2e8f0" fill-opacity="0.45" stroke="#059669" stroke-width="1.4"/>` +
    bar(394, '#059669', 'THE DOMAIN FLAVOR — attribute values', 559) +
    `<text x="559" y="94" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">{ ⟨f⟩ | ∃m,g,d ( ⟨m,f,g,d⟩ ∈ loan</text>` +
    `<text x="559" y="112" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">∧ d = ‘03-02’ ) }</text>` +
    `<text x="410" y="136" font-family="${font}" font-size="12" fill="#334155">four variables — one per attribute of loan</text>` +
    `<text x="410" y="154" font-family="${font}" font-size="12" fill="#334155">∃ binds m, g, d — witnesses only</text>` +
    `<text x="410" y="172" font-family="${font}" font-size="12" fill="#334155">f stays free — not bound, so the answer</text>` +
    `<text x="410" y="190" font-family="${font}" font-size="12" fill="#334155">the answer is ⟨f⟩ — degree 1</text>` +
    `<text x="410" y="212" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the answer — 2 films (degree 1):</text>` +
    `<rect x="410" y="222" width="298" height="52" fill="#059669" fill-opacity="0.08"/>` +
    `<text x="559" y="242" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">⟨Sahib⟩ — witness: m1’s row, due 03-02</text>` +
    `<text x="559" y="262" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">⟨Vastra⟩ — witness: m3’s row, due 03-02</text>` +
    `<text x="410" y="308" font-family="${font}" font-size="12" fill="#64748b">the films come out alone — degree 1</text>`
  const sharedBand =
    `<rect x="36" y="344" width="688" height="84" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1.4"/>` +
    `<text x="380" y="368" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#7c3aed">the shared spine: the one test due = ‘03-02’ walks the same 2 loans in both writings</text>` +
    `<text x="380" y="390" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">Ana’s Sahib loan (m1) and Cara’s Vastra loan (m3) — 2 loans, 2 films, one mathematics</text>` +
    `<text x="380" y="412" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">tuple flavor: the rows whole, degree 4 · domain flavor: the films alone, degree 1</text>`
  return (
    `<svg viewBox="0 0 760 444" role="img" aria-label="The two flavors of the relational calculus answering the same question. Left, the tuple form — one variable t over whole rows — answering with the 2 whole loan tuples (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02), degree 4. Right, the domain form — the four attribute variables with the existential binding m, g and d as witnesses and f left free — answering with the 2 films Sahib and Vastra, degree 1. The violet spine beneath both: the single test due equals 03-02 walks the same 2 loans in both writings.">` +
    `<text x="380" y="24" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">the same question, two writings — one mathematics</text>` +
    leftPanel +
    rightPanel +
    sharedBand +
    `</svg>`
  )
}

export const blocks23b: Block[] = [
  { kind: 'heading', text: 'The Domain Flavor: One Variable per Column' },
  { kind: 'para', text: 'The domain flavor keeps the set-builder skeleton and changes what the variables are. A **domain variable** does not name a whole tuple. It names one value, drawn from an attribute’s **domain** — the declared value set lesson 2.1 attached to every attribute. The membership atom changes shape accordingly. Instead of $t \\in loan$, the domain flavor writes $\\langle m,f,g,d\\rangle \\in loan$ — *the 4-tuple of values, in loan’s attribute order, is a row of loan*. The effect: each variable is pinned to one column. $m$ can only ever be a mid value. $f$ is a film title. $g$ is a genre. $d$ is a due date. Where the tuple flavor thought in rows first and fields second, the domain flavor thinks in fields first and assembles rows only when the membership holds.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the domain relational calculus', text: 'The **domain relational calculus** is the flavor whose queries are $\\{\\,\\langle x_1, \\dots, x_n\\rangle \\mid \\varphi\\,\\}$, where each variable ranges over the domain of one attribute, $\\varphi$ is built from memberships $\\langle \\dots \\rangle \\in R$, comparisons and the connectives, and the quantifiers $\\exists$ and $\\forall$ bind variables as witnesses. The **target list** $\\langle x_1, \\dots, x_n\\rangle$ names the answer’s attributes — the free variables — and every other variable in the formula must be bound. In five-year-old words: give every column its own little value-box, say which boxes you want read out, and let the engine find rows that fill the other boxes honestly.' },
  { kind: 'equation', latex: '\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\ \\langle m,f,g,d\\rangle \\in loan \\ \\wedge\\ d = \\text{`03-02\'}\\ )\\,\\}', note: 'Read the parts in order. The target list $\\langle f\\rangle$ — the answer is single film values. The binder $\\exists m,g,d$ — three variables are declared witnesses. The membership $\\langle m,f,g,d\\rangle \\in loan$ — the four values, in attribute order, must form a loan row. The test $d = \\text{03-02}$ — the witness row must fall due on 03-02.' },
  { kind: 'formula', name: 'The domain-calculus query shape', latex: '\\{\\,\\langle x_1, \\dots, x_n\\rangle \\mid \\varphi(x_1, \\dots, x_k)\\,\\}', note: 'The target list names the free variables — the answer’s attributes; every other variable in φ must be bound by $\\exists$ or $\\forall$. Change the target list and the body can stay fixed while the answer’s shape changes: $\\langle f\\rangle$ returns films, $\\langle m, f\\rangle$ returns the 2 loans as pairs, and declaring all four variables free returns whole rows — the tuple flavor’s answer in domain clothing.' },
  { kind: 'para', text: 'Read the existential the way logic reads it: *there exist values m, g and d such that* the 4-tuple $\\langle m,f,g,d\\rangle$ is a row of loan *and* that row’s due field reads 03-02. The quantifier turns three of the variables into a search. For each candidate value of the free variable $f$, the engine hunts for a **witness** — a concrete stored row that makes the whole bracket true. For $f = \\text{Sahib}$ the witness is (m1, Sahib, classic, 03-02): plug it in and both clauses hold. For $f = \\text{Vastra}$ the witness is (m3, Vastra, thriller, 03-02). For $f = \\text{Ravan}$ there are two candidate rows — (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02) — and both fail the due test, so no witness exists and Ravan is out. One witness is enough; two are not better; zero mean rejection.' },
  { kind: 'para', text: 'The discipline that keeps all this honest is the free-variable discipline, and it deserves its own sentence: **what is not bound is the answer**. In the tuple flavor the free variable was $t$ itself, so whole rows escaped the formula. Here the target list declares exactly which variables stay free — and every other variable in the formula *must* be bound by a quantifier, because a variable that is neither target nor bound is a witness with no witness-giver, a query with a loose thread. Bound variables are internal scaffolding: rename $m$, $g$, $d$ to $a$, $b$, $c$ throughout and nothing changes, exactly as renaming a loop counter never changes a program. Move $f$ itself into the binder and the answer’s shape changes with it — that is the target list’s whole job.' },
  { kind: 'para', text: 'Watch the shape machine work through one more setting. The census of shapes is easiest to believe when the body never changes. Keep the formula’s body fixed — $\\exists g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)$ — and vary only the target list. With $\\langle f\\rangle$ the answer is the 2 films, Sahib and Vastra. With $\\langle m, f\\rangle$ the same body yields the 2 loans as (mid, film) pairs: (m1, Sahib) and (m3, Vastra) — the pinned walking pair, one attribute at a time. With $\\langle m, f, g, d\\rangle$ as the target the binder disappears entirely — every variable is free — and the answer is the 2 whole rows. That is the tuple flavor’s degree-4 answer, reached by declaring freedom instead of renaming a variable. Three queries, one body. The target list, and it alone, draws the boundary of the answer.' },
  { kind: 'callout', tone: 'insight', title: 'What is not bound is the answer', text: 'The free-variable discipline is the domain calculus’s projection. The algebra needs an operator — π — to remove columns. The domain calculus needs only the choice of what stays unbound. $\\langle f\\rangle$ returns films, degree 1. $\\langle m, f\\rangle$ returns member-film pairs, degree 2 — on our roster the 2 loans (m1, Sahib) and (m3, Vastra). $\\langle m, f, g, d\\rangle$ returns whole rows, degree 4. The body of the formula stayed the same through the whole census; only the freedom of the variables decided the shape. Hold that census in mind, and the flavor’s power stops looking mysterious. It is set-builder notation with an adjustable aperture.' },
  { kind: 'example', title: 'Illustration 2. Rewrite the query in the domain flavor, then walk it.', steps: [
    'Take the tuple form as the starting point: $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ — it tests whole rows, and so it must return whole rows.',
    'So, flatten the tuple variable: one variable per attribute, in loan’s order — $\\langle m, f, g, d\\rangle$. The membership becomes $\\langle m,f,g,d\\rangle \\in loan$ — the same leash, in column form.',
    'Now, shape the answer and bind the rest: the desk wants films alone, so the target list is $\\langle f\\rangle$ and $f$ stays free. $m$, $g$ and $d$ are witness material, so they go under the binder — giving $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$.',
    'Check by witness search. Sahib’s witness (m1, Sahib, classic, 03-02) satisfies both clauses. Vastra’s witness (m3, Vastra, thriller, 03-02) satisfies both. Ravan’s two candidate rows read 05-02 and 12-02 — both fail the due test, so no witness exists and Ravan is out.',
    'Hence the domain answer is { ⟨Sahib⟩, ⟨Vastra⟩ } — the same 2 films the tuple walk returned as rows, now returned as values from the one shared attribute, due.',
  ], answer: '2 films — ⟨Sahib⟩ and ⟨Vastra⟩ — the films with a loan due 03-02.' },
  { kind: 'figure', caption: 'The two flavors side by side answering the same question. Left, the tuple form: one variable t over whole rows, the answer 2 whole loan tuples, degree 4 — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02). Right, the domain form: four attribute variables with ∃m,g,d binding three as witnesses and f left free, the answer 2 films, degree 1 — ⟨Sahib⟩ and ⟨Vastra⟩. The violet spine beneath both: the single test due = 03-02 walks the same 2 loans in both writings — Ana’s Sahib (m1) and Cara’s Vastra (m3).', svg: db23DomainSvg() },
  { kind: 'para', text: 'Set the two panels of the figure side by side and read the comparison as a census of differences. The variable census differs: one tuple variable against four domain variables. The binder census differs: membership alone against membership plus $\\exists$. The answer census differs: degree-4 rows against degree-1 films. And under all three differences sits the shared spine: the same field test — due reads 03-02 — walking the same 2 stored loans, m1’s Sahib and m3’s Vastra. The two flavors are not two query languages; they are two dialects of one language, and the translation between them is mechanical enough to write down as a recipe.' },
  { kind: 'list', marker: 'disc', items: [
    '**Tuple → domain:** flatten the tuple variable into one variable per attribute, in the relation’s order; the membership $t \\in R$ becomes $\\langle \\dots \\rangle \\in R$; each attribute access $t[A]$ becomes the variable pinned to $A$’s column.',
    '**Bind the non-answer:** decide the answer’s shape first — the target list — then put every other variable under $\\exists$; the witnesses are exactly the columns you chose not to return.',
    '**Domain → tuple:** introduce a tuple variable over the ranged relation, replace each column variable by the matching attribute access, and erase the binder — the quantifier’s search collapses into the membership’s ranging.',
    '**Check by counting:** both writings must walk the same stored rows; on this roster every translation lands on the same 2 loans, whatever the answer’s degree.',
  ] },
  { kind: 'para', text: 'One subtlety of the witness discipline deserves its own paragraph, because it is where careful readers stumble. The existential reads *at least one witness exists* — not *all rows agree*. Ask instead for the films with a loan *not* due on 03-02: $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d \\neq \\text{03-02}\\,)\\,\\}$. The walk finds Sahib a witness at once — (m4, Sahib, classic, 12-02) — and Ravan two — (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02) — so the answer is Sahib and Ravan. Notice what did *not* happen: the answer is not the complement of the earlier one. Sahib appears in *both* answers, because he has one loan due on each date; Vastra alone drops out, because every Vastra row is due 03-02. Negation under $\\exists$ negates the witness requirement, not the row set — and the examination lines enjoy testing exactly this asymmetry.' },
  { kind: 'para', text: 'Stand back and the quantifier census so far reads: two binders met, one still owed. The membership $\\in$ is the tuple flavor’s ranging discipline — it binds a whole tuple variable to a relation. The existential $\\exists$ is the domain flavor’s witness discipline — it binds attribute variables while a row stands surety for them. Still owed is the universal $\\forall$ — the *every row, without exception* claim — which the no-loan question of Section 4 will need, along with the safety boundary that separates queries naming a finite answer from formulas naming nothing computable at all. Both flavors say WHAT; the natural question — whether saying WHAT can ask everything that saying HOW can ask — is the equivalence census, and it is the next section’s engine.' },
  { kind: 'callout', tone: 'warn', title: 'The classic slip — a witness left unbound', text: 'Write the query without its binder — $\\{\\,\\langle f\\rangle \\mid \\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,\\}$ — and the formula stops being a query. The variables $m$, $g$ and $d$ are neither in the target list nor under any quantifier: they are witnesses with no witness-giver, and the expression has no honest meaning. The discipline is absolute: every variable is either free in the target — part of the answer — or bound — internal scaffolding. The tuple flavor polices the same law with its leash: a tuple variable with no membership clause ranges over nothing in particular. Both slips are the same disease, and Section 4 names it: unsafety.' },
  { kind: 'terms', items: [
    { term: 'domain relational calculus', def: 'The flavor whose variables range over attribute domains — one variable per column — with the answer shaped by the target list of free variables.' },
    { term: 'domain variable', def: 'A variable, such as $f$, ranging over the domain of one attribute — film titles for $f$, member ids for $m$; its column is fixed by the membership’s order.' },
    { term: 'target list', def: 'The $\\langle x_1, \\dots, x_n \\rangle$ before the bar: the query’s declared answer shape, made of the free variables. $\\langle f\\rangle$ returns films, degree 1; $\\langle m, f\\rangle$ returns pairs, degree 2.' },
    { term: 'existential quantifier (∃)', def: 'The witness binder: $\\exists m,g,d\\ (\\dots)$ says values exist making the bracket true — one witness is enough, none means rejection.' },
    { term: 'witness', def: 'A concrete stored row that makes a quantified bracket true — for $f = \\text{Sahib}$, the row (m1, Sahib, classic, 03-02). Witnesses are bound variables; they never appear in the answer.' },
  ] },
  { kind: 'para', text: 'The two dialects are now both in hand, and a counting question closes the section. The tuple flavor needed no quantifier at all for our query; the domain flavor needed one. Neither needed $\\forall$; neither needed $\\vee$; the algebra needed neither flavor, being made of operators. Three notations, one roster, one answer — and the suspicion the next section proves: the three are equal in power, each able to ask exactly the questions the others can ask, with safety as the only border guard.' },
]

// ---------------------------------------------------------------------------
// seat 23 part part-db23-c.ts
// ---------------------------------------------------------------------------

// part-db23-c.ts — CS RUN 44, seat 2.3 'Relational Calculus: the Tuple and Domain
// Flavors'. Last third: THE EQUIVALENCE — the mirror map (σ/π/⋈ written both ways),
// the ∀ quantifier closing the census, the safety boundary — then the close (the
// Mathematics shelf, the GATE lens, the SQL doorstep), the quiz (V-DB23, key
// [3, 1, 0, 4, 2]) and the exercises. Builders: db23MirrorSvg (the mirror map),
// db23QuantLadderSvg, db23FreeVarSvg and db23JoinWitnessSvg (solution figures).

function db23MirrorSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const arrows = (y: number): string =>
    `<line x1="340" y1="${y}" x2="420" y2="${y}" stroke="#d97706" stroke-width="1.6"/>` +
    `<path d="M 348 ${y - 4} L 340 ${y} L 348 ${y + 4} Z" fill="#d97706"/>` +
    `<path d="M 412 ${y - 4} L 420 ${y} L 412 ${y + 4} Z" fill="#d97706"/>`
  const strip = (y: number, text: string): string =>
    `<rect x="32" y="${y}" width="696" height="24" fill="#7c3aed" fill-opacity="0.10"/>` +
    `<text x="380" y="${y + 16.5}" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">${text}</text>`
  const pair = (
    y: number,
    h: number,
    alg1: string,
    alg2: string,
    cal1: string,
    cal2: string,
    cal3: string
  ): string =>
    `<rect x="32" y="${y}" width="296" height="${h}" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-width="1.2"/>` +
    `<text x="180" y="${y + 24}" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">${alg1}</text>` +
    `<text x="180" y="${y + 44}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${alg2}</text>` +
    `<rect x="432" y="${y}" width="296" height="${h}" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.2"/>` +
    `<text x="580" y="${y + 22}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${cal1}</text>` +
    `<text x="580" y="${y + 40}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${cal2}</text>` +
    `<text x="580" y="${y + 58}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${cal3}</text>`
  return (
    `<svg viewBox="0 0 760 474" role="img" aria-label="The mirror map of the relational algebra and the relational calculus. Three pairs: select on city Pune over member mirrors the predicate t in member and t city equals Pune — 2 tuples, Ana and Cara; project genre over loan mirrors the target list g with exists m, f, d and the membership — 3 genres, classic, drama, thriller; the natural join loan join member mirrors two memberships agreeing on the shared attribute m — 5 tuples, Cara doubled, Esha absent. The census band: every algebra expression mirrors into the calculus and back.">` +
    `<text x="380" y="24" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">the mirror map — every algebra expression has a calculus mirror, and back</text>` +
    `<text x="180" y="54" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">THE ALGEBRA — says HOW</text>` +
    `<text x="580" y="54" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">THE CALCULUS — says WHAT</text>` +
    pair(76, 64, 'σ city = ‘Pune’ ( member )', 'select — keep the Pune rows (HOW)', '{ t | t ∈ member ∧ t[city] = ‘Pune’ }', 'the predicate a survivor must satisfy', '') +
    arrows(108) +
    strip(148, 'the shared answer: 2 tuples — Ana (m1) and Cara (m3), the Pune members') +
    pair(186, 64, 'π genre ( loan )', 'project — the genre column, collapse repeats', '{ ⟨g⟩ | ∃m,f,d ( ⟨m,f,g,d⟩ ∈ loan ) }', 'for each genre, a witness row exists', '') +
    arrows(218) +
    strip(258, 'the shared answer: 3 genres — classic, drama, thriller (repeats collapse)') +
    pair(296, 72, 'loan ⋈ member', 'natural join — pair on the shared mid', '{ ⟨m,f,g,d,n,c⟩ | ⟨m,f,g,d⟩ ∈ loan', '∧ ⟨m,n,c⟩ ∈ member }', 'agreeing on m is the entire join') +
    arrows(332) +
    strip(378, 'the shared answer: 5 tuples — Cara doubled (her two loans), Esha absent (no loan)') +
    `<rect x="32" y="416" width="696" height="46" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="380" y="434" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the equivalence census: every algebra expression mirrors into the calculus — and back</text>` +
    `<text x="380" y="452" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">σ ↔ membership ∧ test · π ↔ target list with ∃ · ⋈ ↔ two memberships agreeing on m</text>` +
    `</svg>`
  )
}

function db23QuantLadderSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rung = (
    y: number,
    stroke: string,
    title: string,
    l2: string,
    l3: string
  ): string =>
    `<rect x="40" y="${y}" width="430" height="70" rx="8" fill="${stroke}" fill-opacity="0.08" stroke="${stroke}" stroke-width="1.2"/>` +
    `<text x="56" y="${y + 24}" font-family="${font}" font-size="13" font-weight="600" fill="${stroke}">${title}</text>` +
    `<text x="56" y="${y + 44}" font-family="${font}" font-size="12" fill="#334155">${l2}</text>` +
    `<text x="56" y="${y + 60}" font-family="${font}" font-size="12" fill="#64748b">${l3}</text>`
  const note = (y: number, l1: string, l2: string, l3: string): string =>
    `<text x="486" y="${y + 22}" font-family="${font}" font-size="12" font-weight="600" fill="#1e293b">${l1}</text>` +
    `<text x="486" y="${y + 40}" font-family="${font}" font-size="12" fill="#334155">${l2}</text>` +
    `<text x="486" y="${y + 56}" font-family="${font}" font-size="12" fill="#334155">${l3}</text>`
  return (
    `<svg viewBox="0 0 760 464" role="img" aria-label="The quantifier ladder with the safety boundary. Top rung, membership: t in loan ranges the tuple variable over whole rows — 5 candidates. Middle rung, the existential: exists m, g, d with the membership and due 03-02 — for f equals Sahib the witness is the row m1 Sahib classic 03-02. Bottom rung, the universal: for every loan row s, its mid is not t’s — Esha m5 satisfies it, so she has no loan. Below the red safety boundary: the unsafe expression t not in loan — nothing ties t to any relation; the repair leashes t through a positive membership and returns Esha m5 alone.">` +
    `<text x="380" y="22" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">the quantifier ladder — and the safety boundary below it</text>` +
    rung(48, '#2563eb', '∈ — membership · the tuple flavor’s ranging discipline', 't ∈ loan — the tuple variable ranges over whole rows', 'the only binder the tuple flavor needs for its walks') +
    note(48, 'on the roster: 5 candidates', 'every loan row enters through the', 'membership before any test runs') +
    rung(130, '#059669', '∃ — the existential · the witness binder', '∃m,g,d ( ⟨m,f,g,d⟩ ∈ loan ∧ d = ‘03-02’ )', 'binds attributes; one witness row is enough') +
    note(130, 'for f = Sahib, the witness is', '(m1, Sahib, classic, 03-02) —', 'due 03-02, so ⟨Sahib⟩ is kept') +
    rung(212, '#d97706', '∀ — the universal · the exception-free claim', '∀s ( s ∈ loan → s[mid] ≠ t[mid] )', 'every loan row, without exception, disagrees') +
    note(212, 'Esha (m5): every loan’s mid', 'differs from m5 — the claim', 'holds, so she has no loan') +
    `<text x="380" y="298" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#dc2626">the safety boundary — below it, a formula no longer names a finite answer</text>` +
    `<line x1="40" y1="306" x2="732" y2="306" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/>` +
    `<rect x="40" y="320" width="692" height="60" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 3"/>` +
    `<text x="386" y="342" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#dc2626">{ t | ¬(t ∈ loan) } — UNSAFE</text>` +
    `<text x="386" y="362" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">nothing ties t to any relation — the “answer” would be everything except the 5 loan rows</text>` +
    `<rect x="40" y="392" width="692" height="56" rx="8" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.2"/>` +
    `<text x="386" y="412" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">the repair — leash the variable through a positive membership first</text>` +
    `<text x="386" y="432" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">{ t | t ∈ member ∧ ¬∃s ( s ∈ loan ∧ s[mid] = t[mid] ) } → Esha (m5) alone — safe and finite</text>` +
    `</svg>`
  )
}

function db23FreeVarSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const chip = (x: number, name: string, status: string, free: boolean): string =>
    `<rect x="${x}" y="44" width="150" height="48" rx="8" fill="${free ? '#7c3aed' : '#e2e8f0'}" fill-opacity="${free ? '0.14' : '1'}" stroke="${free ? '#7c3aed' : '#64748b'}" stroke-width="${free ? '1.6' : '1.2'}"/>` +
    `<text x="${x + 75}" y="65" text-anchor="middle" font-family="${font}" font-size="14" font-weight="600" fill="${free ? '#7c3aed' : '#334155'}">${name}</text>` +
    `<text x="${x + 75}" y="84" text-anchor="middle" font-family="${font}" font-size="12" fill="${free ? '#7c3aed' : '#64748b'}">${status}</text>`
  const colX = [134, 274, 414, 554]
  const heads = ['m ← mid', 'f ← film', 'g ← genre', 'd ← due']
    .map((h, i) => `<text x="${colX[i]}" y="141" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${h}</text>`)
    .join('')
  const rows = loans
    .map((r, i) => {
      const top = 148 + i * 24
      const cy = top + 16
      const keep = r[3] === '03-02'
      const mark = keep
        ? `<text x="52" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669">✓</text>`
        : `<text x="52" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#94a3b8">✗</text>`
      const cells = r
        .map(
          (c, j) =>
            `<text x="${colX[j]}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="${j === 1 ? '#7c3aed' : '#334155'}">${c}</text>`
        )
        .join('')
      const sep =
        i === 0
          ? ''
          : `<line x1="64" y1="${top}" x2="624" y2="${top}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return mark + cells + sep
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 444" role="img" aria-label="The free-variable panel. Four chips mark the four attribute variables of the domain query: m, g and d shaded as bound witnesses, f alone free — the answer. The chips map onto the loan table’s columns mid, film, genre and due, with the film column violet as the free answer column and the two rows reading 03-02 ticked. The witness walk beneath: Sahib finds the row m1 Sahib classic 03-02, Vastra finds the row m3 Vastra thriller 03-02, Ravan’s two rows both fail — so the answer is the free variable’s values, Sahib and Vastra, degree 1.">` +
    `<text x="380" y="22" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">bound variables are witnesses — the free variable is the answer</text>` +
    chip(64, 'm', 'bound by ∃', false) +
    chip(238, 'f', 'FREE — the answer', true) +
    chip(412, 'g', 'bound by ∃', false) +
    chip(586, 'd', 'bound by ∃', false) +
    `<text x="380" y="116" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the four variables ride the four attributes of loan — in the relation’s order</text>` +
    `<rect x="64" y="124" width="560" height="24" fill="#e2e8f0"/>` +
    `<rect x="204" y="125" width="140" height="142" fill="#7c3aed" fill-opacity="0.10"/>` +
    `<rect x="64" y="124" width="560" height="144" fill="none" stroke="#2563eb" stroke-width="1.4"/>` +
    `<line x1="204" y1="124" x2="204" y2="268" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="344" y1="124" x2="344" y2="268" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="484" y1="124" x2="484" y2="268" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="64" y1="148" x2="624" y2="148" stroke="#2563eb" stroke-width="1.2"/>` +
    heads +
    rows +
    `<rect x="64" y="284" width="560" height="100" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="76" y="304" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the witness walk — for each candidate film, does a row exist with due = ‘03-02’?</text>` +
    `<text x="76" y="324" font-family="${font}" font-size="12" fill="#334155">Sahib → witness (m1, Sahib, classic, 03-02) — due 03-02, kept</text>` +
    `<text x="76" y="340" font-family="${font}" font-size="12" fill="#334155">Vastra → witness (m3, Vastra, thriller, 03-02) — due 03-02, kept</text>` +
    `<text x="76" y="356" font-family="${font}" font-size="12" fill="#334155">Ravan → both rows fail (05-02 and 12-02) — no witness exists, out</text>` +
    `<rect x="64" y="396" width="560" height="32" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.2"/>` +
    `<text x="344" y="417" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">the answer is the free variable’s values: ⟨Sahib⟩ and ⟨Vastra⟩ — degree 1</text>` +
    `</svg>`
  )
}

function db23JoinWitnessSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const loanHead = ['mid', 'film', 'genre', 'due']
    .map((h, i) => `<text x="${[66, 141, 229, 310][i]}" y="56" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${h}</text>`)
    .join('')
  const memberHead = ['mid', 'name', 'city']
    .map((h, i) => `<text x="${[439, 525, 650][i]}" y="56" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${h}</text>`)
    .join('')
  const loanRows = loans
    .map((r, i) => {
      const cy = 80 + i * 24
      return r
        .map(
          (c, j) =>
            `<text x="${[66, 141, 229, 310][j]}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${c}</text>`
        )
        .join('')
    })
    .join('')
  const memberRows = members
    .map((r, i) => {
      const cy = 80 + i * 24
      return r
        .map(
          (c, j) =>
            `<text x="${[439, 525, 650][j]}" y="${cy}" text-anchor="middle" font-family="${font}" font-size="12" fill="${r[0] === 'm5' ? '#64748b' : '#334155'}">${c}</text>`
        )
        .join('')
    })
    .join('')
  const pair = (y1: number, y2: number): string =>
    `<path d="M 352 ${y1} C 374 ${y1}, 386 ${y2}, 408 ${y2}" fill="none" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="352" cy="${y1}" r="2.2" fill="#d97706"/>` +
    `<circle cx="408" cy="${y2}" r="2.2" fill="#d97706"/>`
  return (
    `<svg viewBox="0 0 760 292" role="img" aria-label="The join mirror walked on the pinned roster: loan’s 5 rows paired by the shared mid to member’s rows with amber connectors — m1 to Ana, m2 to Bala, m3’s two loans both to Cara, m4 to Divya, and Esha m5 standing unpaired. Five pairs out, each satisfying both memberships; the emerald strip reports 5 tuples with Cara doubled and Esha the drop-out witness.">` +
    `<text x="380" y="22" text-anchor="middle" font-family="${font}" font-size="13.5" fill="#1e293b">the join mirror walked — agree on the shared attribute mid</text>` +
    `<rect x="40" y="40" width="312" height="24" fill="#e2e8f0"/>` +
    `<rect x="40" y="40" width="312" height="144" fill="none" stroke="#2563eb" stroke-width="1.4"/>` +
    `<line x1="40" y1="64" x2="352" y2="64" stroke="#2563eb" stroke-width="1.2"/>` +
    `<line x1="92" y1="40" x2="92" y2="184" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="190" y1="40" x2="190" y2="184" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="268" y1="40" x2="268" y2="184" stroke="#94a3b8" stroke-width="1"/>` +
    loanHead +
    loanRows +
    `<rect x="408" y="40" width="312" height="24" fill="#e2e8f0"/>` +
    `<rect x="408" y="40" width="312" height="144" fill="none" stroke="#2563eb" stroke-width="1.4"/>` +
    `<line x1="408" y1="64" x2="720" y2="64" stroke="#2563eb" stroke-width="1.2"/>` +
    `<line x1="470" y1="40" x2="470" y2="184" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="580" y1="40" x2="580" y2="184" stroke="#94a3b8" stroke-width="1"/>` +
    memberHead +
    memberRows +
    pair(80, 80) +
    pair(104, 104) +
    pair(128, 128) +
    pair(152, 128) +
    pair(176, 152) +
    `<rect x="40" y="200" width="692" height="76" rx="8" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.2"/>` +
    `<text x="386" y="222" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">each pair satisfies both memberships — ⟨m,f,g,d⟩ ∈ loan ∧ ⟨m,n,c⟩ ∈ member</text>` +
    `<text x="386" y="242" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">5 tuples out — m1 with Ana · m2 with Bala · m3’s two loans with Cara · m4 with Divya</text>` +
    `<text x="386" y="262" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Esha (m5) carries no loan — no pair names her mid, so she is the drop-out witness</text>` +
    `</svg>`
  )
}

export const blocks23c: Block[] = [
  { kind: 'heading', text: 'The Equivalence: Every Expression Has a Mirror' },
  { kind: 'para', text: 'The chapter has now built two ways of asking — an operational one and a declarative one — and the question it has been quietly building toward is: *do they ask the same questions?* The answer is the census the engine verified before this book wrote a word of it: yes, exactly. Every expression of the relational algebra has a mirror in the relational calculus, and every *safe* expression of the calculus has a mirror in the algebra. Nothing you can ask by naming steps is unaskable as a predicate; nothing you can ask as an honest predicate is unaskable as a chain of steps. The two formalisms are equal in expressive power — the property the literature calls *relational completeness* — and this section walks the census operator by operator on the pinned roster, then closes the quantifier ledger and draws the safety boundary that the word *safe* was guarding.' },
  { kind: 'figure', caption: 'The mirror map: three algebra expressions (blue, left) and their calculus mirrors (emerald, right), each pair yielding the same pinned answer in the violet strip. σ on city selects the Pune members — the predicate { t | t ∈ member ∧ t[city] = ‘Pune’ } — 2 tuples: Ana and Cara. π on genre collapses to 3 genres — classic, drama, thriller — through the ∃-witnessed target list ⟨g⟩. The natural join loan ⋈ member mirrors into two memberships agreeing on the shared attribute m — 5 tuples, with Cara doubled and Esha absent.', svg: db23MirrorSvg() },
  { kind: 'para', text: 'Walk the three rows of the map slowly, because each teaches a different piece of the translation craft. The σ row is the pattern already met: the selection condition becomes an attribute test beside a membership — $\\sigma_{\\text{city} = \\text{Pune}}(member)$ mirrors as $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{Pune}\\,\\}$, and both walk member’s 5 rows down to the same 2: Ana (m1, Pune) and Cara (m3, Pune). The π row teaches the binder: projection *removes* columns, and in the calculus removing a column means binding its variable as a witness — $\\pi_{\\text{genre}}(loan)$ mirrors as $\\{\\,\\langle g\\rangle \\mid \\exists m,f,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan\\,)\\,\\}$, and the set semantics of the algebra’s projection lives on as the collapse of the witness search: three genres survive — classic, drama, thriller — with m1’s and m4’s shared classic counted once and m3’s two dramas counted once. The ⋈ row teaches pairing: the natural join mirrors as two memberships agreeing on the shared attribute, and its roster walk is the richest of the three — all 5 loans find their members, Cara’s two loans both pair with her single member row (the duplication witness), and Esha, carrying no loan, never appears (the drop-out witness) — 5 tuples both ways.' },
  { kind: 'para', text: 'The remaining operators mirror just as mechanically, and one sentence each is enough to bank them. Union mirrors through disjunction: $R \\cup S$ becomes a query whose formula is a $\\vee$ of the two memberships — a tuple qualifies through either side. Difference mirrors through negation: $R - S$ becomes membership in $R$ *and not* the membership in $S$ — the formula shape $t \\in R \\wedge \\neg\\,(t \\in S)$. The cartesian product mirrors as two independent memberships in one formula — every pair qualifies, and $5 \\times 5 = 25$ of them do on this roster, exactly the tuple explosion lesson 2.2 priced. Rename mirrors as plain renaming of the relation and attribute names inside the atoms, and the assignment arrow of the algebra — naming a temporary — mirrors as naming a subformula. No operator resists; the census is total.' },
  { kind: 'table', caption: 'Four mirrors, four pinned answers. The last row is Section 4’s no-loan query wearing its algebra dress — the projection of mid over loan leaves {m1, m2, m3, m4}, and removing those borrowers from member leaves exactly Esha.', head: ['Algebra expression', 'Calculus mirror', 'The shared answer'], rows: [
    ['$\\sigma_{\\text{due} = \\text{`03-02\'}}(loan)$', '$\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$', '2 tuples — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02)'],
    ['$\\pi_{\\text{genre}}(loan)$', '$\\{\\,\\langle g\\rangle \\mid \\exists m,f,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan\\,)\\,\\}$', '3 genres — classic, drama, thriller'],
    ['$loan \\bowtie member$', '$\\{\\,\\langle m,f,g,d,n,c\\rangle \\mid \\langle m,f,g,d\\rangle \\in loan \\wedge \\langle m,n,c\\rangle \\in member\\,\\}$', '5 tuples — Cara doubled, Esha absent'],
    ['$member - \\pi_{\\text{mid}}(loan)$', '$\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$', '1 tuple — Esha (m5) alone'],
  ] },
  { kind: 'derivation', title: 'Derivation — the σ mirror, proved row for row', statement: 'For any relation R and any equality test on attribute A, the algebra’s selection and the calculus’s membership-plus-test predicate return the same set of tuples — the mirror holds row for row, and the pinned roster is small enough to check every row.', steps: [
    { label: 'Fix the candidate', formula: 't \\in R', explanation: 'the membership atom ranges the tuple variable over exactly the tuples the algebra operator reads — on loan, all 5 rows.' },
    { label: 'Read the same field', formula: 't[A]', explanation: 'the attribute access inspects the very value the selection condition inspects — on our query, the due field.' },
    { label: 'Test the same claim', formula: 't[A] = v \\ \\Leftrightarrow\\ \\text{the condition of } \\sigma', explanation: 'the selection condition and the calculus conjunct are the same predicate written twice — the calculus merely drops the operator’s name.' },
    { label: 'Count the survivors', formula: '\\sigma_{A=v}(R) \\;=\\; \\{\\,t \\mid t \\in R \\wedge t[A] = v\\,\\}', explanation: 'on loan with due = 03-02 both sides keep exactly 2 of the 5 candidates — the m1 Sahib row and the m3 Vastra row.' },
  ], result: 'Selection and predicate agree on every candidate — the σ mirror holds row for row, and the same three moves (range, read, test) mirror every operator of the algebra.' },
  { kind: 'para', text: 'Now the quantifier ledger can close. Three binders, in the order the lesson met them: the membership $\\in$, which ranges a whole tuple variable over a relation; the existential $\\exists$, which binds attribute variables and asks only for one witness; and the universal $\\forall$, owed since Section 3. The question that needs it is the club’s awkward one: *which members have no loan at all?* — a claim about *every* loan row, not about some witness. The tuple flavor answers with a negated existential: $\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$ — a member survives when *no* loan row carries her mid. The universal restates it without the negation: every loan row, without exception, carries a different mid. The two forms are the same claim — that is the $\\neg\\exists$/$\\forall$ duality — and both walk the roster to one tuple: Ana, Bala, Cara and Divya each have a loan standing surety (m1’s Sahib, m2’s Ravan, m3’s Vastra, m4’s Sahib), so each fails; Esha (m5, Delhi) has none, so no witness exists against her and every loan indeed disagrees with her mid — she survives alone, exactly the difference census lesson 2.2 pinned.' },
  { kind: 'equation', latex: '\\{\\,t \\mid t \\in member \\wedge \\forall s\\ (\\,s \\in loan \\rightarrow s[\\text{mid}] \\neq t[\\text{mid}]\\,)\\,\\}', note: 'The universal form of the no-loan query. Read the implication as the universal’s tell: *for every loan row s, if s is a loan then its mid is not t’s* — every row, no exceptions. On the pinned roster both this and the $\\neg\\exists$ form of the same question return the single tuple (m5, Esha, Delhi).' },
  { kind: 'para', text: 'One honesty remains, and the word *safe* in the census statement was guarding it. Not every formula that looks like a query *is* one. Take the complement of our opening query — $\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$, *everything that is not a loan row*. The formula is well-formed; the set it names is a monster. Nothing ties $t$ to any relation, so the answer would contain every 4-attribute tuple in the universe except loan’s 5 rows — calendar entries, strangers’ records, anything at all: unbounded, uncomputable, and mirrored by no algebra expression, because algebra expressions build their outputs out of stored tuples and this formula refuses to. Such expressions are called **unsafe**, and the discipline that refuses them is **range restriction**: every variable must reach the stored data through a positive membership — $t \\in R$ directly, or under a quantifier whose bracket contains one — so that the answer is drawn from finitely many stored tuples. Safe expressions, and only safe expressions, are the queries of the calculus; unsafe ones are not wrong answers but non-answers, and the equivalence census’s back direction mirrors every safe one of them into the algebra.' },
  { kind: 'callout', tone: 'warn', title: 'The unsafe expression, read slowly', text: '$\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$ fails one clause at a time. The $\\neg$ sits *on the membership itself*, so the leash is severed, not merely crossed — compare the honest negation $\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{03-02})\\,\\}$, where $t$ is still leashed to loan and only the field test is negated; that safe query returns the 3 loans due on other dates. The examination trap is exactly this costume: a negation *inside* the leash is honest, a negation *on* the leash is unsafe. Ask of every variable: through which positive membership does it reach the data? No answer means no query.' },
  { kind: 'callout', tone: 'theorem', title: 'The equivalence (the completeness census)', text: 'Every expression of the relational algebra has an equivalent expression in the relational calculus, and every *safe* expression of the calculus — tuple or domain flavor — has an equivalent algebra expression. The two pure query languages are therefore equal in expressive power: relational completeness. Practically: asking declaratively costs nothing, because every predicate an engine is handed it can evaluate as a chain of the operators it knows how to execute — the census that licensed Codd’s nonprocedural promise and, downstream, SQL’s shape.' },
  { kind: 'para', text: 'Notice what the census buys the working engineer, because it is the model’s quietest superpower. You may ask in the dialect that suits the asker — a user-facing language shaped like the domain flavor’s target lists, an engine’s planner shaped like the algebra’s operator chains — and nothing is lost in translation, *provably*. The optimizer inside a real DBMS lives on this license: handed a declarative predicate, it is entitled to rewrite it into any algebraic plan whose result provably equals the predicate’s answer, then to choose among those plans by cost. Chapter 1’s engine census named the components that do this work; this chapter has now named the two languages those components speak, and proved they say the same things. When chapter 3 opens SQL, its WHERE clause will arrive as a calculus predicate wearing industry clothes — the census is why that clothing fits.' },
  { kind: 'heading', text: 'Where the Ground Lives: Cross-References and the Doorstep' },
  { kind: 'para', text: 'This lesson used mathematics that other books on this shelf own, and the boundary deserves to be drawn exactly, as the spine chapter’s standing practice. The membership relation $\\in$, the set operations $\\cup$ and $-$, the set semantics that collapses five loan rows into three genres — that ground is Set Theory’s, on the Mathematics shelf, and this book uses it as a first language without re-proving it. The quantifiers $\\exists$ and $\\forall$, the free-versus-bound variable discipline, the reading of formulas as claims satisfied by values — that ground is Mathematical Logic’s, first-order logic specifically, and the free-variable discipline of Section 3 was that book’s notion wearing a query’s clothes. Cross-referenced, never duplicated: if you want the theorems behind the census, the Mathematics shelf holds them; this chapter’s job was to make the census walk on five members and five loans.' },
  { kind: 'para', text: 'For the examination lines this book carries, the lesson’s ground maps onto two standing trap sets, both GATE CSE Section 9 and UGC NET Unit 4 favorites in the relational-languages ledger. The first is *flavor identification*: handed an expression, ask what its variables range over — whole tuples against a membership $t \\in R$ means the tuple flavor; attribute variables with $\\langle \\dots \\rangle \\in R$ and $\\exists$ binders means the domain flavor. The second is *safety honesty*: handed a formula, ask of every variable through which positive membership it reaches the data — an unanswerable variable marks the expression unsafe, however well-formed it looks. Both traps are identification problems, not computation problems: no examination line ever asks you to evaluate on more than a handful of rows, and the identification is instant once the two censuses — the variable census and the binder census — are second nature.' },
  { kind: 'callout', tone: 'exam', title: 'How this ground is examined', text: 'The ledger line for this lesson is the query-language line of GATE CSE Section 9 and UGC NET Unit 4 — the ledger that names ER model, relational algebra, SQL, normalization, transactions and concurrency control. Its favorite costumes: *which of the following is a domain-relational-calculus expression?* — answered by the variable census, not by the symbols alone; *the expression { t | ¬(t ∈ R) } is* — unsafe, because the negation severs the leash; *the tuple and domain calculi differ in* — what their variables range over: whole tuples against attribute domains; *SQL’s WHERE clause corresponds to* — a tuple-calculus predicate. All four costumes fall to the two censuses this lesson pinned.' },
  { kind: 'para', text: 'And the doorstep itself. Chapter 3 opens SQL, and this lesson is its grammatical ancestor. A SQL query’s FROM clause declares the membership — which relations the row variable ranges over; its WHERE clause is the tuple flavor’s predicate, test by test, chained with AND and OR; its SELECT clause names the target list — the domain flavor’s answer-shaper in industry clothes; and a join’s ON clause names the shared-attribute agreement that the ⋈ mirror wrote as two memberships. Every one of those correspondences is named here and opened there — the discipline of this book is never to spend the next chapter early, and the discipline of this chapter is to leave the door recognizable. You now know what SQL will be *for*: a declarative predicate language, equal in power to the algebra an engine executes, with the safety discipline built into what its clauses may say.' },
  { kind: 'para', text: 'Set the chapter’s spine in one paragraph, because this seat completes its middle. Lesson 2.1 fixed the objects — relations as sets of tuples, the domain discipline, the keys that address rows. Lesson 2.2 fixed the operational grammar — the algebra, proved operation by operation on this roster, with the closure that composes it. This lesson fixed the declarative grammar — the calculus in both flavors, the equivalence that makes the two grammars equal, the safety that keeps predicates honest. What remains belongs to the craft and the census: lesson 2.4 turns the key idea into the identification craft — superkeys, candidate keys, foreign keys — and lesson 2.5 audits Codd’s twelve rules against the whole build, before the review seat re-walks it all. The model this book teaches now stands on both its formalisms: ask how, and the algebra answers; ask what, and the calculus answers; ask for the proof they agree, and the census — verified before a word was written — is this lesson’s own ground.' },
  { kind: 'terms', items: [
    { term: 'safe expression', def: 'A calculus expression in which every variable reaches the stored data through a positive membership — the answer is drawn from finitely many stored tuples, and an algebra mirror exists.' },
    { term: 'unsafe expression', def: 'An expression whose variables escape the data — such as $\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$ — naming an unbounded set; refused as a query, mirrored by no algebra expression.' },
    { term: 'range restriction', def: 'The safety test itself: each variable must sit under a positive membership, directly or inside a quantifier’s bracket — the leash that keeps queries finite.' },
    { term: 'relational completeness', def: 'The equivalence census: every algebra expression has a calculus mirror and every safe calculus expression has an algebra mirror — the two pure query languages are equal in expressive power.' },
  ] },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The expression $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ is written in which flavor of the relational calculus, and what does its variable range over?', options: [
      'The domain flavor — $t$ ranges over the values of the due attribute’s domain.',
      'The tuple flavor — $t$ ranges over single attribute values, one column at a time.',
      'Neither — the expression is relational algebra, since it contains a selection condition.',
      'The tuple flavor — $t$ ranges over whole tuples of loan, all four attributes at once.',
      'The domain flavor — $t$ ranges over loan’s rows, but the query is unsafe.',
    ], answer: 3, explain: 'The census decides it: the variable is bound by a membership atom $t \\in loan$, and a variable that a membership binds is a *tuple* variable — it stands for whole 4-attribute rows, and the attribute access $t[\\text{due}]$ then reads one field of such a row. Option 0 fails: domain-flavor variables are bound by quantifiers over attribute domains — $\\exists m,g,d$ with $\\langle m,f,g,d\\rangle \\in loan$ — never by a bare $t \\in R$. Option 1 fails twice, naming the tuple flavor and then describing the domain flavor’s discipline. Option 2 fails: algebra composes named operators ($\\sigma$, $\\pi$, $\\bowtie$); a set-builder predicate with a free variable is calculus, and the two never share syntax. Option 4 fails on both halves — the query ranges whole tuples, so it is not the domain flavor, and it is safe, because $t$ is leashed to loan by a positive membership; no quantifier is needed for safety, only for witnesses.' },
    { q: 'Evaluate $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ on the pinned loan roster. What exactly is the answer?', options: [
      '3 tuples — one per distinct film: Sahib, Ravan and Vastra.',
      '2 tuples — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02).',
      '2 tuples — (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
      '5 tuples — every candidate satisfies $t \\in loan$, so all five rows survive.',
      '1 tuple — the first row whose due field reads 03-02: (m1, Sahib, classic, 03-02).',
    ], answer: 1, explain: 'The walk: the membership clause admits all 5 candidates; the due test keeps exactly the rows reading 03-02 — the m1 Sahib loan and the m3 Vastra loan — so the answer is the 2-tuple set of option 1, the pinned walk. Option 0 confuses the answer with a projection’s collapse — 3 distinct genres is $\\pi_{\\text{genre}}(loan)$’s count, and distinct films never entered this query. Option 2 walks the wrong date: those two rows are the loans due 12-02. Option 3 forgets that $\\wedge$ demands *both* clauses — membership is necessary, not sufficient. Option 4 imports an imperative habit the calculus does not have: there is no *first* match and no early exit — the answer is every tuple satisfying the predicate, however the engine orders its search.' },
    { q: 'In $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$, which variable is free — that is, part of the answer?', options: [
      '$f$ alone — the answer is the set of film values: $\\langle\\text{Sahib}\\rangle$ and $\\langle\\text{Vastra}\\rangle$.',
      '$m$ — every loan carries a member id, so it rides the answer.',
      '$g$ — the genre survives, because every witness row has one.',
      '$d$ — the tested attribute always becomes the answer.',
      'None — $\\exists m,g,d$ binds all four variables, so the answer is empty.',
    ], answer: 0, explain: 'The free-variable discipline: what is not bound is the answer, and the only variable outside the binder’s scope is $f$ — the target list names it, and the query returns film values, degree 1: Sahib and Vastra. Options 1, 2 and 3 each name a bound variable — $m$, $g$ and $d$ are witnesses, internal scaffolding that never appears in an answer; that every loan *has* a mid or that $d$ is *tested* is exactly what makes those variables bound, not free. Option 4 fails twice: $f$ is never bound — the binder lists only $m$, $g$, $d$ — and a query whose variables were all bound would not return an empty answer; it would fail to name an answer shape at all.' },
    { q: 'Which of the following calculus expressions is unsafe?', options: [
      '$\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{Pune}\\,\\}$',
      '$\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$',
      '$\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$',
      '$\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{03-02})\\,\\}$',
      '$\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$',
    ], answer: 4, explain: 'Range restriction decides: every variable must reach the data through a positive membership. In option 4 the negation sits *on the membership itself* — no clause leashes $t$ to any relation — so the expression names every 4-attribute tuple in the universe except loan’s 5 rows: unbounded, unsafe, refused as a query. Options 0 and 3 leash $t$ with a positive $t \\in member$ or $t \\in loan$ and negate only a field test — option 3 honestly returns the 3 loans due on other dates. Option 2 leashes $t$ to member and binds $s$ under an $\\exists$ whose bracket contains a positive $s \\in loan$ — the no-loan query, safe, returning Esha alone. Option 1 is the domain form of the lesson’s walk: $m$, $g$ and $d$ are bound and each reaches loan through the membership inside the bracket, while $f$’s values are witnessed from the film column — safe.' },
    { q: 'What exactly does the equivalence between the relational algebra and the relational calculus state?', options: [
      'Every algebra expression has a calculus mirror, but some safe calculus expressions have no algebra mirror.',
      'The two formalisms agree only on quantifier-free queries; add $\\exists$ or $\\forall$ and they diverge.',
      'Every algebra expression has a calculus mirror, and every safe calculus expression has an algebra mirror — the completeness census.',
      'The calculus is strictly more expressive, which is why SQL adopted it and abandoned the algebra.',
      'The equivalence is a roster accident: it holds on small relations such as loan’s 5 rows but fails on large ones.',
    ], answer: 2, explain: 'The census runs in both directions, with safety as the border guard on the calculus side: algebra → calculus always; safe calculus → algebra always — hence the two pure languages are equal in expressive power, the property called relational completeness. Option 0 keeps only one direction; the back direction is exactly what the safety guard protects, and it holds for every safe expression. Option 1 fails: quantifiers mirror through operators — $\\exists$ through the witness structure of joins and projections, $\\forall$ through negation and difference — and the no-loan query mirrored both ways on this very roster. Option 3 fails on the census itself and on the history: SQL’s declarative shape descends from the calculus, but engines evaluate it through algebraic plans — neither formalism was abandoned. Option 4 fails on what the census is: a theorem about the formalisms, verified on the roster but holding because the translation craft is structural, not because five rows happen to agree.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Evaluate the tuple-calculus query $\\{\\,t \\mid t \\in loan \\wedge t[\\text{genre}] = \\text{drama}\\,\\}$ on the pinned loan roster. Name the tuples in the answer, give the algebra mirror of the query, and state what the variable $t$ ranged over.', solution: [
        'Take the roster as pinned — loan’s 5 tuples: (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
        'So, the membership clause $t \\in loan$ ranges the tuple variable over all 5 rows — whole 4-attribute tuples, one candidate at a time — and on this roster it filters nothing.',
        'Now, the genre test reads $t[\\text{genre}]$ of each candidate: the m2 Ravan row (drama, 05-02) passes, the m3 Vastra row (thriller) fails, the second m3 Ravan row (drama, 12-02) passes, and the two classic rows — m1’s and m4’s Sahib loans — fail.',
        'Check against the algebra mirror: $\\sigma_{\\text{genre} = \\text{drama}}(loan)$, lesson 2.2’s select on this same roster, and its census agrees — 2 tuples out.',
        'Hence the answer is the 2-tuple set { (m2, Ravan, drama, 05-02), (m3, Ravan, drama, 12-02) } — Bala’s loan and Cara’s second — and the two writings agree row for row.',
      ], answer: '2 tuples: (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02); the mirror is $\\sigma_{\\text{genre} = \\text{\x60drama\'}}(loan)$; $t$ ranged over whole loan tuples.' },
      { q: 'Classify each expression as tuple-flavor or domain-flavor, state what its variables range over, and evaluate it on the pinned roster: (a) $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{Delhi}\\,\\}$; (b) $\\{\\,\\langle n\\rangle \\mid \\exists c\\ (\\,\\langle m,n,c\\rangle \\in member \\wedge c = \\text{Pune}\\,)\\,\\}$; (c) $\\{\\,t \\mid t \\in loan \\wedge t[\\text{mid}] = \\text{m3}\\,\\}$.', solution: [
        'Take the census as the sorter: a variable bound by a membership $t \\in R$ is a tuple variable — tuple flavor; attribute variables bound by $\\exists$ beside a $\\langle \\dots \\rangle \\in R$ membership are domain variables — domain flavor.',
        'So, (a) is tuple flavor — $t$ ranges over member’s 5 whole rows — and the city test keeps the Delhi rows: (m2, Bala, Delhi) and (m5, Esha, Delhi), 2 tuples, the pinned Delhi census.',
        'Now, (b) is domain flavor — $n$ is free in the target list and $c$ is a witness under $\\exists$ — and the walk hunts Pune witnesses: Ana’s row (m1, Ana, Pune) and Cara’s row (m3, Cara, Pune), so the answer is $\\langle\\text{Ana}\\rangle$ and $\\langle\\text{Cara}\\rangle$, the pinned Pune census in name form.',
        'Check (c): tuple flavor again — $t$ ranges over loan’s rows, and the mid test keeps Cara’s two loans: (m3, Vastra, thriller, 03-02) and (m3, Ravan, drama, 12-02), 2 tuples.',
        'Hence the sort: (a) tuple flavor, 2 tuples — Bala and Esha; (b) domain flavor, 2 names — Ana and Cara; (c) tuple flavor, 2 tuples — both of Cara’s loans.',
      ], answer: '(a) tuple flavor — 2 Delhi members, Bala and Esha; (b) domain flavor — the names Ana and Cara; (c) tuple flavor — Cara’s 2 loans.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Rewrite the tuple query $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{03-02}\\,\\}$ in the domain flavor so that the answer is the films alone. Name the free variable, state what each bound variable is a witness of, evaluate on the roster, and compare the two answers’ shapes.', solution: [
        'Take the tuple form as the starting point: it tests whole rows, so its answer must be whole rows — the 2 loans due 03-02, the m1 Sahib loan and the m3 Vastra loan.',
        'So, flatten the tuple variable into attribute variables in loan’s order — $\\langle m, f, g, d\\rangle$ — so the membership becomes $\\langle m,f,g,d\\rangle \\in loan$, each variable pinned to one column.',
        'Now, shape and bind: the answer is films alone, so the target list is $\\langle f\\rangle$ and $f$ is the free variable; $m$, $g$ and $d$ are witness material under the binder, giving $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$.',
        'Check by witness search: Sahib has the witness (m1, Sahib, classic, 03-02) — due 03-02, kept; Vastra has (m3, Vastra, thriller, 03-02) — kept; Ravan’s two candidate rows read 05-02 and 12-02, both fail, so no witness exists and Ravan is out.',
        'Hence the domain answer is { ⟨Sahib⟩, ⟨Vastra⟩ } — the same 2 films the tuple walk returned as rows; the shapes differ (degree 1 against degree 4), but the walked loans are the same 2.',
      ], answer: '{ ⟨Sahib⟩, ⟨Vastra⟩ } — the films with a due-03-02 loan; f is free, and m, g, d are bound witnesses of the row, the genre and the due date.', figures: [
        { caption: 'The free-variable panel for the rewrite: the four attribute variables as chips — m, g and d shaded as bound witnesses, f alone free — mapped onto the loan columns they ride, with the witness walk beneath: Sahib and Vastra find 03-02 rows, Ravan’s two rows both fail the due test.', svg: db23FreeVarSvg() },
      ] },
      { q: 'Write “every member with no loan” in the tuple calculus twice — once with $\\neg\\exists$ and once with $\\forall$ — evaluate both on the pinned roster, and give the algebra mirror of the query.', solution: [
        'Take the census needed: the claim is about every loan row, not about some witness, so the tuple flavor needs a quantifier either way.',
        'So, the negated-existential form: $\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$ — a member $t$ survives when no loan row $s$ carries her mid.',
        'Now, the universal form: $\\{\\,t \\mid t \\in member \\wedge \\forall s\\ (\\,s \\in loan \\rightarrow s[\\text{mid}] \\neq t[\\text{mid}]\\,)\\,\\}$ — every loan row, without exception, carries a different mid; the two forms are the $\\neg\\exists$/$\\forall$ duality.',
        'Check the walk: the loan column of mids reads m1, m2, m3, m3, m4 — so Ana, Bala, Cara and Divya each have a witnessing loan and fail; Esha (m5) has none, so no witness exists against her and every loan indeed disagrees with m5.',
        'Hence both forms return the single tuple (m5, Esha, Delhi) — and the algebra mirror is the difference $member - \\pi_{\\text{mid}}(loan)$: the projection leaves {m1, m2, m3, m4}, and removing those borrowers from member leaves Esha alone, the pinned difference census.',
      ], answer: 'Both quantifier forms return exactly (m5, Esha, Delhi); the algebra mirror is member − π_mid(loan).', figures: [
        { caption: 'The quantifier ladder with the safety boundary: ∈ membership ranging whole tuples at the top, ∃ binding attribute witnesses on the middle rung, ∀ making the exception-free claim beneath — Esha (m5) satisfies it — and below the red boundary the unsafe complement { t | ¬(t ∈ loan) } with its repair, binding t through a positive membership to return Esha alone.', svg: db23QuantLadderSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'For each algebra expression, write the calculus mirror and evaluate both sides on the pinned roster: (a) $\\sigma_{\\text{city} = \\text{Pune}}(member)$; (b) $\\pi_{\\text{genre}}(loan)$; (c) $loan \\bowtie member$.', solution: [
        'Take (a): the mirror replaces the operator with a membership plus a field test — $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{Pune}\\,\\}$ — and both sides walk member’s 5 rows down to the same 2: (m1, Ana, Pune) and (m3, Cara, Pune).',
        'So, (b): projection removes columns, so the mirror binds the removed columns as witnesses — $\\{\\,\\langle g\\rangle \\mid \\exists m,f,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan\\,)\\,\\}$ — and both sides collapse the 5 rows to 3 genres: classic (m1’s and m4’s rows, once), drama (m2’s and m3’s, once), thriller (m3’s Vastra row).',
        'Now, (c): the natural join mirrors as two memberships agreeing on the shared attribute — $\\{\\,\\langle m,f,g,d,n,c\\rangle \\mid \\langle m,f,g,d\\rangle \\in loan \\wedge \\langle m,n,c\\rangle \\in member\\,\\}$ — the 6-tuple target list carrying loan’s four attributes and member’s other two.',
        'Check the walk: all 5 loans find their members — m1 with Ana, m2 with Bala, m3’s Vastra with Cara, m3’s Ravan with Cara again (the duplication witness), m4 with Divya — 5 tuples; Esha carries no loan, so she never appears (the drop-out witness).',
        'Hence the three mirrors return 2 tuples, 3 genres and 5 tuples respectively — the same counts lesson 2.2 pinned for the algebra, because each mirror is the same query wearing the other formalism.',
      ], answer: '(a) 2 tuples — Ana and Cara; (b) 3 genres — classic, drama, thriller; (c) 5 tuples — Cara doubled, Esha absent.', figures: [
        { caption: 'The join mirror walked: loan’s 5 rows paired to member’s rows by the shared mid, amber connectors marking the pairs — Cara’s two loans both land on her single member row, Divya pairs once, and Esha (m5) stands unpaired. Five six-attribute tuples out — the target list ⟨m, f, g, d, n, c⟩ with both memberships holding.', svg: db23JoinWitnessSvg() },
      ] },
      { q: 'Classify each expression as safe or unsafe using the range-restriction test, repair the unsafe one, and evaluate the repaired query and expression (b) on the pinned roster: (a) $\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$; (b) $\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{03-02})\\,\\}$; (c) $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{03-02}\\,)\\,\\}$.', solution: [
        'Take the test first: safe means every variable reaches the stored data through a positive membership — directly, as $t \\in R$, or inside a quantifier bracket that contains one — so that the answer is drawn from finitely many stored tuples.',
        'So, the sort: (a) is unsafe — the negation sits on the membership itself, and no clause leashes $t$ to any relation; (b) is safe — $t$ is leashed by the positive $t \\in loan$ and only the field test is negated; (c) is safe — $m$, $g$ and $d$ are bound under $\\exists$ with the membership inside the bracket, and $f$’s values are witnessed from the film column.',
        'Now, repair (a) by restoring the leash first: bind $t$ to a relation by a positive membership before any negation — the honest repair, keeping the answer among members, is the no-loan query $\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$.',
        'Check the walks: the repaired query returns the members with no loan — Esha (m5) alone, exactly the pinned difference census; and (b) returns the loans due on other dates — (m2, Ravan, drama, 05-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02), the 5 candidates minus the 2 that read 03-02.',
        'Hence: (a) unsafe, repaired to the no-loan query returning Esha alone; (b) safe, 3 tuples; (c) safe, the 2 films $\\langle\\text{Sahib}\\rangle$ and $\\langle\\text{Vastra}\\rangle$.',
      ], answer: '(a) unsafe — repaired to the no-loan query, Esha (m5) alone; (b) safe — 3 tuples; (c) safe — ⟨Sahib⟩ and ⟨Vastra⟩.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.3 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson23: Lesson = {
  id: 'db-relational-calculus',
  number: '2.3',
  title: 'Relational Calculus: the Tuple and Domain Flavors',
  concepts: [
    'the procedural against the declarative: the algebra says HOW, the calculus says WHAT',
    'the tuple flavor: { t | t ∈ loan ∧ t.due = 03-02 } — the walk computed, 2 loans (Sahib m1, Vastra m3)',
    'the domain flavor: ⟨f⟩ under ∃m,g,d — the same 2 films from the shared attribute, attributes bound where tuples ranged',
    'the free-variable discipline: what is not bound is the answer',
    'the completeness equivalence: every algebra expression has a calculus mirror and back — the σ/π/⋈ mirrors written out',
    'the quantifier census: ∈ and ∃ so far, the ∀ of the universal shown on the no-loan walk, the safety boundary named',
  ],
  objectives: [
    'read a tuple-calculus expression clause by clause and evaluate it on the loan relation',
    'rewrite the same query in the domain flavor',
    'mirror σ, π and ⋈ into the calculus honestly',
    'separate the bound variables from the free answer',
    'state the completeness equivalence and the safety discipline that keeps queries computable',
  ],
  prerequisites: [
    'db-relational-algebra-proved',
    'db-relations-tuples-keys',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks23a, ...blocks23b, ...blocks23c],
}

// ---------------------------------------------------------------------------
// seat 24 part part-db24-a.ts
// ---------------------------------------------------------------------------

// part-db24-a.ts — CS RUN 44, seat 2.4 'The Identification Craft: Superkeys to Foreign Keys'.
// First third: the opening (identification as a schema promise) and the patron roster,
// where the whole key ladder is priced — superkey → candidate key → primary key →
// alternate key — with Illustration 1. Builder db24KeyLadderSvg (registry: the ladder
// priced on the patron roster, Ravi's duplicate killing the name column).

export function db24KeyLadderSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const patrons: [string, string, string, string][] = [
    ['p1', 'Ravi', 'ravi.sr@postbox.example', '2531-4400'],
    ['p2', 'Meera', 'meera.n@postbox.example', '2531-4401'],
    ['p3', 'Ravi', 'ravi.jr@postbox.example', '2531-4400'],
    ['p4', 'Sahil', 'sahil.b@postbox.example', '2531-4402'],
    ['p5', 'Tara', 'tara.v@postbox.example', '2531-4403'],
  ]
  const tx = 120
  const tw = 520
  const ty = 30
  const headH = 24
  const rowH = 24
  const tableH = headH + patrons.length * rowH
  const colX = [128, 172, 246, 512]
  const heads = ['pid', 'name', 'email', 'phone']
    .map((h, i) => `<text x="${colX[i]}" y="${ty + 17}" font-family="${font}" font-size="12" fill="#64748b">${h}</text>`)
    .join('')
  const seps = patrons
    .slice(1)
    .map((_, i) => {
      const y = ty + headH + (i + 1) * rowH
      return `<line x1="126" y1="${y}" x2="634" y2="${y}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
    })
    .join('')
  const rows = patrons
    .map((p, i) => {
      const cy = ty + headH + i * rowH + 16
      const nameFill = p[1] === 'Ravi' ? '#dc2626' : '#1e293b'
      return (
        `<text x="${colX[0]}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[0]}</text>` +
        `<text x="${colX[1]}" y="${cy}" font-family="${font}" font-size="12" fill="${nameFill}">${p[1]}</text>` +
        `<text x="${colX[2]}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[2]}</text>` +
        `<text x="${colX[3]}" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${p[3]}</text>`
      )
    })
    .join('')
  const band = (x: number, w: number, colour: string): string =>
    `<rect x="${x}" y="${ty}" width="${w}" height="${tableH}" rx="4" fill="${colour}" fill-opacity="0.07" stroke="${colour}" stroke-width="1.1" stroke-dasharray="5 3"/>`
  const rung = (x: number, y: number, w: number, colour: string, title: string, line: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="52" rx="6" fill="${colour}" fill-opacity="0.09" stroke="${colour}" stroke-width="1.6"/>` +
    `<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-family="${font}" font-size="13" fill="${colour}">${title}</text>` +
    `<text x="${x + w / 2}" y="${y + 40}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${line}</text>`
  return (
    `<svg viewBox="0 0 760 452" role="img" aria-label="The key ladder priced on the patron roster. Above, the five-tuple patron table with census verdicts: the name and phone columns repeat, with Ravi twice and the household landline twice, four distinct of five each, so neither identifies; pid and email each hold five distinct values over five tuples. Below, the ladder: the wide superkey rung, the candidate rung holding pid and email, and the fork above into the chosen primary key pid and the alternate key email.">` +
    `<text x="380" y="20" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">the patron roster — 5 tuples · 4 attributes</text>` +
    band(124, 40, '#7c3aed') +
    band(168, 70, '#dc2626') +
    band(242, 258, '#059669') +
    band(504, 132, '#dc2626') +
    `<rect x="${tx}" y="${ty}" width="${tw}" height="${tableH}" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<line x1="126" y1="${ty + headH}" x2="634" y2="${ty + headH}" stroke="#94a3b8" stroke-width="1"/>` +
    heads +
    seps +
    rows +
    `<text x="380" y="192" text-anchor="middle" font-family="${font}" font-size="12" fill="#dc2626">name: Ravi ×2 — 4 distinct of 5 · phone: the household landline ×2 — 4 distinct of 5 — neither column identifies</text>` +
    `<text x="380" y="210" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">pid: 5 distinct of 5 — identifies every tuple — the primary key the club underlines</text>` +
    `<text x="380" y="228" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669">email: 5 distinct of 5 — identifies every tuple — the alternate key on the bench</text>` +
    rung(100, 240, 272, '#7c3aed', 'PRIMARY KEY — the chosen one', '{pid} — the number the club issues') +
    rung(388, 240, 272, '#d97706', 'ALTERNATE KEY — the runner-up', '{email} — identifies, but not chosen') +
    rung(160, 312, 440, '#059669', 'CANDIDATE KEY — minimal', '{pid} · {email} — nothing can be dropped') +
    rung(100, 384, 560, '#2563eb', 'SUPERKEY — identifies, passengers allowed', '{pid} · {email} · {pid, name} · {email, phone} · all four') +
    `<line x1="380" y1="308" x2="236" y2="296" stroke="#d97706" stroke-width="1.5" marker-end="url(#db24kl-arr)"/>` +
    `<line x1="380" y1="308" x2="524" y2="296" stroke="#d97706" stroke-width="1.5" marker-end="url(#db24kl-arr)"/>` +
    `<line x1="380" y1="382" x2="380" y2="368" stroke="#d97706" stroke-width="1.5" marker-end="url(#db24kl-arr)"/>` +
    `<text x="392" y="380" font-family="${font}" font-size="12" fill="#64748b">drop every passenger — minimality is the craft</text>` +
    `<defs><marker id="db24kl-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks24a: Block[] = [
  { kind: 'heading', text: 'Identification Is a Promise the Schema Makes' },
  { kind: 'para', text: 'Open a family album. Every photo has a name under it. You point, you say the name, and everyone knows who you mean. Three lessons have built the relational model’s machinery, and not one of them had to point at a single row. Lesson 2.1 fixed relations as sets of tuples — no duplicates, every row one distinct stored fact, every column typed by its domain. Lesson 2.2 proved the algebra operation by operation on the club’s own rosters. Lesson 2.3 showed the calculus mirroring every one of those walks declaratively. But notice what all three lessons quietly avoided. Not once did we need to say which tuple *was* which. Sigma selected tuples without naming them. Pi shrank them. The join paired them by value. Anonymous rows were enough. The database cannot stay that relaxed for long. The moment the front desk must fetch exactly one row — this member’s overdue notice, that patron’s programme — the model needs a discipline for pointing at single tuples among equals. That discipline is the subject of this lesson. It is a craft in the old sense: learnable rules, honest prices, and a ladder to climb.' },
  { kind: 'para', text: 'You might guess that a tuple identifies itself by its own values. Try that answer on the roster and it breaks. No row carries a sign reading “I am unique”. Whether a value distinguishes its row depends entirely on what the *other* rows hold. And the other rows may change tomorrow morning. So identification, properly understood, is not a property of any tuple at all. It is a property of the whole relation. It is a promise the schema makes about every instance the relation will ever hold — on these attributes, no two distinct tuples will ever agree. That is why the field calls a key a *constraint*. It is a promise the database is made to keep, not a fact any single row can vouch for. Chapter 1’s two-schema contract is doing quiet work here. The schema promises. Every instance obeys. The management system enforces the difference between the two.' },
  { kind: 'para', text: 'The craft runs in two directions, and this lesson walks both, in order. The **inward craft** asks what identifies a tuple inside its own relation. It climbs a ladder of four words — **superkey** (anything that identifies, padding allowed), **candidate key** (an identifier with nothing spare), **primary key** (the one identifier the enterprise declares), and **alternate key** (the runner-up kept in reserve). A refinement of the inward craft deserves an engine of its own. Sometimes no single column can identify anything, and the key must be built from two columns at once — the **composite key** (a key of parts, like a seat named by row and chair). The **outward craft** then asks a different question entirely: what does a tuple promise about tuples in *another* relation? When a loan row names a borrower, something must guarantee that the named member actually exists. That guarantee is the **foreign key** (a promise pointing from one table to another). It is where the model stops being a collection of separate tables and becomes a database.' },
  { kind: 'para', text: 'The engines are our own, as they have been all chapter. The front-desk patron roster prices the whole key ladder: five tuples, four attributes, and one household entered twice under one name. The evening screening schedule — two halls against two hours — prices the composite key. The chapter’s standing pair, member and loan, returns to price the foreign key, including the one insert the database must refuse. And the counting habit never leaves. Every claim in this lesson is a census — distinct values over tuples. The chapter’s verification engine checked every one of those censuses before a word of this prose was written. When you finish, you should be able to look at any small relation and name its keys. You will do it the way Lesson 2.1 taught you to name its degree and cardinality: by reading, counting, and deciding.' },
  { kind: 'callout', tone: 'insight', title: 'A key is a property of the whole relation', text: 'Say a set of attributes is a key, and you have described no single row. You have prohibited a *pattern across rows*: no two distinct tuples may ever agree on all the key attributes at the same time. The designation is a constraint on the real-world enterprise being modeled. It is declared once on the schema and honoured by every instance the database will ever hold. It takes two rows to break a key. That is exactly why no one row can establish one. And it is why the promise belongs to the relation as a whole, never to the tuple.' },
  { kind: 'heading', text: 'The Patron Roster: Climbing the Key Ladder' },
  { kind: 'para', text: 'Here is the seat’s first engine, ours alone. The film club’s front desk keeps a patron roster for the weekly programme mailing. One row per patron on the list. Four attributes each. **pid** is the membership number the club issues at sign-up — p1 through p5 on the current roster, never re-used, never re-issued. **name** holds given names only; a decade of misspelt surnames taught the desk to stop asking for them. **email** and **phone** carry the contact details the mailing depends on. Five tuples sit on the roster today. The interesting household sits on it twice: a father and son, both named Ravi. Two membership numbers. Two mailboxes. One landline between them, and both rows record it.' },
  { kind: 'table', caption: 'The patron roster as the front desk holds it — 5 tuples, 4 attributes, one household entered twice under one given name.', head: ['pid', 'name', 'email', 'phone'], rows: [
    ['p1', 'Ravi', 'ravi.sr@postbox.example', '2531-4400'],
    ['p2', 'Meera', 'meera.n@postbox.example', '2531-4401'],
    ['p3', 'Ravi', 'ravi.jr@postbox.example', '2531-4400'],
    ['p4', 'Sahil', 'sahil.b@postbox.example', '2531-4402'],
    ['p5', 'Tara', 'tara.v@postbox.example', '2531-4403'],
  ] },
  { kind: 'para', text: 'Read the roster as a census, column by column. Every identification claim is a counting claim. The pid column holds p1, p2, p3, p4, p5 — five distinct values over five tuples, so every tuple carries a value no other tuple carries. The email column does the same: five distinct values, one personal mailbox per patron. The name column is the honest one. Ravi, Meera, Ravi, Sahil, Tara — four distinct values over five tuples, with Ravi appearing in both of the household’s rows. The phone column repeats as well. The value 2531-4400 appears twice, once in each Ravi row, leaving four distinct values over five tuples. Two columns never repeat; two columns do. That one sentence is the raw material from which the whole ladder is built. The engine’s census pins it: 4 distinct names of 5 tuples, 4 distinct phones of 5 tuples, and two columns standing at 5 of 5.' },
  { kind: 'para', text: 'The figure below sets the roster and the ladder on one board. The two repeating columns wear the warning colour. Name cannot identify a tuple, because two tuples share it. Neither can phone, for exactly the same reason. The two never-repeating columns wear the colours of what they become: pid, which the club will choose, and email, which waits its turn. Beneath the roster stands the ladder itself. Four rungs. Widest at the bottom. Each rung a stricter promise than the one below it. It narrows from “anything that identifies” up to “the one we point with”.' },
  { kind: 'figure', caption: 'The key ladder priced on the patron roster. Above: the roster with its census verdicts — name and phone each repeat (Ravi ×2, the household landline ×2, 4 distinct of 5) and cannot identify; pid and email each hold 5 distinct of 5. Below: the ladder from the crowded superkey rung, through the minimal candidate rung {pid} · {email}, up to the fork — the chosen primary key {pid} and the alternate key {email}.', svg: db24KeyLadderSvg() },
  { kind: 'para', text: 'Begin at the bottom rung, where every key discussion must start. Picture a school register. Each child has a roll number, and no two children share one. Say that a set of attributes **identifies** the tuples of a relation when no two distinct tuples agree on all of it. The singleton {pid} clearly qualifies, since two rows cannot share a pid value without being the same row — and so does {email}. Identification, though, survives padding. The set {pid, name} also identifies. Any two tuples that differ on pid necessarily differ on pid and name *together*. The padded set inherits the promise of the lean set inside it. A set that identifies — however bloated — earns the bottom rung’s name: a **superkey** (any set of columns that can tell every row apart, however padded). The rung is wide because it holds every lean identifier and every padded descendant of each. The roster is about to show you.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — superkey', text: 'A set $K$ of attributes is a **superkey** for a relation $r$ if no two distinct tuples of $r$ ever agree on all the attributes of $K$: for any two tuples $t_1 \\neq t_2$ of $r$, $t_1.K \\neq t_2.K$. In five-year-old words: a superkey is any set of columns that can tell every row apart — even a lazy set carrying extra columns it never needs. The condition is about the whole relation at every moment. Not about any one tuple. And not merely about today’s rows.' },
  { kind: 'equation', latex: 't_1 \\neq t_2 \\;\\Rightarrow\\; t_1.K \\neq t_2.K', note: 'The superkey law, read right to left. If two tuples agree on every attribute of the key set $K$, they cannot be two distinct tuples — $K$ has pinned them into one. The law is a promise about all pairs of tuples, at every moment the relation will ever hold. Agree on all of $K$, and the “two tuples” were one tuple all along.' },
  { kind: 'callout', tone: 'theorem', title: 'The superset inflation law', text: 'If $K$ is a superkey of $r$, then every superset of $K$ is also a superkey of $r$. Identification survives padding, but it never begins with it. No amount of extra columns can repair a set that fails. And no extra column can break a set that already succeeds. The law explains why the superkey rung is the widest and most crowded of the four. It also explains why that rung is nearly useless for pointing: every bloated set on it hides a leaner identifier inside.' },
  { kind: 'para', text: 'Price the inflation law on the roster, because the price is the point. Since {pid} identifies, every set containing pid identifies: {pid, name}, {pid, phone}, and the full four-attribute set included. Since {email} identifies, so does {email, phone}, and every other set with email aboard. So the superkey rung is crowded — the two lean sets, plus every padded descendant of either. Back to the school register for one witness. Write each child’s roll number, and beside it their favourite colour. The pair still tells the children apart. But the roll number already did the whole job. The colour rides along contributing nothing. Examinations love this witness, so it earns a name. A passenger like that is an **extraneous attribute** (a column along for the ride, doing no identifying). On the roster it is name inside {pid, name}. A superkey that carries one is exactly what the next rung exists to filter out.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — candidate key', text: 'A **candidate key** is a superkey with no proper subset that is still a superkey — *minimal*, in the strict sense: drop any attribute from it and the identification promise breaks. In five-year-old words: a candidate key is a telling-apart set with nothing spare in it — every column it carries is doing real work. Every candidate key is a superkey; the reverse fails, as {pid, name} on our roster witnesses. A relation may have several candidate keys, and honest rosters usually do.' },
  { kind: 'para', text: 'The census settles the roster’s candidates, and the argument is pleasingly short. The singleton {pid} identifies. It has no proper subset left to drop — the empty set identifies nothing on a five-tuple relation — so it is minimal. The singleton {email} identifies likewise, so it is minimal too. Every two-attribute set fails one gate or the other. {pid, name} and {email, phone} identify but carry passengers. {name, phone} does not even identify, because the two Ravi rows agree on both columns at once — same given name, same household landline. Nothing wider can be lean, since anything containing pid or email carries the lean identifier inside it. The engine’s census is exact: two candidate keys, {pid} and {email}, and no others.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — primary key and alternate keys', text: 'A **primary key** is the candidate key the designer declares as the principal means of identifying the tuples of a relation — one chosen identifier per relation, recorded on the schema. In five-year-old words: the primary key is the name your class actually lines up by — the one the teacher calls out every morning. The candidate keys not chosen are the **alternate keys**: identifiers in reserve, every bit as identifying as the primary, simply not the one the enterprise points with. The choice is a design act, not a discovery. The underline convention you will meet in the schema diagrams of this lesson’s last third records its outcome.' },
  { kind: 'para', text: 'So the club chooses. The designer underlines pid — the membership number the club itself issues. Compact. Stable. Never re-used. Immune to the spelling accidents that drove the desk to given names in the first place. Email becomes the roster’s alternate key: a perfectly good identifier that lost the election. It stays on the bench for the mailing lookups that need it, every bit as identifying as the day it was passed over. Alternateness is a fact about the choice, not about the power. Nothing about email weakened when pid was chosen. The ladder now stands complete on the roster: an abundance of superkeys, exactly two candidates, one chosen, one waiting.' },
  { kind: 'example', title: 'Illustration 1. Climb the key ladder on the patron roster.', steps: [
    'Take the roster’s census first. Name holds 4 distinct values over 5 tuples — Ravi appears twice. Phone holds 4 distinct over 5: the household landline appears in both Ravi rows.',
    'So, neither name nor phone identifies. The pair {name, phone} inherits both collisions: the two Ravi tuples agree on name *and* phone at once, so the pair is not even a superkey.',
    'Now, pid holds 5 distinct of 5 and email holds 5 distinct of 5, so both singletons identify. Neither has a proper subset to drop, so both are minimal — the two candidate keys.',
    'Check the passengers. {pid, name} identifies — any set containing pid does — but dropping name leaves {pid}, which still identifies. So {pid, name} is a superkey only. The same verdict waits for {email, phone} and for the full four-attribute set.',
    'Hence the ladder on five tuples: superkeys in abundance, candidates exactly two — {pid} and {email} — with the club choosing {pid} as primary and keeping {email} as the alternate.',
  ], answer: 'Candidate keys {pid} and {email}; primary key {pid}; alternate key {email}; {pid, name} a superkey with a passenger — and {name, phone} not a superkey at all.' },
  { kind: 'para', text: 'Pause on what the climb exposed. The three zones it revealed are the whole craft in miniature, and the exercise set will ask you to draw them. Zone one: sets that cannot identify. They fail the first gate outright — name, phone, and even the pair {name, phone}. Zone two: sets that identify only by carrying a passenger. They pass the first gate and fail the second, as {pid, name} does. Zone three: the lean few. They identify, and nothing inside them is spare. The candidate keys are the lean sets. And the word *candidate* is honest about what remains even after the census is done: choosing. Before that choice, one warning is owed. The census hides a seductive shortcut that has misled many a designer.' },
  { kind: 'callout', tone: 'warn', title: 'The today’s-data trap', text: 'A census on one instance can only *suggest* candidates. It cannot confirm them. A column that holds five distinct values today may repeat the day after tomorrow. A key declared on it then breaks the whole database’s pointing discipline at a stroke. Declaring a key is a promise about every future instance. The designer must believe that something in the enterprise itself guarantees the uniqueness. The club’s sign-up procedure is exactly that kind of guarantee: it never issues one membership number twice. The census finds candidates. The enterprise’s own rules decide which candidates can honestly be promised.' },
  { kind: 'callout', tone: 'exam', title: 'How this ground is examined — the first instalment', text: 'GATE CSE Section 9 and UGC NET Unit 4 both keep a standing question on the small-relation key. The setup never changes: a five-row table, a repeated value planted in one column, and the ask — which of the following is a candidate key? The planted repeat kills one option. The passenger set ({pid, name}-shaped) kills another. The near-miss column kills a third. The census habit you have just practised — distinct values over tuples, then the subset check — answers the question inside a minute. The full trap set waits in this lesson’s close.' },
  { kind: 'terms', items: [
    { term: 'superkey', def: 'a set of attributes on which no two distinct tuples of the relation ever agree — any set that can tell the rows apart, padding allowed. On the patron roster: {pid}, {email}, {pid, name}, {email, phone} and every superset of the first two.' },
    { term: 'candidate key', def: 'a superkey with nothing spare — no proper subset of it is still a superkey. The minimal identifiers. The patron roster has exactly two: {pid} and {email}.' },
    { term: 'primary key', def: 'the candidate key the designer declares as the principal identifier — the name your class lines up by. On the patron roster it is {pid}, the attribute the schema underlines.' },
    { term: 'alternate key', def: 'a candidate key not chosen as primary — the runner-up kept on the bench. The roster’s {email}, identifying in reserve.' },
    { term: 'extraneous attribute', def: 'an attribute carried inside a superkey without doing any identifying — a passenger. Name inside {pid, name} is the roster’s passenger, and the candidate rung refuses it.' },
  ] },
  { kind: 'para', text: 'One column sufficed for the patron roster — twice over, in fact, which is what made its ladder climb so tidy. But the club’s week holds a relation where no single column can identify anything at all. Picture your classroom seat. “Row 3, seat 2” names it, and neither word alone does. Keys can be built from two attributes at once. The evening screening schedule is that relation. Its grid — two halls against two hours, one hit film spreading across the cells — prices the **composite key** (a key made of two or more columns, spoken together).' },
]

// ---------------------------------------------------------------------------
// seat 24 part part-db24-b.ts
// ---------------------------------------------------------------------------

// part-db24-b.ts — CS RUN 44, seat 2.4 'The Identification Craft: Superkeys to Foreign Keys'.
// Middle third: the composite key on the screening grid (Illustration 2, the minimality
// derivation and the key-minimality algorithm), then the foreign key — loan.mid →
// member.mid, the referential census and the m9 refusal. Builder db24CompositeSvg
// (registry: the screening roster as a hall × hour grid with the 4 key pairs).

export function db24CompositeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const hours = ['18:00', '21:00']
  const halls = ['Aurora', 'Beta']
  const films = [['Sahib', 'Sahib'], ['Sahib', 'Ravan']]
  const cell = (x: number, y: number, film: string, pair: string): string =>
    `<rect x="${x}" y="${y}" width="150" height="110" rx="6" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${x + 75}" y="${y + 52}" text-anchor="middle" font-family="${font}" font-size="14" fill="#1e293b">${film}</text>` +
    `<text x="${x + 75}" y="${y + 76}" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed">(${pair})</text>`
  const cells =
    cell(170, 84, films[0][0], 'Aurora, 18:00') +
    cell(320, 84, films[0][1], 'Aurora, 21:00') +
    cell(170, 194, films[1][0], 'Beta, 18:00') +
    cell(320, 194, films[1][1], 'Beta, 21:00')
  const colHeads = hours
    .map((h, i) => `<text x="${170 + i * 150 + 75}" y="74" text-anchor="middle" font-family="${font}" font-size="13" fill="#334155">${h}</text>`)
    .join('')
  const rowLabels = halls
    .map((h, i) => `<text x="162" y="${84 + i * 110 + 59}" text-anchor="end" font-family="${font}" font-size="13" fill="#334155">${h}</text>`)
    .join('')
  const panel = (y: number, title: string, line: string): string =>
    `<rect x="490" y="${y}" width="254" height="56" rx="6" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="502" y="${y + 22}" font-family="${font}" font-size="13" fill="#1e293b">${title}</text>` +
    `<text x="502" y="${y + 42}" font-family="${font}" font-size="12" fill="#64748b">${line}</text>` +
    `<text x="732" y="${y + 22}" text-anchor="end" font-family="${font}" font-size="12" fill="#dc2626">repeats</text>`
  return (
    `<svg viewBox="0 0 760 348" role="img" aria-label="The screening grid: halls Aurora and Beta against hours 18:00 and 21:00 as a two-by-two grid, one screening per cell — Sahib at Aurora 18:00, Sahib at Aurora 21:00, Sahib at Beta 18:00, Ravan at Beta 21:00, each cell tagged with its hall-hour key pair. The census panels beside it show hall alone, hour alone and film alone each repeating at 2 distinct of 4, while the pair hall-hour holds 4 distinct pairs of 4 tuples — the composite key.">` +
    `<text x="380" y="36" text-anchor="middle" font-family="${font}" font-size="13" fill="#1e293b">the screening grid — 2 halls × 2 hours — one screening per cell</text>` +
    colHeads +
    cells +
    rowLabels +
    `<text x="320" y="330" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">no single column identifies — the craft must build a pair</text>` +
    panel(40, 'hall alone', 'Aurora ×2 · Beta ×2 — 2 distinct of 4') +
    panel(108, 'hour alone', '18:00 ×2 · 21:00 ×2 — 2 distinct of 4') +
    panel(176, 'film alone', 'Sahib ×3 · Ravan ×1 — 2 distinct of 4') +
    `<rect x="490" y="244" width="254" height="92" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<text x="502" y="266" font-family="${font}" font-size="13" fill="#7c3aed">{hall, hour}</text>` +
    `<text x="502" y="288" font-family="${font}" font-size="12" fill="#334155">(Aurora, 18:00) · (Aurora, 21:00)</text>` +
    `<text x="502" y="306" font-family="${font}" font-size="12" fill="#334155">(Beta, 18:00) · (Beta, 21:00)</text>` +
    `<text x="502" y="326" font-family="${font}" font-size="12" fill="#059669">4 distinct of 4 — the composite key</text>` +
    `</svg>`
  )
}

export const blocks24b: Block[] = [
  { kind: 'heading', text: 'The Composite Key: One Hall at One Hour' },
  { kind: 'para', text: 'The patron roster let one column do all the identifying. That is why its ladder climb was so tidy. The club’s evening schedule is not so generous. The programme office keeps a **screening** relation — one row per scheduled show — with three attributes. **hall** is the auditorium the show runs in. **hour** is the evening slot it occupies. **film** is what is on that night. Opening week ran four screenings across two halls and two evening slots, and the hit of the season did what hits do: it spread across the grid. Sahib, the classic the whole city is quoting, plays three of the four slots. Ravan holds the one late slot left over. The relation is small enough to hold in your head. Every claim about it is one count away.' },
  { kind: 'table', caption: 'The screening roster for opening week — 4 tuples over 2 halls × 2 hours, with the hit film Sahib taking three of the four slots.', head: ['hall', 'hour', 'film'], rows: [
    ['Aurora', '18:00', 'Sahib'],
    ['Aurora', '21:00', 'Sahib'],
    ['Beta', '18:00', 'Sahib'],
    ['Beta', '21:00', 'Ravan'],
  ] },
  { kind: 'para', text: 'Run the census and watch every single column fail. The hall column holds Aurora, Aurora, Beta, Beta — two distinct values over four tuples. So hall alone cannot identify anything: “the Aurora screening” names two shows, not one. The hour column holds 18:00, 21:00, 18:00, 21:00 — two distinct of four. So “the 18:00 screening” is equally ambiguous. Even the film column repeats: Sahib three times, Ravan once, two distinct of four. So “the Sahib screening” names three shows. On this relation, no single attribute is even a superkey. The patron roster’s tidy climb — find the column that never repeats — has nothing to climb on here. The craft must move from columns to *sets* of columns.' },
  { kind: 'figure', caption: 'The screening grid. Left: the 2 × 2 grid of halls against hours, one screening per cell, each cell tagged with its {hall, hour} key pair. Right: the column census — hall alone, hour alone and film alone each repeat (2 distinct of 4), while the pair {hall, hour} holds 4 distinct pairs of 4 tuples: the composite key.', svg: db24CompositeSvg() },
  { kind: 'para', text: 'With singletons dead, the hunt moves to pairs. The craft learns its second refinement. Three two-attribute sets are available. Census them one by one, the way the engine did. The pair {hall, film} collapses to three distinct pairs over four tuples, because (Aurora, Sahib) occurs twice — the hit plays both Aurora slots. The pair {hour, film} collapses the same way, because (18:00, Sahib) occurs twice — the hit plays both halls at six o’clock. The last pair, {hall, hour}, holds all four pairs distinct: (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00). One pair per tuple, every pair different. Exactly one pair identifies, and it identifies by *being two things at once*: one hall at one hour — a key spoken the way you speak your classroom seat, row and chair together.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — composite key', text: 'A **composite key** is a candidate key consisting of two or more attributes: neither component alone identifies, together they do, and neither can be dropped without breaking the promise. In five-year-old words: a composite key is a key built like a classroom seat — “row 3, seat 2” — both parts spoken together, each useless alone. The screening relation’s key is composite — {hall, hour} — and the underline convention records it as a *distributed* underline: one stroke under hall and one under hour. The pair is one key, not two.' },
  { kind: 'para', text: 'The grid explains why, better than any list of pairs can. Two halls against two hours make four cells, and the instance fills every cell exactly once — the relation and the grid share a shape. The pair {hall, hour} is a cell’s coordinates. One hall at one hour names exactly one cell, and the full grid promises exactly one screening per cell. Neither coordinate alone can do it. Each row of the grid holds two screenings; each column holds two screenings too. The hall coordinate repeats down its row. The hour coordinate repeats across its column. A composite key is always some version of this picture: a set of coordinates that, taken together, pin exactly one cell of a crowded board.' },
  { kind: 'derivation', title: 'Why {hall, hour} is minimal — the two-gate walk', statement: 'The pair {hall, hour} passes both gates of the key craft — identification, then minimality — and each gate closes as a count.', steps: [
    { label: 'Gate 1 — identification', formula: '\\lvert\\pi_{hall,\\ hour}(\\text{screening})\\rvert = 4', explanation: 'The projection onto hall and hour keeps all four pairs distinct — (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00). No two distinct tuples agree on the pair, so it is a superkey.' },
    { label: 'Gate 2 — drop hour', formula: '\\lvert\\pi_{hall}(\\text{screening})\\rvert = 2 < 4', explanation: 'Remove hour and hall alone holds only 2 distinct values over 4 tuples. The two Aurora tuples agree on it. The promise breaks: hall is not a superkey.' },
    { label: 'Gate 2 — drop hall', formula: '\\lvert\\pi_{hour}(\\text{screening})\\rvert = 2 < 4', explanation: 'Remove hall and hour alone is likewise 2 distinct of 4. The two 18:00 tuples agree on it, so hour is not a superkey either.' },
    { label: 'Verdict', explanation: 'No proper subset of {hall, hour} still identifies. So the pair is minimal: a candidate key — and because its parts cannot stand alone, a composite one.' },
  ], result: '{hall, hour} is a candidate key of screening — the composite key: one hall at one hour, exactly one screening.' },
  { kind: 'example', title: 'Illustration 2. Price the composite key on the screening grid.', steps: [
    'Take the four tuples as pinned: (Aurora, 18:00, Sahib), (Aurora, 21:00, Sahib), (Beta, 18:00, Sahib) and (Beta, 21:00, Ravan).',
    'So, every single column repeats. Hall is 2 distinct of 4, hour is 2 distinct of 4, film is 2 distinct of 4 (Sahib ×3, Ravan ×1). No singleton is even a superkey.',
    'Now, price the pairs. {hall, film} collapses to 3 distinct of 4 — the pair (Aurora, Sahib) occurs twice. {hour, film} collapses to 3 distinct of 4 — the pair (18:00, Sahib) occurs twice.',
    'Check the survivor. {hall, hour} holds 4 distinct pairs of 4 tuples — the four cells of a full 2 × 2 grid, one screening per cell.',
    'Hence {hall, hour} identifies and is minimal — the composite candidate key — while both other pairs fail as superkeys and all three singletons fail outright.',
  ], answer: '{hall, hour} — 4 distinct pairs of 4; the other pairs manage only 3 of 4; no single column identifies.' },
  { kind: 'para', text: 'One fallacy needs a named warning, because it costs marks every single year. The fallacy says: if two columns identify well, three identify better. So {hall, hour, film} must be the “strongest” key of all. The census says otherwise. {hall, hour, film} identifies exactly as well as {hall, hour}, because it contains it, and it pays a passenger for the privilege: the film attribute contributes nothing that the cell coordinates lacked. *Candidate* does not mean strongest. It means **leanest** — nothing extra aboard. The best key is the smallest set that still does the whole job, not the largest set that mentions the most columns. And the smallest set is discovered by dropping, never by adding.' },
  { kind: 'callout', tone: 'warn', title: 'The size fallacy', text: 'Examinations plant the fallacy deliberately. Given a relation and a list of sets, the option {hall, hour, film} is always present. It always identifies — it contains the true key. And it is always wrong for “candidate key”: it fails minimality, because {hall, hour} already identifies. The mirror trap is subtler. A set can be small and still fail. {hall} and {hour} are as small as sets get, and neither identifies. Lean is a claim about *subsets*, not about length. Check whether anything can be dropped, not whether the set looks modest.' },
  { kind: 'para', text: 'You have now run the craft twice, so write it down as a procedure — procedures are what scale. On a three-attribute relation the attribute sets number $2^{3} = 8$ — the empty set, three singletons, three pairs, the full set. Small enough to exhaust by hand, which is exactly what the engine did before certifying this chapter’s censuses. On the patron roster’s four attributes the count is $2^{4} = 16$, still countable. As relations grow, the counting grows with them. But the two gates never change: identify first, then refuse every passenger. Write the test once, honestly, and you own it for any relation you will ever meet on an examination bench.' },
  { kind: 'algorithm', title: 'The key-minimality test — is a set K a candidate key of relation r?', lines: [
    { code: 'UNIQUE(K, r):  no two distinct tuples of r agree on all of K', note: 'gate 1 — identification' },
    { code: 'if not UNIQUE(K, r):  K is not a superkey — stop here', note: 'one shared pair kills the whole set' },
    { code: 'for each attribute A in K:', note: 'gate 2 — the passenger sweep' },
    { code: '    if UNIQUE(K - {A}, r):  K is not minimal — drop A, repeat', note: 'a smaller set still identifies' },
    { code: 'if no attribute could be dropped:  K is a candidate key', note: 'minimal — the lean identifier' },
  ], note: 'Every claim the test makes is a pair of counts. First, distinct values of the set over the tuples. Then the same count for each set-minus-one. On a relation of $n$ attributes the sets number $2^{n}$ — small rosters are exhaustible by hand, and the chapter’s engine exhausts them before any prose is written.' },
  { kind: 'callout', tone: 'insight', title: 'Two gates, one habit', text: 'Identification is a count: distinct values of the set over the tuples. Minimality is a sweep of smaller counts, one for each attribute you might drop. Every key claim you will ever meet reduces to these counts, on an examination bench or in a production schema review. The verification engine that green-lit this chapter did nothing more exotic than run them exhaustively. So trust no key claim you have not counted. That includes your own. Especially your own.' },
  { kind: 'para', text: 'Both engines so far point inward: a relation identifying its own tuples by its own values. Now think of the coat hooks at a nursery school. Each hook wears a name tag. The tag promises that the coat hanging there belongs to that child. The hook cannot check the coat by itself — it points *outside* itself, at the child. The club’s world leans the same way. Every loan row names a borrower, and every borrower is supposed to be a member. Nothing in the loan relation’s own values can guarantee that. The promise points *outside* the relation, at another relation’s **primary key** (the identifier that relation lines up by). That outward promise is the last rung of the identification craft, and the section title has been holding its name all along: the foreign key.' },
  { kind: 'heading', text: 'The Foreign Key: The Promise That Points Outside' },
  { kind: 'para', text: 'The chapter’s standing pair returns, carried over from Lesson 2.1’s ground. The **member** relation holds the club’s five members — mid, name, city — with mid the membership identifier. The **loan** relation is the lending ledger: one row per outstanding loan. It carries the borrower’s mid, the film taken, its genre, and the date it is due back. Five loans stand on the ledger today. The question this section asks is not what identifies a loan. The composite craft of the previous section already answers that, and the ledger’s rows are pinned unique as pairs. The question is something sideways. What does the loan relation promise about the member relation every time one of its rows names a borrower?' },
  { kind: 'table', caption: 'The member relation — the referenced side of the club’s one foreign key.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — the referencing side: five standing loans, each naming a borrower.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Census the pointing. The ledger’s mid column holds m1, m2, m3, m3, m4 — five loan rows naming four distinct borrowers, since Cara of Pune has two films out at once. Every one of those values appears in the member relation’s mid column. m1 is Ana. m2 is Bala. m3 is Cara. m4 is Divya. The engine’s census is the one to quote: every borrower ∈ member, all five loans landed, none dangling. One member appears on no loan at all — m5, Esha of Delhi, who borrows nothing this week. Lesson 2.2’s difference census already knew that fact, and it matters here for a reason that will surface in a moment. Notice, too, that the ledger’s own columns offer no singleton key. Mid repeats. Film repeats. Genre repeats. Due repeats. The ledger identifies its rows the composite way, while this section’s question runs across the two relations instead.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — foreign key', text: 'A set of attributes $A$ of relation $r_1$ is a **foreign key** referencing relation $r_2$ when every value of $A$, in every tuple of $r_1$, must also be a value of the primary key $B$ of some tuple of $r_2$. In five-year-old words: a foreign key is a name tag on a coat hook — it promises that the thing it points at really exists. The relation $r_1$ is the **referencing relation** (the hook holding the tag); $r_2$ is the **referenced relation** (the child the tag names). On the club’s world: loan.mid is a foreign key referencing member — every loan’s borrower must exist as a member. The census above confirms all five do.' },
  { kind: 'para', text: 'Why the model bothers is worth a paragraph, because the constraint looks bureaucratic until the day it is not. A loan row naming a member who does not exist is a cheque made out to nobody. The ledger still answers “who owes this film?”. But the answer — m9, say — answers to nothing at all. Every query the algebra of Lesson 2.2 can write would quietly meet the ghost. The join of loan with member would drop the row. The ledger’s own totals would disagree with the database’s answers. The store would be lying in a way no single relation reveals. The foreign-key constraint is the model refusing the silence in advance. The database keeps the promise at the door, on every insert and every update, before the damage can spread anywhere.' },
  { kind: 'para', text: 'So watch the refusal happen. A new patron walks up. The clerk types a fresh row into the ledger — loan(m9, Vastra, thriller, 14-02) — and the database declines it. The check is one census. The row’s mid value, m9, must appear as a mid value in member. The member census is m1 through m5. m9 appears in none of them. The row would *dangle* — a reference with no target — and the foreign-key constraint refuses the insert outright. No warning. No quarantine row. No “insert anyway and sort it out later”. The constraint is a promise the database keeps, and it keeps it by refusing. The exercise set draws this panel in full — five landed references and one refused at the door.' },
  { kind: 'callout', tone: 'warn', title: 'What the refusal protects', text: 'Admit m9 and the ledger’s census — every borrower ∈ member — breaks on one row, silently. Nothing else about the row looks wrong. The natural join of Lesson 2.2 has already shown you the benign mirror. Esha, the member no loan names, drops out of the join with zero rows, and the census stays honest. A *referenced* tuple with nothing pointing at it is legal. The fatal mirror is the pointing row with nothing to point at — the dangling reference. That is the one the constraint refuses. The discipline is asymmetric by design. Members may go unborrowed. Loans may never go unmembered.' },
  { kind: 'para', text: 'That asymmetry deserves its own paragraph, because it is the shape of every foreign key you will ever declare. The constraint is one-directional. It binds the referencing relation — loan — and says nothing about the referenced one. Esha may sit in member for years without borrowing a thing, and nothing in the model objects. The ledger may not add one row that points past its relation’s census. When you meet a foreign key in a schema — drawn, declared, or examined — read its direction first. From the attribute that points, to the primary key that is pointed at. The arrow is the promise, and the promise runs one way. Getting the direction backwards is the single most common error on this ground, in designs and on examinations alike.' },
  { kind: 'para', text: 'One piece of honesty belongs here before the picture. The foreign key is the special case of a wider idea — **referential integrity** (the general promise that pointed-at values really exist) — which demands, in general, that values appearing in specified attributes of the referencing relation also appear in specified attributes of the referenced relation. The special case the foreign key adds is that the referenced attributes are exactly the referenced relation’s primary key. Our promise — loan.mid values must exist as member.mid values — is the special case, since mid is member’s primary key. One honest corner while we are here. In general, a foreign-key column may hold **NULL** — the database’s word for “empty here”. A NULL points at nothing and promises nothing, so there is nothing to check and the census lets it pass. The club’s ledger never uses that escape hatch: its mid is also part of its own key {mid, due}, and a key attribute may not be empty. Database systems today typically enforce the special case; the general one they mostly leave to the designer’s own discipline. The club’s ledger, sensibly, promises only what its system can keep.' },
  { kind: 'para', text: 'Promises this precise deserve a notation. The chapter has been writing schemas as text — member(mid, name, city) — and the conventions have been slipping in one at a time. The primary key listed first. The underline. The arrow waiting in the wings. The next section gathers all of them into the picture every design tool speaks. The picture is small enough to read at a glance: the schema diagram.' },
]

// ---------------------------------------------------------------------------
// seat 24 part part-db24-c.ts
// ---------------------------------------------------------------------------

// part-db24-c.ts — CS RUN 44, seat 2.4 'The Identification Craft: Superkeys to Foreign Keys'.
// Last third: the schema-diagram discipline (boxes, underlines, the one arrow), the
// choosing discipline and the GATE S9 lens, then the quiz (V-DB24, key [3, 1, 2, 0, 4])
// and the exercises. Builders: db24SchemaSvg (the convention plate, body figure),
// db24ForeignKeySvg (the m9 refusal panel), db24PairCensusSvg and db24ZoneSvg (solution
// figures for the exercises).

export function db24SchemaSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const box = (x: number, y: number, w: number, h: number, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<text x="${x + 12}" y="${y + 19}" font-family="${font}" font-size="14" fill="#2563eb">${title}</text>` +
    `<line x1="${x + 6}" y1="${y + 27}" x2="${x + w - 6}" y2="${y + 27}" stroke="#94a3b8" stroke-width="1"/>`
  const attr = (x: number, y: number, label: string, under: boolean): string =>
    `<text x="${x}" y="${y}" font-family="${font}" font-size="13" fill="#1e293b"${under ? ' text-decoration="underline"' : ''}>${label}</text>`
  return (
    `<svg viewBox="0 0 760 400" role="img" aria-label="The club schema diagram: four relation boxes — member, loan, patron and screening. Primary-key attributes are underlined: member mid, loan mid and due as a composite pair, patron pid, screening hall and hour as a composite pair. One violet arrow runs from loan mid, the foreign key, to member mid, the referenced primary key.">` +
    box(40, 64, 220, 100, 'member') +
    attr(54, 111, 'mid', true) +
    attr(54, 131, 'name', false) +
    attr(54, 151, 'city', false) +
    box(480, 40, 240, 122, 'loan') +
    attr(494, 87, 'mid', true) +
    `<text x="524" y="87" font-family="${font}" font-size="12" fill="#7c3aed">(fk)</text>` +
    attr(494, 107, 'film', false) +
    attr(494, 127, 'genre', false) +
    attr(494, 147, 'due', true) +
    box(40, 224, 220, 122, 'patron') +
    attr(54, 271, 'pid', true) +
    attr(54, 291, 'name', false) +
    attr(54, 311, 'email', false) +
    attr(54, 331, 'phone', false) +
    box(480, 224, 240, 100, 'screening') +
    attr(494, 271, 'hall', true) +
    attr(494, 291, 'hour', true) +
    attr(494, 311, 'film', false) +
    `<line x1="478" y1="83" x2="262" y2="107" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#db24sc-arr)"/>` +
    `<text x="370" y="82" text-anchor="middle" font-family="${font}" font-size="12" fill="#7c3aed" paint-order="stroke" stroke="#ffffff" stroke-width="3">loan.mid → member.mid</text>` +
    `<text x="150" y="180" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the referenced relation</text>` +
    `<text x="600" y="177" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the referencing relation</text>` +
    `<text x="150" y="362" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">stands alone — no relation references it</text>` +
    `<text x="600" y="340" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the composite key: hall + hour, one underline each</text>` +
    `<text x="380" y="384" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">underline = primary-key attribute · the violet arrow = the foreign key, from the referencing attribute to the referenced primary key</text>` +
    `<defs><marker id="db24sc-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker></defs>` +
    `</svg>`
  )
}

export function db24ForeignKeySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const members: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const memberRows = members
    .map((m, i) => {
      const cy = 92 + i * 24
      const sep = `<line x1="22" y1="${cy + 6}" x2="274" y2="${cy + 6}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return (
        sep +
        `<text x="26" y="${cy}" font-family="${font}" font-size="12" fill="#7c3aed" text-decoration="underline">${m[0]}</text>` +
        `<text x="66" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${m[1]}</text>` +
        `<text x="142" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${m[2]}</text>`
      )
    })
    .join('')
  const loanRows = loans
    .map((l, i) => {
      const cy = 92 + i * 24
      const sep = `<line x1="476" y1="${cy + 6}" x2="738" y2="${cy + 6}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
      return (
        sep +
        `<text x="480" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${l[0]}</text>` +
        `<text x="518" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${l[1]}</text>` +
        `<text x="582" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${l[2]}</text>` +
        `<text x="652" y="${cy}" font-family="${font}" font-size="12" fill="#1e293b">${l[3]}</text>`
      )
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 292" role="img" aria-label="The foreign-key panel. On the left, the member relation with five tuples m1 through m5 and an empty dashed slot where no m9 exists. On the right, the loan relation with its five standing rows and one attempted row m9 Vastra thriller 14-02 marked refused. Violet arrows run from each standing loan mid to the matching member mid — m1, m2, m3, m3, m4 all land — while the m9 row's red dashed arrow finds no target and the insert is refused.">` +
    `<rect x="16" y="30" width="264" height="194" rx="6" fill="#e2e8f0" fill-opacity="0.35" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M 16 54 L 16 38 Q 16 30 24 30 L 272 30 Q 280 30 280 38 L 280 54 Z" fill="#2563eb"/>` +
    `<text x="148" y="46" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">member — the referenced relation</text>` +
    `<line x1="22" y1="74" x2="274" y2="74" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="26" y="68" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="66" y="68" font-family="${font}" font-size="12" fill="#64748b">name</text>` +
    `<text x="142" y="68" font-family="${font}" font-size="12" fill="#64748b">city</text>` +
    memberRows +
    `<rect x="22" y="198" width="252" height="22" rx="4" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 3"/>` +
    `<text x="148" y="213" text-anchor="middle" font-family="${font}" font-size="12" fill="#dc2626">no m9 — no such member</text>` +
    `<rect x="470" y="30" width="274" height="194" rx="6" fill="#e2e8f0" fill-opacity="0.35" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M 470 54 L 470 38 Q 470 30 478 30 L 736 30 Q 744 30 744 38 L 744 54 Z" fill="#2563eb"/>` +
    `<text x="607" y="46" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">loan — the referencing relation</text>` +
    `<line x1="476" y1="74" x2="738" y2="74" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="480" y="68" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="518" y="68" font-family="${font}" font-size="12" fill="#64748b">film</text>` +
    `<text x="582" y="68" font-family="${font}" font-size="12" fill="#64748b">genre</text>` +
    `<text x="652" y="68" font-family="${font}" font-size="12" fill="#64748b">due</text>` +
    loanRows +
    `<rect x="476" y="198" width="260" height="22" rx="4" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5 3"/>` +
    `<text x="484" y="213" font-family="${font}" font-size="12" fill="#dc2626">m9</text>` +
    `<text x="518" y="213" font-family="${font}" font-size="12" fill="#dc2626">Vastra</text>` +
    `<text x="582" y="213" font-family="${font}" font-size="12" fill="#dc2626">thriller</text>` +
    `<text x="652" y="213" font-family="${font}" font-size="12" fill="#dc2626">14-02</text>` +
    `<text x="730" y="213" text-anchor="end" font-family="${font}" font-size="12" fill="#dc2626">refused</text>` +
    `<line x1="468" y1="88" x2="286" y2="88" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db24fk-v)"/>` +
    `<line x1="468" y1="112" x2="286" y2="112" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db24fk-v)"/>` +
    `<line x1="468" y1="136" x2="286" y2="136" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db24fk-v)"/>` +
    `<path d="M 468 160 C 400 160 330 148 290 141" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db24fk-v)"/>` +
    `<line x1="468" y1="184" x2="286" y2="184" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#db24fk-v)"/>` +
    `<line x1="468" y1="208" x2="278" y2="208" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#db24fk-r)"/>` +
    `<text x="380" y="248" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#64748b">the standing census: every borrower ∈ member — m1, m2, m3, m3, m4 all land</text>` +
    `<text x="380" y="270" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#dc2626">the attempted row (m9, Vastra, thriller, 14-02): m9 appears in no member row — the reference dangles, the insert is refused</text>` +
    `<defs><marker id="db24fk-v" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#7c3aed"/></marker>` +
    `<marker id="db24fk-r" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#dc2626"/></marker></defs>` +
    `</svg>`
  )
}

export function db24PairCensusSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const board = (
    x: number, title: string, pairs: [string, boolean][],
    verdict: [string, string], dotted: boolean
  ): string => {
    const pairTexts = pairs
      .map((p, i) => {
        const y = 92 + i * 18
        const fill = p[1] ? '#dc2626' : '#334155'
        const dot = dotted ? `<circle cx="${x + 16}" cy="${y - 4}" r="3" fill="#059669"/>` : ''
        return dot + `<text x="${x + (dotted ? 28 : 12)}" y="${y}" font-family="${font}" font-size="12" fill="${fill}">${p[0]}</text>`
      })
      .join('')
    return (
      `<rect x="${x}" y="36" width="232" height="180" rx="6" fill="${dotted ? '#059669' : '#e2e8f0'}" fill-opacity="${dotted ? 0.06 : 0.45}" stroke="${dotted ? '#059669' : '#94a3b8'}" stroke-width="${dotted ? 1.5 : 1.2}"/>` +
      `<text x="${x + 12}" y="58" font-family="${font}" font-size="13.5" fill="#1e293b">${title}</text>` +
      pairTexts +
      `<text x="${x + 12}" y="176" font-family="${font}" font-size="12" fill="${dotted ? '#059669' : '#dc2626'}">${verdict[0]}</text>` +
      `<text x="${x + 12}" y="194" font-family="${font}" font-size="12" fill="${dotted ? '#059669' : '#dc2626'}">${verdict[1]}</text>`
    )
  }
  return (
    `<svg viewBox="0 0 760 258" role="img" aria-label="The three pair projections of the screening roster. The pair hall-film holds Aurora-Sahib twice, so 3 distinct of 4 — not a superkey. The pair hour-film holds 18:00-Sahib twice, so 3 distinct of 4 — not a superkey. Only hall-hour separates all four tuples — 4 distinct of 4, and minimal — the composite key.">` +
    board(16, '{hall, film}', [['(Aurora, Sahib)', true], ['(Aurora, Sahib)', true], ['(Beta, Sahib)', false], ['(Beta, Ravan)', false]], ['3 distinct of 4 — two tuples', 'share a pair — not a superkey'], false) +
    `<text x="236" y="101" text-anchor="end" font-family="${font}" font-size="12" fill="#dc2626">the collision</text>` +
    board(264, '{hour, film}', [['(18:00, Sahib)', true], ['(18:00, Sahib)', true], ['(21:00, Sahib)', false], ['(21:00, Ravan)', false]], ['3 distinct of 4 — two tuples', 'share a pair — not a superkey'], false) +
    `<text x="484" y="101" text-anchor="end" font-family="${font}" font-size="12" fill="#dc2626">the collision</text>` +
    board(512, '{hall, hour}', [['(Aurora, 18:00)', false], ['(Aurora, 21:00)', false], ['(Beta, 18:00)', false], ['(Beta, 21:00)', false]], ['4 distinct of 4 — a superkey,', 'and minimal — the composite key'], true) +
    `<text x="380" y="244" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">only the third projection separates all four tuples — one hall at one hour names exactly one screening</text>` +
    `</svg>`
  )
}

export function db24ZoneSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const band = (y: number, stroke: string, title: string, l1: string, l2: string): string =>
    `<rect x="260" y="${y}" width="484" height="78" rx="6" fill="${stroke}" fill-opacity="0.07" stroke="${stroke}" stroke-width="1.5"/>` +
    `<text x="276" y="${y + 22}" font-family="${font}" font-size="13" fill="${stroke}">${title}</text>` +
    `<text x="276" y="${y + 44}" font-family="${font}" font-size="12" fill="#334155">${l1}</text>` +
    `<text x="276" y="${y + 62}" font-family="${font}" font-size="12" fill="#334155">${l2}</text>`
  return (
    `<svg viewBox="0 0 760 320" role="img" aria-label="The three-zone landscape of the patron roster's attribute sets. The top band holds the sets that cannot identify — name, phone, and the pair name-plus-phone. The middle band holds the superkeys with passengers — pid-plus-name, email-plus-phone, all four attributes. The bottom band holds the two candidate keys — pid chosen as primary, email the alternate. The two left annotations mark the transitions: add pid or email, then drop every passenger.">` +
    band(30, '#dc2626', 'CANNOT IDENTIFY — two tuples agree on every column', '{name} — Ravi ×2 · {phone} — the household landline ×2', '{name, phone} — both Ravi rows agree on both columns') +
    band(130, '#2563eb', 'SUPERKEY — identifies, passengers aboard', '{pid, name} — pid alone already did the whole work', '{email, phone} · {pid, name, email, phone} — same story, more seats') +
    band(230, '#059669', 'CANDIDATE KEY — minimal, nothing droppable', '{pid} — chosen as the primary key', '{email} — the alternate key, waiting on the bench') +
    `<line x1="130" y1="112" x2="130" y2="126" stroke="#d97706" stroke-width="1.5" marker-end="url(#db24zn-arr)"/>` +
    `<text x="146" y="122" font-family="${font}" font-size="12" fill="#64748b">add pid or email — the set begins to identify</text>` +
    `<line x1="130" y1="212" x2="130" y2="226" stroke="#d97706" stroke-width="1.5" marker-end="url(#db24zn-arr)"/>` +
    `<text x="146" y="222" font-family="${font}" font-size="12" fill="#64748b">drop every passenger — the set becomes minimal</text>` +
    `<defs><marker id="db24zn-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks24c: Block[] = [
  { kind: 'heading', text: 'Schema Diagrams: Drawing the Promises' },
  { kind: 'para', text: 'A database schema is more than a list of relation names and attribute lists. It is the list *plus the promises* — which attributes identify, which point elsewhere. Text carries those promises by convention. Primary-key attributes are listed first and underlined — patron(pid, name, email, phone) leads with pid, and the underline says why. The foreign key is named in the declaration. A **schema diagram** (a box-and-arrow map of the schema) carries the same promises graphically, and the notation is small enough to learn in one look. Each relation appears as a box, the relation name at the top, the attributes listed inside. Primary-key attributes are underlined. Foreign-key constraints appear as arrows, drawn from the foreign-key attributes of the referencing relation to the primary key of the referenced relation. That is the whole grammar — boxes, underlines, arrows.' },
  { kind: 'figure', caption: 'The club’s schema diagram. Four relation boxes — member, loan, patron, screening — with primary-key attributes underlined: member’s mid; loan’s composite pair mid and due; patron’s pid; screening’s composite pair hall and hour. One arrow in the pinned world: from loan’s mid, the foreign key, to member’s primary key mid. Each box’s standing is named beneath it.', svg: db24SchemaSvg() },
  { kind: 'para', text: 'Read the plate slowly. Every mark on it is a promise you now know how to price. Member’s mid is underlined — the identifier of Lesson 2.1’s roster, and the target the arrow seeks. Loan’s mid is underlined too, but for a different reason. It is part of loan’s own composite key — the census pinned the ledger’s rows unique as pairs, a borrower and a due date, {mid, due} — and the very same attribute also wears the club’s one arrow. A column can serve its own relation’s key and another relation’s promise at once. Patron’s pid is underlined while email stands unmarked — deliberately. The alternate key is not in this diagram’s vocabulary. The underline records the *choice*, not the whole census. Screening wears the distributed underline, one stroke under hall and one under hour. Two strokes, one key — the composite craft of the previous section, drawn.' },
  { kind: 'para', text: 'One honesty belongs beside the plate, because the census earned it. Loan’s pair {mid, due} is not the ledger’s only candidate. {mid, film} passes both gates as well: five distinct pairs over five tuples, and neither column alone identifies. The designer chose {mid, due}. A borrower’s ticket on a date is how the desk speaks. And the choice is exactly that: a choice, legitimate whenever the census offers more than one lean set. The diagram records the outcome, never the argument. The argument is the census you now know how to run. One custom is worth naming while we are inside the notation: primary-key attributes are listed first wherever the schema’s prose form allows it. The underline carries the promise. The leading position is the field’s oldest courtesy — a reading aid the diagram inherits from the text.' },
  { kind: 'para', text: 'Two disclaimers keep the notation honest. First, the arrow you see is the single-headed foreign-key arrow — the widely used convention, and the one design tools draw. Some texts add a two-headed arrow for the general referential-integrity case, where the referenced attributes are not a primary key. That second mark is a notation, not a tool feature, and this book will not lean on it. Second, a schema diagram is not an entity-relationship diagram. The E-R notation of a later chapter has boxes and lines too, and a similar glance, but a different grammar entirely. It describes the enterprise *before* it becomes relations, not the relations themselves. Keep the two languages separate from day one. Examinations enjoy confusing them. So do tired designers.' },
  { kind: 'heading', text: 'Choosing Well: The Identification Discipline' },
  { kind: 'para', text: 'The ladder ends in a choice, and the choice has a discipline. The field’s rule of thumb was learned the hard way: never build a key on a value that changes. The classic warning is the postal address. An address identifies a household beautifully — right up to the day the household moves. Then the key that named the row breaks. Every foreign key pointing at that row breaks with it, in a cascade the designer never wanted. A key is a promise about identity, and identity that moves house is not identity. Whatever else a candidate offers, then, ask first: will this value still be this value in ten years? A roster keyed on address is a roster waiting to lose its own rows.' },
  { kind: 'para', text: 'The identifier question has a second act, and our own roster is its witness. In the United States, the social security number works as a person’s candidate key because it is guaranteed never to change. International enterprises, meeting residents who have none, must generate their own identifiers instead. That is precisely what the club’s pid is: an issued number, promising uniqueness because the club’s own sign-up procedure guarantees it. Generated identifiers generally keep that promise. There is one named exception. When two enterprises merge, both may have issued the same number to different people. Two film clubs merging may each arrive holding their own p1, and the identifiers must be reallocated until the promise holds again. The generated identifier is honest, but its honesty is procedural. It lasts exactly as long as the procedure that guarantees it.' },
  { kind: 'callout', tone: 'insight', title: 'A key is a constraint about the world', text: 'Here is the deep point the whole ladder was climbing toward. A key is not a fact about the data. It is a constraint about the *enterprise* being modeled. The club can promise that pid never repeats, because the club runs its own sign-up desk. It cannot honestly promise that names never repeat, because the world’s Ravis are not the club’s to command. Declaring a key is therefore an act of modelling judgment. The designer looks at a candidate and asks not “is it unique today?” but “does something in the enterprise guarantee it forever?”. The database cannot verify the world. It can only keep, mechanically and forever, the promises the designer had the right to make.' },
  { kind: 'para', text: 'This is also why the census habit and the examination habit are the same habit. GATE CSE Section 9 and UGC NET Unit 4 keep a standing trap set on exactly this ground — candidate-key identification on small relations — and the censuses of this chapter are its favourite ammunition. The five-tuple roster with a name column repeating 4 distinct of 5. The two candidate keys hiding behind one obvious column. The passenger set offered as a decoy. The 2 × 2 screening grid where only the pair identifies, three singletons and two pairs all failing. The foreign key asked in the wrong direction. The dangling insert offered as innocent bookkeeping. Every one of these traps is answered by a count — distinct values over tuples, then the subset check. Every count is one step from a printed roster. That is the entire craft, rehearsed until it is reflex.' },
  { kind: 'callout', tone: 'exam', title: 'How this seat serves the ledger', text: 'The exam ledger’s line — “ER model, relational algebra, SQL, normalization, transactions, concurrency control” — has keys as the load-bearing wall under four of its six entries. The ER model’s identifiers become keys at translation. Every SQL join you will write in Chapter 3 runs on a declared key. Normalization — a later chapter of this book — is defined entirely in terms of keys and what they determine. And the foreign key is the spine of every integrity question the transactions line asks. When Chapter 3 opens the SQL doorstep, the words PRIMARY KEY and FOREIGN KEY will already be yours. The declaration syntax will be new. The promise underneath it is this lesson, entire.' },
  { kind: 'formula', name: 'The candidate-key law (two gates in one line)', latex: 'K \\text{ is a candidate key} \\;\\iff\\; K \\text{ is a superkey} \\;\\land\\; \\forall A \\in K:\\; K \\setminus \\{A\\} \\text{ is not a superkey}', note: 'Read the conjunction as the two gates. Identification sits on the left of the “and”. Minimality sits on the right. Every key question on a small relation is this one line, counted — the census habit and the law are the same craft.' },
  { kind: 'list', marker: 'disc', items: [
    '**Superkey** — any set that identifies; padding allowed. On the patron roster: every set containing pid or email.',
    '**Candidate key** — a superkey with nothing droppable. The roster’s two: {pid} and {email}.',
    '**Primary key** — the candidate the designer declares. The roster’s {pid}, underlined in the schema.',
    '**Alternate key** — a candidate not chosen. The roster’s {email}, identifying in reserve.',
    '**Composite key** — a candidate of two or more attributes. Screening’s {hall, hour}: one hall at one hour.',
    '**Foreign key** — the outward promise. loan.mid referencing member.mid: every borrower exists, and m9 is refused.',
  ] },
  { kind: 'terms', items: [
    { term: 'composite key', def: 'a candidate key of two or more attributes — neither part identifies alone, together they do, and neither can be dropped. Like a classroom seat: row and chair, spoken together. Screening’s {hall, hour}: one hall at one hour.' },
    { term: 'foreign key', def: 'an attribute set of one relation whose every value must exist as a primary-key value of the referenced relation — a name tag promising the pointed-at thing exists. The club’s loan.mid referencing member.mid.' },
    { term: 'referencing relation', def: 'the relation that carries the foreign key and is bound by its promise — loan, in the club’s one arrow.' },
    { term: 'referenced relation', def: 'the relation the foreign key points at, whose primary key the arrows seek — member.' },
    { term: 'referential integrity', def: 'the general promise that pointed-at values really exist: values in specified attributes of the referencing relation also appear in specified attributes of the referenced relation. The foreign key is the special case where those attributes are the primary key.' },
    { term: 'schema diagram', def: 'the box-and-arrow picture of a schema: relations as boxes with attributes listed, primary keys underlined, foreign keys drawn as arrows to the referenced primary key.' },
  ] },
  { kind: 'para', text: 'The craft stands complete. Identification began as a schema’s promise — no two tuples agreeing on the key. The ladder priced the promise’s grades: superkeys in abundance, candidates lean, one primary chosen, alternates benched. The composite refinement taught coordinates: one hall at one hour, a key spread across two columns that neither could replace. The foreign key turned the promise outward. Every loan’s borrower exists. m9 is refused at the door. The discipline runs one way: members may go unborrowed, loans may never go unmembered. The choosing discipline closed the craft. Never a changing value. Prefer the issued identifier. Promise only what the enterprise itself guarantees. Lesson 2.5 turns from the model’s craft to the model’s audit — Codd’s twelve rules, the compliance census of everything this chapter built. The keys you have just learned to declare are among the first promises that audit will check.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'On the patron roster (5 tuples: p1 Ravi, p2 Meera, p3 Ravi, p4 Sahil, p5 Tara — the two Ravi rows share one landline), which statement is true?',
      options: [
        'name is a candidate key, because four of the five names are distinct.',
        '{pid, name} is a candidate key, because it identifies all five tuples.',
        'pid and email are both primary keys, since both identify all five tuples.',
        '{pid, name} is a superkey but not a candidate key, because pid alone already identifies every tuple.',
        'phone is a superkey, because the household landline appears only twice.',
      ],
      answer: 3,
      explain: 'Option 3 is right. {pid, name} identifies, but minimality fails: its proper subset {pid} already identifies. So the set is a superkey only. Option 0 fails at the first gate — name holds 4 distinct of 5 (Ravi twice), so it does not identify at all. Option 1 fails the same minimality gate the right option names. Option 2 misreads the ladder. Pid and email are both candidate keys, but the primary key is one chosen candidate — the club chose {pid}. Option 4 inverts the census. A repeated value (the landline, 4 distinct of 5) is exactly what a superkey cannot contain.',
    },
    {
      q: 'The screening roster holds four tuples over two halls and two hours, with Sahib playing three of the four slots. Which set is a candidate key of screening?',
      options: [
        '{hall}',
        '{hall, hour}',
        '{hall, film}',
        '{hall, hour, film}',
        '{film}',
      ],
      answer: 1,
      explain: 'Option 1 is right. The four pairs (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) are all distinct — 4 distinct of 4 — and neither column alone identifies. So the pair is minimal. Options 0 and 4 fail the first gate: hall holds 2 distinct of 4, and film holds 2 distinct of 4 (Sahib ×3, Ravan ×1). Option 2 also fails the first gate: (Aurora, Sahib) occurs twice, leaving 3 distinct of 4. Option 3 identifies but carries a passenger. Drop film and {hall, hour} still identifies. So it is a superkey, never a candidate.',
    },
    {
      q: 'In what sense is a key “a property of the whole relation”?',
      options: [
        'Each tuple carries its own key value, so the key lives in the rows.',
        'The key is checked tuple by tuple, one row at a time.',
        'The key is a constraint the schema declares over every instance — no two distinct tuples may ever agree on it — not a fact about any single tuple.',
        'The key holds only for the current instance, and is re-declared whenever the data changes.',
        'The key is a property of the key column’s domain, fixed by the data type.',
      ],
      answer: 2,
      explain: 'Option 2 states the schema promise. The declaration binds the relation across every instance it will ever hold. And it takes two tuples to break a key — which is why no single tuple can vouch for one. Options 0 and 1 point the wrong way. Values sit in rows, but uniqueness is a pattern across rows, declared once on the schema. Option 3 inverts the contract. The instance changes daily, while the key declaration is made once and must survive every change. Option 4 confuses typing with promising. The domain says what values may appear; the key says they may not repeat.',
    },
    {
      q: 'The clerk attempts the insert loan(m9, Vastra, thriller, 14-02) while member holds m1–m5. What happens, and why?',
      options: [
        'The insert is refused — m9 appears as no member’s mid, so the row would dangle.',
        'The insert succeeds — Vastra is already on loan to m3, so the film is known.',
        'The insert is refused — a member may borrow only one film at a time.',
        'The insert succeeds — 14-02 is a valid due date.',
        'The insert is refused — the loan relation already holds five tuples.',
      ],
      answer: 0,
      explain: 'Option 0 is the referential census. loan.mid is a foreign key referencing member.mid, and m9 belongs to no member row (the census is m1–m5). The reference would dangle, so the constraint refuses the row. Option 1 confuses the film column with the promise. Nothing requires a loaned film to be new, and m3’s Vastra loan is irrelevant to the borrower’s existence. Option 2 invents a rule no census supports. Cara of Pune holds two loans at once (m3 appears twice on the ledger). Option 3 answers a question nobody asked — date validity is not the constraint in play. Option 4 invents a cap. Cardinalities move, and five standing loans say nothing about a sixth.',
    },
    {
      q: 'By the choosing discipline, which attribute is the WORST candidate to build a primary key on, for a roster of people?',
      options: [
        'A generated membership number, issued once and never re-used.',
        'A national identifier that is guaranteed never to change.',
        'A personal email address.',
        'A composite of stable attributes, such as hall and hour for a screening.',
        'A postal address, because it changes whenever a person moves.',
      ],
      answer: 4,
      explain: 'Option 4 is the classic warning. Keys must be built on values that never (or very rarely) change. An address fails the moment the household moves — breaking the row’s identity and every foreign key pointing at it. Options 0 and 1 are the discipline’s approved answers. Issued identifiers and guaranteed-stable national numbers are what enterprises use when names fail. Option 2 is defensible but weaker. Mailboxes change when people switch providers, so an email serves better as an alternate key. Option 3 is sound craft in a different world. Coordinates like hall and hour are stable, and they identify exactly when the grid is full.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Run the identification census on the patron roster’s phone column: how many distinct values over how many tuples, and is {phone} a superkey? Then check the pair {name, phone}.',
          solution: [
            'Take the roster’s five tuples and read the phone column: 2531-4400, 2531-4401, 2531-4400, 2531-4402, 2531-4403 — the household landline appears in both Ravi rows.',
            'So, the column holds 4 distinct values over 5 tuples; the two distinct tuples p1 and p3 agree on phone, so {phone} is not a superkey.',
            'Now, check the pair {name, phone}. The two Ravi tuples agree on name *and* phone at once, so the pair (Ravi, 2531-4400) occurs twice — 4 distinct pairs over 5 tuples.',
            'Check the identifying columns for contrast: pid and email each hold 5 distinct of 5, which is why the roster’s identifiers are exactly those two.',
            'Hence {phone} fails the first gate, and padding it with name does not begin identification — a passenger cannot repair a broken set.',
          ],
          answer: '{phone}: 4 distinct of 5 — not a superkey; {name, phone}: 4 distinct of 5 — not a superkey either.',
        },
        {
          q: 'On the screening roster, show by direct census that {hour, film} is not a superkey while {hall, hour} is a candidate key.',
          solution: [
            'Take the four tuples as pinned: (Aurora, 18:00, Sahib), (Aurora, 21:00, Sahib), (Beta, 18:00, Sahib), (Beta, 21:00, Ravan).',
            'So, project onto {hour, film}: the pairs are (18:00, Sahib), (21:00, Sahib), (18:00, Sahib), (21:00, Ravan) — (18:00, Sahib) occurs twice, leaving 3 distinct of 4.',
            'Now, two distinct tuples share that pair, so {hour, film} is not a superkey. The same collision shape kills {hall, film}, where (Aurora, Sahib) occurs twice.',
            'Check {hall, hour}: the four pairs (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) are all distinct — 4 distinct of 4 — so the pair identifies.',
            'Hence the pair passes gate 1, and gate 2 holds as well. Hall alone is 2 distinct of 4 and hour alone is 2 distinct of 4, so nothing can be dropped — a candidate key, and composite.',
          ],
          answer: '{hour, film}: 3 distinct of 4 — not a superkey. {hall, hour}: 4 distinct of 4 and minimal — the composite candidate key.',
          figures: [
            { caption: 'The three pair projections of the screening roster: {hall, film} collides at (Aurora, Sahib) ×2, {hour, film} collides at (18:00, Sahib) ×2, and only {hall, hour} separates all four tuples — 4 distinct of 4.', svg: db24PairCensusSvg() },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Classify every one of these sets for the patron roster — {name}, {pid}, {email}, {pid, name}, {pid, name, email, phone} — as not a superkey, superkey only, or candidate key; then name the primary and alternate keys the club declares.',
          solution: [
            'Take the column census first: name 4 distinct of 5 (Ravi ×2), phone 4 distinct of 5, pid 5 distinct of 5, email 5 distinct of 5.',
            'So, {name} fails gate 1 — not a superkey. {pid} and {email} each identify all five tuples. As singletons, neither has a proper subset to drop — both are candidate keys.',
            'Now, {pid, name} identifies, because any set containing pid does. But dropping name leaves {pid}, which still identifies — superkey only, with name a passenger.',
            'Check the full set {pid, name, email, phone}: it identifies by the superset inflation law, and dropping name, email or phone each still leaves pid aboard — superkey only.',
            'Hence the classification: {name} not a superkey; {pid} and {email} candidate keys; {pid, name} and the full set superkeys only — and the club declares {pid} primary with {email} alternate.',
          ],
          answer: 'Candidates {pid} and {email}; superkeys only {pid, name} and {pid, name, email, phone}; {name} not a superkey; primary {pid}, alternate {email}.',
        },
        {
          q: 'The ledger attempts the insert loan(m9, Vastra, thriller, 14-02). Walk the referential-integrity census and give the verdict; then state what would have to change in member for the row to be admissible.',
          solution: [
            'Take the foreign-key promise first: loan.mid references member.mid, so the new row’s mid value must appear as some member’s mid value.',
            'So, census member: its mid column holds exactly m1 (Ana), m2 (Bala), m3 (Cara), m4 (Divya), m5 (Esha) — five values, none of them m9.',
            'Now, check the attempted row: its borrower m9 belongs to no member tuple, so the reference would dangle — a loan no member answers.',
            'Check the standing ledger for contrast: m1, m2, m3, m3, m4 — every borrower lands, which is why the census holds today.',
            'Hence the insert is refused by the foreign-key constraint. The row becomes admissible only if member first gains an m9 tuple — the target must exist before the pointing does.',
          ],
          answer: 'Refused — m9 dangles; admissible only after member holds an m9 tuple.',
          figures: [
            { caption: 'The foreign-key panel: the five standing loans’ mids land on member rows (m1, m2, m3, m3, m4), while the attempted row (m9, Vastra, thriller, 14-02) points at an empty slot — no m9 in member — and is refused.', svg: db24ForeignKeySvg() },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Examination style (GATE S9 / UGC NET Unit 4 pattern). With member(mid, name, city) — mid the primary key — and loan(mid, film, genre, due) — {mid, due} its key, mid a foreign key referencing member — which statement is necessarily true? (A) Every member must appear in loan. (B) loan.mid may hold a value absent from member.mid. (C) Every loan.mid value must appear as a member.mid value. (D) member.mid is a foreign key referencing loan. (E) The foreign key runs from the primary key to the referencing relation.',
          solution: [
            'Take the arrow’s direction first: the foreign key lives on the referencing relation — loan — and points at the referenced primary key — member.mid.',
            'So, statement (C) is the promise verbatim: every value of loan.mid must exist as a value of member.mid. The census confirms it — m1, m2, m3, m3, m4 all land.',
            'Now, (A) inverts the direction: members may sit unborrowed — Esha (m5) holds no loan this week, and the census stays legal — because the constraint binds the pointing, not the pointed-at.',
            'Check (B): it is precisely the dangling case — an absent value is what the constraint exists to refuse, as the m9 attempt witnessed.',
            'Hence (C) is necessarily true, while (D) and (E) both misdraw the arrow: foreign keys never run from the referenced side, and never outward from a primary key.',
          ],
          answer: '(C) — every loan.mid value must appear as a member.mid value.',
        },
        {
          q: 'Sketch the three-zone landscape of the patron roster’s attribute sets — cannot identify, superkey with passengers, candidate — and place {name}, {phone}, {name, phone}, {pid, name}, {pid}, {email} in their zones, naming the transition between zones.',
          solution: [
            'Take the roster’s column census: name 4 distinct of 5, phone 4 distinct of 5, pid 5 distinct of 5, email 5 distinct of 5.',
            'So, zone 1 — cannot identify — holds {name} (Ravi ×2), {phone} (the landline ×2) and {name, phone} (both Ravi rows agree on both columns at once).',
            'Now, zone 2 — superkeys with passengers — holds {pid, name}: it identifies because pid is aboard, but name is spare, since {pid} alone already identifies all five tuples.',
            'Check zone 3 — candidate keys: {pid} and {email}, the two minimal identifiers; the club chooses {pid} as primary and benches {email} as alternate.',
            'Hence the two transitions: from zone 1 to zone 2 you must *add* an identifying column, and from zone 2 to zone 3 you must *drop* every passenger — minimality is subtraction, never addition.',
          ],
          answer: 'Zone 1: {name}, {phone}, {name, phone}. Zone 2: {pid, name}. Zone 3: {pid} and {email} — primary {pid}, alternate {email}.',
          figures: [
            { caption: 'The three-zone landscape of the patron roster’s attribute sets: the cannot-identify band, the superkey-with-passengers band, and the candidate band — with the two transitions marked: add an identifying column, then drop every passenger.', svg: db24ZoneSvg() },
          ],
        },
      ],
    },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.4 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson24: Lesson = {
  id: 'db-identification-craft',
  number: '2.4',
  title: 'The Identification Craft: Superkeys to Foreign Keys',
  concepts: [
    'identification as a schema promise: a property of the whole relation, not of any single tuple',
    'the patron roster: 5 tuples, 4 attributes, Ravi twice — the name column killed as a key (4 distinct of 5)',
    'pid and email the two candidate keys; {pid, name} a superkey only — minimality is the craft',
    'the key ladder: superkey → candidate key (minimal) → primary key (chosen) → alternate keys',
    'the composite key: screening(hall, hour, film) — 4 tuples over 2 halls × 2 hours, only {hall, hour} identifies a screening',
    'the foreign key: loan.mid → member.mid, every borrower ∈ member, the m9 dangling refusal, the schema-diagram arrow and underline conventions',
  ],
  objectives: [
    'climb the key ladder on the patron roster and name every rung',
    'kill a column as a key with the uniqueness census',
    'test minimality and price the extraneous-attribute witness',
    'read the screening grid and name the composite key',
    'draw the foreign-key arrow and refuse the dangling insert honestly',
  ],
  prerequisites: [
    'db-relations-tuples-keys',
    'db-unit-1-completion-review',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks24a, ...blocks24b, ...blocks24c],
}

// ---------------------------------------------------------------------------
// seat 25 part part-db25-a.ts
// ---------------------------------------------------------------------------

// part-db25-a.ts — seat 25, lesson 2.5 'Codd’s Twelve Rules, Audited', first third:
// the opening (why a model needs a compliance census, rule zero as the gate, the
// film-club world re-pinned), the representation block (rules 1–6) with Illustration 1,
// and the ledger builder (registry: db25RuleLedgerSvg).

export function db25RuleLedgerSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const rep: [string, string, string][] = [
    ['1', 'information', 'every value in the database — even the metadata — is a value in a table'],
    ['2', 'guaranteed access', 'table name + key + column name reaches any single value'],
    ['3', 'systematic nulls', 'one missing-value marker, one uniform logic — never a blank'],
    ['4', 'online catalog', 'the metadata is tables in the database, queried the same way'],
    ['5', 'comprehensive sublanguage', 'one language covers definition and manipulation both'],
    ['6', 'view updating', 'every theoretically updatable view is updatable by the system'],
  ]
  const ind: [string, string, string][] = [
    ['7', 'set-level manipulation', 'inserts, updates and deletes land on sets of tuples'],
    ['8', 'physical independence', 'the storage may change; the applications may not notice'],
    ['9', 'logical independence', 'the conceptual schema may change; the views hold'],
    ['10', 'integrity independence', 'constraints are declared in the language, not coded by hand'],
    ['11', 'distribution independence', 'one site or many — the applications see no difference'],
    ['12', 'nonsubversion', 'no back door around the declared constraints'],
  ]
  const row = (y: number, n: string, name: string, demand: string, color: string): string =>
    `<rect x="24" y="${y + 3}" width="22" height="20" rx="4" fill="${color}"/>` +
    `<text x="35" y="${y + 17}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">${n}</text>` +
    `<text x="58" y="${y + 13}" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">${name}</text>` +
    `<text x="58" y="${y + 28}" font-family="${font}" font-size="12" fill="#334155">${demand}</text>`
  const block = (y0: number, rows: [string, string, string][], color: string, title: string): string => {
    const head =
      `<rect x="16" y="${y0}" width="728" height="24" fill="${color}" fill-opacity="0.10"/>` +
      `<rect x="16" y="${y0}" width="4" height="24" fill="${color}"/>` +
      `<text x="30" y="${y0 + 17}" font-family="${font}" font-size="12.5" font-weight="600" fill="${color}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${title}</text>`
    const body = rows
      .map((r, i) => {
        const y = y0 + 32 + i * 34
        const sep =
          i === rows.length - 1
            ? ''
            : `<line x1="58" y1="${y + 33}" x2="744" y2="${y + 33}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`
        return row(y, r[0], r[1], r[2], color) + sep
      })
      .join('')
    return head + body
  }
  const zero =
    `<rect x="16" y="52" width="728" height="46" rx="6" fill="#7c3aed" fill-opacity="0.12" stroke="#7c3aed" stroke-width="1.5"/>` +
    `<rect x="28" y="63" width="72" height="20" rx="4" fill="#7c3aed"/>` +
    `<text x="64" y="77" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">RULE 0</text>` +
    `<text x="112" y="77" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">the gate over the count</text>` +
    `<text x="28" y="91" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">the system must manage itself through its own relational capacities — or none of rules 1–12 counts</text>`
  return (
    `<svg viewBox="0 0 760 626" role="img" aria-label="Codd’s rule ledger: rule zero as the gate band at the top — the system must manage itself through its own relational capacities, or none of rules 1 to 12 counts — then the representation block, rules 1 to 6 in blue (information, guaranteed access, systematic nulls, online catalog, comprehensive sublanguage, view updating), and below it the manipulation and independence block, rules 7 to 12 in emerald (set-level manipulation, physical independence, logical independence, integrity independence, distribution independence, nonsubversion).">` +
    `<text x="16" y="22" font-family="${font}" font-size="14" font-weight="600" fill="#1e293b">Codd’s rule ledger — the compliance census of the relational model</text>` +
    `<text x="744" y="40" text-anchor="end" font-family="${font}" font-size="12" fill="#64748b">two blocks · one gate · thirteen checks</text>` +
    zero +
    block(110, rep, '#2563eb', 'THE REPRESENTATION BLOCK — RULES 1–6 · WHAT THE DATABASE IS') +
    block(358, ind, '#059669', 'THE MANIPULATION AND INDEPENDENCE BLOCK — RULES 7–12 · HOW IT IS USED AND SHIELDED') +
    `<text x="380" y="612" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the census as pinned: twelve rules, pairwise distinct — plus rule zero, the gate</text>` +
    `</svg>`
  )
}

export const blocks25a: Block[] = [
  { kind: 'heading', text: 'Why a Model Needs a Compliance Census' },
  { kind: 'para', text: 'This lesson is the last content stop of the chapter, and it asks the oldest question the relational model has faced. When a vendor says the word *relational*, how would you check? Chapter 2 has built the model piece by piece. Lesson 2.1 fixed what a relation *is* — a set of tuples over typed domains. Lesson 2.2 proved an algebra on our own roster. Lesson 2.3 found the calculus mirror. Lesson 2.4 crafted the identification discipline, from superkeys down to foreign keys. Every one of those lessons described the model as mathematics. None of them yet answers the buyer’s question. Think of a school’s rule chart. Rules on the wall are only rules if someone can walk the corridor and score each one. A model that cannot be checked against running systems is a creed. The relational model, almost alone among data models, carries a built-in check — a numbered census you can hold against any system that claims the name.' },
  { kind: 'para', text: 'The census exists because the name became valuable. E. F. Codd defined the model in his 1970 paper — the landmark the first chapter already banked. Through the 1970s the idea won academically, while the ancestors — the hierarchical and network systems — still ran the commercial world. By the middle 1980s the tide had turned completely. *Relational* had become marketing language, stamped on products that kept their old navigational engines under a table-shaped veneer. So Codd answered in 1985, in his audit columns in the computer press. He brought the check this lesson owns: twelve rules, pairwise distinct as the engine pinned them, each one a demand a system either meets or visibly fails. Think of a game’s rulebook that lists every move a fair player must make. No claim survives a rule it cannot meet. The rules are not a feature list and not a design. They are a **compliance census** — a numbered scoring of claims, run system by system, claim by claim.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — compliance census', text: 'A **compliance census** is a numbered set of checks, derived from a model’s own promises, that can be run against any implementation claiming the model — each check passes, fails, or is honestly untested. In five-year-old words: it is the family’s house rules written out line by line, so you can walk the house and score each room, and you must say honestly when you could not test a line. Codd’s census, published in his 1985 audit columns, counts twelve rules plus one rule stated *before* the first, called rule zero because it gates the whole count.' },
  { kind: 'para', text: 'Rule zero deserves its odd number, and it is the honesty clause of the entire census. **Rule zero** says: for any system claimed to be relational, that system must manage its own database through its own relational capacities. Its metadata in tables of a catalog. Its constraints declared in its language. Its views defined by its algebra. Every house knows this rule: the parents follow the house chart first, before they score you. The self-reference is the point. A database system is a governor of data. Rule zero demands that the governor govern *itself* with the same instrument it offers everyone else. The engine pinned the consequence exactly: any system that cannot manage itself relationally cannot satisfy rules 1–12. A system whose constraints live in application code has already failed. A system whose schema sits in a private side file has failed too. The audit stops it before rule 1 is read — the census never even starts counting.' },
  { kind: 'para', text: 'Notice what rule zero does to a piece of chapter 1’s furniture. The **data dictionary** — the directory of everything the database stores — was described there as the map of the store. Rule zero reprices it: the dictionary is not a side artifact. It is *tables inside the database*, queried with the same language as the data. Now notice what the whole census does to our running world. The film club of this chapter — five members, five loans, the roster every seat has pinned — becomes the audited party. Why this club? A census demands a small, fully known system to run against, and the club is exactly that. Every rule this lesson audits will be scored, honestly, against member and loan.' },
  { kind: 'table', caption: 'The member relation, pinned in every seat — 5 tuples, degree 3, the mids unique. This is the key discipline the audit will lean on. Look it over once; you will score rules against these rows.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples, degree 4. The rows are unique as (mid, film) pairs, so the pair is the natural key. The 2-promise will lean on that pair, so keep it in view.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Here is the census as one picture, and the two blocks this lesson will walk. The first block — rules 1 through 6 — is the **representation block**. It polices what the database *is* — the uniformity of its values, the addressability of every one of them, the null discipline, the catalog, the language and the views. The second block — rules 7 through 12 — is the **manipulation and independence block**. It polices how the database is *used and shielded* — set-level change, the two independence shields, the home of the constraints, the distributed echo, and the back-door ban. Rule zero sits above both as the gate. Keep the ledger in view as you walk. Every paragraph that follows is one of its lines, expanded for you.' },
  { kind: 'figure', caption: 'Codd’s rule ledger on one plate. Rule zero is the violet gate band above the count. Below it sit the representation block (rules 1–6, blue) and the manipulation-and-independence block (rules 7–12, emerald), each rule numbered with its demand in one line — the census you are about to audit.', svg: db25RuleLedgerSvg() },
  { kind: 'callout', tone: 'historical', title: 'The 1985 audit columns', text: 'Codd spent the years after his 1970 paper proving the model could be made to run. All the while he watched the industry adopt its vocabulary faster than its discipline. His 1985 audit columns, published in the computer press, were the corrective: a numbered test any buyer could run, pencil in hand. The twelve rules became the standing vocabulary of relational compliance. They remain the census this book audits. The engine’s own check is recorded in the pins: twelve rules, pairwise distinct, and the rule-zero honesty that gates them.' },
  { kind: 'heading', text: 'The Representation Block: Rules 1 to 6' },
  { kind: 'para', text: 'The first six rules share one subject: the shape of the stored world. Under these rules a relational database has exactly one way of being. Every fact is a value in a cell. Every table is a set of tuples. Every guarantee is expressed in the same terms. Nothing hides in the file structure. Nothing is special-cased. Walk the six in order with me. Each generalizes something the chapter has already built. Each will be scored on the club before the section closes.' },
  { kind: 'para', text: '**Rule 1 — information.** Every value in the database, data and metadata alike, is represented in exactly one way. The way is this: a value at the intersection of a row and a column of a table. Think of the school’s mark register — every fact of yours lives in one little ruled box. No hidden representations. No second format for special facts. No values living only in the file structure itself. The club passes trivially and completely. Member holds 5 tuples over 3 attributes. Loan holds 5 tuples over 4. Every one of those values — the mids, the names, the cities, the films, the genres, the due dates — is an atomic value in a cell. The rule’s real teeth are on the metadata side, which is why it pairs with rule 4. When the schema itself is stored, it too must be table values — not a compiler artifact, not a diagram kept in a drawer.' },
  { kind: 'para', text: '**Rule 2 — guaranteed access.** Every atomic value must be logically addressable by a three-part address. The three parts: the table name, the key of the tuple, and the column name. This is the identification craft of seat 2.4, repriced as a promise to you. The lesson calls it the **2-promise** — the promise that two parts do the work. The key promises that one value names the tuple. The column name promises that one name picks the slot. The table name merely names the world. On the club it works twice over. Member + key m4 + column city reaches Nashik. Loan + key (m3, Vastra) + column genre reaches thriller. Note what the address never contains: a physical position. Rule 2 addresses values logically. That is precisely what makes rule 8’s shield possible later — nothing above the storage may depend on where a value physically sits.' },
  { kind: 'formula', name: 'The guaranteed-access address (the 2-promise)', latex: '\\langle \\text{table},\\ \\text{key},\\ \\text{column} \\rangle\\ \\rightarrow\\ \\text{value}', note: 'Read it like an address on an envelope. The table names the world. The key names the tuple. The column names the slot. Together they reach any single value. The key half and the column half are the 2-promise; neither works alone.' },
  { kind: 'para', text: '**Rule 3 — systematic nulls.** Missing values must be supported in one systematic way: a single marker — null — with its own logic, applied uniformly wherever information is absent. The rule’s demand is discipline, not presence. Null is never a blank string. Never a zero. Never a dash typed into a field. Each of those is a *value* that would join comparisons as if it were known. A null city is not an empty city. A null due date is not the zeroth of February. Now our audit must be honest here. The club’s rosters carry no nulls at all. Every member tuple has 3 values and every loan tuple has 4 — the domain census of seat 2.1. So the rule is *untested* on this world. The audit says exactly that, rather than inventing a pass.' },
  { kind: 'callout', tone: 'warn', title: 'A blank is not a null', text: 'The standing trap, in examinations and in real schemas alike, is treating null as a formatting question. Do not fall for it. A blank, a zero, or the word *unknown* stored in a cell is a value — it compares, it joins, it groups. Null is the system’s own marker for *value absent*, with comparison logic of its own. A query for members whose city is not Pune must say what it means about the null case before it can be answered at all. Rule 3 demands the discipline be systematic precisely so that such questions always have a rule to resolve them. You get one marker, one logic, everywhere.' },
  { kind: 'para', text: '**Rule 4 — the online catalog.** The database’s description of itself — its schema, its constraints, its views — must be available inside the database, in tables, queryable with the same language as the data. Think of the school office keeping its class list in the same register the classes use. This is chapter 1’s data dictionary repriced as law. The dictionary is not documentation kept beside the store. It *is* the store, wearing its own addressability. The club’s own schema, written as catalog rows, looks exactly like data — and that is the point. The catalog below is itself a relation: 7 rows, one per attribute of the club’s two tables, with the key discipline marked in the role column. A query against it is a query like any other. That is rule zero working in miniature.' },
  { kind: 'table', caption: 'The club’s catalog — rule 4’s witness. The schema itself, stored as 7 table rows. You can address it like any data.', head: ['table', 'attribute', 'role'], rows: [
    ['member', 'mid', 'key — names the member tuple'],
    ['member', 'name', 'value'],
    ['member', 'city', 'value'],
    ['loan', 'mid', 'key part · references member'],
    ['loan', 'film', 'key part'],
    ['loan', 'genre', 'value'],
    ['loan', 'due', 'value'],
  ] },
  { kind: 'para', text: '**Rule 5 — the comprehensive sublanguage.** The system must support at least one language that is comprehensive. Comprehensive means this: the language defines the relations, manipulates them, declares their constraints, names their views and holds their authorization rules. Definition and manipulation in one voice — not a definition utility here and a query tool there. Think of a game’s rulebook that holds setup, moves and scoring in one booklet, so you never hunt for a second pamphlet. The chapter has already built the mathematics of that language, twice. The relational algebra of seat 2.2 is its procedural core — σ, Π, ⋈, ∪, −, ×, ρ and the assignment arrow. The relational calculus of seat 2.3 is its declarative mirror, in tuple and domain flavors. The completeness census tied them: every algebra expression has a calculus mirror and back. So one language can carry both registers. The industrial voice of that language is SQL. It waits behind chapter 3’s door — named here as the doorstep, never opened early.' },
  { kind: 'equation', latex: '\\text{relational algebra}\\ \\equiv\\ \\text{relational calculus}', note: 'The completeness census of seat 2.3. Every expression in either core has an exact mirror in the other. That equivalence is the license for one comprehensive sublanguage carrying both registers — the procedural and the declarative.' },
  { kind: 'para', text: '**Rule 6 — view updating.** All views that are theoretically updatable must be updatable by the system. A **view** is a named derived table — a stored question over the base relations. Think of a card on the library desk: your usual question, written down once, run again each time you ask. The club’s Pune-members view is exactly that card: σ city = Pune over member, which holds exactly {Ana, Cara}. The rule does not demand the impossible. A view is *theoretically updatable* when an insert, update or deletion against it translates unambiguously back to the base tables. The Pune view qualifies. Inserting a new Pune member through it can only mean a new member tuple with city Pune. The projection view π city over member does not qualify. It collapses the 5 tuples to 3 cities. An insert of a city through it cannot know which member to create. Rule 6 demands the system update what is unambiguous. The ambiguous cases belong to the theory of updates, not to this census.' },
  { kind: 'example', title: 'Illustration 1. Audit the film club against the representation block.', steps: [
    'Take the club exactly as pinned. Member holds 5 tuples over (mid, name, city). Loan holds 5 tuples over (mid, film, genre, due). Degrees 3 and 4. Every value atomic, every value in a cell.',
    'So, rule 1 (information) is witnessed at once: two uniform value grids, and no hidden second representation. Rule 4 (the online catalog) is witnessed the same way, because the schema above is itself stored as table rows.',
    'Now, rule 2 (guaranteed access): run the 2-promise twice. Member + key m4 + column city reaches Nashik. Loan + key (m3, Vastra) + column genre reaches thriller. Table, key, column, value — every time.',
    'Check rule 3 (systematic nulls). No null rides either roster: every member tuple has 3 values and every loan tuple 4. So the discipline is honestly untested on this world, and the audit records exactly that.',
    'Now, rules 5 and 6. The 03-02 question has been asked in both registers. The algebra and the calculus each return the same 2 loans: Sahib for m1 and Vastra for m3. And the Pune view {Ana, Cara} takes an insert unambiguously.',
    'Hence the block’s verdict. Five rules witnessed on the roster: 1, 2, 4, 5 and 6. One rule, rule 3, untested. A partial score recorded as a partial score.',
  ], answer: 'Witnessed — rules 1, 2, 4, 5 and 6; untested — rule 3, because no null rides the roster.' },
  { kind: 'para', text: 'The representation block closes with an honest score. Five of its six rules witnessed on the club’s own rows. The sixth — the null discipline — untested, because the rosters happen to be complete. That is the census behaving exactly as designed. The next block turns from what the database *is* to how it is *changed* and how it is *shielded*. There the witnesses get sharper for you: a set that refuses to be walked row by row. A dangling insert that is refused by the system itself. Two shields chapter 1 already built, now returned with audit numbers pinned to them.' },
  { kind: 'terms', items: [
    { term: 'rule zero', def: 'the gate before the count. A system claimed relational must manage its own database through its own relational capacities — catalog as tables, constraints in the language — or none of rules 1–12 counts. Like the family’s house rules: the parents follow the chart too, before they score anyone else.' },
    { term: 'compliance census', def: 'a numbered set of checks derived from a model’s own promises, runnable against any implementation that claims the model. Codd’s 1985 census: twelve rules, pairwise distinct, plus the gate. A rule chart for the whole model.' },
    { term: 'the 2-promise', def: 'rule 2’s guarantee in two halves. The key names the tuple. The column name names the slot. Together with the table name they address any single value — two parts do the work, like a shelf label that names the row and the box.' },
    { term: 'online catalog', def: 'rule 4’s demand that the metadata live as tables inside the database, queried with the same language. The school office keeps its list of classes in the same register — chapter 1’s data dictionary repriced.' },
    { term: 'comprehensive sublanguage', def: 'rule 5’s demand for one language covering definition and manipulation. The algebra and the calculus are its mathematical cores. Chapter 3’s SQL is its industrial voice — one rulebook, not two pamphlets.' },
    { term: 'view', def: 'a named derived table — a stored question over the base relations. The theoretically updatable ones must update through the system (rule 6). You ask the question once; the system keeps it on file.' },
  ] },
]

// ---------------------------------------------------------------------------
// seat 25 part part-db25-b.ts
// ---------------------------------------------------------------------------

// part-db25-b.ts — seat 25, lesson 2.5 'Codd’s Twelve Rules, Audited', middle third:
// the manipulation and independence block (rules 7–12) with Illustration 2, the full
// audit of the film club (the thirteen-row table), the witness paragraphs and the
// declared cross-references. Builder registry: db25AuditSvg.

export function db25AuditSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const frame = (y: number): string =>
    `<rect x="16" y="${y}" width="728" height="190" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>`
  const tag = (y: number, w: number, color: string, label: string): string =>
    `<rect x="28" y="${y + 12}" width="${w}" height="22" rx="4" fill="${color}"/>` +
    `<text x="${28 + w / 2}" y="${y + 27}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">${label}</text>`
  const catalog: [string, string, string][] = [
    ['member', 'mid', 'key — names the member tuple'],
    ['member', 'name', 'value'],
    ['member', 'city', 'value'],
    ['loan', 'mid', 'key part · references member'],
    ['loan', 'film', 'key part'],
    ['loan', 'genre', 'value'],
    ['loan', 'due', 'value'],
  ]
  const panelA =
    frame(40) +
    tag(40, 132, '#2563eb', 'RULE 4 · catalog') +
    `<text x="176" y="67" font-family="${font}" font-size="12" fill="#334155">the metadata is tables — the club’s own schema as data</text>` +
    `<text x="38" y="98" font-family="${font}" font-size="12" fill="#64748b">table</text>` +
    `<text x="130" y="98" font-family="${font}" font-size="12" fill="#64748b">attribute</text>` +
    `<text x="232" y="98" font-family="${font}" font-size="12" fill="#64748b">role</text>` +
    `<line x1="28" y1="104" x2="468" y2="104" stroke="#94a3b8" stroke-width="1"/>` +
    catalog
      .map((r, i) => {
        const top = 106 + i * 17
        const sep =
          i === 0 || i === catalog.length - 1
            ? ''
            : `<line x1="28" y1="${top}" x2="468" y2="${top}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.5"/>`
        return (
          sep +
          `<text x="38" y="${top + 12}" font-family="${font}" font-size="12" fill="#334155">${r[0]}</text>` +
          `<text x="130" y="${top + 12}" font-family="${font}" font-size="12" fill="#334155">${r[1]}</text>` +
          `<text x="232" y="${top + 12}" font-family="${font}" font-size="12" fill="#64748b">${r[2]}</text>`
        )
      })
      .join('') +
    `<text x="488" y="96" font-family="${font}" font-size="12" fill="#334155">the club’s schema, itself</text>` +
    `<text x="488" y="114" font-family="${font}" font-size="12" fill="#334155">a table of rows — the metadata</text>` +
    `<text x="488" y="132" font-family="${font}" font-size="12" fill="#334155">queried the same way as the data</text>` +
    `<text x="488" y="154" font-family="${font}" font-size="12" fill="#64748b">chapter 1’s dictionary, repriced</text>`
  const loans: [string, string, string, string][] = [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ]
  const panelB =
    frame(244) +
    tag(244, 132, '#7c3aed', 'RULE 2 · access') +
    `<text x="176" y="271" font-family="${font}" font-size="12" fill="#334155">the 2-promise — key and column reach any value</text>` +
    `<text x="38" y="298" font-family="${font}" font-size="12" fill="#64748b">mid</text>` +
    `<text x="92" y="298" font-family="${font}" font-size="12" fill="#64748b">film</text>` +
    `<text x="188" y="298" font-family="${font}" font-size="12" fill="#64748b">genre</text>` +
    `<text x="288" y="298" font-family="${font}" font-size="12" fill="#64748b">due</text>` +
    `<line x1="26" y1="306" x2="362" y2="306" stroke="#94a3b8" stroke-width="1"/>` +
    [0, 1, 2, 3]
      .map(i => `<line x1="26" y1="${326 + i * 20}" x2="362" y2="${326 + i * 20}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.5"/>`)
      .join('') +
    `<rect x="26" y="346" width="336" height="20" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-width="1" stroke-dasharray="4 3"/>` +
    `<rect x="182" y="346" width="58" height="20" fill="#7c3aed"/>` +
    loans
      .map((r, i) => {
        const by = 320 + i * 20
        const genre =
          i === 2
            ? `<text x="211" y="${by}" text-anchor="middle" font-family="${font}" font-size="12" fill="#ffffff">${r[2]}</text>`
            : `<text x="188" y="${by}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>`
        const halo = i === 2 ? ' paint-order="stroke" stroke="#ffffff" stroke-width="3"' : ''
        return (
          `<text x="38" y="${by}"${halo} font-family="${font}" font-size="12" fill="#334155">${r[0]}</text>` +
          `<text x="92" y="${by}"${halo} font-family="${font}" font-size="12" fill="#334155">${r[1]}</text>` +
          genre +
          `<text x="288" y="${by}"${halo} font-family="${font}" font-size="12" fill="#334155">${r[3]}</text>`
        )
      })
      .join('') +
    `<text x="380" y="320" font-family="${font}" font-size="12.5" font-weight="600" fill="#2563eb">table — loan</text>` +
    `<text x="380" y="340" font-family="${font}" font-size="12.5" font-weight="600" fill="#7c3aed">key — (m3, Vastra)</text>` +
    `<text x="380" y="360" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669">column — genre</text>` +
    `<text x="380" y="384" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">→ the value thriller</text>` +
    `<text x="380" y="404" font-family="${font}" font-size="12" fill="#64748b">the key names the tuple · the column names the slot</text>`
  const mids = ['m1 · Ana', 'm2 · Bala', 'm3 · Cara', 'm4 · Divya', 'm5 · Esha']
  const panelC =
    frame(448) +
    tag(448, 162, '#dc2626', 'RULE 10 · integrity') +
    `<text x="200" y="475" font-family="${font}" font-size="12" fill="#334155">the refusal — the constraint lives in the language</text>` +
    `<text x="28" y="504" font-family="${font}" font-size="12" fill="#64748b">the member keys that exist</text>` +
    `<rect x="24" y="510" width="112" height="96" fill="none" stroke="#94a3b8" stroke-width="1"/>` +
    mids
      .map((m, i) => `<text x="34" y="${524 + i * 19}" font-family="${font}" font-size="12" fill="#334155">${m}</text>`)
      .join('') +
    `<text x="210" y="504" font-family="${font}" font-size="12" fill="#64748b">the insert that dangles:</text>` +
    `<rect x="210" y="510" width="322" height="22" rx="4" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<text x="222" y="525" font-family="${font}" font-size="12" fill="#dc2626">INSERT INTO loan — (m9, film, genre, due)</text>` +
    `<line x1="210" y1="521" x2="166" y2="521" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#db25au-arr)"/>` +
    `<line x1="144" y1="513" x2="160" y2="529" stroke="#dc2626" stroke-width="2"/>` +
    `<line x1="160" y1="513" x2="144" y2="529" stroke="#dc2626" stroke-width="2"/>` +
    `<rect x="210" y="548" width="104" height="24" rx="4" fill="#dc2626"/>` +
    `<text x="262" y="564" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#ffffff">REFUSED</text>` +
    `<text x="330" y="564" font-family="${font}" font-size="12" fill="#334155">m9 matches no member row — the insert dangles</text>` +
    `<text x="28" y="606" font-family="${font}" font-size="12" fill="#64748b">the referential promise held over all 5 loan rows — every mid m1–m5 exists in member; m9 breaks it</text>`
  return (
    `<svg viewBox="0 0 760 676" role="img" aria-label="The film club audited against three rules: rule 4’s catalog as tables — the club’s schema for member and loan stored as catalog rows, the metadata queried like the data; rule 2’s guaranteed access — the address loan plus key (m3, Vastra) plus column genre reaching the highlighted value thriller; and rule 10’s integrity independence — the insert of a loan row carrying mid m9 refused, because it matches no member key m1 through m5.">` +
    `<text x="380" y="24" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b">the film club, audited — three witnesses from the ledger</text>` +
    panelA +
    panelB +
    panelC +
    `<text x="380" y="664" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">three of the thirteen checks — each witness drawn from the club’s own rows</text>` +
    `<defs><marker id="db25au-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#dc2626"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks25b: Block[] = [
  { kind: 'heading', text: 'The Manipulation and Independence Block: Rules 7 to 12' },
  { kind: 'para', text: 'The second block changes the question. The first six rules asked what the database is. These six ask what may be done to it, and who is protected when the world underneath it moves. Three of them — rules 7, 10 and 12 — are about the shape and the safety of change itself. The other three — rules 8, 9 and 11 — are independence shields: promises that certain kinds of change simply do not reach the applications. The chapter has already built every piece this block demands. The block is those pieces wearing their audit numbers.' },
  { kind: 'para', text: '**Rule 7 — set-level manipulation.** Insert, update and deletion must be expressible as operations on *sets* of tuples, never as mandatory row-by-row walks. Picture the tuck-shop order: you ask for the whole crate, not one carton at a time. This is the algebra’s set law, repriced as a system promise. Every operation in seat 2.2 took relations and returned relations — the closure census. The same closure must govern change. An update names a set, and the system delivers the set. When the club extends the due date of every classic loan, the change targets the set σ genre = classic over loan — 2 tuples, the two Sahib loans. No application ever holds a cursor. No application counts rows in a loop. The set law is what makes a change auditable. The set can be printed, counted and checked before and after. A million individual row-walks never can.' },
  { kind: 'para', text: '**Rule 8 — physical data independence.** Changes to physical storage — new file layouts, new indexes, rows re-clustered, pages resized — must never force changes in the applications, or anywhere above the physical level. This is chapter 1’s **physical shield** — the shield that keeps storage worries from reaching you — now with its audit number pinned to it. The three-schema ladder put the physical schema at the bottom: how the data actually lives. That story bottoms out in the file systems the Operating Systems book’s chapter 7 owns. Rule 8 is the promise that this bottom can be rebuilt — for speed, for space, for new devices — while every view and every conceptual table above it stands unchanged. The club’s ledger could move its loan rows into a different file organization tomorrow. The address member + m2 + city would still reach Delhi.' },
  { kind: 'para', text: '**Rule 9 — logical data independence.** Changes to the conceptual schema — an attribute added, a relation split, two relations merged — must leave the external views unaffected. This is chapter 1’s **logical shield** — the shield that keeps redesign worries away from the people reading the data. With rule 8 it completes the pair of independences the audits share. The engine pinned the cross-reference: rule 8 is the physical shield, rule 9 the logical one. The two shields stand at different gaps of the same ladder. Rule 9 between the views and the conceptual schema. Rule 8 between the conceptual schema and the physical. When the club adds a phone attribute to member, the Pune-members view — built on name and city — must not so much as notice. Independence, in both rules, is measured in one direction only: upward, toward the reader. Toward you.' },
  { kind: 'para', text: '**Rule 10 — integrity independence.** The constraints — the keys, the referential promises, the domain rules — must be declarable in the language, storable in the catalog, and enforceable by the system, independent of any application. The demand is about *where the constraint lives*. A promise enforced only in application code is not a property of the database. It is a habit of one program. The next program is free to forget it — and a forgotten promise is a broken one. Seat 2.4 pinned the club’s referential census: every loan mid — m1, m2, m3, m3, m4 across the 5 rows — names an existing member. And it pinned the witness: an insert carrying mid m9 dangles, and the declared constraint refuses it. That refusal is delivered by the system, not by an application’s politeness. It is rule 10 made visible, and you can watch it happen.' },
  { kind: 'callout', tone: 'warn', title: 'Where the constraint lives decides whether it is real', text: 'The audit question for rule 10 is never *does the check exist?* It is always *who delivers it?* If the answer is “each application, by hand,” then the database has no constraint. It has conventions. One forgotten check writes a dangling row. Rule 10 demands the promise live in the language and the catalog: declared once, enforced at every door, by the system itself. Not by anyone’s good manners.' },
  { kind: 'para', text: '**Rule 11 — distribution independence.** Whether the database lives at one site or is spread across many, the applications and the language must see no difference. No site names inside the queries. No relocation visible from above. This is the census’s distributed echo, and this book declares its home honestly. The full arc — fragmentation, replication, the transparency ladder — belongs to the Distributed Systems title on this same shelf. This lesson marks the cross-reference rather than duplicating it. The club’s own audit is honest about the same limit. The ledger runs at one site, so rule 11 is *untested* on our world. A census that records untested as untested is doing its job. One that scores a single-site system as passing rule 11 has stopped auditing and started advertising.' },
  { kind: 'para', text: '**Rule 12 — nonsubversion.** If the system provides a lower-level language, or any route, that can bypass the declared constraints, then the constraints are decorative. This rule closes that door. The demand is stark: there must be no pathway, anywhere in the system, that can write around the integrity the language declares. A system whose query language refuses the dangling m9 row but whose bulk-load utility accepts it has not enforced the constraint. It has engraved the constraint on the front door and left the back door open. Rule 12 is the census’s honesty about enforcement. A promise with an exception is not a promise. The m9 refusal must hold at *every* door the system has — every one, no favourites.' },
  { kind: 'para', text: 'Read the six together and the block’s shape appears. Rule 7 makes change set-shaped. Rules 8, 9 and 11 make three kinds of structural change invisible upward. Rules 10 and 12 make the declared rules the only game in town — enforced by the system, evadable by no one. What the block protects, throughout, is the reader’s world. That means you: the addresses, the views and the language of rules 1 through 6 must survive every change the second block names. That is the whole point of a census. It checks that the promises hold *together*, not one at a time.' },
  { kind: 'example', title: 'Illustration 2. Audit the film club against the manipulation and independence block.', steps: [
    'Take rule 7 first. The club’s changes land on sets. The selection σ city = Pune over member returns the set {Ana, Cara}, 2 tuples. An update to that set names the set, never a row-by-row walk.',
    'So, rules 8 and 9 next: the pinned cross-reference. Rule 8 is chapter 1’s physical shield and rule 9 its logical shield. The audits share the shields, and the club rides the same ladder chapter 1 built.',
    'Now, rule 10. The referential census held: every one of the 5 loan mids (m1, m2, m3, m3, m4) names a member row. The attempted m9 row was refused by the declared constraint, not by an application’s politeness.',
    'Check rule 11. The club runs at one site, so the distributed echo is untested here. The honest audit says untested and points to the Distributed Systems arc.',
    'Hence the block’s verdict. Rules 7, 10 and 12 witnessed on the roster. Rules 8 and 9 carried by the chapter’s own shields. Rule 11 untested. And rule 12 holds because the ledger has no second door.',
  ], answer: 'Witnessed — 7, 10 and 12; carried by chapter 1’s shields — 8 and 9; untested — 11, one site only.' },
  { kind: 'heading', text: 'The Audit on Our Own Film Club' },
  { kind: 'para', text: 'Now the census runs in full, on something small enough to check line by line. You can score every line yourself. The audit below scores all thirteen checks — rule zero and rules 1 through 12 — against the club world the chapter has pinned. Each row carries the demand in one line, the club’s own witness, and a verdict. Verdicts come in three honest grades. *Witnessed*: a roster fact shows the rule at work. *Carried*: the rule rests on a shield chapter 1 already built. *Untested*: this world is too small to exercise the rule at all. A census that cannot say untested is not an audit. It is a brochure.' },
  { kind: 'table', caption: 'The full audit: thirteen checks, one honest line each, scored against the film club’s pinned world.', head: ['Check', 'The demand in one line', 'The club’s witness', 'Verdict'], rows: [
    ['0 · the gate', 'the system manages itself through its own relational capacities', 'the club’s schema, keys and promise live in the ledger’s own language and catalog', 'passed — the gate precedes the count'],
    ['1 · information', 'every value, data and metadata alike, is a table value', 'member and loan: 5 tuples each, degrees 3 and 4, every value in a cell', 'witnessed — uniform representation'],
    ['2 · guaranteed access', 'table + key + column reaches any single value', 'loan + (m3, Vastra) + genre → thriller; member + m4 + city → Nashik', 'witnessed — the 2-promise'],
    ['3 · systematic nulls', 'one missing-value marker, uniformly handled', 'no null rides either roster', 'untested — recorded honestly'],
    ['4 · online catalog', 'the metadata is tables in the database', 'the club’s schema stored as 7 catalog rows', 'witnessed — the dictionary repriced'],
    ['5 · comprehensive sublanguage', 'one language covers definition and manipulation', 'the 03-02 question answered in both registers — 2 loans each way', 'witnessed at the core — the industrial voice is chapter 3’s door'],
    ['6 · view updating', 'theoretically updatable views update through the system', 'the Pune view {Ana, Cara} takes an insert unambiguously', 'witnessed on the simple views'],
    ['7 · set-level manipulation', 'inserts, updates and deletes land on sets', 'σ city = Pune → the set {Ana, Cara}, 2 tuples', 'witnessed — the set law'],
    ['8 · physical independence', 'the storage may change; nothing above breaks', 'chapter 1’s physical shield — the pinned cross-reference', 'carried by the shield'],
    ['9 · logical independence', 'the conceptual schema may change; the views hold', 'chapter 1’s logical shield — the audits share the shields', 'carried by the shield'],
    ['10 · integrity independence', 'constraints declared in the language, not coded by hand', 'every loan mid exists in member; the m9 row refused', 'witnessed — the refusal'],
    ['11 · distribution independence', 'one site or many, no difference above', 'the club runs at one site', 'untested — the Distributed Systems arc'],
    ['12 · nonsubversion', 'no back door around the declared constraints', 'the m9 refusal holds at every door the ledger has', 'witnessed — no second door exists'],
  ] },
  { kind: 'figure', caption: 'Three witnesses from the audit, drawn from the club’s own rows. Rule 4’s catalog as tables: the schema of member and loan stored as catalog rows, the metadata queried like the data. Rule 2’s 2-promise: the address loan + key (m3, Vastra) + column genre reaching the highlighted value thriller. Rule 10’s refusal: the dangling m9 insert, matched against the member keys m1–m5 and refused.', svg: db25AuditSvg() },
  { kind: 'para', text: 'The first witness deserves its paragraph, because it is the least expected. Rule 4’s demand — the metadata is tables — means the club’s own schema can be *selected from*. The catalog above is not documentation drawn beside the database. It is a relation inside it, with the same addressability as member and loan. The catalog row for member’s mid attribute is itself reached by table, key and column. A new attribute added to loan appears in the catalog as a new tuple — by the same set-level insert of rule 7, through the same language of rule 5. Rule zero is visible here in miniature. The system that describes itself in its own tables can be audited by its own queries. The census can be run on the very system it is auditing.' },
  { kind: 'para', text: 'The second witness is rule 2’s, and it is the census’s most practical line. The 2-promise says any value is reachable by table, key and column. The club’s two relations make the reach concrete. Member is keyed on mid, so m4 alone names Divya’s tuple. The city column of that tuple holds Nashik. Loan’s rows are unique as (mid, film) pairs, so the pair (m3, Vastra) names exactly one tuple. Its genre column holds thriller. Neither address knows anything about files, positions or page numbers. That is exactly why rule 8 can move the storage freely: the addresses were never physical in the first place. A three-part logical address is portable by construction. Rule 2 is the promise that makes rule 8 cheap to keep.' },
  { kind: 'para', text: 'The third witness is the refusal, and it carries two rules at once. The attempted insert of a loan row carrying mid m9 fails the referential promise. No member tuple carries that mid. The failure is delivered by the declared constraint, not by any application. That is rule 10 witnessed: the promise lives in the language and the catalog. And because the ledger has no other write path — no bulk utility, no lower-level door — the same refusal is rule 12 witnessed. One event, two rules. The census often works that way. Its rules are pinned pairwise distinct while its witnesses overlap. The audit table can honestly print one witness in two rows, because the witness proves two promises at once.' },
  { kind: 'para', text: 'The fourth witness is the join, and it proves rule 5 rather than merely illustrating it. Ask the question *which members hold which films*. The natural join member ⋈ loan answers it — 5 tuples, with Cara doubled across her 2 loans and Esha absent with none, exactly the drop-out witness of seat 2.2. The same question was asked in the calculus of seat 2.3 and returned the same tuples. The 03-02 question, asked in both registers, returned the same 2 loans: Sahib for m1 and Vastra for m3. Two mathematical cores, one answer, every time. That completeness is rule 5’s license to demand a single comprehensive language. Chapter 3’s SQL is that language’s industrial voice, waiting behind its door.' },
  { kind: 'para', text: 'Three cross-references close the audit, each declared rather than duplicated. Rule 11’s arc — the distributed transparency ladder — is owned by the Distributed Systems title on this shelf. The physical layer that rule 8’s shield stands over — files, allocation, indexing — is the Operating Systems book’s chapter 7 ground. And the mathematics under the whole census — the set theory of the algebra’s operations, the first-order logic of the calculus’s quantifiers — is owned by the Mathematics shelf. This chapter used both and duplicated neither. The spine keeps its own house and names its neighbours precisely. That is what a spine is for.' },
]

// ---------------------------------------------------------------------------
// seat 25 part part-db25-c.ts
// ---------------------------------------------------------------------------

// part-db25-c.ts — seat 25, lesson 2.5 'Codd’s Twelve Rules, Audited', last third:
// the independence map (rules 8 and 9 tied back to chapter 1’s ladder), the close
// (the rules as a map, not a courtroom — the GATE S9 lens), the terms, the quiz
// (V-DB25, key [4, 1, 2, 3, 0]) and the exercises. Builders: db25IndependenceMapSvg
// (body) and db25SublanguagePanelSvg (solution figure).

export function db25IndependenceMapSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const layer = (y: number, title: string, sub: string): string =>
    `<rect x="60" y="${y}" width="640" height="60" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="380" y="${y + 22}" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#1e293b">${title}</text>` +
    `<text x="380" y="${y + 42}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${sub}</text>`
  const shield = (y: number, color: string, n: string, text: string): string =>
    `<rect x="40" y="${y}" width="680" height="44" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1.5"/>` +
    `<rect x="54" y="${y + 12}" width="74" height="20" rx="4" fill="${color}"/>` +
    `<text x="91" y="${y + 26}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#ffffff">${n}</text>` +
    `<text x="142" y="${y + 26}" font-family="${font}" font-size="12.5" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${text}</text>`
  return (
    `<svg viewBox="0 0 760 388" role="img" aria-label="Rules 8 and 9 on chapter 1’s three-schema ladder: the external views at the top (the Pune-members view, Ana and Cara), rule 9’s logical data independence shield between the views and the conceptual schema (member and loan with their keys), rule 8’s physical data independence shield between the conceptual schema and the physical schema (files, indexes and pages — the Operating Systems book’s chapter 7 ground).">` +
    `<text x="380" y="22" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b">rules 8 and 9 on chapter 1’s ladder — the audits share the shields</text>` +
    layer(40, 'EXTERNAL VIEWS — what each user sees', 'the Pune-members view: {Ana · Cara} — a derived table, addressed like any other') +
    shield(110, '#7c3aed', 'RULE 9', 'logical data independence — the conceptual schema may change; the views hold') +
    layer(166, 'CONCEPTUAL SCHEMA — the relational whole', 'member(mid, name, city) · loan(mid, film, genre, due) — keys and constraints declared here') +
    shield(236, '#059669', 'RULE 8', 'physical data independence — the storage may change; nothing above breaks') +
    layer(292, 'PHYSICAL SCHEMA — how the data actually lives', 'files, indexes, pages — the Operating Systems book’s chapter 7 ground') +
    `<text x="380" y="376" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the pinned cross-reference: rule 8 = chapter 1’s physical shield · rule 9 = chapter 1’s logical shield</text>` +
    `</svg>`
  )
}

export function db25SublanguagePanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const duties: string[] = [
    'define — the relations and their domains, declared once',
    'manipulate — query, insert, update, delete, all on sets',
    'constrain — the keys and the referential promises, in the language',
    'view — named derived tables, addressed like base tables',
    'authorize — who may read or write what, in the same voice',
  ]
  const dutyLines = duties
    .map((d, i) => {
      const y = 208 + i * 20
      return `<rect x="36" y="${y - 8}" width="5" height="5" fill="#d97706"/>` + `<text x="50" y="${y}" font-family="${font}" font-size="12" fill="#334155">${d}</text>`
    })
    .join('')
  return (
    `<svg viewBox="0 0 760 376" role="img" aria-label="Rule 5’s comprehensive sublanguage panel: the relational algebra of seat 2.2 and the relational calculus of seat 2.3 feed one comprehensive sublanguage; its duties are listed — define, manipulate, constrain, view, authorize — and its industrial voice waits behind chapter 3’s door, SQL, named as the doorstep.">` +
    `<text x="380" y="22" text-anchor="middle" font-family="${font}" font-size="13.5" font-weight="600" fill="#1e293b">rule 5 — one comprehensive sublanguage, and where its industrial voice lives</text>` +
    `<rect x="24" y="46" width="212" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="130" y="68" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb">the relational algebra</text>` +
    `<text x="130" y="88" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">σ · Π · ⋈ · ∪ · − · × · ρ · ←</text>` +
    `<text x="130" y="108" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">seat 2.2 — the procedural core,</text>` +
    `<text x="130" y="124" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">proved on the club’s own rows</text>` +
    `<line x1="236" y1="98" x2="252" y2="98" stroke="#d97706" stroke-width="1.5" marker-end="url(#db25sp-arr)"/>` +
    `<rect x="254" y="46" width="252" height="104" rx="8" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="1.5"/>` +
    `<text x="380" y="70" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">ONE SUBLANGUAGE</text>` +
    `<text x="380" y="90" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">comprehensive —</text>` +
    `<text x="380" y="108" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">definition and manipulation</text>` +
    `<text x="380" y="126" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" paint-order="stroke" stroke="#ffffff" stroke-width="3">in one language</text>` +
    `<line x1="524" y1="98" x2="508" y2="98" stroke="#d97706" stroke-width="1.5" marker-end="url(#db25sp-arr)"/>` +
    `<rect x="524" y="46" width="212" height="104" rx="8" fill="#e2e8f0" stroke="#059669" stroke-width="1.5"/>` +
    `<text x="630" y="68" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#059669">the relational calculus</text>` +
    `<text x="630" y="88" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">{t | …} — the declarative mirror</text>` +
    `<text x="630" y="108" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">seat 2.3 — tuple and domain,</text>` +
    `<text x="630" y="124" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">exists and forall bind it</text>` +
    `<rect x="24" y="166" width="712" height="132" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="36" y="186" font-family="${font}" font-size="12.5" font-weight="600" fill="#1e293b">the duties the one language must cover:</text>` +
    dutyLines +
    `<line x1="380" y1="300" x2="380" y2="310" stroke="#d97706" stroke-width="1.5" marker-end="url(#db25sp-arr)"/>` +
    `<rect x="296" y="314" width="168" height="48" rx="8" fill="#d97706" fill-opacity="0.15" stroke="#d97706" stroke-width="1.8"/>` +
    `<text x="380" y="334" text-anchor="middle" font-family="${font}" font-size="13" font-weight="600" fill="#d97706">chapter 3 · SQL</text>` +
    `<text x="380" y="352" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">the industrial voice — the doorstep</text>` +
    `<text x="24" y="336" font-family="${font}" font-size="12" fill="#64748b">the core is proved in this chapter —</text>` +
    `<text x="24" y="354" font-family="${font}" font-size="12" fill="#64748b">seats 2.2 and 2.3</text>` +
    `<text x="480" y="336" font-family="${font}" font-size="12" fill="#64748b">the door is named here —</text>` +
    `<text x="480" y="354" font-family="${font}" font-size="12" fill="#64748b">opened in chapter 3</text>` +
    `<defs><marker id="db25sp-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    `</svg>`
  )
}

export const blocks25c: Block[] = [
  { kind: 'para', text: 'The audit’s deepest finding is the one the engine pinned before a word of this lesson was written. Rules 8 and 9 are not new promises at all. They are chapter 1’s two shields — physical and logical data independence — returned with audit numbers on them. The ladder that chapter built, external views over a conceptual schema over a physical schema, now carries the census at two of its gaps. The map is worth one picture before the lesson closes. Everything the audit scored as *carried* is carried exactly here. Look at the map; you already know the ladder.' },
  { kind: 'figure', caption: 'The independence map. The Pune view {Ana, Cara} at the top. The conceptual schema (member and loan, keys and constraints) in the middle. The physical files at the bottom. Rule 9’s shield between the views and the conceptual schema. Rule 8’s shield between the conceptual and the physical. The pinned cross-reference: the audits share chapter 1’s shields.', svg: db25IndependenceMapSvg() },
  { kind: 'para', text: 'Read the map from the bottom up, the way damage travels. A new index. A re-clustered file. A changed page size. These are changes in the Operating Systems book’s territory. They rise and stop at rule 8’s band: nothing above breaks. An attribute added to member. A relation split by a redesign. These are conceptual changes. They rise and stop at rule 9’s band: the Pune view still selects name and city from member, and it never knew the phone attribute existed. The club’s three-part addresses from rule 2 ride on top of both shields. That is the whole design. The address member + m2 + city works because no layer below it is allowed to leak upward. The census did not invent these protections — it numbered them. So a system can be asked about each one by name, and you can ask.' },
  { kind: 'heading', text: 'The Rules as a Map, Not a Courtroom' },
  { kind: 'para', text: 'An honest census must end honestly, so state the finding plainly. Almost no real system scores all thirteen checks. Codd knew it when he wrote the columns. The rules were written for a market of exaggerated claims. Their purpose was never to crown a perfect product. It was to give buyers, students and engineers a *map* of what the word relational should mean. Every shortcoming could then be named precisely instead of waved at. Our own audit ended the way real ones do: witnessed, carried, untested — three honest grades, no inflated ones. A system that fails rule 11 but passes rules 1 through 10 is not a fraud. It is a system with a precisely known gap. And a buyer who knows exactly what to ask next.' },
  { kind: 'para', text: 'For the working engineer, the map is a standing checklist. When a system claims relational, the census tells you exactly what to demand. Ask where the constraints live (rule 10). Whether a back door exists (rule 12). Whether the catalog is queryable (rule 4). What happens to the applications when the storage is rebuilt (rule 8). Each question is a line of the ledger. A vendor’s answer either names the rule or reveals the gap. That is the census as an *identification set*. It is the same role it plays in the examination hall, where the questions come dressed as matches.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S9 and UGC NET lens', text: 'This book’s examination ledger — GATE CSE Section 9 and UGC NET Unit 4 — names its lines as ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson serves the identification line: the twelve-rule census is a standing MCQ bank. Match the number to the demand. Which rule is distribution independence (11)? Which is the back-door ban (12)? Place a witness against its rule. A refused dangling insert is rule 10. A queryable catalog is rule 4. A set-level update is rule 7. And remember the gate. Rule zero precedes the count, and no system that cannot manage itself relationally can satisfy 1–12. The pairing questions are the pinned favourite: rule 8 with the physical shield, rule 9 with the logical.' },
  { kind: 'callout', tone: 'insight', title: 'A partial score is an honest score', text: 'The deepest habit this lesson teaches is the three-grade verdict. Real audits end with *witnessed*, *carried* or *untested*. The third grade is a finding, not an apology. The club’s census could not test rule 3 (no null rides the roster) or rule 11 (one site). Saying so is what makes the other eleven lines trustworthy. An audit that cannot record untested has a score to sell. One that can has a map to give.' },
  { kind: 'para', text: 'And with the census run, the chapter itself is complete — worth one look back at its shape. Lesson 2.1 fixed the objects: relations as sets of tuples over domains. Lesson 2.2 proved the algebra on them, operation by operation, on our own roster. Lesson 2.3 found the declarative mirror and the completeness that ties the two. Lesson 2.4 crafted the identification discipline — superkeys, candidate keys, the composite craft, the foreign-key promise. And this lesson turned all of it outward, into the compliance question the world asks of the model. The spine is set. The relational model stands as mathematics, and now as a census. The Unit 2 review consolidates the whole chapter. Chapter 3 opens the door this lesson kept naming — SQL, the industrial voice of everything above.' },
  { kind: 'terms', items: [
    { term: 'physical data independence', def: 'rule 8 — chapter 1’s physical shield. The storage may change (files, indexes, pages) while nothing above the physical level breaks. The bottom of the ladder is rebuilt; you never feel it.' },
    { term: 'logical data independence', def: 'rule 9 — chapter 1’s logical shield. The conceptual schema may change while the external views hold. The frame moves; your picture stays.' },
    { term: 'integrity independence', def: 'rule 10 — the constraints are declared in the language and held in the catalog, never re-coded in each application. Our witness: the m9 refusal, delivered by the system itself.' },
    { term: 'distribution independence', def: 'rule 11 — one site or many, the applications see no difference. The distributed echo, owned by the Distributed Systems arc. Untested on our one-site club, and honest about it.' },
    { term: 'nonsubversion', def: 'rule 12 — no route around the declared constraints. A back door makes the constraints decorative. Every door guards the promise, or no door does.' },
    { term: 'set-level manipulation', def: 'rule 7 — inserts, updates and deletes land on sets of tuples, never row by row. The algebra’s set law as a system promise. You name the set; the system delivers the set.' },
  ] },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'What does Codd’s rule zero demand of a system that claims to be relational?',
      options: [
        'That its metadata be stored in encrypted form for security.',
        'That every relation carry exactly one candidate key.',
        'That the database be spread across at least two sites.',
        'That views never be updated through the system.',
        'That the system manage its own database through its own relational capacities — or none of rules 1–12 counts.',
      ],
      answer: 4,
      explain: 'Rule zero is the gate. The system must manage itself through its own relational capacities — the catalog as tables, the constraints in the language, the views through the algebra. A system that cannot manage itself relationally cannot satisfy rules 1–12, whatever its marketing says. Option 0 fails: encryption is a security property, nowhere in the census. Rule zero is about self-management, not secrecy. Option 1 fails: candidate keys belong to the identification craft of seat 2.4, and nothing demands exactly one — the patron roster carried two, pid and email. Option 2 fails: distribution is rule 11’s territory, and even there the demand is transparency about sites, not multi-site existence. One site is perfectly legal. Option 3 fails: rule 6 asks the opposite — the theoretically updatable views must be updatable through the system.' },
    { q: 'Under rule 2, which address reaches the genre of Cara’s Vastra loan in the film club?',
      options: [
        'The relation loan by itself — naming the table is enough.',
        'Table loan, plus the key (m3, Vastra), plus the column name genre.',
        'Table member, plus the key (m3, Pune), plus the column name genre.',
        'The physical position of the row — row 3 of the loan file.',
        'The value thriller itself — a value addresses itself.',
      ],
      answer: 1,
      explain: 'Rule 2’s guarantee is the 2-promise riding a three-part address. The table name names the world. The key names the tuple. The column name names the slot — loan + (m3, Vastra) + genre → thriller. Option 0 fails: the table alone names a whole set of tuples, not one value. Option 2 fails twice: member holds no genre column at all, and Pune is Cara’s city value, not a key of either relation. Option 3 fails: rule 2 promises a logical address, never a physical position — physical placement is exactly what rule 8’s shield keeps out of sight. Option 4 fails because it is circular. To find thriller by its value you must already have found the cell. The address must work from names and keys, not from the answer.' },
    { q: 'The club’s ledger refuses the insert of a loan row carrying mid m9, because no member row carries that mid. Which rule does this refusal witness, and where does the rule say the constraint lives?',
      options: [
        'Rule 3 — the m9 should have been written as a blank.',
        'Rule 7 — the insert should have been applied to a set.',
        'Rule 10 — integrity independence: the constraint is declared in the language, not hand-coded in the applications.',
        'Rule 11 — the refusal depends on which site holds the member relation.',
        'Rule 1 — a value like m9 may not sit in a table cell.',
      ],
      answer: 2,
      explain: 'The refusal is the referential promise enforcing itself. Every loan mid must exist in member — the census held over all 5 loan rows — and the m9 row dangles, so the declared constraint refuses it. That is rule 10 in action. The constraint lives in the language and the catalog, enforced by the system, never re-coded in each application. Option 0 fails: null is the missing-value marker, and writing a blank where a reference belongs is precisely the disease rule 3 forbids, not a cure. Option 1 fails: rule 7 governs the shape of change — sets, not row-by-row walks — and this insert was refused, not mis-shaped. Option 3 fails: rule 11 asks that site placement be invisible above; this refusal is about reference, not location. Option 4 fails: m9 is a perfectly legal atomic value for a cell. Representation is not the breach; the dangling reference is.' },
    { q: 'Chapter 1 built two shields into its three-schema ladder. How do rules 8 and 9 map onto them — the pinned cross-reference?',
      options: [
        'Rule 8 is the logical shield; rule 9 is the physical shield.',
        'Both rules 8 and 9 are the physical shield, stated twice for emphasis.',
        'Rule 8 is the view-updating shield; rule 9 is the catalog shield.',
        'Rule 8 is the physical shield — storage may change while nothing above breaks; rule 9 is the logical shield — the conceptual schema may change while the views hold.',
        'Rules 8 and 9 belong to the representation block with rules 1–6.',
      ],
      answer: 3,
      explain: 'The audits share the shields. Rule 8 is chapter 1’s physical data independence: changes to files, indexes and page layouts — the Operating Systems book’s chapter 7 ground — never break the conceptual level. Rule 9 is the logical shield: changes to the conceptual schema never break the external views. The engine pinned exactly this cross-reference. Option 0 swaps the two rungs of the ladder. Option 1 fails: the two rules name two different ladder gaps, not one gap twice. Option 2 fails: view updating is rule 6 and the catalog is rule 4 — neither is an independence shield. Option 4 fails: rules 8 and 9 head the manipulation-and-independence block, rules 7–12. The representation block is rules 1–6.' },
    { q: 'A vendor’s club-sized system enforces its referential promise in the query language, but ships a bulk-load utility that writes loan rows with the constraint switched off. Which rule does the utility break, and why?',
      options: [
        'Rule 12 — nonsubversion: a route around the declared constraints makes them decorative.',
        'Rule 5 — the utility should have been written in the comprehensive sublanguage.',
        'Rule 2 — the utility reaches values without the three-part address.',
        'Rule 6 — the utility bypasses the views.',
        'Rule 4 — the utility forgets to update the online catalog.',
      ],
      answer: 0,
      explain: 'Rule 12, nonsubversion. If the system offers any route — a lower-level language, a bulk utility, a back door — that can evade the constraints declared in the language, then the constraints guard nothing. The m9-style dangling row can always arrive by the unguarded door. Option 1 fails: rule 5 demands that one comprehensive language exist and cover definition and manipulation. The problem is not which language the utility speaks, but that it silences the constraint. Option 2 fails: guaranteed access is about addressing values, not about permission to write. Option 3 fails: views are derived tables, and writing base relations without going through a view is normal, not a breach. Option 4 fails: the catalog is metadata, and rule 4 does not demand that every writer update it by hand. The breach here is the bypassed constraint, not a stale catalog.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Sort each demand to its rule number, using the ledger’s two blocks as the map: (a) every value — even the metadata — is a table value; (b) inserts, updates and deletes land on sets of tuples; (c) the storage may change while nothing above breaks; (d) the metadata is tables in the database; (e) no back door exists around the declared constraints; (f) one missing-value marker, uniformly handled.',
        solution: [
          'Take the two blocks as the sorting frame. Rules 1–6 police what the database IS — the representation block. Rules 7–12 police how it is USED and SHIELDED — the manipulation-and-independence block.',
          'So, the representation demands: (a) is rule 1, information, and (d) is rule 4, the online catalog. Both say what the database is. (f) is rule 3, systematic nulls, still a representation demand.',
          'Now, the second block: (b) is rule 7, set-level manipulation — how changes land. (c) is rule 8, physical independence — the first shield. (e) is rule 12, nonsubversion — the back-door ban.',
          'Check the census arithmetic. Six demands, six distinct rules — 1, 7, 8, 4, 12 and 3. The ledger’s own pin that the twelve rules are pairwise distinct keeps the sort honest.',
          'Hence the mapping: (a) 1 · (b) 7 · (c) 8 · (d) 4 · (e) 12 · (f) 3.',
        ],
        answer: '(a) 1 · (b) 7 · (c) 8 · (d) 4 · (e) 12 · (f) 3.' },
      { q: 'Walk the 2-promise to three values of the club world, giving the full three-part address each time: (i) Bala’s city; (ii) the genre of the loan row (m3, Vastra); (iii) the due date of the loan row (m4, Sahib).',
        solution: [
          'Take the address shape from rule 2: table name + key + column name. The key names the tuple. The column names the slot. The table names the world.',
          'So, (i) Bala’s city: the table is member, the key is m2. The mid names Bala’s tuple — the key discipline of seat 2.1. The column is city. The address member + m2 + city reaches Delhi.',
          'Now, (ii) the loan rows are unique as (mid, film) pairs, so the pair is the natural key of loan. The address loan + (m3, Vastra) + genre reaches thriller.',
          'Check (iii) the same way. Loan + (m4, Sahib) + due reaches 12-02 — the second classic loan of the roster.',
          'Hence the three addresses: member + m2 + city → Delhi · loan + (m3, Vastra) + genre → thriller · loan + (m4, Sahib) + due → 12-02 — every value reachable by name, key and column, never by physical position.',
        ],
        answer: 'member + m2 + city → Delhi · loan + (m3, Vastra) + genre → thriller · loan + (m4, Sahib) + due → 12-02.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Rule 5 demands one comprehensive sublanguage. (a) List the duties the one language must cover. (b) Name the two mathematical cores this chapter already owns for it, and the equivalence that ties them. (c) Ask the 03-02 question in both registers and give the answer both ways.',
        solution: [
          'Take the census of duties from rule 5. The one language must define (the relations and their domains, declared once), manipulate (query, insert, update, delete — on sets), constrain (the keys and the referential promises), name views (derived tables addressed like base tables) and authorize (who may read or write what). Definition and manipulation in one voice.',
          'So, the two cores are the relational algebra of seat 2.2 — σ, Π, ⋈, ∪, −, ×, ρ and the assignment arrow — and the relational calculus of seat 2.3, in tuple and domain flavors. The completeness census ties them: every algebra expression has a calculus mirror and back.',
          'Now, ask the 03-02 question procedurally: select from loan the rows with due = 03-02. The set is 2 loans: Sahib for m1 and Vastra for m3. The calculus asks the same by binding whole tuples or shared attributes.',
          'Check both registers agree. 2 loans due 03-02: Sahib (m1) and Vastra (m3). The equivalence is exactly rule 5’s mathematical license for a single language.',
          'Hence one language can carry both registers, because the two cores are provably the same power. The industrial voice of that language is chapter 3’s SQL, named here as the doorstep and not opened early.',
        ],
        answer: 'Duties — define, manipulate, constrain, view, authorize; cores — the algebra (seat 2.2) and the calculus (seat 2.3), tied by completeness; the 03-02 question returns Sahib (m1) and Vastra (m3) — 2 loans — in both registers.',
        figures: [
          { caption: 'Rule 5’s one-language census: the algebra (seat 2.2) and the calculus (seat 2.3) feeding one comprehensive sublanguage, its five duties listed beneath, and the door marked — chapter 3’s SQL, the industrial voice, named but not opened.', svg: db25SublanguagePanelSvg() },
        ] },
      { q: 'The club reorganizes twice. (i) The loan table’s rows are physically re-clustered by film, and a new index is built — which rule shields the applications, and at which gap of chapter 1’s ladder? (ii) A phone attribute is added to member — which rule shields the Pune-members view? (iii) State the pinned cross-reference that makes the two rules chapter 1’s shields.',
        solution: [
          'Take change (i). Re-clustering rows and adding an index are changes to how the data physically lives — files, indexes, pages, the Operating Systems book’s chapter 7 ground. They touch nothing logical.',
          'So, the shield for (i) is rule 8, physical data independence. It stands at the gap between the conceptual schema and the physical schema. The storage changes; nothing above breaks.',
          'Now, change (ii). Adding an attribute to member is a conceptual change — the frame itself moves. The Pune-members view, built on name and city, still holds. The shield is rule 9, logical data independence, at the gap between the external views and the conceptual schema.',
          'Check the pinned cross-reference. Rule 8 is chapter 1’s physical shield and rule 9 its logical shield. The audits share the shields. The ladder is the same ladder, now carrying two rule numbers.',
          'Hence (i) rule 8 at the conceptual–physical gap; (ii) rule 9 at the views–conceptual gap; (iii) the audits share chapter 1’s two shields.',
        ],
        answer: '(i) Rule 8 — the physical shield, at the conceptual–physical gap. (ii) Rule 9 — the logical shield, at the views–conceptual gap. (iii) The pinned cross-reference: the audits share chapter 1’s shields.',
        figures: [
          { caption: 'Rules 8 and 9 on chapter 1’s ladder. The Pune view {Ana, Cara} at the top. The conceptual schema (member and loan with their keys) in the middle. The physical files at the bottom — rule 9’s shield between views and conceptual, rule 8’s between conceptual and physical.', svg: db25IndependenceMapSvg() },
        ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Score the club world against the full census — rule zero and rules 1 through 12, one honest line each — naming the witness where the verdict is a pass and the honest reason where it is not.',
        solution: [
          'Take the gate first: rule zero. The club’s schema, keys and referential promise live in the ledger’s own language and catalog. The gate passes, and the count may begin.',
          'So, the representation block. Rule 1 passed (member and loan — 5 tuples each, degrees 3 and 4, every value in a cell). Rule 2 passed (the 2-promise: loan + (m3, Vastra) + genre → thriller). Rule 3 untested (no null rides either roster — recorded honestly). Rule 4 passed (the schema as 7 catalog rows). Rule 5 passed at the core (the 03-02 question in both registers — 2 loans). Rule 6 passed on the simple views (the Pune view {Ana, Cara} takes an insert unambiguously).',
          'Now, the manipulation-and-independence block. Rule 7 passed (σ city = Pune returns the set {Ana, Cara} — 2 tuples). Rules 8 and 9 carried by chapter 1’s shields. Rule 10 passed (every loan mid exists in member; the m9 row refused). Rule 11 untested (the club runs at one site — the distributed echo belongs to the Distributed Systems arc). Rule 12 passed (no second door exists around the ledger’s constraints).',
          'Check the ledger’s own census as you go. Twelve rules, pairwise distinct, plus the gate — 13 checks. Every verdict above names a witness or an honest reason, never a guess.',
          'Hence the full score: the gate passes; rules 1, 2, 4, 5, 6, 7, 10 and 12 witnessed; rules 8 and 9 carried by the chapter’s shields; rules 3 and 11 untested on this world — a partial score recorded as a partial score, which is the census working as designed.',
        ],
        answer: 'Gate passed; witnessed — 1, 2, 4, 5, 6, 7, 10, 12; carried by chapter 1’s shields — 8, 9; untested — 3 (no nulls on the roster) and 11 (one site).',
        figures: [
          { caption: 'The full ledger the score walks across: rule zero as the gate band, the representation block (rules 1–6, blue) and the manipulation-and-independence block (rules 7–12, emerald), each rule numbered with its demand in one line.', svg: db25RuleLedgerSvg() },
        ] },
      { q: 'A colleague’s club-sized system enforces the referential promise — every loan mid must exist in member — only inside its lending application: each application re-codes the check by hand, and a bulk-load utility skips it entirely. (a) Which rules fail, and why does rule zero fail first? (b) Walk the m9 insert through this system. (c) What does our ledger’s refusal prove that the colleague’s system cannot?',
        solution: [
          'Take the promise’s home. In our ledger the constraint is declared in the language and held in the catalog — rule 10. In the colleague’s system it lives in application code, so rule 10 fails at once.',
          'So, rule zero fails first and deepest. A system that cannot manage itself through its own relational capacities — its constraints outside its own language — cannot satisfy rules 1–12. The census never starts counting.',
          'Now, walk the m9 insert. The lending application that remembered the check would refuse the row. But any application that forgot, and the bulk utility that never had the check, writes (m9, film, genre, due) straight into loan. The row dangles, and no component of the system objects.',
          'Check rule 12 against the utility. The bulk-load route is exactly the back door — a pathway that evades the declared constraints. Even the applications’ own checks are decorative, because the dangling row can always arrive by the unguarded door.',
          'Hence our ledger’s refusal proves what the colleague’s cannot. A constraint enforced by the system, at every door — rule 10’s declaration, rule 12’s closure, standing on rule zero’s gate.',
        ],
        answer: 'Rule zero fails first (self-management outside the relational capacities); rule 10 fails (constraints in the applications, not the language); rule 12 fails (the bulk utility is the back door); the m9 row dangles in the colleague’s system and is refused in ours — at every door.' },
    ] },
  ] },
]

// ---------------------------------------------------------------------------
// Lesson 2.5 export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson25: Lesson = {
  id: 'db-codd-twelve-rules',
  number: '2.5',
  title: 'Codd’s Twelve Rules, Audited',
  concepts: [
    'rule zero first: a system that cannot manage itself relationally cannot satisfy 1-12',
    'the representation block (rules 1-6): information, guaranteed access, systematic nulls, the online catalog, the comprehensive sublanguage, view updating',
    'the manipulation + independence block (rules 7-12): set-level manipulation, physical and logical independence, integrity independence, distribution independence, nonsubversion',
    'the audit on our own film club: the catalog as tables, the 2-promise (key + column), the m9 refusal as rule 10’s witness, the join as rule 5’s proof',
    'the cross-references declared: Distributed Systems owns rule 11’s arc, the OS book’s ch.7 file systems own the layer rule 8 insulates',
    'the rules as a map, not a courtroom — most real systems score partial, honestly',
  ],
  objectives: [
    'recite the twelve rules, with rule zero gating them first',
    'audit the film club against the representation block rule by rule',
    'tie rules 8 and 9 back to chapter 1’s two independences',
    'price the m9 refusal as rule 10’s witness and the join as rule 5’s proof',
    'grade a real system honestly against the census — witnessed, carried, untested',
  ],
  prerequisites: [
    'db-identification-craft',
    'db-three-schema-data-independence',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks25a, ...blocks25b, ...blocks25c],
}

// ---------------------------------------------------------------------------
// seat 2R part part-db2R-a.ts
// ---------------------------------------------------------------------------

// part-db2R-a.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', first third:
// every SVG builder the lesson uses (concept map, week ladder, doorstep,
// projectionist cousin panel, dependency graph — DLD slate palette, pure computed
// strings), then the unit census recalled seat by seat and the concept map
// walked edge by edge.

export function db2RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const boxW = 150
  const boxH = 132
  const boxY = 100
  const stations = [
    { x: 25, tag: 'seat 2.1', t1: 'The tables', t2: '', lines: ['member 5×3 · loan 5×4', 'the domain discipline', 'keys: the first pass'] },
    { x: 197, tag: 'seat 2.1', t1: 'The set law', t2: '', lines: ['a relation is a set', 'no duplicate tuples', 'mids unique · π dedups'] },
    { x: 369, tag: 'seat 2.2', t1: 'The operations', t2: '', lines: ['σ 2-and-2 · π 5→3', '∪ 4 · − {m5} · × 25', '⋈ 5 · closure · ρ · ←'] },
    { x: 541, tag: 'seat 2.3', t1: 'The declarative', t2: 'mirror', lines: ['tuple walk: 2 loans', 'domain walk: 2 films', 'completeness'] },
    { x: 713, tag: 'seat 2.4', t1: 'The identification', t2: 'promise', lines: ['Ravi twice kills name', 'pid · email the keys', '{hall, hour} composite'] },
    { x: 885, tag: 'seat 2.5', t1: 'The audit', t2: '', lines: ['rule zero + 12 rules', '1-6 representation', '7-12 manipulation'] },
  ]
  const stationSvg = stations
    .map((s) => {
      const titleY = s.t2 ? boxY + 46 : boxY + 52
      return (
        `<g><rect x="${s.x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
        `<text x="${s.x + boxW / 2}" y="${boxY + 22}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${s.tag}</text>` +
        `<text x="${s.x + boxW / 2}" y="${titleY}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${s.t1}</text>` +
        (s.t2 ? `<text x="${s.x + boxW / 2}" y="${boxY + 63}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${s.t2}</text>` : '') +
        s.lines
          .map((l, i) => `<text x="${s.x + boxW / 2}" y="${boxY + 90 + i * 17}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${l}</text>`)
          .join('') +
        `</g>`
      )
    })
    .join('')
  const arrowSvg = stations
    .slice(0, 5)
    .map(
      (_, i) =>
        `<line x1="${stations[i].x + boxW + 2}" y1="${boxY + 66}" x2="${stations[i + 1].x - 3}" y2="${boxY + 66}" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RCmArrow)"/>`
    )
    .join('')
  const edges = [
    { cx: 186, l1: 'counted rows force', l2: 'the set law' },
    { cx: 358, l1: 'the law licenses', l2: 'the operations' },
    { cx: 530, l1: 'procedural gains', l2: 'its mirror' },
    { cx: 702, l1: 'queries name tuples', l2: 'through keys' },
    { cx: 874, l1: 'the promises', l2: 'get audited' },
  ]
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e.cx}" y1="240" x2="${e.cx}" y2="262" stroke="#d97706" stroke-width="1.5"/>` +
        `<text x="${e.cx}" y="281" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l1}</text>` +
        `<text x="${e.cx}" y="298" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l2}</text>`
    )
    .join('')
  const chips = [
    { x: 45, w: 305, label: 'the set law — a relation is a set', sub: 'returns at every operation' },
    { x: 370, w: 305, label: 'closure — every output a relation', sub: 'the algebra composes' },
    { x: 695, w: 305, label: 'the declarative mirror — complete', sub: 'SQL inherits both voices' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="${c.x}" y="364" width="${c.w}" height="24" rx="12" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="${c.x + c.w / 2}" y="381" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>` +
        `<text x="${c.x + c.w / 2}" y="403" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${c.sub}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 1060 452" role="img" aria-label="Unit 2 concept map: six stations from the tables through the set law, the operations, the declarative mirror and the identification promise to the audit, joined by five named edges, with the three bloodlines banded beneath." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RCmArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker></defs>
<text x="530" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Unit 2 · The Relational Model — the concept map</text>
<text x="530" y="54" text-anchor="middle" font-size="12" fill="#64748b">six stations, five named edges — the tables and the set law both ride seat 2.1</text>
${stationSvg}
${arrowSvg}
${edgeSvg}
<rect x="25" y="330" width="1010" height="86" rx="10" fill="#e2e8f0"/>
<text x="45" y="352" font-size="12" font-weight="700" fill="#334155" ${halo}>THE THREE BLOODLINES</text>
${chipSvg}
<text x="530" y="436" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the stations are where the laws were earned — the band is what rides forward</text>
</svg>`
}

export function db2RWeekSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const days = [
    { tag: 'Day 1', l1: 'the film club', l2: 'member 5×3 · loan 5×4', l3: 'recount the rosters' },
    { tag: 'Day 2', l1: 'the algebra', l2: 'σ 2 · π 3 · ∪ 4 · × 25', l3: 'replay the walks' },
    { tag: 'Day 3', l1: 'the calculus', l2: '2 loans · 2 films', l3: 'mirror both walks' },
    { tag: 'Day 4', l1: 'the keys', l2: 'Ravi · pid · email', l3: 'rebuild the key ladder' },
    { tag: 'Day 5', l1: 'the audit', l2: 'rule zero + 12 rules', l3: 're-run the twelve' },
    { tag: 'Day 6', l1: 'map + self-test', l2: 'redraw all 5 edges', l3: 'then take the quiz' },
    { tag: 'Day 7', l1: 'the doorstep', l2: 'preview ch.3 SQL', l3: 'read ahead, lightly' },
  ]
  const w = 138
  const h = 96
  const pitch = 148
  const x0 = 12
  const floor = 430
  const yOf = (i: number) => 318 - 25 * i
  const stemSvg = days
    .map((_, i) => {
      const x = x0 + i * pitch
      const fill = i < 5 ? '#2563eb' : '#059669'
      return `<rect x="${x}" y="${yOf(i)}" width="${w}" height="${floor - yOf(i)}" fill="${fill}" opacity="0.10"/>`
    })
    .join('')
  const panelSvg = days
    .map((d, i) => {
      const x = x0 + i * pitch
      const y = yOf(i)
      const stroke = i < 5 ? '#2563eb' : '#059669'
      return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
        `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>${d.tag}</text>` +
        `<text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${d.l1}</text>` +
        `<text x="${x + w / 2}" y="${y + 61}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${d.l2}</text>` +
        `<text x="${x + w / 2}" y="${y + 78}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${d.l3}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 1050 468" role="img" aria-label="Spaced-repetition week plan: seven day panels rising left to right, days one to five recalling the film club, the algebra, the calculus, the identification craft and the Codd audit, day six redrawing the concept map and taking the quiz, day seven previewing chapter three at the doorstep." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="525" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The spaced-repetition week plan</text>
<text x="525" y="52" text-anchor="middle" font-size="12" fill="#64748b">one seat a day for five days in census order, the map redrawn from memory on Day 6, the doorstep on Day 7</text>
${stemSvg}
<line x1="14" y1="${floor}" x2="1036" y2="${floor}" stroke="#94a3b8" stroke-width="1.5"/>
${panelSvg}
<text x="525" y="452" text-anchor="middle" font-size="12" fill="#64748b">revisit each seat once — every count above is the unit’s own pinned census, not new material</text>
</svg>`
}

export function db2RDoorstepSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const seats = ['2.1 the film club', '2.2 the algebra', '2.3 the calculus', '2.4 the identification craft', '2.5 Codd’s twelve']
  const seatSvg = seats
    .map((s, i) => `<text x="140" y="${150 + i * 22}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${s}</text>`)
    .join('')
  const chips = [
    { y: 96, label: 'rule 5’s sublanguage arrives' },
    { y: 136, label: 'a where-clause is a predicate' },
    { y: 176, label: 'σ and π in industry clothes' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="616" y="${c.y}" width="198" height="30" rx="15" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="715" y="${c.y + 20}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 920 444" role="img" aria-label="Doorstep figure: the Unit 2 plate with its five seats at the left, a door labeled chapter three, SQL, the Standard Voice, three chips beside it reading rule five's sublanguage arrives, a where-clause is a predicate, and sigma and pi in industry clothes, and a further green door labeled beyond chapter three for the design and engine chapters." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RDsArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db2RDsGreen" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="460" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — Unit 2 complete, ch.3 ahead</text>
<rect x="20" y="80" width="240" height="260" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="140" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>Unit 2 — complete</text>
<text x="140" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>The Relational Model</text>
${seatSvg}
<text x="140" y="266" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>five seats + this review</text>
<text x="140" y="286" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the spine, earned</text>
<line x1="266" y1="200" x2="376" y2="200" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDsArrow)"/>
<text x="474" y="54" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the algebra’s industrial voice</text>
<rect x="384" y="64" width="180" height="300" fill="none" stroke="#2563eb" stroke-width="2"/>
<rect x="396" y="76" width="156" height="276" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<rect x="410" y="150" width="128" height="68" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
<text x="474" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>ch. 3</text>
<text x="474" y="192" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>SQL — the</text>
<text x="474" y="210" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>Standard Voice</text>
<circle cx="536" cy="240" r="5" fill="#d97706"/>
<rect x="376" y="364" width="196" height="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<line x1="568" y1="140" x2="612" y2="140" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDsArrow)"/>
<text x="715" y="90" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>inside ch.3</text>
${chipSvg}
<line x1="715" y1="214" x2="715" y2="234" stroke="#059669" stroke-width="1.5" marker-end="url(#db2RDsGreen)"/>
<rect x="640" y="240" width="150" height="130" fill="none" stroke="#059669" stroke-width="2"/>
<rect x="650" y="250" width="130" height="110" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<text x="715" y="296" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>beyond ch.3</text>
<text x="715" y="316" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the design chapters</text>
<text x="715" y="336" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the engine chapters</text>
<circle cx="766" cy="352" r="4" fill="#d97706"/>
<rect x="20" y="388" width="880" height="40" fill="#e2e8f0"/>
<text x="460" y="405" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the GATE S9 + UGC NET Unit 4 rung: relational model → SQL → normalization → transactions</text>
<text x="460" y="421" text-anchor="middle" font-size="12" fill="#334155" ${halo}>Unit 2 is the ground floor — every later line of the ledger stands on the relational model</text>
</svg>`
}

export function db2RCousinPanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const rows = [
    { hall: 'Screen 1', slot: '18:00', film: 'Sahib' },
    { hall: 'Screen 1', slot: '21:00', film: 'Sahib' },
    { hall: 'Screen 2', slot: '18:00', film: 'Sahib' },
    { hall: 'Screen 2', slot: '21:00', film: 'Ravan' },
  ]
  const top = 64
  const headH = 26
  const rowH = 44
  const hallCx = 83
  const slotCx = 202
  const filmCx = 329
  const rowSvg = rows
    .map((r, i) => {
      const y = top + headH + i * rowH
      const cy = y + 27
      const sep = i === 0 ? '' : `<line x1="22" y1="${y}" x2="398" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`
      return (
        sep +
        `<text x="${hallCx}" y="${cy}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>${r.hall}</text>` +
        `<text x="${slotCx}" y="${cy}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>${r.slot}</text>` +
        `<text x="${filmCx}" y="${cy}" text-anchor="middle" font-size="12" fill="${r.film === 'Sahib' ? '#dc2626' : '#1e293b'}" ${halo}>${r.film}</text>`
      )
    })
    .join('')
  const ladder = [
    { set: '{hall}', verdict: 'fails — Screen 1 rides two rows', color: '#dc2626' },
    { set: '{slot}', verdict: 'fails — 18:00 rides two rows', color: '#dc2626' },
    { set: '{film}', verdict: 'fails — Sahib rides three rows', color: '#dc2626' },
    { set: '{hall, slot}', verdict: 'the four pairs all distinct — identifies', color: '#059669' },
    { set: '{hall, film}', verdict: 'fails — (Screen 1, Sahib) twice', color: '#dc2626' },
    { set: '{slot, film}', verdict: 'fails — (18:00, Sahib) twice', color: '#dc2626' },
    { set: '{hall, slot, film}', verdict: '⊇ the pair — a superkey, not minimal', color: '#d97706' },
  ]
  const ladderSvg = ladder
    .map(
      (l, i) =>
        `<text x="448" y="${110 + i * 25}" font-size="12" fill="#1e293b" ${halo}>${l.set}</text>` +
        `<text x="588" y="${110 + i * 25}" font-size="12" fill="${l.color}" ${halo}>${l.verdict}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 950 372" role="img" aria-label="The projectionist's cousin: a roster of four tuples over hall, slot and film with every repeating single-attribute value in red, beside a subset ladder showing the three singles failing, the pair hall plus slot identifying as the one candidate key, and the triple reduced to a non-minimal superkey." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="475" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The projectionist’s cousin — the key walk on reel(hall, slot, film)</text>
<rect x="20" y="64" width="380" height="202" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
<rect x="20" y="64" width="380" height="26" fill="#e2e8f0"/>
<text x="83" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hall</text>
<text x="202" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>slot</text>
<text x="329" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>film</text>
<line x1="146" y1="64" x2="146" y2="266" stroke="#94a3b8" stroke-width="1"/>
<line x1="258" y1="64" x2="258" y2="266" stroke="#94a3b8" stroke-width="1"/>
${rowSvg}
<text x="210" y="288" text-anchor="middle" font-size="12" fill="#334155" ${halo}>red = a value that repeats — the single attribute cannot identify</text>
<text x="210" y="306" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the roster: 4 tuples over 3 attributes — every single column repeats</text>
<rect x="430" y="64" width="500" height="210" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
<text x="468" y="88" font-size="12" font-weight="700" fill="#334155" ${halo}>the subset ladder</text>
${ladderSvg}
<text x="475" y="326" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>the verdict: {hall, slot} is the one candidate key — the primary key of reel</text>
<text x="475" y="348" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the honest caveat: an instance witnesses failures — keyness is a promise the schema makes</text>
</svg>`
}

export function db2RDependencySvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const nodes = [
    { x: 20, y: 230, tag: 'seat 2.1', n1: 'the film club', n2: '', missed: false },
    { x: 250, y: 230, tag: 'seat 2.2', n1: 'the algebra', n2: '', missed: true },
    { x: 480, y: 230, tag: 'seat 2.3', n1: 'the calculus', n2: '', missed: false },
    { x: 710, y: 230, tag: 'seat 2.5', n1: 'the audit', n2: '', missed: false },
    { x: 480, y: 40, tag: 'seat 2.4', n1: 'the identification', n2: 'craft', missed: true },
  ]
  const nodeSvg = nodes
    .map(
      (n) =>
        `<rect x="${n.x}" y="${n.y}" width="150" height="64" rx="10" fill="#e2e8f0" stroke="${n.missed ? '#dc2626' : '#2563eb'}" stroke-width="${n.missed ? 2 : 1.5}"/>` +
        `<text x="${n.x + 75}" y="${n.y + 22}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${n.tag}</text>` +
        `<text x="${n.x + 75}" y="${n.y + 44}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.n1}</text>` +
        (n.n2 ? `<text x="${n.x + 75}" y="${n.y + 58}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.n2}</text>` : '')
    )
    .join('')
  const chainEdges =
    `<line x1="173" y1="262" x2="247" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="403" y1="262" x2="477" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="555" y1="226" x2="555" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="634" y1="80" x2="783" y2="224" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>`
  const chainLabels =
    `<text x="210" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the set law</text>` +
    `<text x="210" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>licenses it</text>` +
    `<text x="440" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the algebra gains</text>` +
    `<text x="440" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>its mirror</text>` +
    `<text x="565" y="150" font-size="12" fill="#334155" ${halo}>queries name</text>` +
    `<text x="565" y="166" font-size="12" fill="#334155" ${halo}>tuples by key</text>` +
    `<text x="745" y="112" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the promises</text>` +
    `<text x="745" y="128" text-anchor="middle" font-size="12" fill="#334155" ${halo}>get audited</text>`
  const crossEdges =
    `<line x1="325" y1="226" x2="505" y2="108" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db2RDgE)"/>` +
    `<line x1="633" y1="262" x2="707" y2="262" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db2RDgE)"/>`
  const crossLabels =
    `<text x="360" y="150" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the join leans</text>` +
    `<text x="360" y="166" text-anchor="middle" font-size="12" fill="#334155" ${halo}>on the mid match</text>` +
    `<text x="670" y="244" text-anchor="middle" font-size="12" fill="#334155" ${halo}>rule 5 audits</text>` +
    `<text x="670" y="260" text-anchor="middle" font-size="12" fill="#334155" ${halo}>both voices</text>`
  return `<svg viewBox="0 0 900 412" role="img" aria-label="Unit dependency graph: five seat nodes in a walked chain from the film club through the algebra and the calculus to the audit, with the identification craft lifted above, two dashed cross edges, seats 2.2 and 2.4 marked missed in red, and the restudy route 2.1 to 2.2 to 2.4." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RDgV" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db2RDgE" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="450" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph</text>
<text x="450" y="48" text-anchor="middle" font-size="12" fill="#64748b">the walked chain plus the cross edges — this run’s two missed seats marked in red</text>
${chainEdges}
${crossEdges}
${nodeSvg}
${chainLabels}
${crossLabels}
<text x="325" y="312" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="440" y="124" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="40" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>how to read it:</text>
<line x1="40" y1="358" x2="78" y2="358" stroke="#7c3aed" stroke-width="2"/>
<text x="88" y="362" font-size="12" fill="#334155" ${halo}>the walked chain — the concept map’s own path</text>
<line x1="40" y1="382" x2="78" y2="382" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="88" y="386" font-size="12" fill="#334155" ${halo}>the cross edges — 2.2 → 2.4 · 2.3 → 2.5</text>
<text x="640" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>the miss plan:</text>
<text x="640" y="362" font-size="12" fill="#334155" ${halo}>red = the missed seats</text>
<text x="640" y="386" font-size="12" fill="#334155" ${halo}>restudy 2.1 → 2.2 → 2.4</text>
</svg>`
}

// ── Lesson blocks, first third ──

export const blocks2Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census: Five Engines, One Model',
  },
  {
    kind: 'para',
    text: 'Welcome to your review day. This lesson looks back at Unit 2 — The Relational Model. That unit is the spine chapter of the book: every later chapter stands on it. Chapter 1 named the database idea. This unit earned the model that carries it. Five content seats ran, and this review closes them in the five-plus-review shape the shelf set in Chapter 1. Seat 2.1 set the film club on its tables. Seat 2.2 proved the relational algebra, operation by operation. Seat 2.3 mirrored the algebra in the relational calculus. Seat 2.4 took up the identification craft, from superkeys to refused danglers. And seat 2.5 audited the whole model against Codd’s twelve rules, with rule zero at the gate. A review introduces nothing new. Every number printed below was pinned in its own seat, and the engine’s green ledger vouches for every one of them. Use the lesson in three passes. First comes the census, recalled seat by seat before you read a line back. Then the concept map, walked edge by edge until the five seats become one structure. Then the bloodlines, the three laws the rung keeps. After the passes come the week plan, the doorstep to Chapter 3, and the self-test ladder. This unit is the ground floor of the GATE CSE Section 9 and UGC NET Unit 4 rung.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.1 cold: the film club. The club keeps two relations. Picture them as two clean registers — one book for members, one book for loans. They arrive already under the contract Chapter 1 set: the schema is the type, and the instance is the values at a moment. So the design member(mid, name, city) holds while the roster beneath it moves. The member instance runs 5 tuples over 3 attributes: m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi. The loan instance runs 5 tuples over 4 attributes — mid, film, genre, due — and reads (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02). Two laws ride those tables from the first page. The set law: a relation is a set of tuples, and duplicates are impossible. The pins witnessed it twice — the member mids unique, and the loan rows unique as pairs. The domain discipline: every member tuple carries exactly 3 values and every loan tuple exactly 4. Each value is drawn from its attribute’s declared domain — the census the seat ran value by value. And the key first pass closed the seat: because the mids never repeat, mid already behaves as an identifier. Seat 2.4 keeps that promise.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.2: the algebra, proved. Picture a sieve at the club’s desk. The row operations walked first. Selection filters rows and keeps arity — arity is just the count of columns, and it never changes. $\\sigma_{city = Pune}(member)$ returns 2 tuples, Ana and Cara. $\\sigma_{city = Delhi}(member)$ returns 2 more, Bala and Esha. So the census runs 2 and 2 across the two cities the club actually fields members in. Projection trims columns, and then the set law gets to bite. $\\pi_{name}(member)$ returns all 5, because the roster’s names never repeat. But $\\pi_{city}(member)$ collapses 5 tuples to 3 — Pune, Delhi and Nashik. And $\\pi_{genre}(loan)$ collapses 5 to 3 again — classic, drama and thriller, the classic column’s repeats absorbed. The paired counts are the lesson: a projection’s result never exceeds its source, and it shrinks exactly when the kept column repeats.',
  },
  {
    kind: 'para',
    text: 'The set operations and the two machines walked next, under the arity discipline. The union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5, Divya’s Nashik row the one left standing outside. It is well-formed only because both sides carry the same arity: the union-compatibility law. The difference census — the members with no loan out — found Esha: m5 alone stands outside the loan mids. Then the machines. The cartesian product $member \\times loan$ counts $5 \\times 5 = 25$ tuples, every member paired with every loan. The natural join $member \\bowtie loan$ counts 5 — Cara doubled, carrying her 2 loans through, and Esha dropped, carrying none. That is the duplication witness and the drop-out witness in one count. The seat closed with the algebra’s plumbing. $\\rho$ renames, so a pipeline’s stations can be told apart. The assignment arrow $\\leftarrow$ names temporaries. And closure — every operation takes relations and returns a relation — is what lets any of them feed the next.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.3: the calculus mirror. The algebra is procedural — it says how, operation by operation. The calculus is descriptive: it says what the answer must satisfy, and lets the system find it. The tuple walk asked for the loans due 03-02, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, and 2 loans walked out: Sahib on m1 and Vastra on m3. The domain walk answered the same question a different way. It binds attribute values instead of whole tuples, and it names the same 2 films from the one shared attribute, the due date. The seat’s theorem is the completeness equivalence. Every algebra expression has a calculus mirror, and every calculus query an algebra translation — two voices, one language. And the quantifier census keeps the flavors apart. The tuple calculus binds whole tuples with $t \\in loan$, while the domain calculus binds attribute values with $\\exists$ and $\\forall$ — the quantifiers the Mathematics shelf’s logic ground owns.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.4: the identification craft. The patron roster runs 5 tuples over 4 attributes. Its name column holds 4 distinct values for 5 patrons, because Ravi appears twice. So the name cannot identify anyone: the repeat kills the key. Two attributes survive the test. pid and email each identify all 5 patrons — two candidate keys, either of which the club may name its primary key. The census’s third witness is the negative one. {pid, name} identifies every patron too, but it contains {pid}, so it is a superkey only — minimality is the craft. The screening roster generalizes the lesson: 4 tuples across 2 halls × 2 hours. Hall alone repeats. Hour alone repeats. So only the composite {hall, hour} names one screening. And the seat closed on the promise that reaches across tables: every loan mid exists in member — the referential-integrity census holds. So when a clerk proposes a loan for m9, a mid member has never heard of, the foreign-key constraint refuses it. The row would dangle.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.5: the audit. Codd’s census counts 12 rules — pairwise distinct, the pins vouch — and rule zero stands before them all. A system that would be fully relational must manage its database through its own relational capabilities. Any system that cannot do that cannot satisfy the twelve at all. The rules fall into two blocks. Rules 1 through 6 audit the representation: information as values in tables; guaranteed access by table, key and column; systematic nulls; an online catalog that is itself relational; a comprehensive data sublanguage; view updating. Rules 7 through 12 audit manipulation and independence: high-level insert, update and delete; physical data independence — rule 8, Chapter 1’s everyday shield returning; logical data independence — rule 9, the rarer direction of the same ladder; integrity independence; distribution independence; and the non-subversion rule, which keeps a lower-level language from slipping past the constraints. The film-club audit walked the ledger against our own tables. The member roster satisfies rule 1 outright. pid and email witness rule 2. The m9 refusal is rule 10’s promise kept. And it closed with the honest verdict: the club’s paper tables satisfy the spirit, and the engine’s job is the letter.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recall before you reread',
    text: 'The seats earned their numbers one at a time. A review earns them again by producing them cold. Recite the five census lines — the rosters and their two laws; the eight operations with their counts; the two walks in agreement; the key ladder with its refusal; the two rule blocks — before you reread a single paragraph. Whatever line will not come is not lost. It is simply the seat your week plan starts with.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled — five engines, seat by seat',
    steps: [
      'Take the unit as one chain of engines, not five separate lessons: the tables, the operations, the mirror, the craft, the audit.',
      'So, seat 2.1 first: member 5×3 and loan 5×4, the set law holding the mids unique and the rows unique as pairs, the domain census running 3 values and 4 values to a tuple, and mid glimpsed as the identifier.',
      'Now, seat 2.2: σ 2-and-2 on the cities, π collapsing 5→3 twice, the union 4 under the arity law, the difference {m5}, the product 25, the join 5 with Cara doubled and Esha dropped — then ρ, ← and the closure that composes them.',
      'Check seat 2.3: the tuple walk’s 2 loans due 03-02 — Sahib on m1, Vastra on m3 — the domain walk naming the same 2 films, completeness binding the two voices, the quantifier census splitting them.',
      'And seats 2.4 with 2.5: Ravi twice killing the name, pid and email the candidates, {pid, name} refused for minimality, {hall, hour} the composite, the m9 loan refused — then rule zero and the twelve in two blocks of six.',
      'Hence the census is the unit compressed to its skeleton. Any line that will not come unaided is your first day in the week plan below.',
    ],
    answer: 'Five engines, one skeleton: 5×3 and 5×4 · σ 2-and-2, π 5→3, ∪ 4, − {m5}, × 25, ⋈ 5 · 2 walks, 2 films · Ravi twice, {hall, hour}, m9 refused · rule zero + 12.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance',
    head: ['Seat', 'Engine', 'Pinned census'],
    rows: [
      ['2.1 — the film club', 'member + loan, the tables and their laws', 'member 5×3: m1 Ana Pune … m5 Esha Delhi; loan 5×4 over mid, film, genre, due; the set law — mids unique, rows unique as pairs; the domain census — 3 values and 4 values to a tuple'],
      ['2.2 — the algebra, proved', 'σ π ∪ − × ⋈, with ρ and ←', 'σ city=Pune → 2 (Ana, Cara); σ city=Delhi → 2 (Bala, Esha); π name → 5; π city → 3; π genre → 3; the union → 4 (m1, m2, m3, m5); the difference → {m5}; × → 25; ⋈ → 5 with Cara doubled, Esha dropped'],
      ['2.3 — the calculus mirror', 'tuple and domain walks', '2 loans due 03-02 (Sahib m1, Vastra m3); the domain walk names the same 2 films; completeness both ways; tuple binds whole tuples, domain binds attributes with ∃ and ∀'],
      ['2.4 — the identification craft', 'superkeys to foreign keys', 'patron 5×4, the name column 4 distinct — Ravi twice; pid and email the candidates; {pid, name} a superkey only; screening 4 tuples over 2 halls × 2 hours — the {hall, hour} composite; the m9 loan refused'],
      ['2.5 — Codd audited', 'rule zero + the twelve', 'rules 1-6 the representation block; rules 7-12 the manipulation + independence block; rule 8 = physical, rule 9 = logical — Chapter 1’s two shields returning'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The four confusions the census keeps catching',
    text: 'The unit’s engines share a small stage, and the exam draws its favorite traps from the crossings. Watch the four confusions. Selection filters rows and keeps arity; projection trims columns and may collapse — **σ never dedups, π never filters**. A superkey identifies; a candidate key is a minimal superkey — {pid, name} identifies, but it is not a candidate. The tuple calculus binds whole tuples; the domain calculus binds attributes — the same 2 loans either way. And rule zero is not a thirteenth rule. It is the gateway claim the twelve stand behind. Say each distinction aloud once. A review that cannot kill these four confusions has not finished its census.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Stations, Five Edges',
  },
  {
    kind: 'para',
    text: 'A census is a list. A map is a structure. The unit’s five seats are not neighbors by accident — each answers a question the previous seat forced into the open. The concept graph draws those answers as edges. Read the map left to right. It runs the tables into the set law, the set law into the operations, the operations into the declarative mirror, the mirror into the identification promise, and the promise into the audit. Now read it right to left. Walking home, it explains why the audit reads the way it does, back to the tables it certifies. The figure below is the whole unit on one plate: six stations — seat 2.1 owns the first two, its tables and the law they obey — five named edges between them, and the three bloodlines banded beneath, the laws that ride the edges rather than sit in the stations. Walk each edge by name. The edge names, not the station names, are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 2 concept map, walked left to right: the tables and the set law (both seat 2.1), then the operations, the declarative mirror, the identification promise and the audit — six stations joined by five named edges, with the three bloodlines riding underneath.',
    svg: db2RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1, the counted rows force the set law. The club’s tables arrived as rosters. Then we counted them tuple by tuple — 5 members, 5 loans, the mids never repeating, the loan pairs never repeating. The tables stopped being files and became sets of tuples. And the law that a relation is a set is what makes that honesty structural rather than clerical. Edge 2, the law licenses the operations. Every operation’s output must again be a set of tuples. That is why the algebra is well-defined at every step: the union’s arity discipline, the projection’s collapse and the difference’s census are all the set law doing administrative work. Even the join’s two famous witnesses ride this edge. Cara doubled is the set law permitting two tuples that differ. Esha dropped is the set law refusing a tuple the shared mid cannot glue.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3, procedural gains its mirror. The algebra tells you how — select, project, join, in that order. The calculus tells you what — the loans whose due date is 03-02, however the system finds them. The completeness theorem says the two voices are intertranslatable: every expression mirrored, and every mirror translated back. Edge 4, queries name tuples through keys. A descriptive query still has to say which loans it means. It says so through attribute values — the mid in a join predicate, the pid in a lookup. So identification is the promise that makes querying well-defined at all. This is also rule 2’s own ground: guaranteed access, every value reachable by table and key and column, is the identification promise written as a compliance rule. The seat that earned it is 2.4.',
  },
  {
    kind: 'para',
    text: 'Walk edge 5, then walk the whole map backward. Edge 5, the promises get audited. Codd’s census takes everything the first four stations built and asks a running system to certify it. Rules 1 through 6 audit the representation the tables and the set law promised. Rules 7 through 12 audit the manipulation and the independence the operations and the mirror promised. Rules 8 and 9 are the two shields Chapter 1’s ladder already owned. Now walk it home. Why does the audit need keys? Because rule 2 guarantees access by table and key and column — the identification promise, auditable. Why does the mirror exist at all? Because the algebra composed so cleanly — closure — that a declarative voice over the same ground was provably equivalent to it. And why does the algebra close? Because a relation is a set. The tables, at the map’s left end, are the ground the whole chain stands on. The three bloodlines previewed in the band beneath the figure are what the next section makes explicit.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The map walked — one chain, five edges',
    steps: [
      'Take the map as the census re-joined: six stations, five edges, every edge a name you can say without the figure.',
      'So, edge 1 — the counted rows force the set law: the rosters behave as sets of tuples, and duplicates are refused by structure, not by clerical care.',
      'Now, edge 2 — the law licenses the operations: σ, π, ∪, −, × and ⋈ are well-defined because every output is again a relation, and the arity discipline rides the same law.',
      'Check, edge 3 — procedural gains its mirror: the algebra says how, the calculus says what, and completeness makes the two voices one language in two accents.',
      'And edge 4 — queries name tuples through keys: the shared mid in the join’s predicate, the pid in a lookup, rule 2’s guaranteed access; identification is what makes describing well-defined.',
      'Hence edge 5 closes the chain — the promises get audited: rules 1-6 certify the representation, rules 7-12 the manipulation and the independence, and rule zero gates the lot.',
    ],
    answer: 'Six stations, five named edges: tables → set law → operations → mirror → identification → audit.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Edge 1 — the counted rows force the set law: 5 members and 5 loans, the mids unique, the pairs unique; a relation is a set.',
      'Edge 2 — the law licenses the operations: every output a relation; the arity discipline at the union; the collapse at the projection; Cara doubled and Esha dropped at the join.',
      'Edge 3 — procedural gains its mirror: the algebra’s how against the calculus’s what, completeness binding the two voices.',
      'Edge 4 — queries name tuples through keys: the join’s shared mid, rule 2’s guaranteed access, the identification promise.',
      'Edge 5 — the promises get audited: rules 1-6 for the representation, rules 7-12 for manipulation and independence, rule zero the gateway.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is the rung’s floor plan',
    text: 'Hold this map, and no later chapter of the rung is an island. Chapter 3 opens at the operations station and gives rule 5’s sublanguage its industrial voice. The design chapters grow the identification station into normalization’s theory. The engine chapters walk rules 7 through 12 into machinery. When a later chapter feels isolated, find its station on this map, and name the edge that brought you there. The examiner’s first question about SQL is always an edge question: which station does it stand on, and which edge did it ride in on?',
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-db2R-b.ts
// ---------------------------------------------------------------------------

// part-db2R-b.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', middle third:
// the three bloodlines (the set law, closure, the declarative mirror), then the
// spaced-repetition week plan. The builder db2RWeekSvg lives in part-db2R-a.ts
// and is referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws the Model Runs On',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 2 said. A bloodline tells you what the rest of the book will keep saying. In this book’s sense, a **bloodline** is a law that entered quietly in one seat of the unit and then recurs everywhere later — the connective tissue that makes many chapters one book rather than separate furniture. Unit 2 leaves exactly three: the set law, closure, and the declarative mirror. Each deserves a full recall here. From Chapter 3 onward each will be assumed — used, relied on, built upon — and never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours. The Mathematics shelf owns the deep ground beneath all three. Set theory sits beneath the first two, and first-order logic beneath the third. This book cross-references that ground without duplicating it; the bloodlines are the database side’s own statement of the same laws.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the set law. A relation is a set of tuples, and duplicates are not merely discouraged — they are impossible, because a set cannot contain the same element twice. The unit earned the law at the tables: the mids unique, and the loan rows unique as pairs. But the law’s loudest witness is the projection. $\\pi_{city}(member)$ takes 5 tuples to 3 — Pune, Delhi and Nashik — because the two Pune rows collapse to one set element, and the two Delhi rows to another. $\\pi_{genre}(loan)$ collapses 5 to 3 the same way. And $\\pi_{name}(member)$ returns all 5, because the names were distinct to begin with. The law collapses repeats; it never deletes information. Generalized, it is one inequality: a projection’s tuples can never outnumber its source’s.',
  },
  {
    kind: 'equation',
    latex: '\\left| \\pi_A(r) \\right| \\;\\le\\; \\left| r \\right|',
    note: 'The set law at the projection, on the pinned walks: $\\pi_{name}(member)$ returns 5 of 5 — the names never repeat. $\\pi_{city}(member)$ collapses 5 to 3 — Pune, Delhi, Nashik. $\\pi_{genre}(loan)$ collapses 5 to 3 — classic, drama, thriller. The law binds the union and the difference the same way: both are set operations before they are table operations.',
  },
  {
    kind: 'para',
    text: 'Follow the law forward and it explains the census’s strangest-sounding lines. The join’s Cara doubled is the law behaving correctly, not failing: her two loans are two distinct tuples, and the set keeps both. Esha dropped is the law’s other face — the glue being the shared mid, and she has none. The union’s census of 4 is the law refusing to double-book. The Pune and Delhi selections are disjoint in our roster — no member lives in both — so all 4 survivors are honest additions. And the law is why no union ever counts a tuple twice. When Chapter 3 arrives, the law returns wearing industry clothes. The standard’s plain select historically kept duplicates unless you asked it not to — the bag-versus-set distinction it inherited from the world of files. And every serious query you will write asks. The set law is the first thing the industrial voice will make you say out loud.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is closure. Every operation of the algebra takes relations as input and returns a relation as output. So any output can feed the next operation — queries compose into pipelines, and a pipeline is a plan rather than a program. The unit’s own census is a composed chain wearing two operations: $\\pi_{name}(\\sigma_{city = Pune}(member))$. It selects the Pune members — 2 tuples, Ana and Cara. Then it projects the names — still 2, and still a relation, so a third operation could follow. The algebra’s last two pieces exist for closure’s sake. ρ renames a relation or its attributes, so a pipeline’s stations can be told apart. And ←, the assignment arrow, names an intermediate, so a long chain reads as steps rather than one unreadable line. Procedurality — the algebra’s how — is closure’s personality: the pipeline’s order is part of its meaning.',
  },
  {
    kind: 'para',
    text: 'Closure is also what makes the completeness theorem stateable at all. The calculus mirrors expressions, not fragments. A whole pipeline — select, then join, then project — has one calculus mirror, because the mirror describes the pipeline’s output, and the output is one relation whatever the pipeline’s length. Run the bloodline forward. When Chapter 3’s optimizer rewrites your declarative query into a cheaper pipeline, it is spending closure like currency. The rewrite is legal precisely because every rearrangement still begins and ends in relations. The engine chapters inherit the same law. The query processor’s whole job is navigating the space of pipelines that closure guarantees all compute the same relation. Hold closure tightly, because it is the quietest of the three. It has no symbol of its own, and no operation you can point at. That is why it is the easiest to forget you are using.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is the declarative mirror. The algebra is procedural — it says how, operation by operation. The calculus is descriptive — it says what, by predicate. And the completeness equivalence proves the two voices intertranslatable, so choosing between them is choosing an accent, not a power. The unit earned the mirror on one question asked twice: the loans due 03-02. The tuple walk, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, binds whole tuples and filters them by predicate — 2 loans walk out, Sahib on m1 and Vastra on m3. The domain walk binds attribute values with the existential quantifier — there exist a mid, a genre and a due date forming a loan row with this film and that due date — and names the same 2 films from the one shared attribute. Same question, same answer, two binding styles. The quantifier census keeps the styles honest: the tuple calculus binding t, and the domain calculus binding attributes with ∃ and, where a universal claim is needed, ∀.',
  },
  {
    kind: 'equation',
    latex: '\\{\\, t \\mid t \\in loan \\;\\wedge\\; t.due = \\text{03-02} \\,\\} \\;\\;\\equiv\\;\\; \\sigma_{due = \\text{03-02}}(loan)',
    note: 'Completeness in one line, on the pinned walk: the tuple calculus and the selection return the same 2 loans — Sahib on m1, Vastra on m3 — and the domain walk names the same 2 films from the shared due attribute. Every algebra expression has a calculus mirror, and every calculus query an algebra translation. The voices differ; the answers do not.',
  },
  {
    kind: 'para',
    text: 'Follow the mirror forward and you are already standing on Chapter 3’s doorstep. The standard’s where-clause is a calculus predicate wearing industry clothes — named here, opened there, never early. The descriptive voice is also the examiner’s favorite. A GATE item that hands you a predicate and asks for the pipeline is asking you to walk the mirror backward. One that hands you a pipeline and asks what it returns is asking you to walk it forward. The bloodline’s last gift is stylistic. You will spend your career writing in the descriptive voice — saying what you want. The engine will spend its career in the procedural one — building how to get it. The unit made you bilingual while the stakes were five tuples. The rung ahead raises the stakes and keeps the two languages.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'relation', def: 'a set of tuples over a fixed set of attributes — member with its 5×3 roster is a relation; duplicates are impossible because a relation is a set. In five-year-old words: a relation is one clean register page, like the club’s member book — and a clean book never writes the same line twice.' },
      { term: 'tuple', def: 'one row — one value for each attribute of the schema, drawn from that attribute’s domain; (m1, Sahib, classic, 03-02) is a tuple of loan. In five-year-old words: a tuple is one full line of the register — every box on the line filled, and each box choosing from its own little menu.' },
      { term: 'domain', def: 'the declared set of values an attribute may carry; the domain census ran 3 values to a member tuple and 4 to a loan tuple. In five-year-old words: a domain is the little menu one box may choose from — 3 menus deep for a member line, 4 menus deep for a loan line.' },
      { term: 'superkey', def: 'a set of attributes that identifies tuples — {pid, name} identifies every patron, but it is only a superkey, because identification is not yet craft. In five-year-old words: a superkey is any handful of boxes that can point at exactly one row — even when some boxes in the hand are extras.' },
      { term: 'candidate key', def: 'a minimal superkey — remove any attribute and it stops identifying; pid and email are patron’s two candidates, {hall, hour} the screening composite. In five-year-old words: a candidate key is the smallest handful that still works — take one box out, and it can no longer point at one row.' },
      { term: 'foreign-key constraint', def: 'the promise that every referencing value exists in the referenced relation — every loan mid exists in member, and the m9 loan is refused because it would dangle. In five-year-old words: it is the rule that every loan note must match a real member line — a note with no matching line is sent back.' },
      { term: 'closure', def: 'every algebra operation returns a relation, so outputs feed inputs and queries compose into pipelines — the procedural bloodline. In five-year-old words: the machine eats a list and hands back a list, every single time — so you can keep feeding the next step.' },
      { term: 'completeness', def: 'the calculus and the algebra are intertranslatable — every expression has a mirror and back; the same 2 loans come out of both voices. In five-year-old words: you may ask in either of two ways, and the answer comes out the same both times — the same 2 loans.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'A relation is a set. Every operation returns a relation. And a descriptive voice exactly as powerful as the procedural one sits over the result. Hold the three laws, and the relational model is not a notation you memorized — it is a machine you can run. Break the first and the operations lose their definitions. Break the second and pipelines cannot compose. Break the third and the optimizer has nothing legal to rewrite.',
  },
  {
    kind: 'heading',
    text: 'The Week Plan: One Seat a Day',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is ordinary memory, not moral failure. The honest fix is spacing: short passes on separate days outlast one long reread, by a margin every student eventually meets. The unit was built to be spaced. Five seats, one engine each, every engine with its own small set of pinned counts — so a week can carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day. Recurrence is the mechanism, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order. Day 1, the film club — member 5×3, loan 5×4, the set law, the domain discipline, the key first pass. Day 2, the algebra — σ 2-and-2, π 5→3, the union 4, the difference {m5}, × 25, the join 5 with Cara doubled and Esha dropped, and the plumbing of ρ and ←. Day 3, the calculus — the tuple walk’s 2 loans, the domain walk’s same 2 films, the completeness equivalence, the quantifier census. Day 4, the identification craft — Ravi twice killing the name, pid and email the candidates, {pid, name} the superkey that is not minimal, the {hall, hour} composite, the m9 refusal. Day 5, the audit — rule zero, the two blocks of six, the film-club walk. Day 6 redraws the concept map from memory, all five edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read Chapter 3’s opening ahead, so the industrial voice arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: Days 1-5 recall one seat each in census order — the film club, the algebra, the calculus, the identification craft, the audit; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 3 at the doorstep.',
    svg: db2RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page. Only then open the seat to verify. The gap between what you produced and what is pinned is the day’s actual work. What comes easily can be shortened, while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 6 is where the ladder ahead lands. The quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the fresh cousins and the matches, L3 for synthesis across seats — spanning all five content seats. Two of them carry solution figures, because a key walk and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly rather than abandoning it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 rather than skipping a day. The spacing is the mechanism, and the seats are not independent, so a clean algebra recall makes the calculus day cheaper. If a day fails twice, do not reread the whole seat. Go to the pinned line that would not come, restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose. Reading ahead is a preview, not a study session. Its only job is that Chapter 3’s first page finds you already oriented — with the where-clause a predicate you have met in theory and are about to meet in syntax.',
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-db2R-c.ts
// ---------------------------------------------------------------------------

// part-db2R-c.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', last third:
// the doorstep to ch.3 'SQL: the Standard Voice', the self-test ladder, the quiz
// (pinned key V-DB2R: [3, 1, 2, 4, 0]) and the exercises — eleven questions
// across three sets spanning all five content seats. The builders db2RDoorstepSvg,
// db2RCousinPanelSvg and db2RDependencySvg live in part-db2R-a.ts and are
// referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 3, SQL — the Standard Voice',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next. And the unit’s census promised one explicitly: the industrial voice. Stand on the doorstep and look back first. Behind you is one model in five seats — tables on a set law, an algebra proved operation by operation, a declarative mirror with completeness, an identification craft from superkeys to refused danglers, and a twelve-rule audit with rule zero at the gate. Spread over the week just planned, a schedule keeps it yours. In front of you is Chapter 3, SQL: the Standard Voice — the language rule 5 demanded, a comprehensive data sublanguage through which the system’s relational capabilities are all reachable. The algebra’s operations arrive there wearing syntax. The calculus’s predicates arrive wearing the where-clause.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 2 plate complete at the left; the Chapter 3 door — SQL, the Standard Voice — carrying rule 5’s sublanguage, the where-clause as a predicate, and σ and π in industry clothes; the design and engine chapters visible beyond.',
    svg: db2RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 3 builds, and on whose ground. SQL is the algebra’s industrial voice. The standard took the model’s mathematics — the operations seat 2.2 proved and the predicates seat 2.3 declared — and gave them working syntax: a data-definition side for schemas and a data-manipulation side for instances, the two voices Chapter 1’s language census named. Nothing in Chapter 3 will be new mathematics. The set law arrives as the difference between a plain select and its distinct dress. Closure arrives as the nested query and the view. And the mirror arrives as the where-clause, which is a calculus predicate with industry syntax — named here, opened there, never early. The GATE ledger’s SQL line is served exactly this way: the rung is climbed on the relational model’s own ladder, and Unit 2 is that ladder.',
  },
  {
    kind: 'para',
    text: 'One door beyond sit the rung’s later stations, already visible from the doorstep. The design chapters grow the identification craft into normalization. The candidate keys this unit hunted are normalization’s raw material, and the one-fact-stored-once law from Chapter 1 returns as the theory’s engine. The engine chapters walk the audit’s manipulation and independence rules into machinery. Transactions and concurrency control answer rule 7’s high-level promises. The two independences of rules 8 and 9 stand exactly where Chapter 1’s ladder built them. And the Operating Systems book’s file systems still sit at the internal level beneath it all. The examiner’s rung reads, in order: relational model, SQL, normalization, transactions and concurrency. Unit 2 is the floor every one of them stands on. The doorstep, in other words, is not a door into a new building. It is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 2 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 2 served each at depth rather than in passing. The relational algebra was proved operation by operation on our own roster — the rung’s own ground. SQL was named as the algebra’s industrial voice and waits one door ahead. Normalization was seeded in the identification craft — superkeys, candidate keys, the minimality discipline — which the design chapters grow. The ER model stands upstream as the design notation that targets these tables. Transactions and concurrency control wait in the engine chapters, but the audit’s rules 7 through 12 are their promises already on paper. Six lines, six touchpoints. And the review you just took is the rung’s own self-test.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder: Quiz First, Then Exercises',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each. Take it cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own. Every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the projectionist’s key walk, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A new clerk at our film club proposes to append a sixth row to loan — an exact copy of the existing row (m1, Sahib, classic, 03-02) — “for safety, in case the first one is lost.” What does the relational model say?',
        options: [
          'The row is welcome — relations keep duplicates for backup, exactly as files do.',
          'The row is refused — a relation may hold at most 5 tuples, and loan is full.',
          'The row is fine once the mid is changed to a fresh value the club has not used.',
          'The row is refused — a relation is a set of tuples, and the copy is the same tuple twice.',
          'The row is refused only if a primary key has been declared; until then duplicates ride.',
        ],
        answer: 3,
        explain:
          'Option 3 is right. The set law is definitional: a relation is a set of tuples, the same tuple cannot be present twice, and the copy is refused by the model itself. Exactly as the pins witnessed twice — the member mids unique, and the loan rows unique as pairs. Option 0 is file thinking: a flat file happily stores the same line twice, and that is precisely the redundancy Chapter 1 priced. Option 1 invents a capacity limit. The census counted 5 tuples, but nothing in the model caps a relation at 5 — a sixth row carrying a genuinely new tuple would be welcome. Option 2 answers a different proposal, and would itself be refused. A fresh unused mid such as m9 does not exist in member, so the modified row would dangle — the foreign-key constraint’s m9 refusal again. Option 4 misplaces the law. The set law is not a declared constraint but the definition of a relation, so no declaration is needed for it to bind.',
      },
      {
        q: 'Run π over city on our member relation — the 5-tuple roster running Ana Pune, Bala Delhi, Cara Pune, Divya Nashik, Esha Delhi. How many tuples does the result hold, and why?',
        options: [
          '5 — projection trims columns and keeps every row untouched.',
          '3 — the result is a relation, and a relation is a set: Pune, Delhi and Nashik, the repeats collapsed.',
          '2 — only the cities that repeat in the roster, Pune and Delhi, survive the projection.',
          '4 — only one of the two repeated cities is collapsed, leaving one stray copy.',
          '5 — the algebra keeps duplicates and removes them only at display time.',
        ],
        answer: 1,
        explain:
          'Option 1 is right. The projection returns a relation, a relation is a set, and the roster’s 5 rows carry only 3 distinct city values — Pune, Delhi and Nashik. So 5 tuples collapse to 3, the pinned witness. Option 0 is the file reflex: a projection over a file would keep 5 rows, but over a relation the output is a set, and the two Pune rows are one element of it. Option 2 confuses which values survive. Every distinct value survives — Nashik, which repeats nowhere, is the third survivor. The collapse removes copies, not singletons. Option 3 miscounts the arithmetic: both repeated cities collapse, Pune 2→1 and Delhi 2→1, and 5 − 2 = 3. Option 4 describes bag semantics — what the industrial language’s plain select historically did. But the algebra’s law is set semantics: the dedup is definitional, not cosmetic.',
      },
      {
        q: 'The tuple relational calculus asks for the loans due 03-02: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$. What walks out, and what does the domain calculus say about the same question?',
        options: [
          'All 5 loans — the membership t ∈ loan ranges over every tuple.',
          '2 loans — Sahib and Vastra — but the domain calculus cannot name them without a second relation.',
          '2 loans — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02) — and the domain walk names the same 2 films from the shared due attribute.',
          '3 loans — the walk counts Sahib twice, because two members borrowed Sahib.',
          '0 loans — t ∈ loan is a claim about the schema, so no tuple of the instance qualifies.',
        ],
        answer: 2,
        explain:
          'Option 2 is right. The predicate keeps the loan tuples whose due date is 03-02, and exactly 2 qualify — Sahib on m1 and Vastra on m3. The domain calculus binds attribute values instead of tuples, and it names the same 2 films from the one shared attribute. The equivalence is completeness, and the quantifier census keeps the flavors apart. Option 0 confuses the range with the answer: t ∈ loan walks all 5 tuples past the predicate, but the predicate decides which walk out. Option 1 gets the count right and invents a divergence — no second relation is needed; the domain walk binds the mid, film, genre and due values over loan alone. Option 3 double-counts the title: m4’s Sahib loan is due 12-02, not 03-02 — the due attribute does the selecting, not the film name. Option 4 misreads membership as schema-talk: t ∈ loan ranges over the live 5-tuple instance, which is why any tuples qualify at all.',
      },
      {
        q: 'Our screening roster holds 4 tuples across 2 halls × 2 hours. Which attribute set identifies one screening, and why do the singles fail?',
        options: [
          'hall alone — with only 2 halls in the club, each hall hosts exactly one screening.',
          'hour alone — an evening hour belongs to whichever hall asks for it first.',
          'None — a 4-tuple roster is too small for any key to exist.',
          'Only a row number — screening tuples cannot be identified by their own attributes.',
          '{hall, hour} — hall alone repeats and hour alone repeats, so only the composite names one screening.',
        ],
        answer: 4,
        explain:
          'Option 4 is right. 4 tuples over 2 halls × 2 hours means each hall hosts 2 screenings, and each hour is used by both halls. So hall repeats, hour repeats, and only the pair {hall, hour} — the composite key — identifies a single screening, the pinned census. Option 0 misreads the arithmetic: 2 halls carrying 4 tuples is 2 screenings per hall, so hall alone names two tuples at once. Option 1 fails the same census on the other axis: both halls screen at both hours, so an hour names two tuples too. Option 2 invents a size limit — keys are a property of the attribute values, not of the roster’s height; the 4-tuple roster has a perfectly good composite key. Option 3 reaches outside the relation for an identifier. But the whole discipline of seat 2.4 is that identification is internal — the attributes themselves must do the naming, and here two of them together do.',
      },
      {
        q: 'Rule zero says a system that would be fully relational must manage its database through its own relational capabilities. What does that gateway claim rule out?',
        options: [
          'A system that stores tables but keeps a separate, non-relational mechanism for administering the database — it cannot satisfy rules 1-12.',
          'A system that fails physical data independence — rule 8’s shield, dropped.',
          'A system that fails logical data independence — rule 9’s shield, dropped.',
          'A system without a comprehensive data sublanguage — rule 5 unmet.',
          'A system whose catalog is not itself stored as tables — rule 4 unmet.',
        ],
        answer: 0,
        explain:
          'Option 0 is right. Rule zero is the honesty clause, and the pinned census says it plainly: any system that cannot manage itself relationally cannot satisfy rules 1-12. So a system whose own administration lives outside the relational machinery — through private non-relational back doors — fails the gateway, no matter how well it stores tables for its users. Options 1 through 4 each name a real failure, but a failure of a numbered rule audited in its own right. Rule 8 is physical data independence — Chapter 1’s everyday shield. Rule 9 is logical data independence — the rarer direction of the same ladder. Rule 5 is the comprehensive data sublanguage Chapter 3 delivers. Rule 4 is the online catalog that must itself be relational. The question asked what rule zero itself rules out — the escape hatch of administering the database by non-relational means — and each numbered distractor is a downstream consequence, not the gateway claim.',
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
            q: 'Recount the film-club rosters cold. How many tuples and how many attributes does each relation carry? What two laws does every relation obey? And where did the seat catch the first glimpse of a key?',
            solution: [
              'Take member as pinned: 5 tuples over 3 attributes — mid, name, city — running m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi.',
              'So, loan as pinned: 5 tuples over 4 attributes — mid, film, genre, due — running (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02).',
              'Now state the two laws: the set law — a relation is a set of tuples, no duplicates, witnessed by the mids unique in member and the rows unique as pairs in loan — and the domain discipline — every member tuple carries 3 values and every loan tuple 4, each drawn from its attribute’s declared domain.',
              'Check the key first pass: because the mids never repeat, mid already behaves as an identifier inside member — the glimpse seat 2.4 finishes.',
              'Hence the census line: member 5×3, loan 5×4, two laws, one identifier glimpsed — the tables the whole unit walks on.',
            ],
            answer: 'member 5×3; loan 5×4; the set law and the domain discipline; mid glimpsed as the identifier.',
          },
          {
            q: 'Replay the algebra census on the pinned rosters — one line per operation, with its count and its witness: σ city=Pune, σ city=Delhi, π name, π city, π genre, the union of the two city selections, the difference that finds who has no loan out, the product, and the join.',
            solution: [
              'Take the member side first: σ with city = Pune returns 2 tuples, Ana and Cara; σ with city = Delhi returns 2, Bala and Esha; π over name returns all 5 — the names never repeat — while π over city collapses 5 to 3: Pune, Delhi and Nashik.',
              'So, the loan side: π over genre collapses 5 to 3 — classic, drama and thriller, the classic column’s repeats absorbed by the set law.',
              'Now the set operations: the union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5 — legal because both sides carry the same arity, the union-compatibility discipline; and the difference census returns {m5}: Esha alone has no loan out.',
              'Check the machines: the product member × loan counts 5 × 5 = 25 tuples, every member paired with every loan; the natural join member ⋈ loan counts 5 — Cara doubled, carrying her 2 loans, and Esha dropped, carrying none.',
              'Hence the plumbing: ρ renames so pipeline stations can be told apart, ← names temporaries, and closure — every output a relation — is what lets any of these feed the next.',
            ],
            answer: 'σ 2 and 2; π 5, 5→3, 5→3; the union 4 under the arity law; the difference {m5}; × 25; ⋈ 5 with Cara doubled and Esha dropped.',
          },
          {
            q: 'State the tuple-calculus query for the loans due 03-02, give its answer, mirror it in the domain calculus, and name the two censuses the seat kept: the equivalence and the quantifier split.',
            solution: [
              'Take the tuple calculus: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$ — bind whole tuples of loan and keep those whose due date is 03-02.',
              'So, its answer as pinned: 2 loans walk out — Sahib on m1 and Vastra on m3.',
              'Now the domain mirror: bind the attribute values instead — the films for which there exist a mid, a genre and a due date forming a loan row with that due date — and it names the same 2 films from the one shared attribute.',
              'Check the equivalence census: every algebra expression has a calculus mirror and every calculus query an algebra translation — the two voices are one language in two accents, which is why the walks must agree.',
              'Hence the quantifier census: the tuple calculus binds whole tuples with t ∈ loan; the domain calculus binds attribute values with ∃ and ∀ — the existential for existence claims, the universal for all-rows claims.',
            ],
            answer: '2 loans — Sahib (m1) and Vastra (m3); the domain walk names the same 2 films; completeness both ways; tuples bound whole, attributes bound by ∃ and ∀.',
          },
          {
            q: 'Rebuild the key census cold. What does the patron roster’s name column do to the name’s keyhood? Which two attributes survive as candidates? Why is {pid, name} refused? And what do the screening roster and the m9 loan add?',
            solution: [
              'Take patron as pinned: 5 tuples over 4 attributes, with the name column holding 4 distinct values — Ravi appears twice — so the name cannot identify a patron: the repeat kills the key.',
              'So, the survivors: pid and email each identify all 5 patrons — two candidate keys, and the club may choose either as the primary.',
              'Now the refusal: {pid, name} does identify every patron, but it contains {pid}, so it is a superkey only — a candidate key is a minimal superkey, and minimality is the craft.',
              'Check the screening roster: 4 tuples across 2 halls × 2 hours, where hall alone repeats and hour alone repeats — only the composite {hall, hour} names one screening.',
              'Hence the cross-table promise: every loan mid exists in member, so referential integrity holds — and the proposed loan for m9, a mid member has never heard of, is refused because the row would dangle.',
            ],
            answer: 'Ravi twice kills the name; pid and email the candidates; {pid, name} a superkey only; {hall, hour} the composite; the m9 loan refused.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A cousin club has five members: (c1, Ila, Pune), (c2, Jai, Delhi), (c3, Kiran, Pune), (c4, Lalit, Delhi), (c5, Mohan, Pune). Run the census on this fresh roster: π city, σ city=Pune, σ city=Delhi, and the union of the two selections. Then say why σ city=Pune(member) ∪ σ genre=classic(loan), on our own pinned rosters, would be refused even before it ran.',
            solution: [
              'Take the cousin roster as stated: 5 tuples over the same 3 attributes — id, name, city — with Pune riding 3 rows and Delhi riding 2.',
              'So, π over city collapses 5 to 2 — Pune and Delhi — a deeper collapse than the film club’s 5→3, because the cousin’s city column carries only 2 distinct values.',
              'Now the selections: σ with city = Pune returns 3 tuples — Ila, Kiran and Mohan — and σ with city = Delhi returns 2 — Jai and Lalit.',
              'Check the union: 3 + 2 = 5, every member survives, and the count is honest because the two selections are disjoint — no cousin lives in both cities — with both sides of arity 3, the compatibility discipline satisfied.',
              'Hence the refusal in the second half: σ city=Pune(member) has arity 3 and σ genre=classic(loan) has arity 4, so that union is not even well-formed — the arity law refuses it before any tuple is counted, and the cousin’s clean 5 is what a legal union looks like.',
            ],
            answer: 'π city → 2; σ Pune → 3; σ Delhi → 2; the union → 5 over disjoint sides; the cross-arity union refused before it runs.',
          },
          {
            q: 'A projectionist’s log keeps reel(hall, slot, film) with four tuples: (Screen 1, 18:00, Sahib), (Screen 1, 21:00, Sahib), (Screen 2, 18:00, Sahib), (Screen 2, 21:00, Ravan). Walk the S9-style key identification: test every single attribute, test the pairs, name the candidate keys, and say what the triple {hall, slot, film} is.',
            solution: [
              'Take the cousin as stated: 4 tuples over 3 attributes, a roster small enough that every subset can be tested by eye.',
              'So, test the singles: hall repeats — Screen 1 rides two rows; slot repeats — 18:00 rides two rows; film repeats — Sahib rides three rows. No single attribute identifies a tuple.',
              'Now test the pairs: {hall, slot} gives the four combinations Screen 1 at 18:00, Screen 1 at 21:00, Screen 2 at 18:00, Screen 2 at 21:00 — each appears once, so the pair identifies; {hall, film} fails at (Screen 1, Sahib) twice; {slot, film} fails at (18:00, Sahib) twice.',
              'Check the triple: {hall, slot, film} identifies trivially, but it contains {hall, slot}, so it is a superkey and not a candidate — minimality is the craft, exactly as {pid, name} was refused for patron.',
              'Hence the verdict: exactly one candidate key, {hall, slot}, chosen as the primary key — with the honest caveat the pinned census also carries: an instance witnesses the failures, but keyness is a promise the schema makes, not a fact four rows can prove.',
            ],
            answer: 'Every single fails; {hall, slot} the one candidate key; {hall, film} and {slot, film} fail on their repeat witnesses; the triple a superkey only.',
            figures: [
              {
                caption: 'The projectionist’s cousin: the reel roster with every repeating single-attribute value marked in red, beside the subset ladder — three singles failing, the pair {hall, slot} identifying as the one candidate key, and the triple reduced to a non-minimal superkey.',
                svg: db2RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'Name the films borrowed by members who live in Pune. Write it as one algebra expression over the pinned rosters, and walk the census at every step of the pipeline.',
            solution: [
              'Take the pipeline in closure order: select the Pune members first — σ with city = Pune over member returns 2 tuples, Ana and Cara.',
              'So, join with loan: the shared mid glues Ana’s 1 loan and Cara’s 2 loans — the join holds 3 tuples, with Cara doubled, the duplication witness riding along, and nobody dropped.',
              'Now project the films: π over film on the 3-tuple intermediate returns Sahib, Vastra and Ravan — three distinct values, so the collapse changes nothing here.',
              'Check the composed whole: $\\pi_{film}(\\sigma_{city = Pune}(member) \\bowtie loan)$ — three operations, each output a relation, each feeding the next; closure is the license that made one line of it.',
              'Hence the answer: the Pune members’ films are Sahib, Vastra and Ravan. And note the honest arithmetic: 2 members became 3 join rows, because Cara’s 2 loans are the join’s doubling witness.',
            ],
            answer: 'π film(σ city=Pune(member) ⋈ loan) → Sahib, Vastra, Ravan — 3 films off a 3-tuple join.',
          },
          {
            q: 'Match each film-club witness to the Codd rule it audits: (a) the m9 loan refused; (b) pid reaching any patron value; (c) the member table itself — all data as table values; (d) σ city=Pune wearing SQL syntax one chapter ahead; (e) Chapter 1’s two shields, physical and logical, returning as rules.',
            solution: [
              'Take the audit as pinned: rule zero the gateway, then rules 1-6 for representation and rules 7-12 for manipulation and independence.',
              'So, (c) first: the member table itself — every fact the club stores sits as a value in a table — is rule 1, the information rule, and it is the rule the unit’s tables satisfy outright.',
              'Now (b): pid reaching any patron value — table, key and column — is rule 2, guaranteed access, the identification promise written as a compliance rule.',
              'Check (a): the m9 loan refused because its mid would dangle is integrity declared in the schema rather than programmed — rule 10, integrity independence.',
              'Hence (d) with (e): σ city=Pune one chapter from wearing industry syntax is rule 5’s own promise — the comprehensive data sublanguage through which every relational capability is reachable; and the two shields returning are rules 8 and 9 — physical data independence and logical data independence, Chapter 1’s ladder written into the ledger.',
            ],
            answer: '(c) rule 1; (b) rule 2; (a) rule 10; (d) rule 5; (e) rules 8 and 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the projection collapse (seat 2.2’s ground) and the item on the composite screening key (seat 2.4’s ground). Using the unit’s dependency graph, plan a minimal restudy route. Which seats do you revisit, in what order? And what does each hop recap?',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 2.1 → 2.2 → 2.3 → 2.4 → 2.5, with the cross edges 2.2 → 2.4 (the join leans on the mid match) and 2.3 → 2.5 (rule 5 audits both voices).',
              'So, the first miss points at seat 2.2 — but the projection collapse IS the set law at work, and the set law was earned on the 2.1 rosters, so the route opens at 2.1: member 5×3, loan 5×4, the mids unique, the law stated cold.',
              'Now the second miss points at seat 2.4. And the cross edge says its nearest neighbor is 2.2: the join glues tables on shared mids, and the mid discipline is the first pass at identification. So restudying the join on the way from 2.2 to 2.4 recaps both misses at once.',
              'Check what the route can skip: neither miss touches the calculus — 2.3 is the algebra’s echo, and it can wait — and the audit — 2.5 — stands on the promises rather than the mechanics, so it waits too.',
              'Hence the minimal route: 2.1 → 2.2 → 2.4, entered through the cross edge the join already opened — the rosters and the law first, the operations with π’s collapse re-walked second, the identification craft third.',
            ],
            answer: 'Restudy 2.1 → 2.2 → 2.4 in dependency order; skip 2.3 and 2.5 this pass.',
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 2.1 → 2.2 → 2.3 → 2.4 → 2.5 plus the cross edges 2.2 → 2.4 and 2.3 → 2.5, with this run’s two missed seats marked in red and the restudy route 2.1 → 2.2 → 2.4 read straight off it.',
                svg: db2RDependencySvg(),
              },
            ],
          },
          {
            q: 'Produce the members with no loan out three ways: (i) as one algebra expression over the pinned rosters, walking the census at each step; (ii) as a tuple-calculus query; (iii) and name the key discipline the whole question silently leans on.',
            solution: [
              'Take the algebra route: project both sides to arity 1 first — π over mid on member returns 5 distinct mids, and π over mid on loan returns 4, Cara’s two loans collapsing to one mid under the set law.',
              'So, the difference: $\\pi_{mid}(member) - \\pi_{mid}(loan)$ holds exactly {m5} — and the arity-1 projections were not decoration: member − loan is refused outright, arity 3 against arity 4, the compatibility discipline again.',
              'Now finish the pipeline: join {m5} back to member — $\\pi_{name}((\\pi_{mid}(member) - \\pi_{mid}(loan)) \\bowtie member)$ — and the name that walks out is Esha, the pinned difference census: she alone has no loan out.',
              'Check the calculus mirror: $\\{t \\mid t \\in member \\wedge \\neg\\exists s\\,(s \\in loan \\wedge s.mid = t.mid)\\}$ — the negated existential says no loan row carries this member’s mid, and the same tuple walks out: Esha, m5.',
              'Hence the discipline underneath: the mids-unique promise inside member — without it, a member with no loan out would not be a property of a member at all, and both routes would be ill-defined. Identification is what makes the difference meaningful.',
            ],
            answer: 'π name((π mid(member) − π mid(loan)) ⋈ member) → {Esha}; the calculus mirror agrees on m5; the mids-unique discipline underneath.',
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions and concurrency control. Map each subject to where Unit 2 touched it, and to where the book takes it deeper.',
            solution: [
              'Take the ledger as the rung’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the relational algebra is this unit’s own ground — proved operation by operation on the film club, σ through ⋈ with ρ and ← for plumbing — the deepest touch of the six.',
              'Now SQL: named at the doorstep as the algebra’s industrial voice — rule 5’s sublanguage arriving — with Chapter 3 owning the full treatment. And the ER model stands upstream as the design notation whose drawings these tables are the target of, revisited when the design chapters open.',
              'Check normalization: seeded in the identification craft — superkeys, candidate keys, the minimality discipline, {pid, name} refused for containing {pid} — which the design chapters grow into the one-fact law’s theory.',
              'Hence the last two: transactions and concurrency control entered as the audit’s manipulation promises — rule 7’s high-level insert, update and delete — and wait in the engine chapters, where the transaction manager census Chapter 1 took will meet them. Unit 2 is the rung’s ground floor, and every line above it stands on the model just reviewed.',
            ],
            answer: 'Algebra proved here; SQL one door ahead; ER upstream; normalization seeded in the keys; transactions and concurrency waiting in the engine chapters.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 2.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson2R: Lesson = {
  id: 'db-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
    'the unit census: five seats, five engines — the film club, the algebra proved, the calculus mirror, the identification craft, the Codd audit',
    'the concept map walked edge by edge: the tables → the set law → the operations → the declarative mirror → the identification promise → the audit',
    'the bloodlines: the set law (the dedup witness at π), closure (every output a relation), the declarative mirror (completeness)',
    'the week plan: one seat per day in census order, the map redrawn from memory on day 6, the doorstep on day 7',
    'the doorstep: chapter 3 SQL, the algebra’s industrial voice — rule 5’s sublanguage arriving, the where-clause a calculus predicate',
  ],
  objectives: [
    'recite the unit census seat by seat with every engine-checked count',
    'walk the concept map edge by edge and name each edge',
    'recall the three bloodlines and their witnesses',
    'price the exam cousins cold across all five seats',
    'state the chapter 3 doorstep honestly',
  ],
  prerequisites: [
    'db-relations-tuples-keys',
    'db-relational-algebra-proved',
    'db-relational-calculus',
    'db-identification-craft',
    'db-codd-twelve-rules',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}

// ---------------------------------------------------------------------------
// Chapter 2 export
// ---------------------------------------------------------------------------

export const chapter2: Chapter = {
  number: 2,
  slug: 'the-relational-model',
  title: 'The Relational Model',
  summary: 'This chapter turns plain tables into mathematics you can trust. A relation is a set of tuples over domains, with the atomic-value law keeping every cell indivisible — think of a class register where each box holds exactly one fact. The relational algebra is then proved operation by operation on our own film-club world: selection picks the Pune rows, projection keeps one column, the set operations respect the arity discipline, the cartesian product and the natural join show their duplication and drop-out witnesses, and closure composes the steps into a recipe. The relational calculus is the declarative mirror — you describe the answer instead of the steps (tuple and domain flavors, the completeness equivalence). The identification craft names every row honestly: superkeys through candidate and composite keys to the foreign key\'s referential promise. And Codd\'s twelve rules are audited with rule zero, the way a school checks its own rule chart.',
  status: 'complete',
  lessons: [
  lesson21,
  lesson22,
  lesson23,
  lesson24,
  lesson25,
  lesson2R
  ],
  plannedLessons: [],
}
