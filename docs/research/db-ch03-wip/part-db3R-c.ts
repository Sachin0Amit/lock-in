import type { Block } from '../../../src/data/library/types'

// ---------------------------------------------------------------------------
// seat 3R part part-db3R-c.ts
// ---------------------------------------------------------------------------

// part-db3R-c.ts — CS RUN 55, seat 3.R 'Unit 3 Completion Review', last third:
// the three bloodlines (the algebra under the syntax, the bag honesty,
// data-never-code), the nine-day week plan (the builder db3RWeekSvg lives in
// part-db3R-b.ts and is referenced bare here, as the orchestrator concatenates
// the three parts), the doorstep to ch.4 'Database Design and E-R Modeling'
// with the GATE census recited, and the self-test ladder — the quiz (pinned key
// V-DB3R: [4, 3, 1, 0, 2]) and eleven exercises across three sets spanning all
// seven content seats. Builders db3RCousinPanelSvg (the worked-cousin panel)
// and db3RDependencySvg (the unit dependency graph) are defined here and used
// by this file's solution figures. Ground: cs-db-sks7e-ch3 + cs-db-gate-s9;
// pins-db3.txt PINs D-H. Study-never-reproduce absolute.

function db3RCousinPanelSvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const W = 780
  const H = 402
  const top = 48
  const barH = 22
  const headH = 18
  const rowH = 24
  const n = 5
  const bodyY = top + barH + headH
  const panelH = barH + headH + n * rowH + 8
  const cy = (i: number) => bodyY + i * rowH + rowH / 2 + 4
  const members: [string, string, string][] = [
    ['c1', 'Ila', 'Pune'],
    ['c2', 'Jai', 'Delhi'],
    ['c3', 'Kiran', 'Pune'],
    ['c4', 'Lalit', 'Nashik'],
    ['c5', 'Mohan', 'Delhi'],
  ]
  const loans: [string, string, string, string][] = [
    ['c1', 'Mira', 'classic', '03-02'],
    ['c2', 'Tara', 'drama', '03-05'],
    ['c3', 'Mira', 'classic', '03-12'],
    ['c4', 'Neel', 'thriller', '03-12'],
    ['c5', 'Tara', 'drama', '03-02'],
  ]
  const verdicts: { t: string; keep: boolean }[] = [
    { t: 'keep', keep: true },
    { t: 'refuse', keep: false },
    { t: 'keep', keep: true },
    { t: 'refuse', keep: false },
    { t: 'refuse', keep: false },
  ]
  const memberX = 16
  const memberW = 200
  const loanX = 240
  const loanW = 300
  const verdictX = 556
  const verdictW = 86
  const panel = (x: number, w: number, color: string, title: string, heads: { t: string; x: number; a: 'middle' | 'start' | 'end' }[]): string =>
    `<rect x="${x}" y="${top}" width="${w}" height="${panelH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.2"/>` +
    `<path d="M ${x} ${top + barH} L ${x} ${top + 8} Q ${x} ${top} ${x + 8} ${top} L ${x + w - 8} ${top} Q ${x + w} ${top} ${x + w} ${top + 8} L ${x + w} ${top + barH} Z" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${top + 15.5}" text-anchor="middle" font-family="${font}" font-size="13" fill="#ffffff">${title}</text>` +
    heads.map((h) => `<text x="${h.x}" y="${top + barH + 13.5}" text-anchor="${h.a}" font-family="${font}" font-size="12" fill="#64748b">${h.t}</text>`).join('') +
    Array.from({ length: n - 1 }, (_, i) => i + 1)
      .map((i) => `<line x1="${x + 10}" y1="${bodyY + i * rowH}" x2="${x + w - 10}" y2="${bodyY + i * rowH}" stroke="#94a3b8" stroke-width="0.8" stroke-opacity="0.6"/>`)
      .join('')
  const strike = (cx: number, y: number): string =>
    `<line x1="${cx - 26}" y1="${y - 4}" x2="${cx + 26}" y2="${y - 4}" stroke="#dc2626" stroke-width="1.3" stroke-opacity="0.75"/>`
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The lending cousin, the five-step craft walked on a fresh roster. member2 holds five tuples: c1 Ila Pune, c2 Jai Delhi, c3 Kiran Pune, c4 Lalit Nashik, c5 Mohan Delhi. loan2 holds five tuples: c1 Mira classic 03-02, c2 Tara drama 03-05, c3 Mira classic 03-12, c4 Neel thriller 03-12, c5 Tara drama 03-02 — with c5's row tinted amber as the one new row, because every cousin lends where Esha dropped in the club's own world. A verdict column tests each loan row against genre equals classic: keep, refuse, keep, refuse, refuse. The query box below spells the join with the predicate and the sort, and the result reads Ila and Kiran, both Pune, five candidates surviving as two. The craft footer lists the five steps: read the English and name the tables, name the shape, write the skeleton, fill the predicates, verify row by row." font-family="${font}">` +
    `<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The lending cousin — the five-step craft on a fresh roster</text>` +
    panel(memberX, memberW, '#2563eb', 'member2 — the cousin roster', [
      { t: 'cid', x: memberX + 24, a: 'middle' },
      { t: 'name', x: memberX + 58, a: 'start' },
      { t: 'city', x: memberX + 132, a: 'start' },
    ]) +
    members
      .map(
        (r, i) =>
          `<text x="${memberX + 24}" y="${cy(i)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
          `<text x="${memberX + 58}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          `<text x="${memberX + 132}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[2]}</text>`,
      )
      .join('') +
    panel(loanX, loanW, '#059669', 'loan2 — the cousin ledger', [
      { t: 'cid', x: loanX + 24, a: 'middle' },
      { t: 'film', x: loanX + 58, a: 'start' },
      { t: 'genre', x: loanX + 156, a: 'start' },
      { t: 'due', x: loanX + loanW - 12, a: 'end' },
    ]) +
    `<rect x="${loanX + 1}" y="${bodyY + 4 * rowH + 1}" width="${loanW - 2}" height="${rowH - 2}" fill="#d97706" fill-opacity="0.12"/>` +
    loans
      .map(
        (r, i) =>
          `<text x="${loanX + 24}" y="${cy(i)}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="600" fill="#7c3aed">${r[0]}</text>` +
          `<text x="${loanX + 58}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#1e293b">${r[1]}</text>` +
          `<text x="${loanX + 156}" y="${cy(i)}" font-family="${font}" font-size="12" fill="#334155">${r[2]}</text>` +
          `<text x="${loanX + loanW - 12}" y="${cy(i)}" text-anchor="end" font-family="${font}" font-size="12" fill="#334155">${r[3]}</text>`,
      )
      .join('') +
    `<text x="${loanX + loanW / 2}" y="${bodyY + n * rowH + 16}" text-anchor="middle" font-family="${font}" font-size="12" fill="#d97706" ${halo}>c5’s row — the one new row: every cousin lends, nobody drops</text>` +
    verdicts
      .map((v, i) => {
        const y = cy(i)
        const color = v.keep ? '#059669' : '#64748b'
        return (
          `<text x="${verdictX + verdictW / 2}" y="${y}" text-anchor="middle" font-family="${font}" font-size="12" font-weight="${v.keep ? '600' : '400'}" fill="${color}" ${halo}>${v.t}</text>` +
          (v.keep ? '' : strike(verdictX + verdictW / 2, y))
        )
      })
      .join('') +
    `<text x="${verdictX + verdictW / 2}" y="${top + barH + 13.5}" text-anchor="middle" font-family="${font}" font-size="12" fill="#64748b">genre = ‘classic’</text>` +
    `<rect x="16" y="244" width="748" height="80" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="32" y="266" font-family="${font}" font-size="12.5" fill="#1e293b">select m.name, m.city</text>` +
    `<text x="32" y="284" font-family="${font}" font-size="12.5" fill="#1e293b">from member2 m join loan2 l on m.cid = l.cid</text>` +
    `<text x="32" y="302" font-family="${font}" font-size="12.5" fill="#1e293b">where l.genre = 'classic' order by m.city, m.name;</text>` +
    `<text x="748" y="302" text-anchor="end" font-family="${font}" font-size="12.5" font-weight="600" fill="#059669" ${halo}>→ Ila, Kiran — 5 candidates, 2 survivors</text>` +
    `<rect x="16" y="336" width="748" height="40" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="#94a3b8" stroke-width="1.0"/>` +
    `<text x="390" y="352" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>the five steps — 1 read the English, name the tables · 2 name the shape (join + predicate + sort)</text>` +
    `<text x="390" y="368" text-anchor="middle" font-family="${font}" font-size="12" fill="#334155" ${halo}>3 write the skeleton · 4 fill the predicates · 5 verify row by row — the craft the club rehearsed, on a world one row away</text>` +
    `</svg>`
  )
}

function db3RDependencySvg(): string {
  const font = 'ui-sans-serif, system-ui, sans-serif'
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const W = 780
  const H = 262
  const boxW = 84
  const boxH = 56
  const y = 110
  const pitch = 106
  const x0 = 24
  const seats: { x: number; n: string; name: string; missed: boolean }[] = [
    { x: x0, n: 'seat 3.1', name: 'the pipe', missed: true },
    { x: x0 + pitch, n: 'seat 3.2', name: 'declaring', missed: false },
    { x: x0 + 2 * pitch, n: 'seat 3.3', name: 'the toolbox', missed: false },
    { x: x0 + 3 * pitch, n: 'seat 3.4', name: 'the engine', missed: false },
    { x: x0 + 4 * pitch, n: 'seat 3.5', name: 'the promises', missed: true },
    { x: x0 + 5 * pitch, n: 'seat 3.6', name: 'stored logic', missed: false },
    { x: x0 + 6 * pitch, n: 'seat 3.7', name: 'the craft', missed: false },
  ]
  const center = (s: (typeof seats)[number]) => s.x + boxW / 2
  return (
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The unit dependency graph for planning a restudy route. The chain runs seat 3.1 the pipe, seat 3.2 the declaration, seat 3.3 the toolbox, seat 3.4 the engine, seat 3.5 the promises, seat 3.6 the stored logic, seat 3.7 the craft, joined left to right by arrows. Two dashed violet cross edges ride above: seat 3.1 to seat 3.4, the where-grammar the nests reuse, and seat 3.2 to seat 3.5, the constraint clauses born with the create walks. Seats 3.1 and 3.5 carry red borders as the missed seats, and the emerald restudy route runs 3.1 to 3.2 along the chain, then hops beneath the boxes from 3.2 straight to 3.5 through the cross edge — with seats 3.3 and 3.4 waiting this pass." font-family="${font}">` +
    `<defs><marker id="db3Rdg-v" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker><marker id="db3Rdg-e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#059669"/></marker><marker id="db3Rdg-i" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#334155"/></marker></defs>` +
    `<text x="390" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph — a restudy route read off it</text>` +
    `<text x="390" y="44" text-anchor="middle" font-size="12" fill="#64748b">the chain 3.1 → … → 3.7, two cross edges dashed above, the missed seats marked, the route in emerald</text>` +
    `<path d="M ${center(seats[0])} ${y - 2} L ${center(seats[0])} 92 L ${center(seats[3])} 92 L ${center(seats[3])} ${y - 2}" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db3Rdg-v)"/>` +
    `<text x="${(center(seats[0]) + center(seats[3])) / 2}" y="86" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>the where-grammar the nests reuse</text>` +
    `<path d="M ${center(seats[1])} ${y - 2} L ${center(seats[1])} 70 L ${center(seats[4])} 70 L ${center(seats[4])} ${y - 2}" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db3Rdg-v)"/>` +
    `<text x="${(center(seats[1]) + center(seats[4])) / 2}" y="64" text-anchor="middle" font-size="12" fill="#7c3aed" ${halo}>the constraint clauses born with the tables</text>` +
    seats
      .map(
        (s) =>
          `<rect x="${s.x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="#e2e8f0" fill-opacity="0.5" stroke="${s.missed ? '#dc2626' : '#94a3b8'}" stroke-width="${s.missed ? 2 : 1.2}"/>` +
          `<text x="${center(s)}" y="${y + 22}" text-anchor="middle" font-size="12" fill="${s.missed ? '#dc2626' : '#64748b'}" ${halo}>${s.n}</text>` +
          `<text x="${center(s)}" y="${y + 40}" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b" ${halo}>${s.name}</text>`,
      )
      .join('') +
    seats
      .slice(0, 6)
      .map(
        (s, i) =>
          `<line x1="${s.x + boxW + 3}" y1="${y + boxH / 2}" x2="${seats[i + 1].x - 3}" y2="${y + boxH / 2}" stroke="${i === 0 ? '#059669' : '#334155'}" stroke-width="${i === 0 ? 2.2 : 1.4}" marker-end="url(#${i === 0 ? 'db3Rdg-e' : 'db3Rdg-i'})"/>`,
      )
      .join('') +
    `<path d="M ${center(seats[1])} ${y + boxH + 2} L ${center(seats[1])} 196 L ${center(seats[4])} 196 L ${center(seats[4])} ${y + boxH + 2}" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#db3Rdg-e)"/>` +
    `<text x="${(center(seats[1]) + center(seats[4])) / 2}" y="212" text-anchor="middle" font-size="12" font-weight="600" fill="#059669" ${halo}>the restudy route — 3.1 → 3.2 → 3.5</text>` +
    `<text x="390" y="234" text-anchor="middle" font-size="12" fill="#334155" ${halo}>red border — the seats this route repairs (the set-op collapse at 3.1, the cascade at 3.5) · dashed violet — the cross edges</text>` +
    `<text x="390" y="250" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>seats 3.3 and 3.4 wait this pass — the misses touch neither the toolbox nor the nests</text>` +
    `</svg>`
  )
}

export const blocks3Rc: Block[] = [
  { kind: 'heading', text: 'The Bloodlines: Three Laws the Voice Keeps' },
  { kind: 'para', text: 'A census tells you what Unit 3 said; a bloodline tells you what the rest of the book will keep saying. In this book’s sense, a bloodline is a law that entered quietly in one seat and then recurs everywhere later — the connective tissue that makes many chapters one book rather than separate furniture. The unit leaves exactly three: the algebra under the syntax, the bag honesty, and data-never-code. Each deserves a full recall here, because from chapter 4 onward each will be assumed — used, relied on, built upon — and never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours.' },
  { kind: 'para', text: 'The first bloodline is the algebra under the syntax: every SQL query IS a σ/π/⋈ expression wearing keywords, and the unit proved the claim by matching counts seat after seat. The Pune gate is π over σ — the selection keeping 2 of 5, the projection keeping the named columns. The join board is ⋈ spelled out — the shared mid gluing member to loan into the same 5 pairs chapter 2 counted, Cara doubled and Esha dropped in both voices. The set operations are ∪, ∩ and − typed as keywords, deduplicating by definition exactly as the algebra’s set law demands. And the nests are the calculus’s quantified predicates wearing industry clothes — in, exists, some and all walking the same ∃ and ∀ the Mathematics shelf owns. When chapter 4 asks what a schema is FOR, the answer stands on this bloodline: schemas exist so that expressions over them have meaning.' },
  { kind: 'equation', latex: "\\pi_{name}(\\sigma_{city = \\text{Pune}}(member)) \\;\\equiv\\; \\text{select name from member where city = 'Pune'}", note: 'Bloodline 1 on the pinned walk: the algebra’s Pune selection and projection, and the SQL sentence that computes them — the same 2 rows, Ana and Cara, one wearing notation, one wearing keywords. The join board’s 5 pairs are $member \\bowtie loan$ spelled out, and the not-in nest is the difference wearing syntax.' },
  { kind: 'para', text: 'The second bloodline is the bag honesty: SQL keeps duplicates — in results, in tables, and inside the aggregates — and the two contracts with the set law are distinct and the retention discipline. The bag was the first price the unit paid: select city from member answers 5 rows where chapter 2’s π answered 3, and distinct is the keyword that buys the set back. The set operations keep their side of the law automatically — the union of two 2-row bags answering 2 — while union all sells the bag form back for those who want it. The aggregates keep the other side: they read every row, duplicates included, which is why count over fee says 5 while count(distinct mid) says 4, and why one duplicated 120 walks the average from 102 to 105. The examination habit follows: answer in the bag’s discipline unless distinct is written or the question says otherwise.' },
  { kind: 'equation', latex: '\\text{select distinct city}:\\ 5 \\rightarrow 3 \\qquad \\text{union of two 2-row bags}:\\ 4 \\rightarrow 2 \\qquad \\text{the 120-again walk}:\\ 102 \\rightarrow 105', note: 'Bloodline 2’s three pinned witnesses: distinct buys the set back (5 rows → 3 cities); the set operations deduplicate by definition (4 input rows → 2 output rows); and the aggregates retain the bag unless told otherwise — one duplicated 120 walks the average from 102 to 105.' },
  { kind: 'derivation', title: 'The two averages, priced once', statement: 'The ledger’s own average and the average of the city piles both start from the same 510 — and land on different numbers because the denominators differ.', steps: [
    { label: 'Take the rows', formula: '120 + 260 + 40 + 90 + 0 = 510', explanation: 'the fee ledger’s five amounts, summed; the count is 5 rows, so the row average is $510/5 = 102$.' },
    { label: 'So, the piles', formula: '250 + 260 + 0 = 510', explanation: 'grouped by city, the same money deals into three piles — Pune 250, Delhi 260, Nashik 0 — and conservation holds: Esha’s absence cost nothing because she held nothing.' },
    { label: 'Now, the denominator moves', formula: '510/3 = 170', explanation: 'the average of the piles divides by 3 cities, not 5 rows — Nashik’s zero is a real pile and a real row, and the pile count is the new denominator.' },
    { label: 'Check both', formula: '102 \\ne 170', explanation: 'neither number is wrong: 102 answers the average fine, 170 answers the average city debt — quoting one for the other is the standing trap the craft seat named.' },
  ], result: 'Two honest averages, one trap: 102 over 5 rows, 170 over 3 piles — the denominator is the question.' },
  { kind: 'para', text: 'The third bloodline is data-never-code, and it is the unit’s widest arc: from the type census through the parameterized defense. It began as typing — seat 3.2 declared what a value IS before any value existed, char(10) padding and numeric(3,1) refusing the four-digit 444.5 — and typing is the first wall between data and code: a declared cell cannot silently become syntax. It sharpened at seat 3.6, where the wall’s absence was priced: input concatenated into a predicate becomes PART of the predicate, the quote-break welds an OR-truth onto the login check, and the tautology returns all 5 member rows instead of the 1 intended. The defense was structural, not vigilant: prepared statements separate the statement from the data at the API, so the same hostile input arrives as a value, compares against nothing, and returns no rows.' },
  { kind: 'algorithm', title: 'The parameterized shape, recalled', lines: [
    { code: "prepare stmt from 'select name from member where mid = ?'", note: 'the structure — compiled once, with a ? slot where the data will enter' },
    { code: "set @who = 'm3'", note: 'the data — a typed value, kept separate, never spliced into the statement text' },
    { code: 'execute stmt using @who;', note: 'the run — the engine compares m3 against the mids and returns Cara, 1 row' },
  ], note: 'The pinned defense in its working shape: had the input carried the quote-break, it would arrive as a VALUE to compare — matching no member, returning no rows — because the slot’s contents are never parsed as code. Least privilege (seat 3.5’s grants) bounds what any single compromised query could touch.' },
  { kind: 'equation', latex: "(\\text{name} = '\\text{Ana}' \\wedge \\text{password} = '') \\;\\vee\\; (1 = 1) \\;\\equiv\\; \\text{true}", note: 'Bloodline 3 priced once: the quote-break welds an OR-truth onto the login predicate, and a tautology is true for every row — 5 rows return where 1 was intended. The parameterized query keeps the same input on the data side of the wall, where it matches no member.' },
  { kind: 'terms', items: [
    { term: 'query pipe', def: 'the reading order of every select statement — from names the range, where keeps the rows that pass, select keeps the columns named; the written order (select, from, where) is fixed by the grammar, the reading order by the engine.' },
    { term: 'bag (multiset)', def: 'the collection that keeps multiplicities — SQL’s honest default result and the aggregates’ honest input; distinct buys the set back, and the set operations deduplicate by definition.' },
    { term: 'DDL / DML', def: 'the two halves of the voice: the DDL writes the schema (create, alter, drop), the DML moves the instance (insert, update, delete) — chapter 1’s schema-versus-instance contract typed as statements.' },
    { term: 'group-then-count', def: 'the grouping engine’s law: split the rows into piles first, compute each aggregate within its pile second; where filters rows before the piles exist, having filters the piles after.' },
    { term: 'virtual relation', def: 'the view: a query stored once as a query, its rows materialized on demand — pune_members holds (m1, Ana) and (m3, Cara) at every future select, never frozen.' },
    { term: 'trigger', def: 'a reaction stored IN the database: after insert on loan, the body runs itself — exactly once per event, begin atomic binding the pairing; the procedure waits for a call, the trigger does not.' },
    { term: 'tautology', def: 'a predicate true for every row — the injection’s payload: the quote-break’s OR-truth turned a one-row login check into a five-row leak.' },
    { term: 'parameterized query', def: 'the defense: statement and data separated at the API, the ? slot receiving input as a value that is never parsed as code — data-never-code, enforced structurally.' },
  ] },
  { kind: 'callout', tone: 'theorem', title: 'The unit’s bloodline theorem', text: 'Every SQL query is an algebra expression wearing keywords, SQL keeps duplicates until told otherwise, and data never lives as code — hold the three laws and the chapter is not a syntax list but one machine you can run. Break the first and the queries lose their meanings; break the second and every count lies by the duplicates; break the third and the interface leaks. The rest of the book assumes all three without re-arguing them.' },

  { kind: 'heading', text: 'The Week Plan: One Seat a Day, Nine Days' },
  { kind: 'para', text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is ordinary memory, not moral failure — and the honest fix is spacing: short passes on separate days outlast one long reread by a margin every student eventually meets. The unit was built to be spaced: seven seats, one engine each, every engine with its own small set of pinned counts, so nine days carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day — recurrence is the mechanism, not endurance.' },
  { kind: 'para', text: 'The design is mechanical on purpose. Days 1 through 7 each recall one seat, in census order: Day 1 the pipe — the bag, the gate, the join board; Day 2 the declaration — the seven types and the lifecycle; Day 3 the toolbox — the three scalar families and the aggregate five; Day 4 the engine — the piles, the gates, the nests, the quantified pair; Day 5 the promises — the view, the five constraint families, the grants; Day 6 the stored logic — the call, the trigger, the tautology and the wall; Day 7 the craft — the gym and the four traps. Day 8 redraws the concept map from memory, all seven edges named, and then takes this lesson’s quiz. Day 9 is the doorstep: read chapter 4’s opening ahead, so the design craft arrives already half-familiar.' },
  { kind: 'figure', caption: 'The nine-day spaced-repetition plan: Days 1-7 recall one seat each in census order — the pipe, the declaration, the toolbox, the engine, the promises, the stored logic, the craft; Day 8 redraws the map and takes the quiz; Day 9 previews chapter 4 at the doorstep.', svg: db3RWeekSvg() },
  { kind: 'para', text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page, and only then open the seat to verify; the gap between what you produced and what is pinned is the day’s actual work, and what comes easily can be shortened while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 8 is where the ladder ahead lands: the quiz runs five items with five options each, and the exercises climb three sets — L1 for census recall, L2 for the cascade, the stored logic, the craft and the fresh cousin, L3 for the restudy route, the bloodlines and the doorstep — spanning all seven content seats. Adapt honestly rather than abandoning the plan: fold a clean day’s minutes forward, restudy only the pinned line that would not come, and keep Day 9 light — a preview, not a session.' },

  { kind: 'heading', text: 'The Doorstep: Chapter 4, Database Design and E-R Modeling' },
  { kind: 'para', text: 'A completion review owes you a direction to walk next, and the unit’s closing census promised one explicitly: the query craft ends where the design craft begins. Stand on the doorstep and look back first. Behind you is one voice in seven seats — the pipe, the declaration, the toolbox, the engine, the promises, the stored logic and its risk, the craft — and, spread over the nine days just planned, a schedule that keeps it yours. In front of you is chapter 4, Database Design and E-R Modeling — the subject that decides what the queries of this whole unit stood on.' },
  { kind: 'para', text: 'The doorway’s question is the one the unit ran past. Every query you wrote — the gate, the join, the roll-up, the nests — ran against tables designed before it: member, loan, fee, screening, their columns, their keys, their constraints. Who decided that mid identifies a member, that loan’s key is the pair (mid, film), that fee’s amounts may not go negative? Not the query craft — the query craft inherited those decisions and priced them. That decision-making is DESIGN, and the E-R model is its notation: entities and the relationships between them, drawn first and translated into the schemas the queries stand on. Nothing this unit taught is wasted at that door — the keys the joins glue on, the constraints the writes obey, the views that narrow what users see are design’s OUTPUT, and chapter 4 teaches the craft that produces them.' },
  { kind: 'para', text: 'Recite the unit’s examination census before walking through. GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing sets, and UGC NET’s Unit 4 asks the same walks in its own wording — the seven seats served the rung clause by clause, seat 3.7 rehearsed it whole, and this review’s quiz and exercises are the rung’s own self-test. The S9 ledger’s other subjects wait in their own chapters: normalization grows from the identification craft of chapter 2, and the transactions from the declaration seat’s all-or-nothing echo. The rung’s SQL line, though, is served — and the doorstep is where you claim it.' },
  { kind: 'callout', tone: 'exam', title: 'Where Unit 3 served the exam line', text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names SQL query writing and nested subqueries as standing sets, and Unit 3 served the rung whole. Seats 3.1 through 3.4 built the muscle — the clause walks, the declared ground, the toolbox, the grouping and the nests — seat 3.5 added the constraint and authorization identifications the papers ask as violation questions, seat 3.6 added the trigger and injection recognitions, and seat 3.7 rehearsed the whole register under pressure. Every exercise below is written to that register: a question, a query, an honest result — the walk from question to result is the skill the marks are for.' },

  { kind: 'heading', text: 'The Self-Test Ladder: Quiz, Then Exercises' },
  { kind: 'para', text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, five options each, spread across the unit’s seats — and it should be taken cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: eleven questions across three sets, spanning all seven content seats. The rule is the house’s own: every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the lending cousin’s craft panel, and the unit dependency graph for planning a restudy route.' },
  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'Two arms run on the pinned roster: select city from member where city = ‘Pune’ union select city from member where city = ‘Delhi’. What does the engine return, and under which discipline?',
      options: [
        'Four rows — Pune, Pune, Delhi, Delhi: the two bags merge with their multiplicities intact.',
        'Three rows — Delhi, Nashik, Pune: every city of the roster eventually appears in a union.',
        'One row — the union collapses the merged bag to a single tuple.',
        'Two rows — Pune and Delhi — because the where clauses run after the union has merged the arms.',
        'Two rows — Delhi and Pune: union is a set operation, each arm collapses to a set before the merge, and the multiplicities die there.',
      ],
      answer: 4,
      explain:
        'Option 4 is right: union is chapter 2’s ∪ typed as a keyword, and a set holds each element once — the Pune arm’s bag of Pune, Pune collapses, the Delhi arm’s bag of Delhi, Delhi collapses, and the merge holds {Delhi, Pune}, 2 rows, the pinned census. Option 0 describes union all, the bag form the seat priced against it: keep the all and 4 rows return. Option 1 invents Nashik, which failed both arms’ predicates and never entered either bag — a union cannot add rows no arm produced. Option 2 confuses the set collapse with aggregation: a set of two elements is two rows, and nothing in a union sums or counts. Option 3 reverses the pipeline: the where clauses price each arm BEFORE the union merges them — the arms are full queries, and the merge is the last station, not the first.',
    },
    {
      q: 'The fee ledger sums to 510 over 5 rows; grouped by city it reads Pune 250, Delhi 260, Nashik 0. A colleague reports the ‘average city fee’. What is it, and why is it not 102?',
      options: [
        '102 — averaging the city sums must return the same number as averaging the rows, since both start from 510.',
        '260 — the average city fee is the largest city sum, since Delhi alone carries the biggest pile.',
        '85 — Nashik contributes a zero, so the average drops below the rows’ 102 by exactly that discount.',
        '170 — the same 510 divided by 3 city piles, not by 5 rows: averaging the group sums divides by piles.',
        '510 — the grouping conserves the total, so the reported average is the total itself.',
      ],
      answer: 3,
      explain:
        'Option 3 is right: the per-city sums are 250, 260 and 0, and their average is 510 over 3 piles — 170, the pinned census. Both averages are honest answers to different questions: 102 is 510 over 5 fines, 170 is 510 over 3 cities, and the denominator is the whole difference. Option 0 is the trap itself — same total, different denominator, so the two averages cannot agree. Option 1 confuses the average with the maximum: Delhi’s 260 is the largest pile, but an average of 250, 260 and 0 cannot equal the largest member. Option 2 invents arithmetic — the zero pile lowers no denominator; 510 divided by 3 is 170 regardless of what any pile holds. Option 4 confuses the sum with the average: conservation guarantees the total survives the grouping, and the average is that total divided by the pile count, not the total itself.',
    },
    {
      q: 'loan’s mid was declared with on delete cascade toward member, and fee carries the same declaration. The member row for m4 is deleted. What does the engine do?',
      options: [
        'Refuses the delete — a member with rows in child tables cannot be removed.',
        'Deletes three rows together — the member row, the loan row (m4, Sahib) and the fee row (m4, Sahib, 0).',
        'Deletes the member row and leaves the loan and fee rows standing with null mids.',
        'Deletes only the member row — a cascade stops after one level.',
        'Deletes the member row and the loan row, but the fee row survives — cascades never cross two tables.',
      ],
      answer: 1,
      explain:
        'Option 1 is right: the cascade follows every declared reference, and the pinned arithmetic counts three — Divya’s member row, her loan row (m4, Sahib) and her fee row (m4, Sahib, 0) die together. Option 0 describes the restrict or no-action behavior: an honest policy and the foreign key’s default refusal — but not the one declared here, where the cascade was written into the schema precisely so the departure is not refused. Option 2 describes on delete set null, the alternative walk the seat priced against the cascade: the loan row survives carrying a null mid — a different promise, not this one. Option 3 invents a one-level limit; the cascade follows the declarations wherever they lead, level after level. Option 4 invents a two-table limit — fee’s declaration fires exactly as loan’s did, and the chain only stops where the references stop.',
    },
    {
      q: 'A login check builds its predicate by string concatenation: where name = ‘…’ and password = ‘…’. The password input arrives carrying the quote-break ‘ OR ‘1’=‘1. What does the query return?',
      options: [
        'All five member rows — the OR-truth makes the predicate a tautology, true for every row.',
        'One row — the intended member, since the name test still compares honestly.',
        'No rows — the broken quoting is a syntax error, and the engine refuses the statement.',
        'Only the rows whose stored password is literally the text 1=1.',
        'Five rows — but only because the engine silently repairs the quote before running.',
      ],
      answer: 0,
      explain:
        'Option 0 is right: concatenation splices the input into the predicate text, so the engine reads name = ‘…’ and password = ‘’ OR ‘1’=‘1 — the AND-pair fails honestly for every row, but the OR-truth 1 = 1 is true for every row, the whole disjunction is a tautology, and all 5 member rows return where 1 was intended: the pinned arithmetic. Option 1 forgets that the OR-truth outranks the failing pair — one true disjunct is enough. Option 2 is the comfortable lie: the classic quote-break composes a legal, if hostile, statement — which is precisely the danger, since the engine cannot tell attack from query. Option 3 misreads the tautology as a value comparison; 1 = 1 was never compared against stored data. Option 4 invents a repair that does not happen — engines parse what they are handed, which is why the defense is structural: the parameterized query hands the same input to a ? slot as a VALUE, it matches no member, and no rows return.',
    },
    {
      q: 'create view pune_members as select mid, name from member where city = ‘Pune’. What is stored, and what does a later select * from pune_members return?',
      options: [
        'A frozen copy of the two rows at creation time; the later select returns that snapshot.',
        'Nothing — a view stores no query and no rows; it is only a name in the catalog.',
        'Only the defining query is stored; the later select returns the 2 rows (m1, Ana), (m3, Cara), materialized on demand.',
        'The whole member table — a view always exposes its base relation without narrowing.',
        'The two rows as they were at creation; later changes to member never reach the view.',
      ],
      answer: 2,
      explain:
        'Option 2 is right: the view is a virtual relation — stored once as its defining query, with its rows computed fresh at every use; the later select walks the stored query against the live member table and materializes (m1, Ana) and (m3, Cara), the pinned 2 rows. Options 0 and 4 describe a materialized snapshot — a table copy — which is exactly what a view in this census is not: the rows are never stored, so they can never go stale. Option 1 erases the wrong half: the rows are not stored, but the QUERY is — that stored query is the whole content of the view. Option 3 erases the where clause: the view narrows to the Pune rows, 2 of the roster’s 5 — narrowing what a user can see is the view’s classic security use.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Recount seat 3.1’s census cold, one line per walk: the name projection, the city projection and its distinct form, the Pune gate, the two like patterns, the two-key sort, the union of the two city arms, the classics-due-03-02 intersect, and the null ladder.',
          solution: [
            'Take the roster as pinned: five tuples — Ana of Pune, Bala of Delhi, Cara of Pune, Divya of Nashik, Esha of Delhi.',
            'So, the projections: select name from member returns 5 rows, one per tuple; select city from member returns the bag — 5 rows with Pune twice and Delhi twice — and select distinct city collapses it to 3: Delhi, Nashik, Pune.',
            'Now, the gate and the patterns: where city = ‘Pune’ keeps 2 of 5, Ana and Cara; name like ‘A%’ keeps Ana alone; film like ‘%an’ keeps the two Ravan rows.',
            'Check the arrangement and the set ops: order by city, name reads Bala, Esha, Divya, Ana, Cara — Delhi ×2, Nashik, Pune ×2; the Pune arm union the Delhi arm answers {Delhi, Pune}, 2 rows from 4; the intersect of the classic titles with the 03-02 dues answers {Sahib}, Vastra being a thriller.',
            'Hence the null ladder: a null city satisfies neither = ‘Pune’ nor <> ‘Pune’ — unknown both ways, the row dropped from both arms, is null the rescue.',
          ],
          answer: '5 · the bag 5 (2-2-1) · distinct 3 · {Ana, Cara} · like 1 and 2 · the sort and {Delhi, Pune} and {Sahib} as pinned · the null drops from both arms.',
        },
        {
          q: 'Re-price seat 3.2’s declaration cold: the type census and its two priced types, the club’s create-table walks, and the whole lifecycle — insert, the refusal, the insert-select, the update, the delete, the alter, the drop.',
          solution: [
            'Take the type census: 7 basic types — char, varchar, int, smallint, numeric, real/double precision, float.',
            'So, the two priced: char(10) holding ‘Avi’ appends 7 spaces to fill the fixed width; numeric(3,1) stores 44.5 exactly — 3 digits total, 1 after the point — and refuses 444.5, one digit over the budget.',
            'Now, the declarations: member with 3 columns and primary key (mid); loan with 4 and primary key (mid, film), plus foreign key (mid) references member(mid) — chapter 2’s identification craft typed at last.',
            'Check the lifecycle on the pinned world: insert (‘m6’, ‘Farid’, ‘Pune’) grows member to 6 tuples, and the duplicate-mid insert is refused by the primary key; the insert-select seats 2 zero rows for the loans due 2026-03-12; update amount = amount + 30 walks Cara’s rows 40→70 and 90→120; the delete of the zero rows leaves 4; alter declares a 4th column; drop removes the relation itself.',
            'Hence the split: the DDL wrote the schema once (create, alter, drop) and the DML moved the instance many times (insert, update, delete) — chapter 1’s contract priced in statements, with the transaction echo waiting beyond this unit.',
          ],
          answer: '7 types · 7 spaces · 44.5 yes, 444.5 no · the keyed declarations · 6 tuples, the duplicate refused, 2 zero rows, [70, 120], 4 remain, 4 columns, the relation gone.',
        },
        {
          q: 'Re-run seat 3.3’s toolbox cold: the six math calls, the six text calls, the date walk, and the aggregate five with its two disciplines — the distinct count and the retention honesty.',
          solution: [
            'Take the math family: ABS(-40) → 40 · ROUND(102.6) → 103 · CEIL(2.1) → 3 · FLOOR(2.9) → 2 · MOD(7,2) → 1 · POWER(2,10) → 1024.',
            'So, the text family: CONCAT(‘Sahib’, ‘ disc’) → ‘Sahib disc’ · UPPER(‘classic’) → ‘CLASSIC’ · LENGTH(‘Ravan’) → 5 · SUBSTRING(‘Vastra’, 1, 3) → ‘Vas’ · REPLACE(‘classic’, ‘c’, ‘k’) → ‘klassik’ · TRIM padded → clean.',
            'Now, the date family: YEAR(‘2026-03-02’) → 2026 with MONTH → 3 and DAY → 2 — the club year declared; DATEDIFF(‘2026-03-05’, ‘2026-03-02’) → 3 and DATEDIFF(‘2026-03-12’, ‘2026-03-02’) → 10; DATE_FORMAT(‘2026-03-02’, ‘%d/%m’) → 02/03.',
            'Check the kind shift: the aggregate five read the whole column — avg 102, sum 510, max 260, min 0, count 5 — and count(distinct mid) over fee returns 4, Cara’s two rows collapsed to one borrower.',
            'Hence the retention honesty: add m1’s Sahib at 120 again and the average walks 102 → 105 — the aggregates count the bag unless told otherwise; nulls are skipped, count(*) alone never skips.',
          ],
          answer: 'the six math calls · the six text calls · 2026/3/2 · 3 · 10 · 02/03 · avg 102 · sum 510 · max 260 · min 0 · count 5 · count(distinct) 4 · the 120-again walk: avg 105.',
        },
        {
          q: 'Re-deal seat 3.4’s engine cold: the city head-count, the fees-per-city pipe, the having gate, the scalar nest, the membership and existence probes, and the quantified pair — with the where-versus-having order stated as law.',
          solution: [
            'Take the splitter: group by city deals the roster into three piles — Pune 2, Delhi 2, Nashik 1 — one row per pile, the counters summing back to 5.',
            'So, the money pipe: member joined to fee on the shared mid, grouped by city — Pune 250 (Ana’s 120 plus Cara’s 40 and 90), Delhi 260, Nashik 0 — and Esha builds no pair, so no pile, so no row.',
            'Now, the gates and nests: having count(*) >= 2 keeps Pune and Delhi; the scalar nest freezes the inner avg at 102 and the outer walk keeps 120 and 260 — {Ravan, Sahib}; in over the 03-02 dues returns {Sahib, Vastra}; not in over the fee mids returns {Esha}.',
            'Check the probes and the quantifiers: exists finds Ana, Bala, Cara, Divya — 4 of 5, and count(distinct mid) over loan agrees at 4 with Cara’s doubling collapsed; not exists finds Esha; amount > all (the ledger’s amounts) is empty, because 260 cannot beat itself, while amount > some (the ledger’s amounts) returns the four nonzero rows.',
            'Hence the order as law: where filtered the rows before the piles existed, having filtered the piles after — and the quantified pair priced the calculus’s ∃ and ∀ in plain syntax.',
          ],
          answer: 'piles 2-2-1 · fees 250/260/0 · having keeps two · {Ravan, Sahib} · {Sahib, Vastra} · {Esha} twice · exists 4 · > all empty · > some the four nonzero.',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Walk seat 3.5’s departure arithmetic twice: with on delete cascade on both child tables, what happens to m4’s rows; under on delete set null, what survives and how; and where do the unique and check families stand on the pinned instance?',
          solution: [
            'Take the declaration as pinned: loan and fee each reference member, m4 is Divya of Nashik, and she holds one loan row (m4, Sahib) and one fee row (m4, Sahib, 0).',
            'So, the cascade walk: deleting m4 removes the member row, and the declared references fire in turn — the loan row and the fee row die with it: 3 rows gone together, the pinned arithmetic.',
            'Now, the alternative: under on delete set null the child rows are not deleted — the loan row survives carrying a null mid, its reference erased instead of its existence; the same departure, a different declared consequence.',
            'Check the other families on the pinned instance: every (name, city) pair across member is distinct — the unique promise holds — and amount >= 0 holds on all 5 fee rows — the check promise holds; each is a schema fact no single row can prove.',
            'Hence the seat’s picture: the constraint narrows what you may WRITE, and the cascade arithmetic is that narrowing at its sharpest — the schema, not the application, deciding what a departure costs.',
          ],
          answer: '3 rows die together under cascade; set null leaves the loan row alive with a null mid; unique and check hold on the pinned instance.',
        },
        {
          q: 'Re-walk seat 3.6’s stored logic: the procedure call and its effect on the ledger, the trigger firing and its exactly-once guarantee, and the quote-break that turns a login check into a leak — with the defense named structurally.',
          solution: [
            'Take the procedure: add_fine carries three IN parameters and inserts into fee; call add_fine(‘m3’, ‘Vastra’, 70) seats the 6th fee row, and the ledger’s sum walks 510 → 580.',
            'So, the distinction in kind: a procedure performs work when CALLED — the application knocks; a trigger performs work when the EVENT lands — after insert on loan, with begin atomic binding the insert and its reaction into one indivisible step.',
            'Now, the trigger walk: inserting loan (m5, ‘Gulaab’, ‘drama’, ‘2026-03-15’) fires the body exactly once — one zero-fee row (m5, Gulaab, 0) appears, with no application code involved at all.',
            'Check the risk on the same world: the login check built by concatenation meets the quote-break ‘ OR ‘1’=‘1 — the AND-pair fails honestly, the OR-truth is true for every row, and the query returns all 5 member rows instead of the 1 intended.',
            'Hence the defense and the discipline: the prepared statement hands the input to a ? slot as a value, never parsed as code, and least privilege bounds the blast radius — code lives in procedures, reactions live in triggers, data never lives as code.',
          ],
          answer: 'the call seats the 6th row (510 → 580); the trigger fires once for (m5, Gulaab, 0); the tautology leaks 5 rows — the parameterized wall and least privilege stop the class, not the instance.',
        },
        {
          q: 'Run four of the craft gym’s questions cold, naming the shape before each query: the members with a classic out, the cities with more than one member, the most expensive fine, and the average city fee — with the denominator trap priced.',
          solution: [
            'Take the questions one at a time, shape first: (a) a join with a genre predicate; (b) a group by with a having gate; (c) max, then the join back for the name; (d) the group sums averaged.',
            'So, (a): member joined to loan on the shared mid, where genre = ‘classic’ — the surviving pairs are Ana–Sahib and Divya–Sahib: {Ana, Divya}, Sahib twice, Cara’s rows refusing.',
            'Now, (b) and (c): group by city with having count(*) >= 2 reads the piles Pune 2, Delhi 2, Nashik 1 and keeps {Delhi, Pune}; max(amount) reads 260 and the join back names m2’s row — the most expensive fine is Ravan at 260.',
            'Check (d) against the trap: the group sums are Pune 250, Delhi 260, Nashik 0 — the average city fee is 510 over 3 piles, 170, NOT the 102 average of rows; the denominator is the whole question.',
            'Hence the discipline: read the English, name the tables, name the shape, fill the predicates, verify row by row — the five steps that turned seven seats of syntax into one craft.',
          ],
          answer: '{Ana, Divya} · {Delhi, Pune} · Ravan at 260 · the city average 170, not 102.',
        },
        {
          q: 'A lending cousin of the club keeps member2(cid, name, city) — (c1, Ila, Pune), (c2, Jai, Delhi), (c3, Kiran, Pune), (c4, Lalit, Nashik), (c5, Mohan, Delhi) — and loan2(cid, film, genre, due) — (c1, Mira, classic, 2026-03-02), (c2, Tara, drama, 2026-03-05), (c3, Mira, classic, 2026-03-12), (c4, Neel, thriller, 2026-03-12), (c5, Tara, drama, 2026-03-02). The question: list the members with a classic out, arranged by city then name. Walk the five-step craft, give the result, and say what the cousin’s one new row changes against our own club.',
          solution: [
            'Take step one: read the English and name the tables — two relations, member2 and loan2, glued by the shared cid exactly as member and loan are.',
            'So, step two names the shape: a join with a genre predicate and a sort — not a group, not a nest, no aggregate anywhere.',
            'Now, steps three and four: write the skeleton — select m.name, m.city from member2 m join loan2 l on m.cid = l.cid where l.genre = ‘classic’ order by m.city, m.name — with the predicates filled from the question’s own words.',
            'Check step five row by row: c1’s Mira is classic (keep), c2’s Tara is drama (refuse), c3’s Mira is classic (keep), c4’s Neel is thriller (refuse), c5’s Tara is drama (refuse) — 5 candidates, 2 survivors, both of Pune, and the sort reads Ila then Kiran.',
            'Hence the cousin’s one new row: c5 lends, so nobody drops — where our own club’s join lost Esha, the cousin’s join loses no one; the craft is identical, and the world differs by exactly one row.',
          ],
          answer: 'Ila, Kiran — 5 candidates, 2 survivors, both Pune; the new c5 row means nobody drops where Esha dropped.',
          figures: [
            {
              caption: 'The lending cousin: member2 and loan2 on one board, c5’s row tinted as the one new row, the verdict column testing each loan against genre = ‘classic’, the query spelled in full, and the result — Ila, Kiran, 5 candidates surviving as 2.',
              svg: db3RCousinPanelSvg(),
            },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'Suppose this lesson’s quiz found two soft seats in your recall: the set-operation collapse (seat 3.1’s ground) and the cascade arithmetic (seat 3.5’s ground). Using the unit dependency graph, plan the minimal restudy route — which seats, in which order, what each hop recaps, and what can wait.',
          solution: [
            'Take the graph as the map’s chain plus its cross edges: 3.1 → 3.2 → 3.3 → 3.4 → 3.5 → 3.6 → 3.7, with 3.1 → 3.4 riding above (the where-grammar the nests reuse) and 3.2 → 3.5 (the constraint clauses born with the create walks).',
            'So, the first miss points at 3.1, the chain’s head: the route opens there — the pipe, the bag, the union’s collapse — and the set-op discipline is the whole of that miss.',
            'Now, the second miss points at 3.5, and the cross edge carries the route from 3.2 straight there: restudy 3.2’s declaration first (the keys and references the constraints bind), then take the cross edge into the cascade arithmetic.',
            'Check what can wait: 3.3 and 3.4 sit on the chain between 3.2 and 3.5, but neither miss touches the toolbox or the nests — the cross edge lets this pass skip them honestly, and 3.6 with 3.7 stand on the route’s result rather than feeding it.',
            'Hence the minimal route: 3.1 → 3.2 → 3.5, entered through the cross edge the create walks already opened — the collapse re-priced, the declarations re-walked, the cascade re-arithmetic’d.',
          ],
          answer: 'Restudy 3.1 → 3.2 → 3.5 in dependency order; 3.3 and 3.4 wait this pass.',
          figures: [
            {
              caption: 'The unit dependency graph: the chain 3.1 through 3.7, the cross edges 3.1 → 3.4 and 3.2 → 3.5 dashed above, the missed seats 3.1 and 3.5 marked with red borders and red labels, and the restudy route 3.1 → 3.2 → 3.5 read straight off the plate — with 3.3 and 3.4 waiting this pass.',
              svg: db3RDependencySvg(),
            },
          ],
        },
        {
          q: 'Recite the three bloodlines with their witnesses, then wear the algebra openly: for each of three queries — the Pune gate, the fees-per-city roll-up, and the members with no fee row — name the σ/π/⋈/− expression it wears and its pinned result.',
          solution: [
            'Take the bloodlines in order: the algebra under the syntax — every query is σ, π, ⋈ dressed; the bag honesty — duplicates retained until distinct, and retained by the aggregates; data-never-code — from the type census through the parameterized defense.',
            'So, the first query: select name from member where city = ‘Pune’ is π over σ — the Pune selection projected to names — and the count is the algebra’s own: 2 rows, Ana and Cara.',
            'Now, the second: the roll-up is the join ⋈ (member with fee on the shared mid) feeding the grouping — a growth the algebra honestly lacked — with the pinned piles Pune 250, Delhi 260, Nashik 0, and Esha dropped at the join, the drop-out witness again.',
            'Check the third: select name from member where mid not in (select mid from fee) is the difference wearing syntax — the fee mids {m1, m2, m3, m4} subtracted from the roster’s {m1, m2, m3, m4, m5} — and {m5} walks out: Esha, in yet another accent.',
            'Hence the thread: the bag honesty rode the roll-up (the aggregates counted every row, count(distinct mid) said 4 of 5), and data-never-code stands behind all three — every query ran on declared types, with no input spliced into any predicate.',
          ],
          answer: 'π over σ → 2; ⋈ then the grouping → 250/260/0 with Esha dropped; the difference → {m5} — three bloodlines, three accents, one algebra.',
        },
        {
          q: 'Close the unit the way the review does: recite the S9 lens whole — what the GATE CSE Section 9 line names and which seats served it — then state the chapter 4 doorstep: what design adds that query craft cannot, and why the E-R model is the right next station.',
          solution: [
            'Take the exam line first: GATE CSE’s Section 9 names SQL query writing and nested subqueries as standing sets; UGC NET’s Unit 4 asks the same walks in its own wording.',
            'So, the service map: seats 3.1 through 3.4 built the query-writing muscle clause by clause — the pipe, the declarations, the toolbox, the grouping and the nests — and seat 3.7 rehearsed it all under pressure in the gym.',
            'Now, the whole-rung claim: every exercise in this lesson was written to that register — a question, a query, an honest result — because the marks are for the walk from question to result, and the walk has now been rehearsed across all seven seats.',
            'Check the doorstep: the unit ran every query against tables designed before it — member, loan, fee, screening — and never once asked who decided those tables, their columns, their keys, their constraints. That decision is design, and chapter 4’s subject is the E-R model: entities and the relationships between them, drawn first and translated into the schemas the queries stand on.',
            'Hence the close: the query craft ends where the design craft begins — the schema before the queries, the E-R model the next station — and the week plan’s Day 9 reads ahead so the door opens on a familiar room.',
          ],
          answer: 'S9’s SQL rung served whole by the seven seats; the doorstep is chapter 4’s E-R design — the schema before the queries.',
        },
      ],
    },
  ],
},
]

