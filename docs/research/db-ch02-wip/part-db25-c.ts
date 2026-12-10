import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The audit’s deepest finding is the one the engine pinned before a word of this lesson was written: rules 8 and 9 are not new promises at all. They are chapter 1’s two shields — physical and logical data independence — returned with audit numbers on them. The ladder that chapter built, external views over a conceptual schema over a physical schema, now carries the census at two of its gaps, and the map is worth one picture before the lesson closes. Everything the audit scored as *carried* is carried exactly here.' },
  { kind: 'figure', caption: 'The independence map: the Pune view {Ana, Cara} at the top, the conceptual schema (member and loan, keys and constraints) in the middle, the physical files at the bottom — rule 9’s shield between the views and the conceptual schema, rule 8’s shield between the conceptual and the physical; the pinned cross-reference that the audits share chapter 1’s shields.', svg: db25IndependenceMapSvg() },
  { kind: 'para', text: 'Read the map from the bottom up, the way damage travels. A new index, a re-clustered file, a changed page size — changes in the Operating Systems book’s territory — rise and stop at rule 8’s band: nothing above breaks. An attribute added to member, a relation split by a redesign — conceptual changes — rise and stop at rule 9’s band: the Pune view still selects name and city from member and never knew the phone attribute existed. The club’s three-part addresses from rule 2 ride on top of both shields, and that is the whole design: the address member + m2 + city works because no layer below it is allowed to leak upward. The census did not invent these protections — it numbered them, so that a system can be asked about each one by name.' },
  { kind: 'heading', text: 'The Rules as a Map, Not a Courtroom' },
  { kind: 'para', text: 'An honest census must end honestly, so state the finding plainly: almost no real system scores all thirteen checks, and Codd knew it when he wrote the columns. The rules were written for a market of exaggerated claims, and their purpose was never to crown a perfect product — it was to give buyers, students and engineers a *map* of what the word relational should mean, so that every shortcoming could be named precisely instead of waved at. Our own audit ended the way real ones do: witnessed, carried, untested — three honest grades, no inflated ones. A system that fails rule 11 but passes rules 1 through 10 is not a fraud; it is a system with a precisely known gap, and a buyer who knows exactly what to ask next.' },
  { kind: 'para', text: 'For the working engineer, the map is a standing checklist. When a system claims relational, the census tells you exactly what to demand: ask where the constraints live (rule 10), whether a back door exists (rule 12), whether the catalog is queryable (rule 4), what happens to the applications when the storage is rebuilt (rule 8). Each question is a line of the ledger, and a vendor’s answer either names the rule or reveals the gap. That is the census as an *identification set* — the same role it plays in the examination hall, where the questions come dressed as matches.' },
  { kind: 'callout', tone: 'exam', title: 'The GATE S9 and UGC NET lens', text: 'This book’s examination ledger — GATE CSE Section 9 and UGC NET Unit 4 — names its lines as ER model, relational algebra, SQL, normalization, transactions, concurrency control. This lesson serves the identification line: the twelve-rule census is a standing MCQ bank. Match the number to the demand — which rule is distribution independence (11), which is the back-door ban (12). Place a witness against its rule — a refused dangling insert is rule 10, a queryable catalog is rule 4, a set-level update is rule 7. And remember the gate: rule zero precedes the count, and no system that cannot manage itself relationally can satisfy 1–12. The pairing questions are the pinned favourite: rule 8 with the physical shield, rule 9 with the logical.' },
  { kind: 'callout', tone: 'insight', title: 'A partial score is an honest score', text: 'The deepest habit this lesson teaches is the three-grade verdict. Real audits end with *witnessed*, *carried* or *untested* — and the third grade is a finding, not an apology. The club’s census could not test rule 3 (no null rides the roster) or rule 11 (one site), and saying so is what makes the other eleven lines trustworthy. An audit that cannot record untested has a score to sell; one that can has a map to give.' },
  { kind: 'para', text: 'And with the census run, the chapter itself is complete — worth one look back at its shape. Lesson 2.1 fixed the objects: relations as sets of tuples over domains. Lesson 2.2 proved the algebra on them, operation by operation, on our own roster. Lesson 2.3 found the declarative mirror and the completeness that ties the two. Lesson 2.4 crafted the identification discipline — superkeys, candidate keys, the composite craft, the foreign-key promise. And this lesson turned all of it outward, into the compliance question the world asks of the model. The spine is set: the relational model as mathematics, and now as a census. The Unit 2 review consolidates the whole chapter, and chapter 3 opens the door this lesson kept naming — SQL, the industrial voice of everything above.' },
  { kind: 'terms', items: [
    { term: 'physical data independence', def: 'rule 8 — chapter 1’s physical shield: the storage may change (files, indexes, pages) while nothing above the physical level breaks.' },
    { term: 'logical data independence', def: 'rule 9 — chapter 1’s logical shield: the conceptual schema may change while the external views hold.' },
    { term: 'integrity independence', def: 'rule 10 — the constraints are declared in the language and held in the catalog, never re-coded in each application; our witness: the m9 refusal.' },
    { term: 'distribution independence', def: 'rule 11 — one site or many, the applications see no difference; the distributed echo, owned by the Distributed Systems arc.' },
    { term: 'nonsubversion', def: 'rule 12 — no route around the declared constraints; a back door makes the constraints decorative.' },
    { term: 'set-level manipulation', def: 'rule 7 — inserts, updates and deletes land on sets of tuples, never row by row; the algebra’s set law as a system promise.' },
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
      explain: 'Rule zero is the gate: the system must manage itself through its own relational capacities — the catalog as tables, the constraints in the language, the views through the algebra — because a system that cannot manage itself relationally cannot satisfy rules 1–12, whatever its marketing says. Option 0 fails: encryption is a security property, nowhere in the census — rule zero is about self-management, not secrecy. Option 1 fails: candidate keys belong to the identification craft of seat 2.4, and nothing demands exactly one — the patron roster carried two, pid and email. Option 2 fails: distribution is rule 11’s territory, and even there the demand is transparency about sites, not multi-site existence — one site is perfectly legal. Option 3 fails: rule 6 asks the opposite — the theoretically updatable views must be updatable through the system.' },
    { q: 'Under rule 2, which address reaches the genre of Cara’s Vastra loan in the film club?',
      options: [
        'The relation loan by itself — naming the table is enough.',
        'Table loan, plus the key (m3, Vastra), plus the column name genre.',
        'Table member, plus the key (m3, Pune), plus the column name genre.',
        'The physical position of the row — row 3 of the loan file.',
        'The value thriller itself — a value addresses itself.',
      ],
      answer: 1,
      explain: 'Rule 2’s guarantee is the 2-promise riding a three-part address: the table name names the world, the key names the tuple, the column name names the slot — loan + (m3, Vastra) + genre → thriller. Option 0 fails: the table alone names a whole set of tuples, not one value. Option 2 fails twice: member holds no genre column at all, and Pune is Cara’s city value, not a key of either relation. Option 3 fails: rule 2 promises a logical address, never a physical position — physical placement is exactly what rule 8’s shield keeps out of sight. Option 4 fails because it is circular: to find thriller by its value you must already have found the cell; the address must work from names and keys, not from the answer.' },
    { q: 'The club’s ledger refuses the insert of a loan row carrying mid m9, because no member row carries that mid. Which rule does this refusal witness, and where does the rule say the constraint lives?',
      options: [
        'Rule 3 — the m9 should have been written as a blank.',
        'Rule 7 — the insert should have been applied to a set.',
        'Rule 10 — integrity independence: the constraint is declared in the language, not hand-coded in the applications.',
        'Rule 11 — the refusal depends on which site holds the member relation.',
        'Rule 1 — a value like m9 may not sit in a table cell.',
      ],
      answer: 2,
      explain: 'The refusal is the referential promise enforcing itself: every loan mid must exist in member — the census held over all 5 loan rows — and the m9 row dangles, so the declared constraint refuses it. That is rule 10 in action: the constraint lives in the language and the catalog, enforced by the system, never re-coded in each application. Option 0 fails: null is the missing-value marker, and writing a blank where a reference belongs is precisely the disease rule 3 forbids, not a cure. Option 1 fails: rule 7 governs the shape of change — sets, not row-by-row walks — and this insert was refused, not mis-shaped. Option 3 fails: rule 11 asks that site placement be invisible above; this refusal is about reference, not location. Option 4 fails: m9 is a perfectly legal atomic value for a cell — representation is not the breach; the dangling reference is.' },
    { q: 'Chapter 1 built two shields into its three-schema ladder. How do rules 8 and 9 map onto them — the pinned cross-reference?',
      options: [
        'Rule 8 is the logical shield; rule 9 is the physical shield.',
        'Both rules 8 and 9 are the physical shield, stated twice for emphasis.',
        'Rule 8 is the view-updating shield; rule 9 is the catalog shield.',
        'Rule 8 is the physical shield — storage may change while nothing above breaks; rule 9 is the logical shield — the conceptual schema may change while the views hold.',
        'Rules 8 and 9 belong to the representation block with rules 1–6.',
      ],
      answer: 3,
      explain: 'The audits share the shields: rule 8 is chapter 1’s physical data independence — changes to files, indexes and page layouts, the Operating Systems book’s chapter 7 ground, never break the conceptual level — and rule 9 is the logical shield, changes to the conceptual schema never breaking the external views. The engine pinned exactly this cross-reference. Option 0 swaps the two rungs of the ladder. Option 1 fails: the two rules name two different ladder gaps, not one gap twice. Option 2 fails: view updating is rule 6 and the catalog is rule 4 — neither is an independence shield. Option 4 fails: rules 8 and 9 head the manipulation-and-independence block, rules 7–12; the representation block is rules 1–6.' },
    { q: 'A vendor’s club-sized system enforces its referential promise in the query language, but ships a bulk-load utility that writes loan rows with the constraint switched off. Which rule does the utility break, and why?',
      options: [
        'Rule 12 — nonsubversion: a route around the declared constraints makes them decorative.',
        'Rule 5 — the utility should have been written in the comprehensive sublanguage.',
        'Rule 2 — the utility reaches values without the three-part address.',
        'Rule 6 — the utility bypasses the views.',
        'Rule 4 — the utility forgets to update the online catalog.',
      ],
      answer: 0,
      explain: 'Rule 12, nonsubversion: if the system offers any route — a lower-level language, a bulk utility, a back door — that can evade the constraints declared in the language, then the constraints guard nothing, because the m9-style dangling row can always arrive by the unguarded door. Option 1 fails: rule 5 demands that one comprehensive language exist and cover definition and manipulation — the problem is not which language the utility speaks, but that it silences the constraint. Option 2 fails: guaranteed access is about addressing values, not about permission to write. Option 3 fails: views are derived tables, and writing base relations without going through a view is normal, not a breach. Option 4 fails: the catalog is metadata, and rule 4 does not demand that every writer update it by hand — the breach here is the bypassed constraint, not a stale catalog.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Sort each demand to its rule number, using the ledger’s two blocks as the map: (a) every value — even the metadata — is a table value; (b) inserts, updates and deletes land on sets of tuples; (c) the storage may change while nothing above breaks; (d) the metadata is tables in the database; (e) no back door exists around the declared constraints; (f) one missing-value marker, uniformly handled.',
        solution: [
          'Take the two blocks as the sorting frame: rules 1–6 police what the database IS — the representation block; rules 7–12 police how it is USED and SHIELDED — the manipulation-and-independence block.',
          'So, the representation demands: (a) is rule 1, information, and (d) is rule 4, the online catalog — both say what the database is; (f) is rule 3, systematic nulls, still a representation demand.',
          'Now, the second block: (b) is rule 7, set-level manipulation — how changes land; (c) is rule 8, physical independence — the first shield; (e) is rule 12, nonsubversion — the back-door ban.',
          'Check the census arithmetic: six demands, six distinct rules — 1, 7, 8, 4, 12 and 3 — and the ledger’s own pin that the twelve rules are pairwise distinct keeps the sort honest.',
          'Hence the mapping: (a) 1 · (b) 7 · (c) 8 · (d) 4 · (e) 12 · (f) 3.',
        ],
        answer: '(a) 1 · (b) 7 · (c) 8 · (d) 4 · (e) 12 · (f) 3.' },
      { q: 'Walk the 2-promise to three values of the club world, giving the full three-part address each time: (i) Bala’s city; (ii) the genre of the loan row (m3, Vastra); (iii) the due date of the loan row (m4, Sahib).',
        solution: [
          'Take the address shape from rule 2: table name + key + column name — the key names the tuple, the column names the slot, the table names the world.',
          'So, (i) Bala’s city: the table is member, the key is m2 — the mid names Bala’s tuple, the key discipline of seat 2.1 — and the column is city; the address member + m2 + city reaches Delhi.',
          'Now, (ii) the loan rows are unique as (mid, film) pairs, so the pair is the natural key of loan: the address loan + (m3, Vastra) + genre reaches thriller.',
          'Check (iii) the same way: loan + (m4, Sahib) + due reaches 12-02 — the second classic loan of the roster.',
          'Hence the three addresses: member + m2 + city → Delhi · loan + (m3, Vastra) + genre → thriller · loan + (m4, Sahib) + due → 12-02 — every value reachable by name, key and column, never by physical position.',
        ],
        answer: 'member + m2 + city → Delhi · loan + (m3, Vastra) + genre → thriller · loan + (m4, Sahib) + due → 12-02.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Rule 5 demands one comprehensive sublanguage. (a) List the duties the one language must cover. (b) Name the two mathematical cores this chapter already owns for it, and the equivalence that ties them. (c) Ask the 03-02 question in both registers and give the answer both ways.',
        solution: [
          'Take the census of duties from rule 5: the one language must define (the relations and their domains, declared once), manipulate (query, insert, update, delete — on sets), constrain (the keys and the referential promises), name views (derived tables addressed like base tables) and authorize (who may read or write what) — definition and manipulation in one voice.',
          'So, the two cores are the relational algebra of seat 2.2 — σ, Π, ⋈, ∪, −, ×, ρ and the assignment arrow — and the relational calculus of seat 2.3, in tuple and domain flavors; the completeness census ties them: every algebra expression has a calculus mirror and back.',
          'Now, ask the 03-02 question procedurally: select from loan the rows with due = 03-02 — the set of 2 loans, Sahib for m1 and Vastra for m3 — and the calculus asks the same by binding whole tuples or shared attributes.',
          'Check both registers agree: 2 loans due 03-02, Sahib (m1) and Vastra (m3) — the equivalence is exactly rule 5’s mathematical license for a single language.',
          'Hence one language can carry both registers because the two cores are provably the same power — and the industrial voice of that language is chapter 3’s SQL, named here as the doorstep and not opened early.',
        ],
        answer: 'Duties — define, manipulate, constrain, view, authorize; cores — the algebra (seat 2.2) and the calculus (seat 2.3), tied by completeness; the 03-02 question returns Sahib (m1) and Vastra (m3) — 2 loans — in both registers.',
        figures: [
          { caption: 'Rule 5’s one-language census: the algebra (seat 2.2) and the calculus (seat 2.3) feeding one comprehensive sublanguage, its five duties listed beneath, and the door marked — chapter 3’s SQL, the industrial voice, named but not opened.', svg: db25SublanguagePanelSvg() },
        ] },
      { q: 'The club reorganizes twice. (i) The loan table’s rows are physically re-clustered by film, and a new index is built — which rule shields the applications, and at which gap of chapter 1’s ladder? (ii) A phone attribute is added to member — which rule shields the Pune-members view? (iii) State the pinned cross-reference that makes the two rules chapter 1’s shields.',
        solution: [
          'Take change (i): re-clustering rows and adding an index are changes to how the data physically lives — files, indexes, pages, the Operating Systems book’s chapter 7 ground — and they touch nothing logical.',
          'So, the shield for (i) is rule 8, physical data independence, standing at the gap between the conceptual schema and the physical schema: the storage changes, nothing above breaks.',
          'Now, change (ii): adding an attribute to member is a conceptual change — the frame itself moves — and the Pune-members view, built on name and city, still holds; the shield is rule 9, logical data independence, at the gap between the external views and the conceptual schema.',
          'Check the pinned cross-reference: rule 8 is chapter 1’s physical shield and rule 9 its logical shield — the audits share the shields; the ladder is the same ladder, now carrying two rule numbers.',
          'Hence (i) rule 8 at the conceptual–physical gap; (ii) rule 9 at the views–conceptual gap; (iii) the audits share chapter 1’s two shields.',
        ],
        answer: '(i) Rule 8 — the physical shield, at the conceptual–physical gap. (ii) Rule 9 — the logical shield, at the views–conceptual gap. (iii) The pinned cross-reference: the audits share chapter 1’s shields.',
        figures: [
          { caption: 'Rules 8 and 9 on chapter 1’s ladder: the Pune view {Ana, Cara} at the top, the conceptual schema (member and loan with their keys) in the middle, the physical files at the bottom — rule 9’s shield between views and conceptual, rule 8’s between conceptual and physical.', svg: db25IndependenceMapSvg() },
        ] },
    ] },
    { level: 'L3', questions: [
      { q: 'Score the club world against the full census — rule zero and rules 1 through 12, one honest line each — naming the witness where the verdict is a pass and the honest reason where it is not.',
        solution: [
          'Take the gate first: rule zero — the club’s schema, keys and referential promise live in the ledger’s own language and catalog, so the gate passes and the count may begin.',
          'So, the representation block: rule 1 passed (member and loan — 5 tuples each, degrees 3 and 4, every value in a cell); rule 2 passed (the 2-promise: loan + (m3, Vastra) + genre → thriller); rule 3 untested (no null rides either roster — recorded honestly); rule 4 passed (the schema as 7 catalog rows); rule 5 passed at the core (the 03-02 question in both registers — 2 loans); rule 6 passed on the simple views (the Pune view {Ana, Cara} takes an insert unambiguously).',
          'Now, the manipulation-and-independence block: rule 7 passed (σ city = Pune returns the set {Ana, Cara} — 2 tuples); rules 8 and 9 carried by chapter 1’s shields; rule 10 passed (every loan mid exists in member; the m9 row refused); rule 11 untested (the club runs at one site — the distributed echo belongs to the Distributed Systems arc); rule 12 passed (no second door exists around the ledger’s constraints).',
          'Check the ledger’s own census as you go: twelve rules, pairwise distinct, plus the gate — 13 checks, and every verdict above names a witness or an honest reason, never a guess.',
          'Hence the full score: the gate passes; rules 1, 2, 4, 5, 6, 7, 10 and 12 witnessed; rules 8 and 9 carried by the chapter’s shields; rules 3 and 11 untested on this world — a partial score recorded as a partial score, which is the census working as designed.',
        ],
        answer: 'Gate passed; witnessed — 1, 2, 4, 5, 6, 7, 10, 12; carried by chapter 1’s shields — 8, 9; untested — 3 (no nulls on the roster) and 11 (one site).',
        figures: [
          { caption: 'The full ledger the score walks across: rule zero as the gate band, the representation block (rules 1–6, blue) and the manipulation-and-independence block (rules 7–12, emerald), each rule numbered with its demand in one line.', svg: db25RuleLedgerSvg() },
        ] },
      { q: 'A colleague’s club-sized system enforces the referential promise — every loan mid must exist in member — only inside its lending application: each application re-codes the check by hand, and a bulk-load utility skips it entirely. (a) Which rules fail, and why does rule zero fail first? (b) Walk the m9 insert through this system. (c) What does our ledger’s refusal prove that the colleague’s system cannot?',
        solution: [
          'Take the promise’s home: in our ledger the constraint is declared in the language and held in the catalog — rule 10 — but in the colleague’s system it lives in application code, so rule 10 fails at once.',
          'So, rule zero fails first and deepest: a system that cannot manage itself through its own relational capacities — its constraints outside its own language — cannot satisfy rules 1–12; the census never starts counting.',
          'Now, walk the m9 insert: the lending application that remembered the check would refuse the row — but any application that forgot, and the bulk utility that never had the check, writes (m9, film, genre, due) straight into loan; the row dangles and no component of the system objects.',
          'Check rule 12 against the utility: the bulk-load route is exactly the back door — a pathway that evades the declared constraints — so even the applications’ own checks are decorative, because the dangling row can always arrive by the unguarded door.',
          'Hence our ledger’s refusal proves what the colleague’s cannot: a constraint enforced by the system, at every door — rule 10’s declaration, rule 12’s closure, standing on rule zero’s gate.',
        ],
        answer: 'Rule zero fails first (self-management outside the relational capacities); rule 10 fails (constraints in the applications, not the language); rule 12 fails (the bulk utility is the back door); the m9 row dangles in the colleague’s system and is refused in ours — at every door.' },
    ] },
  ] },
]
