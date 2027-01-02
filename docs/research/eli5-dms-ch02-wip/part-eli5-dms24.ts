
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
