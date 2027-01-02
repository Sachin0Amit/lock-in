
// ---------------------------------------------------------------------------
// seat 2R part part-db2R-a.ts
// ---------------------------------------------------------------------------

// part-db2R-a.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', first third:
// every SVG builder the lesson uses (concept map, week ladder, doorstep,
// projectionist cousin panel, dependency graph — DLD slate palette, pure computed
// strings), then the unit census recalled seat by seat and the concept map
// walked edge by edge.

export function db2RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const boxW = 150
  const boxH = 132
  const boxY = 100
  const stations = [
    { x: 25, tag: 'seat 2.1', t1: 'The tables', t2: '', lines: ['member 5×3 · loan 5×4', 'the domain discipline', 'keys: the first pass'] },
    { x: 197, tag: 'seat 2.1', t1: 'The set law', t2: '', lines: ['a relation is a set', 'no duplicate tuples', 'mids unique · π dedups'] },
    { x: 369, tag: 'seat 2.2', t1: 'The operations', t2: '', lines: ['σ 2-and-2 · π 5→3', '∪ 4 · − {m5} · × 25', '⋈ 5 · closure · ρ · ←'] },
    { x: 541, tag: 'seat 2.3', t1: 'The declarative', t2: 'mirror', lines: ['tuple walk: 2 loans', 'domain walk: 2 films', 'completeness'] },
    { x: 713, tag: 'seat 2.4', t1: 'The identification', t2: 'promise', lines: ['Ravi twice kills name', 'pid · email the keys', '{hall, hour} composite'] },
    { x: 885, tag: 'seat 2.5', t1: 'The audit', t2: '', lines: ['rule zero + 12 rules', '1-6 representation', '7-12 manipulation'] },
  ]
  const stationSvg = stations
    .map((s) => {
      const titleY = s.t2 ? boxY + 46 : boxY + 52
      return (
        `<g><rect x="${s.x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
        `<text x="${s.x + boxW / 2}" y="${boxY + 22}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${s.tag}</text>` +
        `<text x="${s.x + boxW / 2}" y="${titleY}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${s.t1}</text>` +
        (s.t2 ? `<text x="${s.x + boxW / 2}" y="${boxY + 63}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${s.t2}</text>` : '') +
        s.lines
          .map((l, i) => `<text x="${s.x + boxW / 2}" y="${boxY + 90 + i * 17}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${l}</text>`)
          .join('') +
        `</g>`
      )
    })
    .join('')
  const arrowSvg = stations
    .slice(0, 5)
    .map(
      (_, i) =>
        `<line x1="${stations[i].x + boxW + 2}" y1="${boxY + 66}" x2="${stations[i + 1].x - 3}" y2="${boxY + 66}" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RCmArrow)"/>`
    )
    .join('')
  const edges = [
    { cx: 186, l1: 'counted rows force', l2: 'the set law' },
    { cx: 358, l1: 'the law licenses', l2: 'the operations' },
    { cx: 530, l1: 'procedural gains', l2: 'its mirror' },
    { cx: 702, l1: 'queries name tuples', l2: 'through keys' },
    { cx: 874, l1: 'the promises', l2: 'get audited' },
  ]
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e.cx}" y1="240" x2="${e.cx}" y2="262" stroke="#d97706" stroke-width="1.5"/>` +
        `<text x="${e.cx}" y="281" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l1}</text>` +
        `<text x="${e.cx}" y="298" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l2}</text>`
    )
    .join('')
  const chips = [
    { x: 45, w: 305, label: 'the set law — a relation is a set', sub: 'returns at every operation' },
    { x: 370, w: 305, label: 'closure — every output a relation', sub: 'the algebra composes' },
    { x: 695, w: 305, label: 'the declarative mirror — complete', sub: 'SQL inherits both voices' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="${c.x}" y="364" width="${c.w}" height="24" rx="12" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="${c.x + c.w / 2}" y="381" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>` +
        `<text x="${c.x + c.w / 2}" y="403" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${c.sub}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 1060 452" role="img" aria-label="Unit 2 concept map: six stations from the tables through the set law, the operations, the declarative mirror and the identification promise to the audit, joined by five named edges, with the three bloodlines banded beneath." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RCmArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker></defs>
<text x="530" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Unit 2 · The Relational Model — the concept map</text>
<text x="530" y="54" text-anchor="middle" font-size="12" fill="#64748b">six stations, five named edges — the tables and the set law both ride seat 2.1</text>
${stationSvg}
${arrowSvg}
${edgeSvg}
<rect x="25" y="330" width="1010" height="86" rx="10" fill="#e2e8f0"/>
<text x="45" y="352" font-size="12" font-weight="700" fill="#334155" ${halo}>THE THREE BLOODLINES</text>
${chipSvg}
<text x="530" y="436" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the stations are where the laws were earned — the band is what rides forward</text>
</svg>`
}

export function db2RWeekSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const days = [
    { tag: 'Day 1', l1: 'the film club', l2: 'member 5×3 · loan 5×4', l3: 'recount the rosters' },
    { tag: 'Day 2', l1: 'the algebra', l2: 'σ 2 · π 3 · ∪ 4 · × 25', l3: 'replay the walks' },
    { tag: 'Day 3', l1: 'the calculus', l2: '2 loans · 2 films', l3: 'mirror both walks' },
    { tag: 'Day 4', l1: 'the keys', l2: 'Ravi · pid · email', l3: 'rebuild the key ladder' },
    { tag: 'Day 5', l1: 'the audit', l2: 'rule zero + 12 rules', l3: 're-run the twelve' },
    { tag: 'Day 6', l1: 'map + self-test', l2: 'redraw all 5 edges', l3: 'then take the quiz' },
    { tag: 'Day 7', l1: 'the doorstep', l2: 'preview ch.3 SQL', l3: 'read ahead, lightly' },
  ]
  const w = 138
  const h = 96
  const pitch = 148
  const x0 = 12
  const floor = 430
  const yOf = (i: number) => 318 - 25 * i
  const stemSvg = days
    .map((_, i) => {
      const x = x0 + i * pitch
      const fill = i < 5 ? '#2563eb' : '#059669'
      return `<rect x="${x}" y="${yOf(i)}" width="${w}" height="${floor - yOf(i)}" fill="${fill}" opacity="0.10"/>`
    })
    .join('')
  const panelSvg = days
    .map((d, i) => {
      const x = x0 + i * pitch
      const y = yOf(i)
      const stroke = i < 5 ? '#2563eb' : '#059669'
      return (
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>` +
        `<text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>${d.tag}</text>` +
        `<text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${d.l1}</text>` +
        `<text x="${x + w / 2}" y="${y + 61}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${d.l2}</text>` +
        `<text x="${x + w / 2}" y="${y + 78}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${d.l3}</text>`
      )
    })
    .join('')
  return `<svg viewBox="0 0 1050 468" role="img" aria-label="Spaced-repetition week plan: seven day panels rising left to right, days one to five recalling the film club, the algebra, the calculus, the identification craft and the Codd audit, day six redrawing the concept map and taking the quiz, day seven previewing chapter three at the doorstep." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="525" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The spaced-repetition week plan</text>
<text x="525" y="52" text-anchor="middle" font-size="12" fill="#64748b">one seat a day for five days in census order, the map redrawn from memory on Day 6, the doorstep on Day 7</text>
${stemSvg}
<line x1="14" y1="${floor}" x2="1036" y2="${floor}" stroke="#94a3b8" stroke-width="1.5"/>
${panelSvg}
<text x="525" y="452" text-anchor="middle" font-size="12" fill="#64748b">revisit each seat once — every count above is the unit’s own pinned census, not new material</text>
</svg>`
}

export function db2RDoorstepSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const seats = ['2.1 the film club', '2.2 the algebra', '2.3 the calculus', '2.4 the identification craft', '2.5 Codd’s twelve']
  const seatSvg = seats
    .map((s, i) => `<text x="140" y="${150 + i * 22}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${s}</text>`)
    .join('')
  const chips = [
    { y: 96, label: 'rule 5’s sublanguage arrives' },
    { y: 136, label: 'a where-clause is a predicate' },
    { y: 176, label: 'σ and π in industry clothes' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="616" y="${c.y}" width="198" height="30" rx="15" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="715" y="${c.y + 20}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 920 444" role="img" aria-label="Doorstep figure: the Unit 2 plate with its five seats at the left, a door labeled chapter three, SQL, the Standard Voice, three chips beside it reading rule five's sublanguage arrives, a where-clause is a predicate, and sigma and pi in industry clothes, and a further green door labeled beyond chapter three for the design and engine chapters." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RDsArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db2RDsGreen" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="460" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — Unit 2 complete, ch.3 ahead</text>
<rect x="20" y="80" width="240" height="260" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="140" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>Unit 2 — complete</text>
<text x="140" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>The Relational Model</text>
${seatSvg}
<text x="140" y="266" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>five seats + this review</text>
<text x="140" y="286" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the spine, earned</text>
<line x1="266" y1="200" x2="376" y2="200" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDsArrow)"/>
<text x="474" y="54" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the algebra’s industrial voice</text>
<rect x="384" y="64" width="180" height="300" fill="none" stroke="#2563eb" stroke-width="2"/>
<rect x="396" y="76" width="156" height="276" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<rect x="410" y="150" width="128" height="68" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
<text x="474" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>ch. 3</text>
<text x="474" y="192" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>SQL — the</text>
<text x="474" y="210" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>Standard Voice</text>
<circle cx="536" cy="240" r="5" fill="#d97706"/>
<rect x="376" y="364" width="196" height="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<line x1="568" y1="140" x2="612" y2="140" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDsArrow)"/>
<text x="715" y="90" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>inside ch.3</text>
${chipSvg}
<line x1="715" y1="214" x2="715" y2="234" stroke="#059669" stroke-width="1.5" marker-end="url(#db2RDsGreen)"/>
<rect x="640" y="240" width="150" height="130" fill="none" stroke="#059669" stroke-width="2"/>
<rect x="650" y="250" width="130" height="110" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<text x="715" y="296" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>beyond ch.3</text>
<text x="715" y="316" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the design chapters</text>
<text x="715" y="336" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the engine chapters</text>
<circle cx="766" cy="352" r="4" fill="#d97706"/>
<rect x="20" y="388" width="880" height="40" fill="#e2e8f0"/>
<text x="460" y="405" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the GATE S9 + UGC NET Unit 4 rung: relational model → SQL → normalization → transactions</text>
<text x="460" y="421" text-anchor="middle" font-size="12" fill="#334155" ${halo}>Unit 2 is the ground floor — every later line of the ledger stands on the relational model</text>
</svg>`
}

export function db2RCousinPanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const rows = [
    { hall: 'Screen 1', slot: '18:00', film: 'Sahib' },
    { hall: 'Screen 1', slot: '21:00', film: 'Sahib' },
    { hall: 'Screen 2', slot: '18:00', film: 'Sahib' },
    { hall: 'Screen 2', slot: '21:00', film: 'Ravan' },
  ]
  const top = 64
  const headH = 26
  const rowH = 44
  const hallCx = 83
  const slotCx = 202
  const filmCx = 329
  const rowSvg = rows
    .map((r, i) => {
      const y = top + headH + i * rowH
      const cy = y + 27
      const sep = i === 0 ? '' : `<line x1="22" y1="${y}" x2="398" y2="${y}" stroke="#94a3b8" stroke-width="1"/>`
      return (
        sep +
        `<text x="${hallCx}" y="${cy}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>${r.hall}</text>` +
        `<text x="${slotCx}" y="${cy}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>${r.slot}</text>` +
        `<text x="${filmCx}" y="${cy}" text-anchor="middle" font-size="12" fill="${r.film === 'Sahib' ? '#dc2626' : '#1e293b'}" ${halo}>${r.film}</text>`
      )
    })
    .join('')
  const ladder = [
    { set: '{hall}', verdict: 'fails — Screen 1 rides two rows', color: '#dc2626' },
    { set: '{slot}', verdict: 'fails — 18:00 rides two rows', color: '#dc2626' },
    { set: '{film}', verdict: 'fails — Sahib rides three rows', color: '#dc2626' },
    { set: '{hall, slot}', verdict: 'the four pairs all distinct — identifies', color: '#059669' },
    { set: '{hall, film}', verdict: 'fails — (Screen 1, Sahib) twice', color: '#dc2626' },
    { set: '{slot, film}', verdict: 'fails — (18:00, Sahib) twice', color: '#dc2626' },
    { set: '{hall, slot, film}', verdict: '⊇ the pair — a superkey, not minimal', color: '#d97706' },
  ]
  const ladderSvg = ladder
    .map(
      (l, i) =>
        `<text x="448" y="${110 + i * 25}" font-size="12" fill="#1e293b" ${halo}>${l.set}</text>` +
        `<text x="588" y="${110 + i * 25}" font-size="12" fill="${l.color}" ${halo}>${l.verdict}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 950 372" role="img" aria-label="The projectionist's cousin: a roster of four tuples over hall, slot and film with every repeating single-attribute value in red, beside a subset ladder showing the three singles failing, the pair hall plus slot identifying as the one candidate key, and the triple reduced to a non-minimal superkey." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="475" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The projectionist’s cousin — the key walk on reel(hall, slot, film)</text>
<rect x="20" y="64" width="380" height="202" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
<rect x="20" y="64" width="380" height="26" fill="#e2e8f0"/>
<text x="83" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>hall</text>
<text x="202" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>slot</text>
<text x="329" y="81" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>film</text>
<line x1="146" y1="64" x2="146" y2="266" stroke="#94a3b8" stroke-width="1"/>
<line x1="258" y1="64" x2="258" y2="266" stroke="#94a3b8" stroke-width="1"/>
${rowSvg}
<text x="210" y="288" text-anchor="middle" font-size="12" fill="#334155" ${halo}>red = a value that repeats — the single attribute cannot identify</text>
<text x="210" y="306" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the roster: 4 tuples over 3 attributes — every single column repeats</text>
<rect x="430" y="64" width="500" height="210" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>
<text x="468" y="88" font-size="12" font-weight="700" fill="#334155" ${halo}>the subset ladder</text>
${ladderSvg}
<text x="475" y="326" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed" ${halo}>the verdict: {hall, slot} is the one candidate key — the primary key of reel</text>
<text x="475" y="348" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the honest caveat: an instance witnesses failures — keyness is a promise the schema makes</text>
</svg>`
}

export function db2RDependencySvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const nodes = [
    { x: 20, y: 230, tag: 'seat 2.1', n1: 'the film club', n2: '', missed: false },
    { x: 250, y: 230, tag: 'seat 2.2', n1: 'the algebra', n2: '', missed: true },
    { x: 480, y: 230, tag: 'seat 2.3', n1: 'the calculus', n2: '', missed: false },
    { x: 710, y: 230, tag: 'seat 2.5', n1: 'the audit', n2: '', missed: false },
    { x: 480, y: 40, tag: 'seat 2.4', n1: 'the identification', n2: 'craft', missed: true },
  ]
  const nodeSvg = nodes
    .map(
      (n) =>
        `<rect x="${n.x}" y="${n.y}" width="150" height="64" rx="10" fill="#e2e8f0" stroke="${n.missed ? '#dc2626' : '#2563eb'}" stroke-width="${n.missed ? 2 : 1.5}"/>` +
        `<text x="${n.x + 75}" y="${n.y + 22}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${n.tag}</text>` +
        `<text x="${n.x + 75}" y="${n.y + 44}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.n1}</text>` +
        (n.n2 ? `<text x="${n.x + 75}" y="${n.y + 58}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.n2}</text>` : '')
    )
    .join('')
  const chainEdges =
    `<line x1="173" y1="262" x2="247" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="403" y1="262" x2="477" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="555" y1="226" x2="555" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>` +
    `<line x1="634" y1="80" x2="783" y2="224" stroke="#7c3aed" stroke-width="2" marker-end="url(#db2RDgV)"/>`
  const chainLabels =
    `<text x="210" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the set law</text>` +
    `<text x="210" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>licenses it</text>` +
    `<text x="440" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the algebra gains</text>` +
    `<text x="440" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>its mirror</text>` +
    `<text x="565" y="150" font-size="12" fill="#334155" ${halo}>queries name</text>` +
    `<text x="565" y="166" font-size="12" fill="#334155" ${halo}>tuples by key</text>` +
    `<text x="745" y="112" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the promises</text>` +
    `<text x="745" y="128" text-anchor="middle" font-size="12" fill="#334155" ${halo}>get audited</text>`
  const crossEdges =
    `<line x1="325" y1="226" x2="505" y2="108" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db2RDgE)"/>` +
    `<line x1="633" y1="262" x2="707" y2="262" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db2RDgE)"/>`
  const crossLabels =
    `<text x="360" y="150" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the join leans</text>` +
    `<text x="360" y="166" text-anchor="middle" font-size="12" fill="#334155" ${halo}>on the mid match</text>` +
    `<text x="670" y="244" text-anchor="middle" font-size="12" fill="#334155" ${halo}>rule 5 audits</text>` +
    `<text x="670" y="260" text-anchor="middle" font-size="12" fill="#334155" ${halo}>both voices</text>`
  return `<svg viewBox="0 0 900 412" role="img" aria-label="Unit dependency graph: five seat nodes in a walked chain from the film club through the algebra and the calculus to the audit, with the identification craft lifted above, two dashed cross edges, seats 2.2 and 2.4 marked missed in red, and the restudy route 2.1 to 2.2 to 2.4." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db2RDgV" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db2RDgE" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="450" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph</text>
<text x="450" y="48" text-anchor="middle" font-size="12" fill="#64748b">the walked chain plus the cross edges — this run’s two missed seats marked in red</text>
${chainEdges}
${crossEdges}
${nodeSvg}
${chainLabels}
${crossLabels}
<text x="325" y="312" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="440" y="124" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="40" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>how to read it:</text>
<line x1="40" y1="358" x2="78" y2="358" stroke="#7c3aed" stroke-width="2"/>
<text x="88" y="362" font-size="12" fill="#334155" ${halo}>the walked chain — the concept map’s own path</text>
<line x1="40" y1="382" x2="78" y2="382" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="88" y="386" font-size="12" fill="#334155" ${halo}>the cross edges — 2.2 → 2.4 · 2.3 → 2.5</text>
<text x="640" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>the miss plan:</text>
<text x="640" y="362" font-size="12" fill="#334155" ${halo}>red = the missed seats</text>
<text x="640" y="386" font-size="12" fill="#334155" ${halo}>restudy 2.1 → 2.2 → 2.4</text>
</svg>`
}

// ── Lesson blocks, first third ──

export const blocks2Ra: Block[] = [
  {
    kind: 'heading',
    text: 'The Unit Census: Five Engines, One Model',
  },
  {
    kind: 'para',
    text: 'Welcome to your review day. This lesson looks back at Unit 2 — The Relational Model. That unit is the spine chapter of the book: every later chapter stands on it. Chapter 1 named the database idea. This unit earned the model that carries it. Five content seats ran, and this review closes them in the five-plus-review shape the shelf set in Chapter 1. Seat 2.1 set the film club on its tables. Seat 2.2 proved the relational algebra, operation by operation. Seat 2.3 mirrored the algebra in the relational calculus. Seat 2.4 took up the identification craft, from superkeys to refused danglers. And seat 2.5 audited the whole model against Codd’s twelve rules, with rule zero at the gate. A review introduces nothing new. Every number printed below was pinned in its own seat, and the engine’s green ledger vouches for every one of them. Use the lesson in three passes. First comes the census, recalled seat by seat before you read a line back. Then the concept map, walked edge by edge until the five seats become one structure. Then the bloodlines, the three laws the rung keeps. After the passes come the week plan, the doorstep to Chapter 3, and the self-test ladder. This unit is the ground floor of the GATE CSE Section 9 and UGC NET Unit 4 rung.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.1 cold: the film club. The club keeps two relations. Picture them as two clean registers — one book for members, one book for loans. They arrive already under the contract Chapter 1 set: the schema is the type, and the instance is the values at a moment. So the design member(mid, name, city) holds while the roster beneath it moves. The member instance runs 5 tuples over 3 attributes: m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi. The loan instance runs 5 tuples over 4 attributes — mid, film, genre, due — and reads (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02). Two laws ride those tables from the first page. The set law: a relation is a set of tuples, and duplicates are impossible. The pins witnessed it twice — the member mids unique, and the loan rows unique as pairs. The domain discipline: every member tuple carries exactly 3 values and every loan tuple exactly 4. Each value is drawn from its attribute’s declared domain — the census the seat ran value by value. And the key first pass closed the seat: because the mids never repeat, mid already behaves as an identifier. Seat 2.4 keeps that promise.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.2: the algebra, proved. Picture a sieve at the club’s desk. The row operations walked first. Selection filters rows and keeps arity — arity is just the count of columns, and it never changes. $\\sigma_{city = Pune}(member)$ returns 2 tuples, Ana and Cara. $\\sigma_{city = Delhi}(member)$ returns 2 more, Bala and Esha. So the census runs 2 and 2 across the two cities the club actually fields members in. Projection trims columns, and then the set law gets to bite. $\\pi_{name}(member)$ returns all 5, because the roster’s names never repeat. But $\\pi_{city}(member)$ collapses 5 tuples to 3 — Pune, Delhi and Nashik. And $\\pi_{genre}(loan)$ collapses 5 to 3 again — classic, drama and thriller, the classic column’s repeats absorbed. The paired counts are the lesson: a projection’s result never exceeds its source, and it shrinks exactly when the kept column repeats.',
  },
  {
    kind: 'para',
    text: 'The set operations and the two machines walked next, under the arity discipline. The union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5, Divya’s Nashik row the one left standing outside. It is well-formed only because both sides carry the same arity: the union-compatibility law. The difference census — the members with no loan out — found Esha: m5 alone stands outside the loan mids. Then the machines. The cartesian product $member \\times loan$ counts $5 \\times 5 = 25$ tuples, every member paired with every loan. The natural join $member \\bowtie loan$ counts 5 — Cara doubled, carrying her 2 loans through, and Esha dropped, carrying none. That is the duplication witness and the drop-out witness in one count. The seat closed with the algebra’s plumbing. $\\rho$ renames, so a pipeline’s stations can be told apart. The assignment arrow $\\leftarrow$ names temporaries. And closure — every operation takes relations and returns a relation — is what lets any of them feed the next.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.3: the calculus mirror. The algebra is procedural — it says how, operation by operation. The calculus is descriptive: it says what the answer must satisfy, and lets the system find it. The tuple walk asked for the loans due 03-02, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, and 2 loans walked out: Sahib on m1 and Vastra on m3. The domain walk answered the same question a different way. It binds attribute values instead of whole tuples, and it names the same 2 films from the one shared attribute, the due date. The seat’s theorem is the completeness equivalence. Every algebra expression has a calculus mirror, and every calculus query an algebra translation — two voices, one language. And the quantifier census keeps the flavors apart. The tuple calculus binds whole tuples with $t \\in loan$, while the domain calculus binds attribute values with $\\exists$ and $\\forall$ — the quantifiers the Mathematics shelf’s logic ground owns.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.4: the identification craft. The patron roster runs 5 tuples over 4 attributes. Its name column holds 4 distinct values for 5 patrons, because Ravi appears twice. So the name cannot identify anyone: the repeat kills the key. Two attributes survive the test. pid and email each identify all 5 patrons — two candidate keys, either of which the club may name its primary key. The census’s third witness is the negative one. {pid, name} identifies every patron too, but it contains {pid}, so it is a superkey only — minimality is the craft. The screening roster generalizes the lesson: 4 tuples across 2 halls × 2 hours. Hall alone repeats. Hour alone repeats. So only the composite {hall, hour} names one screening. And the seat closed on the promise that reaches across tables: every loan mid exists in member — the referential-integrity census holds. So when a clerk proposes a loan for m9, a mid member has never heard of, the foreign-key constraint refuses it. The row would dangle.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.5: the audit. Codd’s census counts 12 rules — pairwise distinct, the pins vouch — and rule zero stands before them all. A system that would be fully relational must manage its database through its own relational capabilities. Any system that cannot do that cannot satisfy the twelve at all. The rules fall into two blocks. Rules 1 through 6 audit the representation: information as values in tables; guaranteed access by table, key and column; systematic nulls; an online catalog that is itself relational; a comprehensive data sublanguage; view updating. Rules 7 through 12 audit manipulation and independence: high-level insert, update and delete; physical data independence — rule 8, Chapter 1’s everyday shield returning; logical data independence — rule 9, the rarer direction of the same ladder; integrity independence; distribution independence; and the non-subversion rule, which keeps a lower-level language from slipping past the constraints. The film-club audit walked the ledger against our own tables. The member roster satisfies rule 1 outright. pid and email witness rule 2. The m9 refusal is rule 10’s promise kept. And it closed with the honest verdict: the club’s paper tables satisfy the spirit, and the engine’s job is the letter.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recall before you reread',
    text: 'The seats earned their numbers one at a time. A review earns them again by producing them cold. Recite the five census lines — the rosters and their two laws; the eight operations with their counts; the two walks in agreement; the key ladder with its refusal; the two rule blocks — before you reread a single paragraph. Whatever line will not come is not lost. It is simply the seat your week plan starts with.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled — five engines, seat by seat',
    steps: [
      'Take the unit as one chain of engines, not five separate lessons: the tables, the operations, the mirror, the craft, the audit.',
      'So, seat 2.1 first: member 5×3 and loan 5×4, the set law holding the mids unique and the rows unique as pairs, the domain census running 3 values and 4 values to a tuple, and mid glimpsed as the identifier.',
      'Now, seat 2.2: σ 2-and-2 on the cities, π collapsing 5→3 twice, the union 4 under the arity law, the difference {m5}, the product 25, the join 5 with Cara doubled and Esha dropped — then ρ, ← and the closure that composes them.',
      'Check seat 2.3: the tuple walk’s 2 loans due 03-02 — Sahib on m1, Vastra on m3 — the domain walk naming the same 2 films, completeness binding the two voices, the quantifier census splitting them.',
      'And seats 2.4 with 2.5: Ravi twice killing the name, pid and email the candidates, {pid, name} refused for minimality, {hall, hour} the composite, the m9 loan refused — then rule zero and the twelve in two blocks of six.',
      'Hence the census is the unit compressed to its skeleton. Any line that will not come unaided is your first day in the week plan below.',
    ],
    answer: 'Five engines, one skeleton: 5×3 and 5×4 · σ 2-and-2, π 5→3, ∪ 4, − {m5}, × 25, ⋈ 5 · 2 walks, 2 films · Ravi twice, {hall, hour}, m9 refused · rule zero + 12.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance',
    head: ['Seat', 'Engine', 'Pinned census'],
    rows: [
      ['2.1 — the film club', 'member + loan, the tables and their laws', 'member 5×3: m1 Ana Pune … m5 Esha Delhi; loan 5×4 over mid, film, genre, due; the set law — mids unique, rows unique as pairs; the domain census — 3 values and 4 values to a tuple'],
      ['2.2 — the algebra, proved', 'σ π ∪ − × ⋈, with ρ and ←', 'σ city=Pune → 2 (Ana, Cara); σ city=Delhi → 2 (Bala, Esha); π name → 5; π city → 3; π genre → 3; the union → 4 (m1, m2, m3, m5); the difference → {m5}; × → 25; ⋈ → 5 with Cara doubled, Esha dropped'],
      ['2.3 — the calculus mirror', 'tuple and domain walks', '2 loans due 03-02 (Sahib m1, Vastra m3); the domain walk names the same 2 films; completeness both ways; tuple binds whole tuples, domain binds attributes with ∃ and ∀'],
      ['2.4 — the identification craft', 'superkeys to foreign keys', 'patron 5×4, the name column 4 distinct — Ravi twice; pid and email the candidates; {pid, name} a superkey only; screening 4 tuples over 2 halls × 2 hours — the {hall, hour} composite; the m9 loan refused'],
      ['2.5 — Codd audited', 'rule zero + the twelve', 'rules 1-6 the representation block; rules 7-12 the manipulation + independence block; rule 8 = physical, rule 9 = logical — Chapter 1’s two shields returning'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The four confusions the census keeps catching',
    text: 'The unit’s engines share a small stage, and the exam draws its favorite traps from the crossings. Watch the four confusions. Selection filters rows and keeps arity; projection trims columns and may collapse — **σ never dedups, π never filters**. A superkey identifies; a candidate key is a minimal superkey — {pid, name} identifies, but it is not a candidate. The tuple calculus binds whole tuples; the domain calculus binds attributes — the same 2 loans either way. And rule zero is not a thirteenth rule. It is the gateway claim the twelve stand behind. Say each distinction aloud once. A review that cannot kill these four confusions has not finished its census.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Stations, Five Edges',
  },
  {
    kind: 'para',
    text: 'A census is a list. A map is a structure. The unit’s five seats are not neighbors by accident — each answers a question the previous seat forced into the open. The concept graph draws those answers as edges. Read the map left to right. It runs the tables into the set law, the set law into the operations, the operations into the declarative mirror, the mirror into the identification promise, and the promise into the audit. Now read it right to left. Walking home, it explains why the audit reads the way it does, back to the tables it certifies. The figure below is the whole unit on one plate: six stations — seat 2.1 owns the first two, its tables and the law they obey — five named edges between them, and the three bloodlines banded beneath, the laws that ride the edges rather than sit in the stations. Walk each edge by name. The edge names, not the station names, are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 2 concept map, walked left to right: the tables and the set law (both seat 2.1), then the operations, the declarative mirror, the identification promise and the audit — six stations joined by five named edges, with the three bloodlines riding underneath.',
    svg: db2RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1, the counted rows force the set law. The club’s tables arrived as rosters. Then we counted them tuple by tuple — 5 members, 5 loans, the mids never repeating, the loan pairs never repeating. The tables stopped being files and became sets of tuples. And the law that a relation is a set is what makes that honesty structural rather than clerical. Edge 2, the law licenses the operations. Every operation’s output must again be a set of tuples. That is why the algebra is well-defined at every step: the union’s arity discipline, the projection’s collapse and the difference’s census are all the set law doing administrative work. Even the join’s two famous witnesses ride this edge. Cara doubled is the set law permitting two tuples that differ. Esha dropped is the set law refusing a tuple the shared mid cannot glue.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3, procedural gains its mirror. The algebra tells you how — select, project, join, in that order. The calculus tells you what — the loans whose due date is 03-02, however the system finds them. The completeness theorem says the two voices are intertranslatable: every expression mirrored, and every mirror translated back. Edge 4, queries name tuples through keys. A descriptive query still has to say which loans it means. It says so through attribute values — the mid in a join predicate, the pid in a lookup. So identification is the promise that makes querying well-defined at all. This is also rule 2’s own ground: guaranteed access, every value reachable by table and key and column, is the identification promise written as a compliance rule. The seat that earned it is 2.4.',
  },
  {
    kind: 'para',
    text: 'Walk edge 5, then walk the whole map backward. Edge 5, the promises get audited. Codd’s census takes everything the first four stations built and asks a running system to certify it. Rules 1 through 6 audit the representation the tables and the set law promised. Rules 7 through 12 audit the manipulation and the independence the operations and the mirror promised. Rules 8 and 9 are the two shields Chapter 1’s ladder already owned. Now walk it home. Why does the audit need keys? Because rule 2 guarantees access by table and key and column — the identification promise, auditable. Why does the mirror exist at all? Because the algebra composed so cleanly — closure — that a declarative voice over the same ground was provably equivalent to it. And why does the algebra close? Because a relation is a set. The tables, at the map’s left end, are the ground the whole chain stands on. The three bloodlines previewed in the band beneath the figure are what the next section makes explicit.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The map walked — one chain, five edges',
    steps: [
      'Take the map as the census re-joined: six stations, five edges, every edge a name you can say without the figure.',
      'So, edge 1 — the counted rows force the set law: the rosters behave as sets of tuples, and duplicates are refused by structure, not by clerical care.',
      'Now, edge 2 — the law licenses the operations: σ, π, ∪, −, × and ⋈ are well-defined because every output is again a relation, and the arity discipline rides the same law.',
      'Check, edge 3 — procedural gains its mirror: the algebra says how, the calculus says what, and completeness makes the two voices one language in two accents.',
      'And edge 4 — queries name tuples through keys: the shared mid in the join’s predicate, the pid in a lookup, rule 2’s guaranteed access; identification is what makes describing well-defined.',
      'Hence edge 5 closes the chain — the promises get audited: rules 1-6 certify the representation, rules 7-12 the manipulation and the independence, and rule zero gates the lot.',
    ],
    answer: 'Six stations, five named edges: tables → set law → operations → mirror → identification → audit.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Edge 1 — the counted rows force the set law: 5 members and 5 loans, the mids unique, the pairs unique; a relation is a set.',
      'Edge 2 — the law licenses the operations: every output a relation; the arity discipline at the union; the collapse at the projection; Cara doubled and Esha dropped at the join.',
      'Edge 3 — procedural gains its mirror: the algebra’s how against the calculus’s what, completeness binding the two voices.',
      'Edge 4 — queries name tuples through keys: the join’s shared mid, rule 2’s guaranteed access, the identification promise.',
      'Edge 5 — the promises get audited: rules 1-6 for the representation, rules 7-12 for manipulation and independence, rule zero the gateway.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is the rung’s floor plan',
    text: 'Hold this map, and no later chapter of the rung is an island. Chapter 3 opens at the operations station and gives rule 5’s sublanguage its industrial voice. The design chapters grow the identification station into normalization’s theory. The engine chapters walk rules 7 through 12 into machinery. When a later chapter feels isolated, find its station on this map, and name the edge that brought you there. The examiner’s first question about SQL is always an edge question: which station does it stand on, and which edge did it ride in on?',
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-db2R-b.ts
// ---------------------------------------------------------------------------

// part-db2R-b.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', middle third:
// the three bloodlines (the set law, closure, the declarative mirror), then the
// spaced-repetition week plan. The builder db2RWeekSvg lives in part-db2R-a.ts
// and is referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws the Model Runs On',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 2 said. A bloodline tells you what the rest of the book will keep saying. In this book’s sense, a **bloodline** is a law that entered quietly in one seat of the unit and then recurs everywhere later — the connective tissue that makes many chapters one book rather than separate furniture. Unit 2 leaves exactly three: the set law, closure, and the declarative mirror. Each deserves a full recall here. From Chapter 3 onward each will be assumed — used, relied on, built upon — and never re-argued. A review is where you make sure the assumptions you are about to inherit are actually yours. The Mathematics shelf owns the deep ground beneath all three. Set theory sits beneath the first two, and first-order logic beneath the third. This book cross-references that ground without duplicating it; the bloodlines are the database side’s own statement of the same laws.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the set law. A relation is a set of tuples, and duplicates are not merely discouraged — they are impossible, because a set cannot contain the same element twice. The unit earned the law at the tables: the mids unique, and the loan rows unique as pairs. But the law’s loudest witness is the projection. $\\pi_{city}(member)$ takes 5 tuples to 3 — Pune, Delhi and Nashik — because the two Pune rows collapse to one set element, and the two Delhi rows to another. $\\pi_{genre}(loan)$ collapses 5 to 3 the same way. And $\\pi_{name}(member)$ returns all 5, because the names were distinct to begin with. The law collapses repeats; it never deletes information. Generalized, it is one inequality: a projection’s tuples can never outnumber its source’s.',
  },
  {
    kind: 'equation',
    latex: '\\left| \\pi_A(r) \\right| \\;\\le\\; \\left| r \\right|',
    note: 'The set law at the projection, on the pinned walks: $\\pi_{name}(member)$ returns 5 of 5 — the names never repeat. $\\pi_{city}(member)$ collapses 5 to 3 — Pune, Delhi, Nashik. $\\pi_{genre}(loan)$ collapses 5 to 3 — classic, drama, thriller. The law binds the union and the difference the same way: both are set operations before they are table operations.',
  },
  {
    kind: 'para',
    text: 'Follow the law forward and it explains the census’s strangest-sounding lines. The join’s Cara doubled is the law behaving correctly, not failing: her two loans are two distinct tuples, and the set keeps both. Esha dropped is the law’s other face — the glue being the shared mid, and she has none. The union’s census of 4 is the law refusing to double-book. The Pune and Delhi selections are disjoint in our roster — no member lives in both — so all 4 survivors are honest additions. And the law is why no union ever counts a tuple twice. When Chapter 3 arrives, the law returns wearing industry clothes. The standard’s plain select historically kept duplicates unless you asked it not to — the bag-versus-set distinction it inherited from the world of files. And every serious query you will write asks. The set law is the first thing the industrial voice will make you say out loud.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is closure. Every operation of the algebra takes relations as input and returns a relation as output. So any output can feed the next operation — queries compose into pipelines, and a pipeline is a plan rather than a program. The unit’s own census is a composed chain wearing two operations: $\\pi_{name}(\\sigma_{city = Pune}(member))$. It selects the Pune members — 2 tuples, Ana and Cara. Then it projects the names — still 2, and still a relation, so a third operation could follow. The algebra’s last two pieces exist for closure’s sake. ρ renames a relation or its attributes, so a pipeline’s stations can be told apart. And ←, the assignment arrow, names an intermediate, so a long chain reads as steps rather than one unreadable line. Procedurality — the algebra’s how — is closure’s personality: the pipeline’s order is part of its meaning.',
  },
  {
    kind: 'para',
    text: 'Closure is also what makes the completeness theorem stateable at all. The calculus mirrors expressions, not fragments. A whole pipeline — select, then join, then project — has one calculus mirror, because the mirror describes the pipeline’s output, and the output is one relation whatever the pipeline’s length. Run the bloodline forward. When Chapter 3’s optimizer rewrites your declarative query into a cheaper pipeline, it is spending closure like currency. The rewrite is legal precisely because every rearrangement still begins and ends in relations. The engine chapters inherit the same law. The query processor’s whole job is navigating the space of pipelines that closure guarantees all compute the same relation. Hold closure tightly, because it is the quietest of the three. It has no symbol of its own, and no operation you can point at. That is why it is the easiest to forget you are using.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is the declarative mirror. The algebra is procedural — it says how, operation by operation. The calculus is descriptive — it says what, by predicate. And the completeness equivalence proves the two voices intertranslatable, so choosing between them is choosing an accent, not a power. The unit earned the mirror on one question asked twice: the loans due 03-02. The tuple walk, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, binds whole tuples and filters them by predicate — 2 loans walk out, Sahib on m1 and Vastra on m3. The domain walk binds attribute values with the existential quantifier — there exist a mid, a genre and a due date forming a loan row with this film and that due date — and names the same 2 films from the one shared attribute. Same question, same answer, two binding styles. The quantifier census keeps the styles honest: the tuple calculus binding t, and the domain calculus binding attributes with ∃ and, where a universal claim is needed, ∀.',
  },
  {
    kind: 'equation',
    latex: '\\{\\, t \\mid t \\in loan \\;\\wedge\\; t.due = \\text{03-02} \\,\\} \\;\\;\\equiv\\;\\; \\sigma_{due = \\text{03-02}}(loan)',
    note: 'Completeness in one line, on the pinned walk: the tuple calculus and the selection return the same 2 loans — Sahib on m1, Vastra on m3 — and the domain walk names the same 2 films from the shared due attribute. Every algebra expression has a calculus mirror, and every calculus query an algebra translation. The voices differ; the answers do not.',
  },
  {
    kind: 'para',
    text: 'Follow the mirror forward and you are already standing on Chapter 3’s doorstep. The standard’s where-clause is a calculus predicate wearing industry clothes — named here, opened there, never early. The descriptive voice is also the examiner’s favorite. A GATE item that hands you a predicate and asks for the pipeline is asking you to walk the mirror backward. One that hands you a pipeline and asks what it returns is asking you to walk it forward. The bloodline’s last gift is stylistic. You will spend your career writing in the descriptive voice — saying what you want. The engine will spend its career in the procedural one — building how to get it. The unit made you bilingual while the stakes were five tuples. The rung ahead raises the stakes and keeps the two languages.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'relation', def: 'a set of tuples over a fixed set of attributes — member with its 5×3 roster is a relation; duplicates are impossible because a relation is a set. In five-year-old words: a relation is one clean register page, like the club’s member book — and a clean book never writes the same line twice.' },
      { term: 'tuple', def: 'one row — one value for each attribute of the schema, drawn from that attribute’s domain; (m1, Sahib, classic, 03-02) is a tuple of loan. In five-year-old words: a tuple is one full line of the register — every box on the line filled, and each box choosing from its own little menu.' },
      { term: 'domain', def: 'the declared set of values an attribute may carry; the domain census ran 3 values to a member tuple and 4 to a loan tuple. In five-year-old words: a domain is the little menu one box may choose from — 3 menus deep for a member line, 4 menus deep for a loan line.' },
      { term: 'superkey', def: 'a set of attributes that identifies tuples — {pid, name} identifies every patron, but it is only a superkey, because identification is not yet craft. In five-year-old words: a superkey is any handful of boxes that can point at exactly one row — even when some boxes in the hand are extras.' },
      { term: 'candidate key', def: 'a minimal superkey — remove any attribute and it stops identifying; pid and email are patron’s two candidates, {hall, hour} the screening composite. In five-year-old words: a candidate key is the smallest handful that still works — take one box out, and it can no longer point at one row.' },
      { term: 'foreign-key constraint', def: 'the promise that every referencing value exists in the referenced relation — every loan mid exists in member, and the m9 loan is refused because it would dangle. In five-year-old words: it is the rule that every loan note must match a real member line — a note with no matching line is sent back.' },
      { term: 'closure', def: 'every algebra operation returns a relation, so outputs feed inputs and queries compose into pipelines — the procedural bloodline. In five-year-old words: the machine eats a list and hands back a list, every single time — so you can keep feeding the next step.' },
      { term: 'completeness', def: 'the calculus and the algebra are intertranslatable — every expression has a mirror and back; the same 2 loans come out of both voices. In five-year-old words: you may ask in either of two ways, and the answer comes out the same both times — the same 2 loans.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'A relation is a set. Every operation returns a relation. And a descriptive voice exactly as powerful as the procedural one sits over the result. Hold the three laws, and the relational model is not a notation you memorized — it is a machine you can run. Break the first and the operations lose their definitions. Break the second and pipelines cannot compose. Break the third and the optimizer has nothing legal to rewrite.',
  },
  {
    kind: 'heading',
    text: 'The Week Plan: One Seat a Day',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is ordinary memory, not moral failure. The honest fix is spacing: short passes on separate days outlast one long reread, by a margin every student eventually meets. The unit was built to be spaced. Five seats, one engine each, every engine with its own small set of pinned counts — so a week can carry the whole unit at one seat a day without any day growing heavy. The plan below assumes roughly twenty minutes a day. Recurrence is the mechanism, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order. Day 1, the film club — member 5×3, loan 5×4, the set law, the domain discipline, the key first pass. Day 2, the algebra — σ 2-and-2, π 5→3, the union 4, the difference {m5}, × 25, the join 5 with Cara doubled and Esha dropped, and the plumbing of ρ and ←. Day 3, the calculus — the tuple walk’s 2 loans, the domain walk’s same 2 films, the completeness equivalence, the quantifier census. Day 4, the identification craft — Ravi twice killing the name, pid and email the candidates, {pid, name} the superkey that is not minimal, the {hall, hour} composite, the m9 refusal. Day 5, the audit — rule zero, the two blocks of six, the film-club walk. Day 6 redraws the concept map from memory, all five edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read Chapter 3’s opening ahead, so the industrial voice arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The spaced-repetition week plan: Days 1-5 recall one seat each in census order — the film club, the algebra, the calculus, the identification craft, the audit; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 3 at the doorstep.',
    svg: db2RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way — recall first, then check. Produce the seat’s census lines from an empty page. Only then open the seat to verify. The gap between what you produced and what is pinned is the day’s actual work. What comes easily can be shortened, while what fails marks the next week’s first pass. What the plan forbids is the passive reread, which feels like progress precisely because it asks nothing. Day 6 is where the ladder ahead lands. The quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the fresh cousins and the matches, L3 for synthesis across seats — spanning all five content seats. Two of them carry solution figures, because a key walk and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly rather than abandoning it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 rather than skipping a day. The spacing is the mechanism, and the seats are not independent, so a clean algebra recall makes the calculus day cheaper. If a day fails twice, do not reread the whole seat. Go to the pinned line that would not come, restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose. Reading ahead is a preview, not a study session. Its only job is that Chapter 3’s first page finds you already oriented — with the where-clause a predicate you have met in theory and are about to meet in syntax.',
  },
]

// ---------------------------------------------------------------------------
// seat 2R part part-db2R-c.ts
// ---------------------------------------------------------------------------

// part-db2R-c.ts — seat 2R, lesson 2.R 'Unit 2 Completion Review', last third:
// the doorstep to ch.3 'SQL: the Standard Voice', the self-test ladder, the quiz
// (pinned key V-DB2R: [3, 1, 2, 4, 0]) and the exercises — eleven questions
// across three sets spanning all five content seats. The builders db2RDoorstepSvg,
// db2RCousinPanelSvg and db2RDependencySvg live in part-db2R-a.ts and are
// referenced bare here, as the orchestrator concatenates the three parts.

export const blocks2Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Chapter 3, SQL — the Standard Voice',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next. And the unit’s census promised one explicitly: the industrial voice. Stand on the doorstep and look back first. Behind you is one model in five seats — tables on a set law, an algebra proved operation by operation, a declarative mirror with completeness, an identification craft from superkeys to refused danglers, and a twelve-rule audit with rule zero at the gate. Spread over the week just planned, a schedule keeps it yours. In front of you is Chapter 3, SQL: the Standard Voice — the language rule 5 demanded, a comprehensive data sublanguage through which the system’s relational capabilities are all reachable. The algebra’s operations arrive there wearing syntax. The calculus’s predicates arrive wearing the where-clause.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 2 plate complete at the left; the Chapter 3 door — SQL, the Standard Voice — carrying rule 5’s sublanguage, the where-clause as a predicate, and σ and π in industry clothes; the design and engine chapters visible beyond.',
    svg: db2RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 3 builds, and on whose ground. SQL is the algebra’s industrial voice. The standard took the model’s mathematics — the operations seat 2.2 proved and the predicates seat 2.3 declared — and gave them working syntax: a data-definition side for schemas and a data-manipulation side for instances, the two voices Chapter 1’s language census named. Nothing in Chapter 3 will be new mathematics. The set law arrives as the difference between a plain select and its distinct dress. Closure arrives as the nested query and the view. And the mirror arrives as the where-clause, which is a calculus predicate with industry syntax — named here, opened there, never early. The GATE ledger’s SQL line is served exactly this way: the rung is climbed on the relational model’s own ladder, and Unit 2 is that ladder.',
  },
  {
    kind: 'para',
    text: 'One door beyond sit the rung’s later stations, already visible from the doorstep. The design chapters grow the identification craft into normalization. The candidate keys this unit hunted are normalization’s raw material, and the one-fact-stored-once law from Chapter 1 returns as the theory’s engine. The engine chapters walk the audit’s manipulation and independence rules into machinery. Transactions and concurrency control answer rule 7’s high-level promises. The two independences of rules 8 and 9 stand exactly where Chapter 1’s ladder built them. And the Operating Systems book’s file systems still sit at the internal level beneath it all. The examiner’s rung reads, in order: relational model, SQL, normalization, transactions and concurrency. Unit 2 is the floor every one of them stands on. The doorstep, in other words, is not a door into a new building. It is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 2 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 2 served each at depth rather than in passing. The relational algebra was proved operation by operation on our own roster — the rung’s own ground. SQL was named as the algebra’s industrial voice and waits one door ahead. Normalization was seeded in the identification craft — superkeys, candidate keys, the minimality discipline — which the design chapters grow. The ER model stands upstream as the design notation that targets these tables. Transactions and concurrency control wait in the engine chapters, but the audit’s rules 7 through 12 are their promises already on paper. Six lines, six touchpoints. And the review you just took is the rung’s own self-test.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder: Quiz First, Then Exercises',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each. Take it cold, before the exercises, because its job is to find the soft seats rather than to teach them. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own. Every solution below is a worked chain — Take, So, Now, Check, Hence — and you should demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the projectionist’s key walk, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'A new clerk at our film club proposes to append a sixth row to loan — an exact copy of the existing row (m1, Sahib, classic, 03-02) — “for safety, in case the first one is lost.” What does the relational model say?',
        options: [
          'The row is welcome — relations keep duplicates for backup, exactly as files do.',
          'The row is refused — a relation may hold at most 5 tuples, and loan is full.',
          'The row is fine once the mid is changed to a fresh value the club has not used.',
          'The row is refused — a relation is a set of tuples, and the copy is the same tuple twice.',
          'The row is refused only if a primary key has been declared; until then duplicates ride.',
        ],
        answer: 3,
        explain:
          'Option 3 is right. The set law is definitional: a relation is a set of tuples, the same tuple cannot be present twice, and the copy is refused by the model itself. Exactly as the pins witnessed twice — the member mids unique, and the loan rows unique as pairs. Option 0 is file thinking: a flat file happily stores the same line twice, and that is precisely the redundancy Chapter 1 priced. Option 1 invents a capacity limit. The census counted 5 tuples, but nothing in the model caps a relation at 5 — a sixth row carrying a genuinely new tuple would be welcome. Option 2 answers a different proposal, and would itself be refused. A fresh unused mid such as m9 does not exist in member, so the modified row would dangle — the foreign-key constraint’s m9 refusal again. Option 4 misplaces the law. The set law is not a declared constraint but the definition of a relation, so no declaration is needed for it to bind.',
      },
      {
        q: 'Run π over city on our member relation — the 5-tuple roster running Ana Pune, Bala Delhi, Cara Pune, Divya Nashik, Esha Delhi. How many tuples does the result hold, and why?',
        options: [
          '5 — projection trims columns and keeps every row untouched.',
          '3 — the result is a relation, and a relation is a set: Pune, Delhi and Nashik, the repeats collapsed.',
          '2 — only the cities that repeat in the roster, Pune and Delhi, survive the projection.',
          '4 — only one of the two repeated cities is collapsed, leaving one stray copy.',
          '5 — the algebra keeps duplicates and removes them only at display time.',
        ],
        answer: 1,
        explain:
          'Option 1 is right. The projection returns a relation, a relation is a set, and the roster’s 5 rows carry only 3 distinct city values — Pune, Delhi and Nashik. So 5 tuples collapse to 3, the pinned witness. Option 0 is the file reflex: a projection over a file would keep 5 rows, but over a relation the output is a set, and the two Pune rows are one element of it. Option 2 confuses which values survive. Every distinct value survives — Nashik, which repeats nowhere, is the third survivor. The collapse removes copies, not singletons. Option 3 miscounts the arithmetic: both repeated cities collapse, Pune 2→1 and Delhi 2→1, and 5 − 2 = 3. Option 4 describes bag semantics — what the industrial language’s plain select historically did. But the algebra’s law is set semantics: the dedup is definitional, not cosmetic.',
      },
      {
        q: 'The tuple relational calculus asks for the loans due 03-02: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$. What walks out, and what does the domain calculus say about the same question?',
        options: [
          'All 5 loans — the membership t ∈ loan ranges over every tuple.',
          '2 loans — Sahib and Vastra — but the domain calculus cannot name them without a second relation.',
          '2 loans — (m1, Sahib, classic, 03-02) and (m3, Vastra, thriller, 03-02) — and the domain walk names the same 2 films from the shared due attribute.',
          '3 loans — the walk counts Sahib twice, because two members borrowed Sahib.',
          '0 loans — t ∈ loan is a claim about the schema, so no tuple of the instance qualifies.',
        ],
        answer: 2,
        explain:
          'Option 2 is right. The predicate keeps the loan tuples whose due date is 03-02, and exactly 2 qualify — Sahib on m1 and Vastra on m3. The domain calculus binds attribute values instead of tuples, and it names the same 2 films from the one shared attribute. The equivalence is completeness, and the quantifier census keeps the flavors apart. Option 0 confuses the range with the answer: t ∈ loan walks all 5 tuples past the predicate, but the predicate decides which walk out. Option 1 gets the count right and invents a divergence — no second relation is needed; the domain walk binds the mid, film, genre and due values over loan alone. Option 3 double-counts the title: m4’s Sahib loan is due 12-02, not 03-02 — the due attribute does the selecting, not the film name. Option 4 misreads membership as schema-talk: t ∈ loan ranges over the live 5-tuple instance, which is why any tuples qualify at all.',
      },
      {
        q: 'Our screening roster holds 4 tuples across 2 halls × 2 hours. Which attribute set identifies one screening, and why do the singles fail?',
        options: [
          'hall alone — with only 2 halls in the club, each hall hosts exactly one screening.',
          'hour alone — an evening hour belongs to whichever hall asks for it first.',
          'None — a 4-tuple roster is too small for any key to exist.',
          'Only a row number — screening tuples cannot be identified by their own attributes.',
          '{hall, hour} — hall alone repeats and hour alone repeats, so only the composite names one screening.',
        ],
        answer: 4,
        explain:
          'Option 4 is right. 4 tuples over 2 halls × 2 hours means each hall hosts 2 screenings, and each hour is used by both halls. So hall repeats, hour repeats, and only the pair {hall, hour} — the composite key — identifies a single screening, the pinned census. Option 0 misreads the arithmetic: 2 halls carrying 4 tuples is 2 screenings per hall, so hall alone names two tuples at once. Option 1 fails the same census on the other axis: both halls screen at both hours, so an hour names two tuples too. Option 2 invents a size limit — keys are a property of the attribute values, not of the roster’s height; the 4-tuple roster has a perfectly good composite key. Option 3 reaches outside the relation for an identifier. But the whole discipline of seat 2.4 is that identification is internal — the attributes themselves must do the naming, and here two of them together do.',
      },
      {
        q: 'Rule zero says a system that would be fully relational must manage its database through its own relational capabilities. What does that gateway claim rule out?',
        options: [
          'A system that stores tables but keeps a separate, non-relational mechanism for administering the database — it cannot satisfy rules 1-12.',
          'A system that fails physical data independence — rule 8’s shield, dropped.',
          'A system that fails logical data independence — rule 9’s shield, dropped.',
          'A system without a comprehensive data sublanguage — rule 5 unmet.',
          'A system whose catalog is not itself stored as tables — rule 4 unmet.',
        ],
        answer: 0,
        explain:
          'Option 0 is right. Rule zero is the honesty clause, and the pinned census says it plainly: any system that cannot manage itself relationally cannot satisfy rules 1-12. So a system whose own administration lives outside the relational machinery — through private non-relational back doors — fails the gateway, no matter how well it stores tables for its users. Options 1 through 4 each name a real failure, but a failure of a numbered rule audited in its own right. Rule 8 is physical data independence — Chapter 1’s everyday shield. Rule 9 is logical data independence — the rarer direction of the same ladder. Rule 5 is the comprehensive data sublanguage Chapter 3 delivers. Rule 4 is the online catalog that must itself be relational. The question asked what rule zero itself rules out — the escape hatch of administering the database by non-relational means — and each numbered distractor is a downstream consequence, not the gateway claim.',
      },
    ],
  },
  {
    kind: 'exercises',
    title: 'Exercises',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Recount the film-club rosters cold. How many tuples and how many attributes does each relation carry? What two laws does every relation obey? And where did the seat catch the first glimpse of a key?',
            solution: [
              'Take member as pinned: 5 tuples over 3 attributes — mid, name, city — running m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi.',
              'So, loan as pinned: 5 tuples over 4 attributes — mid, film, genre, due — running (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02).',
              'Now state the two laws: the set law — a relation is a set of tuples, no duplicates, witnessed by the mids unique in member and the rows unique as pairs in loan — and the domain discipline — every member tuple carries 3 values and every loan tuple 4, each drawn from its attribute’s declared domain.',
              'Check the key first pass: because the mids never repeat, mid already behaves as an identifier inside member — the glimpse seat 2.4 finishes.',
              'Hence the census line: member 5×3, loan 5×4, two laws, one identifier glimpsed — the tables the whole unit walks on.',
            ],
            answer: 'member 5×3; loan 5×4; the set law and the domain discipline; mid glimpsed as the identifier.',
          },
          {
            q: 'Replay the algebra census on the pinned rosters — one line per operation, with its count and its witness: σ city=Pune, σ city=Delhi, π name, π city, π genre, the union of the two city selections, the difference that finds who has no loan out, the product, and the join.',
            solution: [
              'Take the member side first: σ with city = Pune returns 2 tuples, Ana and Cara; σ with city = Delhi returns 2, Bala and Esha; π over name returns all 5 — the names never repeat — while π over city collapses 5 to 3: Pune, Delhi and Nashik.',
              'So, the loan side: π over genre collapses 5 to 3 — classic, drama and thriller, the classic column’s repeats absorbed by the set law.',
              'Now the set operations: the union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5 — legal because both sides carry the same arity, the union-compatibility discipline; and the difference census returns {m5}: Esha alone has no loan out.',
              'Check the machines: the product member × loan counts 5 × 5 = 25 tuples, every member paired with every loan; the natural join member ⋈ loan counts 5 — Cara doubled, carrying her 2 loans, and Esha dropped, carrying none.',
              'Hence the plumbing: ρ renames so pipeline stations can be told apart, ← names temporaries, and closure — every output a relation — is what lets any of these feed the next.',
            ],
            answer: 'σ 2 and 2; π 5, 5→3, 5→3; the union 4 under the arity law; the difference {m5}; × 25; ⋈ 5 with Cara doubled and Esha dropped.',
          },
          {
            q: 'State the tuple-calculus query for the loans due 03-02, give its answer, mirror it in the domain calculus, and name the two censuses the seat kept: the equivalence and the quantifier split.',
            solution: [
              'Take the tuple calculus: $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$ — bind whole tuples of loan and keep those whose due date is 03-02.',
              'So, its answer as pinned: 2 loans walk out — Sahib on m1 and Vastra on m3.',
              'Now the domain mirror: bind the attribute values instead — the films for which there exist a mid, a genre and a due date forming a loan row with that due date — and it names the same 2 films from the one shared attribute.',
              'Check the equivalence census: every algebra expression has a calculus mirror and every calculus query an algebra translation — the two voices are one language in two accents, which is why the walks must agree.',
              'Hence the quantifier census: the tuple calculus binds whole tuples with t ∈ loan; the domain calculus binds attribute values with ∃ and ∀ — the existential for existence claims, the universal for all-rows claims.',
            ],
            answer: '2 loans — Sahib (m1) and Vastra (m3); the domain walk names the same 2 films; completeness both ways; tuples bound whole, attributes bound by ∃ and ∀.',
          },
          {
            q: 'Rebuild the key census cold. What does the patron roster’s name column do to the name’s keyhood? Which two attributes survive as candidates? Why is {pid, name} refused? And what do the screening roster and the m9 loan add?',
            solution: [
              'Take patron as pinned: 5 tuples over 4 attributes, with the name column holding 4 distinct values — Ravi appears twice — so the name cannot identify a patron: the repeat kills the key.',
              'So, the survivors: pid and email each identify all 5 patrons — two candidate keys, and the club may choose either as the primary.',
              'Now the refusal: {pid, name} does identify every patron, but it contains {pid}, so it is a superkey only — a candidate key is a minimal superkey, and minimality is the craft.',
              'Check the screening roster: 4 tuples across 2 halls × 2 hours, where hall alone repeats and hour alone repeats — only the composite {hall, hour} names one screening.',
              'Hence the cross-table promise: every loan mid exists in member, so referential integrity holds — and the proposed loan for m9, a mid member has never heard of, is refused because the row would dangle.',
            ],
            answer: 'Ravi twice kills the name; pid and email the candidates; {pid, name} a superkey only; {hall, hour} the composite; the m9 loan refused.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A cousin club has five members: (c1, Ila, Pune), (c2, Jai, Delhi), (c3, Kiran, Pune), (c4, Lalit, Delhi), (c5, Mohan, Pune). Run the census on this fresh roster: π city, σ city=Pune, σ city=Delhi, and the union of the two selections. Then say why σ city=Pune(member) ∪ σ genre=classic(loan), on our own pinned rosters, would be refused even before it ran.',
            solution: [
              'Take the cousin roster as stated: 5 tuples over the same 3 attributes — id, name, city — with Pune riding 3 rows and Delhi riding 2.',
              'So, π over city collapses 5 to 2 — Pune and Delhi — a deeper collapse than the film club’s 5→3, because the cousin’s city column carries only 2 distinct values.',
              'Now the selections: σ with city = Pune returns 3 tuples — Ila, Kiran and Mohan — and σ with city = Delhi returns 2 — Jai and Lalit.',
              'Check the union: 3 + 2 = 5, every member survives, and the count is honest because the two selections are disjoint — no cousin lives in both cities — with both sides of arity 3, the compatibility discipline satisfied.',
              'Hence the refusal in the second half: σ city=Pune(member) has arity 3 and σ genre=classic(loan) has arity 4, so that union is not even well-formed — the arity law refuses it before any tuple is counted, and the cousin’s clean 5 is what a legal union looks like.',
            ],
            answer: 'π city → 2; σ Pune → 3; σ Delhi → 2; the union → 5 over disjoint sides; the cross-arity union refused before it runs.',
          },
          {
            q: 'A projectionist’s log keeps reel(hall, slot, film) with four tuples: (Screen 1, 18:00, Sahib), (Screen 1, 21:00, Sahib), (Screen 2, 18:00, Sahib), (Screen 2, 21:00, Ravan). Walk the S9-style key identification: test every single attribute, test the pairs, name the candidate keys, and say what the triple {hall, slot, film} is.',
            solution: [
              'Take the cousin as stated: 4 tuples over 3 attributes, a roster small enough that every subset can be tested by eye.',
              'So, test the singles: hall repeats — Screen 1 rides two rows; slot repeats — 18:00 rides two rows; film repeats — Sahib rides three rows. No single attribute identifies a tuple.',
              'Now test the pairs: {hall, slot} gives the four combinations Screen 1 at 18:00, Screen 1 at 21:00, Screen 2 at 18:00, Screen 2 at 21:00 — each appears once, so the pair identifies; {hall, film} fails at (Screen 1, Sahib) twice; {slot, film} fails at (18:00, Sahib) twice.',
              'Check the triple: {hall, slot, film} identifies trivially, but it contains {hall, slot}, so it is a superkey and not a candidate — minimality is the craft, exactly as {pid, name} was refused for patron.',
              'Hence the verdict: exactly one candidate key, {hall, slot}, chosen as the primary key — with the honest caveat the pinned census also carries: an instance witnesses the failures, but keyness is a promise the schema makes, not a fact four rows can prove.',
            ],
            answer: 'Every single fails; {hall, slot} the one candidate key; {hall, film} and {slot, film} fail on their repeat witnesses; the triple a superkey only.',
            figures: [
              {
                caption: 'The projectionist’s cousin: the reel roster with every repeating single-attribute value marked in red, beside the subset ladder — three singles failing, the pair {hall, slot} identifying as the one candidate key, and the triple reduced to a non-minimal superkey.',
                svg: db2RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'Name the films borrowed by members who live in Pune. Write it as one algebra expression over the pinned rosters, and walk the census at every step of the pipeline.',
            solution: [
              'Take the pipeline in closure order: select the Pune members first — σ with city = Pune over member returns 2 tuples, Ana and Cara.',
              'So, join with loan: the shared mid glues Ana’s 1 loan and Cara’s 2 loans — the join holds 3 tuples, with Cara doubled, the duplication witness riding along, and nobody dropped.',
              'Now project the films: π over film on the 3-tuple intermediate returns Sahib, Vastra and Ravan — three distinct values, so the collapse changes nothing here.',
              'Check the composed whole: $\\pi_{film}(\\sigma_{city = Pune}(member) \\bowtie loan)$ — three operations, each output a relation, each feeding the next; closure is the license that made one line of it.',
              'Hence the answer: the Pune members’ films are Sahib, Vastra and Ravan. And note the honest arithmetic: 2 members became 3 join rows, because Cara’s 2 loans are the join’s doubling witness.',
            ],
            answer: 'π film(σ city=Pune(member) ⋈ loan) → Sahib, Vastra, Ravan — 3 films off a 3-tuple join.',
          },
          {
            q: 'Match each film-club witness to the Codd rule it audits: (a) the m9 loan refused; (b) pid reaching any patron value; (c) the member table itself — all data as table values; (d) σ city=Pune wearing SQL syntax one chapter ahead; (e) Chapter 1’s two shields, physical and logical, returning as rules.',
            solution: [
              'Take the audit as pinned: rule zero the gateway, then rules 1-6 for representation and rules 7-12 for manipulation and independence.',
              'So, (c) first: the member table itself — every fact the club stores sits as a value in a table — is rule 1, the information rule, and it is the rule the unit’s tables satisfy outright.',
              'Now (b): pid reaching any patron value — table, key and column — is rule 2, guaranteed access, the identification promise written as a compliance rule.',
              'Check (a): the m9 loan refused because its mid would dangle is integrity declared in the schema rather than programmed — rule 10, integrity independence.',
              'Hence (d) with (e): σ city=Pune one chapter from wearing industry syntax is rule 5’s own promise — the comprehensive data sublanguage through which every relational capability is reachable; and the two shields returning are rules 8 and 9 — physical data independence and logical data independence, Chapter 1’s ladder written into the ledger.',
            ],
            answer: '(c) rule 1; (b) rule 2; (a) rule 10; (d) rule 5; (e) rules 8 and 9.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the projection collapse (seat 2.2’s ground) and the item on the composite screening key (seat 2.4’s ground). Using the unit’s dependency graph, plan a minimal restudy route. Which seats do you revisit, in what order? And what does each hop recap?',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 2.1 → 2.2 → 2.3 → 2.4 → 2.5, with the cross edges 2.2 → 2.4 (the join leans on the mid match) and 2.3 → 2.5 (rule 5 audits both voices).',
              'So, the first miss points at seat 2.2 — but the projection collapse IS the set law at work, and the set law was earned on the 2.1 rosters, so the route opens at 2.1: member 5×3, loan 5×4, the mids unique, the law stated cold.',
              'Now the second miss points at seat 2.4. And the cross edge says its nearest neighbor is 2.2: the join glues tables on shared mids, and the mid discipline is the first pass at identification. So restudying the join on the way from 2.2 to 2.4 recaps both misses at once.',
              'Check what the route can skip: neither miss touches the calculus — 2.3 is the algebra’s echo, and it can wait — and the audit — 2.5 — stands on the promises rather than the mechanics, so it waits too.',
              'Hence the minimal route: 2.1 → 2.2 → 2.4, entered through the cross edge the join already opened — the rosters and the law first, the operations with π’s collapse re-walked second, the identification craft third.',
            ],
            answer: 'Restudy 2.1 → 2.2 → 2.4 in dependency order; skip 2.3 and 2.5 this pass.',
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 2.1 → 2.2 → 2.3 → 2.4 → 2.5 plus the cross edges 2.2 → 2.4 and 2.3 → 2.5, with this run’s two missed seats marked in red and the restudy route 2.1 → 2.2 → 2.4 read straight off it.',
                svg: db2RDependencySvg(),
              },
            ],
          },
          {
            q: 'Produce the members with no loan out three ways: (i) as one algebra expression over the pinned rosters, walking the census at each step; (ii) as a tuple-calculus query; (iii) and name the key discipline the whole question silently leans on.',
            solution: [
              'Take the algebra route: project both sides to arity 1 first — π over mid on member returns 5 distinct mids, and π over mid on loan returns 4, Cara’s two loans collapsing to one mid under the set law.',
              'So, the difference: $\\pi_{mid}(member) - \\pi_{mid}(loan)$ holds exactly {m5} — and the arity-1 projections were not decoration: member − loan is refused outright, arity 3 against arity 4, the compatibility discipline again.',
              'Now finish the pipeline: join {m5} back to member — $\\pi_{name}((\\pi_{mid}(member) - \\pi_{mid}(loan)) \\bowtie member)$ — and the name that walks out is Esha, the pinned difference census: she alone has no loan out.',
              'Check the calculus mirror: $\\{t \\mid t \\in member \\wedge \\neg\\exists s\\,(s \\in loan \\wedge s.mid = t.mid)\\}$ — the negated existential says no loan row carries this member’s mid, and the same tuple walks out: Esha, m5.',
              'Hence the discipline underneath: the mids-unique promise inside member — without it, a member with no loan out would not be a property of a member at all, and both routes would be ill-defined. Identification is what makes the difference meaningful.',
            ],
            answer: 'π name((π mid(member) − π mid(loan)) ⋈ member) → {Esha}; the calculus mirror agrees on m5; the mids-unique discipline underneath.',
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions and concurrency control. Map each subject to where Unit 2 touched it, and to where the book takes it deeper.',
            solution: [
              'Take the ledger as the rung’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the relational algebra is this unit’s own ground — proved operation by operation on the film club, σ through ⋈ with ρ and ← for plumbing — the deepest touch of the six.',
              'Now SQL: named at the doorstep as the algebra’s industrial voice — rule 5’s sublanguage arriving — with Chapter 3 owning the full treatment. And the ER model stands upstream as the design notation whose drawings these tables are the target of, revisited when the design chapters open.',
              'Check normalization: seeded in the identification craft — superkeys, candidate keys, the minimality discipline, {pid, name} refused for containing {pid} — which the design chapters grow into the one-fact law’s theory.',
              'Hence the last two: transactions and concurrency control entered as the audit’s manipulation promises — rule 7’s high-level insert, update and delete — and wait in the engine chapters, where the transaction manager census Chapter 1 took will meet them. Unit 2 is the rung’s ground floor, and every line above it stands on the model just reviewed.',
            ],
            answer: 'Algebra proved here; SQL one door ahead; ER upstream; normalization seeded in the keys; transactions and concurrency waiting in the engine chapters.',
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 2.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson2R: Lesson = {
  id: 'db-unit-2-completion-review',
  number: '2.R',
  title: 'Unit 2 Completion Review',
  concepts: [
    'the unit census: five seats, five engines — the film club, the algebra proved, the calculus mirror, the identification craft, the Codd audit',
    'the concept map walked edge by edge: the tables → the set law → the operations → the declarative mirror → the identification promise → the audit',
    'the bloodlines: the set law (the dedup witness at π), closure (every output a relation), the declarative mirror (completeness)',
    'the week plan: one seat per day in census order, the map redrawn from memory on day 6, the doorstep on day 7',
    'the doorstep: chapter 3 SQL, the algebra’s industrial voice — rule 5’s sublanguage arriving, the where-clause a calculus predicate',
  ],
  objectives: [
    'recite the unit census seat by seat with every engine-checked count',
    'walk the concept map edge by edge and name each edge',
    'recall the three bloodlines and their witnesses',
    'price the exam cousins cold across all five seats',
    'state the chapter 3 doorstep honestly',
  ],
  prerequisites: [
    'db-relations-tuples-keys',
    'db-relational-algebra-proved',
    'db-relational-calculus',
    'db-identification-craft',
    'db-codd-twelve-rules',
  ],
  sources: [
    'cs-db-sks7e-ch2',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks2Ra, ...blocks2Rb, ...blocks2Rc],
}
