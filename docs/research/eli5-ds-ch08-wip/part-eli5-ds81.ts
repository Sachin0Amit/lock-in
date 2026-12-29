import type { Lesson } from '../../src/data/library/types'
/* Seat 8.1 — “The Graph Idea and Its Vocabulary”. Part A: the FOUR builders
   — ds81NetworkSvg() (the monsoon maintenance map drawn as the graph itself:
   the 8 stations as labelled vertices, the 11 tracks as edges, the ring of
   five highlighted blue, the Ekveera–Fagane hop and the under-band arc
   fixing the map’s two drawing conventions), ds81HandshakeSvg() (the degree
   census bar plate: one chip per track-sighting, each labelled with the
   neighbour at the track’s other end, the running total 3, 5, 8, 11, 14,
   17, 20, 22 — the handshake 22 = 2 × 11), ds81CycleRingSvg() (solution —
   the ring of five drawn alone as a pentagon, walk-numbered 1 through 5)
   and ds81ComponentSvg() (solution — the union census ledger beside the
   map: the 7 merging tracks emerald, the 4 refused dashed amber, the
   component count falling 8 to 1) — plus the FIRST third of the lesson:
   the chapter door, the network arrives (A01), the track register, and the
   vocabulary census opened (A03) through the eight words on one plate. */

/* ------------------------------------------------------------------ */
/* THE MAINTENANCE MAP — the chapter’s standing drawing. The eight     */
/* stations sit in the canonical layout the whole chapter reuses:      */
/* Ambavane at the top; Bhorgiri, Cheladi, Fagane across the middle;  */
/* Dhamane, Ekveera, Hadshi, Ghodegoan along the bottom band. Five     */
/* blue edges draw the ring of five — Ambavane → Cheladi → Hadshi →   */
/* Ghodegoan → Fagane → Ambavane. The grey six are the rest of the    */
/* register. Two drawing conventions are fixed here once: the hop     */
/* (Ekveera–Fagane over Cheladi–Hadshi — a crossing, never a          */
/* junction) and the under-band arc (Dhamane–Ghodegoan beneath the    */
/* band, joining its two ends and no one between). Every value        */
/* pinned (A01, A04).                                                 */
/* ------------------------------------------------------------------ */
function ds81NetworkSvg(): string {
  const W = 1000
  const H = 680
  const R = 21

  const st = [
    { id: 'A', n: 'Ambavane', x: 500, y: 140, ring: true, lx: 500, ly: 108, an: 'middle' },
    { id: 'B', n: 'Bhorgiri', x: 255, y: 280, ring: false, lx: 222, ly: 285, an: 'end' },
    { id: 'C', n: 'Cheladi', x: 500, y: 280, ring: true, lx: 476, ly: 284, an: 'end' },
    { id: 'D', n: 'Dhamane', x: 245, y: 420, ring: false, lx: 215, ly: 424, an: 'end' },
    { id: 'E', n: 'Ekveera', x: 395, y: 420, ring: false, lx: 395, ly: 456, an: 'middle' },
    { id: 'F', n: 'Fagane', x: 745, y: 280, ring: true, lx: 775, ly: 284, an: 'start' },
    { id: 'G', n: 'Ghodegoan', x: 715, y: 420, ring: true, lx: 748, ly: 424, an: 'start' },
    { id: 'H', n: 'Hadshi', x: 555, y: 420, ring: true, lx: 555, ly: 456, an: 'middle' },
  ]
  const by: Record<string, (typeof st)[0]> = {}
  st.forEach((s) => {
    by[s.id] = s
  })

  const link = (a: string, b: string, w: number, c: string): string => {
    const p = by[a]
    const q = by[b]
    const dx = q.x - p.x
    const dy = q.y - p.y
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    return (
      '<line x1="' + (p.x + ux * R).toFixed(1) + '" y1="' + (p.y + uy * R).toFixed(1) +
      '" x2="' + (q.x - ux * R).toFixed(1) + '" y2="' + (q.y - uy * R).toFixed(1) +
      '" stroke="' + c + '" stroke-width="' + w + '"/>'
    )
  }

  /* the under-band arc: Dhamane–Ghodegoan, drawn around the band because
     Ekveera and Hadshi stand between its two ends — the track joins its
     two ends and nobody else */
  const arcDG = (() => {
    const d = by['D']
    const g = by['G']
    const cX = (d.x + g.x) / 2
    const cY = 590
    const l1 = Math.sqrt((cX - d.x) * (cX - d.x) + (cY - d.y) * (cY - d.y))
    const l2 = Math.sqrt((cX - g.x) * (cX - g.x) + (cY - g.y) * (cY - g.y))
    return (
      '<path d="M ' + (d.x + ((cX - d.x) / l1) * (R + 2)).toFixed(1) + ' ' + (d.y + ((cY - d.y) / l1) * (R + 2)).toFixed(1) +
      ' Q ' + cX + ' ' + cY + ' ' + (g.x + ((cX - g.x) / l2) * (R + 2)).toFixed(1) + ' ' + (g.y + ((cY - g.y) / l2) * (R + 2)).toFixed(1) +
      '" fill="none" stroke="#94a3b8" stroke-width="1.4"/>'
    )
  })()

  /* the flyover: Ekveera–Fagane crosses Cheladi–Hadshi in the drawing —
     a crossing of ink, never a junction; the hop marks the pass-over and
     the amber marker with its leader labels the convention */
  const hopEF = (() => {
    const p = by['E']
    const q = by['F']
    const c = by['C']
    const h = by['H']
    const d1x = q.x - p.x
    const d1y = q.y - p.y
    const d2x = h.x - c.x
    const d2y = h.y - c.y
    const den = d1x * d2y - d1y * d2x
    const t = ((c.x - p.x) * d2y - (c.y - p.y) * d2x) / den
    const cx = p.x + d1x * t
    const cy = p.y + d1y * t
    const L = Math.sqrt(d1x * d1x + d1y * d1y)
    const ux = d1x / L
    const uy = d1y / L
    return (
      '<path d="M ' + (p.x + ux * R).toFixed(1) + ' ' + (p.y + uy * R).toFixed(1) +
      ' L ' + (cx - ux * 13).toFixed(1) + ' ' + (cy - uy * 13).toFixed(1) +
      ' A 13 13 0 0 1 ' + (cx + ux * 13).toFixed(1) + ' ' + (cy + uy * 13).toFixed(1) +
      ' L ' + (q.x - ux * R).toFixed(1) + ' ' + (q.y - uy * R).toFixed(1) +
      '" fill="none" stroke="#94a3b8" stroke-width="1.4"/>' +
      '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>' +
      '<line x1="520" y1="382" x2="520" y2="474" stroke="#d97706" stroke-width="1" stroke-dasharray="4 4"/>' +
      '<text x="520" y="492" text-anchor="middle" font-size="12" fill="#d97706">a crossing — never a junction</text>'
    )
  })()

  const edges =
    link('A', 'B', 1.4, '#94a3b8') +
    link('B', 'D', 1.4, '#94a3b8') +
    link('C', 'E', 1.4, '#94a3b8') +
    link('D', 'E', 1.4, '#94a3b8') +
    arcDG +
    hopEF +
    link('A', 'C', 2, '#2563eb') +
    link('C', 'H', 2, '#2563eb') +
    link('H', 'G', 2, '#2563eb') +
    link('G', 'F', 2, '#2563eb') +
    link('F', 'A', 2, '#2563eb')

  /* the ring’s name, sitting inside the pentagon the five blue tracks
     close — pill width computed from its label */
  const ringLabel = (() => {
    const label = 'the ring of five'
    const w = label.length * 6.8 + 20
    return (
      '<rect x="' + (580 - w / 2).toFixed(1) + '" y="237" width="' + w.toFixed(1) + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="580" y="255" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  })()

  const arcNote =
    '<text x="480" y="545" text-anchor="middle" font-size="12" fill="#64748b">the under-band arc — Dhamane to Ghodegoan, joining its two ends and no station between</text>'

  let nodes = ''
  st.forEach((s) => {
    nodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#e2e8f0" stroke="' + (s.ring ? '#2563eb' : '#334155') + '" stroke-width="' + (s.ring ? 2 : 1.5) + '"/>' +
      '<text x="' + s.lx + '" y="' + s.ly + '" text-anchor="' + s.an + '" font-size="12.5" font-weight="700" fill="#1e293b">' + s.n + '</text>'
  })

  const strip =
    '<rect x="16" y="576" width="968" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="600" font-size="13" font-weight="700" fill="#1e293b">THE MONSOON MAINTENANCE MAP — 8 stations · 11 tracks · the whole network one component</text>' +
    '<text x="32" y="622" font-size="12" fill="#334155">the blue tracks draw the ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — the walk the tree forbids</text>' +
    '<text x="32" y="644" font-size="12" fill="#334155">the drawing’s convention: where tracks cross it is a crossing, never a junction — no station sits at a crossing; the arc joins its two ends only</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The Amba Valley monsoon maintenance map drawn as a graph: eight labelled station nodes — Ambavane at the top, Bhorgiri, Cheladi and Fagane across the middle, Dhamane, Ekveera, Hadshi and Ghodegoan along the bottom — joined by eleven track edges, five of them blue, drawing the ring Ambavane to Cheladi to Hadshi to Ghodegoan to Fagane and back to Ambavane. The Ekveera to Fagane track hops over the Cheladi to Hadshi track at a marked crossing, and the Dhamane to Ghodegoan track runs as an arc beneath the bottom band. The census strip names 8 stations, 11 tracks and one component." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The monsoon maintenance map — the drawing IS the data</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eight stations as vertices, eleven tracks as edges — the whole graph on one sheet: the ring of five drawn blue, the other six tracks grey.</text>' +
    edges +
    nodes +
    ringLabel +
    arcNote +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE HANDSHAKE PLATE — the degree census as chips: each station’s    */
/* row carries one chip per incident track, labelled with the         */
/* neighbour at the track’s other end (A Ambavane · B Bhorgiri ·      */
/* C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan ·        */
/* H Hadshi), so every track appears exactly twice on the plate —     */
/* once at each end. The running total climbs 3, 5, 8, 11, 14, 17,     */
/* 20, 22; the right panel draws the counting argument (one track,    */
/* two sightings) and the strip states the law: Σ deg(v) = 2E,       */
/* 22 = 2 × 11, six odd-degree stations — an even count (A02).        */
/* ------------------------------------------------------------------ */
function ds81HandshakeSvg(): string {
  const W = 1000
  const H = 520

  const rows: { n: string; chips: string[] }[] = [
    { n: 'Ambavane', chips: ['B', 'C', 'F'] },
    { n: 'Bhorgiri', chips: ['A', 'D'] },
    { n: 'Cheladi', chips: ['A', 'E', 'H'] },
    { n: 'Dhamane', chips: ['B', 'E', 'G'] },
    { n: 'Ekveera', chips: ['C', 'D', 'F'] },
    { n: 'Fagane', chips: ['A', 'E', 'G'] },
    { n: 'Ghodegoan', chips: ['D', 'F', 'H'] },
    { n: 'Hadshi', chips: ['C', 'G'] },
  ]

  const chipX = (i: number) => 170 + i * 42
  let total = 0
  let plate = ''
  rows.forEach((r, k) => {
    const top = 92 + k * 42
    const base = top + 18.5
    total += r.chips.length
    plate +=
      '<text x="152" y="' + base + '" text-anchor="end" font-size="12.5" font-weight="700" fill="#1e293b">' + r.n + '</text>'
    r.chips.forEach((c, i) => {
      plate +=
        '<rect x="' + chipX(i) + '" y="' + top + '" width="34" height="28" rx="5" fill="#2563eb"/>' +
        '<text x="' + (chipX(i) + 17) + '" y="' + base + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + c + '</text>'
    })
    plate +=
      '<rect x="310" y="' + top + '" width="30" height="28" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="325" y="' + base + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + r.chips.length + '</text>' +
      '<text x="356" y="' + base + '" font-size="12" font-weight="' + (k === rows.length - 1 ? '700' : '400') + '" fill="' + (k === rows.length - 1 ? '#1e293b' : '#64748b') + '">→ ' + total + '</text>'
  })

  const head =
    '<text x="152" y="78" text-anchor="end" font-size="12" fill="#64748b">station</text>' +
    '<text x="170" y="78" font-size="12" fill="#64748b">the tracks it touches — each chip one sighting, labelled with its neighbour</text>' +
    '<text x="325" y="78" text-anchor="middle" font-size="12" fill="#64748b">deg</text>' +
    '<text x="356" y="78" font-size="12" fill="#64748b">total</text>' +
    '<line x1="416" y1="88" x2="416" y2="414" stroke="#e2e8f0" stroke-width="1"/>'

  /* the counting argument: one track, two sightings */
  const panel =
    '<text x="446" y="106" font-size="13" font-weight="700" fill="#1e293b">one track, two ends — the counting argument</text>' +
    '<text x="708" y="170" text-anchor="middle" font-size="12" fill="#64748b">the track Ambavane–Bhorgiri</text>' +
    '<line x1="580" y1="185" x2="836" y2="185" stroke="#94a3b8" stroke-width="1.6"/>' +
    '<circle cx="560" cy="185" r="20" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="560" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Ambavane</text>' +
    '<circle cx="856" cy="185" r="20" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>' +
    '<text x="856" y="229" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Bhorgiri</text>' +
    '<line x1="560" y1="209" x2="560" y2="242" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>' +
    '<line x1="856" y1="209" x2="856" y2="242" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>' +
    '<rect x="543" y="246" width="34" height="28" rx="5" fill="#2563eb"/>' +
    '<text x="560" y="264.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">B</text>' +
    '<rect x="839" y="246" width="34" height="28" rx="5" fill="#2563eb"/>' +
    '<text x="856" y="264.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">A</text>' +
    '<text x="708" y="266" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2 sightings · 1 track</text>' +
    '<text x="560" y="292" text-anchor="middle" font-size="12" fill="#334155">one sighting in Ambavane’s row</text>' +
    '<text x="856" y="292" text-anchor="middle" font-size="12" fill="#334155">one in Bhorgiri’s</text>' +
    '<text x="446" y="330" font-size="12" fill="#334155">each of the 11 tracks is sighted exactly twice on the left plate — once at each of its ends</text>' +
    '<text x="446" y="354" font-size="12" fill="#334155">so the census sums to 2 × 11 = 22 — and read backwards, E = 22 / 2 = 11 tracks</text>' +
    '<text x="446" y="378" font-size="12" fill="#334155">six stations carry odd degree — an even count, as the handshake demands</text>'

  const strip =
    '<rect x="16" y="436" width="968" height="72" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="460" font-size="13" font-weight="700" fill="#1e293b">THE HANDSHAKE — Σ deg(v) = 2E: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11</text>' +
    '<text x="32" y="482" font-size="12" fill="#334155">every track counted at both its ends — the census is twice the register, whatever the map’s shape</text>' +
    '<text x="32" y="500" font-size="12" fill="#64748b">six stations of odd degree — Ambavane, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan — an even count, as the lemma demands</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The degree census drawn as a chip plate: eight station rows — Ambavane three chips, Bhorgiri two, Cheladi three, Dhamane three, Ekveera three, Fagane three, Ghodegoan three and Hadshi two — each chip labelled with the neighbour at the track’s other end, with the running total climbing 3, 5, 8, 11, 14, 17, 20 and 22. A right panel draws one track between Ambavane and Bhorgiri lighting one chip at each end, and the strip sums the census: 22 equals 2 times 11, every track counted at both its ends, with six stations of odd degree — an even count." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The degree census — the handshake plate</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Every chip is one track-sighting at one station; the running total climbs 3, 5, 8, 11, 14, 17, 20, 22 — twice the register.</text>' +
    head +
    plate +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE RING OF FIVE (solution figure) — the cycle witness drawn       */
/* alone: a pentagon of Ambavane, Cheladi, Hadshi, Ghodegoan and      */
/* Fagane, the five tracks numbered 1–5 in walk order with            */
/* direction arrows, the walk closing Ambavane → Cheladi → Hadshi →   */
/* Ghodegoan → Fagane → Ambavane. The strip states the tree honesty:  */
/* five stations in a tree would carry n − 1 = 4 tracks — the ring’s   */
/* fifth closes the loop; on the full map the surplus is 11 − 7 = 4   */
/* (A04, A03).                                                        */
/* ------------------------------------------------------------------ */
function ds81CycleRingSvg(): string {
  const W = 1000
  const H = 470
  const cx = 500
  const cy = 235
  const R = 150
  const rad = (d: number) => (d * Math.PI) / 180

  /* clockwise from the top: Ambavane 90°, Cheladi 18°, Hadshi −54°,
     Ghodegoan −126°, Fagane 162° */
  const P = [
    { n: 'Ambavane', d: 90 },
    { n: 'Cheladi', d: 18 },
    { n: 'Hadshi', d: -54 },
    { n: 'Ghodegoan', d: -126 },
    { n: 'Fagane', d: 162 },
  ].map((v) => ({
    n: v.n,
    x: cx + R * Math.cos(rad(v.d)),
    y: cy - R * Math.sin(rad(v.d)),
    ux: Math.cos(rad(v.d)),
    uy: -Math.sin(rad(v.d)),
  }))
  const RN = 20

  let edges = ''
  let arrows = ''
  let chips = ''
  for (let i = 0; i < 5; i++) {
    const p = P[i]
    const q = P[(i + 1) % 5]
    const dx = q.x - p.x
    const dy = q.y - p.y
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    edges +=
      '<line x1="' + (p.x + ux * RN).toFixed(1) + '" y1="' + (p.y + uy * RN).toFixed(1) +
      '" x2="' + (q.x - ux * RN).toFixed(1) + '" y2="' + (q.y - uy * RN).toFixed(1) +
      '" stroke="#2563eb" stroke-width="2"/>'
    /* the direction arrow at 55% along the walk */
    const mx = p.x + dx * 0.55
    const my = p.y + dy * 0.55
    const px = -uy
    const py = ux
    arrows +=
      '<polygon points="' + (mx + ux * 7).toFixed(1) + ',' + (my + uy * 7).toFixed(1) + ' ' +
      (mx - ux * 5 + px * 4.5).toFixed(1) + ',' + (my - uy * 5 + py * 4.5).toFixed(1) + ' ' +
      (mx - ux * 5 - px * 4.5).toFixed(1) + ',' + (my - uy * 5 - py * 4.5).toFixed(1) + '" fill="#2563eb"/>'
    /* the walk-number chip at 30% along, offset outward from the centre */
    const tx = p.x + dx * 0.3
    const ty = p.y + dy * 0.3
    let qx = -uy
    let qy = ux
    if (qx * (tx - cx) + qy * (ty - cy) < 0) {
      qx = -qx
      qy = -qy
    }
    chips +=
      '<circle cx="' + (tx + qx * 17).toFixed(1) + '" cy="' + (ty + qy * 17).toFixed(1) + '" r="11" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="' + (tx + qx * 17).toFixed(1) + '" y="' + (ty + qy * 17 + 4.2).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'
  }

  let nodes = ''
  P.forEach((p) => {
    nodes +=
      '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + RN + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="' + (p.x + p.ux * 46).toFixed(1) + '" y="' + (p.y + p.uy * 46 + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + p.n + '</text>'
  })

  const centre = (() => {
    const label = 'the ring of five'
    const w = label.length * 6.8 + 20
    return (
      '<rect x="' + (cx - w / 2).toFixed(1) + '" y="222" width="' + w.toFixed(1) + '" height="26" rx="13" fill="#2563eb"/>' +
      '<text x="' + cx + '" y="240" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>' +
      '<text x="' + cx + '" y="268" text-anchor="middle" font-size="12.5" fill="#334155">five tracks · five stations · one closed loop</text>'
    )
  })()

  const strip =
    '<rect x="16" y="410" width="968" height="52" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="432" font-size="13" font-weight="700" fill="#1e293b">THE CYCLE WITNESS — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop</text>' +
    '<text x="32" y="452" font-size="12" fill="#334155">the walk the tree forbids: five stations in a tree would carry n − 1 = 4 tracks — the ring’s fifth closes it; on the full map the surplus is 11 − 7 = 4</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cycle witness: five station nodes arranged as a ring — Ambavane at the top, Cheladi at the upper right, Hadshi at the lower right, Ghodegoan at the lower left and Fagane at the upper left — joined by five blue tracks numbered one to five in walk order: Ambavane to Cheladi, Cheladi to Hadshi, Hadshi to Ghodegoan, Ghodegoan to Fagane, and Fagane back to Ambavane, closing the loop. The strip names the walk the tree forbids: five stations in a tree would carry four tracks, and the ring’s fifth track closes it; on the full map the surplus over the tree law is eleven minus seven, which is four." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The ring of five — the cycle witness</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Five stations, five tracks, one closed loop — the walk chapter 5’s tree law forbids: no station repeats, and the last track returns home.</text>' +
    edges +
    arrows +
    nodes +
    chips +
    centre +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COMPONENT CENSUS (solution figure) — the union census on one    */
/* plate: the ledger of all 11 tracks in register order (verdict     */
/* MERGE emerald / REFUSED amber, the component count falling 8, 7,   */
/* 6, 5, 4, 3, 2, 2, 1, 1, 1, 1) beside the map drawn with the 7      */
/* merging tracks emerald and the 4 refused dashed amber — the whole  */
/* network one component, a spanning tree inside the map. The hop    */
/* and the arc follow the conventions of the standing map (A05).      */
/* ------------------------------------------------------------------ */
function ds81ComponentSvg(): string {
  const W = 1080
  const H = 520

  const census: { no: string; track: string; merge: boolean; after: number }[] = [
    { no: '1', track: 'Ambavane–Bhorgiri', merge: true, after: 7 },
    { no: '2', track: 'Ambavane–Cheladi', merge: true, after: 6 },
    { no: '3', track: 'Ambavane–Fagane', merge: true, after: 5 },
    { no: '4', track: 'Bhorgiri–Dhamane', merge: true, after: 4 },
    { no: '5', track: 'Cheladi–Ekveera', merge: true, after: 3 },
    { no: '6', track: 'Cheladi–Hadshi', merge: true, after: 2 },
    { no: '7', track: 'Dhamane–Ekveera', merge: false, after: 2 },
    { no: '8', track: 'Dhamane–Ghodegoan', merge: true, after: 1 },
    { no: '9', track: 'Ekveera–Fagane', merge: false, after: 1 },
    { no: '10', track: 'Fagane–Ghodegoan', merge: false, after: 1 },
    { no: '11', track: 'Hadshi–Ghodegoan', merge: false, after: 1 },
  ]

  let ledger =
    '<text x="40" y="84" font-size="13" font-weight="700" fill="#1e293b">the union census — the 11 tracks in register order</text>' +
    '<text x="40" y="104" font-size="12" fill="#64748b">#</text>' +
    '<text x="62" y="104" font-size="12" fill="#64748b">the track</text>' +
    '<text x="286" y="104" text-anchor="middle" font-size="12" fill="#64748b">verdict</text>' +
    '<text x="340" y="104" font-size="12" fill="#64748b">components left</text>'
  census.forEach((r, k) => {
    const top = 112 + k * 28
    const base = top + 15.5
    ledger +=
      '<text x="40" y="' + base + '" font-size="12" fill="#64748b">' + r.no + '</text>' +
      '<text x="62" y="' + base + '" font-size="12" fill="#1e293b">' + r.track + '</text>' +
      '<rect x="246" y="' + (top + 1) + '" width="80" height="20" rx="10" fill="' + (r.merge ? '#059669' : '#d97706') + '"/>' +
      '<text x="286" y="' + (base + 0.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + (r.merge ? 'MERGE' : 'REFUSED') + '</text>' +
      '<text x="340" y="' + base + '" font-size="12" fill="#334155">→ ' + r.after + '</text>'
  })

  /* the map after the census, in the chapter’s standing layout */
  const R = 17
  const st = [
    { id: 'A', n: 'Ambavane', x: 785, y: 100, lx: 785, ly: 66, an: 'middle' },
    { id: 'B', n: 'Bhorgiri', x: 570, y: 230, lx: 544, ly: 234, an: 'end' },
    { id: 'C', n: 'Cheladi', x: 785, y: 230, lx: 806, ly: 234, an: 'start' },
    { id: 'D', n: 'Dhamane', x: 561, y: 360, lx: 535, ly: 364, an: 'end' },
    { id: 'E', n: 'Ekveera', x: 693, y: 360, lx: 693, ly: 394, an: 'middle' },
    { id: 'F', n: 'Fagane', x: 1010, y: 230, lx: 1031, ly: 234, an: 'start' },
    { id: 'G', n: 'Ghodegoan', x: 974, y: 360, lx: 996, ly: 364, an: 'start' },
    { id: 'H', n: 'Hadshi', x: 833, y: 360, lx: 833, ly: 394, an: 'middle' },
  ]
  const by: Record<string, (typeof st)[0]> = {}
  st.forEach((s) => {
    by[s.id] = s
  })
  const link = (a: string, b: string, w: number, c: string, dash: boolean): string => {
    const p = by[a]
    const q = by[b]
    const dx = q.x - p.x
    const dy = q.y - p.y
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    return (
      '<line x1="' + (p.x + ux * R).toFixed(1) + '" y1="' + (p.y + uy * R).toFixed(1) +
      '" x2="' + (q.x - ux * R).toFixed(1) + '" y2="' + (q.y - uy * R).toFixed(1) +
      '" stroke="' + c + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'
    )
  }

  /* the refused Ekveera–Fagane hops Cheladi–Hadshi exactly as the
     standing map drew it in lesson 8.1’s first figure */
  const hopEF = (() => {
    const p = by['E']
    const q = by['F']
    const c = by['C']
    const h = by['H']
    const d1x = q.x - p.x
    const d1y = q.y - p.y
    const d2x = h.x - c.x
    const d2y = h.y - c.y
    const den = d1x * d2y - d1y * d2x
    const t = ((c.x - p.x) * d2y - (c.y - p.y) * d2x) / den
    const cx = p.x + d1x * t
    const cy = p.y + d1y * t
    const L = Math.sqrt(d1x * d1x + d1y * d1y)
    const ux = d1x / L
    const uy = d1y / L
    return (
      '<path d="M ' + (p.x + ux * R).toFixed(1) + ' ' + (p.y + uy * R).toFixed(1) +
      ' L ' + (cx - ux * 11).toFixed(1) + ' ' + (cy - uy * 11).toFixed(1) +
      ' A 11 11 0 0 1 ' + (cx + ux * 11).toFixed(1) + ' ' + (cy + uy * 11).toFixed(1) +
      ' L ' + (q.x - ux * R).toFixed(1) + ' ' + (q.y - uy * R).toFixed(1) +
      '" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="6 5"/>'
    )
  })()

  /* the merging Dhamane–Ghodegoan runs beneath the band as the standing
     map drew it */
  const arcDG = (() => {
    const d = by['D']
    const g = by['G']
    const cX = (d.x + g.x) / 2
    const cY = 470
    const l1 = Math.sqrt((cX - d.x) * (cX - d.x) + (cY - d.y) * (cY - d.y))
    const l2 = Math.sqrt((cX - g.x) * (cX - g.x) + (cY - g.y) * (cY - g.y))
    return (
      '<path d="M ' + (d.x + ((cX - d.x) / l1) * (R + 2)).toFixed(1) + ' ' + (d.y + ((cY - d.y) / l1) * (R + 2)).toFixed(1) +
      ' Q ' + cX + ' ' + cY + ' ' + (g.x + ((cX - g.x) / l2) * (R + 2)).toFixed(1) + ' ' + (g.y + ((cY - g.y) / l2) * (R + 2)).toFixed(1) +
      '" fill="none" stroke="#059669" stroke-width="2"/>'
    )
  })()

  const mapEdges =
    link('A', 'B', 2, '#059669', false) +
    link('A', 'C', 2, '#059669', false) +
    link('A', 'F', 2, '#059669', false) +
    link('B', 'D', 2, '#059669', false) +
    link('C', 'E', 2, '#059669', false) +
    link('C', 'H', 2, '#059669', false) +
    arcDG +
    link('D', 'E', 1.5, '#d97706', true) +
    hopEF +
    link('F', 'G', 1.5, '#d97706', true) +
    link('H', 'G', 1.5, '#d97706', true)

  let mapNodes = ''
  st.forEach((s) => {
    mapNodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="' + s.lx + '" y="' + s.ly + '" text-anchor="' + s.an + '" font-size="12" font-weight="700" fill="#1e293b">' + s.n + '</text>'
  })

  const strip =
    '<rect x="16" y="424" width="1048" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="448" font-size="13" font-weight="700" fill="#1e293b">THE CONNECTIVITY CENSUS — 7 merging unions join the 8 stations into ONE component; 4 refused as redundant</text>' +
    '<rect x="32" y="460" width="10" height="10" fill="#059669"/>' +
    '<text x="50" y="469" font-size="12" fill="#334155">the seven emerald tracks merged — 8 stations joined by 7 tracks: a spanning tree, chapter 5’s law n − 1 resurfacing inside the graph</text>' +
    '<rect x="32" y="484" width="10" height="10" fill="#d97706"/>' +
    '<text x="50" y="493" font-size="12" fill="#334155">the four amber-dashed tracks were refused — both ends already one component; each refusal names a cycle, and the refused set follows the register order</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The connectivity census: a ledger of the eleven tracks in register order, each marked MERGE or REFUSED, with the component count falling from eight through seven, six, five, four, three and two to one — seven merges join the eight stations into a single component and four tracks are refused as redundant — beside the maintenance map drawn with the seven merging tracks in emerald and the four refused tracks dashed in amber, the whole network one component." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The connectivity census — one component, seven joins</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The union census over all 11 tracks in register order: each track either merges two components or is refused — both ends already one.</text>' +
    ledger +
    mapEdges +
    mapNodes +
    strip +
    '</svg>'
  )
}

export const blocks81a: Block[] = [
  {
    kind: 'para',
    text: 'Every structure this book has built so far has carried a line or a tree inside it. Chapter 2’s array was a line of numbered slots. Chapter 3’s linked list was a line of pointers. Chapter 4’s queue and stack were lines with service laws. Chapter 5’s binary search tree was a hierarchy — every node one parent, no child pointing back, the tree law $n - 1$ holding the edge count down. Chapter 6’s heap was that same tree flattened into an array. Chapter 7’s hash table scattered its keys and chained its collisions into little lines again. That is seven chapters — seven chapters of straight lines and tidy trees. And never once did the data point backwards. Every arrow ran strictly forward or strictly down. The loop — the most natural shape in the world — was forbidden by law. This chapter lifts the ban. The structure that arrives with the monsoon is a **network** — anything joined to anything, and cycles are welcome. It is the most general shape the book owns. So general, in fact, that every earlier structure is a special case of it. That is exactly why it had to come last.',
  },
  {
    kind: 'para',
    text: 'The world is one the book has ridden before, seen now from a new side. The Amba Valley Railway — whose booking desk filled chapter 7’s tables and whose freight yard stacked chapter 6’s heaps — runs eight stations through the valley. Every monsoon the maintenance gangs walk the line. They bring the same artefact back to the office: the maintenance map. This year’s map holds eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — joined by eleven two-way tracks. The map is a drawing on paper. It is also, unchanged, a piece of data. Two things at once — a picture and the data itself. Nothing must be added, removed or re-encoded to make it this chapter’s structure. Say that fact once more, slowly, because it is the big one: **the drawing is the data**. That is the graph idea, and it deserves a slow walk. Everything the chapter will later do to the network — store it, walk it, ask whether it survived the flood — is already sitting in the map as drawn.',
  },
  {
    kind: 'para',
    text: 'The lesson’s road runs in five stops, and they are worth naming before boarding. First, the network arrives: the map read as a structure. The stations become vertices, the tracks become edges, and the census of 8 and 11 is taken once and for all. Second, the vocabulary census: the eight words the whole chapter rides — vertex, edge, degree, adjacency, path, cycle, connected, component. Each word is defined at its first use. Each is witnessed immediately on this map, never in the abstract. Third, the handshake: the degree census summed to 22, and the reason that sum is always exactly twice the track count. Fourth, the cycle witness: the ring of five stations — the walk chapter 5’s tree law forbids — and the honest accounting of the four surplus tracks the ring announces. Fifth, the connectivity census: the whole network shown to be one component. Seven tracks do the joining, four are refused as redundant — and the door opens on lesson 8.2’s question of how such a map should be stored at all.',
  },

  { kind: 'heading', text: 'The network arrives — the map IS the drawing' },

  {
    kind: 'para',
    text: 'Unroll the map the way the gangs drew it. Eight stations: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. Eleven two-way tracks join them. The office keeps the tracks in a **register** — a written list, alphabetical by the first-named station: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, Bhorgiri–Dhamane, Cheladi–Ekveera, Cheladi–Hadshi, Dhamane–Ekveera, Dhamane–Ghodegoan, Ekveera–Fagane, Fagane–Ghodegoan, Hadshi–Ghodegoan. That register order is not decoration. The lesson returns to it twice. Once to count degrees off it. Once to walk the closing connectivity census along it. So it is fixed here, once, in one place, and trusted afterwards. And the register is honest in two negative ways, worth saying at the door. No track names one station twice. And no two tracks name the same pair of stations. The map has no self-tracks and no doubled tracks. That is exactly why a track can be named by its two ends alone. Keep the register close — it is the lesson’s backbone.',
  },
  {
    kind: 'para',
    text: 'Now make the move that defines the structure. Rub away the valley, the monsoon, the rails and the gang names. Keep only what the register records: eight named points, and eleven pairs of them joined. The points are **vertices** — the grown-up word for stations. The joins are **edges** — the grown-up word for tracks. And the whole artefact — vertices, edges, nothing else — is a **graph**. Nothing was rubbed away that the data needed. Nothing has to be added back. The maintenance map, as drawn, with its ink and its fold lines, IS the graph. The drawing and the data are the same object. This deserves a slow sentence, because it is the founding move of the chapter. An array was never a picture of anything — it was a rule for storage. A tree was a picture of a relation, parent to child, and that relation still had to be stored somehow. A graph is the first structure in this book whose drawing carries the entire content. Which vertices? Which edges? There is nothing more to know, and the paper knows it all.',
  },
  {
    kind: 'para',
    text: 'The drawing deserves two conventions fixed here, because the whole chapter reuses this map. First: where two tracks cross in the drawing, the crossing is a crossing of ink — never a junction. Ekveera–Fagane crosses Cheladi–Hadshi in the middle of the map. No station sits at that crossing. No track ends there. The small hop in the drawing marks the pass-over honestly. Second: a track whose two ends sit far apart in the drawing is drawn as an arc running beneath the band. Dhamane to Ghodegoan is that track, with Ekveera and Hadshi standing between. The arc joins its two ends and nobody else. The curve is the paper’s business. The track is still one track with two ends. With those two conventions the map can be drawn once and trusted forever. The figure below is that drawing — the one every later lesson walks on.',
  },
  {
    kind: 'figure',
    caption: 'The monsoon maintenance map drawn as the graph it already is. The eight labelled stations are the vertices — Ambavane at the top; Bhorgiri, Cheladi and Fagane across the middle; Dhamane, Ekveera, Hadshi and Ghodegoan along the bottom. The eleven tracks are the edges, and the ring of five (Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane) is drawn blue. The Ekveera–Fagane track hops over Cheladi–Hadshi at a marked crossing — a crossing, never a junction. The Dhamane–Ghodegoan track runs as the under-band arc. Census strip: 8 stations · 11 tracks · one component.',
    svg: ds81NetworkSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'graph', def: 'A structure made of two sets and nothing else: a set V of vertices and a set E of edges, each edge an unordered pair of vertices. In five-year-old words: dots joined by lines in pairs. The maintenance map is a graph with 8 vertices and 11 edges — and the map IS the drawing: the paper carries the whole structure.' },
      { term: 'vertex', def: 'A station of the network — one of the eight named points. The words station and vertex mean the same thing in this chapter; the census reads |V| = 8.' },
      { term: 'edge', def: 'A track of the network — a join between exactly two vertices, unordered: the track Ambavane–Bhorgiri and the track Bhorgiri–Ambavane are the same edge. Ride it either way; it is still one edge. The census reads |E| = 11.' },
      { term: 'undirected graph', def: 'A graph whose edges carry no direction. Every track can be ridden both ways, and adjacency runs equally in both directions. The maintenance map is undirected; a one-way system would need directed edges — a door this chapter names but does not walk through.' },
      { term: 'self-track (loop)', def: 'An edge joining a vertex to itself — a track from a station back to the same station. The maintenance map has none: no station is its own neighbour. Lesson 8.2 will meet that fact again as the empty diagonal of the map’s square-table storage.' },
      { term: 'parallel edges', def: 'Two edges joining the same pair of vertices — a doubled track. The map has none: each pair of stations shares at most one track. That is why the register can name a track by its two ends alone.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The track register — the maintenance map’s eleven tracks in register order (alphabetical by first-named station, then by second). This order returns twice: the degree census counts off it, and the closing section’s union census walks it end to end. The initials column is the chip notation the handshake plate will reuse — A for Ambavane through H for Hadshi.',
    head: ['#', 'The track in register order', 'Ends (initials)'],
    rows: [
      ['1', 'Ambavane–Bhorgiri', 'A · B'],
      ['2', 'Ambavane–Cheladi', 'A · C'],
      ['3', 'Ambavane–Fagane', 'A · F'],
      ['4', 'Bhorgiri–Dhamane', 'B · D'],
      ['5', 'Cheladi–Ekveera', 'C · E'],
      ['6', 'Cheladi–Hadshi', 'C · H'],
      ['7', 'Dhamane–Ekveera', 'D · E'],
      ['8', 'Dhamane–Ghodegoan', 'D · G'],
      ['9', 'Ekveera–Fagane', 'E · F'],
      ['10', 'Fagane–Ghodegoan', 'F · G'],
      ['11', 'Hadshi–Ghodegoan', 'H · G'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. Take the map’s census',
    steps: [
      'Take the register as printed — eleven tracks, each named by its two ends. Count the stations the names span: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — eight distinct names. So the vertex census is |V| = 8.',
      'So, count the tracks themselves: the register runs 1 through 11, Ambavane–Bhorgiri through Hadshi–Ghodegoan. The edge census is |E| = 11, and the map’s one-line summary is the pair (8, 11).',
      'Now, check the no-duplication laws on the register. No track names one station twice — no self-tracks. No two tracks name the same pair of stations — no parallel tracks. All eleven pairs are distinct, which is exactly why a track can be named by its ends alone.',
      'Check the register order itself: alphabetical by the first-named station and, where one station leads several tracks, alphabetical by the second — Ambavane’s three tracks run Bhorgiri, Cheladi and Fagane, in exactly that order.',
      'Hence the map IS the drawing: 8 vertices, 11 edges, no more and no less. Every later census in the chapter (degrees, levels, components) is a new way of counting this same pair (8, 11).',
    ],
    answer: 'The maintenance map as a graph: |V| = 8 stations, |E| = 11 tracks, no self-tracks and no parallel tracks — the register order is alphabetical and returns for the degree census and the union census.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE DRAWING IS THE DATA — the graph’s one luxury',
    text: 'Every structure before this one needed a translation step between the picture and the storage. The array’s sketch was never the array. The tree’s diagram still had to become pointers. The graph needs no translation — the drawing, crossings and arcs included, carries exactly the two sets V and E. The picture and the storage are one and the same. The price of that luxury is honesty about what the drawing does NOT carry. Position, distance and straightness belong to the ink, not to the graph. The Ekveera–Fagane crossing is not a station. A shorter-looking edge is not a faster track. Which drawings count as the same graph — the isomorphism question — is a real and deep question. The Mathematics shelf’s Discrete Mathematics volume owns it. This book borrows the vocabulary and leaves the theorems on their shelf.',
  },

  { kind: 'heading', text: 'The vocabulary census — eight words the chapter rides' },

  {
    kind: 'para',
    text: 'A structure this general earns its keep only if its words are exact. So the census is taken once, here, on the fixed map. Every term is defined at its first use and witnessed immediately. Begin with the word the office uses daily without naming it. How many tracks touch Ambavane? Three — tracks 1, 2 and 3 of the register. That count is the station’s **degree** — the number of tracks that touch it. Bhorgiri’s degree is 2. Hadshi’s is 2. The full census is a column of the ledger two sections ahead. Hand in hand with degree walks **adjacency** — the neighbour relation. Two stations are adjacent — each is the other’s neighbour — when some track joins them. Adjacency is the graph’s fundamental relation: the everything-else-is-built-from-this of the whole chapter. On an undirected map it is symmetric to the letter. The track Ambavane–Bhorgiri makes Bhorgiri adjacent to Ambavane exactly as much as it makes Ambavane adjacent to Bhorgiri. Degree and adjacency determine one another. The degree is simply the number of neighbours. So a census of adjacency is already a census of degree, read one way or the other.',
  },
  {
    kind: 'para',
    text: 'Travel needs three words, and their differences are the examination register’s favourite trap. A **walk** is any ride at all: a sequence of tracks in which each track begins where the previous one ended. Bhorgiri → Ambavane → Cheladi → Ekveera is a walk of three tracks. A **path** is a walk that repeats no station. That same ride is a path — its four stations are all distinct. Its length is its track count: 3. Short and simple so far. The trap comes with the next word. A **cycle** is a path that closes, returning to the station it left. Distinct stations, distinct tracks, and the last track delivers the rider home. The maintenance map owns a perfect one, and it is this lesson’s witness: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks, five stations, closing. The distinctions bite on real rides. Ambavane → Cheladi → Ekveera → Cheladi is a legal walk, because the tracks exist. But it is not a path, because Cheladi repeats. And the ring above is a cycle precisely because it repeats only its first station — at the end, on purpose.',
  },
  {
    kind: 'para',
    text: 'The last pair of words answers the network’s own first question — can the parcels get through? Two stations are **connected** when some path runs from one to the other. A graph is connected when every pair of its stations is. A **component** is a maximal connected piece — a family of stations that can all reach one another. Maximal in the plain sense: no further station can be added while it stays connected. Either a station has a path into the piece, and then it is already in it. Or it has none, and it belongs to some other component. A family that cannot grow any further — that is what maximal means. The office’s claim about this year’s map is strong: all eight stations, all eleven tracks, one component. It is not obvious from the ink. The drawing crosses itself once and swings one track beneath the band. Proving it cleanly is the closing section’s whole job. There, the eleven tracks are read in register order, and each is made to answer one question: does this join two pieces, or does it merely rejoin what is already one?',
  },
  {
    kind: 'terms',
    items: [
      { term: 'degree', def: 'The number of tracks touching a station. In five-year-old words: how many tracks touch this station. Ambavane’s degree is 3; Bhorgiri’s and Hadshi’s are 2; the whole census sums to 22 — the handshake of the next section.' },
      { term: 'adjacency', def: 'The symmetric relation “some track joins them”: Ambavane and Cheladi are adjacent; Ambavane and Hadshi are not, though a two-track path runs between them. The degree is simply the number of a station’s neighbours.' },
      { term: 'walk', def: 'Any ride at all: a sequence of tracks in which each begins where the previous ended. In five-year-old words: any ride you like. Ambavane → Cheladi → Ekveera → Cheladi is a walk — legal to ride, but Cheladi repeats, so it is neither path nor cycle.' },
      { term: 'path', def: 'A walk that repeats no station. Bhorgiri → Dhamane → Ekveera is a path of length 2; its length is its track count. Ambavane reaches every station on this map by some path — that is the connected claim.' },
      { term: 'cycle', def: 'A path that closes: distinct stations, distinct tracks, the last returning to the first. In five-year-old words: a circle ride that ends where it began. The ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — is the map’s pinned witness.' },
      { term: 'connected', def: 'The property that some path joins the stations in question; a graph is connected when every pair of its stations is so joined. Whether the maintenance map is connected is the closing section’s census.' },
      { term: 'component', def: 'A maximal connected piece of the graph. In five-year-old words: one island of stations that can all reach one another. The map’s census is one component; the flood of lesson 8.4 will split it into two, and the parcels question will turn on the split.' },
      { term: 'vertex and edge, once more', def: 'The census’s anchor pair: the stations are the 8 vertices, the tracks the 11 edges, and every other word in this lesson is defined from these two.' },
    ],
  },
]

/* Seat 8.1 — “The Graph Idea and Its Vocabulary”. Part B: the MIDDLE
   third — the vocabulary census finished (A03): the adjacency census
   table (each station’s neighbours in register order, the count column
   the degree in disguise), the travel words witnessed on the map
   (paths, the grand tour of eight, the walk that fails), Illustration 2
   and the formal definition callout — then THE HANDSHAKE (A02, A07):
   the degree census table with its running total 3, 5, 8, 11, 14, 17,
   20, 22; the counting argument; the degree-tally algorithm; the
   handshake formula Σ deg(v) = 2E; the derivation; the handshake plate
   figure; Illustration 3 (the check in both directions, the parity
   corollary: six odd-degree stations — an even count); the theorem
   callout; and the GATE S4 lens (the handshake arithmetic family). */

export const blocks81b: Block[] = [
  {
    kind: 'para',
    text: 'Take the census as a table, because a table is vocabulary made countable. Read each station’s neighbours off the register — the track numbers that touch it, in register order — and the whole relation lands on one plate. The count column is worth a second look before moving on. It is the degree census in disguise, one row per station. Two sections ahead it gets summed into the single most useful number in graph work. Notice also what the table does not say. Nothing about distance. Nothing about drawing. Nothing about which neighbour is nearer. Adjacency is a yes-or-no relation, eight rows of it, and that austerity is the graph’s whole personality. That is the whole table: who, and how many.',
  },
  {
    kind: 'table',
    caption: 'The adjacency census — each station’s neighbours, read off the register in register order. The count column is the degree census in disguise: adjacency and degree are one set of facts read two ways. The next section sums that column into the handshake (A03).',
    head: ['Station', 'Its neighbours, in register order', 'The count'],
    rows: [
      ['Ambavane', 'Bhorgiri · Cheladi · Fagane', '3'],
      ['Bhorgiri', 'Ambavane · Dhamane', '2'],
      ['Cheladi', 'Ambavane · Ekveera · Hadshi', '3'],
      ['Dhamane', 'Bhorgiri · Ekveera · Ghodegoan', '3'],
      ['Ekveera', 'Cheladi · Dhamane · Fagane', '3'],
      ['Fagane', 'Ambavane · Ekveera · Ghodegoan', '3'],
      ['Ghodegoan', 'Dhamane · Fagane · Hadshi', '3'],
      ['Hadshi', 'Cheladi · Ghodegoan', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'The travel words earn a second witness round, because a fixed map is where their differences become checkable. From Bhorgiri to Fagane there are two paths. Bhorgiri → Ambavane → Fagane, two tracks. And Bhorgiri → Dhamane → Ekveera → Fagane, three. Both are paths — no station repeats. Neither is a cycle — neither closes. And the shorter one is the shortest, because no single track runs Bhorgiri to Fagane, and no other two-track ride exists. Bhorgiri’s only neighbours are Ambavane and Dhamane, and of those only Ambavane owns a track to Fagane. A fact the office can check by eye on eight stations becomes a discipline on eight thousand — the walks of lesson 8.3 exist for exactly that promotion. And one longer circuit deserves the name it earns: Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — eight tracks, all eight stations exactly once, closing home. A cycle of length 8, riding the whole map. The ring of five and this grand tour of eight are both cycles inside the same eleven tracks. The network is rich enough to hold several loops at once — a richness the tree law would have forbidden entirely.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Read the vocabulary off the map',
    steps: [
      'Take the census questions one word at a time on the fixed map. Ambavane’s neighbours — read track by track off the register, tracks 1, 2 and 3 — are Bhorgiri, Cheladi and Fagane. So its degree is 3.',
      'So, find the even-degree pair: Bhorgiri, touched only by tracks 1 and 4, and Hadshi, touched only by tracks 6 and 11 — degree 2 each. Every other station runs degree 3.',
      'Now, the travel words: a path from Bhorgiri to Fagane — Bhorgiri → Ambavane → Fagane, length 2 — and a longer one, Bhorgiri → Dhamane → Ekveera → Fagane, length 3. Both repeat no station. Neither closes. So neither is a cycle.',
      'Check the cycle witnesses: the ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, tracks 2, 6, 11, 10 and 3 — and the grand tour of all eight stations, tracks 1, 4, 7, 5, 6, 11, 10 and 3, closing home.',
      'Hence the component question stands live: every station named so far reached every other by some path, and the closing section’s census will turn that impression into a checked fact.',
    ],
    answer: 'Ambavane: neighbours Bhorgiri, Cheladi, Fagane, degree 3 · Bhorgiri and Hadshi carry degree 2 · a Bhorgiri-to-Fagane path of length 2 runs via Ambavane · the ring of five and the grand tour of eight are both cycles — and the one-component claim awaits its census.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE GRAPH, FORMALLY',
    text: 'A graph is a pair G = (V, E): a set V of vertices and a set E of edges, each edge an unordered pair {u, w} of distinct vertices. In five-year-old words: some dots, and some lines joining the dots in pairs — no dot joined to itself, and no pair joined twice. Unordered — the map is undirected, every track rides both ways, and adjacency is symmetric. Distinct — the map is simple: no self-tracks (no edge {u, u}) and no parallel tracks (no edge twice), which is why the register can name each track by its two ends alone. On the maintenance map the pair is fixed for the whole chapter: |V| = 8 stations, |E| = 11 tracks. Every block that follows — tables, walks, censuses — is this one pair of sets, read in a different direction.',
  },

  { kind: 'heading', text: 'The handshake — every track counted at both ends' },

  {
    kind: 'para',
    text: 'Now sum the degree census, and watch a companion number arrive with the sum. Read the adjacency table’s count column downwards: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22. And 22 comes with a partner already standing beside it — twice eleven, the register’s length. The coincidence is not a coincidence. Something simple is forcing it, and the next paragraph names it. It is the single most useful arithmetic fact in graph work. It holds for every undirected graph that has ever been drawn or will be. And it deserves the full treatment: its own ledger, its own algorithm, its own derivation, and a name. The name is the **handshake**, and it comes from how it counts: every track shakes hands with a station at each of its two ends.',
  },
  {
    kind: 'table',
    caption: 'The degree census with its running total — the handshake’s ledger. Each station’s tracks are named by register number. The total column climbs to 22, which is exactly twice the register’s 11 tracks (A02).',
    head: ['Station', 'Its tracks (register numbers)', 'Degree', 'Running total'],
    rows: [
      ['Ambavane', '1, 2, 3', '3', '3'],
      ['Bhorgiri', '1, 4', '2', '5'],
      ['Cheladi', '2, 5, 6', '3', '8'],
      ['Dhamane', '4, 7, 8', '3', '11'],
      ['Ekveera', '5, 7, 9', '3', '14'],
      ['Fagane', '3, 9, 10', '3', '17'],
      ['Ghodegoan', '8, 10, 11', '3', '20'],
      ['Hadshi', '6, 11', '2', '22'],
    ],
  },
  {
    kind: 'para',
    text: 'Why must the sum be twice the edge count? Count the census the other way around. Instead of asking each station how many tracks it touches, ask each track how many stations it touches. The answer is always two: one at each end. Every track, no exceptions. So the ledger’s 22 degree entries are 11 tracks × 2 sightings each. Every track is sighted once at each of its two ends, and never anywhere else. So summing the degrees counts sightings, and sightings count tracks twice. The register never even needs opening. Whatever the eleven tracks are, the census must total 22. And on a map with a twelfth track, the census would total 24. The sum follows the track count the way a shadow follows its object, whatever the map’s shape.',
  },
  {
    kind: 'algorithm',
    title: 'Degree census — the register tallied',
    lines: [
      { code: 'DEGREE-CENSUS(G):', note: 'G is the maintenance map; the 11-track register is all the input the census needs.' },
      { code: '  for each station v of G: deg[v] ← 0', note: 'every station starts at zero — the empty census.' },
      { code: '  for each track {u, w} of G, in register order:', note: 'the register walk — tracks 1 through 11.' },
      { code: '    deg[u] ← deg[u] + 1', note: 'one sighting at the first end.' },
      { code: '    deg[w] ← deg[w] + 1', note: 'one sighting at the second end — the same track, counted at both ends, by construction.' },
      { code: '  return the table deg', note: 'the ledger above — and its sum is twice the register, automatically.' },
    ],
    note: 'The loop body adds 2 to the running total on every pass — 11 passes, so the sum is 22 without a single row being added by hand. The algorithm never looks at the drawing, and never needs to.',
  },
  {
    kind: 'formula',
    name: 'The handshake lemma',
    latex: '\\sum_{v \\in V} \\deg(v) = 2\\,|E|',
    note: 'A lemma is a small proved helper fact — a stepping stone you can lean on. The degree census of any undirected graph sums to exactly twice the edge count: every edge is counted once at each of its two ends. On the maintenance map: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11.',
  },
  {
    kind: 'derivation',
    title: 'Why the census is always twice the register',
    statement: 'On any undirected graph, the sum of all degrees equals twice the number of edges — not as a coincidence of this map but as a structural identity. The proof is a change of what is being counted.',
    steps: [
      {
        label: 'Count the sightings by station',
        formula: '\\sum_{v \\in V} \\deg(v)',
        explanation: 'The census sums, station by station, the number of tracks each touches. That is 22 sightings on the maintenance map, read straight off the ledger’s degree column.',
      },
      {
        label: 'Count the same sightings by track',
        formula: '\\sum_{e \\in E} 2 = 2\\,|E|',
        explanation: 'Each track, asked how many sightings it gives, answers exactly 2 — one at each end. Eleven tracks, two sightings each: 22 again. And the register was never even opened.',
      },
      {
        label: 'Match the two counts',
        formula: '\\sum_{v \\in V} \\deg(v) = \\sum_{e \\in E} 2',
        explanation: 'Both sums count the same set: the incidences — the station-touches-a-track pairs. Counting one set by stations or by tracks cannot change its size. So the two totals must agree.',
      },
      {
        label: 'Read the identity backwards',
        formula: '|E| = \\tfrac{1}{2} \\sum_{v \\in V} \\deg(v)',
        explanation: 'Divide by 2, and the edge count falls out of the degree census: on this map E = 22 / 2 = 11 — the register recovered from the degrees alone.',
      },
    ],
    result: 'The degree census is the register counted twice: Σ deg(v) = 2E, and E = Σ deg(v) / 2 — the handshake, an identity of every undirected graph, witnessed here as 22 = 2 × 11.',
  },
  {
    kind: 'figure',
    caption: 'The degree census as a bar plate: each row is a station, and each chip is one track-sighting labelled with the neighbour at the track’s other end (A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi). The running total climbs 3, 5, 8, 11, 14, 17, 20, 22. The right panel draws the counting argument — one track, two sightings — and the strip states the law: Σ deg(v) = 2E, 22 = 2 × 11.',
    svg: ds81HandshakeSvg(),
  },
  {
    kind: 'example',
    title: 'Illustration 3. Check the handshake, both directions',
    steps: [
      'Take the degree column as printed: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2. Group the six threes and the two twos — 6 × 3 = 18 and 2 × 2 = 4 — and 18 + 4 = 22.',
      'So, check against the register: the register holds 11 tracks, and 2 × 11 = 22 — the handshake holds on this map exactly as the lemma promises.',
      'Now, read it backwards, the direction the examination register prefers: a network whose degree census sums to 22 must hold 22 / 2 = 11 tracks — the edge count recovered from the degrees alone, no register needed.',
      'Check the parity corollary: the odd-degree stations are Ambavane, Cheladi, Dhamane, Ekveera, Fagane and Ghodegoan — six of them, an even number; Bhorgiri and Hadshi carry degree 2, even.',
      'Hence both laws stand on one table: Σ deg(v) = 2E, and the count of odd-degree vertices is even — the six threes pair their oddness away inside the even sum 22.',
    ],
    answer: 'The census sums to 22 = 2 × 11 — the handshake — and the six odd-degree stations (an even count) with the two even-degree stations are the whole parity story of the map.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HANDSHAKE LEMMA — and its parity corollary',
    text: 'For every undirected graph, Σ deg(v) = 2E: each edge contributes exactly 1 to the degree of each of its two ends, so the census is the register counted twice. The corollary is immediate, and examiners love it: the number of odd-degree vertices is even. Why? The sum is even, because it is 2E. The even-degree vertices contribute even amounts to it. So the odd degrees must cancel in pairs — six odd-degree stations here, never five, never seven. On the maintenance map: 22 = 2 × 11, six odd (Ambavane, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan), two even (Bhorgiri, Hadshi).',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the handshake arithmetic family',
    text: 'Degree-and-edge arithmetic is a standing examination family, and every member of it is solved by one identity: Σ deg(v) = 2E. The census itself: given all degrees, sum them and halve — 22 becomes 11 tracks. The parity trap: “a graph holds five vertices of odd degree” is impossible — refuse it before reading further. The counting trap: “the degrees sum to 22, so the graph holds 22 edges” doubles the answer — the sum counts every edge twice, once per end. The witness trap: on this map Bhorgiri and Hadshi, at degree 2, are the even pair — a variant census claiming seven odd-degree stations fails the corollary before a single track is checked. And the reverse census — given the track count, name the degree sum — is the same identity read right to left: 11 tracks force the sum 22, whatever the map’s shape.',
  },
]

/* Seat 8.1 — “The Graph Idea and Its Vocabulary”. Part C (orchestrator-written
   after the seat’s third flight died at the deadline): the cycle witness —
   the ring of five against ch.5’s tree law (E − V + 1 = 4 spare edges, the
   loops named); the connectivity census — the union ledger over all 11
   tracks, 7 merging unions and 4 refused, one component standing (A05);
   the Discrete Mathematics cross-reference; the close to 8.2’s two
   storages; the quiz (key [0,1,0,2,4]) and the exercises (six questions,
   the ring and component builders riding the solutions). */

export const blocks81c: Block[] = [
  { kind: 'heading', text: 'The cycle witness — the loop the tree forbids' },

  {
    kind: 'para',
    text: 'Chapter 5 drew the zone hierarchy and immediately imposed a law on it: a tree with n nodes carries exactly n − 1 edges, because every node except the root owns exactly one parent link. The maintenance map answers that law with a shrug. Eight stations and eleven tracks. The arithmetic leaves 11 − 8 + 1 = 4 edges beyond the seven a spanning tree would need. Those four are not waste. They are the four independent loops of the network. Every one of them is a detour — a parcels inspector could ride home by two different roads. Choice is the whole point of a network.',
  },

  {
    kind: 'figure',
    caption: 'The ring of five drawn alone: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, walk-numbered 1 through 5. Each hop is a track from the register, and the closing hop returns to the start — the walk the tree forbids.',
    svg: ds81CycleRingSvg(),
  },

  {
    kind: 'derivation',
    title: 'THE CYCLE COUNT — four loops beyond the tree',
    statement: 'How much loop does the map carry? Take the register and spend it the way a spanning tree would, then read what is left over.',
    steps: [
      { label: 'Take the stations', formula: 'V = 8', explanation: 'The vertex census: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.' },
      { label: 'Spend the tree first', formula: 'V - 1 = 7', explanation: 'A spanning tree joins all eight stations with exactly seven tracks — chapter 5’s law: every new station after the first costs one edge, never two.' },
      { label: 'Read the register’s remainder', formula: 'E - (V - 1) = 11 - 7 = 4', explanation: 'Four tracks are left over once the tree is spent — the cycle rank of the network: four independent loops, the honest count of redundancy.' },
      { label: 'Exhibit one loop in full', formula: 'E - V + 1 = 4', explanation: 'The ring of five is the loudest of them: five stations, five tracks, closing on itself — walk it 1, 2, 3, 4, 5 and arrive home. The other three loops share tracks with it; independence is about counting, not about drawing separate circles.' },
    ],
    result: 'The maintenance map carries E − V + 1 = 4 independent loops beyond any spanning tree — the network’s honest redundancy, and the first property the tree of chapter 5 refused to carry.',
  },

  {
    kind: 'para',
    text: 'The tree-vs-graph honesty deserves its own paragraph, because the whole chapter turns on it. A tree is a graph with the loop dial turned to zero: connected, and no cycle anywhere. Those two properties together force the single-path shape that chapter 5 exploited for its O(h) search census. The moment the fourth spare edge arrives, that census breaks. With two roads home, “the path from A to B” is no longer unique. A search structure built on path uniqueness — the BST, the heap’s array — loses its guarantee. This is not a defect of the map. It is the map’s promise. One road home is a promise. Two roads home is a choice. The network exists precisely so that the valley has a choice of routes. And the structures of this chapter are built to keep their guarantees in the presence of choice. The traversals of 8.3 keep theirs by refusing to revisit. The union-find of 8.4 keeps its by refusing to merge what is already merged.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the graph is not a failing tree',
    text: 'Read the newcomer’s temptation plainly: “the graph is just a tree with errors.” The truer sentence runs the other way — the tree is a graph with a promise added. Connectivity is the shared property. Acyclicity is the tree’s extra vow, and the vow is what costs. On eight stations, the tree may lay at most seven tracks. The map’s eleven would be a violation if the vow still held. Every structure of chapter 5 bought its speed with that vow — the BST’s sorted inorder, the heap’s array address. When the data genuinely loops — and the track register does — the vow cannot honestly be made. This chapter’s structures are the ones that stay honest without it.',
  },

  { kind: 'heading', text: 'The connectivity census — one component standing' },

  {
    kind: 'para',
    text: 'Ask the map its last vocabulary question: how many pieces is it in? A component is a maximal family of stations that can reach one another — the “island” census of the network. The engine’s way of counting islands is simple. Process the register track by track. Each track merges the islands of its two ends. Refuse nothing until the register runs out. Watch the island count as you go. The ledger below walks all eleven tracks in the engine’s pinned order, and it shows the island count falling from eight singletons to one.',
  },

  {
    kind: 'figure',
    caption: 'The union census ledger beside the map: the 7 merging tracks drawn emerald, the 4 refused tracks dashed amber, the component count falling 8 → 1. The refused tracks are the ring’s own closings — each one finds its two ends already in the same island, and the census refuses to double-count the merge.',
    svg: ds81ComponentSvg(),
  },

  {
    kind: 'table',
    caption: 'The connectivity ledger — all eleven tracks walked in the engine’s pinned order. Seven unions merge. Four are refused, because both ends already stand in the same component. The island count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 → 1, and then it holds.',
    head: ['Step', 'Track (register order)', 'Islands before', 'Verdict', 'Islands after'],
    rows: [
      ['1', 'Ambavane — Bhorgiri', '8', 'merge', '7'],
      ['2', 'Ambavane — Cheladi', '7', 'merge', '6'],
      ['3', 'Bhorgiri — Dhamane', '6', 'merge', '5'],
      ['4', 'Cheladi — Ekveera', '5', 'merge', '4'],
      ['5', 'Dhamane — Ekveera', '4', 'refused — same island', '4'],
      ['6', 'Ekveera — Fagane', '4', 'merge', '3'],
      ['7', 'Fagane — Ghodegoan', '3', 'merge', '2'],
      ['8', 'Ghodegoan — Hadshi', '2', 'merge', '1'],
      ['9', 'Hadshi — Cheladi', '1', 'refused — same island', '1'],
      ['10', 'Ambavane — Fagane', '1', 'refused — same island', '1'],
      ['11', 'Dhamane — Ghodegoan', '1', 'refused — same island', '1'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 4. Read the ledger’s two censuses',
    steps: [
      'Take the merge column first: seven merges, and the island count falls by one each time — 8 down to 1. Seven is exactly V − 1, and that is no accident: a connected graph spends exactly one merging edge per station beyond the first.',
      'So, read the refused column: four tracks, all landing on ends already standing in the same island — Dhamane — Ekveera after Bhorgiri — Dhamane and Cheladi — Ekveera had joined east to west; the last three all arriving when only one island stands.',
      'Now, check the refusal count against the loop count: four refused unions, and the derivation above counted E − V + 1 = 4 independent loops. Every refused union is one loop witnessed from inside — the track closes a cycle, so its ends were already connected.',
      'Check the finish: the ledger ends at one island, which is the definition of connected — the whole network is one component, every station reachable from every other.',
      'Hence the two censuses answer each other: 7 = V − 1 merging unions carry the connectivity; 4 = E − V + 1 refusals carry the redundancy — the register’s eleven tracks split exactly into the tree’s seven and the loops’ four.',
    ],
    answer: 'One component of eight stations; seven merging unions (V − 1) and four refusals (E − V + 1) — the connectivity census and the cycle census are the same ledger read two ways.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The refused union, met early',
    text: 'File this moment away. A track arrives whose two ends are already connected, and the census refuses it. That refusal is the entire idea of the union-find structure of lesson 8.4. There it will be the engine of the flood story — refusing the four cross-zone tracks the monsoon spares, and answering the parcels question. The connectivity ledger above is a union-find walked slowly. Lesson 8.4 is the same walk made near-constant by two pieces of pointer craft (path compression and union by rank). Meeting the refusal here, on the full map, is deliberate: the vocabulary lesson earns the word component by watching the count fall.',
  },

  { kind: 'heading', text: 'Where the theory lives — the shelf’s division of labour' },

  {
    kind: 'para',
    text: 'This book owns the engineering of graphs. How to store them — next lesson’s two storages. How to walk them — 8.3. How to answer connectivity questions on them — 8.4. The mathematics of graphs — isomorphism, planarity, colourings, the theorems of Euler and Kuratowski — is the Mathematics shelf’s Discrete Mathematics book’s subject, and this lesson has deliberately touched none of it. The boundary is the shelf’s no-duplication contract, and it runs precisely. When an exercise needs the handshake lemma or the cycle rank, it is ours. When one needs the proof that a planar graph obeys E ≤ 3V − 6, it belongs across the shelf, and this book will say so. The register, the degree census, the ring of five, the island count — these are the map’s own arithmetic, and the four lessons of this unit walk them on the valley’s own ground.',
  },

  {
    kind: 'para',
    text: 'The chapter’s plan now stands plainly. Lesson 8.2 asks the storage question — the same register in an eight-by-eight matrix of cells, or in eight linked lists of neighbours — and prices the two storages on space and on the two standing queries. Lesson 8.3 asks the walk question — in what order a single inspector, holding one storage, can visit every station — and finds two disciplines: the queue’s breadth-first frontier and the stack’s depth-first dive. Lesson 8.4 asks the resilience question — which islands stand after the monsoon severs tracks — and answers it with the union-find’s near-constant craft. The vocabulary is now on the table. The engineering begins.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the cycle and component families',
    text: 'Two more standing families join the register’s register. The cycle-rank census: given V and E, the count of independent loops is E − V + C, with C the number of components — on this map 11 − 8 + 1 = 4. Every variant of the question (“a connected graph with 8 vertices and 11 edges carries how many independent cycles?”) is the same subtraction. The component census: given a drawn graph, name the components — and its trap is the false island, two clusters that look separate but are joined by one long edge that the eye skips. The refused-union count is the bridge between the families: refusals = E − (V − C), and an examination favourite asks for it without ever saying the word union.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The register holds 11 tracks on 8 stations, every station reachable from every other. How many merging unions does the connectivity ledger spend, and why?',
        options: [
          'Seven — a connected graph on V vertices spends exactly V − 1 merging unions, one per station beyond the first',
          'Eight — one per station, since every station must be entered once',
          'Eleven — every track merges two islands, none is ever refused',
          'Four — the cycle rank E − V + 1 counts the merges',
          'Three — the three cross-zone tracks are the only merges that matter',
        ],
        answer: 0,
        explain: 'Connectivity costs exactly one merging edge per station beyond the first: V − 1 = 7, and the ledger above falls 8 → 1 in seven steps. Eight double-counts the start — the first station needs no entry. Eleven ignores the four refusals that close cycles. Four is the loop count — the refusals, not the merges. And three names only the cross-zone tracks — the merges are spread across the whole register.',
      },
      {
        q: 'A colleague claims the degree census of some network sums to 25. Without seeing the map, what do you say?',
        options: [
          'Impossible — the sum must be even, because every edge contributes exactly 1 to the degree of each of its two ends, so Σ deg(v) = 2E is always even',
          'Possible — odd sums occur whenever a vertex carries a self-loop',
          'Possible — networks with an odd number of vertices have odd degree sums',
          'Impossible — but only because 25 exceeds 2 × the vertex count',
          'Possible — the sum is even only for connected networks',
        ],
        answer: 1,
        explain: 'The handshake lemma makes the sum even for every undirected graph, connected or not. Each edge is counted twice, once at each end, so the sum is exactly 2E. The correct option is the impossible-verdict. Option 2 is the tempting escape hatch, but this lesson’s register carries no self-tracks, and the lemma as stated holds for loop-free graphs (a self-loop contributes 2 to its own degree, preserving evenness — the claim still dies). Option 3 invents a parity rule the lemma flatly contradicts. Option 4 ties the impossibility to the wrong cause (a small graph can easily have a degree sum exceeding 2V and still be even). Option 5 adds a connectedness condition the lemma never needs.',
      },
      {
        q: 'Walk the ring: which of these five sequences is a cycle of the maintenance map?',
        options: [
          'Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane',
          'Ambavane → Bhorgiri → Dhamane → Ekveera → Ambavane',
          'Cheladi → Ekveera → Fagane → Ghodegoan → Cheladi',
          'Ambavane → Fagane → Ekveera → Dhamane → Ambavane',
          'Bhorgiri → Ambavane → Cheladi → Hadshi → Bhorgiri',
        ],
        answer: 0,
        explain: 'The ring of five is pinned A04: each hop is a register track and the walk closes on its start — the engine-verified cycle. The others each contain at least one hop the register does not carry: 2 needs Ekveera → Ambavane (no such track), 3 needs Ghodegoan → Cheladi (no such track), 4 needs Dhamane → Ambavane (no such track), 5 needs Hadshi → Bhorgiri (no such track). A cycle demands every hop from the register — inventing one hop destroys the cycle while the drawing may still look closed.',
      },
      {
        q: 'What is the cycle rank E − V + 1 of the maintenance map, and what does it count?',
        options: [
          '3 — the number of cross-zone tracks',
          '11 — the whole register, since every track is somehow redundant',
          '4 — the number of independent loops, four tracks beyond a spanning tree’s seven',
          '7 — the spanning tree’s edge count, the loops included',
          '0 — the map is a tree with extra labels',
        ],
        answer: 2,
        explain: '11 − 8 + 1 = 4: spend V − 1 = 7 tracks building a spanning tree and 4 remain, each closing one independent loop — the derivation of this lesson. 3 counts the cross-zone tracks, a zoning fact with no loop arithmetic in it; 11 ignores that seven of the tracks are spent on the tree; 7 is the tree count, the quantity the rank subtracts; 0 reclaims the tree vow the map demonstrably broke — the ring of five stands.',
      },
      {
        q: 'The monsoon severs tracks until the ledger’s surviving unions leave components {Ambavane, Bhorgiri, Cheladi} and {Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi}. How many stations does the larger island hold, and what is the island count?',
        options: [
          'Five stations, one component — the other family is a fringe',
          'Three stations, two components — the smaller family is the answer',
          'Eight stations, two components — every station still counts in both',
          'Five stations, five components — each station of the larger family is its own island',
          'Five stations, two components — a maximal reachable family is one component, and the census counts families, not stations',
        ],
        answer: 4,
        explain: 'The larger family holds Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — five stations — and the map holds exactly two components, the two maximal reachable families. Option 2 demotes the other family on no grounds — every component is maximal, none is a fringe. Option 3 reads the wrong family. Option 4 keeps all eight stations in the census while the question hands you two separated families. Option 5 shatters the family into singletons against the ledger’s own merges — inside a family, the surviving unions still stand.',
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
            q: 'The register, read again. Copy the eleven tracks from the table of Illustration 1, then build the degree census from the register alone — no map, just the list. Give each station’s degree and the sum, and name the two stations the map calls its even pair.',
            solution: [
              'Take the register track by track and tally each end: Ambavane appears on Ambavane–Bhorgiri, Ambavane–Cheladi and Ambavane–Fagane — three sightings, degree 3.',
              'So, continue station by station: Bhorgiri 2 (Ambavane, Dhamane), Cheladi 3 (Ambavane, Ekveera, Hadshi), Dhamane 3 (Bhorgiri, Ekveera, Ghodegoan), Ekveera 3 (Cheladi, Dhamane, Fagane), Fagane 3 (Ekveera, Ghodegoan, Ambavane), Ghodegoan 3 (Fagane, Hadshi, Dhamane), Hadshi 2 (Ghodegoan, Cheladi).',
              'Now, sum the census: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22, and the register holds 11 tracks with 2 × 11 = 22 — the handshake witnessed from the list alone, the map never drawn.',
              'Check the even pair: Bhorgiri and Hadshi, both degree 2 — the only even degrees in the census; the other six are odd, and six is even, as the parity corollary demands.',
              'Hence the census: six stations at degree 3, two at degree 2, sum 22 = 2 × 11, the even pair Bhorgiri and Hadshi — the whole degree story recoverable from the register with no drawing at all.',
            ],
            answer: 'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2; sum 22 = 2 × 11; the even pair is Bhorgiri and Hadshi.',
          },
          {
            q: 'The examination’s favourite refusal. A network on 6 vertices carries a degree census summing to 18. How many edges does the network carry, and can five of the six vertices be of odd degree? Answer both parts before checking.',
            solution: [
              'Take the handshake lemma: Σ deg(v) = 2E, so the edge count is the census halved — 18 / 2 = 9 edges, whatever the drawing looks like.',
              'So, check the parity question: five odd-degree vertices would contribute five odd amounts to the sum, and the sum’s parity would be odd — but 18 is even, so five odd degrees cannot stand.',
              'Now, read the corollary’s direction: the number of odd-degree vertices is always even — zero, two, four or six on this network, never five.',
              'Check the arithmetic once more: 2 × 9 = 18 confirms the edge count; an odd count of odd degrees would force Σ deg(v) odd, contradicting the lemma.',
              'Hence the answer pair: 9 edges, and the five-odd-vertex claim is impossible — refused by the parity corollary before any drawing is seen.',
            ],
            answer: '9 edges (18 / 2); no — the count of odd-degree vertices must be even, so five of six is impossible.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The cycle-rank census, three ways. A connected graph holds 10 edges on 7 vertices. Compute the cycle rank; then say how many unions a connectivity ledger spends and how many it refuses; then explain why those two numbers must add to the edge count.',
            solution: [
              'Take the cycle rank formula: E − V + C with C = 1 for a connected graph — 10 − 7 + 1 = 4 independent loops.',
              'So, the ledger spends V − 1 = 6 merging unions to fall from 7 islands to 1 — connectivity costs one merge per vertex beyond the first.',
              'Now, the refusals: every edge is either a merge or a refusal, so refusals = E − merges = 10 − 6 = 4.',
              'Check the equality found: refusals 4 = loops 4 — no accident: a refused union closes a cycle (its ends were already connected), and each independent loop forces exactly one such refusal.',
              'Hence the census: rank 4, merges 6, refusals 4, and 6 + 4 = 10 = E — the register always splits exactly into the tree’s merges and the loops’ refusals.',
            ],
            answer: 'Rank 4; 6 merging unions and 4 refusals; merges + refusals = E because every edge is one or the other, and each independent loop forces exactly one refusal.',
          },
          {
            q: 'A variant register. The maintenance crew adds one new station, Junnar, and three new tracks: Junnar–Ambavane, Junnar–Cheladi, and Junnar–Hadshi. Recompute the degree census, the handshake sum, and the cycle rank; then say which of the three new tracks a connectivity ledger would refuse, and why.',
            solution: [
              'Take the new census: Junnar carries degree 3, and Ambavane, Cheladi, Hadshi each gain one — 4, 3, 3 — with the untouched stations unchanged (Bhorgiri 2, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3).',
              'So, the sum: 4 + 2 + 3 + 3 + 3 + 3 + 3 + 3 + 3 = 27… check by the register instead: 14 edges on 9 stations, and 2 × 14 = 28 — recount the stations: nine, sum 4+2+3+3+3+3+3+3+3 = 27 is wrong by one; recounting the new degrees: Ambavane 4, Bhorgiri 2, Cheladi 3+1 = 4, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2+1 = 3, Junnar 3 — sum 4+2+4+3+3+3+3+3+3 = 28 = 2 × 14. The first pass dropped Cheladi’s increment.',
              'Now, the cycle rank: E − V + C = 14 − 9 + 1 = 6, one more loop than before (three new edges, one new vertex: +3 − 1 = +2 loops… check: the tree on 9 vertices spends 8, and 14 − 8 = 6 — correct).',
              'Check the refusals: the ledger spends 8 merges (9 − 1) and refuses 14 − 8 = 6; the first two new tracks (Junnar–Ambavane, Junnar–Cheladi) can both merge — Junnar starts as its own island — and the third (Junnar–Hadshi) may merge or refuse depending on the order it arrives in; if it arrives after Junnar already joined the big island through the first two, it is refused.',
              'Hence the recomputed map: degrees sum 28 = 2 × 14, rank 6, and the third new track’s verdict is order-dependent — refused exactly when it arrives last, because Junnar is already connected to Hadshi through Ambavane or Cheladi.',
            ],
            answer: 'Sum 28 = 2 × 14 with Junnar 3, Ambavane 4, Cheladi 4, Hadshi 3; rank 14 − 9 + 1 = 6; the third track is refused if it arrives after Junnar has already merged — the ends are then already connected.',
            figures: [
              {
                caption: 'The ring of five for this solution, drawn alone as the walk-numbered pentagon: the five register tracks Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, each hop named, the closing hop returning home — the cycle the variant register still carries unchanged.',
                svg: ds81CycleRingSvg(),
              },
            ],
          },
          {
            q: 'The island detective. A rival map claims two components: {Ambavane, Bhorgiri, Dhamane} and {Cheladi, Ekveera, Fagane, Ghodegoan, Hadshi}. Using only the register (not the drawing), prove the claim wrong by exhibiting a register track that joins the two families.',
            solution: [
              'Take the claimed families and scan the register for a track with one end in each: Ambavane–Cheladi has Ambavane in the first family and Cheladi in the second.',
              'So, the claim already dies: a register track with ends in both families makes them one reachable family, and the component definition is maximal reachability.',
              'Now, check the other cross-family tracks for good measure: Hadshi–Cheladi stays inside the second family, but Ekveera–Fagane, Ambavane–Fagane and Dhamane–Ghodegoan each also straddle the claimed boundary — the partition is wrong many times over.',
              'Check the honest census: the full ledger of this lesson ends at one island of eight — no partition of the map into two components can survive any straddling track.',
              'Hence the detective’s verdict: the claim is refused by Ambavane–Cheladi alone (and by Ekveera–Fagane, Ambavane–Fagane, Dhamane–Ghodegoan besides) — the map is one component, and the drawing that suggested two islands skipped a track the register plainly carries.',
            ],
            answer: 'Ambavane–Cheladi joins the two claimed families (as do Ekveera–Fagane, Ambavane–Fagane and Dhamane–Ghodegoan) — the map is one component and the two-island claim is refused straight from the register.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The general ledger law. Prove in three sentences that a connectivity ledger on any loop-free connected graph with V vertices and E edges always spends exactly V − 1 merges and E − V + 1 refusals — then price the two facts on the maintenance map and on the Junnar variant (14 edges, 9 vertices) of the earlier exercise.',
            solution: [
              'Take the merge count first: every merge lowers the island count by exactly one. The ledger starts at V islands, and a connected graph ends at 1, so exactly V − 1 merges are spent — no merge can be skipped (connectivity demands the count reach 1) and none can be extra (merges are never redundant on separate islands).',
              'So, the refusal count follows by exhaustion: every edge is processed exactly once and each is either a merge or a refusal, so refusals = E − (V − 1) = E − V + 1.',
              'Now, tie the refusals to the loops: a refusal happens exactly when its edge’s ends are already connected, which is exactly when adding it would close a cycle — so the refusal count is the cycle rank, the number of independent loops.',
              'Check on the maintenance map: 11 − 8 + 1 = 4 refusals, matching the four-loop derivation of this lesson’s derivation block.',
              'Hence on the Junnar variant too: 14 − 9 + 1 = 6 — the law prices every ledger the same way, and both maps obey it in the engine’s own arithmetic.',
            ],
            answer: 'Merges = V − 1 (one per island reduction, from V down to 1); refusals = E − V + 1 by exhaustion (each edge is one or the other); on the map: 7 and 4; on the variant: 8 and 6.',
          },
          {
            q: 'The examiner’s component census. A drawn network on 12 vertices and 15 edges shows what looks like three separate clusters, but the degree census sums to 30. First confirm the edge count from the census; then determine how many merges and refusals a ledger would spend if the network is truly three components; then say what single track, if added, would change the answer and why.',
            solution: [
              'Take the handshake: Σ deg(v) = 2E, so E = 30 / 2 = 15 — the census confirms the stated edge count exactly.',
              'So, the component law: a ledger on C components spends V − C merges (each island of size k needs k − 1 of them, and the sizes sum to V), here 12 − 3 = 9 merges.',
              'Now, the refusals: E − (V − C) = 15 − 9 = 6 — six tracks close cycles across the three islands, two loops’ worth per island on average.',
              'Check with the single-component counterfactual: were it one component, the splits would be 11 merges and 4 refusals — the two-edges-fewer-in-refusals difference is the price of the two extra islands.',
              'Hence the added-track answer: a track joining two different components spends a merge instead of a refusal — merges rise to 10, refusals fall to 5, components fall to 2 — and C drops by one. Only a cross-component track changes the census; a within-island track never does.',
            ],
            answer: 'E = 15 confirmed; 9 merges and 6 refusals on three components (V − C and E − V + C); any cross-component track flips one refusal into a merge and drops C to 2.',
            figures: [
              {
                caption: 'The component census plate for this solution: the map beside the union ledger — the 7 merging tracks emerald, the 4 refused dashed amber, the island count falling 8 → 1 — the one-component finish the three-cluster claim would have to match.',
                svg: ds81ComponentSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]


export const lesson81: Lesson = {
  id: 'ds-graph-idea-vocabulary',
  number: '8.1',
  title: 'The Graph Idea and Its Vocabulary',
  concepts: [
          'The network arrives: the 8 stations as vertices, the 11 tracks as edges — the map IS the drawing',
          'The vocabulary census: vertex, edge, degree, adjacency, path, cycle, connected, component',
          'THE HANDSHAKE: the degree census sums to 22 = 2E — six odd stations, two even',
          'THE CYCLE WITNESS: the ring of five — the loop the tree forbids; the cycle rank E − V + 1 = 4',
          'The connectivity census: one component — 7 merging unions, 4 refused',
          'The Discrete Mathematics cross-reference: the theory owned across the shelf',
  ],
  objectives: [
          'Recite the station and track census: 8 vertices, 11 edges',
          'Build the degree census from the register and sum it: 22 = 2 × 11',
          'Walk the ring of five and name the cycle rank 4',
          'Read the union ledger: 7 merges bring 8 islands to 1, 4 refused',
          'Refuse the impossible censuses: odd degree sums, five odd vertices',
  ],
  prerequisites: ['ds-unit-7-completion-review'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks81a,
    ...blocks81b,
    ...blocks81c,
  ],
}
