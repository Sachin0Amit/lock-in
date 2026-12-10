import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The chapter has spent three lessons building the relational model’s machinery. Lesson 2.1 fixed relations as sets of tuples — no duplicates, every row one distinct stored fact, every column typed by its domain. Lesson 2.2 proved the algebra operation by operation on the club’s own rosters, and Lesson 2.3 showed the calculus mirroring every one of those walks declaratively. But notice what all three lessons quietly avoided: not once did we need to say which tuple *was* which. Sigma selected tuples without naming them, pi shrank them, the join paired them by value — anonymous rows were enough. The database cannot stay that relaxed for long. The moment the front desk must fetch exactly one row — this member’s overdue notice, that patron’s programme — the model needs a discipline for pointing at single tuples among equals. That discipline is the subject of this lesson, and it is a craft in the old sense: learnable rules, honest prices, and a ladder to climb.' },
  { kind: 'para', text: 'The reflex answer — a tuple identifies itself by its values — is wrong in an instructive way. No row carries a sign reading “I am unique”. Whether a value distinguishes its row depends entirely on what the *other* rows hold, and the other rows may change tomorrow morning. Identification, properly understood, is not a property of any tuple at all: it is a property of the whole relation, a promise the schema makes about every instance the relation will ever hold — on these attributes, no two distinct tuples will ever agree. That is why the field calls a key a *constraint*: it is a promise the database is made to keep, not a fact any single row can vouch for. Chapter 1’s two-schema contract is doing quiet work here — the schema promises, every instance obeys, and the management system enforces the difference between the two.' },
  { kind: 'para', text: 'The craft runs in two directions, and this lesson walks both, in order. The **inward craft** asks what identifies a tuple inside its own relation, and it climbs a ladder of four words — superkey, candidate key, primary key, alternate key — starting from “anything that identifies” and ending at “the one identifier the enterprise declares”. A refinement of the inward craft deserves an engine of its own: sometimes no single column can identify anything, and the key must be built from two columns at once — the **composite key**. The **outward craft** then asks a different question entirely: what does a tuple promise about tuples in *another* relation? When a loan row names a borrower, something must guarantee that the named member actually exists, and that guarantee — the **foreign key** — is where the model stops being a collection of separate tables and becomes a database.' },
  { kind: 'para', text: 'The engines are our own, as they have been all chapter. The front-desk patron roster — five tuples, four attributes, and one household entered twice under one name — prices the whole key ladder. The evening screening schedule — two halls against two hours — prices the composite key. The chapter’s standing pair, member and loan, returns to price the foreign key, including the one insert the database must refuse. And the counting habit never leaves: every claim in this lesson is a census — distinct values over tuples — and the chapter’s verification engine checked every one of those censuses before a word of this prose was written. When you finish, you should be able to look at any small relation and name its keys the way Lesson 2.1 taught you to name its degree and cardinality: by reading, counting, and deciding.' },
  { kind: 'callout', tone: 'insight', title: 'A key is a property of the whole relation', text: 'Calling a set of attributes a key describes no single row — it prohibits a *pattern across rows*: no two distinct tuples may ever agree on all the key attributes at the same time. The designation is a constraint on the real-world enterprise being modeled, declared once on the schema and honoured by every instance the database will ever hold. It takes two rows to break a key, which is exactly why no one row can establish one — and why the promise belongs to the relation as a whole, never to the tuple.' },
  { kind: 'heading', text: 'The Patron Roster: Climbing the Key Ladder' },
  { kind: 'para', text: 'Here is the seat’s first engine, ours alone. The film club’s front desk keeps a patron roster for the weekly programme mailing: one row per patron on the list, four attributes each. **pid** is the membership number the club issues at sign-up — p1 through p5 on the current roster, never re-used, never re-issued. **name** holds given names only; a decade of misspelt surnames taught the desk to stop asking for them. **email** and **phone** carry the contact details the mailing depends on. Five tuples sit on the roster today, and the interesting household sits on it twice: a father and son, both named Ravi — two membership numbers, two mailboxes, and one landline between them that both rows record.' },
  { kind: 'table', caption: 'The patron roster as the front desk holds it — 5 tuples, 4 attributes, one household entered twice under one given name.', head: ['pid', 'name', 'email', 'phone'], rows: [
    ['p1', 'Ravi', 'ravi.sr@postbox.example', '2531-4400'],
    ['p2', 'Meera', 'meera.n@postbox.example', '2531-4401'],
    ['p3', 'Ravi', 'ravi.jr@postbox.example', '2531-4400'],
    ['p4', 'Sahil', 'sahil.b@postbox.example', '2531-4402'],
    ['p5', 'Tara', 'tara.v@postbox.example', '2531-4403'],
  ] },
  { kind: 'para', text: 'Read the roster as a census, column by column, because every identification claim is a counting claim. The pid column holds p1, p2, p3, p4, p5 — five distinct values over five tuples, so every tuple carries a value no other tuple carries. The email column does the same: five distinct values, one personal mailbox per patron. The name column is the honest one: Ravi, Meera, Ravi, Sahil, Tara — four distinct values over five tuples, with Ravi appearing in both of the household’s rows. And the phone column repeats as well: the value 2531-4400 appears twice, once in each Ravi row, leaving four distinct values over five tuples. Two columns never repeat; two columns do. That one sentence is the raw material from which the whole ladder is built, and the engine’s census pins it: 4 distinct names of 5 tuples, 4 distinct phones of 5 tuples, and two columns standing at 5 of 5.' },
  { kind: 'para', text: 'The figure below sets the roster and the ladder on one board. The two repeating columns wear the warning colour — name cannot identify a tuple because two tuples share it, and neither can phone, for exactly the same reason. The two never-repeating columns wear the colours of what they become: pid, which the club will choose, and email, which waits its turn. Beneath the roster stands the ladder itself — four rungs, widest at the bottom, each rung a stricter promise than the one below it, narrowing from “anything that identifies” up to “the one we point with”.' },
  { kind: 'figure', caption: 'The key ladder priced on the patron roster. Above: the roster with its census verdicts — name and phone each repeat (Ravi ×2, the household landline ×2, 4 distinct of 5) and cannot identify; pid and email each hold 5 distinct of 5. Below: the ladder from the crowded superkey rung, through the minimal candidate rung {pid} · {email}, up to the fork — the chosen primary key {pid} and the alternate key {email}.', svg: db24KeyLadderSvg() },
  { kind: 'para', text: 'Begin at the bottom rung, where every key discussion must start. Say that a set of attributes **identifies** the tuples of a relation when no two distinct tuples agree on all of it — the singleton {pid} clearly qualifies, since two rows cannot share a pid value without being the same row, and so does {email}. Identification, though, survives padding. The set {pid, name} also identifies: any two tuples that differ on pid necessarily differ on pid and name *together*, so the padded set inherits the promise of the lean set inside it. A set that identifies — however bloated — earns the bottom rung’s name: a **superkey**. The rung is wide because it holds every lean identifier and every padded descendant of each, as the roster is about to show.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — superkey', text: 'A set $K$ of attributes is a **superkey** for a relation $r$ if no two distinct tuples of $r$ ever agree on all the attributes of $K$: for any two tuples $t_1 \\neq t_2$ of $r$, $t_1.K \\neq t_2.K$. The condition is about the whole relation at every moment — not about any one tuple, and not merely about today’s rows.' },
  { kind: 'equation', latex: 't_1 \\neq t_2 \\;\\Rightarrow\\; t_1.K \\neq t_2.K', note: 'The superkey law, read right to left: if two tuples agree on every attribute of the key set $K$, they cannot be two distinct tuples — $K$ has pinned them into one. The law is a promise about all pairs of tuples, at every moment the relation will ever hold.' },
  { kind: 'callout', tone: 'theorem', title: 'The superset inflation law', text: 'If $K$ is a superkey of $r$, then every superset of $K$ is also a superkey of $r$. Identification survives padding but never begins with it: no amount of extra columns can repair a set that fails, and no extra column can break a set that already succeeds. The law explains why the superkey rung is the widest and most crowded of the four — and why it is nearly useless for pointing: every bloated set on it hides a leaner identifier inside.' },
  { kind: 'para', text: 'Price the inflation law on the roster, because the price is the point. Since {pid} identifies, every set containing pid identifies: {pid, name}, {pid, phone}, and the full four-attribute set included. Since {email} identifies, so does {email, phone}, and every other set with email aboard. The superkey rung is therefore crowded — the two lean sets, plus every padded descendant of either. One witness deserves a name of its own, because examinations love it: the set {pid, name} identifies all five tuples, yet pid alone already did the whole job, so the name attribute rides along contributing nothing. A passenger like that is an **extraneous attribute**, and a superkey that carries one is exactly what the next rung exists to filter out.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — candidate key', text: 'A **candidate key** is a superkey with no proper subset that is still a superkey — *minimal*, in the strict sense: drop any attribute from it and the identification promise breaks. Every candidate key is a superkey; the reverse fails, as {pid, name} on our roster witnesses. A relation may have several candidate keys, and honest rosters usually do.' },
  { kind: 'para', text: 'The census settles the roster’s candidates, and the argument is pleasingly short. The singleton {pid} identifies and has no proper subset left to drop — the empty set identifies nothing on a five-tuple relation — so it is minimal. The singleton {email} identifies likewise, so it is minimal too. Every two-attribute set fails one gate or the other: {pid, name} and {email, phone} identify but carry passengers, while {name, phone} does not even identify, because the two Ravi rows agree on both columns at once — same given name, same household landline. Nothing wider can be lean, since anything containing pid or email carries the lean identifier inside it. The engine’s census is exact: two candidate keys, {pid} and {email}, and no others.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — primary key and alternate keys', text: 'A **primary key** is the candidate key the designer declares as the principal means of identifying the tuples of a relation — one chosen identifier per relation, recorded on the schema. The candidate keys not chosen are the **alternate keys**: identifiers in reserve, every bit as identifying as the primary, simply not the one the enterprise points with. The choice is a design act, not a discovery — and the underline convention you will meet in the schema diagrams of this lesson’s last third records its outcome.' },
  { kind: 'para', text: 'So the club chooses. The designer underlines pid — the membership number the club itself issues, compact, stable, never re-used, and immune to the spelling accidents that drove the desk to given names in the first place. Email becomes the roster’s alternate key: a perfectly good identifier that lost the election, still on the bench for the mailing lookups that need it, and every bit as identifying as the day it was passed over. Alternateness is a fact about the choice, not about the power — nothing about email weakened when pid was chosen. The ladder now stands complete on the roster: an abundance of superkeys, exactly two candidates, one chosen, one waiting.' },
  { kind: 'example', title: 'Illustration 1. Climb the key ladder on the patron roster.', steps: [
    'Take the roster’s census: name holds 4 distinct values over 5 tuples — Ravi appears twice — and phone holds 4 distinct over 5, the household landline appearing in both Ravi rows.',
    'So, neither name nor phone identifies, and the pair {name, phone} inherits both collisions: the two Ravi tuples agree on name *and* phone simultaneously, so the pair is not even a superkey.',
    'Now, pid holds 5 distinct of 5 and email holds 5 distinct of 5, so both singletons identify; neither has a proper subset to drop, so both are minimal — the two candidate keys.',
    'Check the passengers: {pid, name} identifies — any set containing pid does — but dropping name leaves {pid}, which still identifies, so {pid, name} is a superkey only; the same verdict waits for {email, phone} and for the full four-attribute set.',
    'Hence the ladder on five tuples: superkeys in abundance, candidates exactly two — {pid} and {email} — with the club choosing {pid} as primary and keeping {email} as the alternate.',
  ], answer: 'Candidate keys {pid} and {email}; primary key {pid}; alternate key {email}; {pid, name} a superkey with a passenger — and {name, phone} not a superkey at all.' },
  { kind: 'para', text: 'Pause on what the climb exposed, because the three zones it revealed are the whole craft in miniature, and the exercise set will ask you to draw them. Some sets cannot identify — they fail the first gate outright, as name, phone, and even the pair {name, phone} do. Some identify only by carrying a passenger — they pass the first gate and fail the second, as {pid, name} does. A very few are lean: they identify, and nothing inside them is spare. The candidate keys are the lean sets, and the word *candidate* is honest about what remains even after the census is done: choosing. Before that choice, one warning is owed, because the census hides a seductive shortcut that has misled many a designer.' },
  { kind: 'callout', tone: 'warn', title: 'The today’s-data trap', text: 'A census on one instance can only *suggest* candidates; it cannot confirm them. A column that holds five distinct values today may repeat the day after tomorrow, and a key declared on it then breaks the whole database’s pointing discipline at a stroke. Declaring a key is a promise about every future instance — the designer must believe that something in the enterprise itself guarantees the uniqueness, the way the club’s sign-up procedure guarantees it never issues one membership number twice. The census finds candidates; the enterprise’s own rules decide which candidates can honestly be promised.' },
  { kind: 'callout', tone: 'exam', title: 'How this ground is examined — the first instalment', text: 'GATE CSE Section 9 and UGC NET Unit 4 both keep a standing question on the small-relation key: a five-row table, a repeated value planted in one column, and the ask — which of the following is a candidate key? The planted repeat kills one option, the passenger set ({pid, name}-shaped) kills another, and the near-miss column kills a third. The census habit you have just practised — distinct values over tuples, then the subset check — answers the question inside a minute, and the full trap set waits in this lesson’s close.' },
  { kind: 'terms', items: [
    { term: 'superkey', def: 'a set of attributes on which no two distinct tuples of the relation ever agree; on the patron roster, {pid}, {email}, {pid, name}, {email, phone} and every superset of the first two.' },
    { term: 'candidate key', def: 'a superkey no proper subset of which is still a superkey — the minimal identifiers. The patron roster has exactly two: {pid} and {email}.' },
    { term: 'primary key', def: 'the candidate key the designer declares as the principal identifier — the patron roster’s {pid}, the one attribute the schema underlines.' },
    { term: 'alternate key', def: 'a candidate key not chosen as primary — the roster’s {email}, identifying in reserve, waiting on the bench.' },
    { term: 'extraneous attribute', def: 'an attribute carried inside a superkey without contributing to identification — name inside {pid, name}, the passenger the candidate rung refuses.' },
  ] },
  { kind: 'para', text: 'One column sufficed for the patron roster — twice over, in fact, which is what made its ladder climb so tidy. But the club’s week holds a relation where no single column can identify anything at all, and the craft must climb one more refinement: keys built from two attributes at once. The evening screening schedule is that relation, and its grid — two halls against two hours, one hit film spreading across the cells — prices the composite key.' },
]
