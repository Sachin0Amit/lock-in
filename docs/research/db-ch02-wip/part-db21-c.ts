import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Every attribute draws its values from a **domain**: the set of permitted values for that attribute, declared with the schema and fixed exactly as the attribute list is. member’s three attributes give it three domains — call them the mid domain, the name domain and the city domain; loan has four, adding the titles, the genres and the due dates. A domain is a type in the fullest sense: the mid domain is the set of identifiers the club issues, the name domain the set of permitted names, the city domain the set of cities the club will record. When a tuple fills a position, the value must come from that position’s domain — so a tuple is not merely an ordered list; it is an ordered list of typed positions, drawn one value per well.' },
  { kind: 'figure', caption: 'The domain census for member: three domain wells — the ids the club issues, the permitted names, the cities — and the tuple (m3, Cara, Pune) drawing one value from each. The city well holds only 3 lived values for 5 tuples (Pune repeats for Ana and Cara, Delhi for Bala and Esha); the domain itself is larger. Below, the atomic-value law refuses a set-valued cell.', svg: db21DomainSvg() },
  { kind: 'para', text: 'Two distinctions the figure makes visible, and both are examination staples. First, lived values against the domain: today’s city column holds 3 distinct values — Pune, Delhi, Nashik — because Pune repeats for Ana and Cara, and Delhi for Bala and Esha; the domain itself is every city the club would ever record, of which today’s instance lives on only 3. Lesson 2.2’s projection is exactly the act of listing a domain’s lived values, and its census — 5 tuples collapsing to 3 values — is already pinned for that seat. Second, every member tuple carries exactly 3 values, one per well: the engine’s census again, now seen as what it truly is — an arity check, position by position, domain by domain. The degree tells you how many wells there are; the tuple tells you how many draws it makes; and the two counts must agree.' },
  { kind: 'para', text: 'Now the law that keeps the cells honest. A domain is **atomic** if each of its elements is an indivisible unit — a thing the model agrees to store whole and never to take apart. The test is not about the value’s internal structure; it is about how the database uses the value. A due date like 03-02 is atomic if the club treats a due date as one thing, asked about whole; it stops being atomic the day the queries start splitting it into day and month to compute on the parts — at which point the honest design gives the parts their own attributes. The classic failure is the set-valued cell, and our own club shows why it tempts: Cara has two films out, so why not one row with a films column holding {Vastra, Ravan}? Because that cell’s domain would be sets of titles — its elements have subparts, the subparts are what every real question is about, and every answer becomes a little parsing job before it can begin.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the atomic-value law', text: 'The domains of a relation’s attributes must be atomic: each element of each domain is an indivisible unit, so far as the database is concerned. The test is use, not substance — a value is atomic exactly when the model stores it whole and the queries treat it whole. Sets of titles are not atomic; one title is.' },
  { kind: 'para', text: 'The relational answer to Cara’s two films is already standing in front of us, and it uses this lesson’s two laws together. The atomic-value law says one film per cell; the set law says a relation may hold as many tuples as the facts require — so Cara’s two discs out are two tuples of loan, (m3, Vastra, thriller, 03-02) and (m3, Ravan, drama, 12-02), distinct rows with nothing duplicated, each stating one clean fact. The set-valued cell is not merely unlawful; it is unnecessary. And Esha’s zero discs are zero tuples — absence expressed by the set holding nothing on her side, not by a special value doing absence’s work inside a cell. This is the model’s quiet genius: flat cells, as many rows as the facts need, and the two laws doing between them the work that weaker designs push into the values themselves.' },
  { kind: 'para', text: 'Formally, the whole lesson now closes into one line. Each member tuple is one point of the cartesian product of the three domains, and the relation is the set of points that are currently true:' },
  { kind: 'equation', latex: 'member \\subseteq D_{mid} \\times D_{name} \\times D_{city}', note: 'every member tuple is an ordered triple of values, one from each domain; today’s instance is the 5 points of the product that hold. The degree is the number of factors in the product — 3 for member, 4 for loan.' },
  { kind: 'callout', tone: 'warn', title: 'The null marker, named and deferred', text: 'Real data has holes — a member who declines to give a city, a due date not yet set — and the model has a special null marker for a value that is unknown or does not exist. Nulls are honest trouble: they make counting and comparing subtle, and the SQL chapters price that trouble properly. This chapter’s club is kept null-free on purpose, so that the laws land clean; when you meet nulls for real, you will meet them standing on a structure you already own.' },

  { kind: 'heading', text: 'Keys: A First Pass' },
  { kind: 'para', text: 'Ask the model’s most practical question: what names a row? If the clerk wants to change Cara’s city, the instruction must pick out exactly one tuple of member — and ‘the row that says Cara’ will not do, because nothing in the model forbids a second Cara from enrolling next season. The attribute that does the picking is called a **key**, and in member the answer is pinned and engine-checked: the mid column carries 5 distinct values across 5 tuples — m1, m2, m3, m4, m5, each exactly once — so a mid names exactly one member row. Say ‘the member with mid m3’ and no ambiguity survives. mid identifies every member tuple, and that identification is worth a declared status with a printing convention of its own.' },
  { kind: 'para', text: 'The convention is old and simple: in print, the primary key is underlined inside the schema — $member(\\underline{mid},\\ name,\\ city)$ — and the underline says two things at once: every tuple’s mid is unique, no two rows sharing one value, and every tuple’s mid exists, no row lacking one. It is worth being precise about what the underline is: a designer’s declaration, made in the schema, which the engine then enforces on every instance — not a discovery the engine makes on its own. The attribute list alone would never tell you mid is special; city is every bit as much an attribute, and city repeats — Pune twice, Delhi twice — which is exactly why city cannot name a row. The key is a promise the schema makes, the uniqueness census is the engine checking the promise against today’s five tuples, and the promise is only as good as the census behind it.' },
  { kind: 'para', text: 'The same column name in the other relation is not a key, and seeing why is the sharpest thing this section teaches. loan’s mid column repeats: m3 rides two rows — Cara’s Vastra and Cara’s Ravan — so ‘the loan with mid m3’ fails to name a row; it names two. The ledger’s own identification is subtler, and the engine checked it: the loan rows are unique as pairs — no (mid, film) combination repeats — so the thread that names a loan row is a composite of two attributes. Whether that pair is the right key, or merely one candidate among several, is a genuine craft question with real design consequences, and it is not this lesson’s to settle. The full identification craft — superkeys, candidate keys, alternate keys, and the foreign key that points loan’s mid at member’s mid — is lesson 2.4’s whole subject, named here honestly and deferred there. This lesson keeps only the first fact: a relation needs something that names its rows, and in member that something is mid.' },
  { kind: 'callout', tone: 'warn', title: 'The first column is not automatically the key', text: 'Examiners love this superstition. Nothing about being first, being shortest, or being a number makes an attribute a key: mid names member because the mids happen to be unique — the census of 5 rows against 5 distinct values — and it fails for loan because m3 repeats there. And the underline is a declaration the designer is accountable for: underline an attribute whose values repeat, and the engine will refuse honest data on the altar of a bad promise. The full test — uniqueness plus minimality — is lesson 2.4’s; the habit of demanding the census first starts here.' },
  { kind: 'callout', tone: 'insight', title: 'The whole chapter runs on this thread', text: 'The mid thread tinted in this lesson’s first figure is the chapter’s circulatory system. Lesson 2.2’s join will build every combined fact — Ana and her Sahib, Cara and her two discs — by matching member’s mid values against loan’s; lesson 2.4 will name the discipline that keeps the two mid columns honest about each other, the foreign key; and when the data grows, keys are what let one row be found once and changed once — chapter 1’s one-fact-once contract, kept enforceable. Identification is not bookkeeping before the real work. It is the real work, wearing its simplest face.' },

  { kind: 'heading', text: 'The Contract Repriced: Schema Holds, Instance Moves' },
  { kind: 'para', text: 'Chapter 1’s deepest distinction — the schema versus the instance, the type versus the value, lesson 1.2’s contract — now lands on the film club, and lands harder because the club has laws underneath it. The **schema** is what the club declared once: member(mid, name, city) with its three domains and mid underlined as the key; loan(mid, film, genre, due) with its four — degree fixed, domains fixed, key declared. It is a type definition, and like any type it does not care which values exist. The **instance** is what exists now: these particular 5 tuples in each relation, a snapshot with a timestamp. Tomorrow the world moves — Ana relocates to Delhi, a sixth member enrolls — and the instance moves with it: her update rewrites one value inside one tuple, the insertion adds a whole tuple, and member’s cardinality goes from 5 to 6. The schema does not move at all. The type outlives every value it ever held, and that is precisely the property that lets programs outlive the data.' },
  { kind: 'para', text: 'Stand where the chapter now stands. You own the objects — relation, tuple, attribute, domain, degree, cardinality — the two first laws — the set law and the atomic-value law — and the first idea of a key. Lesson 2.2 walks through the next door and proves the relational algebra on this exact club: select picks rows, project picks columns and collapses the city column’s five tuples to its three values, the set operations combine whole relations, the cartesian product pairs every member with every loan — 25 pairs — and the join keeps only the matched ones: 5 tuples, Cara doubled, Esha dropped, exactly as the engine pinned them. Lesson 2.3 shows the calculus saying the same things declaratively; lesson 2.4 returns to build the identification craft in full; lesson 2.5 audits Codd’s twelve rules; the review walks it all again from above. Every one of those lessons assumes today’s five words the way algebra assumes numbers.' },
  { kind: 'para', text: 'One last turn of the examination lens, because this seat genuinely is the standing opener. GATE CSE Section 9’s database line and UGC NET’s Unit 4 open their relational questions with identification: here is a relation — name its degree, its cardinality, a tuple, an attribute, the domain a value draws from, the attribute that names a row. The quiz and exercises below rehearse exactly that dress: five options, one pinned answer, distractors built from the neighbouring ideas that look like the right ones. Answer them without looking back, then look back — the club is small enough that ‘I think’ is always one count away from ‘I know’. The mathematics starts in earnest in the next lesson, and it starts on today’s five tuples.' },
  { kind: 'terms', items: [
    { term: 'domain', def: 'the set of permitted values for one attribute, declared with the schema. member’s city draws from the city domain; today’s instance lives on 3 of its values — Pune, Delhi, Nashik.' },
    { term: 'atomic domain', def: 'a domain whose elements are indivisible units so far as the database is concerned — stored whole, queried whole. Sets of titles are not atomic; one title is.' },
    { term: 'primary key', def: 'the attribute, or attributes, whose value names each tuple — unique in every row, present in every row. member’s key is mid: 5 tuples, 5 distinct mids. In print: $member(\\underline{mid},\\ name,\\ city)$.' },
    { term: 'relation schema', def: 'the type: the relation’s name, its attribute list, the domains they draw from, and the key declaration — written once and held. $member(\\underline{mid},\\ name,\\ city)$.' },
    { term: 'relation instance', def: 'the value: the actual set of tuples at one moment — member’s 5 tuples today. Instances move; the schema holds.' },
  ] },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The film club’s loan relation is pinned in this lesson. What are its degree and its cardinality?', options: [
      'Degree 3 and cardinality 5 — mid, film and genre over five rows.',
      'Degree 4 and cardinality 4 — the four members who hold a disc out.',
      'Degree 4 and cardinality 5 — mid, film, genre and due over five rows.',
      'Degree 5 and cardinality 4 — five attributes over the four borrowing members.',
      'Degree 4 and cardinality 3 — the three genres classic, drama and thriller.',
    ], answer: 2, explain: 'The degree counts the attributes — mid, film, genre and due — so loan’s degree is 4; the cardinality counts the tuples on hand today, and the ledger holds 5: Ana’s Sahib, Bala’s Ravan, Cara’s Vastra, Cara’s Ravan and Divya’s Sahib. Option 0 drops the due attribute and so reads member’s shape. Option 1 counts the 4 distinct borrowing mids, but Cara rides two rows, so the tuples number 5, not 4. Option 3 swaps the two words and invents a fifth attribute no census supports. Option 4 confuses the cardinality with the genre census — the 3 distinct genres, classic, drama and thriller, are what the genre column collapses to, not the row count.' },
    { q: 'A clerk retypes Cara’s loan row (m3, Vastra, thriller, 03-02) a second time into the loan relation. What does loan hold afterwards, and why?', options: [
      'Six tuples — a retype is an insertion like any other, and files grow.',
      'Six tuples, but only until a nightly cleanup deletes the duplicate.',
      'Five tuples — the second copy is stored, but queries are taught to skip it.',
      'Five tuples — a relation is a set, a set holds each element at most once, and the retype is refused outright.',
      'Ten tuples — every existing row is duplicated to keep the ledger balanced.',
    ], answer: 3, explain: 'The set law is the whole answer: (m3, Vastra, thriller, 03-02) is already an element of loan, a set admits an element at most once, and the retype changes nothing — the cardinality stays 5. Option 0 thinks in file terms, where appending is always possible — precisely the habit chapter 1 priced. Option 1 invents a cleanup service; nothing needs deleting, because nothing was admitted. Option 2 describes a bag with the duplicates hidden from queries — that is real SQL’s honest looseness, not the pure model this chapter teaches. Option 4 is arithmetic without a law behind it: duplicating every row is not anything the model or any file system does.' },
    { q: 'Which one of the following would violate the atomic-value law if used as a single attribute of the film club’s relations?', options: [
      'due — the date 03-02, stored whole and asked about whole.',
      'genre — short strings such as classic, drama and thriller.',
      'mid — the indivisible identifiers m1 through m5.',
      'film — one title per row, such as Vastra.',
      'titles — a column holding the set {Sahib, Vastra} of all the discs a member has out.',
    ], answer: 4, explain: 'The atomic-value law demands that each element of a domain be an indivisible unit so far as the database is concerned. A set of titles is not: {Sahib, Vastra} has subparts, every real question — which disc, what genre, when due — is a question about the subparts, and the honest design splits it into rows, exactly as the club does with Cara’s two tuples. Options 0 to 3 each hold one value used as one thing: a date treated whole, a genre string, an identifier, a title — all atomic in this club’s use. The tempting one is option 0, since a date plainly has internal structure — but atomicity is about use: so long as the club never splits 03-02 into day and month to compute on the parts, the domain is atomic.' },
    { q: 'mid is declared the primary key of member, but the same attribute name is NOT the primary key of loan. What is the exact reason?', options: [
      'member’s five tuples carry five distinct mids, so mid names each row; loan’s mid column repeats — m3 rides two rows — so mid alone names nothing unique there.',
      'mid is the first attribute in both schemas, and the first attribute is only allowed to be a key in the relation where it was declared first.',
      'member has degree 3 and loan has degree 4, and keys are only permitted in relations of degree 3.',
      'mid is underlined in member(mid, name, city), and the underline forces the column’s values to be unique everywhere the column name appears.',
      'Every loan mid exists among the member mids, and existence is the same property as uniqueness.',
    ], answer: 0, explain: 'A key must identify. member’s mid column holds 5 distinct values over 5 tuples — m1, m2, m3, m4, m5, each exactly once, the engine’s uniqueness census — so a mid names exactly one member row; loan’s mid column reads m1, m2, m3, m3, m4, so ‘the loan with mid m3’ names two rows, and mid fails the very test it passed in member. Option 1 is the first-column superstition — position carries no such privilege. Option 2 invents a degree restriction that has never existed. Option 3 has the underline backwards: the underline is a designer’s declaration that the engine enforces on that relation’s instances; it forces nothing anywhere else, and it is accountable to a census that loan’s mid column fails. Option 4 confuses referential integrity — every loan mid exists in member, true, and lesson 2.4’s foreign-key thread — with uniqueness; existence and uniqueness are different promises.' },
    { q: 'Next season the club admits a sixth member, and Ana moves her home from Pune to Delhi. According to the schema-versus-instance contract, what changes and what holds?', options: [
      'The schema must be redeclared with six attributes, because the club now has six members.',
      'The schema member(mid, name, city) holds; the instance moves — the enrolment adds a tuple (cardinality 5 to 6), and Ana’s update rewrites one value inside her tuple.',
      'The schema must be redeclared, because a value inside an existing tuple has changed.',
      'The cardinality stays 5, because an insertion and an update cancel each other out.',
      'The degree rises to 4, because the sixth member needs somewhere to live in the type.',
    ], answer: 1, explain: 'The schema is the type — attribute list, domains, key declaration — and none of it mentions how many members exist or where Ana lives; the instance is the value, and values move. The enrolment inserts one whole tuple, so member’s cardinality goes 5 to 6; Ana’s move rewrites one value inside her existing tuple, changing no count at all. Options 0 and 4 confuse the headcount with the type: the degree is fixed by the attribute list, and a sixth member is a sixth row, not a fourth column. Option 2 makes the classic schema-versus-instance error — updates change values, and the schema never hears about them. Option 3 invents an arithmetic with no meaning: insertions and updates are independent events, and nothing cancels.' },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Census the club. For member and for loan, state the degree, the cardinality and the count of stored values; then give the club’s total stored values across both relations.', solution: [
        'Take member as pinned: 5 tuples over the three attributes mid, name and city — degree 3, cardinality 5.',
        'So, count its stored values: every tuple carries one value per attribute, giving $5 \\times 3 = 15$ stored values in the member relation.',
        'Now, take loan as pinned: 5 tuples over mid, film, genre and due — degree 4, cardinality 5 — hence $5 \\times 4 = 20$ stored values.',
        'Check the arity behind the arithmetic: the engine verified every member tuple carries exactly 3 values and every loan tuple exactly 4, so the counts hold row by row.',
        'Hence the whole club today prices at $15 + 20 = 35$ stored values across two relations — auditable by hand, exactly as designed.',
      ], answer: 'member: degree 3, 5 tuples, 15 values; loan: degree 4, 5 tuples, 20 values; 35 stored values in all.' },
      { q: 'The listing trap. A tutor lists member in the order m3, m1, m5, m2, m4 and claims the club ‘changed its relation’; a clerk retypes (m4, Divya, Nashik) into member and claims the club ‘grew by a tuple’. Audit both claims against the set law.', solution: [
        'Take the tutor’s listing first: it shows the same five tuples — (m1, Ana, Pune), (m2, Bala, Delhi), (m3, Cara, Pune), (m4, Divya, Nashik), (m5, Esha, Delhi) — merely in a different order.',
        'So, by the set law, no order lives among the tuples: two listings of the same set denote the same relation, and the tutor’s claim is false — nothing changed.',
        'Now, take the clerk’s retype: the proposed new tuple is $(m4, Divya, Nashik)$, which member already holds as an element.',
        'Check the refusal face of the same law: a set holds each element at most once, so the retype is refused outright and the cardinality stays 5 — the club grew by nothing.',
        'Hence both claims fail for one reason: the relation is the set of its tuples, not a listing, and not a bag that can hold a fact twice.',
      ], answer: 'Both claims are false — the reorder denotes the same relation, and the retype is refused; member still holds exactly 5 tuples.' },
    ] },
    { level: 'L2', questions: [
      { q: 'The identification audit. Show that mid names every tuple of member, show that the same attribute fails to name tuples of loan, and state where the full craft of identification lives.', solution: [
        'Take member’s mid column: the 5 tuples carry m1, m2, m3, m4 and m5 — 5 distinct values, each exactly once, the engine’s uniqueness census.',
        'So, any mid names at most one member tuple and every tuple has one: mid identifies every row, which is the key promise — written $member(\\underline{mid},\\ name,\\ city)$.',
        'Now, take loan’s mid column: it reads m1, m2, m3, m3, m4 — only 4 distinct values across 5 tuples, because m3 rides two rows, Cara’s Vastra and Cara’s Ravan.',
        'Check what that breaks: ‘the loan with mid m3’ names two rows, so mid alone cannot be loan’s key; the ledger’s rows are unique as (mid, film) pairs, a composite thread.',
        'Hence the full identification craft — superkeys, candidate keys, alternates, and the foreign key pointing loan’s mid at member’s mid — is lesson 2.4’s subject, as the grid shows.',
      ], answer: 'mid is member’s key (5 rows, 5 distinct mids, each seen once); mid fails for loan (m3 twice) — the composite craft is lesson 2.4’s.', figures: [
        { caption: 'The key-first-pass grid: member with 5 rows and 5 distinct mids, each seen exactly once (emerald ticks); loan with m3 riding two tinted rows — mid alone does not identify a loan row, and the composite craft is lesson 2.4’s subject.', svg: db21KeyGridSvg() },
      ] },
      { q: 'The domain audit. Name the domains of member and of loan, count the lived values in the city domain, and explain why 5 tuples give only 3 lived city values — then say why a films column holding {Vastra, Ravan} would break the atomic-value law.', solution: [
        'Take member’s attributes one by one: mid draws from the ids the club issues, name from the permitted names, city from the cities the club records — 3 domains for degree 3.',
        'So, loan needs 4 domains: the ids again, the titles the shelf holds, the genres, and the due dates.',
        'Now, count the city well’s lived values: the 5 member tuples carry Pune — Ana and Cara — Delhi — Bala and Esha — and Nashik for Divya alone: 3 distinct values for 5 tuples, the projection census pinned for lesson 2.2.',
        'Check the atomic-value law on the proposed films column: its elements would be sets of titles, and sets have subparts — not indivisible units.',
        'Hence the club keeps one film per cell — Cara’s two discs are two tuples of loan — and the domain stays atomic, as the panel shows.',
      ], answer: 'member: 3 domains; loan: 4; the city domain lives on 3 values (Pune, Delhi, Nashik) for 5 tuples; a set-valued films column breaks the atomic-value law.', figures: [
        { caption: 'The domain census panel: member’s three wells, with the tuple (m3, Cara, Pune) drawing one value from each; the city well holds 3 lived values for 5 tuples, and the atomic-value law refuses the set-valued cell {Sahib, Vastra}.', svg: db21DomainSvg() },
      ] },
    ] },
    { level: 'L3', questions: [
      { q: 'The contract on the club. State member’s schema and today’s instance; then say, for each event — Ana moves from Pune to Delhi, and a sixth member enrols — what moves, what holds, and what the cardinality does. Why does the degree never move?', solution: [
        'Take the schema: $member(\\underline{mid},\\ name,\\ city)$ — degree 3, domains declared, key underlined; a type, declared once.',
        'So, the instance today is the pinned 5 tuples — Ana, Bala, Cara, Divya and Esha — a snapshot with a timestamp.',
        'Now, price Ana’s move: an update rewrites one value inside one tuple, (m1, Ana, Pune) becoming (m1, Ana, Delhi) — the cardinality stays 5, and no line of the schema moves.',
        'Check the enrolment: an insertion adds a whole tuple, new mid and all — the cardinality goes 5 to 6, the instance moves again, and the schema still holds.',
        'Hence the degree cannot move because it is a schema fact, fixed by the attribute list and not by the rows: the type outlives every value it holds, which is what lets programs outlive the data.',
      ], answer: 'Ana’s move: one value rewritten, cardinality 5. The enrolment: one tuple added, cardinality 6. The schema — degree 3 — holds throughout.', figures: [
        { caption: 'The schema-versus-instance panel: the schema card member(mid, name, city) declared once above; two instance snapshots below — today’s 5 tuples, and the instance after Ana moves to Delhi, one cell rewritten, cardinality still 5. The schema does not move.', svg: db21SchemaSvg() },
      ] },
      { q: 'Audit a rival design. A rival club keeps one table, entry(mid, name, city, films), where films holds the set of titles out — so Cara’s row reads (m3, Cara, Pune, {Vastra, Ravan}) and Esha’s reads (m5, Esha, Delhi, {}). Name every law of this lesson the design breaks, and rebuild the same facts relationally.', solution: [
        'Take the films column first: its elements are sets of titles — {Vastra, Ravan} has subparts — so the domain is not atomic, and the atomic-value law is broken.',
        'So, look at Esha’s row next: the empty set is a value doing absence’s work, where the model expresses no-discs-out by holding no tuple in a lending relation at all.',
        'Now, check the arity discipline: entry has degree 4 with one column doing the work of a whole relation, so every question about one disc becomes a parse of a cell rather than a read of a row.',
        'Rebuild relationally: member(mid, name, city) with degree 3, and loan(mid, film, genre, due) with degree 4 — Cara’s two discs become two tuples, Esha’s zero become zero tuples, every cell atomic, every row a set member.',
        'Check the census: the rival prices at $5 \\times 4 = 20$ stored values but cannot answer ‘which discs are due on 03-02?’ without opening sets; ours price at $15 + 20 = 35$ across two relations and answer it by reading rows — the two 03-02 dues are Ana’s Sahib and Cara’s Vastra.',
        'Hence the two laws are not decoration: flat cells plus as many rows as the facts need do cleanly what the set-valued cell does dirtily.',
      ], answer: 'The rival breaks the atomic-value law with set-valued cells and misuses arity to smuggle a relation inside a column; the rebuild is member + loan, with Cara’s two films as two tuples and Esha’s absence as zero tuples.' },
    ] },
  ] },
]
