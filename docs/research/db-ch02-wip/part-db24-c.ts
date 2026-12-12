import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'A database schema is more than a list of relation names and attribute lists; it is the list *plus the promises* — which attributes identify, which point elsewhere. Text carries those promises by convention: primary-key attributes are listed first and underlined — patron(pid, name, email, phone) leads with pid, and the underline says why — and the foreign key is named in the declaration. A **schema diagram** carries the same promises graphically, and the notation is small enough to learn in one look. Each relation appears as a box, the relation name at the top, the attributes listed inside. Primary-key attributes are underlined. Foreign-key constraints appear as arrows, drawn from the foreign-key attributes of the referencing relation to the primary key of the referenced relation. That is the whole grammar — boxes, underlines, arrows.' },
  { kind: 'figure', caption: 'The club’s schema diagram. Four relation boxes — member, loan, patron, screening — with primary-key attributes underlined: member’s mid; loan’s composite pair mid and due; patron’s pid; screening’s composite pair hall and hour. One arrow in the pinned world: from loan’s mid, the foreign key, to member’s primary key mid. Each box’s standing is named beneath it.', svg: db24SchemaSvg() },
  { kind: 'para', text: 'Read the plate slowly, because every mark on it is a promise you now know how to price. Member’s mid is underlined — the identifier of Lesson 2.1’s roster, and the target the arrow seeks. Loan’s mid is underlined too, but for a different reason: it is part of loan’s own composite key — the census pinned the ledger’s rows unique as pairs, a borrower and a due date, {mid, due} — and the very same attribute also wears the club’s one arrow, because a column can serve its own relation’s key and another relation’s promise at once. Patron’s pid is underlined while email stands unmarked — deliberately: the alternate key is not in this diagram’s vocabulary, because the underline records the *choice*, not the whole census. Screening wears the distributed underline, one stroke under hall and one under hour: two strokes, one key — the composite craft of the previous section, drawn.' },
  { kind: 'para', text: 'One honesty belongs beside the plate, because the census earned it. Loan’s pair {mid, due} is not the ledger’s only candidate — {mid, film} passes both gates as well: five distinct pairs over five tuples, and neither column alone identifies. The designer chose {mid, due}, because a borrower’s ticket on a date is how the desk speaks, and the choice is exactly that: a choice, legitimate whenever the census offers more than one lean set. The diagram records the outcome, never the argument; the argument is the census you now know how to run. And one custom is worth naming while we are inside the notation: primary-key attributes are listed first wherever the schema’s prose form allows it. The underline is what carries the promise, but the leading position is the field’s oldest courtesy — a reading aid the diagram inherits from the text.' },
  { kind: 'para', text: 'Two disclaimers keep the notation honest. First, the arrow you see is the single-headed foreign-key arrow — the widely used convention, and the one design tools draw; some texts add a two-headed arrow for the general referential-integrity case where the referenced attributes are not a primary key, but that second mark is a notation, not a tool feature, and this book will not lean on it. Second, a schema diagram is not an entity-relationship diagram. The E-R notation of a later chapter has boxes and lines too, and a similar glance, but a different grammar entirely — it describes the enterprise *before* it becomes relations, not the relations themselves. Keep the two languages separate from day one; examinations enjoy confusing them, and so do tired designers.' },
  { kind: 'heading', text: 'Choosing Well: The Identification Discipline' },
  { kind: 'para', text: 'The ladder ends in a choice, and the choice has a discipline. The field’s rule of thumb was learned the hard way: never build a key on a value that changes. The classic warning is the postal address — an address identifies a household beautifully, right up to the day the household moves; then the key that named the row breaks, and every foreign key pointing at that row breaks with it, in a cascade the designer never wanted. A key is a promise about identity, and identity that moves house is not identity. Whatever else a candidate offers, then, ask first: will this value still be this value in ten years? A roster keyed on address is a roster waiting to lose its own rows.' },
  { kind: 'para', text: 'The identifier question has a second act, and our own roster is its witness. In the United States, the social security number works as a person’s candidate key because it is guaranteed never to change; international enterprises, meeting residents who have none, must generate their own identifiers instead — which is precisely what the club’s pid is: an issued number, promising uniqueness because the club’s own sign-up procedure guarantees it. The honesty is that generated identifiers generally keep that promise, with one named exception — when two enterprises merge, both may have issued the same number to different people. Two film clubs merging may each arrive holding their own p1, and the identifiers must be reallocated until the promise holds again. The generated identifier is honest, but its honesty is procedural: it lasts exactly as long as the procedure that guarantees it.' },
  { kind: 'callout', tone: 'insight', title: 'A key is a constraint about the world', text: 'Here is the deep point the whole ladder was climbing toward. A key is not a fact about the data; it is a constraint about the *enterprise* being modeled. The club can promise that pid never repeats, because the club runs its own sign-up desk; it cannot honestly promise that names never repeat, because the world’s Ravis are not the club’s to command. Declaring a key is therefore an act of modelling judgment: the designer looks at a candidate and asks not “is it unique today?” but “does something in the enterprise guarantee it forever?” The database cannot verify the world; it can only keep, mechanically and forever, the promises the designer had the right to make.' },
  { kind: 'para', text: 'This is also why the census habit and the examination habit are the same habit. GATE CSE Section 9 and UGC NET Unit 4 keep a standing trap set on exactly this ground — candidate-key identification on small relations — and the censuses of this chapter are its favourite ammunition. The five-tuple roster with a name column repeating 4 distinct of 5. The two candidate keys hiding behind one obvious column. The passenger set offered as a decoy. The 2 × 2 screening grid where only the pair identifies, three singletons and two pairs all failing. The foreign key asked in the wrong direction. The dangling insert offered as innocent bookkeeping. Every one of these traps is answered by a count — distinct values over tuples, then the subset check — and every count is one step from a printed roster. That is the entire craft, rehearsed until it is reflex.' },
  { kind: 'callout', tone: 'exam', title: 'How this seat serves the ledger', text: 'The exam ledger’s line — “ER model, relational algebra, SQL, normalization, transactions, concurrency control” — has keys as the load-bearing wall under four of its six entries. The ER model’s identifiers become keys at translation; every SQL join you will write in Chapter 3 runs on a declared key; normalization — a later chapter of this book — is defined entirely in terms of keys and what they determine; and the foreign key is the spine of every integrity question the transactions line asks. When Chapter 3 opens the SQL doorstep, the words PRIMARY KEY and FOREIGN KEY will already be yours: the declaration syntax will be new, but the promise underneath it is this lesson, entire.' },
  { kind: 'formula', name: 'The candidate-key law (two gates in one line)', latex: 'K \\text{ is a candidate key} \\;\\iff\\; K \\text{ is a superkey} \\;\\land\\; \\forall A \\in K:\\; K \\setminus \\{A\\} \\text{ is not a superkey}', note: 'Read the conjunction as the two gates: identification on the left of the “and”, minimality on the right. Every key question on a small relation is this one line, counted — the census habit and the law are the same craft.' },
  { kind: 'list', marker: 'disc', items: [
    '**Superkey** — any set that identifies; padding allowed. On the patron roster: every set containing pid or email.',
    '**Candidate key** — a superkey with nothing droppable. The roster’s two: {pid} and {email}.',
    '**Primary key** — the candidate the designer declares. The roster’s {pid}, underlined in the schema.',
    '**Alternate key** — a candidate not chosen. The roster’s {email}, identifying in reserve.',
    '**Composite key** — a candidate of two or more attributes. Screening’s {hall, hour}: one hall at one hour.',
    '**Foreign key** — the outward promise. loan.mid referencing member.mid: every borrower exists, and m9 is refused.',
  ] },
  { kind: 'terms', items: [
    { term: 'composite key', def: 'a candidate key of two or more attributes — neither part identifies alone, together they do, and neither can be dropped; screening’s {hall, hour}, one hall at one hour.' },
    { term: 'foreign key', def: 'an attribute set of one relation whose every value must exist as a primary-key value of the referenced relation — the club’s loan.mid referencing member.mid.' },
    { term: 'referencing relation', def: 'the relation that carries the foreign key and is bound by its promise — loan, in the club’s one arrow.' },
    { term: 'referenced relation', def: 'the relation the foreign key points at, whose primary key the arrows seek — member.' },
    { term: 'referential integrity', def: 'the general promise that values in specified attributes of the referencing relation also appear in specified attributes of the referenced relation; the foreign key is the special case where those attributes are the primary key.' },
    { term: 'schema diagram', def: 'the box-and-arrow picture of a schema: relations as boxes with attributes listed, primary keys underlined, foreign keys drawn as arrows to the referenced primary key.' },
  ] },
  { kind: 'para', text: 'The craft stands complete. Identification began as a schema’s promise — no two tuples agreeing on the key — and the ladder priced the promise’s grades: superkeys in abundance, candidates lean, one primary chosen, alternates benched. The composite refinement taught coordinates: one hall at one hour, a key distributed across two columns that neither column could replace. The foreign key turned the promise outward: every loan’s borrower exists, m9 is refused at the door, and the discipline runs one way — members may go unborrowed, loans may never go unmembered. The choosing discipline closed the craft: never a changing value, prefer the issued identifier, promise only what the enterprise itself guarantees. Lesson 2.5 turns from the model’s craft to the model’s audit — Codd’s twelve rules, the compliance census of everything this chapter built — and the keys you have just learned to declare are among the first promises that audit will check.' },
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
      explain: 'Option 3 is right: {pid, name} identifies, but minimality fails because its proper subset {pid} already identifies, so the set is a superkey only. Option 0 fails at the first gate — name holds 4 distinct of 5 (Ravi twice), so it does not identify at all. Option 1 fails the same minimality gate the right option names. Option 2 misreads the ladder: pid and email are both candidate keys, but the primary key is one chosen candidate — the club chose {pid}. Option 4 inverts the census: a repeated value (the landline, 4 distinct of 5) is exactly what a superkey cannot contain.',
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
      explain: 'Option 1 is right: the four pairs (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) are all distinct — 4 distinct of 4 — and neither column alone identifies, so the pair is minimal. Options 0 and 4 fail the first gate: hall holds 2 distinct of 4, and film holds 2 distinct of 4 (Sahib ×3, Ravan ×1). Option 2 also fails the first gate: (Aurora, Sahib) occurs twice, leaving 3 distinct of 4. Option 3 identifies but carries a passenger — drop film and {hall, hour} still identifies — so it is a superkey, never a candidate.',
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
      explain: 'Option 2 states the schema promise: the declaration binds the relation across every instance it will ever hold, and it takes two tuples to break a key — which is why no single tuple can vouch for one. Options 0 and 1 point the wrong way: values sit in rows, but uniqueness is a pattern across rows, declared once on the schema. Option 3 inverts the contract: the instance changes daily, while the key declaration is made once and must survive every change. Option 4 confuses typing with promising: the domain says what values may appear; the key says they may not repeat.',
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
      explain: 'Option 0 is the referential census: loan.mid is a foreign key referencing member.mid, and m9 belongs to no member row (the census is m1–m5), so the reference would dangle and the constraint refuses the row. Option 1 confuses the film column with the promise — nothing requires a loaned film to be new, and m3’s Vastra loan is irrelevant to the borrower’s existence. Option 2 invents a rule no census supports: Cara of Pune holds two loans at once (m3 appears twice on the ledger). Option 3 answers a question nobody asked — date validity is not the constraint in play. Option 4 invents a cap: cardinalities move, and five standing loans say nothing about a sixth.',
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
      explain: 'Option 4 is the classic warning: keys must be built on values that never (or very rarely) change, and an address fails the moment the household moves — breaking the row’s identity and every foreign key pointing at it. Options 0 and 1 are the discipline’s approved answers: issued identifiers and guaranteed-stable national numbers are what enterprises use when names fail. Option 2 is defensible but weaker — mailboxes change when people switch providers, so an email serves better as an alternate key. Option 3 is sound craft in a different world: coordinates like hall and hour are stable, and they identify exactly when the grid is full.',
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
            'Now, check the pair {name, phone}: the two Ravi tuples agree on name *and* phone simultaneously, so the pair (Ravi, 2531-4400) occurs twice — 4 distinct pairs over 5 tuples.',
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
            'Now, two distinct tuples share that pair, so {hour, film} is not a superkey; the same collision shape kills {hall, film}, where (Aurora, Sahib) occurs twice.',
            'Check {hall, hour}: the four pairs (Aurora, 18:00), (Aurora, 21:00), (Beta, 18:00), (Beta, 21:00) are all distinct — 4 distinct of 4 — so the pair identifies.',
            'Hence the pair passes gate 1, and gate 2 holds as well: hall alone is 2 distinct of 4 and hour alone is 2 distinct of 4, so nothing can be dropped — a candidate key, and composite.',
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
            'So, {name} fails gate 1 — not a superkey; {pid} and {email} each identify all five tuples, and as singletons neither has a proper subset to drop — both are candidate keys.',
            'Now, {pid, name} identifies, because any set containing pid does, but dropping name leaves {pid}, which still identifies — superkey only, with name a passenger.',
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
            'Hence the insert is refused by the foreign-key constraint; the row becomes admissible only if member first gains an m9 tuple — the target must exist before the pointing does.',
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
            'So, statement (C) is the promise verbatim: every value of loan.mid must exist as a value of member.mid; the census confirms it — m1, m2, m3, m3, m4 all land.',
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
