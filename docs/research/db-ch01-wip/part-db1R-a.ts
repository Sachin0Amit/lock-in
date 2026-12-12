import type { Block } from '../../../src/data/library/types'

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
    text: 'The Unit Census: Five Seats, Five Engines',
  },
  {
    kind: 'para',
    text: 'This lesson is the completion review of Unit 1 — the opening chapter of this book, The Database Idea, and with it the opening chapter of the Database Management Systems shelf. The unit ran five content seats and closes with this review, the five-plus-review shape the shelf inherited from its predecessors: seat 1.1 priced the file problem on our own two-file payroll, seat 1.2 set the schema-versus-instance contract, seat 1.3 walked the three-schema architecture and its two independences, seat 1.4 took the census of the data-model families, and seat 1.5 mapped the engine that serves them all. A completion review has a different job from a content seat: it introduces nothing new, and every number printed below was already pinned in its own seat. Use it in three passes — first a census, recalled from memory before you read a line; then the concept map, walked edge by edge so the five seats become one structure; then the bloodlines, the three laws that will run through every chapter of the book. After the three passes comes the self-test ladder, and then the doorstep to Chapter 2.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.1 cold: the two-file roster. A firm of 6 employees kept payroll.txt — 6 rows of name, address and salary — and benefits.txt — 6 rows of name, address and plan — so the firm’s whole record ran 12 rows across two files, and the address column rode both: 6 duplicated values, the redundancy the census priced. The anomaly walk priced what the riding costs: an employee moves, the update must touch 2 copies of one address, and one missed copy leaves the two files disagreeing — stored redundancy become live inconsistency. The duplication census generalizes the price on d — at d = 2 an update touches 2 copies, at d = 3 it touches 3 — and the file-problem census completes the charge sheet: redundancy, inconsistency, isolation, with the atomicity, security and integrity echo named honestly as work a full database answer still owes.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.2: the contract. A schema is the type — the declared design of the data; an instance is the set of values present at a given moment; that single split is the contract, and everything later in the book hangs from it. Our witness was the instructor relation, instructor(ID, name, dept_name, salary), a 4-column design: at time t1 its instance held 4 rows, and after one hire, at time t2, it held 5 — the instance changed while the schema held. The same seat took the model census — 4 classic families: relational, the spine; network and hierarchical, the ancestors; object-based — and fixed the three words of the relational vocabulary that Chapter 2 will spend a chapter earning: relations are tables, attributes are columns, tuples are rows.',
  },
  {
    kind: 'para',
    text: 'Recall seats 1.3 and 1.4 together, because the ladder and the census answer the same question — how shall the data be described? The ladder’s three levels are external (the views), conceptual (the logical whole) and internal (the physical files), and its two independences are precise: logical data independence means the conceptual level can change without breaking the external views, physical data independence means the internal level can change without breaking the conceptual, and the direction census adds that physical is the everyday one — a new index, a reorganized file — while logical is the rarer event, a recombined relation, absorbed by the view layer. The language census named the two voices: a DDL to define and a DML to manipulate, their union SQL, which is Chapter 3’s subject. Seat 1.4 then took the family census beyond the classic four: the enhanced census counts 5 families — temporal, which time-stamps facts; multimedia, the blob ground; deductive, rules plus facts; mobile; spatial / GIS — and declared the arcs beyond the spine as cross-references: the distributed echo to Distributed Systems, the XML and internet arc to Big Data Engineering, the post-relational scale-out to Big Data.',
  },
  {
    kind: 'para',
    text: 'Recall seat 1.5: the engine census. A database-management system is machinery as well as idea, and the census counts 3 components — the storage manager, the query processor, the transaction manager — with sub-censuses running 4 / 3 / 3: the storage manager’s four (the file manager, the buffer manager, the authorization and integrity manager, the DDL interpreter), the query processor’s three (the DML compiler, the query interpreter, the query optimizer), and the transaction manager’s three (concurrency control, recovery, and the deadlock echo, where the Operating Systems book’s ch.4/5 stands behind us while its ch.7 file systems stand beneath the storage manager). The seat closed with the architecture census — centralized, client/server two-tier, client/server three-tier with the web-tier arc — and the history echo: the ancestors named, the relational turn, and the NoSQL eventual-consistency line.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The census recalled — one chain, five engines',
    steps: [
      'Take the unit as a single chain of witnesses rather than five separate lessons: the roster, the contract, the ladder, the census, the engine.',
      'So, restate each pinned count in one line each: 6 employees and 12 rows with 6 duplicated values; a 4-column instructor relation whose instance runs 4 rows then 5; 3 levels with 2 independences; 4 classic families plus 5 enhanced ones; and 3 engine components with sub-censuses 4 / 3 / 3.',
      'Now check that each count still carries its witness: the 12 rows exist to price the missed update; the 4-then-5 instance exists to show the schema holding while values move; the two independences exist to keep change local; the families exist to give the conceptual level a vocabulary; the engine exists to serve all of it.',
      'Check, again, that you can produce each line without looking — recall, not recognition, is the standard a completion review demands.',
      'Hence the census is the unit compressed to its skeleton: if any line will not come, that seat is your first day in the week plan below.',
    ],
    answer: 'Five engines, one skeleton: 12 rows · 4 columns and 4 → 5 · 3 levels and 2 independences · 4 + 5 families · 3 components in 4 / 3 / 3.',
  },
  {
    kind: 'table',
    caption: 'The unit census at a glance',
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
    title: 'A review is a census first',
    text: 'The seats earned their numbers one at a time; a review earns them again by producing them cold. Recite the five census lines before you reread a single paragraph — 12 rows and 6 duplicated values; 4 columns with a 4-then-5 instance; 3 levels and 2 independences; 4 plus 5 families; 3 components in 4 / 3 / 3. Whatever line will not come is not lost — it is simply the seat your week plan starts with.',
  },
  {
    kind: 'heading',
    text: 'The Concept Map: Walked Edge by Edge',
  },
  {
    kind: 'para',
    text: 'A census is a list; a map is a structure. The unit’s five seats are not neighbors by accident — each one answers a question the previous seat forced into the open — and the concept graph draws those answers as edges. Read left to right, the map runs the file problem into the contract, the contract into the levels, the levels into the families, and the families into the engine; read right to left, it explains why the engine is shaped the way it is by walking home to the problem it was built to solve. The figure below is the whole unit on one plate: five nodes for the five seats, four named edges between them, and the three bloodlines banded beneath — the laws that ride the edges rather than sit in the nodes. Walk each edge by name, because the edge names — not the node names — are what the exam and the later chapters will actually ask you to produce.',
  },
  {
    kind: 'figure',
    caption: 'The Unit 1 concept map, walked left to right: the file problem, the contract, the levels, the families and the engine — five seats joined by four named edges, with the three bloodlines riding underneath.',
    svg: db1RConceptMapSvg(),
  },
  {
    kind: 'para',
    text: 'Walk edges 1 and 2. Edge 1, the anomaly forces the contract: the roster priced a real cost — with the address riding d files, every move touches d copies, and one missed copy turns stored redundancy into live disagreement — and that price forces a question flat files cannot answer: where is each fact supposed to live? The answer, one fact stored once, is a declaration before it is a storage trick: to store a fact once and let many programs share it, the shape of the fact must be declared apart from its current values — that declaration is the schema, and the values it currently holds are the instance. Edge 2, the contract needs insulation: a declared schema would be fragile if every program could reach past it to the raw files, with every tuning change below and every new program above rewriting the contract by hand. The three-schema ladder insulates it instead — external views on the conceptual whole, the conceptual whole on the internal files — and the two independences make the insulation exact: physical absorbs the internal into the conceptual, logical absorbs the conceptual into the external views.',
  },
  {
    kind: 'para',
    text: 'Walk edges 3 and 4. Edge 3, the levels describe data in families: the conceptual level must speak some vocabulary — to say what a fact is, what shape it takes and how facts relate, you need a data model — and the census supplies the classic four with relational as the spine, extended by the enhanced five that time-stamp, carry, derive, move and place data. The edge runs where it runs for a reason: a family is chosen and spoken at the conceptual level, which is why it depends on the contract’s vocabulary rather than on the machinery’s tolerances. Edge 4, the families ride the engine: a database that speaks the relational family — or any enhanced cousin of it — still has to store bytes, answer queries and survive failures, and that is machinery, not vocabulary. The engine census counts that machinery — 3 components with sub-censuses 4 / 3 / 3 — and the edge closes the map by noting that the engine serves whichever family is declared; the vocabulary changes, the machinery does not.',
  },
  {
    kind: 'para',
    text: 'Now walk the map backward, because that is the direction the engine chapters will run. Why does the storage manager keep a buffer manager? Because the internal level must change — files reorganized, indexes added — without the conceptual level noticing: insulation, edge 2’s law, implemented as machinery. Why does the query processor need an optimizer? Because programs are written against the conceptual level and must be translated down to the internal one, whatever family is spoken: edges 3 and 4, implemented. And why does any of it exist at all? Because 12 rows over 6 people once disagreed about where someone lives: edge 1, priced at d = 2, never forgiven. The map is the unit compressed to its shape — and the three bloodlines, previewed in the band beneath the figure, are what the next section makes explicit.',
  },
  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'Edge 1 — the anomaly forces the contract: a d-priced disagreement demands one fact stored once, which demands a declared shape.',
      'Edge 2 — the contract needs insulation: three levels and two independences keep change local to one band.',
      'Edge 3 — the levels describe data in families: the conceptual level speaks a data model, 4 classic families extended by 5 enhanced ones.',
      'Edge 4 — the families ride the engine: 3 components with sub-censuses 4 / 3 / 3 serve whichever family is declared.',
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The map is the book’s spine',
    text: 'Hold this map and no later chapter is an island. Chapter 2 climbs the families node and earns the relational spine; Chapter 3 hands the language census its full subject in SQL; the design chapters grow the contract node; and the engine chapters walk edge 4 one component at a time. When a chapter ever feels isolated, find its node on this map and name the edge that brought you there — the map is the answer to the question an examiner asks first: what is a database system, and why is it built this way?',
  },
]
