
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
