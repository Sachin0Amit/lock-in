import type { Block } from '../../../src/data/library/types'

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
    text: 'This lesson is the completion review of Unit 2 — The Relational Model, the book’s spine chapter. Chapter 1 named the database idea; this unit earned the model that carries it. Five content seats ran, and this review closes them in the five-plus-review shape the shelf set in Chapter 1: seat 2.1 set the film club on its tables, seat 2.2 proved the relational algebra operation by operation, seat 2.3 mirrored the algebra in the relational calculus, seat 2.4 took up the identification craft from superkeys to refused danglers, and seat 2.5 audited the whole model against Codd’s twelve rules with rule zero at the gate. A completion review introduces nothing new: every number printed below was pinned in its own seat, and the engine’s green ledger vouches for every one of them. Use the lesson in three passes — a census first, recalled seat by seat before you read a line of it back; then the concept map, walked edge by edge until the five seats become one structure; then the bloodlines, the three laws the rung keeps. After the passes come the week plan, the doorstep to Chapter 3, and the self-test ladder — the GATE CSE Section 9 and UGC NET Unit 4 rung of which this unit is the ground floor.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.1 cold: the film club. The club keeps two relations, and they arrive already under the contract Chapter 1 set — the schema is the type, the instance the values at a moment — so the design member(mid, name, city) holds while the roster beneath it moves. The member instance runs 5 tuples over 3 attributes: m1 Ana Pune, m2 Bala Delhi, m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi. The loan instance runs 5 tuples over 4 attributes — mid, film, genre, due — and reads (m1, Sahib, classic, 03-02), (m2, Ravan, drama, 05-02), (m3, Vastra, thriller, 03-02), (m3, Ravan, drama, 12-02), (m4, Sahib, classic, 12-02). Two laws ride those tables from the first page. The set law: a relation is a set of tuples, and duplicates are impossible — the pins witnessed it twice, the member mids unique and the loan rows unique as pairs. The domain discipline: every member tuple carries exactly 3 values and every loan tuple exactly 4, each drawn from its attribute’s declared domain, the census the seat ran value by value. And the key first pass closed the seat: because the mids never repeat, mid already behaves as an identifier — a promise seat 2.4 keeps.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.2: the algebra, proved. The row operations walked first. Selection filters and keeps arity: $\\sigma_{city = Pune}(member)$ returns 2 tuples, Ana and Cara, and $\\sigma_{city = Delhi}(member)$ returns 2 more, Bala and Esha — the census running 2 and 2 across the two cities the club actually fields members in. Projection trims columns and lets the set law bite: $\\pi_{name}(member)$ returns all 5, because the roster’s names never repeat, but $\\pi_{city}(member)$ collapses 5 tuples to 3 — Pune, Delhi and Nashik — and $\\pi_{genre}(loan)$ collapses 5 to 3 again — classic, drama and thriller, the classic column’s repeats absorbed. The paired counts are the lesson: a projection’s result never exceeds its source, and it shrinks exactly when the kept column repeats.',
  },
  {
    kind: 'para',
    text: 'The set operations and the two machines walked next, under the arity discipline. The union of the Pune selection with the Delhi selection holds 4 tuples — m1, m2, m3 and m5, Divya’s Nashik row the one left standing outside — and it is well-formed only because both sides carry the same arity: the union-compatibility law. The difference census — the members with no loan out — found Esha: m5 alone stands outside the loan mids. Then the machines. The cartesian product $member \\times loan$ counts $5 \\times 5 = 25$ tuples, every member paired with every loan, and the natural join $member \\bowtie loan$ counts 5 — Cara doubled, carrying her 2 loans through, and Esha dropped, carrying none: the duplication witness and the drop-out witness in one count. The seat closed with the algebra’s plumbing: $\\rho$ renames so a pipeline’s stations can be told apart, the assignment arrow $\\leftarrow$ names temporaries, and closure — every operation takes relations and returns a relation — is what lets any of them feed the next.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.3: the calculus mirror. The algebra is procedural — it says how, operation by operation — and the calculus is descriptive: it says what the answer must satisfy and lets the system find it. The tuple walk asked for the loans due 03-02, $\\{t \\mid t \\in loan \\wedge t.due = \\text{03-02}\\}$, and 2 loans walked out: Sahib on m1 and Vastra on m3. The domain walk answered the same question by binding attribute values instead of whole tuples, and named the same 2 films from the one shared attribute, the due date. The seat’s theorem is the completeness equivalence: every algebra expression has a calculus mirror, and every calculus query an algebra translation — two voices, one language. And the quantifier census keeps the flavors apart: the tuple calculus binds whole tuples with $t \\in loan$, while the domain calculus binds attribute values with $\\exists$ and $\\forall$ — the quantifiers the Mathematics shelf’s logic ground owns.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.4: the identification craft. The patron roster runs 5 tuples over 4 attributes, and its name column holds 4 distinct values for 5 patrons — Ravi appears twice — so the name cannot identify anyone: the repeat kills the key. Two attributes survive the test: pid and email each identify all 5 patrons, two candidate keys, either of which the club may name its primary key. The census’s third witness is the negative one: {pid, name} identifies every patron too, but it contains {pid}, so it is a superkey only — minimality is the craft. The screening roster generalizes the lesson: 4 tuples across 2 halls × 2 hours, where hall alone repeats and hour alone repeats, so only the composite {hall, hour} names one screening. And the seat closed on the promise that reaches across tables: every loan mid exists in member — the referential-integrity census holds — so when a clerk proposes a loan for m9, a mid member has never heard of, the foreign-key constraint refuses it: the row would dangle.',
  },
  {
    kind: 'para',
    text: 'Recall seat 2.5: the audit. Codd’s census counts 12 rules — pairwise distinct, the pins vouch — and rule zero stands before them: a system that would be fully relational must manage its database through its own relational capabilities, and any system that cannot cannot satisfy the twelve at all. The rules fall into two blocks. Rules 1 through 6 audit the representation: information as values in tables; guaranteed access by table, key and column; systematic nulls; an online catalog that is itself relational; a comprehensive data sublanguage; view updating. Rules 7 through 12 audit manipulation and independence: high-level insert, update and delete; physical data independence — rule 8, Chapter 1’s everyday shield returning; logical data independence — rule 9, the rarer direction of the same ladder; integrity independence; distribution independence; and the non-subversion rule that keeps a lower-level language from slipping past the constraints. The film-club audit walked the ledger against our own tables — the member roster satisfies rule 1 outright, pid and email witness rule 2, the m9 refusal is rule 10’s promise kept — and closed with the honest verdict: the club’s paper tables satisfy the spirit, and the engine’s job is the letter.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Recall before you reread',
    text: 'The seats earned their numbers one at a time; a review earns them again by producing them cold. Recite the five census lines — the rosters and their two laws; the eight operations with their counts; the two walks in agreement; the key ladder with its refusal; the two rule blocks — before you reread a single paragraph. Whatever line will not come is not lost; it is simply the seat your week plan starts with.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled — five engines, seat by seat',
    steps: [
      'Take the unit as a single chain of engines rather than five separate lessons: the tables, the operations, the mirror, the craft, the audit.',
      'So, seat 2.1 first: member 5×3 and loan 5×4, the set law holding the mids unique and the rows unique as pairs, the domain census running 3 values and 4 values to a tuple, and mid glimpsed as the identifier.',
      'Now, seat 2.2: σ 2-and-2 on the cities, π collapsing 5→3 twice, the union 4 under the arity law, the difference {m5}, the product 25, the join 5 with Cara doubled and Esha dropped — then ρ, ← and the closure that composes them.',
      'Check seat 2.3: the tuple walk’s 2 loans due 03-02 — Sahib on m1, Vastra on m3 — the domain walk naming the same 2 films, completeness binding the two voices, the quantifier census splitting them.',
      'And seats 2.4 with 2.5: Ravi twice killing the name, pid and email the candidates, {pid, name} refused for minimality, {hall, hour} the composite, the m9 loan refused — then rule zero and the twelve in two blocks of six.',
      'Hence the census is the unit compressed to its skeleton: any line that will not come unaided is your first day in the week plan below.',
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
    text: 'The unit’s engines share a small stage, and the exam draws its favorite traps from the crossings. Selection filters and keeps arity; projection trims and may collapse — **σ never dedups, π never filters**. A superkey identifies; a candidate key is a minimal superkey — {pid, name} identifies but is not a candidate. The tuple calculus binds whole tuples; the domain calculus binds attributes — the same 2 loans either way. And rule zero is not a thirteenth rule: it is the gateway claim the twelve stand behind. Say each distinction aloud once; a review that cannot kill these four confusions has not finished its census.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Six Stations, Five Edges',
  },
  {
    kind: 'para',
    text: 'A census is a list; a map is a structure. The unit’s five seats are not neighbors by accident — each answers a question the previous seat forced into the open — and the concept graph draws those answers as edges. Read left to right, the map runs the tables into the set law, the set law into the operations, the operations into the declarative mirror, the mirror into the identification promise, and the promise into the audit. Read right to left, it explains why the audit reads the way it does, by walking home to the tables it certifies. The figure below is the whole unit on one plate: six stations — seat 2.1 owns the first two, its tables and the law they obey — five named edges between them, and the three bloodlines banded beneath, the laws that ride the edges rather than sit in the stations. Walk each edge by name, because the edge names, not the station names, are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 2 concept map, walked left to right: the tables and the set law (both seat 2.1), the operations, the declarative mirror, the identification promise and the audit — six stations joined by five named edges, with the three bloodlines riding underneath.',
    svg: db2RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1, the counted rows force the set law: the club’s tables arrived as rosters, but the moment we counted them tuple by tuple — 5 members, 5 loans, the mids never repeating, the loan pairs never repeating — the tables stopped being files and became sets of tuples, and the law that a relation is a set is what makes that honesty structural rather than clerical. Edge 2, the law licenses the operations: because every operation’s output must again be a set of tuples, the algebra is well-defined at every step — the union’s arity discipline, the projection’s collapse and the difference’s census are all the set law doing administrative work. Even the join’s two famous witnesses ride this edge: Cara doubled is the set law permitting two tuples that differ, and Esha dropped is the set law refusing a tuple the shared mid cannot glue.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3, procedural gains its mirror: the algebra tells you how — select, project, join, in that order — and the calculus tells you what — the loans whose due date is 03-02, however the system finds them; the completeness theorem says the two voices are intertranslatable, every expression mirrored and every mirror translated back. Edge 4, queries name tuples through keys: a descriptive query still has to say which loans it means, and it says so through attribute values — the mid in a join predicate, the pid in a lookup — so identification is the promise that makes querying well-defined at all. This is also rule 2’s own ground: guaranteed access, every value reachable by table and key and column, is the identification promise written as a compliance rule, and the seat that earned it is 2.4.',
  },
  {
    kind: 'para',
    text: 'Walk edge 5, then walk the whole map backward. Edge 5, the promises get audited: Codd’s census takes everything the first four stations built and asks a running system to certify it — rules 1 through 6 audit the representation the tables and the set law promised, and rules 7 through 12 audit the manipulation and the independence the operations and the mirror promised, with rules 8 and 9 the two shields Chapter 1’s ladder already owned. Now walk it home. Why does the audit need keys? Because rule 2 guarantees access by table and key and column — the identification promise, auditable. Why does the mirror exist at all? Because the algebra composed so cleanly — closure — that a declarative voice over the same ground was provably equivalent to it. And why does the algebra close? Because a relation is a set: the tables, at the map’s left end, are the ground the whole chain stands on. The three bloodlines previewed in the band beneath the figure are what the next section makes explicit.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The map walked — one chain, five edges',
    steps: [
      'Take the map as the census re-joined: six stations, five edges, every edge a name you can say without the figure.',
      'So, edge 1 — the counted rows force the set law: the rosters behave as sets of tuples, duplicates refused by structure, not by clerical care.',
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
    text: 'Hold this map and no later chapter of the rung is an island. Chapter 3 opens at the operations station and gives rule 5’s sublanguage its industrial voice; the design chapters grow the identification station into normalization’s theory; the engine chapters walk rules 7 through 12 into machinery. When a later chapter feels isolated, find its station on this map and name the edge that brought you there — the examiner’s first question about SQL is always an edge question: which station does it stand on, and which edge did it ride in on?',
  },
]
