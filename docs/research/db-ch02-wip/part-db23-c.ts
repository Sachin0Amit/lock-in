import type { Block } from '../../../src/data/library/types'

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
  { kind: 'para', text: 'Walk the three rows of the map slowly, because each teaches a different piece of the translation craft. The σ row is the pattern already met: the selection condition becomes an attribute test beside a membership — $\\sigma_{\\text{city} = \\text{`Pune\'}}(member)$ mirrors as $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{`Pune\'}\\,\\}$, and both walk member’s 5 rows down to the same 2: Ana (m1, Pune) and Cara (m3, Pune). The π row teaches the binder: projection *removes* columns, and in the calculus removing a column means binding its variable as a witness — $\\pi_{\\text{genre}}(loan)$ mirrors as $\\{\\,\\langle g\\rangle \\mid \\exists m,f,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan\\,)\\,\\}$, and the set semantics of the algebra’s projection lives on as the collapse of the witness search: three genres survive — classic, drama, thriller — with m1’s and m4’s shared classic counted once and m3’s two dramas counted once. The ⋈ row teaches pairing: the natural join mirrors as two memberships agreeing on the shared attribute, and its roster walk is the richest of the three — all 5 loans find their members, Cara’s two loans both pair with her single member row (the duplication witness), and Esha, carrying no loan, never appears (the drop-out witness) — 5 tuples both ways.' },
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
  { kind: 'callout', tone: 'warn', title: 'The unsafe expression, read slowly', text: '$\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$ fails one clause at a time. The $\\neg$ sits *on the membership itself*, so the leash is severed, not merely crossed — compare the honest negation $\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{`03-02\'})\\,\\}$, where $t$ is still leashed to loan and only the field test is negated; that safe query returns the 3 loans due on other dates. The examination trap is exactly this costume: a negation *inside* the leash is honest, a negation *on* the leash is unsafe. Ask of every variable: through which positive membership does it reach the data? No answer means no query.' },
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
    { q: 'The expression $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$ is written in which flavor of the relational calculus, and what does its variable range over?', options: [
      'The domain flavor — $t$ ranges over the values of the due attribute’s domain.',
      'The tuple flavor — $t$ ranges over single attribute values, one column at a time.',
      'Neither — the expression is relational algebra, since it contains a selection condition.',
      'The tuple flavor — $t$ ranges over whole tuples of loan, all four attributes at once.',
      'The domain flavor — $t$ ranges over loan’s rows, but the query is unsafe.',
    ], answer: 3, explain: 'The census decides it: the variable is bound by a membership atom $t \\in loan$, and a variable that a membership binds is a *tuple* variable — it stands for whole 4-attribute rows, and the attribute access $t[\\text{due}]$ then reads one field of such a row. Option 0 fails: domain-flavor variables are bound by quantifiers over attribute domains — $\\exists m,g,d$ with $\\langle m,f,g,d\\rangle \\in loan$ — never by a bare $t \\in R$. Option 1 fails twice, naming the tuple flavor and then describing the domain flavor’s discipline. Option 2 fails: algebra composes named operators ($\\sigma$, $\\pi$, $\\bowtie$); a set-builder predicate with a free variable is calculus, and the two never share syntax. Option 4 fails on both halves — the query ranges whole tuples, so it is not the domain flavor, and it is safe, because $t$ is leashed to loan by a positive membership; no quantifier is needed for safety, only for witnesses.' },
    { q: 'Evaluate $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$ on the pinned loan roster. What exactly is the answer?', options: [
      '3 tuples — one per distinct film: Sahib, Ravan and Vastra.',
      '2 tuples — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02).',
      '2 tuples — (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
      '5 tuples — every candidate satisfies $t \\in loan$, so all five rows survive.',
      '1 tuple — the first row whose due field reads 03-02: (m1, Sahib, classic, 03-02).',
    ], answer: 1, explain: 'The walk: the membership clause admits all 5 candidates; the due test keeps exactly the rows reading 03-02 — the m1 Sahib loan and the m3 Vastra loan — so the answer is the 2-tuple set of option 1, the pinned walk. Option 0 confuses the answer with a projection’s collapse — 3 distinct genres is $\\pi_{\\text{genre}}(loan)$’s count, and distinct films never entered this query. Option 2 walks the wrong date: those two rows are the loans due 12-02. Option 3 forgets that $\\wedge$ demands *both* clauses — membership is necessary, not sufficient. Option 4 imports an imperative habit the calculus does not have: there is no *first* match and no early exit — the answer is every tuple satisfying the predicate, however the engine orders its search.' },
    { q: 'In $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{`03-02\'}\\,)\\,\\}$, which variable is free — that is, part of the answer?', options: [
      '$f$ alone — the answer is the set of film values: $\\langle\\text{Sahib}\\rangle$ and $\\langle\\text{Vastra}\\rangle$.',
      '$m$ — every loan carries a member id, so it rides the answer.',
      '$g$ — the genre survives, because every witness row has one.',
      '$d$ — the tested attribute always becomes the answer.',
      'None — $\\exists m,g,d$ binds all four variables, so the answer is empty.',
    ], answer: 0, explain: 'The free-variable discipline: what is not bound is the answer, and the only variable outside the binder’s scope is $f$ — the target list names it, and the query returns film values, degree 1: Sahib and Vastra. Options 1, 2 and 3 each name a bound variable — $m$, $g$ and $d$ are witnesses, internal scaffolding that never appears in an answer; that every loan *has* a mid or that $d$ is *tested* is exactly what makes those variables bound, not free. Option 4 fails twice: $f$ is never bound — the binder lists only $m$, $g$, $d$ — and a query whose variables were all bound would not return an empty answer; it would fail to name an answer shape at all.' },
    { q: 'Which of the following calculus expressions is unsafe?', options: [
      '$\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{`Pune\'}\\,\\}$',
      '$\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{`03-02\'}\\,)\\,\\}$',
      '$\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$',
      '$\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{`03-02\'})\\,\\}$',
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
      { q: 'Evaluate the tuple-calculus query $\\{\\,t \\mid t \\in loan \\wedge t[\\text{genre}] = \\text{`drama\'}\\,\\}$ on the pinned loan roster. Name the tuples in the answer, give the algebra mirror of the query, and state what the variable $t$ ranged over.', solution: [
        'Take the roster as pinned — loan’s 5 tuples: (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02).',
        'So, the membership clause $t \\in loan$ ranges the tuple variable over all 5 rows — whole 4-attribute tuples, one candidate at a time — and on this roster it filters nothing.',
        'Now, the genre test reads $t[\\text{genre}]$ of each candidate: the m2 Ravan row (drama, 05-02) passes, the m3 Vastra row (thriller) fails, the second m3 Ravan row (drama, 12-02) passes, and the two classic rows — m1’s and m4’s Sahib loans — fail.',
        'Check against the algebra mirror: $\\sigma_{\\text{genre} = \\text{`drama\'}}(loan)$, lesson 2.2’s select on this same roster, and its census agrees — 2 tuples out.',
        'Hence the answer is the 2-tuple set { (m2, Ravan, drama, 05-02), (m3, Ravan, drama, 12-02) } — Bala’s loan and Cara’s second — and the two writings agree row for row.',
      ], answer: '2 tuples: (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02); the mirror is $\\sigma_{\\text{genre} = \\text{`drama\'}}(loan)$; $t$ ranged over whole loan tuples.' },
      { q: 'Classify each expression as tuple-flavor or domain-flavor, state what its variables range over, and evaluate it on the pinned roster: (a) $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{`Delhi\'}\\,\\}$; (b) $\\{\\,\\langle n\\rangle \\mid \\exists c\\ (\\,\\langle m,n,c\\rangle \\in member \\wedge c = \\text{`Pune\'}\\,)\\,\\}$; (c) $\\{\\,t \\mid t \\in loan \\wedge t[\\text{mid}] = \\text{`m3\'}\\,\\}$.', solution: [
        'Take the census as the sorter: a variable bound by a membership $t \\in R$ is a tuple variable — tuple flavor; attribute variables bound by $\\exists$ beside a $\\langle \\dots \\rangle \\in R$ membership are domain variables — domain flavor.',
        'So, (a) is tuple flavor — $t$ ranges over member’s 5 whole rows — and the city test keeps the Delhi rows: (m2, Bala, Delhi) and (m5, Esha, Delhi), 2 tuples, the pinned Delhi census.',
        'Now, (b) is domain flavor — $n$ is free in the target list and $c$ is a witness under $\\exists$ — and the walk hunts Pune witnesses: Ana’s row (m1, Ana, Pune) and Cara’s row (m3, Cara, Pune), so the answer is $\\langle\\text{Ana}\\rangle$ and $\\langle\\text{Cara}\\rangle$, the pinned Pune census in name form.',
        'Check (c): tuple flavor again — $t$ ranges over loan’s rows, and the mid test keeps Cara’s two loans: (m3, Vastra, thriller, 03-02) and (m3, Ravan, drama, 12-02), 2 tuples.',
        'Hence the sort: (a) tuple flavor, 2 tuples — Bala and Esha; (b) domain flavor, 2 names — Ana and Cara; (c) tuple flavor, 2 tuples — both of Cara’s loans.',
      ], answer: '(a) tuple flavor — 2 Delhi members, Bala and Esha; (b) domain flavor — the names Ana and Cara; (c) tuple flavor — Cara’s 2 loans.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Rewrite the tuple query $\\{\\,t \\mid t \\in loan \\wedge t[\\text{due}] = \\text{`03-02\'}\\,\\}$ in the domain flavor so that the answer is the films alone. Name the free variable, state what each bound variable is a witness of, evaluate on the roster, and compare the two answers’ shapes.', solution: [
        'Take the tuple form as the starting point: it tests whole rows, so its answer must be whole rows — the 2 loans due 03-02, the m1 Sahib loan and the m3 Vastra loan.',
        'So, flatten the tuple variable into attribute variables in loan’s order — $\\langle m, f, g, d\\rangle$ — so the membership becomes $\\langle m,f,g,d\\rangle \\in loan$, each variable pinned to one column.',
        'Now, shape and bind: the answer is films alone, so the target list is $\\langle f\\rangle$ and $f$ is the free variable; $m$, $g$ and $d$ are witness material under the binder, giving $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{`03-02\'}\\,)\\,\\}$.',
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
      { q: 'For each algebra expression, write the calculus mirror and evaluate both sides on the pinned roster: (a) $\\sigma_{\\text{city} = \\text{`Pune\'}}(member)$; (b) $\\pi_{\\text{genre}}(loan)$; (c) $loan \\bowtie member$.', solution: [
        'Take (a): the mirror replaces the operator with a membership plus a field test — $\\{\\,t \\mid t \\in member \\wedge t[\\text{city}] = \\text{`Pune\'}\\,\\}$ — and both sides walk member’s 5 rows down to the same 2: (m1, Ana, Pune) and (m3, Cara, Pune).',
        'So, (b): projection removes columns, so the mirror binds the removed columns as witnesses — $\\{\\,\\langle g\\rangle \\mid \\exists m,f,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan\\,)\\,\\}$ — and both sides collapse the 5 rows to 3 genres: classic (m1’s and m4’s rows, once), drama (m2’s and m3’s, once), thriller (m3’s Vastra row).',
        'Now, (c): the natural join mirrors as two memberships agreeing on the shared attribute — $\\{\\,\\langle m,f,g,d,n,c\\rangle \\mid \\langle m,f,g,d\\rangle \\in loan \\wedge \\langle m,n,c\\rangle \\in member\\,\\}$ — the 6-tuple target list carrying loan’s four attributes and member’s other two.',
        'Check the walk: all 5 loans find their members — m1 with Ana, m2 with Bala, m3’s Vastra with Cara, m3’s Ravan with Cara again (the duplication witness), m4 with Divya — 5 tuples; Esha carries no loan, so she never appears (the drop-out witness).',
        'Hence the three mirrors return 2 tuples, 3 genres and 5 tuples respectively — the same counts lesson 2.2 pinned for the algebra, because each mirror is the same query wearing the other formalism.',
      ], answer: '(a) 2 tuples — Ana and Cara; (b) 3 genres — classic, drama, thriller; (c) 5 tuples — Cara doubled, Esha absent.', figures: [
        { caption: 'The join mirror walked: loan’s 5 rows paired to member’s rows by the shared mid, amber connectors marking the pairs — Cara’s two loans both land on her single member row, Divya pairs once, and Esha (m5) stands unpaired. Five six-attribute tuples out — the target list ⟨m, f, g, d, n, c⟩ with both memberships holding.', svg: db23JoinWitnessSvg() },
      ] },
      { q: 'Classify each expression as safe or unsafe using the range-restriction test, repair the unsafe one, and evaluate the repaired query and expression (b) on the pinned roster: (a) $\\{\\,t \\mid \\neg\\,(t \\in loan)\\,\\}$; (b) $\\{\\,t \\mid t \\in loan \\wedge \\neg\\,(t[\\text{due}] = \\text{`03-02\'})\\,\\}$; (c) $\\{\\,\\langle f\\rangle \\mid \\exists m,g,d\\ (\\,\\langle m,f,g,d\\rangle \\in loan \\wedge d = \\text{`03-02\'}\\,)\\,\\}$.', solution: [
        'Take the test first: safe means every variable reaches the stored data through a positive membership — directly, as $t \\in R$, or inside a quantifier bracket that contains one — so that the answer is drawn from finitely many stored tuples.',
        'So, the sort: (a) is unsafe — the negation sits on the membership itself, and no clause leashes $t$ to any relation; (b) is safe — $t$ is leashed by the positive $t \\in loan$ and only the field test is negated; (c) is safe — $m$, $g$ and $d$ are bound under $\\exists$ with the membership inside the bracket, and $f$’s values are witnessed from the film column.',
        'Now, repair (a) by restoring the leash first: bind $t$ to a relation by a positive membership before any negation — the honest repair, keeping the answer among members, is the no-loan query $\\{\\,t \\mid t \\in member \\wedge \\neg\\exists s\\ (\\,s \\in loan \\wedge s[\\text{mid}] = t[\\text{mid}]\\,)\\,\\}$.',
        'Check the walks: the repaired query returns the members with no loan — Esha (m5) alone, exactly the pinned difference census; and (b) returns the loans due on other dates — (m2, Ravan, drama, 05-02), (m3, Ravan, drama, 12-02) and (m4, Sahib, classic, 12-02), the 5 candidates minus the 2 that read 03-02.',
        'Hence: (a) unsafe, repaired to the no-loan query returning Esha alone; (b) safe, 3 tuples; (c) safe, the 2 films $\\langle\\text{Sahib}\\rangle$ and $\\langle\\text{Vastra}\\rangle$.',
      ], answer: '(a) unsafe — repaired to the no-loan query, Esha (m5) alone; (b) safe — 3 tuples; (c) safe — ⟨Sahib⟩ and ⟨Vastra⟩.' },
    ] },
  ] },
]
