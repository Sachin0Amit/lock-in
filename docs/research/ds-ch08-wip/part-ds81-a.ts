import type { Block } from '../../../src/data/library/types'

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
    text: 'Every structure this book has built so far has carried a line or a tree inside it. Chapter 2’s array was a line of numbered slots; chapter 3’s linked list was a line of pointers; chapter 4’s queue and stack were lines with service laws; chapter 5’s binary search tree was a hierarchy — every node one parent, no child pointing back, the tree law $n - 1$ holding the edge count down; chapter 6’s heap was that tree flattened into an array; chapter 7’s hash table scattered its keys and chained its collisions into little lines again. Seven chapters, and never once did the data point backwards: every arrow ran strictly forward or strictly down, and the loop — the most natural shape in the world — was forbidden by law. This chapter lifts the ban. The structure that arrives with the monsoon is a **network**: anything joined to anything, cycles welcome, and it is the most general shape the book owns. So general, in fact, that every earlier structure is a special case of it — which is exactly why it had to come last.',
  },
  {
    kind: 'para',
    text: 'The world is one the book has ridden before, seen now from a new side. The Amba Valley Railway — whose booking desk filled chapter 7’s tables and whose freight yard stacked chapter 6’s heaps — runs eight stations through the valley, and every monsoon the maintenance gangs walk the line and bring the same artefact back to the office: the maintenance map. This year’s map holds eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — joined by eleven two-way tracks. The map is a drawing on paper, and it is also, unchanged, a piece of data: nothing must be added, removed or re-encoded to make it this chapter’s structure. That one fact — **the drawing is the data** — is the graph idea, and it deserves a slow walk, because everything the chapter will later do to the network — store it, walk it, ask whether it survived the flood — is already sitting in the map as drawn.',
  },
  {
    kind: 'para',
    text: 'The lesson’s road runs in five stops, worth naming before boarding. First, the network arrives: the map read as a structure — the stations become vertices, the tracks become edges, and the census of 8 and 11 is taken once and for all. Second, the vocabulary census: the eight words the whole chapter rides — vertex, edge, degree, adjacency, path, cycle, connected, component — each defined at its first use and each witnessed immediately on this map, never in the abstract. Third, the handshake: the degree census summed to 22, and the reason that sum is always exactly twice the track count. Fourth, the cycle witness: the ring of five stations — the walk chapter 5’s tree law forbids — and the honest accounting of the four surplus tracks the ring announces. Fifth, the connectivity census: the whole network shown to be one component, seven tracks doing the joining while four are refused as redundant — and the door that opens on lesson 8.2’s question of how such a map should be stored at all.',
  },

  { kind: 'heading', text: 'The network arrives — the map IS the drawing' },

  {
    kind: 'para',
    text: 'Unroll the map the way the gangs drew it. Eight stations: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. Eleven two-way tracks join them, and the office keeps the tracks in a **register**, alphabetical by the first-named station: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, Bhorgiri–Dhamane, Cheladi–Ekveera, Cheladi–Hadshi, Dhamane–Ekveera, Dhamane–Ghodegoan, Ekveera–Fagane, Fagane–Ghodegoan, Hadshi–Ghodegoan. That register order is not decoration. The lesson returns to it twice — once to count degrees off it, once to walk the closing connectivity census along it — so it is fixed here, once, in one place, and trusted afterwards. And the register is honest in two negative ways worth saying at the door: no track names one station twice, and no two tracks name the same pair of stations — the map has no self-tracks and no doubled tracks, which is exactly why a track can be named by its two ends alone.',
  },
  {
    kind: 'para',
    text: 'Now make the move that defines the structure. Rub away the valley, the monsoon, the rails and the gang names, and keep only what the register records: eight named points, and eleven pairs of them joined. The points are **vertices** (the stations); the joins are **edges** (the tracks); and the whole artefact — vertices, edges, nothing else — is a **graph**. Nothing was abstracted away and nothing needs to be added back: the maintenance map, as drawn, with its ink and its fold lines, IS the graph. The drawing and the data are the same object. This deserves a slow sentence, because it is the founding move of the chapter. An array was never a picture of anything — it was a rule for storage. A tree was a picture of a relation, parent to child, that still had to be stored somehow. A graph is the first structure in this book whose drawing carries the entire content: which vertices, which edges — there is nothing more to know, and the paper knows it all.',
  },
  {
    kind: 'para',
    text: 'The drawing deserves two conventions fixed here, because the whole chapter reuses this map and both conventions will be leaned on. First: where two tracks cross in the drawing — as Ekveera–Fagane crosses Cheladi–Hadshi in the middle of the map — the crossing is a crossing of ink, never a junction. No station sits at it, no track ends there, and the small hop in the drawing marks the pass-over honestly. Second: a track whose two ends sit far apart in the drawing — Dhamane to Ghodegoan, with Ekveera and Hadshi standing between — is drawn as an arc running beneath the band, joining its two ends and nobody else. The curve is the paper’s business; the track is still one track with two ends. With those two conventions the map can be drawn once and trusted forever, and the figure below is that drawing — the one every later lesson walks on.',
  },
  {
    kind: 'figure',
    caption: 'The monsoon maintenance map drawn as the graph it already is: the eight labelled stations as vertices — Ambavane at the top; Bhorgiri, Cheladi and Fagane across the middle; Dhamane, Ekveera, Hadshi and Ghodegoan along the bottom — joined by the eleven tracks as edges, the ring of five (Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane) drawn blue. The Ekveera–Fagane track hops over Cheladi–Hadshi at a marked crossing — a crossing, never a junction — and the Dhamane–Ghodegoan track runs as the under-band arc. Census strip: 8 stations · 11 tracks · one component.',
    svg: ds81NetworkSvg(),
  },
  {
    kind: 'terms',
    items: [
      { term: 'graph', def: 'A structure made of two sets and nothing else: a set V of vertices and a set E of edges, each edge an unordered pair of vertices. The maintenance map is a graph with 8 vertices and 11 edges — and the map IS the drawing: the paper carries the whole structure.' },
      { term: 'vertex', def: 'A station of the network — one of the eight named points. The words station and vertex are interchangeable in this chapter; the census reads |V| = 8.' },
      { term: 'edge', def: 'A track of the network — a join between exactly two vertices, unordered: the track Ambavane–Bhorgiri and the track Bhorgiri–Ambavane are the same edge. The census reads |E| = 11.' },
      { term: 'undirected graph', def: 'A graph whose edges carry no direction — every track can be ridden both ways, and adjacency runs equally in both directions. The maintenance map is undirected; a one-way system would need directed edges, a door this chapter names but does not walk through.' },
      { term: 'self-track (loop)', def: 'An edge joining a vertex to itself — a track from a station back to the same station. The maintenance map has none: no station is its own neighbour, a fact lesson 8.2 will meet again as the empty diagonal of the map’s square-table storage.' },
      { term: 'parallel edges', def: 'Two edges joining the same pair of vertices — a doubled track. The map has none: each pair of stations shares at most one track, which is why the register can name a track by its two ends alone.' },
    ],
  },
  {
    kind: 'table',
    caption: 'The track register — the maintenance map’s eleven tracks in register order (alphabetical by first-named station, then by second). This order returns twice: the degree census counts off it, and the closing section’s union census walks it end to end. The initials column is the chip notation the handshake plate will reuse.',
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
      'Take the register as printed — eleven tracks, each named by its two ends — and count the stations the names span: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi, eight distinct names, so the vertex census is |V| = 8.',
      'So, count the tracks themselves: the register runs 1 through 11, Ambavane–Bhorgiri through Hadshi–Ghodegoan, so the edge census is |E| = 11, and the map’s one-line summary is the pair (8, 11).',
      'Now, check the no-duplication laws on the register: no track names one station twice (no self-tracks), and no two tracks name the same pair of stations (no parallel tracks) — all eleven pairs are distinct, which is exactly why a track can be named by its ends alone.',
      'Check the register order itself: alphabetical by the first-named station and, where one station leads several tracks, alphabetical by the second — Ambavane’s three tracks run Bhorgiri, Cheladi, Fagane in exactly that order.',
      'Hence the map IS the drawing: 8 vertices, 11 edges, no more and no less — every later census in the chapter (degrees, levels, components) is a new way of counting this same pair (8, 11).',
    ],
    answer: 'The maintenance map as a graph: |V| = 8 stations, |E| = 11 tracks, no self-tracks and no parallel tracks — the register order is alphabetical and returns for the degree census and the union census.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE DRAWING IS THE DATA — the graph’s one luxury',
    text: 'Every structure before this needed a translation step between the picture and the storage: the array’s sketch was never the array, and the tree’s diagram still had to become pointers. The graph needs no translation — the drawing, crossings and arcs included, carries exactly the two sets V and E. The price of the luxury is honesty about what the drawing does NOT carry: position, distance and straightness are properties of the ink, not of the graph — the Ekveera–Fagane crossing is not a station, and a shorter-looking edge is not a faster track. Which drawings count as the same graph — the isomorphism question — is a real and deep question, and the Mathematics shelf’s Discrete Mathematics volume owns it; this book borrows the vocabulary and leaves the theorems on their shelf.',
  },

  { kind: 'heading', text: 'The vocabulary census — eight words the chapter rides' },

  {
    kind: 'para',
    text: 'A structure this general earns its keep only if its words are exact, so the census is taken once, here, on the fixed map — every term defined at its first use and witnessed immediately. Begin with the word the office uses daily without naming it. The **degree** of a station is the number of tracks that touch it: Ambavane’s degree is 3, because tracks 1, 2 and 3 of the register touch it; Bhorgiri’s is 2; Hadshi’s is 2; and the full census is a column of the ledger two sections ahead. Hand in hand with degree walks **adjacency**: two stations are adjacent — each is the other’s neighbour — when some track joins them. Adjacency is the graph’s fundamental relation, the everything-else-is-built-from-this of the whole chapter, and on an undirected map it is symmetric to the letter: the track Ambavane–Bhorgiri makes Bhorgiri adjacent to Ambavane exactly as much as it makes Ambavane adjacent to Bhorgiri. Degree and adjacency determine one another — the degree is simply the number of neighbours — so a census of adjacency is already a census of degree, read one way or the other.',
  },
  {
    kind: 'para',
    text: 'Travel needs three words, and their differences are the examination register’s favourite trap. A **walk** is any ride at all: a sequence of tracks in which each track begins where the previous one ended — Bhorgiri → Ambavane → Cheladi → Ekveera is a walk of three tracks. A **path** is a walk that repeats no station — that same ride is a path, its four stations all distinct, and its length is its track count: 3. A **cycle** is a path that closes, returning to the station it left: distinct stations, distinct tracks, and the last track delivering the rider home. The maintenance map owns a perfect one, and it is this lesson’s witness: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks, five stations, closing. The distinctions bite on real rides: Ambavane → Cheladi → Ekveera → Cheladi is a legal walk, because the tracks exist, but not a path, because Cheladi repeats; and the ring above is a cycle precisely because it repeats only its first station, at the end, on purpose.',
  },
  {
    kind: 'para',
    text: 'The last pair of words answers the network’s own first question — can the parcels get through? Two stations are **connected** when some path runs from one to the other; a graph is connected when every pair of its stations is. A **component** is a maximal connected piece — maximal in the plain sense that no further station can be added while leaving it connected: either a station has a path into the piece, and then it is already in it, or it has none, and it belongs to some other component. The office’s claim about this year’s map is strong: all eight stations, all eleven tracks, one component. It is not obvious from the ink — the drawing crosses itself once and swings one track beneath the band — and proving it cleanly is the closing section’s whole job, where the eleven tracks are read in register order and each is made to answer one question: does this join two pieces, or does it merely rejoin what is already one?',
  },
  {
    kind: 'terms',
    items: [
      { term: 'degree', def: 'The number of tracks touching a station. Ambavane’s degree is 3; Bhorgiri’s and Hadshi’s are 2; the whole census sums to 22 — the handshake of the next section.' },
      { term: 'adjacency', def: 'The symmetric relation “some track joins them”: Ambavane and Cheladi are adjacent; Ambavane and Hadshi are not, though a two-track path runs between them. The degree is the number of a station’s neighbours.' },
      { term: 'walk', def: 'Any ride at all: a sequence of tracks in which each begins where the previous ended. Ambavane → Cheladi → Ekveera → Cheladi is a walk — legal to ride, but Cheladi repeats, so it is neither path nor cycle.' },
      { term: 'path', def: 'A walk that repeats no station. Bhorgiri → Dhamane → Ekveera is a path of length 2; its length is its track count. Ambavane reaches every station on this map by some path — that is the connected claim.' },
      { term: 'cycle', def: 'A path that closes: distinct stations, distinct tracks, the last returning to the first. The ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — is the map’s pinned witness.' },
      { term: 'connected', def: 'The property that some path joins the stations in question; a graph is connected when every pair of its stations is so joined. Whether the maintenance map is connected is the closing section’s census.' },
      { term: 'component', def: 'A maximal connected piece of the graph. The map’s census is one component; the flood of lesson 8.4 will split it into two, and the parcels question will turn on the split.' },
      { term: 'vertex and edge, once more', def: 'The census’s anchor pair: the stations are the 8 vertices, the tracks the 11 edges, and every other word in this lesson is defined from these two.' },
    ],
  },
]
