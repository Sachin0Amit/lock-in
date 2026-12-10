import type { Block } from '../../../src/data/library/types'

// part-db22-c.ts — seat 22, lesson 2.2 'The Relational Algebra, Proved', last third:
// the join engine (the 25-cell pairing grid, Cara doubled, Esha dropped), the
// composition and naming census (closure, equivalent queries, ρ and ←), then the quiz
// and the exercises. Registry: db22JoinSvg (body) plus the solution builders
// db22UnionBoardSvg, db22CompositionPipeSvg and db22SameCitySvg (exercise figures).

function db22JoinSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const cols: [string, string, string][] = [
    ['L1', 'm1', 'Sahib'],
    ['L2', 'm2', 'Ravan'],
    ['L3', 'm3', 'Vastra'],
    ['L4', 'm3', 'Ravan'],
    ['L5', 'm4', 'Sahib'],
  ]
  const sub: string[] = ['classic · 03-02', 'drama · 05-02', 'thriller · 03-02', 'drama · 12-02', 'classic · 12-02']
  const kept = ['1 tuple', '1 tuple', '2 tuples', '1 tuple', '0 — dropped']
  const gx = 132
  const gy = 84
  const cw = 106
  const ch = 44

  const header =
    `<text x="16" y="36" font-family="${font}" font-size="13" fill="#1e293b">member × loan — the pairing census: 5 × 5 = 25</text>` +
    `<text x="16" y="62" font-family="${font}" font-size="12" fill="#64748b">member rows ↓ · loan columns →</text>` +
    cols
      .map((c, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="62" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${c[0]} · ${c[1]} · ${c[2]}</text>` +
          `<text x="${cx}" y="76" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${sub[j]}</text>`
        )
      })
      .join('') +
    `<text x="674" y="76" font-family="${font}" font-size="12" fill="#64748b">rows out</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (m[i][0] === cols[j][1]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">${m[i][0]} = ${cols[j][1]}</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 4 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="674" y="${cy}" font-family="${font}" font-size="12" fill="${i === 4 ? '#dc2626' : '#334155'}">${kept[i]}</text>`
      )
    })
    .join('')

  const eshaOutline = `<rect x="${gx + 1}" y="${gy + 4 * ch + 1}" width="${5 * cw - 2}" height="${ch - 2}" rx="4" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4"/>`

  const census =
    `<text x="380" y="326" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">25 pairing cells · 5 survive (emerald) · 20 discarded (grey)</text>` +
    `<text x="380" y="346" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">Ana 1 · Bala 1 · Cara 2 · Divya 1 · Esha 0 — the per-row census of true pairings</text>` +
    `<text x="380" y="366" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">Cara’s two cells — the duplication witness · Esha’s outlined empty row — the drop-out witness</text>`

  return (
    `<svg viewBox="0 0 760 380" role="img" aria-label="The cartesian product member times loan as a five-by-five grid: rows are the member tuples Ana, Bala, Cara, Divya and Esha; columns are the five loan tuples L1 to L5; five emerald cells survive the mid test — Ana with L1, Bala with L2, Cara with L3 and L4, Divya with L5; Esha’s row is outlined in red with no survivor; the twenty grey cells are the discarded false pairings.">` +
    header +
    cells.join('') +
    rowLabels +
    eshaOutline +
    census +
    `</svg>`
  )
}

function db22UnionBoardSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const chip = (x: number, y: number, label: string, ink: string, hot: boolean): string =>
    `<rect x="${x}" y="${y}" width="36" height="24" rx="5" fill="${hot ? '#d97706' : ink}" fill-opacity="${hot ? 0.18 : 0.14}" stroke="${hot ? '#d97706' : ink}" stroke-width="1.2"/>` +
    `<text x="${x + 18}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">${label}</text>`
  const bandPanel = (x: number, y: number, w: number, h: number, bandInk: string, title: string): string =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${y + 20} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + 20} Z" fill="${bandInk}"/>` +
    `<text x="${x + w / 2}" y="${y + 14}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${title}</text>`

  const panelA =
    bandPanel(16, 44, 352, 84, '#2563eb', 'A — the borrowers: π mid (loan)') +
    ['m1', 'm2', 'm3', 'm4'].map((l, i) => chip(32 + i * 44, 78, l, '#2563eb', false)).join('') +
    `<text x="192" y="118" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">4 values — Cara’s double collapsed by the projection</text>`
  const panelB =
    bandPanel(16, 140, 352, 84, '#7c3aed', "B — the Delhi mids: π mid(σ city='Delhi'(member))") +
    ['m2', 'm5'].map((l, i) => chip(32 + i * 44, 174, l, '#7c3aed', false)).join('') +
    `<text x="192" y="214" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">2 values — Bala and Esha</text>`
  const unionPanel =
    bandPanel(384, 44, 360, 180, '#059669', 'A ∪ B — the shared mid counted once') +
    `<text x="564" y="78" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">every mid of either list, each exactly once</text>` +
    ['m1', 'm2', 'm3', 'm4', 'm5'].map((l, i) => chip(400 + i * 44, 88, l, '#059669', l === 'm2')).join('') +
    `<text x="564" y="140" text-anchor="middle" font-family="${font}" font-size="12" fill="#1e293b">m2 sits in BOTH lists — kept once, not twice</text>` +
    `<text x="564" y="160" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">4 + 2 = 6 would double him — the set holds 5</text>` +
    `<text x="564" y="180" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">the union covers all 5 members — Esha rides in through B</text>`

  const strip =
    `<text x="380" y="248" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">A ∪ B = {m1, m2, m3, m4, m5} — 5 mids: every member either borrowed or lives in Delhi</text>` +
    `<text x="380" y="268" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">both inputs arity 1 — the arity gate opens for this union</text>`

  return (
    `<svg viewBox="0 0 760 280" role="img" aria-label="The union board: A the borrower mids m1, m2, m3, m4; B the Delhi mids m2 and m5; the union holds five mids m1 through m5 with the shared m2 highlighted and counted once — four plus two would be six, but the set keeps five; both inputs are arity-one mid lists, so the arity gate opens.">` +
    panelA +
    panelB +
    unionPanel +
    strip +
    `</svg>`
  )
}

function db22CompositionPipeSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const stage = (x: number, band: string, ink: string, rows: string[], tint: boolean[], badge: string): string => {
    const w = 212
    const y = 44
    const bar = 24
    const rH = 19
    const h = 150
    const body = rows
      .map((r, i) => {
        const ry = y + bar + 10 + i * rH
        const mark = tint[i] ? `<rect x="${x + 6}" y="${ry - 12}" width="${w - 12}" height="17" rx="3" fill="#059669" fill-opacity="0.12"/>` : ''
        return mark + `<text x="${x + 14}" y="${ry}" font-family="${font}" font-size="12" fill="#1e293b" paint-order="stroke" stroke="#ffffff" stroke-width="3">${r}</text>`
      })
      .join('')
    return (
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
      `<path d="M ${x} ${y + bar} L ${x} ${y + 8} Q ${x} ${y} ${x + 8} ${y} L ${x + w - 8} ${y} Q ${x + w} ${y} ${x + w} ${y + 8} L ${x + w} ${y + bar} Z" fill="${ink}"/>` +
      `<text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#ffffff">${band}</text>` +
      body +
      `<text x="${x + w / 2}" y="${y + h - 10}" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#334155">${badge}</text>`
    )
  }

  const stage1 = stage(16, 'member ⋈ loan — on mid', '#2563eb', ['Ana · Sahib', 'Bala · Ravan', 'Cara · Vastra', 'Cara · Ravan', 'Divya · Sahib'], [true, false, false, false, true], '5 tuples')
  const stage2 = stage(272, "σ genre = 'classic'", '#7c3aed', ['Ana · Sahib · classic', 'Divya · Sahib · classic'], [false, false], '2 tuples')
  const stage3 = stage(528, 'π name', '#059669', ['Ana', 'Divya'], [false, false], '2 values')

  const arrows =
    `<line x1="232" y1="119" x2="262" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="248" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">5 → 2</text>` +
    `<line x1="488" y1="119" x2="518" y2="119" stroke="#d97706" stroke-width="1.6" marker-end="url(#db22cp-arr)"/>` +
    `<text x="504" y="106" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706">2 → 2</text>`

  const strip =
    `<text x="380" y="222" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">closure carries the pipe — every stage’s output is a relation, legal input to the next</text>` +
    `<text x="380" y="240" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">5 tuples → 2 tuples → 2 values — one composed expression, one answer: {Ana, Divya}</text>`

  return (
    `<svg viewBox="0 0 760 254" role="img" aria-label="The composition pipe: stage one, member join loan, five tuples — Ana-Sahib, Bala-Ravan, Cara-Vastra, Cara-Ravan, Divya-Sahib, with the classic rows tinted; stage two, sigma genre equals classic, two tuples; stage three, pi name, the two values Ana and Divya; amber arrows carry the counts five to two and two to two.">` +
    stage1 +
    stage2 +
    stage3 +
    arrows +
    `<defs><marker id="db22cp-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#d97706"/></marker></defs>` +
    strip +
    `</svg>`
  )
}

function db22SameCitySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const m: [string, string, string][] = [
    ['m1', 'Ana', 'Pune'],
    ['m2', 'Bala', 'Delhi'],
    ['m3', 'Cara', 'Pune'],
    ['m4', 'Divya', 'Nashik'],
    ['m5', 'Esha', 'Delhi'],
  ]
  const matches = ['1 match', '1 match', '1 match', '0 — alone', '1 match']
  const gx = 132
  const gy = 94
  const cw = 100
  const ch = 40

  const header =
    `<text x="16" y="34" font-family="${font}" font-size="13" fill="#1e293b">ρ a (member) × ρ b (member) — the same-city board</text>` +
    `<text x="16" y="56" font-family="${font}" font-size="12" fill="#64748b">a-side ↓</text>` +
    `<text x="132" y="56" font-family="${font}" font-size="12" fill="#64748b">b-side →</text>` +
    m
      .map((r, j) => {
        const cx = gx + j * cw + cw / 2
        return (
          `<text x="${cx}" y="72" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">${r[0]} · ${r[1]}</text>` +
          `<text x="${cx}" y="86" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">${r[2]}</text>`
        )
      })
      .join('') +
    `<text x="646" y="86" font-family="${font}" font-size="12" fill="#64748b">matches</text>`

  const cells: string[] = []
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      const x = gx + j * cw + 2
      const y = gy + i * ch + 2
      const cx = x + (cw - 4) / 2
      const cy = y + (ch - 4) / 2
      if (i === j) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155">self</text>`
        )
      } else if (m[i][2] === m[j][2]) {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1.4"/>` +
          `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="${font}" font-size="12" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">share</text>`
        )
      } else {
        cells.push(
          `<rect x="${x}" y="${y}" width="${cw - 4}" height="${ch - 4}" rx="4" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
          `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8"/>`
        )
      }
    }
  }

  const rowLabels = m
    .map((r, i) => {
      const cy = gy + i * ch + ch / 2 + 4
      const ink = i === 3 ? '#dc2626' : '#1e293b'
      return (
        `<text x="16" y="${cy}" font-family="${font}" font-size="12" fill="${ink}">${r[0]} · ${r[1]} · ${r[2]}</text>` +
        `<text x="646" y="${cy}" font-family="${font}" font-size="12" fill="${i === 3 ? '#dc2626' : '#334155'}">${matches[i]}</text>`
      )
    })
    .join('')

  const legend =
    `<rect x="16" y="308" width="12" height="12" rx="3" fill="#2563eb" fill-opacity="0.10" stroke="#2563eb" stroke-width="0.8" stroke-dasharray="3 2"/>` +
    `<text x="34" y="318" font-family="${font}" font-size="12" fill="#64748b">self — excluded</text>` +
    `<rect x="170" y="308" width="12" height="12" rx="3" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-width="1"/>` +
    `<text x="188" y="318" font-family="${font}" font-size="12" fill="#64748b">shares a city — kept</text>` +
    `<rect x="360" y="308" width="12" height="12" rx="3" fill="#e2e8f0" fill-opacity="0.45" stroke="#94a3b8" stroke-width="0.8"/>` +
    `<text x="378" y="318" font-family="${font}" font-size="12" fill="#64748b">no match</text>`

  const census =
    `<text x="380" y="344" text-anchor="middle" font-family="${font}" font-size="12.5" fill="#1e293b">9 city-matched cells − 5 self-pairs = 4 true sharings — kept by σ a.city = b.city ∧ a.mid ≠ b.mid</text>` +
    `<text x="380" y="362" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">π a.name over the survivors → {Ana, Cara, Bala, Esha} — Divya (Nashik) matches nobody</text>`

  return (
    `<svg viewBox="0 0 760 372" role="img" aria-label="The same-city board for the renamed self-pairing: member against member as a five-by-five grid; the diagonal holds the five excluded self-pairs; four emerald cells are the true city sharings — m1 with m3, m3 with m1, m2 with m5, m5 with m2; the remaining cells do not match; the projection of a-side names yields Ana, Cara, Bala and Esha.">` +
    header +
    cells.join('') +
    rowLabels +
    legend +
    census +
    `</svg>`
  )
}

export const blocks22c: Block[] = [
  { kind: 'para', text: 'The join begins as a compression of two operations you have already run. A **theta join** over predicate θ is $r \\bowtie_{\\theta} s = \\sigma_{\\theta}(r \\times s)$ — pair everything, then keep what the predicate passes. The **natural join**, written plainly $member \\bowtie loan$, is the everyday form: θ is taken to be equality on every attribute name the two schemas share — here mid — and the shared attribute is reported once instead of twice. So the natural join member ⋈ loan evaluates as: pair each of the 5 member rows with each of the 5 loan rows (25 candidates), keep the pairings where the mids agree, and print the merged heading (mid, name, city, film, genre, due) — 6 attributes, the product’s 7 with the twin mid columns welded into one.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — join (theta and natural)', text: 'The **theta join** $r \\bowtie_{\\theta} s$ is $\\sigma_{\\theta}(r \\times s)$: the product, selected. The **natural join** $r \\bowtie s$ takes θ to be equality on all attributes shared by the two schemas, and reports the shared attributes once. The join is the workhorse of multi-table asking — SQL’s FROM–WHERE machinery in one symbol.' },
  { kind: 'formula', name: 'Join — the product selected', latex: 'r \\bowtie_{\\theta} s \\;=\\; \\sigma_{\\theta}(r \\times s)', note: 'on the roster: 25 pairings in, 5 tuples out — the join is never the product.' },
  { kind: 'algorithm', title: 'The natural join step — member ⋈ loan on mid', lines: [
    { code: 'P ← member × loan', note: 'the pairing census: 5 × 5 = 25 candidate pairings under 7 attributes' },
    { code: 'P2 ← σ member.mid = loan.mid (P)', note: 'keep the true pairings only — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0: 5 survive' },
    { code: 'merge the twin mid columns', note: 'the shared attribute prints once — the natural join’s economy: 7 attributes → 6' },
    { code: 'return P2', note: 'the output: 5 tuples under (mid, name, city, film, genre, due)' },
  ], note: 'the join is the product selected — count survivors per member row, and Esha’s zero is as loud as Cara’s two.' },
  { kind: 'para', text: 'Evaluate it row by row, and the two named witnesses fall out. Ana (m1) matches exactly one loan row — Sahib, classic, due 03-02 — so she lands once. Bala (m2) matches one — Ravan, drama, 05-02 — once. Cara (m3) matches two — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so she lands twice. Divya (m4) matches one — Sahib, classic, 12-02 — once. Esha (m5) matches none, so she lands zero times. The count: $1 + 1 + 2 + 1 + 0 = 5$ tuples, engine-checked, under the 6-attribute heading.' },
  { kind: 'table', caption: 'The result of member ⋈ loan — the natural join on mid — 5 tuples. Cara (m3) appears in two rows, the duplication witness; Esha (m5) appears in none, the drop-out witness; four distinct members joined, five rows resulted.', head: ['mid', 'name', 'city', 'film', 'genre', 'due'], rows: [
    ['m1', 'Ana', 'Pune', 'Sahib', 'classic', '03-02'],
    ['m2', 'Bala', 'Delhi', 'Ravan', 'drama', '05-02'],
    ['m3', 'Cara', 'Pune', 'Vastra', 'thriller', '03-02'],
    ['m3', 'Cara', 'Pune', 'Ravan', 'drama', '12-02'],
    ['m4', 'Divya', 'Nashik', 'Sahib', 'classic', '12-02'],
  ] },
  { kind: 'figure', caption: 'The cartesian product member × loan as a 5 × 5 board: 25 pairing cells, one per member row and loan row. The 5 emerald cells are the true pairings that survive the mid test — Ana 1, Bala 1, Cara 2, Divya 1; the 20 grey cells are discarded. Esha’s row is outlined in red and carries no survivor — the drop-out witness; Cara’s two cells are the duplication witness.', svg: db22JoinSvg() },
  { kind: 'para', text: 'Cara’s double deserves its own paragraph, because it teaches the join’s most-missed lesson. The result is a relation — a set — yet it holds Cara twice, and the set law permits this because the two tuples are *different*: they agree on mid, name and city but differ in film and due (Vastra against Ravan, 03-02 against 12-02). The set discipline collapses identical tuples only; it never merges tuples that merely share a member. So a join can return more rows than one of its inputs has — one member row met two loan rows and became two result rows. The join is not a lookup; it is a pairing, and pairing multiplies.' },
  { kind: 'para', text: 'Esha’s zero teaches the opposite lesson. She is a member — five tuples in the member relation, Esha among them — and she is absent from the join, because no pairing of hers survives the mid test. The join answered “which members have a loan, with the loan’s details,” and it answered correctly; but it silently lost the loanless, and a report that must show every member would be wrong to use it bare. The repair — an outer join that keeps Esha with nulls where her loans would be — belongs to a later chapter of this book; the honest habit now is to notice the drop. The join is the product *selected*, and selection can only keep what is there.' },
  { kind: 'callout', tone: 'warn', title: 'The counting trap: 25 is not 5', text: 'Three different numbers live inside this one operation, and examinations shuffle them for sport. The product member × loan is 25. The join member ⋈ loan is 5. And the join’s 5 is not “the members who borrowed, counted once”: four distinct members appear (m1, m2, m3, m4), but Cara’s two loans make five rows. Product 25, join 5, distinct joiners 4 — say all three before answering any question that contains the word *join*.' },
  { kind: 'example', title: 'Illustration 2. Walk the join against the product.', steps: [
    'Take the product first: $member \\times loan$ pairs each of the 5 member rows with each of the 5 loan rows — $5 \\times 5 = 25$ candidate pairings, most of them false.',
    'So, count each member row’s true pairings: Ana (m1) matches only the Sahib classic row — 1; Bala (m2) matches only Ravan — 1; Cara (m3) matches Vastra and Ravan — 2; Divya (m4) matches only the Sahib row due 12-02 — 1; Esha (m5) matches nothing — 0.',
    'Now, select: $\\sigma_{member.mid = loan.mid}(member \\times loan)$ keeps exactly those 5 pairings and discards the other $25 - 5 = 20$.',
    'Check the survivors: $1 + 1 + 2 + 1 + 0 = 5$ tuples under the merged heading (mid, name, city, film, genre, due) — Cara in two rows, Esha in none.',
    'Hence the join census: 25 pairings → 5 tuples, Cara doubled and Esha dropped — the join is the product selected, and both witnesses are engine-checked.',
  ], answer: 'member ⋈ loan = 5 tuples: Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — of 25 pairings, 5 true.' },
  { kind: 'para', text: 'Stand back, and the join’s shape is general. Its result can never exceed the product — selection only removes — and each left row contributes exactly as many result rows as it has matches on the right: zero, one, two, as many as it has loans. That “as many as” is why the join is the workhorse under every multi-table ask, and SQL’s FROM and WHERE are this operation in industry dress — chapter 3 opens that door; this lesson only names it. What matters here is what the join is *made of*: a product and a selection, two operations from this lesson, composed. Which is the cue for the section that was promised all along.' },
  { kind: 'heading', text: 'Composing and Naming: the Closure Law at Work' },
  { kind: 'para', text: 'Closure was stated in the opening as a law; now watch it work. The film club’s everyday ask — *the names of members with a classic DVD out* — crosses both tables, filters by truth, and trims to relevance: three operations, one expression, $\\pi_{name}(\\sigma_{genre=\\text{classic}}(member \\bowtie loan))$. Evaluate inside-out: the join delivers 5 tuples (the census above); the selection keeps the classic rows — Ana’s Sahib (03-02) and Divya’s Sahib (12-02), 2 tuples; the projection keeps the name column — {Ana, Divya}, 2 values. Five to two to two, and at no stage did any operation receive anything but a relation. That is the whole trick: because every output is a relation, every output can be the next input, and arbitrarily deep nestings are just expressions.' },
  { kind: 'callout', tone: 'theorem', title: 'Theorem — the closure law', text: 'Every operation of the relational algebra maps relations — one or two — to a relation. Therefore algebra operations compose into algebra expressions without limit, exactly as arithmetic operations compose, and any expression’s result may itself be an argument. Engine-checked: the algebra composes — every output feeds the next operation. This is not a convenience; it is the property that makes the algebra a query language.' },
  { kind: 'para', text: 'Composition brings a freedom beginners rarely expect: the same ask usually has more than one correct expression. Compare $\\sigma_{city=\\text{Pune}}(member \\bowtie loan)$ — join everything, then keep Pune — with $(\\sigma_{city=\\text{Pune}}(member)) \\bowtie loan$ — keep Pune first, then join. Both evaluate to the same 3 tuples on our roster: Pune’s members are Ana and Cara, and their pairings number $1 + 2 = 3$. When a predicate touches only one input’s attributes, the selection commutes with the join, and the equivalence holds in general, not just on this roster. The industry consequence is enormous: the engine may evaluate whichever shape is cheaper — filter 5 tuples then pair, rather than pair 25 then filter — and a query optimizer is, at heart, a machine that rewrites your expression into an equivalent one it likes better. The algebra is silent about storage throughout: no index is named, no file is read, which bottoms out in the Operating Systems book’s file systems — and that deliberate silence is exactly what leaves the engine free to plan beneath the mathematics.' },
  { kind: 'para', text: 'Deep expressions create a naming problem, and the algebra solves it with honest bookkeeping. The result of $member \\bowtie loan$ has no name you can use in the next operation — and worse, some expressions need the *same* relation twice, where the plain product would collide with itself: member × member cannot even name its columns, two mid columns with nothing to tell them apart. The **rename** operator ρ fixes both: $\\rho_{x}(E)$ returns the result of expression E under the name x, and the longer form $\\rho_{x}(A_1, \\ldots, A_n)(E)$ renames the attributes too. Rename changes names and never tuples — the same set under a new label — and it adds no power, only reference: after it, $\\rho_{a}(member) \\times \\rho_{b}(member)$ can say a.mid against b.mid and mean something.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — rename', text: 'For an expression $E$ of arity $n$: $\\rho_{x}(E)$ is E’s result under the relation name x, and $\\rho_{x}(A_1, \\ldots, A_n)(E)$ also renames the attributes to $A_1, \\ldots, A_n$. Rename never changes a tuple — it changes what the next operation may call things.' },
  { kind: 'para', text: 'The final piece of bookkeeping is not an operation on relations at all, but a notation for writing long queries readably. The **assignment** operation, written ←, binds the result of an expression to a temporary relation variable: it works like assignment in a programming language, and it lets a query be written as a short sequential program — assign the stages, display the last line. Two disciplines keep it honest. Assignments go to temporaries only: assigning to a permanent relation is a database modification, a different animal entirely. And the assignment adds no power to the algebra — anything writable with ← was already writable as one nested expression. It is convenience, and it is exactly the convenience a long expression wants.' },
  { kind: 'algorithm', title: 'The assignment program — the loanless census, written readably', lines: [
    { code: 'all_mids ← π mid (member)', note: 'a temporary: the 5 member mids' },
    { code: 'borrowers ← π mid (loan)', note: 'a temporary: the 4 borrower mids — Cara’s double collapsed by the projection' },
    { code: 'all_mids − borrowers', note: 'the displayed line: {m5} — Esha alone, the loanless witness' },
  ], note: 'the first two lines evaluate silently and name their results; only the final line’s relation is the query’s answer — and the same census was one nested expression all along.' },
  { kind: 'para', text: 'So the census of names, stated honestly, because the algebra never lets a name lie: **ρ renames** — a relation, or an expression’s result, under a new label, attributes included when needed; **← names temporaries** — stages of a computation bound to variables for readability. Neither touches a tuple; both exist so that the next expression can refer to what the last one produced. The engine-checked pin says it in seven words: rho renames, the assignment arrow names temporaries — both named honestly.' },
  { kind: 'para', text: 'The lesson promised *proved*, and the census is now complete enough to print as one table. Every operation was run on the film club’s own two relations; every count was checked by the engine before it was written; and the two witnesses — Cara doubled, Esha dropped — were computed, not asserted. Read the table as the lesson’s receipt.' },
  { kind: 'table', caption: 'The lesson’s receipt — every operation computed on the pinned film-club roster, every count engine-checked.', head: ['operation', 'expression on the roster', 'engine-checked result'], rows: [
    ['selection σ', 'σ city = Pune (member)', '2 tuples — Ana, Cara'],
    ['selection σ', 'σ city = Delhi (member)', '2 tuples — Bala, Esha'],
    ['projection π', 'π name (member)', '5 values — no collapse'],
    ['projection π', 'π city (member)', '3 values — the 5-to-3 collapse'],
    ['projection π', 'π genre (loan)', '3 values — classic, drama, thriller'],
    ['union ∪', 'the Pune mids ∪ the Delhi mids', '4 mids — m1, m2, m3, m5'],
    ['difference −', 'π mid (member) − π mid (loan)', '{m5} — Esha alone'],
    ['product ×', 'member × loan', '25 tuples — 5 × 5'],
    ['join ⋈', 'member ⋈ loan (on mid)', '5 tuples — Cara 2, Esha 0'],
  ] },
  { kind: 'para', text: 'Where this sits in the book’s arc. The algebra is the procedural half of the relational model’s query mathematics; lesson 2.3 builds the declarative mirror — the relational calculus, where you describe the loans you want (the same two 03-02 films will appear, asked for without any operation order) and a completeness equivalence guarantees that everything sayable in one notation is sayable in the other. Chapter 3 then hands the mathematics an industrial voice: every expression of this lesson has an SQL counterpart, and learning SQL will be, in large part, recognizing this algebra under new keywords. And for the examination ledger — GATE CSE Section 9 and UGC NET Unit 4 — the walked expressions of this lesson *are* the standing question form: two small relations, six symbols, honest counting.' },
  { kind: 'callout', tone: 'exam', title: 'The standing S9 set, and its distractor factory', text: 'Relational-algebra questions on GATE CSE Section 9 and UGC NET Unit 4 hand you two small relations and ask for an expression’s value or a count. The distractor factory has three favorite products: the product count where the join count belongs (25 for 5), the un-deduplicated projection count (5 for 3), and the once-per-member count where the join duplicates (4 for 5). This lesson’s receipt table is the antidote — rehearse it until each count arrives with its witness attached.' },
  { kind: 'terms', items: [
    { term: 'theta join ⋈θ', def: 'r ⋈θ s = σθ(r × s) — the product, selected by the predicate θ; the general form.' },
    { term: 'natural join ⋈', def: 'equality on the shared attribute names, the shared attribute reported once; on the roster: member ⋈ loan = 5 tuples, Cara doubled, Esha dropped.' },
    { term: 'rename ρ', def: 'ρx(E) — the result of E under the name x, attributes renameable too; changes names, never tuples.' },
    { term: 'assignment ←', def: 'temp ← expression — binds a temporary relation variable; a readability device that adds no power.' },
  ] },
  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'On the pinned member roster, what does σ city = ‘Pune’ (member) return?', options: [
      '1 tuple — only Ana, because Pune keeps one row per city',
      '3 tuples — Ana, Cara and Divya',
      '2 tuples — Ana (m1) and Cara (m3), whole rows under (mid, name, city)',
      '4 tuples — everyone except Divya',
      '5 tuples — the entire roster, because selection never drops rows',
    ], answer: 2, explain: 'The predicate city = ‘Pune’ tests each of the 5 tuples, and exactly Ana’s (m1) and Cara’s (m3) hold, so 2 whole tuples survive — the engine-checked pin. The 1-tuple option undercounts: it would take an added conjunct such as ∧ name ≠ ‘Ana’ to lose Ana. The 3-tuple option smuggles in Divya, who lives in Nashik, not Pune. The 4-tuple option is the ∨ census (city = ‘Pune’ ∨ city = ‘Delhi’) or the union census — a different operation entirely. The 5-tuple option denies selection its purpose: σ exists precisely to drop the rows that fail.' },
    { q: 'π city (member) collapses the 5 member tuples to how many values — and why?', options: [
      '2 values, because two members live in Pune',
      '4 values, because four members have borrowed',
      '5 values, one per tuple — projection never changes counts',
      '3 values — Pune, Delhi, Nashik: the set discipline collapses the repeats',
      '1 value, because every member shares one city',
    ], answer: 3, explain: 'The city column stores 5 values — Pune, Delhi, Pune, Nashik, Delhi — but a relation is a set, so π city keeps each distinct value once: 3 values, the 5-to-3 collapse witness, engine-checked. The 2-value option forgets Nashik, where Divya lives alone. The 4-value option confuses projection with the borrower census. The 5-value option describes a multiset — the formal algebra deduplicates, and SQL’s duplicate story is chapter 3’s. The 1-value option would need every member in one city. The collapse is the set law made visible.' },
    { q: 'How many tuples does the cartesian product member × loan contain?', options: [
      '5 tuples — the product pairs each member with the right loan',
      '10 tuples — the sum 5 + 5',
      '20 tuples — the discarded false pairings',
      '6 tuples — one per column of the joined heading',
      '25 tuples — every member row beside every loan row, 5 × 5',
    ], answer: 4, explain: 'The product is indiscriminate: it welds every member tuple to every loan tuple, giving 5 × 5 = 25 pairings, true and false alike — the pairing census. The 5-tuple option reports the JOIN — the classic trap; the join is the product selected, 25 → 5. The 10-tuple option adds where the operation multiplies. The 20-tuple option counts only the discarded false pairings, 25 − 5. The 6-tuple option misreads the natural join’s attribute count (6 columns after the twin mid columns merge) as a tuple count.' },
    { q: 'In member ⋈ loan — the natural join on mid — which member appears twice in the result, and why?', options: [
      'Ana (m1), because Sahib is a classic',
      'Cara (m3), because she carries two loans — Vastra and Ravan',
      'Bala (m2), because Ravan is a drama',
      'Divya (m4), because her loan is due 12-02',
      'Esha (m5), because she has no loan at all',
    ], answer: 1, explain: 'The join keeps one result row per matching loan row, and Cara (m3) holds two loans — Vastra (thriller, 03-02) and Ravan (drama, 12-02) — so her single member row pairs with two loan rows and lands twice: the duplication witness. The two result tuples are different (they differ in film and due), so the set law does not merge them. Ana, Bala and Divya each hold exactly one loan, so each lands once. Esha holds none — she is not doubled but dropped, 0 rows: the drop-out witness. The genre and due-date facts quoted in the distractors are true but irrelevant to doubling.' },
    { q: 'π mid (member) − π mid (loan) evaluates to —', options: [
      '{m5} — Esha alone, the member holding no loan',
      '{m4} — Divya alone, the loanless member',
      '∅ — the empty relation, because every member has borrowed',
      '{m1, m3} — the Pune mids, both active borrowers',
      '{m2, m5} — the Delhi mids',
    ], answer: 0, explain: 'The member mids number 5 (m1 through m5); the borrower mids number 4 after π collapses Cara’s double (m1, m2, m3, m4). The difference keeps the mids that never borrowed: {m5} — Esha alone, the loanless witness, engine-checked. The {m4} option slanders Divya, who holds Sahib (classic, due 12-02). The empty option would require every member to have borrowed — Esha breaks it. The {m1, m3} option is the Pune mid list — the answer to an intersection question, not a difference. The {m2, m5} option is the Delhi mid list, which contains the true answer plus one borrower too many.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Compute σ genre = ‘drama’ (loan) on the pinned loan roster: how many tuples, and which films?', solution: [
        'Take the loan roster as pinned: 5 tuples — Sahib (m1, classic, 03-02), Ravan (m2, drama, 05-02), Vastra (m3, thriller, 03-02), Ravan (m3, drama, 12-02), Sahib (m4, classic, 12-02).',
        'So, test the predicate genre = ‘drama’ on each tuple in turn: only the second and fourth rows hold.',
        'Now, read the survivors whole: (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02) — Bala’s row and one of Cara’s two.',
        'Check the heading: σ keeps (mid, film, genre, due) untouched — the cardinality falls 5 → 2 while the degree stays 4.',
        'Hence σ genre = ‘drama’ (loan) = 2 tuples, both Ravan rows — one held by Bala, one by Cara.',
      ], answer: '2 tuples — (m2, Ravan, drama, 05-02) and (m3, Ravan, drama, 12-02).' },
      { q: 'Let A = π mid (loan) — the borrower mids — and B = π mid (σ city = ‘Delhi’ (member)). Compute A ∪ B, and explain why the count is not 6.', solution: [
        'Take A first: the loan mid column reads m1, m2, m3, m3, m4, and π collapses Cara’s double — A = {m1, m2, m3, m4}, 4 values, arity 1.',
        'So, take B: σ city = ‘Delhi’ (member) keeps Bala (m2) and Esha (m5), and π mid gives B = {m2, m5} — 2 values, arity 1.',
        'Now, pass the arity gate: both inputs are mid lists of degree 1, so the union is legal.',
        'Check the members: m1, m3 and m4 live only in A; m5 lives only in B; m2 lives in BOTH — and the union keeps a shared value exactly once.',
        'Hence A ∪ B = {m1, m2, m3, m4, m5} — 5 mids, not 4 + 2 = 6: the shared m2 is counted once, the set discipline at work.',
      ], answer: 'A ∪ B = {m1, m2, m3, m4, m5} — 5 values; the shared m2 is counted once.', figures: [
        { caption: 'The union board: A the borrower mids (4) and B the Delhi mids (2) united to 5 mids, the shared m2 highlighted and counted once — both inputs arity 1, so the arity gate passes.', svg: db22UnionBoardSvg() },
      ] },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute π name (σ genre = ‘classic’ (member ⋈ loan)) — the names of members with a classic DVD out.', solution: [
        'Take the join first: member ⋈ loan on mid pairs each member row with its matching loan rows — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0 — 5 tuples under (mid, name, city, film, genre, due).',
        'So, apply σ genre = ‘classic’: only the classic rows survive — Ana’s Sahib row (03-02) and Divya’s Sahib row (12-02); Cara’s rows are thriller and drama, so both fall.',
        'Now, apply π name: keep the name column alone — Ana and Divya, 2 values.',
        'Check the closure discipline: each stage ate a relation and returned one — 5 tuples → 2 tuples → 2 values — which is exactly why the three stages could compose into a single expression.',
        'Hence the pipe’s census is 5 → 2 → 2, and the answer is {Ana, Divya}.',
      ], answer: '{Ana, Divya} — 2 names; the pipe runs 5 tuples → 2 tuples → 2 values.', figures: [
        { caption: 'The composition pipe: member ⋈ loan (5 tuples, the classic rows tinted) → σ genre = ‘classic’ (2 tuples) → π name (2 values) — every stage’s output is a relation, so the pipe never breaks.', svg: db22CompositionPipeSvg() },
      ] },
      { q: 'Two students write the same ask differently: E1 = σ city = ‘Pune’ (member ⋈ loan) and E2 = (σ city = ‘Pune’ (member)) ⋈ loan. Do they agree on the roster? Count both.', solution: [
        'Take E1 from the inside out: member ⋈ loan = 5 tuples by the join census — Ana 1, Bala 1, Cara 2, Divya 1, Esha 0.',
        'So, filter after the join: only Pune rows survive — Ana’s 1 row and Cara’s 2 rows — 3 tuples.',
        'Now, take E2 the pushed-down way: σ city = ‘Pune’ (member) keeps {m1 Ana, m3 Cara}, 2 tuples, and joining with loan gives m1 × 1 loan plus m3 × 2 loans — 3 tuples.',
        'Check: both expressions deliver the same 3 tuples, tuple for tuple — the Pune pairings only.',
        'Hence E1 and E2 agree, because a predicate over member’s attributes commutes with the join; and the push-down form is the query optimizer’s favourite lever, since filtering 5 tuples before pairing beats pairing 25 and filtering after.',
      ], answer: 'Both give 3 tuples — the expressions are equivalent (in general, for predicates over one side); the push-down form is the cheaper evaluation.' },
    ] },
    { level: 'L3', questions: [
      { q: 'Use the rename operator ρ to find, in one expression, the members who live in the same city as some other member.', solution: [
        'Take the two scans first: the member relation must appear twice — once as the seeker, once as the neighbour — and the bare product member × member is ambiguous, two mid columns with nothing to tell them apart.',
        'So, rename: ρ a (member) × ρ b (member) gives 25 pairings under honest attribute names — a.mid, a.name, a.city beside b.mid, b.name, b.city.',
        'Now, select the true sharings: σ a.city = b.city ∧ a.mid ≠ b.mid keeps pairings where the cities agree but the members differ — the five self-pairs on the diagonal are excluded, and Divya, alone in Nashik, has nothing to keep.',
        'Check the count: the city-matched cells number 9 on the 5 × 5 board — the 5 self-pairs plus 4 true sharings — so the ∧ conjunct leaves 4 tuples: (m1, m3), (m3, m1), (m2, m5), (m5, m2).',
        'Hence π a.name over the survivors gives {Ana, Cara, Bala, Esha} — 4 names, and Divya shares her city with no one.',
      ], answer: '4 tuples survive the selection — π a.name gives {Ana, Cara, Bala, Esha}; Divya (Nashik) matches nobody.', figures: [
        { caption: 'The same-city board: ρ a (member) × ρ b (member) as a 5 × 5 grid — 9 city-matched cells, of which 5 are the excluded self-pairs on the diagonal; the 4 emerald cells off the diagonal are the true sharings.', svg: db22SameCitySvg() },
      ] },
      { q: 'Write the ask “the names of members with a classic loan due 12-02” as a sequential program using the assignment operation ←, and give the answer.', solution: [
        'Take the loan side first, with a compound predicate: σ due = ‘12-02’ ∧ genre = ‘classic’ (loan) — of the two 12-02 rows (Cara’s Ravan drama and Divya’s Sahib classic), only Divya’s row holds, so d2 ← that row: 1 tuple.',
        'So, join with the membership: j ← member ⋈ d2 — m4 pairs with Divya’s row, giving 1 tuple (m4, Divya, Nashik, Sahib, classic, 12-02).',
        'Now, project the answer: π name (j) = {Divya} — 1 value.',
        'Check the census: 1 loan row → 1 join tuple → 1 name; the assignments named the temporaries d2 and j honestly, and only the final line is displayed.',
        'Hence the program’s answer is Divya — and note the honesty: the assignment added convenience (two readable temporaries) but no power, since the same ask was one nested expression all along.',
      ], answer: '{Divya} — 1 name; the temporaries d2 and j carry the stages, and π name (j) is the displayed line.' },
    ] },
  ] },
]
