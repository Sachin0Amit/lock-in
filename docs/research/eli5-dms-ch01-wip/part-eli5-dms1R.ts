
// ---------------------------------------------------------------------------
// seat 1R part part-db1R-a.ts
// ---------------------------------------------------------------------------

// ── SVG builders for lesson 1.R (the DLD slate palette, pure computed strings) ──

export function db1RConceptMapSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const boxW = 158
  const boxH = 118
  const boxY = 110
  const boxes = [
    { x: 22, tag: 'seat 1.1', title: 'The file problem', lines: ['12 rows in 2 files', '6 duplicated values', 'd = 2 → 2 copies'] },
    { x: 204, tag: 'seat 1.2', title: 'The contract', lines: ['schema = the type', 'instance = the values', '4 columns · 4 → 5 rows'] },
    { x: 386, tag: 'seat 1.3', title: 'The levels', lines: ['external · conceptual', 'internal', '2 independences'] },
    { x: 568, tag: 'seat 1.4', title: 'The families', lines: ['4 classic families', '5 enhanced families', 'relational = the spine'] },
    { x: 750, tag: 'seat 1.5 · 4/3/3', title: 'The engine', lines: ['storage manager', 'query processor', 'transaction manager'] },
  ]
  const edges = [
    { cx: 192, l1: 'the anomaly forces', l2: 'the contract' },
    { cx: 374, l1: 'the contract needs', l2: 'insulation' },
    { cx: 556, l1: 'the levels describe', l2: 'data in families' },
    { cx: 738, l1: 'the families ride', l2: 'the engine' },
  ]
  const chips = [
    { x: 40, w: 210, label: 'one fact stored once', sub: 'rides edge 1' },
    { x: 270, w: 170, label: 'type vs value', sub: 'lives in the contract' },
    { x: 460, w: 200, label: 'insulation — 2 independences', sub: 'rides the ladder' },
  ]
  const boxSvg = boxes
    .map(
      (b) =>
        `<g><rect x="${b.x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>` +
        `<text x="${b.x + boxW / 2}" y="${boxY + 24}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${b.tag}</text>` +
        `<text x="${b.x + boxW / 2}" y="${boxY + 45}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>${b.title}</text>` +
        b.lines
          .map(
            (l, i) =>
              `<text x="${b.x + boxW / 2}" y="${boxY + 67 + i * 17}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${l}</text>`
          )
          .join('') +
        `</g>`
    )
    .join('')
  const arrowSvg = boxes
    .slice(0, 4)
    .map(
      (b, i) =>
        `<line x1="${b.x + boxW + 3}" y1="${boxY + 59}" x2="${boxes[i + 1].x - 3}" y2="${boxY + 59}" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RCmArrow)"/>`
    )
    .join('')
  const edgeSvg = edges
    .map(
      (e) =>
        `<line x1="${e.cx}" y1="232" x2="${e.cx}" y2="262" stroke="#d97706" stroke-width="1.5"/>` +
        `<text x="${e.cx}" y="281" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l1}</text>` +
        `<text x="${e.cx}" y="298" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${e.l2}</text>`
    )
    .join('')
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="${c.x}" y="366" width="${c.w}" height="24" rx="12" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="${c.x + c.w / 2}" y="383" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>` +
        `<text x="${c.x + c.w / 2}" y="405" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${c.sub}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 950 434" role="img" aria-label="Unit 1 concept map: five seat nodes from the file problem through the contract, the levels and the families to the engine, joined by four named edges, with the three bloodlines banded beneath." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RCmArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker></defs>
<text x="475" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Unit 1 · The Database Idea — the concept map</text>
<text x="475" y="54" text-anchor="middle" font-size="12" fill="#64748b">five seats, four named edges, one spine — read left to right, then the bloodlines below</text>
${boxSvg}
${arrowSvg}
${edgeSvg}
<rect x="22" y="330" width="886" height="86" rx="10" fill="#e2e8f0"/>
<text x="40" y="354" font-size="12" font-weight="700" fill="#334155" ${halo}>THE THREE BLOODLINES</text>
${chipSvg}
<text x="795" y="378" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>each bloodline returns</text>
<text x="795" y="395" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>in every later chapter</text>
</svg>`
}

export function db1RWeekSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const days = [
    { tag: 'Day 1', l1: 'two-file roster', l2: '12 rows · d = 2', l3: 'recount the rows' },
    { tag: 'Day 2', l1: 'schema vs instance', l2: '4 columns · 4 → 5', l3: 'replay the hire' },
    { tag: 'Day 3', l1: 'the 3-level ladder', l2: '2 independences', l3: 'say both directions' },
    { tag: 'Day 4', l1: 'the family census', l2: '4 + 5 families', l3: 'name the five tells' },
    { tag: 'Day 5', l1: 'the engine census', l2: '3 parts · 4 / 3 / 3', l3: 'match the jobs' },
    { tag: 'Day 6', l1: 'map + self-test', l2: 'redraw all 4 edges', l3: 'then take the quiz' },
    { tag: 'Day 7', l1: 'the doorstep', l2: 'preview ch.2', l3: 'the spine awaits' },
  ]
  const w = 128
  const h = 96
  const pitch = 140
  const x0 = 21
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
  return `<svg viewBox="0 0 1010 468" role="img" aria-label="Spaced-repetition week plan: seven day panels rising left to right, days one to five recalling the roster, the contract, the ladder, the families and the engine, day six redrawing the map and taking the quiz, day seven previewing chapter two at the doorstep." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="505" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The spaced-repetition week plan</text>
<text x="505" y="52" text-anchor="middle" font-size="12" fill="#64748b">one seat a day for five days, the map and the quiz on Day 6, the doorstep read-ahead on Day 7</text>
${stemSvg}
<line x1="14" y1="${floor}" x2="996" y2="${floor}" stroke="#94a3b8" stroke-width="1.5"/>
${panelSvg}
<text x="505" y="452" text-anchor="middle" font-size="12" fill="#64748b">revisit each seat once — these are the unit’s own pinned numbers, not new material</text>
</svg>`
}

export function db1RDoorstepSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const seats = ['1.1 the two-file roster', '1.2 the contract', '1.3 the ladder', '1.4 the families', '1.5 the engine']
  const seatSvg = seats
    .map((s, i) => `<text x="140" y="${150 + i * 22}" text-anchor="middle" font-size="12" fill="#334155" ${halo}>${s}</text>`)
    .join('')
  const chips = [
    { y: 100, label: 'relations = tables' },
    { y: 140, label: 'attributes = columns' },
    { y: 180, label: 'tuples = rows' },
  ]
  const chipSvg = chips
    .map(
      (c) =>
        `<rect x="624" y="${c.y}" width="182" height="30" rx="15" fill="none" stroke="#059669" stroke-width="1.5"/>` +
        `<text x="715" y="${c.y + 20}" text-anchor="middle" font-size="12" fill="#1e293b" ${halo}>${c.label}</text>`
    )
    .join('')
  return `<svg viewBox="0 0 920 444" role="img" aria-label="Doorstep figure: the Unit 1 plate with its five seats at the left, a door labeled chapter two, The Relational Model, three chips inside reading relations are tables, attributes are columns and tuples are rows, and a further door labeled chapter three, SQL." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RDsArrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db1RDsGreen" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="460" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The doorstep — Unit 1 complete, ch.2 ahead</text>
<rect x="20" y="80" width="240" height="260" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>
<text x="140" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>Unit 1 — complete</text>
<text x="140" y="124" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>The Database Idea</text>
${seatSvg}
<text x="140" y="264" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>five seats + this review</text>
<text x="140" y="286" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>one concept map holds them</text>
<line x1="266" y1="200" x2="376" y2="200" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDsArrow)"/>
<text x="474" y="54" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>the spine the census promised</text>
<rect x="384" y="64" width="180" height="300" fill="none" stroke="#2563eb" stroke-width="2"/>
<rect x="396" y="76" width="156" height="276" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<rect x="410" y="150" width="128" height="68" rx="6" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
<text x="474" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${halo}>ch. 2</text>
<text x="474" y="192" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>The Relational</text>
<text x="474" y="210" text-anchor="middle" font-size="13" fill="#1e293b" ${halo}>Model</text>
<circle cx="536" cy="240" r="5" fill="#d97706"/>
<rect x="376" y="364" width="196" height="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<line x1="568" y1="140" x2="612" y2="140" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDsArrow)"/>
<text x="715" y="90" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>inside ch.2</text>
${chipSvg}
<line x1="715" y1="214" x2="715" y2="234" stroke="#059669" stroke-width="1.5" marker-end="url(#db1RDsGreen)"/>
<rect x="640" y="240" width="150" height="130" fill="none" stroke="#059669" stroke-width="2"/>
<rect x="650" y="250" width="130" height="110" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
<text x="715" y="296" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" ${halo}>ch. 3 · SQL</text>
<text x="715" y="316" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>DDL · DML</text>
<circle cx="764" cy="332" r="4" fill="#d97706"/>
<rect x="20" y="388" width="880" height="40" fill="#e2e8f0"/>
<text x="460" y="405" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the relational algebra lives on the Mathematics shelf — ch.2 builds the model on that ground</text>
<text x="460" y="421" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the OS book’s ch.4/5 deadlocks and ch.7 file systems stand behind the engine</text>
</svg>`
}

export function db1RCousinPanelSvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const files = [
    { x: 20, name: 'rent-rolls.txt', own: 'rent' },
    { x: 232, name: 'repairs.txt', own: 'repair' },
    { x: 444, name: 'notices.txt', own: 'notice' },
  ]
  const rows = [0, 1, 2, 3, 4, 5]
  const rowTop = (k: number) => 112 + k * 25.33
  const fileSvg = files
    .map((f, fi) => {
      const seps = [1, 2, 3, 4, 5]
        .map((k) => `<line x1="${f.x + 2}" y1="${Math.round(rowTop(k))}" x2="${f.x + 190}" y2="${Math.round(rowTop(k))}" stroke="#94a3b8" stroke-width="1"/>`)
        .join('')
      const dashes = rows
        .map((k) => {
          const cy = Math.round(rowTop(k) + 13)
          const addrDash = fi === 1 && k === 2 ? '' : `<line x1="${f.x + 80}" y1="${cy}" x2="${f.x + 126}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
          return (
            `<line x1="${f.x + 12}" y1="${cy}" x2="${f.x + 56}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
            addrDash +
            `<line x1="${f.x + 146}" y1="${cy}" x2="${f.x + 184}" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
          )
        })
        .join('')
      const missed =
        fi === 1
          ? `<rect x="${f.x + 70}" y="${Math.round(rowTop(2))}" width="66" height="25" fill="none" stroke="#dc2626" stroke-width="1.5"/><text x="${f.x + 103}" y="${Math.round(rowTop(2)) + 17}" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>missed</text>`
          : ''
      return (
        `<rect x="${f.x}" y="64" width="192" height="200" rx="8" fill="none" stroke="#2563eb" stroke-width="1.5"/>` +
        `<rect x="${f.x}" y="64" width="192" height="26" fill="#e2e8f0"/>` +
        `<text x="${f.x + 96}" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${f.name}</text>` +
        `<rect x="${f.x + 70}" y="90" width="66" height="174" fill="#7c3aed" opacity="0.12"/>` +
        `<line x1="${f.x + 70}" y1="90" x2="${f.x + 70}" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
        `<line x1="${f.x + 136}" y1="90" x2="${f.x + 136}" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
        `<text x="${f.x + 40}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>name</text>` +
        `<text x="${f.x + 103}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>address</text>` +
        `<text x="${f.x + 164}" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${f.own}</text>` +
        seps +
        dashes +
        missed
      )
    })
    .join('')
  const answerSvg =
    `<rect x="668" y="64" width="232" height="200" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>` +
    `<rect x="668" y="64" width="232" height="26" fill="#e2e8f0"/>` +
    `<text x="784" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>the database answer</text>` +
    `<rect x="760" y="90" width="72" height="174" fill="#059669" opacity="0.12"/>` +
    `<line x1="760" y1="90" x2="760" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
    `<line x1="832" y1="90" x2="832" y2="264" stroke="#94a3b8" stroke-width="1"/>` +
    `<text x="716" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>name</text>` +
    `<text x="796" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>address</text>` +
    `<text x="858" y="106" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>rent</text>` +
    [1, 2, 3, 4, 5]
      .map((k) => `<line x1="670" y1="${Math.round(rowTop(k))}" x2="898" y2="${Math.round(rowTop(k))}" stroke="#94a3b8" stroke-width="1"/>`)
      .join('') +
    rows
      .map((k) => {
        const cy = Math.round(rowTop(k) + 13)
        return (
          `<line x1="680" y1="${cy}" x2="724" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
          `<line x1="772" y1="${cy}" x2="820" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>` +
          `<line x1="842" y1="${cy}" x2="878" y2="${cy}" stroke="#94a3b8" stroke-width="1.5"/>`
        )
      })
      .join('') +
    `<text x="784" y="286" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one address per tenant</text>` +
    `<text x="784" y="304" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>nothing left to miss</text>`
  return `<svg viewBox="0 0 940 352" role="img" aria-label="Three file panels named rent-rolls, repairs and notices, each with six rows and a highlighted address column, the middle file’s third address cell marked missed, beside a database panel storing each address once." font-family="ui-sans-serif, system-ui, sans-serif">
<text x="470" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The three-file cousin — the roster priced at d = 3</text>
${fileSvg}
${answerSvg}
<text x="328" y="302" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one move → 3 copies to touch · one miss = the files disagree</text>
<text x="328" y="326" text-anchor="middle" font-size="12" fill="#334155" ${halo}>3 files × 6 rows = 18 rows · 18 stored addresses stand for 6 facts · 12 redundant</text>
</svg>`
}

export function db1RDependencySvg(): string {
  const halo = 'paint-order="stroke" stroke="#ffffff" stroke-width="3"'
  const nodes = [
    { x: 20, y: 230, tag: 'seat 1.1', name: 'the two-file roster', missed: true },
    { x: 250, y: 230, tag: 'seat 1.2', name: 'the contract', missed: false },
    { x: 480, y: 230, tag: 'seat 1.3', name: 'the 3-level ladder', missed: false },
    { x: 480, y: 40, tag: 'seat 1.4', name: 'the family census', missed: true },
    { x: 710, y: 230, tag: 'seat 1.5', name: 'the engine census', missed: false },
  ]
  const nodeSvg = nodes
    .map(
      (n) =>
        `<rect x="${n.x}" y="${n.y}" width="150" height="64" rx="10" fill="#e2e8f0" stroke="${n.missed ? '#dc2626' : '#2563eb'}" stroke-width="${n.missed ? 2 : 1.5}"/>` +
        `<text x="${n.x + 75}" y="${n.y + 24}" text-anchor="middle" font-size="12" fill="#64748b" ${halo}>${n.tag}</text>` +
        `<text x="${n.x + 75}" y="${n.y + 46}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" ${halo}>${n.name}</text>`
    )
    .join('')
  const chainEdges = `<line x1="173" y1="262" x2="247" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="403" y1="262" x2="477" y2="262" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="555" y1="226" x2="555" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>` +
    `<line x1="634" y1="80" x2="783" y2="224" stroke="#7c3aed" stroke-width="2" marker-end="url(#db1RDgV)"/>`
  const chainLabels =
    `<text x="210" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>one fact</text>` +
    `<text x="210" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>stored once</text>` +
    `<text x="440" y="236" text-anchor="middle" font-size="12" fill="#334155" ${halo}>type vs</text>` +
    `<text x="440" y="252" text-anchor="middle" font-size="12" fill="#334155" ${halo}>value</text>` +
    `<text x="565" y="150" font-size="12" fill="#334155" ${halo}>the levels speak</text>` +
    `<text x="565" y="166" font-size="12" fill="#334155" ${halo}>in families</text>` +
    `<text x="745" y="112" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the families</text>` +
    `<text x="745" y="128" text-anchor="middle" font-size="12" fill="#334155" ${halo}>ride the engine</text>`
  const crossEdges = `<line x1="325" y1="226" x2="505" y2="108" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db1RDgE)"/>` +
    `<line x1="633" y1="262" x2="707" y2="262" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#db1RDgE)"/>`
  const crossLabels =
    `<text x="380" y="152" text-anchor="middle" font-size="12" fill="#334155" ${halo}>families are</text>` +
    `<text x="380" y="168" text-anchor="middle" font-size="12" fill="#334155" ${halo}>schema languages</text>` +
    `<text x="670" y="240" text-anchor="middle" font-size="12" fill="#334155" ${halo}>the engine</text>` +
    `<text x="670" y="256" text-anchor="middle" font-size="12" fill="#334155" ${halo}>serves the levels</text>`
  return `<svg viewBox="0 0 900 412" role="img" aria-label="Unit dependency graph: five seat nodes in a walked chain plus two dashed cross edges, seats 1.1 and 1.4 marked missed in red, with a legend explaining the chain, the cross edges and the restudy route." font-family="ui-sans-serif, system-ui, sans-serif">
<defs><marker id="db1RDgV" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#7c3aed"/></marker><marker id="db1RDgE" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#059669"/></marker></defs>
<text x="450" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">The unit dependency graph</text>
<text x="450" y="48" text-anchor="middle" font-size="12" fill="#64748b">the walked chain plus the cross edges — this run’s two missed seats marked in red</text>
${chainEdges}
${crossEdges}
${nodeSvg}
${chainLabels}
${crossLabels}
<text x="95" y="312" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="440" y="124" text-anchor="middle" font-size="12" fill="#dc2626" ${halo}>quiz miss</text>
<text x="40" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>how to read it:</text>
<line x1="40" y1="358" x2="78" y2="358" stroke="#7c3aed" stroke-width="2"/>
<text x="88" y="362" font-size="12" fill="#334155" ${halo}>the walked chain — the concept map’s own path</text>
<line x1="40" y1="382" x2="78" y2="382" stroke="#059669" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="88" y="386" font-size="12" fill="#334155" ${halo}>the cross edges — 1.2 → 1.4 · 1.3 → 1.5</text>
<text x="640" y="338" font-size="12" font-weight="700" fill="#334155" ${halo}>the miss plan:</text>
<text x="640" y="362" font-size="12" fill="#334155" ${halo}>red = the missed seats</text>
<text x="640" y="386" font-size="12" fill="#334155" ${halo}>restudy 1.1 → 1.2 → 1.4</text>
</svg>`
}

// ── Lesson blocks, first third ──

export const blocks1Ra: Block[] = [
  {
    kind: 'heading',
    text: 'Look Back at Unit 1: Five Seats, Five Engines',
  },
  {
    kind: 'para',
    text: 'This lesson is the big look-back: the completion review of Unit 1. Unit 1 is the opening chapter of this book, The Database Idea, and with it the opening chapter of the Database Management Systems shelf. The unit ran five content seats, and this review closes them — five seats plus one review, the shape the shelf inherited from its predecessors. Seat 1.1 priced the file problem on our own two-file payroll. Seat 1.2 set the schema-versus-instance contract. Seat 1.3 walked the three-schema architecture and its two independences. Seat 1.4 took the census of the data-model families. Seat 1.5 mapped the engine that serves them all. A completion review has a different job from a content seat. It introduces nothing new. Every number printed below was already pinned in its own seat. Can you say each one before you peek? Use this lesson in three passes. First a census: recall it from memory before you read a line. Then the concept map: walk it edge by edge, so the five seats become one structure. Then the bloodlines: the three laws that will run through every chapter of the book. After the three passes comes the self-test ladder. And then the doorstep to Chapter 2.',
  },
  {
    kind: 'para',
    text: 'First, seat 1.1, cold: the two-file roster. Picture two notebooks on one desk. A firm of 6 employees kept payroll.txt — 6 rows of name, address and salary. It kept benefits.txt too — 6 rows of name, address and plan. So the firm’s whole record ran 12 rows across two files, and the address column rode both. That riding gives 6 duplicated values — the redundancy the census priced. Now watch what the riding costs; the anomaly walk priced it. An employee moves. The update must touch 2 copies of one address. If one copy is missed, the two files disagree — stored redundancy become live inconsistency. The duplication census generalizes the price on d: at d = 2 an update touches 2 copies, and at d = 3 it touches 3. The file-problem census completes the charge sheet: redundancy, inconsistency, isolation. And it names the atomicity, security and integrity echo honestly, as work a full database answer still owes.',
  },
  {
    kind: 'para',
    text: 'Next, seat 1.2: the contract. Picture a school form. The printed form is one thing. What is written on it today is another. A **schema** is the type — the declared design of the data. An **instance** is the set of values present at a given moment. That single split is the contract, and everything later in the book hangs from it. Our witness was the instructor relation, instructor(ID, name, dept_name, salary), a 4-column design. At time t1 its instance held 4 rows. After one hire, at time t2, it held 5. The instance changed while the schema held. Same design, more values — that is the whole split. The same seat took the model census — 4 classic families: relational, the spine; network and hierarchical, the ancestors; object-based. And it fixed the three words of the relational vocabulary that Chapter 2 will spend a chapter earning: relations are tables, attributes are columns, tuples are rows.',
  },
  {
    kind: 'para',
    text: 'Recall seats 1.3 and 1.4 together, because the ladder and the census answer the same question: how shall the data be described? The ladder’s three levels are external (the views), conceptual (the logical whole) and internal (the physical files). Its two independences are precise. **Logical data independence** means the conceptual level can change without breaking the external views. **Physical data independence** means the internal level can change without breaking the conceptual. The direction census adds a tell. Physical is the everyday one — a new index, a reorganized file. Logical is the rarer event — a recombined relation, absorbed by the view layer. The language census named the two voices: a DDL to define and a DML to manipulate. Their union is SQL, which is Chapter 3’s subject. Seat 1.4 then took the family census beyond the classic four. The enhanced census counts 5 families: temporal, which time-stamps facts; multimedia, the blob ground; deductive, rules plus facts; mobile; spatial / GIS. And it declared the arcs beyond the spine as cross-references: the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data.',
  },
  {
    kind: 'para',
    text: 'Last, seat 1.5: the engine census. A **database-management system** is machinery as well as idea. Picture an engine under a hood: you do not see it, but it does the work. The census counts 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses running 4 / 3 / 3. The storage manager’s four: the file manager, the buffer manager, the authorization and integrity manager, the DDL interpreter. The query processor’s three: the DML compiler, the query interpreter, the query optimizer. The transaction manager’s three: concurrency control, recovery, and the deadlock echo — where the Operating Systems book’s ch.4/5 stands behind us, and its ch.7 file systems stand beneath the storage manager. The seat closed with the architecture census: centralized, client/server two-tier, client/server three-tier with the web-tier arc. Then came the history echo: the ancestors named, the relational turn, and the NoSQL eventual-consistency line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. Say the whole unit as one chain — five engines',
    steps: [
      'Take the unit as a single chain of witnesses, not five separate lessons: the roster, the contract, the ladder, the census, the engine.',
      'So, say each pinned count in one line: 6 employees and 12 rows with 6 duplicated values; a 4-column instructor relation whose instance runs 4 rows then 5; 3 levels with 2 independences; 4 classic families plus 5 enhanced ones; and 3 engine components with sub-censuses 4 / 3 / 3.',
      'Now check that each count still carries its witness. The 12 rows price the missed update. The 4-then-5 instance shows the schema holding while the values move. The two independences keep change local. The families give the conceptual level a vocabulary. The engine serves all of it.',
      'Check, again, that you can say each line without looking — recall, not recognition, is the standard a completion review demands.',
      'Hence the census is the unit compressed to its skeleton. If any line will not come, that seat is your first day in the week plan below.',
    ],
    answer: 'Five engines, one skeleton: 12 rows · 4 columns and 4 → 5 · 3 levels and 2 independences · 4 + 5 families · 3 components in 4 / 3 / 3.',
  },
  {
    kind: 'table',
    caption: 'The unit census, all on one plate',
    head: ['Seat', 'Engine', 'Pinned census'],
    rows: [
      ['1.1 — the two-file roster', 'payroll.txt + benefits.txt', '6 + 6 = 12 rows; the address rides both files — 6 duplicated values; d = 2 → 2 copies, d = 3 → 3'],
      ['1.2 — the contract', 'schema vs instance', 'instructor(ID, name, dept_name, salary): 4 columns; the instance runs 4 rows then 5 after one hire'],
      ['1.3 — the ladder', 'three schemas, two independences', 'external · conceptual · internal; physical everyday, logical rarer; DDL defines, DML manipulates'],
      ['1.4 — the families', 'the model census', '4 classic families, relational the spine; 5 enhanced: temporal, multimedia, deductive, mobile, spatial / GIS'],
      ['1.5 — the engine', '3 components, 4 / 3 / 3', 'storage manager, query processor, transaction manager; architecture: centralized, two-tier, three-tier'],
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A review is a census — say it cold',
    text: 'The seats earned their numbers one at a time. A review earns them again by saying them cold. Try it now. Say the five census lines out loud, on your fingers if it helps. Recite them before you reread a single paragraph: 12 rows and 6 duplicated values; 4 columns with a 4-then-5 instance; 3 levels and 2 independences; 4 plus 5 families; 3 components in 4 / 3 / 3. Did a line hide on you? Good — that is useful. A line that will not come is not lost. It is simply the seat your week plan starts with.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Walk It Edge by Edge',
  },
  {
    kind: 'para',
    text: 'A census is a list. A map is a structure. Picture the five seats as houses on one street. They are not neighbors by accident — each one answers a question the seat before it forced into the open — and the concept graph draws those answers as edges. Read the map left to right. It runs the file problem into the contract, the contract into the levels, the levels into the families, and the families into the engine. Now read it right to left. It explains why the engine is shaped the way it is, by walking home to the problem it was built to solve. The figure below is the whole unit on one plate: five nodes for the five seats, four named edges between them, and the three bloodlines banded beneath — the laws that ride the edges rather than sit in the nodes. Walk each edge by name. Can you already say all four from memory? The edge names — not the node names — are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map, walked left to right: the file problem, the contract, the levels, the families and the engine — five seats joined by four named edges, and the three bloodlines riding underneath.',
    svg: db1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1: the anomaly forces the contract. The roster priced a real cost. With the address riding d files, every move touches d copies, and one missed copy turns stored redundancy into live disagreement. That price asks a question flat files cannot answer: where is each fact supposed to live? The answer is one fact stored once — and it is a declaration before it is a storage trick. To store a fact once and let many programs share it, the shape of the fact must be declared apart from its current values. That declaration is the schema. The values it currently holds are the instance. Edge 2: the contract needs insulation. A declared schema would be fragile if every program could reach past it to the raw files. Every tuning change below, and every new program above, would rewrite the contract by hand. The three-schema ladder insulates it instead: external views on the conceptual whole, and the conceptual whole on the internal files. The two independences make the insulation exact. Physical absorbs the internal into the conceptual. Logical absorbs the conceptual into the external views.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3: the levels describe data in families. The conceptual level must speak some vocabulary. To say what a fact is, what shape it takes and how facts relate, you need a **data model**. The census supplies the classic four, with relational as the spine, extended by the enhanced five — the five that time-stamp, carry, derive, move and place data. Why does the edge run here? A family is chosen and spoken at the conceptual level. So it depends on the contract’s vocabulary, not on the machinery’s tolerances. Edge 4: the families ride the engine. A database that speaks the relational family — or any enhanced cousin of it — still has to store bytes, answer queries and survive failures. That is machinery, not vocabulary. The engine census counts that machinery: 3 components with sub-censuses 4 / 3 / 3. And the edge closes the map with a quiet promise. The engine serves whichever family is declared. The vocabulary changes. The machinery does not.',
  },
  {
    kind: 'para',
    text: 'Now walk the map backward — that is the direction the engine chapters will run. Why does the storage manager keep a buffer manager? Because the internal level must change — files reorganized, indexes added — without the conceptual level noticing. That is insulation, edge 2’s law, built as machinery. Why does the query processor need an optimizer? Because programs are written against the conceptual level and must be translated down to the internal one, whatever family is spoken. That is edges 3 and 4, built too. And why does any of it exist at all? Because 12 rows over 6 people once disagreed about where someone lives. That is edge 1, priced at d = 2, never forgiven. The map is the unit compressed to its shape. The three bloodlines are previewed in the band beneath the figure, and the next section says them out loud.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Edge 1 — the anomaly forces the contract: a d-priced disagreement demands one fact stored once, and that demands a declared shape.',
      'Edge 2 — the contract needs insulation: three levels and two independences keep every change local to one band.',
      'Edge 3 — the levels describe data in families: the conceptual level speaks a data model — 4 classic families, extended by 5 enhanced ones.',
      'Edge 4 — the families ride the engine: 3 components with sub-censuses 4 / 3 / 3 serve whichever family you declare.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'This map is the book’s spine',
    text: 'Hold this map, and no later chapter is an island. Chapter 2 climbs the families node and earns the relational spine. Chapter 3 hands the language census its full subject in SQL. The design chapters grow the contract node. The engine chapters walk edge 4 one component at a time. Does a chapter ever feel like a lonely island? Find its node on this map, and name the edge that brought you there. The map answers the question an examiner asks first: what is a database system, and why is it built this way?',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-db1R-b.ts
// ---------------------------------------------------------------------------

// ── Lesson blocks, middle third: the bloodlines, then the week plan ──

export const blocks1Rb: Block[] = [
  {
    kind: 'heading',
    text: 'The Bloodlines: Three Laws the Whole Book Keeps',
  },
  {
    kind: 'para',
    text: 'A census tells you what Unit 1 said. A **bloodline** tells you what the whole book will keep saying. In this book’s sense, a bloodline is a law that entered quietly in one seat of the unit, then returns in every chapter that follows. Think of a family story told again at every birthday — the thread that makes many chapters one book, not separate furniture. Unit 1 leaves exactly three: one fact stored once, the distinction between type and value, and insulation through the two independences. Each deserves a full recall here. From Chapter 2 onward, each will be assumed — used, relied on, built upon — but never re-argued. A review is where you make sure the assumptions you are about to inherit are truly yours.',
  },
  {
    kind: 'para',
    text: 'The first bloodline is the whole book’s law: one fact stored once. The two-file roster earned it the hard way. The address of each of 6 employees was stored twice — 12 rows of record for 6 people — and a move had to touch 2 copies, or leave the files disagreeing. Now the law itself. It is a design law, not a hardware one. Nothing about disks forbids duplication. Nothing about files enforces singularity. The shape of the data — which fact lives where — is a decision. The law says to make it deliberately, and to make it once. One copy, one truth. Everything else in this book is, in one way or another, machinery for keeping that decision.',
  },
  {
    kind: 'para',
    text: 'The seat priced the law with the duplication census, and the price restates as simple arithmetic. If n facts ride d files, the stored copies number $n \\cdot d$. The redundant ones — the copies beyond the one true value each — number $n \\cdot (d - 1)$. On the roster, $n = 6$ and $d = 2$: 12 stored address values, of which 6 are redundant, exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would store 18 values, 12 of them redundant, and every move would touch 3 copies with 2 new ways to miss. Same law, bigger pile. The law runs forward from that arithmetic unchanged. Normalization — the GATE ledger’s own word for the design theory — is this law grown into a discipline. Even the engine’s data dictionary obeys it: it stores the metadata about which facts exist exactly once, in one place the system owns.',
  },
  {
    kind: 'equation',
    latex: '\\text{stored copies} = n \\cdot d, \\qquad \\text{redundant copies} = n \\cdot (d - 1)',
    note: 'The roster’s own numbers, in plain sight: $n = 6$ employees. At $d = 2$ the files hold $6 \\cdot 2 = 12$ address values, and the redundant $n \\cdot (d-1) = 6$ are exactly the census’s 6 duplicated values. At $d = 3$ the same 6 facts would hold 18 values, and 12 of those would be redundant.',
  },
  {
    kind: 'para',
    text: 'The second bloodline is type versus value. The schema is the type. The instance is the values at a moment. The two live different lives. Think of the printed form again: the form stays printed, the answers change day to day. The instructor witness earned the distinction — instructor(ID, name, dept_name, salary), a 4-column schema, with an instance that ran 4 rows at time t1 and 5 at t2 after one hire — and Illustration 2 below replays the whole thing as a chain you can recite. The programming analogy is exact, and worth keeping. A declared record type and the values its variables hold at some instant are different things. Confusing them is a category error in either world. The bloodline also explains the language census. A data-definition language speaks to the schema — it declares and changes types. A data-manipulation language speaks to the instance — it retrieves, inserts, deletes and modifies values. SQL unites the two, which is why Chapter 3 can treat one language instead of two. But the seam it hides is exactly this bloodline.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. One hire, two snapshots — the contract replayed',
    steps: [
      'Take the schema as declared: instructor(ID, name, dept_name, salary) — 4 columns, fixed until someone changes the design itself.',
      'So, snapshot t1: the instance holds 4 rows — 4 tuples, each carrying one value for ID, name, dept_name and salary.',
      'Now let one hire happen. A fifth tuple is inserted, and snapshot t2 holds 5 rows.',
      'Check what moved and what held. The instance changed — 4 rows became 5 — while the schema is the same declaration it was the day before.',
      'Hence the contract’s lesson in one line. The hire is an instance event. Only a design change — a new column, a renamed relation — is a schema event, and the two kinds of change have different owners, different tools and very different frequencies.',
    ],
    answer: 'The instance moved 4 rows → 5 rows; the 4-column schema held.',
  },
  {
    kind: 'para',
    text: 'The third bloodline is insulation, and it is the engine’s reason for existing. Insulation means a change on one floor does not knock over the floor above. Logical data independence lets the conceptual level change without breaking the external views. Physical data independence lets the internal level change without breaking the conceptual one. Keep the direction census beside the definitions. Physical is the everyday independence, because storage is tuned constantly — a new index, a reorganized file. Logical is the rarer event, a recombined relation, absorbed by the view layer. Run it forward, and every engine part becomes an insulation story. The buffer manager may change its caching policy, and no query may notice — physical. A schema may be recombined into a better shape, and the views above may survive — logical, the hardest-won independence in practice. Even the deadlock echo at the transaction manager’s side is insulation, since concurrency control insulates each program from the interleavings of the others. When the engine chapters arrive, keep asking what each component insulates. The answer is always one of these two directions.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'schema', def: 'the type of the data — the declared design that holds while the values change, like the printed form that stays printed; instructor(ID, name, dept_name, salary) is a 4-column schema. In five-year-old words: the schema is the blank printed form; every copy you fill in must fit it.' },
      { term: 'instance', def: 'the values present at a given moment — the answers filled in today; 4 rows at t1, 5 at t2 after one hire; the instance moves, the schema holds. In five-year-old words: the instance is the form after you filled it in — today\u2019s answers.' },
      { term: 'data model', def: 'the conceptual toolkit for describing data, relationships, semantics and constraints — the words the conceptual level speaks; the census counts 4 classic families and 5 enhanced ones. In five-year-old words: a data model is the chosen game\u2019s rulebook for what counts as a fact.' },
      { term: 'physical data independence', def: 'the internal level changes — a new index, a reorganized file — without breaking the conceptual level; the everyday direction, tuned all the time. In five-year-old words: you may tidy the toy boxes however you like; the labels on the shelves stay put.' },
      { term: 'logical data independence', def: 'the conceptual level changes — a recombined relation — without breaking the external views; the rarer event, quietly absorbed by the view layer. In five-year-old words: you may re-sort the cards in the box; the windows that look at them still show the same friendly view.' },
      { term: 'DBMS', def: 'a database-management system: interrelated data plus the programs that store and retrieve it — the engine under the hood; the engine census counts its 3 components. In five-year-old words: the DBMS is the helpful librarian who keeps every fact once and finds it fast.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The unit’s bloodline theorem',
    text: 'Store each fact once. Declare its shape in a schema. Insulate the levels through the two independences. Do all three, and you have a database rather than a pile of files. Break any one, and the other two pay. Duplication breaks the contract. An undeclared shape breaks the insulation. An uninsulated engine rewrites the one-fact law every time it tunes itself.',
  },
  {
    kind: 'heading',
    text: 'The Week Plan: One Seat a Day, Spaced Out',
  },
  {
    kind: 'para',
    text: 'A completion review that ends at the last page is only half scheduled. Recall decays — that is not a moral failing. It is just what memory does. Practice a song a little every day, and the tune stays with you. Cram it once, and it slips away. The honest fix is spacing: short passes on separate days outlast one long reread, by a margin every student eventually meets. The unit was built to be spaced: five seats, one engine each, every engine with its own small set of pinned counts. So a week can carry the whole unit at one seat a day, and no day grows heavy. The plan below assumes roughly twenty minutes a day. The point is recurrence, not endurance, and the census lines are short enough that a day’s recall is genuinely brief.',
  },
  {
    kind: 'para',
    text: 'The design is mechanical on purpose. Days 1 through 5 each recall one seat, in census order. Day 1: the two-file roster — 12 rows across payroll.txt and benefits.txt, 6 duplicated values, priced at d = 2 and d = 3. Day 2: the contract — the 4-column instructor relation and its 4-then-5 instance. Day 3: the ladder — the 3 levels and the 2 independences with their directions. Day 4: the families — the 4 classic and the 5 enhanced. Day 5: the engine — the 3 components and the 4 / 3 / 3 sub-censuses. Day 6 redraws the concept map from memory, all four edges named, and then takes this lesson’s quiz. Day 7 is the doorstep: read the opening of Chapter 2 ahead, so the relational spine arrives already half-familiar.',
  },
  {
    kind: 'figure',
    caption: 'The week plan: Days 1-5 recall one seat each in census order — the roster, the contract, the ladder, the families, the engine; Day 6 redraws the map and takes the quiz; Day 7 previews Chapter 2 at the doorstep.',
    svg: db1RWeekSvg(),
  },
  {
    kind: 'para',
    text: 'Run each day the same way: recall first, then check. Produce the seat’s census lines from an empty page. The empty page is the honest test. Only then open the seat to verify. The gap between what you produced and what is pinned is the day’s actual work. What comes easily can be shortened, while what fails marks the next week’s first pass. One thing the plan forbids: the passive reread. It feels like progress precisely because it asks nothing of you. Day 6 is where the ladder ahead lands. The quiz runs five items, one per seat, and the exercises climb three sets — L1 for census recall, L2 for the new cousins and matches, L3 for synthesis across seats — spanning all five content seats. Two of them carry solution figures, because a roster’s arithmetic and a restudy route are both easier to check against a plate than against prose.',
  },
  {
    kind: 'para',
    text: 'Adapt the plan honestly, rather than dropping it wholesale. If Day 2’s recall comes clean, fold its minutes into Day 3 instead of skipping a day. The spacing is the mechanism, and the seats are not independent: a clean contract recall makes the ladder day cheaper. If a day fails twice, do not reread the whole seat. Go to the pinned line that would not come. Restudy only its paragraph, and keep the calendar. And keep Day 7 light on purpose. Reading ahead is a preview, not a study session. Its only job is that Chapter 2’s first page finds you already oriented.',
  },
]

// ---------------------------------------------------------------------------
// seat 1R part part-db1R-c.ts
// ---------------------------------------------------------------------------

// ── Lesson blocks, last third: the doorstep, the quiz, the exercises ──

export const blocks1Rc: Block[] = [
  {
    kind: 'heading',
    text: 'The Doorstep: Next Comes Chapter 2, the Relational Model',
  },
  {
    kind: 'para',
    text: 'A completion review owes you a direction to walk next, and the unit’s census promised one explicitly: the relational model, the spine. Stand on the doorstep and look back first. A doorstep is a fine place for looking both ways. Behind you is one idea in five seats — a priced file problem, a declared contract, an insulated ladder, a census of families, a mapped engine. Spread over the week just planned is a schedule that keeps it yours. Now look ahead. In front of you is Chapter 2, The Relational Model. It takes the three words the census fixed and spends a whole chapter earning them: relations as tables, attributes as columns, tuples as rows.',
  },
  {
    kind: 'figure',
    caption: 'The doorstep: the Unit 1 plate complete at the left; the Chapter 2 door carrying its promise — relations as tables, attributes as columns, tuples as rows; and Chapter 3, SQL, waiting one door beyond.',
    svg: db1RDoorstepSvg(),
  },
  {
    kind: 'para',
    text: 'Say plainly what Chapter 2 builds, and on whose ground. The relational model is a theory of data as tables, with a small, exact algebra of operations over them. The algebra proper lives on this library’s Mathematics shelf. That shelf owns the relational algebra, and this book cross-references it rather than copying it. Our chapter builds the database side: the model’s vocabulary, its tables and what they mean, and the constraints that keep them honest. The GATE ledger’s relational-algebra line is served exactly this way — named here as the ground under Chapter 2, and climbed there where the proofs live.',
  },
  {
    kind: 'para',
    text: 'One door beyond sits Chapter 3, SQL — the language census’s promised subject. It is the union of the DDL that defines schemas and the DML that manipulates instances, grown into a working language. Everything this unit pinned becomes load-bearing there. Nothing you learned is wasted; every bloodline carries weight. You cannot write a table definition without the type-versus-value bloodline. You cannot read a query’s evaluation plan without the engine census. Beyond that, the book walks its own map: the design chapters grow the contract node, and the engine chapters walk edge 4 one component at a time — from the storage manager’s files and buffers, through the query processor’s compiler and optimizer, to the transaction manager’s concurrency control and recovery. So the doorstep is not a door into a new building. It is the next room of the same one, and the concept map is the floor plan.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where Unit 1 served the exam line',
    text: 'The GATE CSE Section 9 and UGC NET Unit 4 ledger names six subjects, and Unit 1 touched each exactly once, as vocabulary. The ER model entered as design talk at the families node. Relational algebra entered as the Mathematics shelf’s ground under Chapter 2. SQL entered as the DDL-and-DML union that Chapter 3 opens. Normalization entered as the one-fact-stored-once law grown toward a theory. Transactions with concurrency control entered as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns. Six lines, six touchpoints, all deliberately shallow. The depth is the book’s remaining work, and the first climb is Chapter 2.',
  },
  {
    kind: 'heading',
    text: 'The Self-Test Ladder: Quiz, Then Exercises',
  },
  {
    kind: 'para',
    text: 'The ladder has two rungs and one rule. The quiz is the first rung — five items, one per seat, five options each. Take it cold, before the exercises: its job is to find the soft seats, not to teach them. A soft seat found early is a seat you can still fix. The exercises are the rest of the ladder: three sets climbing from L1 recall through the L2 cousins and matches to L3 synthesis, spanning all five content seats. The rule is the house’s own. Every solution below is a worked chain — Take, So, Now, Check, Hence. Demand the same chain of yourself, because an answer you cannot step through is a guess wearing a costume. Two exercises carry their own solution figures: the three-file cousin’s roster panel, and the unit’s dependency graph for planning a restudy route.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'Our two-file payroll kept payroll.txt and benefits.txt — 6 rows each over the firm’s 6 employees — with the address column riding both files. One employee moves. The payroll copy of the address is updated, and the benefits copy is missed. What exactly has the file system produced?',
        options: [
          'Redundancy — the duplication itself is the failure.',
          'Isolation — the two files can no longer be read by one program.',
          'Inconsistency — the two stored copies of one fact now disagree.',
          'An integrity-constraint violation — a declared rule was broken.',
          'A loss of physical data independence — the internal level shifted.',
        ],
        answer: 2,
        explain:
          'Option 2 is right. One fact — the employee’s address — was stored in 2 places, the update reached 1 of them, and the files now disagree. That live disagreement is the inconsistency witness, the thing the redundancy was always going to produce. Option 0 names the precondition, not the failure. Redundancy is the duplication at rest, and it only becomes a problem when a copy drifts. Option 1 is the third entry of the file-problem census — files that programs cannot conveniently share — and nothing in the story is about access. Option 3 fails because no rule was declared anywhere. Integrity is a constraint a database enforces, while these flat files never declared one to break. Option 4 fails because data independence is a property of the schema ladder — internal changes absorbed below — and flat duplicate files have no ladder to lose.',
      },
      {
        q: 'The instructor relation instructor(ID, name, dept_name, salary) has 4 columns. At time t1 its instance holds 4 rows. After one hire, at time t2, it holds 5. What changed between the two snapshots?',
        options: [
          'The schema — a fifth column was added.',
          'Both — every hire rewrites the design.',
          'The instance grew and dragged the schema with it.',
          'Only the instance — 4 rows became 5 — while the 4-column schema held.',
          'Neither — a relation’s contents are fixed at creation.',
        ],
        answer: 3,
        explain:
          'Option 3 is right, because the contract splits the world exactly once. The schema is the type — the 4-column design — and the instance is the values at a moment. A hire inserts a tuple, moving the instance from 4 rows to 5 while the design holds. Option 0 confuses tuples with attributes. A hire adds a row, while a fifth column would be a schema change requiring a new declaration. Option 1 invents churn the witness rules out — the design is untouched by data events. Option 2 is half right and wholly wrong. The instance did grow, but the schema held, and saying it dragged the schema along reverses the contract’s whole lesson. Option 4 contradicts the census outright — the instance is the moving part, and 4 rows then 5 is the pinned witness.',
      },
      {
        q: 'An administrator adds a new index and reorganizes the physical file layout. No external view is rewritten, and no application program either. Which independence does this witness, and in which direction?',
        options: [
          'Physical — the internal level changed without breaking the conceptual level.',
          'Logical — the conceptual level changed without breaking the external views.',
          'Both at once — a reorganized file exercises the whole ladder.',
          'Neither — an index is part of the conceptual schema, so nothing was insulated.',
          'Schema independence — the instance changed without touching the schema.',
        ],
        answer: 0,
        explain:
          'Option 0 is right. Indexes and file layouts live at the internal level, and physical data independence is exactly the internal level changing while the conceptual level — and everything above it — holds. The direction census calls this the everyday independence. Option 1 swaps the direction. Logical independence is the rarer event where the conceptual schema itself is recombined while the external views survive. Option 2 overstates the witness — only the internal band moved, and one band at a time is the whole point of insulation. Option 3 misplaces the index. It is an internal structure serving retrieval, not a conceptual fact about the enterprise. Option 4 muddles the bloodlines. Type versus value is a contract about data, not a claim about storage changes, and no instance event is in play here at all.',
      },
      {
        q: 'Which census lists temporal, multimedia, deductive, mobile and spatial / GIS — five families?',
        options: [
          'The classic model census.',
          'The enhanced-model census.',
          'The levels census.',
          'The engine census.',
          'The architecture census.',
        ],
        answer: 1,
        explain:
          'Option 1 is right. Seat 1.4’s enhanced census counts exactly those 5 families — time-stamped facts, the blob ground, rules plus facts, field mobility, and regions with routes. Option 0 is the census next door. The classic model census has 4 families — relational, network, hierarchical, object-based — with relational the spine that the enhanced five extend. Option 2 counts levels, not families: external, conceptual, internal. Option 3 counts the engine’s 3 components — the storage manager, the query processor, the transaction manager. Option 4 counts deployment shapes — centralized, two-tier, three-tier — from the architecture census. Here is the quick exam tell. Five names that describe kinds of data are families. Names that describe where data lives are levels or tiers.',
      },
      {
        q: 'Which set names the storage manager’s four sub-components in our engine census?',
        options: [
          'The DML compiler, the query interpreter and the query optimizer.',
          'Concurrency control, recovery and the deadlock echo.',
          'The file manager, the buffer manager and the DDL interpreter.',
          'The external, conceptual and internal schemas.',
          'The file manager, the buffer manager, the authorization and integrity manager, and the DDL interpreter.',
        ],
        answer: 4,
        explain:
          'Option 4 is right. The storage manager’s census counts 4 — the file manager, the buffer manager, the authorization and integrity manager and the DDL interpreter — the 4 in the engine’s 4 / 3 / 3. Option 0 is the query processor’s census of 3, one band up from where the question points. Option 1 is the transaction manager’s 3 — concurrency control, recovery, the deadlock echo — where the OS book’s ch.4/5 stands behind us. Option 2 is the classic near-miss. It lists 3 of the 4 and silently drops the authorization and integrity manager, so it undercounts. Option 3 leaves the engine entirely — those are the three-schema ladder’s levels, which the engine serves but does not contain.',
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
            q: 'Recount the two-file roster cold. How many rows ride payroll.txt and benefits.txt? How many duplicated values does the firm carry? And what does the duplication census price at d = 2 and at d = 3?',
            solution: [
              'Take the roster as pinned. 6 employees: payroll.txt holds 6 rows of name, address and salary; benefits.txt holds 6 rows of name, address and plan.',
              'So, the record runs $6 + 6 = 12$ rows, and the address column rides both files. Each of the 6 addresses is stored twice — 6 duplicated values.',
              'Now price the census. At d = 2, one employee’s move touches 2 copies, and one missed copy makes the two files disagree — the inconsistency witness.',
              'Check d = 3 the same way. A third riding file would make every move touch 3 copies, with 2 fresh ways to miss and disagree.',
              'Hence redundancy, inconsistency and the update anomaly are all priced on the same d. And the database answer is the law: one fact stored once.',
            ],
            answer: '12 rows; 6 duplicated values; d = 2 → 2 copies per move; d = 3 → 3.',
          },
          {
            q: 'State the schema-versus-instance contract, one sentence per side. Then replay the instructor witness: how many columns, and how many rows at t1 and t2?',
            solution: [
              'Take the contract as pinned. The schema is the type — the declared design — and the instance is the set of values present at a given moment.',
              'So, the instructor schema is the 4-column design instructor(ID, name, dept_name, salary), fixed until the design itself changes.',
              'Now replay the snapshots. The instance holds 4 rows at t1 and 5 rows at t2, the difference being exactly one hire.',
              'Check the lesson. The instance moved — 4 rows became 5 — while the schema held unchanged.',
              'Hence the contract’s one-line rule. Data events move the instance. Design events move the schema, and they are rarer by design.',
            ],
            answer: 'Schema = the type; instance = the values at a moment; 4 columns; 4 rows then 5.',
          },
          {
            q: 'Name the three levels of the schema ladder, and both independences with their exact directions. Then say which independence is the everyday one, and why.',
            solution: [
              'Take the ladder as pinned. External — the views; conceptual — the logical whole; internal — the physical files.',
              'So, logical data independence means the conceptual level changes without breaking the external views.',
              'Now the second direction: physical data independence means the internal level changes without breaking the conceptual level.',
              'Check the direction census. Physical is the everyday one — a new index, a reorganized file — because storage is tuned constantly. Logical is the rarer event — a recombined relation — and the view layer absorbs it.',
              'Hence the ladder’s promise. Change lands on one band at a time, and whatever is written against a higher band survives what happens below it.',
            ],
          },
          {
            q: 'List the five enhanced families, with a one-phrase tell for each. Then say which census the relational spine belongs to instead.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS.',
              'So, the tells: temporal time-stamps facts; multimedia carries the blob ground; deductive stores rules plus facts and derives new ones; mobile follows field crews and intermittent links; spatial / GIS stores regions and routes.',
              'Now place the spine. The relational family belongs to the classic model census: relational, network, hierarchical, object-based — 4 families, with relational as the spine.',
              'Check the boundary. The enhanced five extend the spine — time-stamping, carrying, deriving, moving and placing what is still, at the core, tabular data.',
              'Hence a hospital’s time-stamped diagnosis and a map’s stored route both ride tables underneath. The family tells you what was added, never what was replaced.',
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A housing office keeps three files over the same 6 tenants: rent-rolls.txt, repairs.txt and notices.txt. The address column rides all three. Price the cousin: total rows, address values stored, copies touched by one move, and the redundant count.',
            solution: [
              'Take the cousin as the roster priced at d = 3: 3 files, each holding 6 rows — one row per tenant per file.',
              'So, the files together carry $6 \\times 3 = 18$ rows, and the address column rides all three. Each tenant’s address is stored 3 times — 18 stored address values.',
              'Now price a move. One tenant relocating must touch 3 copies of one address, and each missed copy leaves at least two files disagreeing.',
              'Check the redundancy. 18 stored values serve 6 facts, so $18 - 6 = 12$ of them are redundant copies.',
              'Hence the cousin scales the original exactly. The two-file roster priced d = 2 with 6 duplicated values; the three-file cousin prices d = 3 with 12. And the database answer is unchanged: one fact stored once.',
            ],
            answer: '18 rows; 18 stored addresses for 6 facts; one move → 3 copies; 12 redundant.',
            figures: [
              {
                caption: 'The three-file cousin: rent-rolls.txt, repairs.txt and notices.txt each carry 6 rows, with the address column riding all three — 18 stored address values for 6 facts — while the database panel on the right stores each address once, with nothing left to miss.',
                svg: db1RCousinPanelSvg(),
              },
            ],
          },
          {
            q: 'A club keeps member(ID, name, city, fee) — 4 columns. At t1 the instance holds 4 rows. One join later, at t2, it holds 5. For each event, say whether it moves the schema or the instance: (a) the join; (b) a fee correction rewriting one stored value; (c) adding a phone column; (d) a year passing with no data change.',
            solution: [
              'Take the contract. Schema = the type; instance = the values at a moment. The relation has 4 columns and runs 4 rows at t1, 5 at t2 — the same shape as the instructor witness.',
              'So, event (a), the join, inserts a tuple. The instance grows, 4 rows → 5, and the 4-column schema holds — an instance event.',
              'Now event (b). A fee correction rewrites one stored value — a new moment, new values — so the instance changes again and the schema does not.',
              'Check event (c). Adding a phone column changes the declared design — a schema event, the rarer kind, owned by the DDL side of the language census.',
              'And event (d). A year of no data change moves nothing. The schema holds, and the instance simply is whatever values are present, unchanged.',
              'Hence the cousin replays the seat’s rule exactly. Data moves the instance. Design moves the schema. And time alone moves nothing.',
            ],
          },
          {
            q: 'Five changes are proposed to a running database: (i) a new index; (ii) a reorganized file layout; (iii) one relation recombined into two; (iv) a new external view for the registrar’s office; (v) a column added to the conceptual schema. For each one, say which independence it exercises — physical, logical, both or neither — and in which direction.',
            solution: [
              'Take the direction census as pinned. Physical means the internal level changes while the conceptual holds. Logical means the conceptual changes while the external views hold.',
              'So, (i) the new index and (ii) the reorganized layout are internal-level storage work. Each exercises physical data independence, the everyday direction.',
              'Now (iii). Recombining one relation into two changes the conceptual schema, while the views above must survive — logical data independence, the rarer event, absorbed by the view layer.',
              'Check (iv). Defining a new view adds to the external level itself; no lower band changed, so it exercises neither independence — it is the layer that does the absorbing.',
              'And (v). Adding a column to the conceptual schema is another logical change — external views that name only their own columns survive it.',
              'Hence the drill’s pattern. Storage work rides physical independence. Design work rides logical independence. And view work is the shock absorber itself.',
            ],
          },
          {
            q: 'Match each job to its owning component or sub-component: (a) translating DML statements into low-level file-system commands; (b) choosing the lowest-cost evaluation plan; (c) keeping concurrent executions conflict-free; (d) fetching data from disk into main memory and deciding what to cache; (e) testing user authority and integrity constraints.',
            solution: [
              'Take the engine census: 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses 4 / 3 / 3.',
              'So, (a) belongs to the storage manager — the interface between the low-level data and the programs above it, with the file manager beneath the translation.',
              'Now (b). Choosing the lowest-cost plan is the query optimizer, one of the query processor’s 3, beside the DML compiler and the query interpreter.',
              'Check (c). Conflict-free concurrency is concurrency control, owned by the transaction manager, whose census runs 3 — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'And (d) with (e). The buffer manager fetches and caches pages from disk. The authorization and integrity manager tests authority and constraints. Both sit in the storage manager’s 4-part census.',
              'Hence every job lands in exactly one box of the 4 / 3 / 3, and no job is orphaned. The match is the census read upside down.',
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Suppose you missed this lesson’s quiz item on the inconsistency witness — seat 1.1’s ground — and the item on the enhanced census, seat 1.4’s ground. Using the unit’s dependency graph, plan a minimal restudy route: which seats to revisit, in what order, and what each hop recaps.',
            solution: [
              'Take the graph as the concept map’s chain plus its cross edges: 1.1 → 1.2 → 1.3 → 1.4 → 1.5, with 1.2 → 1.4 (families are schema languages) and 1.3 → 1.5 (the engine serves the levels).',
              'So, the first miss points at seat 1.1: the two-file roster — 12 rows, 6 duplicated values, d = 2. The witness you misread was the missed update that turns stored redundancy into disagreement.',
              'Now the second miss points at seat 1.4 — the 5-family enhanced census — but the cross edge says the fix begins earlier. The classic 4-family model census is seat 1.2’s vocabulary, and the enhanced families are defined as extensions of that spine.',
              'Check what the route can skip. Neither miss touches the ladder (1.3) or the engine (1.5), so this week needs neither — the hop from 1.2 to 1.4 is a vocabulary hop, not a levels hop.',
              'Hence the minimal route is 1.1 → 1.2 → 1.4 in dependency order. And each hop carries a bloodline: one fact stored once from 1.1 to 1.2, type versus value from 1.2 into the census talk at 1.4.',
            ],
            figures: [
              {
                caption: 'The unit dependency graph: the walked chain 1.1 → 1.2 → 1.3 → 1.4 → 1.5, plus the cross edges 1.2 → 1.4 and 1.3 → 1.5, with this run’s two missed seats marked in red and the restudy route 1.1 → 1.2 → 1.4 read straight off it.',
                svg: db1RDependencySvg(),
              },
            ],
          },
          {
            q: 'Design the database answer for the three-file housing cousin. State where each tenant’s address lives. Then count the address updates the office performs if all 6 tenants move within a year — first under the three files, then under your design.',
            solution: [
              'Take the law first: one fact stored once. A tenant’s address is one fact, so it lives in exactly one place — a tenants table the other files reference by name or identifier.',
              'So, under the files, each move must touch d = 3 copies. With 6 tenants moving, the office performs $6 \\times 3 = 18$ address updates, each one a fresh chance to miss.',
              'Now under the design. Each move touches exactly 1 stored fact, so the same year costs 6 updates — one per tenant, with no disagreement window at all.',
              'Check the arithmetic against the roster’s own census. The two-file original stored $6 \\times 2 = 12$ address values for 6 facts, and the cousin’s files store $6 \\times 3 = 18$ for the same 6. The difference is pure redundancy — copies that exist only to be missed.',
              'Hence the design cuts the update work by the factor d itself — from 18 touches to 6. And, better, it removes the failure mode: with one copy there is nothing left to miss.',
            ],
            answer: 'Files: 6 × 3 = 18 updates; design: 6 updates — one stored fact per tenant.',
          },
          {
            q: 'Name the enhanced family for each sketch. Then name the single engine census that serves all of them: (a) a hospital time-stamps every diagnosis with its validity interval; (b) a navigation service stores routes and regions; (c) a film archive stores posters and trailers; (d) a field-crew application syncs when a link appears; (e) a system derives new facts from stored rules.',
            solution: [
              'Take the enhanced census as pinned: temporal, multimedia, deductive, mobile, spatial / GIS — the 5 families that extend the relational spine.',
              'So, (a) is temporal — time-stamped facts; (b) is spatial / GIS — routes and regions; (c) is multimedia — the blob ground.',
              'Now (d) is mobile — field crews and intermittent links; (e) is deductive — rules plus facts deriving new facts.',
              'Check the second half of the question. Whichever family speaks at the conceptual level, the machinery below is the same census — the storage manager, the query processor, the transaction manager, 3 components with sub-censuses 4 / 3 / 3.',
              'Hence the census’s own lesson. Families are vocabulary; the engine is machinery. And the map’s edge 4 — the families ride the engine — is what makes one engine census enough for all five sketches.',
            ],
          },
          {
            q: 'The GATE Section 9 ledger names six subjects: the ER model, relational algebra, SQL, normalization, transactions, concurrency control. Map each subject to where Unit 1 touched it, and to where the book takes it deeper.',
            solution: [
              'Take the ledger line as the exam’s own map: ER model, relational algebra, SQL, normalization, transactions, concurrency control.',
              'So, the ER model entered as design vocabulary at the families node — conceptual-level talk about shapes. Relational algebra was named as the Mathematics shelf’s ground under Chapter 2.',
              'Now SQL appeared as the language census — the DDL that defines and the DML that manipulates — with Chapter 3 owning the full treatment.',
              'Check the remaining three. Normalization is the one-fact-stored-once law grown toward a design theory. Transactions and concurrency control entered as the transaction manager’s census — concurrency control, recovery, and the deadlock echo the OS book’s ch.4/5 owns.',
              'Hence Unit 1 is the opening rung. Every ledger line is named; none is climbed yet. And the first climb is the doorstep ahead — Chapter 2, the relational spine.',
            ],
          },
        ],
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Lesson 1.R export (orchestrator-written; the part files carry the blocks)
// ---------------------------------------------------------------------------

export const lesson1R: Lesson = {
  id: 'db-unit-1-completion-review',
  number: '1.R',
  title: 'Unit 1 Completion Review',
  concepts: [
    'the unit census: five seats, five engines',
    'the concept map: the file problem to the contract to the levels to the families to the engine',
    'the bloodlines: one fact stored once, type vs value, insulation',
    'the week plan: one seat per day, the map redrawn, the doorstep',
    'the doorstep: chapter 2, the relational model',
  ],
  objectives: [
    'recite the unit census seat by seat',
    'walk the concept map edge by edge',
    'recall the three bloodlines',
    'price the cousins cold across all five seats',
    'state the chapter 2 doorstep',
  ],
  prerequisites: [
    'db-why-files-stop-being-enough',
    'db-schemas-instances-data-models',
    'db-three-schema-data-independence',
    'db-enhanced-model-census',
    'db-engine-census',
  ],
  sources: [
    'cs-db-sks7e-ch1',
    'cs-db-gate-s9',
  ],
  blocks: [...blocks1Ra, ...blocks1Rb, ...blocks1Rc],
}
