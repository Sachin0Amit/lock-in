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
