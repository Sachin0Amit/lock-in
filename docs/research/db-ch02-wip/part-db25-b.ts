import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'The second block changes the question. The first six rules asked what the database is; these six ask what may be done to it, and who is protected when the world underneath it moves. Three of them — rules 7, 10 and 12 — are about the shape and the safety of change itself. The other three — rules 8, 9 and 11 — are independence shields: promises that certain kinds of change simply do not reach the applications. The chapter has already built every piece this block demands; the block is those pieces wearing their audit numbers.' },
  { kind: 'para', text: '**Rule 7 — set-level manipulation.** Insert, update and deletion must be expressible as operations on *sets* of tuples, never as mandatory row-by-row walks. This is the algebra’s set law repriced as a system promise. Every operation in seat 2.2 took relations and returned relations — the closure census — and the same closure must govern change: an update names a set, and the system delivers the set. When the club extends the due date of every classic loan, the change targets the set σ genre = classic over loan — 2 tuples, the two Sahib loans — and no application ever holds a cursor or counts rows in a loop. The set law is what makes a change auditable: the set can be printed, counted and checked before and after, which a million individual row-walks never can.' },
  { kind: 'para', text: '**Rule 8 — physical data independence.** Changes to physical storage — new file layouts, new indexes, rows re-clustered, pages resized — must never force changes in the applications, or anywhere above the physical level. This is chapter 1’s **physical shield**, now with its audit number pinned to it. The three-schema ladder put the physical schema at the bottom: how the data actually lives, a story that bottoms out in the file systems the Operating Systems book’s chapter 7 owns. Rule 8 is the promise that this bottom can be rebuilt — for speed, for space, for new devices — while every view and every conceptual table above it stands unchanged. The club’s ledger could move its loan rows into a different file organization tomorrow, and the address member + m2 + city would still reach Delhi.' },
  { kind: 'para', text: '**Rule 9 — logical data independence.** Changes to the conceptual schema — an attribute added, a relation split, two relations merged — must leave the external views unaffected. This is chapter 1’s **logical shield**, and with rule 8 it completes the pair of independences the audits share: the engine pinned the cross-reference — rule 8 is the physical shield, rule 9 the logical one. The two shields stand at different gaps of the same ladder: rule 9 between the views and the conceptual schema, rule 8 between the conceptual schema and the physical. When the club adds a phone attribute to member, the Pune-members view — built on name and city — must not so much as notice. Independence, in both rules, is measured in one direction only: upward, toward the reader.' },
  { kind: 'para', text: '**Rule 10 — integrity independence.** The constraints — the keys, the referential promises, the domain rules — must be declarable in the language, storable in the catalog, and enforceable by the system, independent of any application. The demand is about *where the constraint lives*. A promise enforced only in application code is not a property of the database; it is a habit of one program, and the next program is free to forget it. Seat 2.4 pinned the club’s referential census: every loan mid — m1, m2, m3, m3, m4 across the 5 rows — names an existing member. And it pinned the witness: an insert carrying mid m9 dangles, and the declared constraint refuses it. That refusal, delivered by the system and not by an application’s politeness, is rule 10 made visible.' },
  { kind: 'callout', tone: 'warn', title: 'Where the constraint lives decides whether it is real', text: 'The audit question for rule 10 is never *does the check exist?* but *who delivers it?* If the answer is “each application, by hand,” then the database has no constraint — it has conventions, and one forgotten check writes a dangling row. Rule 10 demands the promise live in the language and the catalog: declared once, enforced at every door, by the system itself.' },
  { kind: 'para', text: '**Rule 11 — distribution independence.** Whether the database lives at one site or is spread across many, the applications and the language must see no difference — no site names inside the queries, no relocation visible from above. This is the census’s distributed echo, and this book declares its home honestly: the full arc — fragmentation, replication, the transparency ladder — belongs to the Distributed Systems title on this same shelf, and this lesson marks the cross-reference rather than duplicating it. The club’s own audit is honest about the same limit: the ledger runs at one site, so rule 11 is *untested* on our world. A census that records untested as untested is doing its job; one that scores a single-site system as passing rule 11 has stopped auditing and started advertising.' },
  { kind: 'para', text: '**Rule 12 — nonsubversion.** If the system provides a lower-level language, or any route, that can bypass the declared constraints, then the constraints are decorative — and this rule closes that door. The demand is stark: there must be no pathway, anywhere in the system, that can write around the integrity the language declares. A system whose query language refuses the dangling m9 row but whose bulk-load utility accepts it has not enforced the constraint; it has engraved the constraint on the front door and left the back door open. Rule 12 is the census’s honesty about enforcement: a promise with an exception is not a promise, and the m9 refusal must hold at *every* door the system has.' },
  { kind: 'para', text: 'Read the six together and the block’s shape appears. Rule 7 makes change set-shaped; rules 8, 9 and 11 make three kinds of structural change invisible upward; rules 10 and 12 make the declared rules the only game in town — enforced by the system, evadable by no one. What the block protects, throughout, is the reader’s world: the addresses, the views and the language of rules 1 through 6 must survive every change the second block names. That is the whole point of a census — it checks that the promises hold *together*, not one at a time.' },
  { kind: 'example', title: 'Illustration 2. Audit the film club against the manipulation and independence block.', steps: [
    'Take rule 7 first: the club’s changes land on sets — the selection σ city = Pune over member returns the set {Ana, Cara}, 2 tuples, and an update to that set names the set, never a row-by-row walk.',
    'So, rules 8 and 9 next: the pinned cross-reference — rule 8 is chapter 1’s physical shield and rule 9 its logical shield; the audits share the shields, and the club rides the same ladder chapter 1 built.',
    'Now, rule 10: the referential census held — every one of the 5 loan mids (m1, m2, m3, m3, m4) names a member row — and the attempted m9 row was refused by the declared constraint, not by an application’s politeness.',
    'Check rule 11: the club runs at one site, so the distributed echo is untested here — the honest audit says untested and points to the Distributed Systems arc.',
    'Hence the block’s verdict: rules 7, 10 and 12 witnessed on the roster; rules 8 and 9 carried by the chapter’s own shields; rule 11 untested — and rule 12 holds because the ledger has no second door.',
  ], answer: 'Witnessed — 7, 10 and 12; carried by chapter 1’s shields — 8 and 9; untested — 11, one site only.' },
  { kind: 'heading', text: 'The Audit on Our Own Film Club' },
  { kind: 'para', text: 'Now the census runs in full, and on something small enough to check line by line. The audit below scores all thirteen checks — rule zero and rules 1 through 12 — against the club world the chapter has pinned. Each row carries the demand in one line, the club’s own witness, and a verdict. Verdicts come in three honest grades: *witnessed*, where a roster fact shows the rule at work; *carried*, where the rule rests on a shield chapter 1 already built; and *untested*, where this world is too small to exercise the rule at all. A census that cannot say untested is not an audit — it is a brochure.' },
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
  { kind: 'figure', caption: 'Three witnesses from the audit, drawn from the club’s own rows: rule 4’s catalog as tables (the schema of member and loan stored as catalog rows — the metadata queried like the data), rule 2’s 2-promise (the address loan + key (m3, Vastra) + column genre reaching the highlighted value thriller), and rule 10’s refusal (the dangling m9 insert, matched against the member keys m1–m5 and refused).', svg: db25AuditSvg() },
  { kind: 'para', text: 'The first witness deserves its paragraph, because it is the least expected. Rule 4’s demand — the metadata is tables — means the club’s own schema can be *selected from*. The catalog above is not documentation drawn beside the database; it is a relation inside it, with the same addressability as member and loan: the catalog row for member’s mid attribute is itself reached by table, key and column. A new attribute added to loan appears in the catalog as a new tuple, by the same set-level insert of rule 7, through the same language of rule 5. Rule zero is visible here in miniature: the system that describes itself in its own tables can be audited by its own queries — the census can be run on the very system it is auditing.' },
  { kind: 'para', text: 'The second witness is rule 2’s, and it is the census’s most practical line. The 2-promise says any value is reachable by table, key and column — and the club’s two relations make the reach concrete. Member is keyed on mid, so m4 alone names Divya’s tuple, and the city column of that tuple holds Nashik. Loan’s rows are unique as (mid, film) pairs, so the pair (m3, Vastra) names exactly one tuple, and its genre column holds thriller. Neither address knows anything about files, positions or page numbers — which is exactly why rule 8 can move the storage freely: the addresses were never physical in the first place. A three-part logical address is portable by construction, and rule 2 is the promise that makes rule 8 cheap to keep.' },
  { kind: 'para', text: 'The third witness is the refusal, and it carries two rules at once. The attempted insert of a loan row carrying mid m9 fails the referential promise — no member tuple carries that mid — and the failure is delivered by the declared constraint, not by any application. That is rule 10 witnessed: the promise lives in the language and the catalog. And because the ledger has no other write path — no bulk utility, no lower-level door — the same refusal is rule 12 witnessed. One event, two rules: the census often works that way, which is why its rules are pinned pairwise distinct while its witnesses overlap. The audit table can honestly print one witness in two rows, because the witness proves two promises at once.' },
  { kind: 'para', text: 'The fourth witness is the join, and it proves rule 5 rather than merely illustrating it. The question *which members hold which films* is answered by the natural join member ⋈ loan — 5 tuples, with Cara doubled across her 2 loans and Esha absent with none, exactly the drop-out witness of seat 2.2. The same question was asked in the calculus of seat 2.3 and returned the same tuples — and the 03-02 question, asked in both registers, returned the same 2 loans, Sahib for m1 and Vastra for m3. Two mathematical cores, one answer, every time: that completeness is rule 5’s license to demand a single comprehensive language, and chapter 3’s SQL is that language’s industrial voice, waiting behind its door.' },
  { kind: 'para', text: 'Three cross-references close the audit, each declared rather than duplicated. Rule 11’s arc — the distributed transparency ladder — is owned by the Distributed Systems title on this shelf. The physical layer that rule 8’s shield stands over — files, allocation, indexing — is the Operating Systems book’s chapter 7 ground. And the mathematics under the whole census — the set theory of the algebra’s operations, the first-order logic of the calculus’s quantifiers — is owned by the Mathematics shelf; this chapter used both and duplicated neither. The spine keeps its own house and names its neighbours precisely, which is what a spine is for.' },
]
