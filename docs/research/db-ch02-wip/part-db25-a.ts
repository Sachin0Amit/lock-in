import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'This lesson is the last content stop of the chapter, and it asks the oldest question the relational model has faced. Chapter 2 has built the model piece by piece: lesson 2.1 fixed what a relation *is* — a set of tuples over typed domains; lesson 2.2 proved an algebra on our own roster; lesson 2.3 found the calculus mirror; lesson 2.4 crafted the identification discipline, from superkeys down to foreign keys. Every one of those lessons described the model as mathematics. None of them yet answers the buyer’s question: when a vendor says the word *relational*, how would anyone check? A model that cannot be checked against running systems is a creed. The relational model, almost alone among data models, carries a built-in check — a numbered census you can hold against any system that claims the name.' },
  { kind: 'para', text: 'The census exists because the name became valuable. E. F. Codd defined the model in his 1970 paper — the landmark the first chapter already banked — and through the 1970s the idea won academically while the ancestors, the hierarchical and network systems, still ran the commercial world. By the middle 1980s the tide had turned so completely that *relational* had become marketing language, stamped on products that kept their old navigational engines under a table-shaped veneer. Codd answered in 1985, in his audit columns in the computer press, with the check this lesson owns: twelve rules, pairwise distinct as the engine pinned them, each one a demand a system either meets or visibly fails. The rules are not a feature list and not a design — they are a **compliance census**, run system by system, claim by claim.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — compliance census', text: 'A **compliance census** is a numbered set of checks, derived from a model’s own promises, that can be run against any implementation claiming the model — each check passes, fails, or is honestly untested. Codd’s census, published in his 1985 audit columns, counts twelve rules plus one rule stated *before* the first, called rule zero because it gates the whole count.' },
  { kind: 'para', text: 'Rule zero deserves its odd number, and it is the honesty clause of the entire census. **Rule zero** says: for any system claimed to be relational, that system must manage its own database through its own relational capacities — its metadata in tables of a catalog, its constraints declared in its language, its views defined by its algebra. The self-reference is the point. A database system is a governor of data; rule zero demands that the governor govern *itself* with the same instrument it offers everyone else. The engine pinned the consequence exactly: any system that cannot manage itself relationally cannot satisfy rules 1–12. A system whose constraints live in application code, or whose schema is kept in a private side file, has already failed the audit before rule 1 is read — the census never even starts counting.' },
  { kind: 'para', text: 'Notice what rule zero does to a piece of chapter 1’s furniture. The data dictionary — the directory of everything the database stores — was described there as the map of the store. Rule zero reprices it: the dictionary is not a side artifact but *tables inside the database*, queried with the same language as the data. And notice what the whole census does to our running world. The film club of this chapter — five members, five loans, the roster every seat has pinned — now becomes the audited party. A census demands a small, fully known system to run against, and the club is exactly that: every rule this lesson audits will be scored, honestly, against member and loan.' },
  { kind: 'table', caption: 'The member relation as the chapter has pinned it in every seat — 5 tuples, degree 3, the mids unique: the key discipline the audit will lean on.', head: ['mid', 'name', 'city'], rows: [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ] },
  { kind: 'table', caption: 'The loan relation — 5 tuples, degree 4; the rows are unique as (mid, film) pairs, so the pair is the natural key the 2-promise will use.', head: ['mid', 'film', 'genre', 'due'], rows: [
    ['m1', 'Sahib', 'classic', '03-02'],
    ['m2', 'Ravan', 'drama', '05-02'],
    ['m3', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Ravan', 'drama', '12-02'],
    ['m4', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'para', text: 'Here is the census as one picture, and the two blocks this lesson will walk. The first block — rules 1 through 6 — is the **representation block**: it polices what the database *is*, the uniformity of its values, the addressability of every one of them, the null discipline, the catalog, the language and the views. The second block — rules 7 through 12 — is the **manipulation and independence block**: it polices how the database is *used and shielded* — set-level change, the two independence shields, the home of the constraints, the distributed echo, and the back-door ban. Rule zero sits above both as the gate. Hold the ledger in view through the walk; every paragraph that follows is one of its lines expanded.' },
  { kind: 'figure', caption: 'Codd’s rule ledger on one plate: rule zero as the violet gate band above the count, the representation block (rules 1–6, blue) and the manipulation-and-independence block (rules 7–12, emerald), each rule numbered with its demand in one line — the census this lesson audits.', svg: db25RuleLedgerSvg() },
  { kind: 'callout', tone: 'historical', title: 'The 1985 audit columns', text: 'Codd spent the years after his 1970 paper proving the model could be made to run — and watching the industry adopt its vocabulary faster than its discipline. His 1985 audit columns, published in the computer press, were the corrective: a numbered test any buyer could run. The twelve rules became the standing vocabulary of relational compliance, and they remain the census this book audits. The engine’s own check is recorded in the pins: twelve rules, pairwise distinct, and the rule-zero honesty that gates them.' },
  { kind: 'heading', text: 'The Representation Block: Rules 1 to 6' },
  { kind: 'para', text: 'The first six rules share one subject: the shape of the stored world. A relational database under these rules has exactly one way of being — every fact a value in a cell, every table a set of tuples, every guarantee expressed in the same terms. Nothing hides in the file structure; nothing is special-cased. Walk the six in order; each generalizes something the chapter has already built, and each will be scored on the club before the section closes.' },
  { kind: 'para', text: '**Rule 1 — information.** Every value in the database, data and metadata alike, is represented in exactly one way: as a value at the intersection of a row and a column of a table. No hidden representations, no second format for special facts, no values living only in the file structure itself. The club passes trivially and completely: member holds 5 tuples over 3 attributes, loan holds 5 tuples over 4, and every one of those values — the mids, the names, the cities, the films, the genres, the due dates — is an atomic value in a cell. The rule’s real teeth are on the metadata side, which is why it pairs with rule 4: when the schema itself is stored, it too must be table values, not a compiler artifact or a diagram kept in a drawer.' },
  { kind: 'para', text: '**Rule 2 — guaranteed access.** Every atomic value must be logically addressable by a three-part address: the table name, the key of the tuple, and the column name. This is the identification craft of seat 2.4 repriced as a promise to the reader. The lesson calls it the **2-promise**, because two of the three parts carry the weight: the key promises that one value names the tuple, and the column name promises that one name picks the slot — the table name merely names the world. On the club it works twice over: member + key m4 + column city reaches Nashik, and loan + key (m3, Vastra) + column genre reaches thriller. Note what the address never contains: a physical position. Rule 2 addresses values logically, which is precisely what makes rule 8’s shield possible later — nothing above the storage may depend on where a value physically sits.' },
  { kind: 'formula', name: 'The guaranteed-access address (the 2-promise)', latex: '\\langle \\text{table},\\ \\text{key},\\ \\text{column} \\rangle\\ \\rightarrow\\ \\text{value}', note: 'Read: the table names the world, the key names the tuple, the column names the slot — together they reach any single value. The key half and the column half are the 2-promise; neither works alone.' },
  { kind: 'para', text: '**Rule 3 — systematic nulls.** Missing values must be supported in one systematic way: a single marker — null — with its own logic, applied uniformly wherever information is absent. The rule’s demand is discipline, not presence: null is never a blank string, never a zero, never a dash typed into a field, because each of those is a *value* that would participate in comparisons as if it were known. A null city is not an empty city; a null due date is not the zeroth of February. Our audit must be honest here: the club’s rosters carry no nulls at all — every member tuple has 3 values and every loan tuple has 4, the domain census of seat 2.1. So the rule is *untested* on this world, and the audit says exactly that rather than inventing a pass.' },
  { kind: 'callout', tone: 'warn', title: 'A blank is not a null', text: 'The standing trap, in examinations and in real schemas alike, is treating null as a formatting question. A blank, a zero, or the word *unknown* stored in a cell is a value — it compares, it joins, it groups. Null is the system’s own marker for *value absent*, with comparison logic of its own; a query for members whose city is not Pune must say what it means about the null case before it can be answered at all. Rule 3 demands the discipline be systematic precisely so that such questions always have a rule to resolve them.' },
  { kind: 'para', text: '**Rule 4 — the online catalog.** The database’s description of itself — its schema, its constraints, its views — must be available inside the database, in tables, queryable with the same language as the data. This is chapter 1’s data dictionary repriced as law: the dictionary is not documentation kept beside the store; it *is* the store, wearing its own addressability. The club’s own schema, written as catalog rows, looks exactly like data — and that is the point. The catalog below is itself a relation: 7 rows, one per attribute of the club’s two tables, with the key discipline marked in the role column. A query against it is a query like any other, which is rule zero working in miniature.' },
  { kind: 'table', caption: 'The club’s catalog — rule 4’s witness: the schema itself, stored as 7 table rows and addressable like any data.', head: ['table', 'attribute', 'role'], rows: [
    ['member', 'mid', 'key — names the member tuple'],
    ['member', 'name', 'value'],
    ['member', 'city', 'value'],
    ['loan', 'mid', 'key part · references member'],
    ['loan', 'film', 'key part'],
    ['loan', 'genre', 'value'],
    ['loan', 'due', 'value'],
  ] },
  { kind: 'para', text: '**Rule 5 — the comprehensive sublanguage.** The system must support at least one language that is comprehensive: it defines the relations, manipulates them, declares their constraints, names their views and holds their authorization rules — definition and manipulation in one voice, not a definition utility here and a query tool there. The chapter has already built the mathematics of that language, twice. The relational algebra of seat 2.2 is its procedural core — σ, Π, ⋈, ∪, −, ×, ρ and the assignment arrow — and the relational calculus of seat 2.3 is its declarative mirror, in tuple and domain flavors. The completeness census tied them: every algebra expression has a calculus mirror and back, so one language can carry both registers. The industrial voice of that language is SQL, and it waits behind chapter 3’s door — named here as the doorstep, never opened early.' },
  { kind: 'equation', latex: '\\text{relational algebra}\\ \\equiv\\ \\text{relational calculus}', note: 'The completeness census of seat 2.3: every expression in either core has an exact mirror in the other — the equivalence that licenses one comprehensive sublanguage carrying both the procedural and the declarative register.' },
  { kind: 'para', text: '**Rule 6 — view updating.** All views that are theoretically updatable must be updatable by the system. A **view** is a named derived table — a stored question over the base relations, like the club’s Pune-members view, σ city = Pune over member, which holds exactly {Ana, Cara}. The rule does not demand the impossible: a view is *theoretically updatable* when an insert, update or deletion against it translates unambiguously back to the base tables. The Pune view qualifies — inserting a new Pune member through it can only mean a new member tuple with city Pune. The projection view π city over member does not: it collapses the 5 tuples to 3 cities, and an insert of a city through it cannot know which member to create. Rule 6 demands the system update what is unambiguous; the ambiguous cases belong to the theory of updates, not to this census.' },
  { kind: 'example', title: 'Illustration 1. Audit the film club against the representation block.', steps: [
    'Take the club exactly as pinned: member holds 5 tuples over (mid, name, city) and loan holds 5 tuples over (mid, film, genre, due) — degrees 3 and 4, every value atomic, every value in a cell.',
    'So, rule 1 (information) is witnessed at once: two uniform value grids and no hidden second representation — and rule 4 (the online catalog) is witnessed the same way, because the schema above is itself stored as table rows.',
    'Now, rule 2 (guaranteed access): run the 2-promise twice — member + key m4 + column city reaches Nashik, and loan + key (m3, Vastra) + column genre reaches thriller — table, key, column, value, every time.',
    'Check rule 3 (systematic nulls): no null rides either roster — every member tuple has 3 values and every loan tuple 4 — so the discipline is honestly untested on this world, and the audit records exactly that.',
    'Now, rules 5 and 6: the 03-02 question has been asked in both registers — the algebra and the calculus each return the same 2 loans, Sahib for m1 and Vastra for m3 — and the Pune view {Ana, Cara} takes an insert unambiguously.',
    'Hence the block’s verdict: five rules witnessed on the roster — 1, 2, 4, 5 and 6 — and one, rule 3, untested: a partial score recorded as a partial score.',
  ], answer: 'Witnessed — rules 1, 2, 4, 5 and 6; untested — rule 3, because no null rides the roster.' },
  { kind: 'para', text: 'The representation block closes with an honest score: five of its six rules witnessed on the club’s own rows, and the sixth — the null discipline — untested because the rosters happen to be complete. That is the census behaving exactly as designed. The next block turns from what the database *is* to how it is *changed* and how it is *shielded*, and there the witnesses get sharper: a set that refuses to be walked row by row, a dangling insert that is refused by the system itself, and two shields chapter 1 already built, now returned with audit numbers pinned to them.' },
  { kind: 'terms', items: [
    { term: 'rule zero', def: 'the gate before the count: a system claimed relational must manage its own database through its own relational capacities — catalog as tables, constraints in the language — or none of rules 1–12 counts.' },
    { term: 'compliance census', def: 'a numbered set of checks derived from a model’s own promises, runnable against any implementation that claims the model; Codd’s 1985 census: twelve rules, pairwise distinct, plus the gate.' },
    { term: 'the 2-promise', def: 'rule 2’s guarantee in two halves — the key names the tuple, the column name names the slot; together with the table name they address any single value.' },
    { term: 'online catalog', def: 'rule 4’s demand that the metadata live as tables inside the database, queried with the same language — chapter 1’s data dictionary repriced.' },
    { term: 'comprehensive sublanguage', def: 'rule 5’s demand for one language covering definition and manipulation; the algebra and the calculus are its mathematical cores, chapter 3’s SQL its industrial voice.' },
    { term: 'view', def: 'a named derived table — a stored question over the base relations; the theoretically updatable ones must update through the system (rule 6).' },
  ] },
]
