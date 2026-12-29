import type { Block, Chapter, Lesson } from '../../../types'

/** Data Structures - chapter 8 "Graphs and Sets" (the connectivity chapter:
 * the network as a structure; whole-chapter 5-of-5: CS RUN 63, 2026-12-12,
 * under the owner directive 'pause dbms and start authoring data structure
 * book and finish it completely'). The bank-first swarm: pins-ds8.txt 42
 * witnesses ALL GREEN before any prose — OUR OWN monsoon maintenance map
 * (the 8 stations, the 11 tracks); five seats authored against COMMON_SPEC
 * + seat specs on the SAME railway world — flown through FOUR sandbox
 * recycles (the eleventh destroyed the first swarm's untracked parts; the
 * seats were re-flown and shelter-committed one by one, seat 81's last
 * third orchestrator-written). Seat 8.1 walks the idea (the vocabulary
 * census, THE HANDSHAKE 22 = 2E, the ring of five with the cycle rank 4,
 * the one-component ledger 7 merges + 4 refused); 8.2 the representations
 * (the matrix 64/22/42 against the list's 22 entries; the space price;
 * the queries priced; the choice table); 8.3 the traversals (THE BFS
 * order and frontier levels, THE DFS order, both O(V + E)); 8.4 the
 * union-find (THE FLOOD's 4 severed tracks, the 6+1 union ledger with the
 * refused ring track, the 2-component after-state, path compression and
 * union by rank, the inverse-Ackermann bound, the Kruskal doorstep); 8.R
 * the unit review. Quiz keys pairwise distinct, banked-disjoint
 * near-permutations against the 226-tuple ledger. The palette is the DLD
 * slate scheme — the library-wide standard.
 *
 * PROVENANCE: ground = cs-ds-clrs3e (ch.22.1-22.3 'Elementary Graph
 * Algorithms', the banked extract) + cs-ds-sedgewick4e (ch.1.5 union-find,
 * the banked extract) + cs-ds-gate-s4 — absorbed, never reproduced. OUR
 * OWN Amba Valley Railway world (the monsoon maintenance map) replaces
 * the books' examples throughout.
 */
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


const lesson81: Lesson = {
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
/* Seat 8.2 — “Representations: Matrix versus List”. Part A: the FOUR
   builders — ds82MatrixSvg() (the 8 × 8 adjacency matrix: 64 cells, the
   22 non-zero symmetric pairs in blue, the 42 zeros grey, the empty
   diagonal dashed amber, the one-track-two-cells pair (A, F)/(F, A)
   outlined, degree chips at the rows’ right edge), ds82ListSvg() (the
   eight adjacency chains drawn with chapter 3’s pointer craft — heads,
   nodes, arrows, null tails — with length chips 3 · 2 · 3 · 3 · 3 · 3 ·
   3 · 2 and the 22-entry census), ds82SpacePriceSvg() (solution — the
   64-cell square beside the 8-heads-plus-22-entries plate, the sparse
   win 30 against 64 and the dense counterfactual’s tie 8 + 56 = 64)
   and ds82QuerySvg() (solution — the two queries priced: the matrix’s
   one-cell edge read against the list’s three-read walk, the failed
   query’s full degree, and the degree query’s one-read length against
   the 8-cell row walk) — plus the FIRST third of the lesson: the
   representation question (one map, two storages) and THE MATRIX (pin
   B01: 64 cells, 22 non-zero, 42 zero, the diagonal empty). */

/* ------------------------------------------------------------------ */
/* THE ADJACENCY MATRIX — the maintenance map in one square. Rows and  */
/* columns in the fixed alphabetical order A through H; every one of   */
/* the 11 tracks writes its symmetric pair of 1s (2 × 11 = 22 non-    */
/* zero cells); the other 42 cells read 0, the diagonal’s eight        */
/* dashed-amber cells empty because no station tracks to itself; the  */
/* amber-outlined pair (A, F) and (F, A) witnesses one track, two     */
/* cells; the row-sum chips carry the degree census 3 · 2 · 3 · 3 ·   */
/* 3 · 3 · 3 · 2 at the square’s right edge (B01).                    */
/* ------------------------------------------------------------------ */
function ds82MatrixSvg(): string {
  const W = 1000
  const H = 656
  const gx = 150
  const gy = 108
  const C = 52
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))
  const init = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const deg = [3, 2, 3, 3, 3, 3, 3, 2]

  let grid = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = gx + j * C
      const y = gy + i * C
      const one = on(i, j)
      const diag = i === j
      const pair = (i === 0 && j === 5) || (i === 5 && j === 0)
      grid +=
        '<rect x="' + x + '" y="' + y + '" width="' + (C - 2) + '" height="' + (C - 2) + '" rx="3" fill="' +
        (one ? '#2563eb' : '#e2e8f0') + '" stroke="' + (pair ? '#d97706' : '#94a3b8') + '" stroke-width="' + (pair ? 2 : 1) + '"' +
        (diag ? ' stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"' : '') + '/>' +
        '<text x="' + (x + C / 2 - 1) + '" y="' + (y + C / 2 + 5) + '" text-anchor="middle" font-size="' + (one ? 14 : 12) +
        '" font-weight="' + (one ? '700' : '400') + '" fill="' + (one ? '#ffffff' : diag ? '#94a3b8' : '#64748b') + '">' +
        (one ? '1' : '0') + '</text>'
    }
  }

  let labels = ''
  for (let k = 0; k < 8; k++) {
    labels +=
      '<text x="' + (gx - 14) + '" y="' + (gy + k * C + C / 2 + 5) + '" text-anchor="end" font-size="12.5" font-weight="700" fill="#334155">' + init[k] + '</text>' +
      '<text x="' + (gx + k * C + C / 2 - 1) + '" y="' + (gy - 12) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">' + init[k] + '</text>' +
      '<rect x="' + (gx + 8 * C + 12) + '" y="' + (gy + k * C + 16) + '" width="24" height="20" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (gx + 8 * C + 24) + '" y="' + (gy + k * C + 30.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + deg[k] + '</text>'
  }

  const legend =
    '<text x="150" y="556" font-size="12" fill="#64748b">A · Ambavane</text>' +
    '<text x="310" y="556" font-size="12" fill="#64748b">B · Bhorgiri</text>' +
    '<text x="470" y="556" font-size="12" fill="#64748b">C · Cheladi</text>' +
    '<text x="630" y="556" font-size="12" fill="#64748b">D · Dhamane</text>' +
    '<text x="150" y="576" font-size="12" fill="#64748b">E · Ekveera</text>' +
    '<text x="310" y="576" font-size="12" fill="#64748b">F · Fagane</text>' +
    '<text x="470" y="576" font-size="12" fill="#64748b">G · Ghodegoan</text>' +
    '<text x="630" y="576" font-size="12" fill="#64748b">H · Hadshi</text>' +
    '<text x="590" y="94" text-anchor="middle" font-size="12" fill="#64748b">deg</text>'

  const panel =
    '<rect x="618" y="108" width="366" height="416" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="134" font-size="13" font-weight="700" fill="#1e293b">THE CELL CENSUS — the square in numbers</text>' +
    '<text x="634" y="160" font-size="12.5" font-weight="700" fill="#1e293b">64 cells — 8 × 8, the whole map</text>' +
    '<text x="634" y="182" font-size="12" fill="#334155">22 non-zero — 2 × 11, the symmetric pairs</text>' +
    '<text x="634" y="204" font-size="12" fill="#334155">42 zero — the trackless pairs, stored all the same</text>' +
    '<text x="634" y="226" font-size="12" font-weight="700" fill="#d97706">the diagonal empty — 8 cells of 0: no self-tracks</text>' +
    '<line x1="634" y1="244" x2="968" y2="244" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="270" font-size="12.5" font-weight="700" fill="#2563eb">M[i][j] = M[j][i] — everywhere</text>' +
    '<text x="634" y="292" font-size="12" fill="#334155">the symmetry IS the undirectedness, stored twice</text>' +
    '<text x="634" y="314" font-size="12" fill="#334155">the amber pair (A, F) · (F, A): one track, two cells</text>' +
    '<line x1="634" y1="336" x2="968" y2="336" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="634" y="362" font-size="12.5" font-weight="700" fill="#1e293b">the row sums — the degree census, stored for free</text>' +
    '<text x="634" y="384" font-size="12" fill="#334155">3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the row chips</text>' +
    '<text x="634" y="406" font-size="12" fill="#334155">the sum over all rows: 22 = 2 × 11 — the handshake</text>' +
    '<text x="634" y="428" font-size="12" fill="#334155">of lesson 8.1, re-derived from the square itself</text>' +
    '<text x="634" y="452" font-size="12" font-weight="700" fill="#059669">every cell accounted: 22 + 42 = 64</text>' +
    '<text x="634" y="480" font-size="12" fill="#334155">28 possible pairs · 11 tracked · 17 trackless —</text>' +
    '<text x="634" y="502" font-size="12" fill="#334155">2 × 17 = 34 off-diagonal zeros + the 8 diagonal = 42</text>'

  const strip =
    '<rect x="16" y="596" width="968" height="44" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="616" font-size="12.5" font-weight="700" fill="#1e293b">THE READ — any cell by two indices: cell (i, j) at the row-major address i × 8 + j — one multiply, one add, one fetch.</text>' +
    '<text x="32" y="634" font-size="12" fill="#334155">The square is chapter 2’s two-dimensional array: 64 cells in one contiguous line, no geometry needed to answer any pair’s question.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The 8 by 8 adjacency matrix of the maintenance map: rows and columns labelled A through H in station order, with 22 blue cells reading 1 — the symmetric pairs of the 11 tracks — and 42 grey cells reading 0, the eight diagonal cells dashed amber to mark the empty diagonal of no self-tracks; the pair (A, F) and (F, A) is outlined amber as the one-track-two-cells witness; degree chips at the rows’ right edge read 3, 2, 3, 3, 3, 3, 3, 2, and the census panel accounts all 64 cells as 22 non-zero plus 42 zero." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The adjacency matrix — the maintenance map in one 8 × 8 square</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Rows and columns in the station order A through H; each of the 11 tracks writes its symmetric pair of 1s; the diagonal stays empty — no self-tracks.</text>' +
    grid +
    labels +
    legend +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE ADJACENCY LIST — eight heads, twenty-two entries. One head     */
/* box per station in the fixed order; each head owns the linked       */
/* chain of its neighbours — chapter 3’s nodes, arrows and null      */
/* tails. Ambavane owns Bhorgiri → Cheladi → Fagane, Bhorgiri owns    */
/* Ambavane → Dhamane, and so on through Hadshi’s pair; the length    */
/* chips read 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the degree census —     */
/* and the entries total 22 = 11 × 2, the undirected doubling         */
/* named honestly (B02).                                              */
/* ------------------------------------------------------------------ */
function ds82ListSvg(): string {
  const W = 1000
  const H = 664
  const lists: { name: string; adj: string[] }[] = [
    { name: 'Ambavane', adj: ['Bhorgiri', 'Cheladi', 'Fagane'] },
    { name: 'Bhorgiri', adj: ['Ambavane', 'Dhamane'] },
    { name: 'Cheladi', adj: ['Ambavane', 'Ekveera', 'Hadshi'] },
    { name: 'Dhamane', adj: ['Bhorgiri', 'Ekveera', 'Ghodegoan'] },
    { name: 'Ekveera', adj: ['Cheladi', 'Dhamane', 'Fagane'] },
    { name: 'Fagane', adj: ['Ambavane', 'Ekveera', 'Ghodegoan'] },
    { name: 'Ghodegoan', adj: ['Dhamane', 'Fagane', 'Hadshi'] },
    { name: 'Hadshi', adj: ['Cheladi', 'Ghodegoan'] },
  ]
  const nodeW = 108
  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'

  let body = ''
  lists.forEach((r, i) => {
    const y0 = 96 + i * 62
    body +=
      '<rect x="24" y="' + y0 + '" width="118" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
      '<text x="83" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + r.name + '</text>'
    body += arrow(146, 153, y0 + 15, '#64748b')
    let lastRight = 0
    r.adj.forEach((n, j) => {
      const x = 154 + j * 142
      lastRight = x + nodeW
      body +=
        '<rect x="' + x + '" y="' + (y0 + 1) + '" width="' + nodeW + '" height="28" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<text x="' + (x + nodeW / 2) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" fill="#1e293b">' + n + '</text>'
      if (j < r.adj.length - 1) body += arrow(x + nodeW + 3, x + 142 - 4, y0 + 15, '#64748b')
    })
    body += '<text x="' + (lastRight + 14) + '" y="' + (y0 + 20) + '" font-size="13" fill="#64748b">∅</text>'
    const chipLabel = 'len ' + r.adj.length
    const cw = chipLabel.length * 6.4 + 16
    body +=
      '<rect x="' + (lastRight + 34) + '" y="' + (y0 + 6) + '" width="' + cw.toFixed(1) + '" height="19" rx="9.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (lastRight + 34 + cw / 2).toFixed(1) + '" y="' + (y0 + 20) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + chipLabel + '</text>'
  })

  const panel =
    '<rect x="660" y="96" width="324" height="464" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="122" font-size="13" font-weight="700" fill="#1e293b">THE ENTRY CENSUS — eight chains</text>' +
    '<text x="676" y="148" font-size="12.5" font-weight="700" fill="#1e293b">22 entries — 11 tracks × 2 directions</text>' +
    '<text x="676" y="170" font-size="12" fill="#334155">undirected storage, doubled and named honestly:</text>' +
    '<text x="676" y="192" font-size="12" fill="#334155">every track lives at both its ends</text>' +
    '<line x1="676" y1="212" x2="968" y2="212" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="238" font-size="12.5" font-weight="700" fill="#2563eb">the length IS the degree</text>' +
    '<text x="676" y="260" font-size="12" fill="#334155">3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the chips on the left</text>' +
    '<text x="676" y="282" font-size="12" fill="#334155">the lengths sum: 22 = 2 × 11 — the handshake</text>' +
    '<line x1="676" y1="302" x2="968" y2="302" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="328" font-size="12.5" font-weight="700" fill="#1e293b">the order: alphabetical — the fixed convention</text>' +
    '<text x="676" y="350" font-size="12" fill="#334155">8.3’s walks read exactly these chains, in</text>' +
    '<text x="676" y="372" font-size="12" fill="#334155">this order — reproducibility’s payoff</text>' +
    '<line x1="676" y1="392" x2="968" y2="392" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="676" y="418" font-size="12.5" font-weight="700" fill="#1e293b">the craft — chapter 3 riding</text>' +
    '<text x="676" y="440" font-size="12" fill="#334155">8 heads in one contiguous array — chapter 2</text>' +
    '<text x="676" y="462" font-size="12" fill="#334155">the chains: nodes and pointers wherever the</text>' +
    '<text x="676" y="484" font-size="12" fill="#334155">allocator pleased — a trail of reads</text>' +
    '<text x="676" y="506" font-size="12" font-weight="700" fill="#059669">a new track: two head inserts — O(1) each</text>' +
    '<text x="676" y="530" font-size="12" fill="#334155">a severed track: two walks to find and unlink</text>'

  const strip =
    '<rect x="16" y="580" width="968" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="602" font-size="12.5" font-weight="700" fill="#1e293b">THE HONEST DOUBLING — the undirected map stores every track twice: Ambavane–Fagane lives in Ambavane’s chain and again in Fagane’s.</text>' +
    '<text x="32" y="622" font-size="12" fill="#334155">22 entries, not 11 — the storage pays the same 2E the handshake counts; forgetting the doubling misprices the space census of the next section.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The adjacency list of the maintenance map: eight station head boxes — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — each owning a linked chain of neighbour nodes with pointer arrows and null tails: Ambavane’s chain Bhorgiri, Cheladi, Fagane; Bhorgiri’s Ambavane, Dhamane; Cheladi’s Ambavane, Ekveera, Hadshi; Dhamane’s Bhorgiri, Ekveera, Ghodegoan; Ekveera’s Cheladi, Dhamane, Fagane; Fagane’s Ambavane, Ekveera, Ghodegoan; Ghodegoan’s Dhamane, Fagane, Hadshi; Hadshi’s Cheladi, Ghodegoan — with length chips reading 3, 2, 3, 3, 3, 3, 3, 2 and the entry census 22 = 11 tracks × 2 directions." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The adjacency list — eight heads, twenty-two entries</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">One head per station in the fixed order; each head owns the chain of its neighbours — chapter 3’s pointer craft doing graph work, lengths carrying the degree census.</text>' +
    '<text x="24" y="80" font-size="12" fill="#64748b">STATION</text>' +
    '<text x="154" y="80" font-size="12" fill="#64748b">its chain of neighbours — each node one entry, the null tail closing the chain</text>' +
    body +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE SPACE PRICE (solution figure) — the 64-cell square beside the  */
/* list plate of 8 amber heads and 22 blue entry chips; the census    */
/* lines price the maintenance map (64 cells against 30, or 22        */
/* entries alone) and name the sparse regime — 11 of the 28 possible  */
/* pairs tracked; the bottom strip runs the dense counterfactual —    */
/* every pair tracked, 28 tracks, 56 non-zero cells, and the list’s   */
/* 8 + 56 = 64: the tie (B03).                                        */
/* ------------------------------------------------------------------ */
function ds82SpacePriceSvg(): string {
  const W = 1000
  const H = 480
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))
  const init = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  const adjIdx: number[][] = [
    [1, 2, 5], [0, 3], [0, 4, 7], [1, 4, 6], [2, 3, 5], [0, 4, 6], [3, 5, 7], [2, 6],
  ]
  const deg = [3, 2, 3, 3, 3, 3, 3, 2]

  let mini = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = 60 + j * 20
      const y = 100 + i * 20
      const one = on(i, j)
      const diag = i === j
      mini +=
        '<rect x="' + x + '" y="' + y + '" width="18" height="18" fill="' + (one ? '#2563eb' : '#e2e8f0') +
        '" stroke="' + (diag ? '#d97706' : '#94a3b8') + '" stroke-width="1"' + (diag ? ' stroke-dasharray="3 2"' : '') + '/>'
      if (one) mini += '<text x="' + (x + 9) + '" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>'
    }
  }

  let listPlate = ''
  for (let i = 0; i < 8; i++) {
    const y = 100 + i * 20
    listPlate +=
      '<rect x="300" y="' + y + '" width="26" height="18" rx="3" fill="#d97706"/>' +
      '<text x="313" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + init[i] + '</text>'
    for (let j = 0; j < deg[i]; j++) {
      const x = 332 + j * 46
      listPlate +=
        '<rect x="' + x + '" y="' + y + '" width="42" height="18" rx="3" fill="#2563eb"/>' +
        '<text x="' + (x + 21) + '" y="' + (y + 13.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + init[adjIdx[i][j]] + '</text>'
    }
  }

  const panel =
    '<rect x="560" y="72" width="424" height="244" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="98" font-size="13" font-weight="700" fill="#1e293b">THE SPACE CENSUS ON THE MAINTENANCE MAP</text>' +
    '<text x="576" y="124" font-size="12" fill="#334155">the matrix: 64 cells — the 42 zeros stored like the 22 ones</text>' +
    '<text x="576" y="146" font-size="12" fill="#334155">the list: V + 2E = 8 + 22 = 30 — 22 of them entries</text>' +
    '<text x="576" y="168" font-size="12" fill="#334155">the register tracks 11 of the 28 possible pairs — sparse</text>' +
    '<text x="576" y="192" font-size="12.5" font-weight="700" fill="#059669">the list’s win: 30 against 64; in entries alone, 22 against 64</text>' +
    '<line x1="576" y1="210" x2="968" y2="210" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="576" y="236" font-size="12" fill="#334155">the unit honesty: a matrix cell is one bit; a list entry</text>' +
    '<text x="576" y="258" font-size="12" fill="#334155">is a reference and a pointer — heavier per unit, fewer</text>' +
    '<text x="576" y="280" font-size="12" fill="#334155">of them: the census names its units before comparing.</text>' +
    '<text x="576" y="304" font-size="12" font-weight="700" fill="#d97706">the empty diagonal is dashed — no self-tracks, either map</text>'

  const strip =
    '<rect x="16" y="340" width="968" height="116" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="366" font-size="13" font-weight="700" fill="#1e293b">THE DENSE COUNTERFACTUAL — every pair tracked: 28 = C(8, 2) = 8 × 7 / 2 tracks</text>' +
    '<text x="32" y="390" font-size="12" fill="#334155">the matrix’s 64 cells carry 56 non-zero — 2 × 28 — with only the 8 diagonal zeros left: honest structure</text>' +
    '<text x="32" y="412" font-size="12" fill="#334155">the list’s entries rise to 2E = 56; with its 8 heads the census reads 8 + 56 = 64 — the tie</text>' +
    '<text x="32" y="434" font-size="12" font-weight="700" fill="#d97706">the sparse win was sparsity, not the list’s birthright — the gap closes by two entries per added track</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The space price plate: on the left the 64-cell adjacency matrix with its 22 blue non-zero cells and grey zeros, priced by the stations alone; beside it the adjacency list as eight amber heads with 22 blue entry chips, 8 plus 22 = 30 in all; the census panel names the sparse win of 30 against 64 on a map tracking 11 of 28 possible pairs; the bottom strip runs the dense counterfactual of 28 tracks, where the matrix carries 56 non-zero cells and the list ties it at 8 plus 56 = 64." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The space price — 64 cells against 22 entries</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The matrix is sized by the stations alone; the list rides the tracks. The maintenance map is sparse — and the dense counterfactual closes the gap to a tie.</text>' +
    '<text x="60" y="88" font-size="13" font-weight="700" fill="#1e293b">THE MATRIX — V² = 64 cells</text>' +
    mini +
    '<text x="60" y="288" font-size="12" fill="#334155">22 non-zero (blue) · 42 zero (grey) — all 64 stored</text>' +
    '<text x="60" y="308" font-size="12" fill="#334155">priced by the 8 stations alone, whatever the tracks</text>' +
    '<text x="300" y="88" font-size="13" font-weight="700" fill="#1e293b">THE LIST — V + 2E = 8 + 22 = 30</text>' +
    listPlate +
    '<text x="300" y="288" font-size="12" fill="#334155">8 heads (amber) + 22 entries (blue) — riding the tracks</text>' +
    '<text x="300" y="308" font-size="12" fill="#334155">sever every track and only the 8 empty heads remain</text>' +
    panel +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE TWO QUERIES PRICED (solution figure) — the edge query above:   */
/* the matrix’s single amber cell (A, F) = 1, one fetch, against the   */
/* list’s three-read walk of Ambavane’s chain (read badges 1, 2, 3,   */
/* the hit on Fagane amber); the failed query Ekveera–Ghodegoan in    */
/* the red strip — one cell read against the full degree 3; the       */
/* degree query below: the matrix’s 8-cell row walk with read badges   */
/* 1 through 8 and 3 hits against the list’s one-read length field    */
/* “len 3” (B04, B05).                                                */
/* ------------------------------------------------------------------ */
function ds82QuerySvg(): string {
  const W = 1000
  const H = 640
  const tracks: [number, number][] = [
    [0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [2, 7], [3, 4], [3, 6], [4, 5], [5, 6], [6, 7],
  ]
  const on = (i: number, j: number): boolean =>
    tracks.some((t) => (t[0] === i && t[1] === j) || (t[0] === j && t[1] === i))

  let mini = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const x = 60 + j * 18
      const y = 100 + i * 18
      const one = on(i, j)
      const hit = i === 0 && j === 5
      mini +=
        '<rect x="' + x + '" y="' + y + '" width="16" height="16" fill="' + (hit ? '#d97706' : one ? '#2563eb' : '#e2e8f0') +
        '" stroke="' + (hit ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>'
      if (hit) mini += '<text x="' + (x + 8) + '" y="' + (y + 12.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1</text>'
    }
  }

  const arrow = (x1: number, x2: number, y: number, color: string): string =>
    '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 6) + '" y2="' + y + '" stroke="' + color + '" stroke-width="1.4"/>' +
    '<polygon points="' + x2 + ',' + y + ' ' + (x2 - 6) + ',' + (y - 3.5) + ' ' + (x2 - 6) + ',' + (y + 3.5) + '" fill="' + color + '"/>'
  const badge = (cx: number, cy: number, n: number, hot: boolean): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="' + (hot ? '#d97706' : '#94a3b8') + '" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + n + '</text>'

  let walk = ''
  walk += arrow(390, 427, 145, '#64748b')
  walk += arrow(553, 577, 145, '#64748b')
  walk += arrow(703, 727, 145, '#64748b')
  walk +=
    '<rect x="280" y="130" width="110" height="30" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
    '<text x="335" y="150" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Ambavane</text>'
  const nodes = [
    { x: 430, n: 'Bhorgiri', hit: false },
    { x: 580, n: 'Cheladi', hit: false },
    { x: 730, n: 'Fagane', hit: true },
  ]
  nodes.forEach((nd, j) => {
    walk +=
      '<rect x="' + nd.x + '" y="131" width="120" height="28" rx="5" fill="' + (nd.hit ? '#d97706' : '#e2e8f0') + '" stroke="' + (nd.hit ? '#d97706' : '#94a3b8') + '" stroke-width="' + (nd.hit ? 2 : 1.1) + '"/>' +
      '<text x="' + (nd.x + 60) + '" y="' + 150 + '" text-anchor="middle" font-size="12" font-weight="' + (nd.hit ? '700' : '400') + '" fill="' + (nd.hit ? '#ffffff' : '#1e293b') + '">' + nd.n + '</text>'
    walk += badge(nd.x + 60, 112, j + 1, nd.hit)
  })

  const failedFixed =
    '<rect x="16" y="306" width="968" height="62" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>' +
    '<text x="32" y="328" font-size="12.5" font-weight="700" fill="#dc2626">THE FAILED QUERY — “is there a track Ekveera–Ghodegoan?” — no such track exists</text>' +
    '<text x="32" y="348" font-size="12" fill="#334155">the matrix: the same single read — cell (E, G) = 0 — failure-proof, O(1); the list: Ekveera’s whole chain walked, Cheladi · Dhamane · Fagane,</text>' +
    '<text x="32" y="360" font-size="12" fill="#334155">all 3 entries read before the ∅ tail can say no — a failed query always pays the full degree.</text>'

  let rowWalk = ''
  const rowVals = [0, 1, 1, 0, 0, 1, 0, 0]
  for (let j = 0; j < 8; j++) {
    const x = 60 + j * 60
    const one = rowVals[j] === 1
    rowWalk +=
      '<rect x="' + x + '" y="422" width="56" height="38" rx="4" fill="' + (one ? '#2563eb' : '#e2e8f0') + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 28) + '" y="' + 446 + '" text-anchor="middle" font-size="' + (one ? 13 : 12) + '" font-weight="' + (one ? '700' : '400') + '" fill="' + (one ? '#ffffff' : '#64748b') + '">' + rowVals[j] + '</text>' +
      badge(x + 28, 408, j + 1, one)
  }

  const degList =
    '<rect x="640" y="422" width="120" height="38" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
    '<text x="700" y="446" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Ambavane</text>' +
    '<rect x="760" y="422" width="86" height="38" rx="5" fill="#d97706"/>' +
    '<text x="803" y="446" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">len 3</text>'

  const strip =
    '<rect x="16" y="548" width="968" height="66" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="570" font-size="12.5" font-weight="700" fill="#1e293b">THE CHOICE IN ONE LINE — the edge test belongs to the matrix: one cell, O(1), failure-proof; the degree belongs to the list: the length, O(1).</text>' +
    '<text x="32" y="590" font-size="12" fill="#334155">And the enumeration — naming u’s neighbours, the verb lesson 8.3 rides — walks the chain in O(deg) reads against the matrix’s O(V) row scan.</text>' +
    '<text x="32" y="608" font-size="12" font-weight="700" fill="#059669">On this map: 1 read against 3 on membership · 1 against 8 on counting · 3 against 8 on enumeration.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The two queries priced: the edge query “is there a track Ambavane–Fagane?” — the matrix answers with one amber cell (A, F) reading 1 in a single fetch, O(1), while the list walks Ambavane’s chain Bhorgiri, Cheladi, Fagane with read badges one, two and three, the hit on the third read, O(degree) = 3; the failed query Ekveera–Ghodegoan costs the matrix the same single read of cell (E, G) = 0 while the list reads Ekveera’s full chain of three before the null tail says no; and the degree query — the matrix walks Ambavane’s row with read badges one through eight, three hits, O(V), against the list’s one read of its length field, len 3, O(1)." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two queries priced — one cell against one walk</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The edge query asks membership; the degree query asks the count. The matrix owns the first, the list the second — the census either way.</text>' +
    '<text x="16" y="76" font-size="13" font-weight="700" fill="#1e293b">THE EDGE QUERY — “is there a track Ambavane–Fagane?”</text>' +
    '<text x="52" y="112" text-anchor="end" font-size="12" font-weight="700" fill="#d97706">A</text>' +
    '<text x="158" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">F</text>' +
    mini +
    '<text x="60" y="268" font-size="12" font-weight="700" fill="#1e293b">the matrix: one cell — M[A][F] = 1 — O(1)</text>' +
    '<text x="60" y="288" font-size="12" fill="#334155">the address: 0 × 8 + 5 — one fetch, found or not</text>' +
    walk +
    '<text x="280" y="196" font-size="12" fill="#334155">the list: walk the chain — Bhorgiri (no) · Cheladi (no) · Fagane (yes — the third read)</text>' +
    '<text x="280" y="216" font-size="12" font-weight="700" fill="#1e293b">three node reads — O(deg(A)) = O(3): the walk is the degree</text>' +
    failedFixed +
    '<text x="16" y="404" font-size="13" font-weight="700" fill="#1e293b">THE DEGREE QUERY — “how many tracks touch Ambavane?”</text>' +
    rowWalk +
    '<text x="60" y="486" font-size="12" font-weight="700" fill="#1e293b">8 cells read, 3 hits — the degree is the row’s sum: O(V)</text>' +
    '<text x="60" y="506" font-size="12" fill="#334155">the square stores pairs, not counts — the answer must be computed by walking</text>' +
    degList +
    '<text x="640" y="486" font-size="12" font-weight="700" fill="#1e293b">the list: the count IS the length — one read at the head: O(1)</text>' +
    '<text x="640" y="506" font-size="12" fill="#334155">the chain itself is never entered to answer the counting question</text>' +
    strip +
    '</svg>'
  )
}

export const blocks82a: Block[] = [
  { kind: 'heading', text: 'One map, two homes — the storage question' },

  {
    kind: 'para',
    text: 'Lesson 8.1 ended at a door. All the words were on the table — vertices, edges, degrees, adjacency, components. Behind the door waited the chapter’s first engineering question. The maintenance map was already drawn and counted: 8 stations, 11 tracks, one component, and a degree census summing to 22 = 2 × 11. But here is the trouble. A drawing is a picture, not a storage. A paper timetable can show every train, true. But you cannot ask a paper timetable a question and get an answer. Paper can hold a picture; a machine cannot put a finger on ink. Picture the desk at seven in the morning, asking “is there a track Ambavane–Fagane?” Nobody can touch ink to answer that. The network must live in cells a machine can read, write and count. And the way those cells are laid out decides what every future question will cost. Lesson 8.1 even booked an appointment for us: the empty diagonal of the map’s square-table storage, promised as a fact to be met again. This lesson keeps that appointment.',
  },

  {
    kind: 'para',
    text: 'How many ways are there to store a graph? Exactly two, and they are the classics. Nearly all of graph engineering is written on one or the other: the traversals of lesson 8.3, the union-find of lesson 8.4, and every ride the Algorithms book takes on them. The first is the **adjacency matrix** — a big square grid of cells, one cell for every ordered pair of stations. Picture the seating chart of a huge wedding hall: one box for every pair of guests. A track runs there? The cell holds a 1. No track? It holds a 0. The maintenance map becomes an 8 × 8 square of 64 cells. The second is the **adjacency list** — one linked chain per station, and each chain names that station’s neighbours, one node at a time. The map becomes 8 chains holding 22 entries between them. Chapter 3’s pointer craft rides here exactly as it did for the railway’s passenger lists. Does either storage add anything new? No. Neither says anything the map does not already say. Each says it in a different shape. And the shape sets the bills.',
  },

  {
    kind: 'para',
    text: 'The method is the chapter’s old friend: census first, price second, choose third. First we build the two storages and count them — the square cell by cell, the chains entry by entry — and print the two censuses side by side. Then comes the space price. The square pays V² = 64 cells, whatever the tracks. The list pays V + 2E = 8 + 22 = 30, because it rides the register. The sparse maintenance map and a dense counterfactual will disagree on that census. Then the two standing queries are priced under both storages, and the choice falls out as arithmetic rather than taste. One thing first, though. Before any price is quoted, the verbs — the things the desk actually does — deserve their names. Can you price a verb nobody has named? Not honestly. Prices without verbs are numbers floating in a vacuum:',
  },

  {
    kind: 'list',
    marker: 'decimal',
    items: [
      'The **edge query** — “is there a track u–v?” — the membership question every routing decision asks first.',
      'The **degree query** — “how many tracks touch u?” — the counting question the maintenance planner asks before sending crews.',
      '**Enumeration** — naming every neighbour of u, one after another: the verb the traversals of lesson 8.3 are made of.',
      '**Insert and sever** — adding a track after the monsoon repairs, cutting one when the flood comes: the maintenance verbs of lesson 8.4.',
      'The **space census** — what the storage costs to hold at all, priced before any verb is asked.',
    ],
  },

  {
    kind: 'terms',
    items: [
      { term: 'adjacency matrix', def: 'The storage that lays the whole graph in a V × V square of cells — think of a giant chessboard. Cell (i, j) holds 1 when a track joins station i to station j, and 0 when none does. The maintenance map’s matrix is 8 × 8 = 64 cells: 22 of them non-zero, 42 of them zero.' },
      { term: 'adjacency list', def: 'The storage that gives each station a linked chain naming its neighbours. It is an array of V heads, one per station. Each head owns the chain of stations joined to it by a track. The maintenance map’s lists hold 22 entries in 8 chains — 11 tracks stored twice, once at each end.' },
      { term: 'symmetric matrix', def: 'A matrix with M[i][j] = M[j][i] for every pair of indices — the square mirrors itself. An undirected graph’s adjacency matrix is always symmetric: one track, two mirrored cells. That is why the map’s 11 tracks write 22 non-zero cells, never 11.' },
      { term: 'the diagonal', def: 'The cells (i, i) of the square — the ones where a row meets its own column. A diagonal cell reads 1 only for a self-track, a track from a station to itself. The maintenance map holds none, so all 8 diagonal cells read 0. This is the empty diagonal lesson 8.1 promised.' },
      { term: 'sparse graph', def: 'Picture a nearly-empty register: many possible pairs, few real tracks. A graph whose edge count sits far below the maximum — only a few of the possible pairs are tracked. The maintenance map tracks 11 of the 28 possible pairs. On sparse maps the list’s price rides far below the square’s, because the entries are few.' },
      { term: 'dense graph', def: 'Picture the register full: almost every possible pair is a real track. A graph whose edge count approaches the maximum C(V, 2) — on 8 stations, 28 tracks, every pair joined. On dense maps the square stops being waste. Nearly every cell is answering a real question.' },
      { term: 'edge query', def: 'The membership question “is there a track u–v?”. The matrix answers with one cell read, O(1), whether the answer is yes or no. The list answers by walking u’s chain, O(deg(u)) — and a failure pays the full degree. This is the query the matrix owns.' },
      { term: 'degree query', def: 'The counting question “how many tracks touch u?”. The list answers by its length — the count IS the length, one read at the head, O(1). The matrix answers by walking u’s row, O(V). This is the query the list owns.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The two storages, stated once',
    text: 'Adjacency matrix: M is a V × V array with M[u][v] = 1 exactly when some track joins u and v, else 0 — for the maintenance map, 64 cells, 22 ones, 42 zeros, the diagonal empty. Adjacency list: Adj is an array of V heads, and Adj[u] is the chain of u’s neighbours in the chapter’s fixed order — 8 heads, 22 entries, the track u–v stored in both Adj[u] and Adj[v]. One map, two geometries: a square that answers “which pairs?” by position, and a bundle of chains that answers “who stands next to me?” by walking. In five-year-old words: the matrix is one big board of little boxes. Every pair of stations gets its own box, and the box says 1 (a track) or 0 (no track). The list is one little string of name beads per station — each bead a neighbour’s name. The board answers by pointing at a box. The strings answer by walking the beads. Same map, two ways to keep it — that is the whole lesson.',
  },

  { kind: 'heading', text: 'The adjacency matrix — the whole map in one big square' },

  {
    kind: 'para',
    text: 'Let us build the square honestly, cell by cell. First fix the order. The chapter reads the stations alphabetically — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — and gives them the initials A through H, the initials every census in this chapter reuses. Is that order a law? No. It is a convention. Any fixed order builds a legal matrix, but one fixed convention makes every census reproducible, and the alphabetical one is the chapter’s. The square is then 8 rows by 8 columns: 64 cells, one for every ordered pair of stations. Each cell is a tiny box that holds one number. Every one of them is born 0. Now walk the register of 11 tracks and write. The track Ambavane–Bhorgiri writes a 1 at (A, B) and a 1 at (B, A) — the symmetric pair. The track Ambavane–Cheladi writes (A, C) and (C, A). And so on through all eleven. Each track writes two cells, its mirror image. And no track ever touches the diagonal, because no track joins a station to itself.',
  },

  {
    kind: 'para',
    text: 'The census of the square is three numbers and one law. Count with me. 64 cells in all — 8 × 8, the whole map and nothing but the map. 22 non-zero — exactly 2 × 11, the symmetric pairs, no more and no fewer. 42 zero — the trackless pairs, stored exactly as faithfully as the tracked ones. And the law: the diagonal, the eight cells (A, A) through (H, H), is empty. Why? Because the map holds no self-tracks. No station is its own neighbour. That is the fact lesson 8.1 defined and left on deposit for exactly this paragraph. The square is also symmetric: M[i][j] = M[j][i] at every position. That symmetry is the matrix’s way of saying the network is undirected. A track from Ambavane to Fagane is a track from Fagane to Ambavane, and the square stores that one fact twice, once in each cell of the pair. Undirectedness is not an afterthought of the storage. It is the storage’s most visible feature. Count the boxes once, and every box is counted — that is the square’s honesty.',
  },

  {
    kind: 'figure',
    caption: 'The 8 × 8 adjacency matrix of the maintenance map: rows and columns in the station order A through H; the 22 non-zero cells in blue — 2 × 11, the symmetric pairs — and the 42 zeros in grey; the empty diagonal dashed amber, the stored fact that no station tracks to itself. The amber-outlined pair (A, F) and (F, A) witnesses one track, two cells: the ring’s closing track Ambavane–Fagane. The row-sum chips at the square’s right edge carry the degree census 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2.',
    svg: ds82MatrixSvg(),
  },

  {
    kind: 'table',
    caption: 'The row-by-row census of the square: every row’s non-zero cells written out, and the row sum read beside. The column census is this same table transposed — the symmetry does the work.',
    head: ['Row (station)', 'The row’s non-zero cells', 'Row sum — the degree'],
    rows: [
      ['A · Ambavane', '(A, B) · (A, C) · (A, F)', '3'],
      ['B · Bhorgiri', '(B, A) · (B, D)', '2'],
      ['C · Cheladi', '(C, A) · (C, E) · (C, H)', '3'],
      ['D · Dhamane', '(D, B) · (D, E) · (D, G)', '3'],
      ['E · Ekveera', '(E, C) · (E, D) · (E, F)', '3'],
      ['F · Fagane', '(F, A) · (F, E) · (F, G)', '3'],
      ['G · Ghodegoan', '(G, D) · (G, F) · (G, H)', '3'],
      ['H · Hadshi', '(H, C) · (H, G)', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Read any row, and lesson 8.1’s degree census falls out for free. Ambavane’s row sums to 3 — the census said degree 3. Bhorgiri’s sums to 2, and Hadshi’s sums to 2. The six other stations’ rows sum to 3 apiece. Add all eight row sums: 22 = 2 × 11. That is the handshake lemma, re-derived straight from the square. Every track wrote two cells, so the square’s ones count the register exactly twice. The matrix also inherits the oldest craft in the book. It is chapter 2’s two-dimensional array — a contiguous line of cells in memory — and any cell (i, j) is reached by one multiply and one add: the row-major address i × 8 + j. The cell (A, F) sits at address 0 × 8 + 5 = 5. Its mirror (F, A) sits at 5 × 8 + 0 = 40. Every such read is one arithmetic and one fetch — the O(1) that the query pricing of this lesson’s final section will call the matrix’s signature.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-MATRIX — the register written into the square',
    lines: [
      { code: 'BUILD-MATRIX(V, E)', note: 'V stations in the fixed order, E the track register' },
      { code: '  M[0..V-1][0..V-1] ← 0 everywhere', note: '64 cells born zero — the square is paid in full before a track is read' },
      { code: '  for each track {u, v} in E:', note: 'eleven walks — the register read once, as a ledger' },
      { code: '    M[u][v] ← 1', note: 'the cell (A, F) at the address 0 × 8 + 5' },
      { code: '    M[v][u] ← 1', note: 'the mirror (F, A) at 5 × 8 + 0 — one track, two cells' },
      { code: '  return M', note: '22 ones · 42 zeros · the diagonal never touched' },
    ],
    note: 'The build never writes the diagonal, because no self-track exists to write it. The register is read once and the square is written twice per track — the doubling the census counts, and the same doubling the handshake counted on lesson 8.1’s degree plate.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. Ambavane’s row, written one cell at a time',
    steps: [
      'Take the square as it is born: 64 zeros, with the register of 11 tracks waiting. Now write the top row — row A, Ambavane’s row.',
      'So, walk the register and look for tracks touching Ambavane. It names three: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane — the last of them the ring of five’s closing track.',
      'Now, write the cells: (A, B) ← 1, (A, C) ← 1, (A, F) ← 1. The other five cells of the row stay 0: (A, D), (A, E), (A, G), (A, H), because no track runs there — and (A, A), because no self-track exists at all.',
      'Check the row as it reads: 0 1 1 0 0 1 0 0 — three 1s among eight cells. And the column census reads the same three down column A: cell (A, B) is mirrored by (B, A), and so on. That is the symmetry at work.',
      'Hence the row’s sum is 3 — Ambavane’s degree, read off the square with no other information. And the eight rows together sum to 22 = 2 × 11: the handshake, stored in a geometry of cells.',
    ],
    answer: 'Row A reads 0 1 1 0 0 1 0 0 — ones at B, C and F, sum 3: the degree census stored as a row, and the whole square’s rows summing to 22 = 2 × 11.',
  },

  {
    kind: 'derivation',
    title: 'The 64-cell audit — every cell accounted',
    statement: 'The 8 × 8 square’s 64 cells split exactly into the empty diagonal, the tracked pairs and the trackless pairs — nothing else exists, and the three counts close.',
    steps: [
      {
        label: 'The diagonal',
        formula: '8',
        explanation: 'The cells (i, i), one per station. All of them read 0, because the map holds no self-tracks. The empty diagonal is a stored fact, not an accident of layout.',
      },
      {
        label: 'The off-diagonal',
        formula: '64 - 8 = 56 = 2 \\times 28',
        explanation: 'The remaining cells come in symmetric pairs, one pair for every unordered pair of stations. There are C(8, 2) = 8 × 7 / 2 = 28 possible pairs, two cells each.',
      },
      {
        label: 'The tracked pairs',
        formula: '2 \\times 11 = 22',
        explanation: 'Eleven tracks, and each one writes its symmetric pair of 1s. That gives 22 non-zero cells — the census the figure prints in blue.',
      },
      {
        label: 'The trackless pairs',
        formula: '56 - 22 = 34 = 2 \\times 17',
        explanation: 'The off-diagonal zeros: seventeen pairs of stations share no track, two cells each. Add the diagonal, and 34 + 8 = 42 zero cells. The audit closes: 22 + 42 = 64.',
      },
    ],
    result: 'Every one of the 64 cells is accounted: 22 non-zero (2 × 11), 42 zero (34 off-diagonal plus the 8-cell empty diagonal), and 22 + 42 = 64. The audit also fixes the pairing arithmetic the examiner reuses: 28 possible pairs, 11 tracked, 17 trackless.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The square is the map’s whole ledger — waste included',
    text: 'The matrix does not store the tracks themselves. It stores the answer to “is there a track between i and j?” for every ordered pair, all at once. That completeness is its power. No question about any pair can surprise it, because every pair already owns its cell. And that completeness is also its bill: the 42 zeros are stored as faithfully as the 22 ones, and the square would hold 64 cells even if every track were severed tonight. In the square, position is meaning. The pair (Ekveera, Ghodegoan) owns its cell whether or not a track runs there, and reading that one cell answers the question without walking anything at all. The final section prices exactly this power — the edge query, answered in one read, failure-proof. The space section prices exactly this bill.',
  },

  {
    kind: 'example',
    title: 'Illustration 2. One track, two cells — the ring’s closing track, stored twice',
    steps: [
      'Take the track the ring of five owns as its closing move: Ambavane–Fagane. The walk Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane ends by riding it home.',
      'So, its life inside the matrix: BUILD-MATRIX meets it in the register and writes two cells — (A, F) and (F, A). The first sits at the row-major address 0 × 8 + 5 = 5. The second sits at 5 × 8 + 0 = 40.',
      'Now, the honest question: why two? Because the square looks directed while the map is not. Cell (A, F) answers “asked at Ambavane, is Fagane one hop away?” And cell (F, A) answers the same question asked at Fagane. One track, two questions, two cells.',
      'Check the census: neither cell could be spared. Drop one, and its question becomes unreadable in one step. Keep one and derive the other, and you are leaning on the symmetry M[i][j] = M[j][i] — which is exactly the doubling, stored honestly rather than assumed.',
      'Hence the 22: eleven tracks × two cells each. It is the same 2E the handshake counted as degrees — now counted as a storage census.',
    ],
    answer: 'The track Ambavane–Fagane lives at (A, F) and (F, A) — addresses 5 and 40 — one track, two cells; eleven such tracks give the square its 22 non-zero cells.',
  },

  {
    kind: 'para',
    text: 'The square now stands: complete, symmetric, 64 cells. 22 of them carry information the map has, and 42 carry information the map has not. Both kinds are answers — that is why the zeros are stored at all. But the square is not the only shape. It is not even the shape the rest of this chapter will ride. The same register can be stored without ever naming a trackless pair. No zero anywhere. No cell for any pair that lacks a track. That storage is the list, and it is chapter 3’s craft from the first pointer to the last null tail.',
  },
]

/* Seat 8.2 — “Representations: Matrix versus List”. Part B: the MIDDLE
   third — THE LIST (pin B02: the adjacency list’s 22 entries, 11 tracks
   × 2 directions, the undirected storage doubled and named honestly —
   Ambavane’s [Bhorgiri, Cheladi, Fagane] and the rest of the census,
   chapter 3’s pointer craft riding, the alphabetical order convention
   that 8.3’s walks read) and THE SPACE PRICE (pin B03: the dense
   matrix V² = 64 cells whatever the tracks against the sparse list’s
   V + 2E = 30 — 22 entries riding the register; the sparse maintenance
   map’s census 22 against 64; the dense counterfactual’s 28 tracks,
   56 non-zero cells and the tie 8 + 56 = 64, the matrix’s zeros become
   honest structure). */

export const blocks82b: Block[] = [
  { kind: 'heading', text: 'The adjacency list — chapter 3’s pointer craft rides again' },

  {
    kind: 'para',
    text: 'The other storage begins from the other side of the question. The square answers “which pairs?” by position. The list answers “who stands next to me?” by naming — and it never names a neighbour that does not exist. Build it with me. Picture each station master keeping his own little list of the stations he can reach in one hop. Make an array of V = 8 heads, one per station, in the same fixed alphabetical order as the square’s rows. Each head owns a linked chain, and the chain’s nodes name, one node per entry, every station joined to it by a track. Ambavane’s head owns the chain Bhorgiri → Cheladi → Fagane. Bhorgiri’s owns Ambavane → Dhamane. Hadshi’s owns Cheladi → Ghodegoan. This is chapter 3’s pointer craft exactly — the same node, the same next arrow, the same null tail — now doing graph work. The chains ARE the map’s adjacency, stored as “reachable from here”. Not one cell anywhere is spent on a pair that lacks a track.',
  },

  {
    kind: 'para',
    text: 'Before anything else, the doubling must be named, because it is the list’s signature fact: an undirected graph’s list stores every track twice. The track Ambavane–Fagane lives as the node Fagane in Ambavane’s chain. It also lives as the node Ambavane in Fagane’s chain. Eleven tracks × two directions each = 22 entries — the undirected storage doubled, and named honestly. Here is the full census, head by head. Ambavane’s chain holds 3 entries. Bhorgiri’s holds 2. Cheladi’s holds 3, Dhamane’s 3, Ekveera’s 3, Fagane’s 3, Ghodegoan’s 3, Hadshi’s 2. The sum is 22 = 2 × 11 — the handshake lemma again, now a chain-length census. And the order inside each chain is alphabetical. That is the convention this chapter fixes. Any order is a legal list, but the fixed convention is what makes the censuses reproducible. Lesson 8.3’s breadth-first walk from Ambavane meets the neighbours as Bhorgiri, Cheladi, Fagane precisely because that is this chain’s order. The whole traversal discipline is reproducible off the page for exactly that reason.',
  },

  {
    kind: 'figure',
    caption: 'The adjacency list of the maintenance map: eight head boxes — one per station, in the fixed order — each owning the linked chain of its neighbours, drawn with chapter 3’s pointer craft: node, arrow, null tail. The length chips read 3 · 2 · 3 · 3 · 3 · 3 · 3 · 2 — the degree census — and the entries total 22 = 11 tracks × 2 directions, the undirected doubling the panel names honestly.',
    svg: ds82ListSvg(),
  },

  {
    kind: 'table',
    caption: 'The list census: every head, its chain of neighbours in the chapter’s alphabetical order, and its length. The lengths are the degree census; their sum is 22 = 2 × 11 — the same handshake the square’s rows counted.',
    head: ['Head (station)', 'Its chain of neighbours', 'Length — the degree'],
    rows: [
      ['Ambavane', 'Bhorgiri → Cheladi → Fagane', '3'],
      ['Bhorgiri', 'Ambavane → Dhamane', '2'],
      ['Cheladi', 'Ambavane → Ekveera → Hadshi', '3'],
      ['Dhamane', 'Bhorgiri → Ekveera → Ghodegoan', '3'],
      ['Ekveera', 'Cheladi → Dhamane → Fagane', '3'],
      ['Fagane', 'Ambavane → Ekveera → Ghodegoan', '3'],
      ['Ghodegoan', 'Dhamane → Fagane → Hadshi', '3'],
      ['Hadshi', 'Cheladi → Ghodegoan', '2'],
    ],
  },

  {
    kind: 'para',
    text: 'Two censuses, one register. The square’s row sums and the chains’ lengths are the same eight numbers — 3, 2, 3, 3, 3, 3, 3, 2. Why? Both count the same incidences: the station-touches-a-track pairs of lesson 8.1’s handshake plate. The square counts them in cells. The list counts them in nodes. Neither can disagree with the other without disagreeing with the map. What differs is access — how you reach the number you want. In the square, Ambavane’s degree is stored nowhere. It must be walked out of the row, eight cells read one after another. In the list, the degree IS the chain’s length — the count lives at the head, one read away, the way a length lives at the head of chapter 3’s lists. That single difference is one of the two query prices of the final section. Hold the contrast now, in one sentence: the square stores pairs and leaves degrees to be computed; the list stores neighbours and gives degrees away.',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-LIST — the register written into the chains',
    lines: [
      { code: 'BUILD-LIST(V, E)', note: 'the same register, the other geometry' },
      { code: '  Adj[0..V-1] ← empty head, length 0', note: 'eight heads born empty — nothing paid ahead of the tracks' },
      { code: '  for each track {u, v} in E:', note: 'the register read once, as in the square’s build' },
      { code: '    insert v at the head of Adj[u]', note: 'one node, one pointer write — chapter 3’s head insert' },
      { code: '    insert u at the head of Adj[v]', note: 'the same track’s second home — the doubling, honest' },
      { code: '  return Adj', note: '8 heads · 22 entries · no cell ever names a trackless pair' },
    ],
    note: 'Head-insertion lands each newcomer at the chain’s front, so the arrival order is reversed inside the chain; the chapter’s alphabetical convention is one ordering pass away — the price of censuses that reproduce, and lesson 8.3’s walks ride the result.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. Dhamane’s chain, built one entry at a time',
    steps: [
      'Take Dhamane’s head, born empty. Walk the register for tracks touching Dhamane: it names three — Bhorgiri–Dhamane, Dhamane–Ekveera, Dhamane–Ghodegoan.',
      'So, the entries, in the chapter’s order: Bhorgiri, from the track Bhorgiri–Dhamane; Ekveera, from Dhamane–Ekveera; Ghodegoan, from Dhamane–Ghodegoan. Three nodes, each a name and a pointer, threaded onto one chain: Bhorgiri → Ekveera → Ghodegoan → ∅.',
      'Now, the mirrors: each entry has a twin. Dhamane’s node sits in Bhorgiri’s chain, in Ekveera’s chain, and in Ghodegoan’s chain. Dhamane’s three tracks contribute six entries in all: three here, three at their far ends.',
      'Check the length: 3 entries = Dhamane’s degree 3. The census’s number is now read as a chain length rather than a row sum — the same number the square’s row D walked eight cells to compute.',
      'Hence the arithmetic either way: Dhamane contributes 3 to the entry census, and the eight stations’ contributions sum to 22 = 2 × 11. Every track has been counted at both its ends — exactly what the handshake demands of any honest storage.',
    ],
    answer: 'Dhamane’s chain reads Bhorgiri → Ekveera → Ghodegoan — three entries, Dhamane’s degree 3 — and its three tracks contribute six entries in all: three on this chain, three on the chains of their far ends.',
  },

  {
    kind: 'para',
    text: 'Where does chapter 3’s craft live on, concretely? The head array is contiguous — chapter 2 again — so reaching station u’s chain is one indexed read, the same arithmetic the square used to find a cell. But the chains themselves are nodes joined by pointers, and the nodes live wherever the allocator pleased. A chain is not a row of adjacent cells. It is a trail of reads, one pointer-hop at a time — exactly the trade chapter 3 priced between arrays and linked lists. The verbs price out accordingly. A new track after the monsoon repairs is two head-inserts on the list — O(1) each, no walking — against two cell-writes on the square, also O(1). Insertion is a tie. Severing a track is different: the flood of lesson 8.4 will sever four. On the list, each sever is two walks, O(deg) each, to find and unlink the node. On the square it is two plain cell-writes. Deletion favours the square. And enumeration — naming every neighbour of u, the verb the traversals ride — walks the chain in deg(u) reads, against the square’s full V = 8 row scan. Enumeration favours the list, and lesson 8.3 is built on that verb.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The doubling is the design, not a mistake',
    text: 'A directed one-way system would store each track once — 11 entries for this map. The undirected map stores 22. Why? Every track must be findable from either end, and each head answers “who stands next to me?” with no one else’s help. Here is the examiner’s version of the trap: “the map holds 11 tracks, so the list holds 11 entries.” No — it holds 22, the same 2E the handshake counts on the degree plate. The doubling also prices the space census honestly, before the next section states it: 2E entries plus the V heads — 22 + 8 = 30 on this map — against the square’s fixed 64. And when the flood severs a track, both of its entries must go: one unlink per end, or the storage stops agreeing with the register.',
  },

  { kind: 'heading', text: 'The space price — 64 cells against 22 entries' },

  {
    kind: 'para',
    text: 'Now price the two storages as memory. The first honest observation is the asymmetry: the two prices depend on different things. Think of two storerooms. One is sized by the stations alone. The other grows only when a new track is laid. The square’s price is V² = 64 cells. Full stop. There is no dependence on the register at all. The station count alone sizes it: the square exists because the 8 stations exist. It would hold its 64 cells if the register were empty. It would hold them with the current 11 tracks. It would hold them with all 28 possible pairs. The tracks decide only which cells read 1. The list’s price is V + 2E = 8 + 22 = 30 — the heads plus the entries — and it rides the register. Sever every track, and the list holds its 8 empty heads and nothing else. Add a track, and the entries grow by two. On the maintenance map the list wins the census before the heads are even charged: 22 entries against 64 cells. With the heads charged, the census reads 30 against 64 — a win of more than half.',
  },

  {
    kind: 'formula',
    name: 'The two space prices',
    latex: '\\text{matrix: } V^2 = 8^2 = 64 \\;\\text{cells} \\qquad \\text{list: } V + 2E = 8 + 22 = 30 \\;\\text{heads and entries}',
    note: 'The matrix’s price is the square of the station count. The list’s price rides the register. The chapter counts cells and entries, and it names its units: a matrix cell is one bit; a list entry is a reference and a pointer — heavier per unit, fewer of them. The census is honest only while its units are named with it.',
  },

  {
    kind: 'derivation',
    title: 'Why the square pays V² whatever the tracks',
    statement: 'The matrix’s storage bill is fixed by V alone, independent of E — and the reason is structural, not implementational.',
    steps: [
      {
        label: 'What a cell is',
        formula: '(i, j) \\;\\text{for every ordered pair}',
        explanation: 'The square must own a cell for every ordered pair of stations. Its one verb is “read the cell (i, j)”, so the answer must have an address — whether or not a track runs there.',
      },
      {
        label: 'Count the pairs',
        formula: 'V^2 = 8 \\times 8 = 64',
        explanation: 'Eight stations in the fixed order give 8 × 8 = 64 ordered pairs. That is 64 cells — the bill in full, decided the moment the station list is fixed.',
      },
      {
        label: 'The tracks only paint',
        formula: '22 + 42 = 64',
        explanation: 'The register decides which cells read 1 — 22 of them. But painting a cell costs nothing beside owning it: the 42 zeros are stored exactly like the 22 ones, and emptying a cell does not unpay it.',
      },
      {
        label: 'The list’s contrast',
        formula: 'V + 2E = 30',
        explanation: 'The list owns only what exists: 8 heads, because 8 stations exist; 22 entries, because 11 tracks × 2 directions exist. Trackless pairs are simply absent — never stored, never paid for.',
      },
    ],
    result: 'The square pays V² = 64 whatever the register holds; the list pays V + 2E = 30, growing and shrinking with the tracks. On the maintenance map the difference is the census of waste: 42 cells the map never uses, against a storage that skipped them all.',
  },

  {
    kind: 'table',
    caption: 'The space census on the maintenance map. The matrix’s 64 cells are decided by the 8 stations alone; the list’s 30 ride the 11 tracks. The map tracks 11 of the 28 possible pairs — the sparse regime, where the list’s win is largest.',
    head: ['Storage', 'What is stored', 'The price on this map', 'What the price depends on'],
    rows: [
      ['The adjacency matrix', 'every ordered pair of stations — 64 cells: 22 ones, 42 zeros, the diagonal empty', '64 cells', 'V alone — 8²'],
      ['The adjacency list', 'the heads and the neighbour entries — 8 heads, 22 entries, nothing for trackless pairs', '30 (22 in entries alone)', 'V and E — 8 + 2E'],
    ],
  },

  {
    kind: 'para',
    text: 'The honest engineer immediately asks the counterfactual: what if the map were dense? Picture it. The valley doubles its fleet and tracks every possible pair — C(8, 2) = 8 × 7 / 2 = 28 tracks. The busiest possible register: every station joined to every other. The square would then carry 56 non-zero cells — 2 × 28 — and only its 8 diagonal cells would read 0. That is the empty diagonal: honest structure, the only zeros left in the square, saying truthfully that no station tracks to itself. The list’s entries would rise to 2E = 56, and with its 8 heads the census would read 8 + 56 = 64 — the tie, exact to the cell. So the list’s win on the maintenance map — 30 against 64 — was never a law about lists. It was a fact about this map’s sparsity: the 11 of 28 possible pairs it actually tracks. As the register fills toward the maximum, the two storages converge. The square’s completeness stops looking like waste. When nearly every pair is tracked, nearly every cell is answering a real question — and the zeros that remain are the diagonal’s honest “no self-tracks”.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: '“The list is smaller” — true on this map, not a law',
    text: 'The standing error is to memorise “lists are smaller” as if it were the representation’s definition. It is not. The honest law has two clauses. Clause one: in the census of units, the list never loses. A simple network can hold at most C(V, 2) tracks, so V + 2E can never exceed V + 2 × C(V, 2) = V². On eight stations that reads 8 + 56 = 64 = 8² — the exact tie of the dense counterfactual. Clause two: in real memory, the units are not equal. A matrix cell is a single bit, while a list entry is a reference and a pointer — a machine word or two of storage apiece. So the dense square’s 64 light cells and the dense list’s 56 heavy entries are not the same purchase, and the hardware census can favour the square well before the counting tie. Say what you mean. The list wins on sparse maps because the entries are few. The square wins on dense maps because its cells are light and all of them work. “Smaller” is a census with named units, not a birthright.',
  },

  {
    kind: 'para',
    text: 'Space, though, is only half the bill. On the sparse maintenance map it is even the less interesting half, because the list’s win there is comfortable and uncontested. The contested ground is the queries. The two storages answer the network’s two standing questions at prices that point in opposite directions. And the two maintenance verbs — inserting a track, severing one — price differently as well. So which storage should the valley’s desk choose? That depends entirely on which questions the desk asks more often. Pricing the questions, one read at a time, is the business of the final section.',
  },
]

/* Seat 8.2 — “Representations: Matrix versus List”. Part C: the LAST
   third — THE QUERIES PRICED (pins B04, B05: the edge query — the
   matrix’s one-cell read O(1), failure-proof, against the list’s chain
   walk O(deg), the failed query Ekveera–Ghodegoan paying the full
   degree 3; the degree query — the list’s one-read length O(1) against
   the matrix’s 8-cell row walk with 3 hits), the CHOICE TABLE on one
   plate (pin B06) and the door to lesson 8.3’s traversals — plus the
   quiz (pinned key [1, 3, 0, 4, 0]) and the exercises (7 questions
   across L1/L2/L3) with the two SOLUTION builders from part A:
   ds82SpacePriceSvg() (the 64-vs-22 census) and ds82QuerySvg() (the
   two queries priced). */

export const blocks82c: Block[] = [
  { kind: 'heading', text: 'The queries priced — one cell read against one walk' },

  {
    kind: 'para',
    text: 'Two questions dominate the desk’s day, and every network application asks them at scale. The first is the edge query — “is there a track u–v?” — the membership question. The parcels desk asks it before routing anything anywhere. It is also the first question any algorithm touching the network asks. The second is the degree query — “how many tracks touch u?” — the counting question. The maintenance planner asks it before sending crews. Any algorithm that budgets work by station asks it as well. Price both questions under both storages, and the choice stops being taste and becomes arithmetic. Four numbers, two winners, one plate.',
  },

  {
    kind: 'para',
    text: 'Under the square, the edge query is one read. Ask it: “Is there a track Ambavane–Fagane?” The machine computes the address 0 × 8 + 5, fetches cell (A, F), and reads 1. Yes — one arithmetic, one fetch, O(1). The failure case prices identically, and this is the square’s quiet strength. Ask “is there a track Ekveera–Ghodegoan?” The machine reads cell (E, G), finds 0, and answers no in the same single read. The square cannot be made to walk, because the answer’s address exists before the question is asked — whatever the answer turns out to be. Under the list, the same query is a walk. Ambavane’s chain is read node by node. Bhorgiri — not Fagane. Cheladi — not Fagane. Fagane — yes, on the third read: O(deg(A)) = 3. And the failure case prices the walk’s worst. Ekveera’s chain holds Cheladi, Dhamane and Fagane. All three are read. None is Ghodegoan. Only the null tail can say no. A failed membership query always pays the full degree — every entry, every time.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. “Is there a track Ambavane–Fagane?” — the price both ways',
    steps: [
      'Take the query as the parcels desk asks it, and price the square first. The address of (A, F) is 0 × 8 + 5 = 5 — one multiply, one add.',
      'So, the read: cell 5 of the row-major line holds 1. The answer is yes, in one fetch, O(1). The mirror (F, A) at address 40 was never needed, because the question was asked at Ambavane.',
      'Now, the same query under the list. Ambavane’s head is read, and the chain is walked: Bhorgiri, read, not Fagane (1); Cheladi, read, not Fagane (2); Fagane, read — yes (3).',
      'Check the count: three node reads against one cell read — O(deg(A)) = 3 against O(1). The walk could only have been longer for a station of higher degree. On this map the maximum degree is 3, so three reads is the worst the list can pay.',
      'Hence the first price of the choice plate: the edge query belongs to the square — one cell, found or not. The list pays its own degree for every membership question, and would pay it even to answer yes.',
    ],
    answer: 'The square answers in one read — cell (A, F) = 1, O(1); the list walks Ambavane’s three entries — Bhorgiri, Cheladi, Fagane — and answers yes on the third read, O(deg(A)) = 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The failed query — Ekveera–Ghodegoan pays the full degree',
    steps: [
      'Take the negative question. No track joins Ekveera and Ghodegoan. The two stations sit two hops apart through Dhamane — Ekveera → Dhamane → Ghodegoan — but no single track runs between them.',
      'So, the square prices it. The cell (E, G) sits at the address 4 × 8 + 6 = 38. One fetch reads 0, and the answer is no. The failure cost exactly what a success would have cost: one read.',
      'Now, the list prices it. Ekveera’s chain is walked: Cheladi, read, not Ghodegoan (1); Dhamane, read, not Ghodegoan (2); Fagane, read, not Ghodegoan (3); the null tail, read — no.',
      'Check the arithmetic of the failure: all 3 entries read — the full degree, deg(Ekveera) = 3 — because nothing but the tail can end the walk. A failed membership query cannot stop early, ever.',
      'Hence the honest asymmetry. The square’s O(1) is failure-proof: the cell’s address never depended on the answer. The list’s failure is its worst case — the degree paid in full. On this map that is 3 reads against 1. On a hub of degree d it is d against 1, the price the walk cannot refuse.',
    ],
    answer: 'The failed query costs the square one read — cell (E, G) = 0, O(1) — and the list its full degree: all three of Ekveera’s entries read before the null tail can say no.',
  },

  {
    kind: 'algorithm',
    title: 'THE TWO QUERIES UNDER BOTH STORAGES — four verbs, four prices',
    lines: [
      { code: 'EDGE-MATRIX(M, u, v): return M[u][v]', note: 'one address, one fetch — O(1), found or not' },
      { code: 'EDGE-LIST(Adj, u, v):', note: 'the walk — the list’s only way to membership' },
      { code: '  x ← Adj[u].head', note: 'Bhorgiri’s node first, for Ambavane’s query' },
      { code: '  while x ≠ NIL and x.neighbour ≠ v:', note: 'read, mismatch, hop — the pointer craft of chapter 3' },
      { code: '    x ← x.next', note: 'Cheladi, then Fagane — three reads when v is Fagane' },
      { code: '  return x ≠ NIL', note: 'the tail is the only “no” — a failure pays the full degree' },
      { code: 'DEG-MATRIX(M, u): count ← 0', note: 'no cell holds the degree — it must be computed' },
      { code: '  for j in 0..V-1: count ← count + M[u][j]', note: 'the row walk — 8 cells read, 3 hits, O(V)' },
      { code: 'DEG-LIST(Adj, u): return Adj[u].length', note: 'the count IS the length — one read at the head, O(1)' },
    ],
    note: 'The four prices on one plate: the square owns membership — one cell either way; the list owns the degree — its length field. A bare chain with no length field still answers the degree in O(deg(u)) reads, under the square’s O(V) on this map, but the census keeps the field and the O(1).',
  },

  {
    kind: 'para',
    text: 'The degree query reverses the ownership. Under the list, the count IS the length. The desk reads Ambavane’s head, and the length field answers 3 — one read, O(1), with the chain itself never entered. Under the square, no cell holds the degree. Why? The square stores pairs, not counts. The degree is the row’s sum, and summing means reading. The count is hiding in the row, and reading is the only way to find it. Ambavane’s row is scanned cell by cell — (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0. Eight cells read, three hits counted, O(V). The census is exact on this map: 1 read against 8. And the square’s bill grows with the station count — V reads for every degree question, on any map whatever — while the list’s stays at one read whatever the map.',
  },

  {
    kind: 'example',
    title: 'Illustration 6. Ambavane’s degree — the price both ways',
    steps: [
      'Take the counting question, and price the list first. The desk reads Ambavane’s head, and the length field answers 3 — one read, O(1). The chain of Bhorgiri, Cheladi and Fagane is never entered.',
      'So, the square’s turn. No cell holds the answer — the degree is the row sum. So the desk reads row A cell by cell: (A, A) 0, (A, B) 1, (A, C) 1, (A, D) 0, (A, E) 0, (A, F) 1, (A, G) 0, (A, H) 0.',
      'Now, the count: eight cells read, three 1s found. It is the census’s degree 3 — but paid in 8 reads, O(V).',
      'Check the contrast at the map’s quietest station. Hadshi’s degree 2 costs the list the same single read of its length field. It costs the square the same 8-cell scan of row H. The square’s degree bill is V reads whatever the degree; the list’s is one read whatever the degree.',
      'Hence the second price of the choice plate: the degree query belongs to the list, and it is not a close call. The square computes what the list stores.',
    ],
    answer: 'The list answers 3 in one read — the length IS the degree; the square reads all eight cells of row A and counts 3 hits — one read against eight, O(1) against O(V).',
  },

  {
    kind: 'table',
    caption: 'The choice plate: the census of prices on the maintenance map. The square owns the membership question; the list owns the degree and the neighbourhood; the traversal door — the verb lesson 8.3 rides — prices the whole map at O(V + E) on the list against O(V²) on the square.',
    head: ['The verb', 'The adjacency matrix', 'The adjacency list'],
    rows: [
      ['Space', 'V² = 64 cells, whatever the tracks', 'V + 2E = 30 — 22 entries + 8 heads'],
      ['The edge query (“track u–v?”)', 'one cell read — O(1), failure-proof', 'the chain walk — O(deg(u)); a failure pays the full degree'],
      ['The degree query (“tracks touching u?”)', 'the row walk — O(V): 8 cells read for 3 hits', 'the length at the head — O(1): the count IS the length'],
      ['Enumerating u’s neighbours', 'scan the row — O(V) per station', 'walk the chain — O(deg(u)) reads'],
      ['The traversal door (8.3)', 'every enumeration is V cells — O(V²) over the map', 'every entry once — O(V + E): 8 + 11 = 19 touches'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the plate the way a desk reads it — by workload, not by taste. Ask one question first: what does this desk do all day? A membership-heavy desk buys the square. It routes parcels, and every label asks “track u–v?” before anything else. It buys the square even on the sparse map, because the O(1) edge test does not care how empty the register is. A walk-heavy desk buys the list. It plans inspection rounds that name neighbourhood after neighbourhood, and every enumeration walks deg(u) entries against the square’s full row of V. And the traversal door settles the chapter’s own choice. The walks of lesson 8.3 live on the lists, where the whole map is enumerated in V + E = 19 touches. On the square, the same reach would cost V² = 64 cell scans. So the maintenance desk — sparse map, walk-dominated work — chooses the list. A dense parcel hub with a membership-heavy day would choose the square. Neither choice is a law, and the plate is the reason.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — the representation census',
    text: 'The Section 4 register carries this whole lesson as standing families, and every member is census arithmetic. The cell census: an undirected network’s matrix holds twice the register in non-zero cells — 22 non-zero means 11 tracks — and a diagonal 1 means a self-track. This map’s diagonal is empty: none exist. The space census: V² against V + 2E. Know both prices, and know which variable each depends on. The dense tie V + 2 × C(V, 2) = V² is a favourite, and on 8 stations it reads 8 + 56 = 64. The query census: which storage answers the edge test in O(1)? The matrix. Which answers the degree in O(1)? The list, at its head. Swapping the two owners is the standing trap. The traversal census: a walk over the list costs O(V + E); over the square, O(V²). Price the storage before choosing the algorithm. And the after-state census: a severed track is two cell-writes on the square, two unlinks on the list — the flood family of lesson 8.4, priced here.',
  },

  { kind: 'heading', text: 'The choice — and the door to the walks' },

  {
    kind: 'para',
    text: 'The lesson’s censuses assemble into one paragraph. The same register of 8 stations and 11 tracks stores twice. Once as a 64-cell square: 22 ones, 42 zeros, the diagonal empty. Once as 8 chains holding 22 entries — the undirected doubling, named honestly. The space census: 64 cells whatever the tracks, against 30 heads-and-entries riding the tracks. That is the list’s win on the sparse map, and the exact tie on the dense one: 8 + 56 = 64. The query census: the square’s one-cell edge test, failure-proof; the list’s one-read degree — the count IS the length; enumeration walking the chain while the square scans its row. Neither storage wins outright. Each owns one verb and rents the other, and the engineering choice is a workload question the plate prices. One honest footnote completes the picture. A third storage exists between the two: an adjacency set per row — chapter 7’s hash, answering membership without the square’s space. The trade it makes is exactly this lesson’s trade, priced on the same two queries. The chapter prices the two canonical storages and leaves the hybrid as a named door.',
  },

  {
    kind: 'para',
    text: 'The chapter’s road runs on from here along the list. Lesson 8.3 asks the walk question — reach, and in what order. Its two disciplines read exactly the chains of this lesson, in exactly their alphabetical order. The queue’s breadth-first frontier and the stack’s depth-first dive both enumerate neighbours by walking the lists. That is why the whole traversal prices at O(V + E): every head read once, every entry walked once — 19 touches on this map. The square would pay V² = 64 cell scans for the same reachability. Lesson 8.4 asks the resilience question: which islands stand after the monsoon severs the four cross-zone tracks? Its union-find needs no storage beyond the register itself. But its after-state is priced by this lesson’s arithmetic. The severing is two unlinks per track on the list, two cell-writes on the square. And the survivors’ census — 14 non-zero cells, 50 zeros, 14 entries — is this lesson’s audit run on the flood. Beyond the book, the Algorithms shelf’s graph families — the spanning-tree ride on the union-find, the shortest-path ride on the priority queue of 6.3 — all begin by assuming one of this lesson’s two storages underneath. The representation is the first engineering decision every graph algorithm inherits. And now it has a price tag.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine builds the maintenance map’s adjacency matrix. What is the square’s honest census?',
        options: [
          '64 cells, 11 non-zero — one cell per track, the square storing the register once over.',
          '64 cells, 22 non-zero — each of the 11 tracks writes its symmetric pair of 1s, 2 × 11 in all — and the other 42 cells read 0, with the 8 diagonal cells empty because no station tracks to itself.',
          '64 cells, 42 non-zero — the zeros are the rare exception on this sparse map.',
          '64 cells, 56 non-zero — every off-diagonal pair of stations shares a track on the maintenance map.',
          '64 cells, 28 non-zero — one cell for each unordered pair of stations that shares a track.',
        ],
        answer: 1,
        explain:
          'Option 1 is the engine’s census: 8 × 8 = 64 cells; the register’s 11 tracks each write two cells — (u, v) and (v, u) — giving 22 non-zero, the symmetric pairs; the remaining 42 cells read 0; and the diagonal’s 8 cells are empty, because the map holds no self-tracks. Option 0 stores the register once — the doubling error. An undirected graph’s square writes each track twice, which is why the census is 22, not 11. Option 2 swaps the roles: 42 is the zero count. The non-zero cells are the rare ones on this sparse map, and there are 22 of them. Option 3 quotes the dense counterfactual: 56 non-zero is what every-pair-tracked would write (2 × 28); this map tracks 11 of the 28 possible pairs. Option 4 counts unordered pairs — 28 is the number of possible pairs, and 11 of them are tracked — but the square owns a cell for every ordered pair, and a tracked pair occupies two cells, not one.',
      },
      {
        q: 'The space census on the maintenance map: in the chapter’s counting of cells and entries, what do the two storages pay?',
        options: [
          'The matrix pays 11 cells — one per track — and the list pays 22 entries: the list loses.',
          'Both pay the same — the matrix’s 64 cells and the list’s total balance exactly on this map.',
          'The matrix pays only its 22 non-zero cells — the 42 zeros are not stored, since a 0 is the absence of a track and absences are free.',
          'The matrix pays 64 cells whatever the tracks; the list pays 2E = 22 entries — 30 with its 8 heads — so the list wins the sparse map’s census.',
          'The matrix pays 64 cells and the list pays 8 entries — one per station head, the chains being free.',
        ],
        answer: 3,
        explain:
          'Option 3 is the census: the square is sized by the station count alone — 8² = 64, stored in full, zeros included — while the list rides the register: 2E = 22 entries plus the V = 8 heads, 30 in all. On a map tracking only 11 of 28 possible pairs, 30 against 64 is the sparse win. Option 0 shrinks the square to one cell per track. The square never stores a register “once over” — every ordered pair owns a cell, whether or not a track runs there. Option 1 awards the dense tie to the sparse map: 30 equals 64 only when every pair is tracked, 2E = 56 and 8 + 56 = 64. Option 2 is the classic “zeros are free” error. A cell reading 0 is stored exactly like a cell reading 1, and the square’s price is 64 cells, not 22. Option 4 forgets the cargo: the heads are only the starting points, and the 22 neighbour entries are the list’s actual freight — the doubling the handshake counts.',
      },
      {
        q: 'The parcels desk asks the edge query: “is there a track Ambavane–Fagane?” How does each storage answer, and at what price?',
        options: [
          'The matrix computes the address of (A, F) — 0 × 8 + 5 — and reads 1 in a single fetch, O(1); the list walks Ambavane’s chain — Bhorgiri (read 1), Cheladi (read 2), Fagane (read 3, yes) — paying O(deg(A)) = 3 reads.',
          'The matrix walks row A cell by cell until Fagane’s column appears, O(V); the list reads the length field at Ambavane’s head, O(1).',
          'Both answer in O(1): the matrix by its one cell, the list by the head’s length field — the count answers membership too.',
          'The matrix must read the symmetric pair (A, F) and (F, A) before answering — two reads — while the list finds Fagane at Ambavane’s head in one read.',
          'The matrix answers from the row sum — 3 tracks touch Ambavane, so yes — while the list must walk the whole register of 11 tracks.',
        ],
        answer: 0,
        explain:
          'Option 0 is the priced plate: the square’s edge test is one arithmetic and one fetch — cell (A, F) = 1, found in O(1). The list’s test is a chain walk: three node reads for Ambavane, O(deg(A)) = 3, with the hit landing on the third read, because the chapter’s chain order is alphabetical. Option 1 swaps the two queries’ owners. The row walk is the degree query’s price on the matrix, and the length field answers counts, never membership. Option 2 awards the list an O(1) it does not own. The length says how many neighbours, never which — membership demands the walk. Option 3 double-fetches: the square reads one cell, and the symmetry guarantees the mirror’s value. Reading both is redundant, not required. Option 4 invents a degree-to-membership inference — knowing Ambavane has 3 tracks says nothing about which 3 — and the list never touches the register; it walks one chain only.',
      },
      {
        q: 'The maintenance planner asks the degree query: “how many tracks touch Ambavane?” Price both storages honestly.',
        options: [
          'Both answer in O(1): the matrix reads a degree field stored beside the row, and the list reads its length field.',
          'The matrix answers in O(1) — the row’s sum is stored with it — while the list must walk its chain to count it, O(deg).',
          'The matrix walks its row of 8 cells and counts 3 hits, O(V); the list must also walk its chain of 3 entries to count them, O(deg) — the query is a tie on this map.',
          'The list answers by walking every other station’s chain to see who names Ambavane — O(V + E) — while the matrix reads one cell.',
          'The list answers by the length at the head — the count IS the length, one read, O(1); the matrix has no degree cell and must walk row A: 8 cells read, 3 hits, O(V).',
        ],
        answer: 4,
        explain:
          'Option 4 is the honest plate: the list stores the count as the chain’s length — one read at the head, O(1) — while the square stores pairs, not degrees, and computes the answer by scanning row A cell by cell: eight reads, three 1s, O(V). Option 0 invents a degree field for the matrix. No such cell exists; the degree is the row’s sum, not a stored value. Option 1 hands the stored field to the wrong storage, and then underprices the list. Even a bare chain without a length field counts itself in deg(u) = 3 reads, never the row’s 8. Option 2 calls it a tie. But 3 reads against 8 is the list’s win even without the length field — and with the field it is 1 against 8. Option 3 prices a census nobody asked for: scanning every chain to count one station’s tracks is O(V + E) work that the head’s length field settles in one read. And the matrix reads one cell only when the question is membership, not counting.',
      },
      {
        q: 'The counterfactual census: suppose the valley tracked every possible pair — the dense map. What does the space census read then?',
        options: [
          '28 tracks — C(8, 2) = 8 × 7 / 2; the square’s 64 cells carry 56 non-zero (2 × 28) with only the 8 diagonal zeros left — honest structure — and the list’s entries rise to 56, so 8 + 56 = 64: the tie.',
          'The list keeps its sparse win: 22 entries against 64 cells — the doubling stays at 2 × 11 whatever the register holds.',
          'The square’s census doubles too: 128 cells for 28 tracks, so the matrix loses the dense map as well.',
          '28 tracks write 28 non-zero cells — one per track — and the list pays 28 entries: a second tie, at 28.',
          'The dense map favours the list more than the sparse one — more entries to store means the list pulls further ahead.',
        ],
        answer: 0,
        explain:
          'Option 0 is the dense census: every pair tracked means C(8, 2) = 28 tracks. The square writes 2 × 28 = 56 non-zero cells, leaving only its empty diagonal — 8 honest zeros, the no-self-track law. The list’s entries rise to 2E = 56, and the head-inclusive census reads 8 + 56 = 64 = 8²: the exact tie, the sparse win gone. Option 1 freezes the sparse numbers — 22 entries is 2 × 11, and the dense register holds 28 tracks, not 11. Option 2 invents a second square. The station count still fixes 64 cells; density paints cells, it does not resize the square. Option 3 makes the doubling error twice over: undirected storage writes 56 entries and 56 non-zero cells, never one per track. Option 4 reverses the census. The list wins by scarcity, and the more of the square the register fills, the less there is to skip — at the maximum the two storages meet at 64.',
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
            q: 'Ambavane’s row and Ambavane’s chain. Write the matrix row A and the list Adj[A] from the register. Read the degree off each. Then name each storage’s price for that counting question.',
            solution: [
              'Take the register’s tracks touching Ambavane: Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane — the ring of five’s closing track among them.',
              'So, the row: cells (A, B), (A, C) and (A, F) read 1. The other five — (A, A), (A, D), (A, E), (A, G), (A, H) — read 0. The row is 0 1 1 0 0 1 0 0, with the diagonal cell (A, A) empty because no self-track exists.',
              'Now, the chain: Adj[A] reads Bhorgiri → Cheladi → Fagane, in the chapter’s alphabetical order. Three entries, three nodes of chapter 3’s craft, with the null tail closing the chain.',
              'Check the degree both ways. The row sums to 3 — eight cells read, three hits, O(V). The chain’s length field says 3 in one read, O(1): the count IS the length.',
              'Hence the same number, two prices: the square computes its degree by an 8-cell row walk, and the list stores it as a length. The degree query belongs to the list — and this exercise has walked both bills.',
            ],
            answer: 'Row A is 0 1 1 0 0 1 0 0 and Adj[A] is Bhorgiri → Cheladi → Fagane; the degree is 3 either way — but the square pays an 8-cell row walk, O(V), against the list’s single length read, O(1).',
          },
          {
            q: 'The 64-cell audit. From V = 8 and E = 11 alone, count the square’s non-zero cells, its zero cells, and the trackless pairs. Then verify that the whole census closes.',
            solution: [
              'Take the two inputs the register gives — 8 stations in the fixed order, 11 tracks — plus the map’s two standing laws: no self-tracks, and no parallel tracks.',
              'So, the square: 8 × 8 = 64 cells. Each of the 11 tracks writes its symmetric pair — 2 × 11 = 22 non-zero cells, no more, no fewer.',
              'Now, the zeros: 64 − 22 = 42 in all. The diagonal holds 8 of them (no self-tracks), leaving 34 off-diagonal zeros — 17 trackless pairs at two cells each.',
              'Check the pair arithmetic: C(8, 2) = 8 × 7 / 2 = 28 possible pairs, 11 tracked, so 28 − 11 = 17 trackless. And 8 + 2 × 17 = 42 closes the zero census exactly.',
              'Hence the full audit: 22 non-zero + 42 zero = 64, every cell accounted. Nothing beyond V, E and the map’s two laws was needed to write it.',
            ],
            answer: '22 non-zero (2 × 11), 42 zero (8 diagonal + 2 × 17 trackless), 17 trackless pairs of the 28 possible — and 22 + 42 = 64 closes the audit.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The failed query, priced twice. The desk asks “is there a track Ekveera–Ghodegoan?” — no such track exists. Price the failure under both storages. Then state the law about failures that the pricing witnesses.',
            solution: [
              'Take the failure under the square first. The address of (E, G) is 4 × 8 + 6 = 38. One fetch reads 0, and the answer is no — at the same price a yes would have cost.',
              'So, the failure under the list. Ekveera’s chain is walked: Cheladi, read, not Ghodegoan; Dhamane, read, not Ghodegoan; Fagane, read, not Ghodegoan — and the null tail ends the walk.',
              'Now, the count: three node reads, deg(Ekveera) = 3 — the full degree, every entry. Only the tail can say no: a failed membership query cannot stop early.',
              'Check the asymmetry the two prices witness. The square’s O(1) is failure-proof: the cell’s address existed before the question was asked, whatever the answer. The list’s failure is its worst case — the degree paid in full.',
              'Hence the law: on this map the failure costs 1 read against 3 — in general, O(1) against O(deg(u)). A membership-heavy desk on a network of high-degree hubs buys the square for exactly this reason.',
            ],
            answer: 'The square pays one read — cell (E, G) = 0 — and the list pays its full degree: Cheladi, Dhamane and Fagane all read before the null tail can say no. Failures are failure-proof only on the square; on the list, a failure always costs deg(u).',
            figures: [
              {
                caption:
                  'The two queries priced for this solution: the edge query — the matrix’s single amber cell (A, F) = 1 against the list’s three-read walk of Ambavane’s chain — and the failed query Ekveera–Ghodegoan, where the matrix still reads one cell while the list walks Ekveera’s full chain of three before the null tail can say no; the degree query closes the plate with the list’s one-read length field against the matrix’s 8-cell row walk.',
                svg: ds82QuerySvg(),
              },
            ],
          },
          {
            q: 'The flood’s after-state, repriced. The monsoon severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — leaving 7. Give the after-state census of both storages: the square’s non-zero and zero cells, and the lists’ new lengths. Then name the one station whose storage never changed at all.',
            solution: [
              'Take the survivors: 11 − 4 = 7 tracks — Ambavane–Bhorgiri, Ambavane–Cheladi, Ambavane–Fagane, Cheladi–Hadshi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi.',
              'So, the square’s after-census: each survivor writes its symmetric pair — 2 × 7 = 14 non-zero cells. And 64 − 14 = 50 cells read 0, with the diagonal still empty.',
              'Now, the lists, head by head: Ambavane [Bhorgiri, Cheladi, Fagane] (3); Bhorgiri [Ambavane] (1); Cheladi [Ambavane, Hadshi] (2); Dhamane [Ekveera] (1); Ekveera [Dhamane] (1); Fagane [Ambavane, Ghodegoan] (2); Ghodegoan [Fagane, Hadshi] (2); Hadshi [Cheladi, Ghodegoan] (2).',
              'Check the entry census: 3 + 1 + 2 + 1 + 1 + 2 + 2 + 2 = 14 = 2 × 7 — the handshake on the after-state. The square’s 14 non-zero cells and the list’s 14 entries are the same 14 sightings, one for one.',
              'Hence the unchanged station: Ambavane. None of its three tracks was severed, so its row and its chain read exactly as before the flood, while the other seven stations all shrank. The after-state’s components are lesson 8.4’s business. This exercise prices only the storage, and the storage says 14 and 50.',
            ],
            answer: 'The after-square holds 14 non-zero cells and 50 zeros; the after-lists hold 14 entries with lengths 3, 1, 2, 1, 1, 2, 2, 2; and Ambavane alone is unchanged — all three of its tracks survived the flood.',
          },
          {
            q: 'The space census on one plate. Price the two storages on the maintenance map. Then price them again on the dense counterfactual. And state exactly where the maintenance map sits between the two censuses.',
            solution: [
              'Take the maintenance map’s register: V = 8 stations, E = 11 tracks — 11 of the 28 possible pairs tracked, the sparse regime.',
              'So, the prices on the map: the square pays V² = 64 cells, whatever the register. The list pays V + 2E = 8 + 22 = 30, of which 22 are entries — and 30 against 64 is the list’s win.',
              'Now, the dense counterfactual: every pair tracked means C(8, 2) = 28 tracks. The square still pays 64 — now with 56 non-zero cells and only the 8 diagonal zeros, honest structure. The list pays 8 + 56 = 64: the exact tie.',
              'Check the placement: the maintenance map’s 2E = 22 entries sit far below the dense line’s 56. The register holds 11 of 28 possible pairs, so the list stores 22 of the 56 entries it would carry when full. And the win 30 against 64 narrows by two entries per added track.',
              'Hence the honest sentence: the list wins the space census on this map because this map is sparse — and the win disappears only at the maximum, where both storages read 64.',
            ],
            answer: 'The maintenance map: 64 cells against 30 heads-and-entries, 22 in entries alone; the dense map: 64 against 64 — the tie; the map sits at 11 of 28 possible pairs, 22 of the 56 full-register entries — the sparse regime, and the list’s win is its census.',
            figures: [
              {
                caption:
                  'The space price plate for this solution: the 64-cell square with its 22 blue non-zero cells beside the list’s 8 amber heads and 22 blue entries; the census lines price 30 against 64 on the maintenance map, and the dense counterfactual strip closes the gap to the tie 8 + 56 = 64.',
                svg: ds82SpacePriceSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The four queries on one plate. Price these under both storages: the successful edge query Ambavane–Fagane, the failed edge query Ekveera–Ghodegoan, the degree query at Ambavane, and the enumeration of Ambavane’s neighbours. Then say which storage owns which verb — and what the enumeration price decides for lesson 8.3.',
            solution: [
              'Take the four verbs one at a time, with prices from the censuses this lesson printed.',
              'So, the successful edge query: the square reads cell (A, F) = 1 in one fetch, O(1). The list walks Bhorgiri, Cheladi, Fagane — three reads, O(deg(A)) = 3. This one is the square’s verb.',
              'Now, the failed edge query: the square reads cell (E, G) = 0, the same one fetch, O(1) — failure-proof. The list reads Ekveera’s whole chain — Cheladi, Dhamane, Fagane, then the tail — the full degree 3, its worst case.',
              'Check the degree and the enumeration: the degree reads the list’s length field, 3, in one read, O(1), against the square’s row walk — 8 cells, 3 hits, O(V). The enumeration of Ambavane’s neighbours walks the chain’s 3 entries, O(deg), against the square’s 8-cell row scan, O(V). Both are the list’s verbs.',
              'Hence the ownership: the square owns membership — one cell, found or not. The list owns counting and the neighbourhood — the length and the walk. And the enumeration price is why 8.3’s traversals ride the lists: the whole map enumerates in V + E = 19 touches, against the square’s V² = 64 cell scans.',
            ],
            answer: 'Edge query: 1 read on the square against 3 on the list — and the failure prices 1 against the full degree 3; degree query: 1 read on the list against 8 on the square; enumeration: 3 reads on the list against 8 on the square. The square owns membership; the list owns the neighbourhood — and the traversals of 8.3 follow the enumeration to the list.',
          },
          {
            q: 'The examiner’s reverse census. An undirected network on 8 stations has an adjacency matrix with 22 non-zero cells, none on the diagonal. Recover the track count and the trackless-pair count. Verify the handshake from the row sums 3, 2, 3, 3, 3, 3, 3, 2. And price the dense completion: how many non-zero cells the square gains, and what the list’s census would then read.',
            solution: [
              'Take the given matrix: 8 × 8 = 64 cells, 22 non-zero, the diagonal all zero. So every non-zero cell is one half of a symmetric pair, and no self-track exists to complicate the count.',
              'So, the track count: 22 / 2 = 11 tracks. The square stores each undirected track twice, and 2 × 11 = 22 recovers the register from the cells alone.',
              'Now, the trackless pairs: C(8, 2) = 28 possible pairs, 11 tracked, so 17 pairs share no track — 34 off-diagonal zeros. With the 8 diagonal zeros the zero census is 42: 22 + 42 = 64, the audit closed.',
              'Check the handshake: the row sums 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11. The degrees are exactly the row sums; their total is exactly the non-zero census; and one law has now been counted three ways — ends, cells, entries.',
              'Hence the dense completion: tracking the 17 missing pairs adds 2 × 17 = 34 non-zero cells — 56 in all, only the diagonal left zero. The list would carry 2 × 28 = 56 entries, so with its heads the census reads 8 + 56 = 64: the tie, and the examiner’s answer complete.',
            ],
            answer: '11 tracks, 17 trackless pairs (34 off-diagonal zeros plus the 8 diagonal = 42 zeros; 22 + 42 = 64); the row sums verify 22 = 2 × 11; the dense completion adds 34 non-zero cells for 56, and the list reads 8 + 56 = 64 — the tie.',
          },
        ],
      },
    ],
  },
]


const lesson82: Lesson = {
  id: 'ds-representations-matrix-list',
  number: '8.2',
  title: 'Representations: Matrix versus List',
  concepts: [
          'THE MATRIX: the 8 × 8 adjacency matrix — 64 cells, 22 non-zero, 42 zero, the diagonal empty',
          'THE LIST: the adjacency list — 22 entries, the eight pinned chains, ch.3’s pointer craft riding',
          'THE SPACE PRICE: the dense V² = 64 against the sparse V + 2E = 30 — the list wins on the sparse map',
          'THE QUERIES PRICED: the edge query one cell read against the degree walk; the degree query the list’s length',
          'The choice table: the two storages priced on space and both queries',
  ],
  objectives: [
          'Build the matrix cell by cell: 64 cells, 22 non-zero mirrored pairs',
          'Build the lists entry by entry: the eight pinned chains totalling 22',
          'Price the space: 64 against 30 on the sparse map, the tie on the dense counterfactual',
          'Price the edge query: one cell read against the 3-entry walk',
          'Choose the storage from the workload with the one-plate table',
  ],
  prerequisites: ['ds-graph-idea-vocabulary'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks82a,
    ...blocks82b,
    ...blocks82c,
  ],
}
/* Seat 8.3 — “Traversals as Structure Discipline”. Part A: the four
   builders — ds83BfsWalkSvg() (the BFS frontier levels drawn on the
   network: three banded levels, the enqueue numbers 1–8 stamped, the
   seven blue descents against four dashed walked-not-descended tracks),
   ds83DfsWalkSvg() (the DFS walk on the maintenance map: visit numbers
   1–8, the seven accent descents of the eight-station corridor, the
   four scanned-only tracks dashed, the stack of all eight frames at
   visit 8 in the strip below), ds83QueueLedgerSvg() (solution — the
   ring’s trace step by step, nine rows of scan and queue-state chips)
   and ds83CompareSvg() (solution — the two orders side by side, both
   lanes coloured by BFS level) — plus the FIRST third of the lesson: the
   walk question named (reach, and in what order — the marking cure),
   and THE BFS: the queue’s discipline, the algorithm, the ledger table,
   the frontier levels and their theorem (C01, C02). */

/* ------------------------------------------------------------------ */
/* THE BFS FRONTIER — the queue’s walk banded into its three levels.   */
/* Level 0 holds Ambavane alone; level 1 holds the three one-hop       */
/* stations in Ambavane’s list order (Bhorgiri, Cheladi, Fagane);     */
/* level 2 holds the four two-hop stations in first-touch order —     */
/* Dhamane, Ekveera, Hadshi, Ghodegoan, since Hadshi enters the ring   */
/* at step 3 (Cheladi’s scan) before Ghodegoan at step 4 (Fagane’s).   */
/* Seven blue descents carry the frontier down a band; the four       */
/* dashed tracks are walked, never descended through; the census       */
/* strip sums 1 + 3 + 4 = 8 — the whole network within two hops.       */
/* ------------------------------------------------------------------ */
function ds83BfsWalkSvg(): string {
  const W = 1000
  const H = 704
  const R = 20
  const col = ['#d97706', '#059669', '#2563eb']

  const st: { n: string; x: number; y: number; b: string; bx: number; by: number; lv: number }[] = [
    { n: 'Ambavane', x: 500, y: 126, b: '1', bx: 524, by: 104, lv: 0 },
    { n: 'Bhorgiri', x: 255, y: 278, b: '2', bx: 229, by: 256, lv: 1 },
    { n: 'Cheladi', x: 500, y: 278, b: '3', bx: 524, by: 256, lv: 1 },
    { n: 'Fagane', x: 745, y: 278, b: '4', bx: 769, by: 256, lv: 1 },
    { n: 'Dhamane', x: 245, y: 434, b: '5', bx: 269, by: 412, lv: 2 },
    { n: 'Ekveera', x: 395, y: 434, b: '6', bx: 373, by: 410, lv: 2 },
    { n: 'Hadshi', x: 555, y: 434, b: '7', bx: 579, by: 412, lv: 2 },
    { n: 'Ghodegoan', x: 715, y: 434, b: '8', bx: 739, by: 412, lv: 2 },
  ]
  const byName: Record<string, (typeof st)[0]> = {}
  st.forEach((s) => {
    byName[s.n] = s
  })

  const link = (a: string, b: string, w: number, c: string, dash: boolean): string => {
    const p = byName[a]
    const q = byName[b]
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

  /* Ekveera–Fagane climbs from level 2 back to a finished level-1
     station, crossing the Cheladi–Hadshi descent exactly once: a
     flyover hop — a crossing, not a junction, and no station sits
     there (the drawing convention lesson 8.1 fixed for this map). */
  const hopEF = (() => {
    const p = byName['Ekveera']
    const q = byName['Fagane']
    const c = byName['Cheladi']
    const h = byName['Hadshi']
    const d1x = q.x - p.x
    const d1y = q.y - p.y
    const d2x = h.x - c.x
    const d2y = h.y - c.y
    const den = d1x * d2y - d1y * d2x
    const t = ((c.x - p.x) * d2y - (c.y - p.y) * d2x) / den
    const L = Math.sqrt(d1x * d1x + d1y * d1y)
    const ux = d1x / L
    const uy = d1y / L
    const cx = p.x + d1x * t
    const cy = p.y + d1y * t
    return (
      '<path d="M ' + (p.x + ux * R).toFixed(1) + ' ' + (p.y + uy * R).toFixed(1) +
      ' L ' + (cx - ux * 12).toFixed(1) + ' ' + (cy - uy * 12).toFixed(1) +
      ' A 12 12 0 0 1 ' + (cx + ux * 12).toFixed(1) + ' ' + (cy + uy * 12).toFixed(1) +
      ' L ' + (q.x - ux * R).toFixed(1) + ' ' + (q.y - uy * R).toFixed(1) +
      '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 5"/>'
    )
  })()

  /* Dhamane–Ghodegoan joins two stations of one band with Ekveera and
     Hadshi between them — drawn as a deep arc under the band, dashed:
     the frontier never descends through it */
  const arcDG = (() => {
    const d = byName['Dhamane']
    const g = byName['Ghodegoan']
    const cX = (d.x + g.x) / 2
    const cY = 590
    const ux1 = (cX - d.x) / Math.sqrt((cX - d.x) * (cX - d.x) + (cY - d.y) * (cY - d.y))
    const uy1 = (cY - d.y) / Math.sqrt((cX - d.x) * (cX - d.x) + (cY - d.y) * (cY - d.y))
    const ux2 = (cX - g.x) / Math.sqrt((cX - g.x) * (cX - g.x) + (cY - g.y) * (cY - g.y))
    const uy2 = (cY - g.y) / Math.sqrt((cX - g.x) * (cX - g.x) + (cY - g.y) * (cY - g.y))
    return (
      '<path d="M ' + (d.x + ux1 * (R + 2)).toFixed(1) + ' ' + (d.y + uy1 * (R + 2)).toFixed(1) +
      ' Q ' + cX + ' ' + cY + ' ' + (g.x + ux2 * (R + 2)).toFixed(1) + ' ' + (g.y + uy2 * (R + 2)).toFixed(1) +
      '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 5"/>'
    )
  })()

  const band = (y: number, h: number, ci: number, label: string): string => {
    const w = label.length * 6.8 + 20
    return (
      '<rect x="170" y="' + y + '" width="660" height="' + h + '" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="186" y="' + (y + 10) + '" width="' + w.toFixed(1) + '" height="22" rx="11" fill="' + col[ci] + '"/>' +
      '<text x="' + (186 + w / 2).toFixed(1) + '" y="' + (y + 25.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const node = (s: (typeof st)[0]): string =>
    '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#e2e8f0" stroke="' + col[s.lv] + '" stroke-width="2"/>' +
    '<text x="' + s.x + '" y="' + (s.y + 34) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.n + '</text>' +
    '<circle cx="' + s.bx + '" cy="' + s.by + '" r="11.5" fill="#ffffff" stroke="' + col[s.lv] + '" stroke-width="1.5"/>' +
    '<text x="' + s.bx + '" y="' + (s.by + 4.2) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.b + '</text>'

  /* the seven descents carry the frontier down a band; the four dashed
     tracks are scanned, never descended through */
  const edges =
    link('Ambavane', 'Bhorgiri', 1.8, '#2563eb', false) +
    link('Ambavane', 'Cheladi', 1.8, '#2563eb', false) +
    link('Ambavane', 'Fagane', 1.8, '#2563eb', false) +
    link('Bhorgiri', 'Dhamane', 1.8, '#2563eb', false) +
    link('Cheladi', 'Ekveera', 1.8, '#2563eb', false) +
    link('Cheladi', 'Hadshi', 1.8, '#2563eb', false) +
    link('Fagane', 'Ghodegoan', 1.8, '#2563eb', false) +
    link('Dhamane', 'Ekveera', 1.2, '#94a3b8', true) +
    link('Hadshi', 'Ghodegoan', 1.2, '#94a3b8', true) +
    arcDG +
    hopEF

  let nodes = ''
  st.forEach((s) => {
    nodes += node(s)
  })

  const panel =
    '<rect x="24" y="536" width="952" height="150" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="562" font-size="13" font-weight="700" fill="#1e293b">THE FRONTIER CENSUS — engine-verified</text>' +
    '<rect x="40" y="570" width="10" height="10" fill="#d97706"/>' +
    '<text x="58" y="579.5" font-size="12" fill="#334155">level 0 — Ambavane, the source itself</text>' +
    '<rect x="40" y="594" width="10" height="10" fill="#059669"/>' +
    '<text x="58" y="603.5" font-size="12" fill="#334155">level 1 — Bhorgiri · Cheladi · Fagane — one track out</text>' +
    '<rect x="40" y="618" width="10" height="10" fill="#2563eb"/>' +
    '<text x="58" y="627.5" font-size="12" fill="#334155">level 2 — Dhamane · Ekveera · Hadshi · Ghodegoan — two tracks out</text>' +
    '<text x="470" y="562" font-size="12.5" font-weight="700" fill="#1e293b">the order the ring records:</text>' +
    '<text x="470" y="584" font-size="12" fill="#334155">Ambavane → Bhorgiri → Cheladi → Fagane →</text>' +
    '<text x="470" y="602" font-size="12" fill="#334155">Dhamane → Ekveera → Hadshi → Ghodegoan</text>' +
    '<text x="470" y="630" font-size="12.5" font-weight="700" fill="#059669">1 + 3 + 4 = 8 — the whole network within two hops</text>' +
    '<text x="40" y="654" font-size="12" fill="#334155">the seven blue descents carry the frontier down a band · the four dashed tracks are walked, never descended through:</text>' +
    '<text x="40" y="674" font-size="12" fill="#334155">Dhamane–Ekveera · Dhamane–Ghodegoan · Ghodegoan–Hadshi join one band · Ekveera–Fagane climbs back — the hop is a crossing, not a junction</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The breadth-first walk from Ambavane drawn as three banded frontier levels: level zero holds Ambavane alone; level one holds Bhorgiri, Cheladi and Fagane one track out; level two holds Dhamane, Ekveera, Hadshi and Ghodegoan two tracks out, with the enqueue numbers one through eight stamped on the stations, seven blue descent edges carrying the frontier down band by band, four dashed tracks walked but never descended through, and a census strip summing one plus three plus four equals eight — the whole network within two hops of Ambavane." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The BFS frontier — the queue’s walk banded into its three levels</text>' +
    '<text x="16" y="48" font-size="12" fill="#64748b">From Ambavane the ring serves the oldest waiter first, so the walk spreads one hop a band — the pinned order and the pinned levels, engine-verified.</text>' +
    band(78, 96, 0, 'LEVEL 0 · THE SOURCE — 1 STATION') +
    band(210, 110, 1, 'LEVEL 1 · ONE HOP OUT — 3 STATIONS') +
    band(366, 110, 2, 'LEVEL 2 · TWO HOPS OUT — 4 STATIONS') +
    edges +
    nodes +
    panel +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE DFS WALK — the stack’s discipline on the maintenance map, in     */
/* the station positions lesson 8.1 fixed. The seven accent descents   */
/* are the corridor Ambavane → Bhorgiri → Dhamane → Ekveera →          */
/* Cheladi → Hadshi → Ghodegoan → Fagane, visit numbers 1–8 stamped;   */
/* the four dashed tracks (Ambavane–Cheladi, Ambavane–Fagane,          */
/* Dhamane–Ghodegoan, Ekveera–Fagane) are scanned, never descended.     */
/* Bhorgiri–Dhamane rides the northern sweep arc; Dhamane–Ekveera      */
/* hops over Hadshi–Ghodegoan exactly as 8.1 drew it. The strip below   */
/* shows the stack at visit 8: all eight frames — the whole network    */
/* in one corridor, V − 1 = 7 tree edges inside the 11 tracks.         */
/* ------------------------------------------------------------------ */
function ds83DfsWalkSvg(): string {
  const W = 1200
  const H = 830
  const R = 22

  const st: { id: string; n: string; x: number; y: number; v: string; bx: number; by: number; nx: number; ny: number }[] = [
    { id: 'A', n: 'Ambavane', x: 330, y: 420, v: '1', bx: 330, by: 390, nx: 330, ny: 466 },
    { id: 'B', n: 'Bhorgiri', x: 150, y: 200, v: '2', bx: 126, by: 178, nx: 150, ny: 256 },
    { id: 'C', n: 'Cheladi', x: 480, y: 200, v: '5', bx: 456, by: 174, nx: 480, ny: 250 },
    { id: 'D', n: 'Dhamane', x: 1060, y: 190, v: '3', bx: 1088, by: 190, nx: 1060, ny: 148 },
    { id: 'E', n: 'Ekveera', x: 660, y: 380, v: '4', bx: 688, by: 404, nx: 606, ny: 434 },
    { id: 'F', n: 'Fagane', x: 610, y: 560, v: '8', bx: 584, by: 580, nx: 610, ny: 610 },
    { id: 'G', n: 'Ghodegoan', x: 920, y: 420, v: '7', bx: 944, by: 444, nx: 920, ny: 464 },
    { id: 'H', n: 'Hadshi', x: 790, y: 175, v: '6', bx: 814, by: 150, nx: 772, ny: 219 },
  ]
  const byId: Record<string, (typeof st)[0]> = {}
  st.forEach((s) => {
    byId[s.id] = s
  })

  const seg = (a: string, b: string) => {
    const p = byId[a]
    const q = byId[b]
    const dx = q.x - p.x
    const dy = q.y - p.y
    const len = Math.sqrt(dx * dx + dy * dy)
    return { p, q, ux: dx / len, uy: dy / len }
  }
  const link = (a: string, b: string, w: number, c: string, dash: boolean): string => {
    const { p, q, ux, uy } = seg(a, b)
    return (
      '<line x1="' + (p.x + ux * R).toFixed(1) + '" y1="' + (p.y + uy * R).toFixed(1) +
      '" x2="' + (q.x - ux * R).toFixed(1) + '" y2="' + (q.y - uy * R).toFixed(1) +
      '" stroke="' + c + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + '/>'
    )
  }
  /* the descent arrow at 35% along a tree edge */
  const dir = (a: string, b: string): string => {
    const { p, q, ux, uy } = seg(a, b)
    const mx = p.x + (q.x - p.x) * 0.35
    const my = p.y + (q.y - p.y) * 0.35
    const px = -uy
    const py = ux
    return (
      '<polygon points="' + (mx + ux * 8).toFixed(1) + ',' + (my + uy * 8).toFixed(1) + ' ' +
      (mx - ux * 5 + px * 4.5).toFixed(1) + ',' + (my - uy * 5 + py * 4.5).toFixed(1) + ' ' +
      (mx - ux * 5 - px * 4.5).toFixed(1) + ',' + (my - uy * 5 - py * 4.5).toFixed(1) + '" fill="#7c3aed"/>'
    )
  }

  /* the four scanned-only tracks, dashed and light */
  const plain =
    link('A', 'C', 1.2, '#94a3b8', true) +
    link('A', 'F', 1.2, '#94a3b8', true) +
    link('D', 'G', 1.2, '#94a3b8', true) +
    link('E', 'F', 1.2, '#94a3b8', true)

  /* Bhorgiri→Dhamane: the northern sweep over the valley, a descent */
  const arcBD = (() => {
    const b = byId['B']
    const d = byId['D']
    const cX = 600
    const cY = 20
    const d1x = cX - b.x
    const d1y = cY - b.y
    const l1 = Math.sqrt(d1x * d1x + d1y * d1y)
    const d2x = d.x - cX
    const d2y = d.y - cY
    const l2 = Math.sqrt(d2x * d2x + d2y * d2y)
    return (
      '<path d="M ' + (b.x + (d1x / l1) * (R + 2)).toFixed(1) + ' ' + (b.y + (d1y / l1) * (R + 2)).toFixed(1) +
      ' Q ' + cX + ' ' + cY + ' ' + (d.x - (d2x / l2) * (R + 2)).toFixed(1) + ' ' + (d.y - (d2y / l2) * (R + 2)).toFixed(1) +
      '" fill="none" stroke="#7c3aed" stroke-width="2"/>'
    )
  })()

  /* Dhamane→Ekveera crosses Hadshi→Ghodegoan exactly once — the
     flyover hop, a crossing and not a junction, both tracks descents */
  const hopDE = (() => {
    const { p, q, ux, uy } = seg('D', 'E')
    const h = byId['H']
    const g = byId['G']
    const d1x = q.x - p.x
    const d1y = q.y - p.y
    const d2x = g.x - h.x
    const d2y = g.y - h.y
    const den = d1x * d2y - d1y * d2x
    const t = ((h.x - p.x) * d2y - (h.y - p.y) * d2x) / den
    const cx = p.x + d1x * t
    const cy = p.y + d1y * t
    return (
      '<path d="M ' + (p.x + ux * R).toFixed(1) + ' ' + (p.y + uy * R).toFixed(1) +
      ' L ' + (cx - ux * 12).toFixed(1) + ' ' + (cy - uy * 12).toFixed(1) +
      ' A 12 12 0 0 1 ' + (cx + ux * 12).toFixed(1) + ' ' + (cy + uy * 12).toFixed(1) +
      ' L ' + (q.x - ux * R).toFixed(1) + ' ' + (q.y - uy * R).toFixed(1) +
      '" fill="none" stroke="#7c3aed" stroke-width="2"/>'
    )
  })()

  /* the corridor’s straight descents */
  const tree =
    link('A', 'B', 2, '#7c3aed', false) +
    arcBD +
    hopDE +
    link('E', 'C', 2, '#7c3aed', false) +
    link('C', 'H', 2, '#7c3aed', false) +
    link('H', 'G', 2, '#7c3aed', false) +
    link('G', 'F', 2, '#7c3aed', false)
  const arrows =
    dir('A', 'B') +
    dir('E', 'C') +
    dir('C', 'H') +
    dir('H', 'G') +
    dir('G', 'F')

  let nodes = ''
  st.forEach((s) => {
    nodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>' +
      '<text x="' + s.nx + '" y="' + s.ny + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.n + '</text>' +
      '<circle cx="' + s.bx + '" cy="' + s.by + '" r="11.5" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>' +
      '<text x="' + s.bx + '" y="' + (s.by + 4.2) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.v + '</text>'
  })

  /* the stack at visit 8 — eight frames, the whole network at once */
  const frames = ['Ambavane', 'Bhorgiri', 'Dhamane', 'Ekveera', 'Cheladi', 'Hadshi', 'Ghodegoan', 'Fagane']
  let chips = ''
  let cx = 40
  frames.forEach((f) => {
    const w = f.length * 6.6 + 18
    chips +=
      '<rect x="' + cx.toFixed(1) + '" y="676" width="' + w.toFixed(1) + '" height="24" rx="6" fill="#7c3aed"/>' +
      '<text x="' + (cx + w / 2).toFixed(1) + '" y="692.5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + f + '</text>'
    cx += w + 10
  })

  const strip =
    '<rect x="24" y="636" width="1152" height="166" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="662" font-size="13" font-weight="700" fill="#1e293b">THE STACK AT VISIT 8 — the eighth frame is the deepest moment: all eight stations held at once</text>' +
    chips +
    '<text x="40" y="722" font-size="12" fill="#64748b">bottom of the stack … the top — the frame the walk is inside; no pop happens before the last visit: one unbroken corridor</text>' +
    '<text x="40" y="746" font-size="12" fill="#334155">the seven descents are V − 1 = 7 tree edges — a spanning tree inside the 11-track network: chapter 5’s tree law alive inside the graph</text>' +
    '<text x="40" y="768" font-size="12" fill="#334155">the four dashed tracks are scanned, never descended: Ambavane–Cheladi · Ambavane–Fagane · Dhamane–Ghodegoan · Ekveera–Fagane</text>' +
    '<text x="40" y="790" font-size="12" fill="#64748b">the accent arrow is a descent — the walk rides it down · the dashed track is walked, not descended · the hop is a crossing, not a junction</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The depth-first walk from Ambavane on the eight-station maintenance map: seven purple descents form the corridor Ambavane to Bhorgiri to Dhamane to Ekveera to Cheladi to Hadshi to Ghodegoan to Fagane with visit numbers one through eight stamped at the stations, four dashed tracks scanned but never descended — Ambavane to Cheladi, Ambavane to Fagane, Dhamane to Ghodegoan and Ekveera to Fagane — and a strip below showing the stack at visit eight holding all eight frames, the whole network in one corridor of seven tree edges." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The DFS walk — the stack’s discipline, visit numbers stamped</text>' +
    '<text x="16" y="48" font-size="12" fill="#64748b">From Ambavane the walk plunges: Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane — eight frames, no pop before the last visit.</text>' +
    plain +
    tree +
    arrows +
    nodes +
    strip +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE QUEUE LEDGER (solution figure) — the ring’s trace, nine rows:   */
/* the source’s entry, then each of the eight steps — which station   */
/* leaves, what its list offers, and what the ring holds afterwards    */
/* (front at the left). The queue-state chips are coloured by BFS      */
/* level; the chips ringed in emerald entered at that step. The        */
/* footer prints the census: 8 enqueues, 22 entry scans, the ring      */
/* never wider than 4, Θ(V + E).                                      */
/* ------------------------------------------------------------------ */
function ds83QueueLedgerSvg(): string {
  const W = 1000
  const H = 772
  const col: Record<string, string> = {
    Ambavane: '#d97706',
    Bhorgiri: '#059669',
    Cheladi: '#059669',
    Fagane: '#059669',
    Dhamane: '#2563eb',
    Ekveera: '#2563eb',
    Hadshi: '#2563eb',
    Ghodegoan: '#2563eb',
  }

  const rows: { b: string; name: string; meta: string; scan: string[]; q: string[] }[] = [
    { b: '0', name: 'Ambavane', meta: 'the source enters', scan: ['Ambavane is marked the moment it enters the ring —', 'marking at the door, never on leaving'], q: ['Ambavane'] },
    { b: '1', name: 'Ambavane', meta: 'dequeue · visit 1', scan: ['list: Bhorgiri, Cheladi, Fagane — all three fresh,', 'all three enter in list order'], q: ['Bhorgiri', 'Cheladi', 'Fagane'] },
    { b: '2', name: 'Bhorgiri', meta: 'dequeue · visit 2', scan: ['list: Ambavane seen · Dhamane fresh —', 'Dhamane enters'], q: ['Cheladi', 'Fagane', 'Dhamane'] },
    { b: '3', name: 'Cheladi', meta: 'dequeue · visit 3', scan: ['list: Ambavane seen · Ekveera fresh · Hadshi fresh —', 'both enter: the ring at its widest, 4 stations'], q: ['Fagane', 'Dhamane', 'Ekveera', 'Hadshi'] },
    { b: '4', name: 'Fagane', meta: 'dequeue · visit 4', scan: ['list: Ambavane seen · Ekveera already waiting ·', 'Ghodegoan fresh — Ghodegoan enters'], q: ['Dhamane', 'Ekveera', 'Hadshi', 'Ghodegoan'] },
    { b: '5', name: 'Dhamane', meta: 'dequeue · visit 5', scan: ['list: Bhorgiri seen · Ekveera waiting ·', 'Ghodegoan waiting — nothing enters'], q: ['Ekveera', 'Hadshi', 'Ghodegoan'] },
    { b: '6', name: 'Ekveera', meta: 'dequeue · visit 6', scan: ['list: Cheladi seen · Dhamane seen ·', 'Fagane seen — nothing enters'], q: ['Hadshi', 'Ghodegoan'] },
    { b: '7', name: 'Hadshi', meta: 'dequeue · visit 7', scan: ['list: Cheladi seen · Ghodegoan waiting —', 'nothing enters'], q: ['Ghodegoan'] },
    { b: '8', name: 'Ghodegoan', meta: 'dequeue · visit 8', scan: ['list: Dhamane, Fagane, Hadshi — all seen:', 'the ring empties, the walk ends'], q: [] },
  ]

  let body = ''
  const y0 = 104
  const rh = 66
  rows.forEach((r, i) => {
    const y = y0 + i * rh
    const hot = i <= 4
    body +=
      '<line x1="24" y1="' + (y - 4) + '" x2="976" y2="' + (y - 4) + '" stroke="#e2e8f0" stroke-width="1"/>' +
      '<circle cx="52" cy="' + (y + 22) + '" r="12" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>' +
      '<text x="52" y="' + (y + 26.2) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + r.b + '</text>' +
      '<text x="76" y="' + (y + 15) + '" font-size="12" fill="#64748b">' + r.meta + '</text>' +
      '<text x="76" y="' + (y + 34) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="310" y="' + (y + 16) + '" font-size="12" fill="#334155">' + r.scan[0] + '</text>' +
      '<text x="310" y="' + (y + 34) + '" font-size="12" fill="#334155">' + r.scan[1] + '</text>'
    let qx = 640
    r.q.forEach((name, j) => {
      const isNew = hot && j >= r.q.length - (i === 1 ? 3 : i === 2 ? 1 : i === 3 ? 2 : 1)
      const w = name.length * 6.4 + 18
      body +=
        '<rect x="' + qx + '" y="' + (y + 8) + '" width="' + w.toFixed(1) + '" height="26" rx="6" fill="' + col[name] + '" stroke="' + (isNew ? '#1e293b' : 'none') + '" stroke-width="' + (isNew ? 2 : 1) + '"/>' +
        '<text x="' + (qx + w / 2).toFixed(1) + '" y="' + (y + 25.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + name + '</text>'
      qx += w + 8
    })
    if (r.q.length === 0) {
      body += '<text x="640" y="' + (y + 25) + '" font-size="12" fill="#94a3b8">— the ring is empty —</text>'
    }
  })

  const footer =
    '<rect x="24" y="692" width="952" height="64" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="716" font-size="12.5" font-weight="700" fill="#059669">the census: 8 enqueues — one a station, never two · 22 entry scans — 2E, the handshake walked · Θ(V + E)</text>' +
    '<text x="40" y="740" font-size="12" fill="#334155">the ring never holds more than 4 stations (after steps 3 and 4) · the visit order is exactly the leaving order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The queue ledger for the breadth-first walk from Ambavane: nine rows tracing the ring step by step — the source enters, then each dequeue visits one station and scans its list, with Bhorgiri, Cheladi and Fagane entering at step one, Dhamane at step two, Ekveera and Hadshi at step three, Ghodegoan at step four and nothing after — the queue shown as chips with the front at the left, coloured by level, never holding more than four stations, for a census of eight enqueues and twenty-two entry scans." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The queue’s ledger — the ring traced step by step</text>' +
    '<text x="16" y="48" font-size="12" fill="#64748b">Which station leaves, what its list offers, and what the ring holds afterwards — the front at the left; the chips ringed in ink entered the ring at this step.</text>' +
    '<text x="76" y="88" font-size="12" font-weight="700" fill="#64748b">THE STEP</text>' +
    '<text x="310" y="88" font-size="12" font-weight="700" fill="#64748b">THE SCAN OF THE VISITED STATION’S LIST</text>' +
    '<text x="640" y="88" font-size="12" font-weight="700" fill="#64748b">THE RING AFTERWARDS (front → tail)</text>' +
    body +
    footer +
    '</svg>'
}

/* ------------------------------------------------------------------ */
/* THE COMPARISON PLATE (solution figure) — the two orders side by      */
/* side, both lanes coloured by BFS level. The queue’s lane sweeps     */
/* the bands: L0, then L1 L1 L1, then L2 L2 L2 L2. The stack’s lane     */
/* interleaves them: L0, L1, L2, L2, L1, L2, L2, L1 — the same eight   */
/* stations, the same three colours, two disciplines. The footer       */
/* prints the honesty census: same reach, same bill Θ(V + E).           */
/* ------------------------------------------------------------------ */
function ds83CompareSvg(): string {
  const W = 1000
  const H = 560
  const col = ['#d97706', '#059669', '#2563eb']
  const lvOf: Record<string, number> = {
    Ambavane: 0,
    Bhorgiri: 1,
    Cheladi: 1,
    Fagane: 1,
    Dhamane: 2,
    Ekveera: 2,
    Hadshi: 2,
    Ghodegoan: 2,
  }

  const chip = (x: number, y: number, k: number, v: number, name: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="100" height="32" rx="7" fill="' + col[lvOf[name]] + '"/>' +
    '<text x="' + (x + 50) + '" y="' + (y + 20.5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + v + ' · ' + name + '</text>'

  const bfsOrder = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Fagane', 'Dhamane', 'Ekveera', 'Hadshi', 'Ghodegoan']
  const dfsOrder = ['Ambavane', 'Bhorgiri', 'Dhamane', 'Ekveera', 'Cheladi', 'Hadshi', 'Ghodegoan', 'Fagane']

  let lane1 = ''
  bfsOrder.forEach((name, i) => {
    lane1 += chip(72 + i * 108, 130, i, i + 1, name)
  })
  /* the level brackets over the queue’s lane: 1 / 3 / 4 */
  const brk = (x1: number, x2: number, label: string, ci: number): string =>
    '<path d="M ' + x1 + ' 122 L ' + x1 + ' 116 L ' + x2 + ' 116 L ' + x2 + ' 122" fill="none" stroke="' + col[ci] + '" stroke-width="1.5"/>' +
    '<text x="' + ((x1 + x2) / 2) + '" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="' + col[ci] + '">' + label + '</text>'
  const brackets = brk(72, 172, 'level 0', 0) + brk(180, 428, 'level 1', 1) + brk(436, 928, 'level 2', 2)

  let lane2 = ''
  dfsOrder.forEach((name, i) => {
    lane2 += chip(72 + i * 108, 296, i, i + 1, name)
  })
  let tags = ''
  dfsOrder.forEach((name, i) => {
    tags += '<text x="' + (122 + i * 108) + '" y="284" text-anchor="middle" font-size="12" font-weight="700" fill="' + col[lvOf[name]] + '">L' + lvOf[name] + '</text>'
  })

  const legend =
    '<rect x="40" y="356" width="10" height="10" fill="#d97706"/>' +
    '<text x="58" y="365.5" font-size="12" fill="#334155">level 0 — Ambavane</text>' +
    '<rect x="220" y="356" width="10" height="10" fill="#059669"/>' +
    '<text x="238" y="365.5" font-size="12" fill="#334155">level 1 — Bhorgiri · Cheladi · Fagane</text>' +
    '<rect x="520" y="356" width="10" height="10" fill="#2563eb"/>' +
    '<text x="538" y="365.5" font-size="12" fill="#334155">level 2 — Dhamane · Ekveera · Hadshi · Ghodegoan</text>'

  const footer =
    '<rect x="24" y="392" width="952" height="140" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="418" font-size="13" font-weight="700" fill="#1e293b">THE HONESTY CENSUS — engine-verified</text>' +
    '<text x="40" y="442" font-size="12" fill="#334155">both lanes carry all eight stations — the same reachability under two disciplines; the second visit already differs: Bhorgiri → Cheladi for the queue, Bhorgiri → Dhamane for the stack</text>' +
    '<text x="40" y="464" font-size="12" fill="#334155">each walk makes 8 visits and 22 entry scans — every station once, every track’s two entries once: Θ(V + E) for both</text>' +
    '<text x="40" y="486" font-size="12" fill="#334155">the queue’s order hands back hop distances — the level census; the stack’s hands back the walk tree — seven descents, V − 1</text>' +
    '<text x="40" y="510" font-size="12" fill="#64748b">the levels colour the same stations in both lanes — the queue sweeps the bands; the stack threads through them and doubles back</text>'

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The two walk orders side by side, both coloured by breadth-first level: the queue’s lane reads Ambavane, then Bhorgiri, Cheladi and Fagane, then Dhamane, Ekveera, Hadshi and Ghodegoan, sweeping level zero, level one and level two in blocks; the stack’s lane reads Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan and Fagane, interleaving the levels as it threads deep and doubles back — the same eight stations in both lanes at a bill of eight visits and twenty-two entry scans each." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">` +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The two orders side by side — one reach, two disciplines</text>' +
    '<text x="16" y="48" font-size="12" fill="#64748b">Both lanes carry the same eight stations, coloured by BFS level — the queue finishes a level before the next begins; the stack threads through them.</text>' +
    '<text x="40" y="96" font-size="13" font-weight="700" fill="#1e293b">THE QUEUE’S WALK — breadth first</text>' +
    brackets +
    lane1 +
    '<text x="500" y="212" text-anchor="middle" font-size="12" fill="#64748b">the same eight stations · the same three colours · two orders</text>' +
    '<text x="40" y="262" font-size="13" font-weight="700" fill="#1e293b">THE STACK’S WALK — deepest first</text>' +
    tags +
    lane2 +
    legend +
    footer +
    '</svg>'
}

export const blocks83a: Block[] = [
  {
    kind: 'para',
    text: 'Lesson 8.2 ended with the maintenance map stored twice. One store was the 8 × 8 adjacency matrix, with its 22 non-zero cells. The other was the adjacency lists, with their 22 entries riding the tracks. Both storages were priced and queried. But a map is not a journey. You can hold a map all day — it will not tell you where to go next. Picture the parcels inspector, standing at Ambavane of a morning. The manifest names no route. It asks one question: from here, which stations can I reach, and in what order shall I visit them? The first half of that question — reach — is the connectivity question. This chapter has been circling it since its opening census named 8 stations joined by 11 tracks as one component. The second half — order — is new. It is this lesson’s whole subject. A reach is a set. But an inspector rides a sequence. And the sequence must come from somewhere. It comes from a discipline. The disciplines are old friends: chapter 4’s ring queue and chapter 5’s recursion stack. Both are returning now — to walk a graph, instead of serving a line or a tree.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. Five small stops — one for each idea. First, the walk question itself: what it means to visit every reachable station exactly once — and why an undisciplined attempt drowns in revisits. The ring of five alone would loop a careless rider forever. Second, the queue’s discipline — **breadth-first search**: the ring of chapter 4 holds the **frontier** (the waiting stations), the oldest waiter is served first, and the walk from Ambavane is pinned by the engine — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — spreading through three frontier **levels** (rings of stations, one hop apart) that hold 1, 3 and 4 stations: the whole network within two hops. Third, the stack’s discipline — **depth-first search**: chapter 5’s recursion at work on the graph, the deepest fresh turn always taken first, and the walk from Ambavane pinned in its turn — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Fourth, the order honesty: both walks visit all 8 stations — the same reachability, two disciplines. Both pay the same linear bill: every station and every track touched once, $\\Theta(V + E)$. Fifth, the discipline census: what the two walks hand back. The queue’s frontier is the level census itself. The stack’s walk is the recursion read aloud. And they open a door on lesson 8.4’s flood question.',
  },
  {
    kind: 'para',
    text: 'Set the standing state before the first step is walked. The network is the monsoon maintenance map of lesson 8.1. Eight stations: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi. Eleven tracks join them. The whole map is one component. The storage is the adjacency-list form of lesson 8.2 — 22 entries in all, the handshake’s 2 × 11 — and the lists stand pinned. Ambavane’s list runs Bhorgiri, then Cheladi, then Fagane. Bhorgiri’s runs Ambavane, then Dhamane. Cheladi’s runs Ambavane, then Ekveera, then Hadshi. And so on through the map — every list in the order the engine fixed. The inspector rides from Ambavane. Every order this lesson prints is the engine’s own walk over those lists. Nothing here is invented. Nothing depends on a choice we did not pin. Given the same lists, every run of either discipline produces the same order. That determinism is not a small point. The same lists in, the same order out — every time. It is what makes the **traversals** censuses — answers you can check, not moods.',
  },

  { kind: 'heading', text: 'The walk question — reach, and in what order' },

  {
    kind: 'para',
    text: 'Read the question twice. Its two halves want different answers. The reach half — which stations — is a question about a set. Which stations are connected to Ambavane by some chain of tracks? Lesson 8.1’s census already answers that on this map. The 8 stations and 11 tracks close into one component, and every station is reachable from every other. The order half — in what order — is a question about a sequence. And a set does not wear a sequence. Nothing in the map itself says whether the inspector should ride to Bhorgiri before Cheladi. Or plunge through Bhorgiri straight to Dhamane before ever looking east. The tracks are undirected. The lists are ordered only because chapter 3’s pointer craft threads each neighbour chain in a fixed order. So the order must come from a rule that is not in the map. The rule is a discipline. A discipline is exactly what this book’s structure zoo has been training since chapter 2: a container with a service law. Serve the oldest waiting station first, and you get one order. Serve the newest discovery first, and you get another. Two rules, two orders. The map itself stays quiet.',
  },
  {
    kind: 'para',
    text: 'Name the danger before either walk is run. Suppose the inspector simply rides. From Ambavane, take the first track on the list. At each station, take the first track not just ridden. On the ring of five, a rider with no memory arrives back at Ambavane. The ring of five is the cycle lesson 8.1 drew as the walk the tree forbids: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane. The manifest is unwritten. There is no obvious next move. Every track out of here has been ridden. Yet Ekveera, two hops away, has never been visited. The cure is **marking**, the oldest trick in the walker’s book. A station is stamped the moment it is first touched. A stamped station is never touched again. One stamp is all a station ever gets. The book’s own ancestors make the point compactly. Chapter 4’s ticket line needed no marking: a customer leaves the counter once and is done. Chapter 5’s recursion needed marking — the visited array — because a tree’s branches would otherwise call each other back forever. A graph has the line’s cycles and the tree’s branches both. So the marking is not optional. With it, every station is visited exactly once and every list is scanned at most once. Without it, neither promise holds.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE TRAVERSAL — a walk under a discipline',
    text: 'A traversal of a graph from a source station is a walk that records every station reachable from the source exactly once, in an order fixed by the service law of a frontier container. In five-year-old words: a traversal is a walk with rules — the rules pick who is visited next. Three laws make it a traversal. Marking: a station is stamped at first touch, and a stamped station is never touched again. So each of the V stations is recorded exactly once. Eight records on the maintenance map. Scanning: visiting a station means walking its adjacency list once — so each of the 2E list entries is read exactly once. Twenty-two scans here. Discipline: the order in which marked-but-unvisited stations are served comes from the container. First in, first out gives breadth-first search. Last in, first out — the call stack — gives depth-first search.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'traversal', def: 'a walk over a graph with rules. Every station reachable from the source is recorded exactly once. Every list entry is scanned exactly once. And the visit order is fixed by the service law of the frontier container — the queue’s or the stack’s.' },
      { term: 'breadth-first search (BFS)', def: 'the traversal whose frontier is a queue. The oldest waiting station is always served first, so the walk spreads outward level by level — from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan.' },
      { term: 'depth-first search (DFS)', def: 'the traversal whose frontier is a stack. The newest discovery is pursued first, so the walk runs as deep as a fresh neighbour allows before it turns back — from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane.' },
      { term: 'frontier', def: 'the container holding the discovered-but-not-yet-visited stations — the ring queue in BFS, the call stack in DFS. The rule that serves this container is the traversal’s order.' },
      { term: 'visit order', def: 'the order in which stations are recorded. For the queue, it is the order stations leave the ring. For the stack, it is the order frames are pushed. Both are pinned by the engine on the maintenance map’s lists.' },
      { term: 'level', def: 'the hop distance from the source — the census BFS hands back for free. Level 0: Ambavane. Level 1: Bhorgiri, Cheladi, Fagane. Level 2: Dhamane, Ekveera, Hadshi, Ghodegoan. That is 1 + 3 + 4 = 8 stations, nothing farther than two tracks out.' },
      { term: 'marking', def: 'the stamp that keeps a traversal finite. A station is marked at first touch — on entering the ring for BFS, at the push for DFS. A marked station is never enqueued or descended into again. Without it, the ring of five walks a rider in circles.' },
      { term: 'tree edge', def: 'a track the walk rides down, from a visited station to a fresh neighbour. There are seven on the maintenance map — V − 1, chapter 5’s tree law resurfacing inside the graph. The other four tracks are scanned, never descended.' },
    ],
  },

  { kind: 'heading', text: 'Breadth-first — the queue’s discipline' },

  {
    kind: 'para',
    text: 'Chapter 4 built the ring queue for exactly this temperament. The station that enters first is served first. The ring’s fairness is total — no waiter jumps the line. Breadth-first search is what happens when the frontier of a graph walk is that ring. The source station is marked and enqueued. Then a heartbeat repeats until the ring is empty. The oldest waiter leaves — that departure is the visit. Its adjacency list is scanned once, left to right. Every neighbour the scan finds unmarked is marked, and it enters at the tail. Nothing else happens. Ever. That is the whole machine. Really. The marking at the door is the detail that keeps the walk finite. The ring’s fairness is the detail that keeps it level. Why? Stations enter in the order they are discovered, and they leave in the order they entered. So the walk cannot leapfrog a nearby station for a farther one. It finishes each ring of neighbours before it touches the next ring out.',
  },
  {
    kind: 'para',
    text: 'The heartbeat deserves its ledger. Every claim this lesson makes about the queue’s walk is read straight off it. The engine has run the walk over the pinned lists from Ambavane. The table below is the trace, step by step: which station leaves the ring, what its list offered, and what the ring held afterwards. Two reading rules unlock the ledger. Learn them once and the table reads itself. First, the **visit order** is the leaving order. Ambavane is visit 1 because it leaves first. Ghodegoan is visit 8 because it leaves last. Second, a station can appear in the ring at most once — it was marked at the door when it entered. So the ring’s contents are always a set of stations waiting for their first and only visit.',
  },
  {
    kind: 'algorithm',
    title: 'Breadth-first search — the queue’s walk (adjacency-list form)',
    lines: [
      { code: 'BFS-WALK(G, source):', note: 'G is the adjacency-list map — the 22 pinned entries; the source is Ambavane.' },
      { code: '  for each station s: state[s] ← unseen', note: 'every station starts unseen — the census is empty.' },
      { code: '  state[source] ← waiting · ENQUEUE(source)', note: 'marking at the door: the source is stamped the moment it enters the ring.' },
      { code: '  while the ring is not empty:', note: 'the heartbeat — it repeats until the frontier is spent.' },
      { code: '    u ← DEQUEUE() · record u', note: 'the visit: the order stations leave the ring is the visit order itself.' },
      { code: '    for each neighbour v of u, in u’s list order:', note: 'one pass over u’s list — the 22-entry census is walked here, each entry once.' },
      { code: '      if state[v] = unseen:', note: 'the three states: unseen · waiting (in the ring) · done (visited).' },
      { code: '        state[v] ← waiting · ENQUEUE(v)', note: 'a station enters the ring at most once — the first touch wins.' },
      { code: '  return the recorded order and the levels', note: 'the level of v is its discoverer’s level plus one — the frontier census, free.' },
    ],
    note: 'On the pinned lists from Ambavane the heartbeat runs eight steps, enqueues 8 stations once each and scans 22 list entries once each — $\\Theta(V + E)$.',
  },
  {
    kind: 'table',
    caption: 'The ring’s ledger — the BFS walk from Ambavane traced step by step, engine-verified (C01, C02).',
    head: ['Step', 'The visit — the ring serves', 'The scan of the visited list', 'The ring afterwards (front → tail)'],
    rows: [
      ['1', 'Ambavane', 'Bhorgiri, Cheladi, Fagane — all three fresh: all three enter', 'Bhorgiri · Cheladi · Fagane'],
      ['2', 'Bhorgiri', 'Ambavane seen · Dhamane fresh: Dhamane enters', 'Cheladi · Fagane · Dhamane'],
      ['3', 'Cheladi', 'Ambavane seen · Ekveera fresh · Hadshi fresh: both enter', 'Fagane · Dhamane · Ekveera · Hadshi'],
      ['4', 'Fagane', 'Ambavane seen · Ekveera already waiting · Ghodegoan fresh: Ghodegoan enters', 'Dhamane · Ekveera · Hadshi · Ghodegoan'],
      ['5', 'Dhamane', 'Bhorgiri seen · Ekveera waiting · Ghodegoan waiting: nothing enters', 'Ekveera · Hadshi · Ghodegoan'],
      ['6', 'Ekveera', 'Cheladi seen · Dhamane seen · Fagane seen: nothing enters', 'Hadshi · Ghodegoan'],
      ['7', 'Hadshi', 'Cheladi seen · Ghodegoan waiting: nothing enters', 'Ghodegoan'],
      ['8', 'Ghodegoan', 'Dhamane, Fagane, Hadshi — all seen: the ring empties, the walk ends', '— empty —'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger column by column. The structure falls out. The visit column prints the pinned order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. First level 0. Then the three stations of level 1, in Ambavane’s list order. Then the four stations of level 2, in the order they were first touched: Dhamane from Bhorgiri, Ekveera and Hadshi from Cheladi, Ghodegoan from Fagane. The ring column prints the frontier’s width. It grows to four stations after step 3 — Fagane, Dhamane, Ekveera, Hadshi. It stands at four again after step 4. Never more. Four is the widest the frontier ever gets. The queue never needs to hold more than the two levels it straddles. And the scan column prints the discipline’s economy. Steps 5 through 8 scan their lists and enqueue nothing. Why? By the time level 2’s stations leave the ring, every neighbour they could offer is already marked.',
  },
  {
    kind: 'figure',
    caption: 'The BFS frontier from Ambavane, banded: level 0 holds Ambavane alone; level 1 holds Bhorgiri, Cheladi and Fagane — exactly Ambavane’s list; level 2 holds Dhamane, Ekveera, Hadshi and Ghodegoan, with the enqueue numbers 1 through 8 stamped on the stations. The seven blue descents carry the frontier down a band; the four dashed tracks — Dhamane–Ekveera, Dhamane–Ghodegoan, Ghodegoan–Hadshi and Ekveera–Fagane — are walked, never descended through; the census strip sums 1 + 3 + 4 = 8: the whole network within two hops. The bands are the theorem, drawn.',
    svg: ds83BfsWalkSvg(),
  },
  {
    kind: 'para',
    text: 'The bands are not a drawing convenience. They are a theorem wearing a picture. Look at any track on the map. It joins either two stations of one level, or stations of adjacent levels. Never a jump of two or more. Why? Suppose a level-k station had a track to a station two levels deeper. The walk would have discovered the deeper one only one level below k, through that very track. A contradiction. So the level of a station is exactly the number of tracks on the shortest ride from the source. The walk discovers nothing later than it must. And nothing earlier than it can. The bands are honest — that is the point. On this map the consequence is compact. The level census reads 1, 3, 4. The deepest band is two hops out: the whole network lies within two rides of Ambavane. When the parcels desk asks how many tracks a parcel must ride to Ghodegoan, the walk has already answered. Two — Ambavane → Fagane → Ghodegoan. And for Ekveera: two — Ambavane → Cheladi → Ekveera.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE FRONTIER LEVELS — the queue’s walk is the level census',
    text: 'Run BFS from a source and every station v is assigned level(v) = level(its discoverer) + 1, with the source at level 0. On the maintenance map the census prints: level 0 — Ambavane; level 1 — Bhorgiri, Cheladi, Fagane; level 2 — Dhamane, Ekveera, Hadshi, Ghodegoan; sizes 1 + 3 + 4 = 8 (C02). Two facts make this a theorem and not a coincidence. Fact one: the level of v is exactly the hop distance — the number of tracks on the shortest ride from the source. Every edge joins stations whose levels differ by at most one, so no ride can reach v in fewer tracks. And the walk’s own discovery exhibits a ride in exactly that many. Fact two: the visit order completes each level before the next begins. So the leaving order reads the bands off aloud: 0, then 1, 1, 1, then 2, 2, 2, 2.',
  },
  {
    kind: 'equation',
    latex: '\\text{level}(v) = \\delta(s, v)',
    note: 'The level BFS assigns to a station v from source s equals the hop distance δ(s, v) — the count of tracks on the shortest ride; on this map Ghodegoan sits at level 2 because Ambavane → Fagane → Ghodegoan rides two tracks and no ride is shorter.',
  },
  {
    kind: 'example',
    title: 'Illustration 1. The queue’s walk from Ambavane, read hop by hop',
    steps: [
      'Take the source and its pinned list. Ambavane is marked at the door and enqueued — the ring holds one station. Its list runs Bhorgiri, then Cheladi, then Fagane.',
      'So, step 1: Ambavane leaves (visit 1). Its scan finds all three neighbours fresh. Bhorgiri, Cheladi and Fagane enter in list order — level 1’s waiting places filled at a stroke.',
      'Now, steps 2 through 8 — the ring drains in strict entry order. Bhorgiri (visit 2) seats Dhamane. Cheladi (visit 3) seats Ekveera and Hadshi. Fagane (visit 4) seats Ghodegoan, its scan passing Ekveera by as already waiting. Then Dhamane, Ekveera, Hadshi and Ghodegoan leave as visits 5 through 8, each scan finding every neighbour already marked. Four visits, zero enqueues, the ring runs dry.',
      'Check the census: eight visits, twenty-two entry scans, the ring never wider than four. And the order — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — wearing levels 0, 1, 1, 1, 2, 2, 2, 2. The bands are right there in the order.',
      'Hence the reach: all eight stations — the whole network within two hops. The inspector’s round is level-headed by construction: nearest band first, always.',
    ],
    answer: 'The queue’s walk: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — levels 1 · 3 · 4, the whole network within two hops of the source, at a bill of 8 visits and 22 scans.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why first in, first out IS breadth — the ring’s arithmetic',
    text: 'The queue does not try to be level-headed. It simply serves the oldest waiter, and the levels fall out. Watch the arithmetic. Ambavane is dequeued. Its three fresh neighbours enter behind one another. Bhorgiri leaves next — it entered first. Its fresh finds are two tracks out. But they enter behind Cheladi and Fagane, which entered earlier — and are therefore served earlier. By induction on the leaving order, every station served before a level-2 station is level 0 or level 1. The ring cannot serve a deeper station while a shallower one waits. Why? The shallower one entered earlier, and the ring is fair. That is the whole proof. Breadth is not a policy — it is what first in, first out computes. Chapter 4’s counter-discipline — serve the newest arrival first — would have produced the stack’s corridor instead. And that is exactly this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'The queue’s walk is now fully on the table. Its order. Its ledger. Its levels. Its bill of eight visits and twenty-two scans. And its one visible limitation — which is also its character. It is level-headed to a fault. It will not look past the nearest unvisited station while any nearer station waits. Its order reads like a well-organised round, nearest deliveries first. That is one temperament — a calm, patient one. The map has room for exactly one other. This second temperament takes the first fresh turn and follows it as far as it goes. It belongs to a different container — one the book met in chapter 5: the stack.',
  },
]

/* Seat 8.3 — “Traversals as Structure Discipline”. Part B: the MIDDLE
   third of the lesson: THE DFS — the stack’s discipline (C03: the walk
   from Ambavane is one unbroken eight-station corridor, Ambavane →
   Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane,
   seven descents = V − 1 tree edges, four scanned-only tracks), the
   recursive algorithm, the stack’s ledger table, the DFS walk figure,
   Illustration 2, the depth-first misreads — then THE ORDER HONESTY
   (C04): one reach, two orders, the linear bill derived
   (V + 2E = 8 + 22 = 30 touches, Θ(V + E)), the comparison table and
   the order-honesty theorem. */

export const blocks83b: Block[] = [
  { kind: 'heading', text: 'Depth-first — the stack’s discipline' },

  {
    kind: 'para',
    text: 'Chapter 5 built the stack — and then let it disappear into a syntax. Recursion is a program calling itself. The machine’s quiet bookkeeping — push a frame, run it, pop the frame — was the whole machinery underneath. Depth-first search is chapter 5’s recursion, pointed at a graph. Can you guess what changes? Almost nothing. The walk stands inside one station’s frame. It reads that station’s list. It takes the first fresh neighbour it finds — not as a place to remember for later, but as the very next place to be. It calls itself there. From that new frame the same rule applies immediately — before any of the first station’s remaining neighbours are even glanced at. The discipline is not a policy of preferring depth. It is the total absence of a reason to return. The walk returns only when the thread in hand has no fresh neighbour left. Not one step sooner. That is the stack’s whole character.',
  },
  {
    kind: 'para',
    text: 'The marking discipline moves with the temperament. In the queue’s walk, a station was marked at the door of the ring, on entry. In the stack’s walk, a station is marked at the push — the moment the walk descends into it. That is the moment it is first touched. The difference sounds small. It is not. Small rule, big consequence. Mark at the pop instead, and a station sitting in several lists could be pushed several times. Watch Fagane. It sits in three lists on this map — Ambavane’s, Ekveera’s and Ghodegoan’s. Only the push-time stamp guarantees that the first list to reach it wins, and the others find it seen. The pop, when it comes, is the finish. A station whose list is fully scanned is done. Its frame leaves the stack. And the walk resumes in the caller’s frame exactly where it left off — with the next entry of the caller’s list.',
  },
  {
    kind: 'algorithm',
    title: 'Depth-first search — the stack’s walk (recursive form)',
    lines: [
      { code: 'DFS-WALK(u):', note: 'called once on the source — Ambavane — and then only on fresh neighbours.' },
      { code: '  mark u · record u', note: 'marking at the push: the visit number is stamped on the way down.' },
      { code: '  for each neighbour v of u, in u’s list order:', note: 'the same 22 entries, the same order as the queue’s walk — only the service law differs.' },
      { code: '    if v is unmarked: DFS-WALK(v)', note: 'the descent — the deepest fresh turn is always taken at once.' },
      { code: '  return to the caller', note: 'the pop: u’s list is done; the walk backtracks only when no fresh neighbour remains.' },
    ],
    note: 'On the pinned lists from Ambavane the recursion pushes eight frames and never pops before the last push — the whole network in one corridor; 8 visits, 22 scans, $\\Theta(V + E)$.',
  },
  {
    kind: 'para',
    text: 'The engine has run the stack’s walk over the same pinned lists. The ledger below records it frame by frame. Each visit is a push. The move that caused it is a descent into a fresh neighbour. The stack underneath is printed bottom to top. Read the visit column first. Keep your finger on the stack column. The two together are the recursion made visible — the stack grows one frame at a time, and you can watch it happen.',
  },
  {
    kind: 'table',
    caption: 'The stack’s ledger — the DFS walk from Ambavane traced frame by frame, engine-verified (C03). Letters: A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi. The pops — Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane, in that order — all come after the eighth visit.',
    head: ['Visit', 'The move — a descent into a fresh neighbour', 'The stack underneath (bottom → top)'],
    rows: [
      ['1', 'Ambavane — the source frame; its list begins Bhorgiri', 'A'],
      ['2', 'descend Ambavane → Bhorgiri: the first fresh entry of Ambavane’s list', 'A · B'],
      ['3', 'descend Bhorgiri → Dhamane: Ambavane seen, Dhamane fresh', 'A · B · D'],
      ['4', 'descend Dhamane → Ekveera: Bhorgiri seen, Ekveera fresh', 'A · B · D · E'],
      ['5', 'descend Ekveera → Cheladi: Dhamane seen, Cheladi fresh', 'A · B · D · E · C'],
      ['6', 'descend Cheladi → Hadshi: Ambavane and Ekveera seen, Hadshi fresh', 'A · B · D · E · C · H'],
      ['7', 'descend Hadshi → Ghodegoan: Cheladi seen, Ghodegoan fresh', 'A · B · D · E · C · H · G'],
      ['8', 'descend Ghodegoan → Fagane: Dhamane and Hadshi seen, Fagane fresh — the eighth frame', 'A · B · D · E · C · H · G · F'],
    ],
  },
  {
    kind: 'figure',
    caption: 'The DFS walk from Ambavane on the maintenance map: the seven accent descents form the corridor Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane, visit numbers 1 through 8 stamped at the stations; the four dashed tracks — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan and Ekveera–Fagane — are scanned, never descended. The strip below shows the stack at visit 8: all eight frames, the whole network in one corridor — V − 1 = 7 tree edges inside the 11-track network. One corridor, seven descents — the whole map in one thread.',
    svg: ds83DfsWalkSvg(),
  },
  {
    kind: 'para',
    text: 'Read the walk’s shape before its details. The shape is the surprise. The eight visits are eight pushes — and nothing else. Between visit 1 and visit 8 the stack never pops, never doubles back, never hesitates. The corridor runs Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane. Seven descents through all eight stations. The entire network walked in one unbroken thread. Why? The pinned lists happened to offer exactly this: each station’s first fresh entry led onward until every station had been pushed. So the deepest moment is not in the middle of the walk. It is at its end. Visit 8 finds all eight frames on the stack at once — the whole map held inside one recursion. Now compare the two containers. A queue that never held more than four stations produced this walk’s level-headed twin. A stack that held all eight produced this one. The containers’ widths are the disciplines made visible.',
  },
  {
    kind: 'para',
    text: 'The seven descents deserve their own reading. They are not merely the walk’s history. They are a structure the walk hands back. No station is descended into twice. So the descents form a tree — a tree inside a graph, chapter 5 again. Every station except the source is entered exactly once, through exactly one track, from exactly one parent. Seven tracks carry the walk — and those seven are the **tree edges**. The remaining four of the map’s eleven — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane — are scanned but never ridden down. Their turns come only as the recursion unwinds. And the count seven is no accident: V − 1, the tree law of chapter 5, resurfacing inside the graph. A connected graph on V stations always contains such a tree — the walk’s descents find one. And the tracks the walk does not ride are exactly the graph’s freedom over the tree. They are the cycles that made this chapter necessary, measured out at four tracks on this map.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. The stack’s walk from Ambavane, read frame by frame',
    steps: [
      'Take the source under the deepest-first rule. Ambavane is pushed and marked (visit 1). The walk reads its list for the first fresh entry — Bhorgiri. There it goes.',
      'So, the plunge builds one descent at a time. Bhorgiri (visit 2) — its only fresh neighbour is Dhamane. Dhamane (visit 3) — its first fresh entry is Ekveera. Ekveera (visit 4) — its first fresh is Cheladi. Cheladi (visit 5) — its fresh is Hadshi. Hadshi (visit 6) — its fresh is Ghodegoan.',
      'Now, at Ghodegoan (visit 7) the list reads Dhamane — seen; Fagane — fresh; Hadshi — seen. The walk descends to Fagane (visit 8). The stack now holds A · B · D · E · C · H · G · F — all eight stations. The deepest moment arrives at the last visit.',
      'Check the pops: after visit 8 no fresh station remains anywhere. So the frames finish in reverse — Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane. And the four tracks scanned on the way back up (Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane) were never descended through.',
      'Hence the order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. One unbroken corridor of seven descents — V − 1 tree edges, chapter 5’s tree law resurfacing inside the graph.',
    ],
    answer: 'The stack’s walk: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — eight pushes, no pop before the last, and seven descents forming a spanning tree.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three depth-first misreads, named before they cost marks',
    text: 'First, deepest is not farthest. The discipline takes the newest thread, not the globally farthest station. Visit 5, Cheladi, sits one hop from the source. It is taken mid-corridor because it is Ekveera’s first fresh entry. A farthest-first rule would have gone hunting elsewhere — and produced someone else’s walk entirely. Second, the walk follows the lists, not the degrees. Dhamane’s fresh options at visit 3 are Ekveera and Ghodegoan (Bhorgiri is seen). The walk takes Ekveera because Dhamane’s list offers Ekveera first. A highest-degree-neighbour rule is nobody’s traversal. Third, marking must happen at the push, not the pop. Fagane sits in three lists — Ambavane’s, Ekveera’s and Ghodegoan’s. Only the stamp at first touch guarantees that the later scans, Ekveera’s and Ambavane’s, find it seen. Mark at the pop, and the same station can ride the stack twice. Keep the honest slogan: depth-first is a discipline of the thread, not a ranking of the map.',
  },

  { kind: 'heading', text: 'The order honesty — one reach, two disciplines, one bill' },

  {
    kind: 'para',
    text: 'Set the two walks side by side. The first honesty is reach. Both orders contain all eight stations — and they must. Reachability is a property of the map (one component, every station reachable from every other). Any complete traversal records exactly the reachable set, whichever container serves it. The second honesty is order. It is a standing indictment of any claim that the orders should agree: they differ from the second visit onward. The queue prints Bhorgiri, Cheladi, Fagane before any level-2 station appears. The stack prints Bhorgiri, Dhamane, Ekveera before it ever returns to level 1’s Cheladi. And Fagane — third in the queue’s order — is the stack’s last visit of all. Same reach, same eight visits, two sequences. Why? The sequences are written by the containers, and the containers disagree about fairness. The ring serves the oldest waiter. The stack serves the newest arrival. Two fair rules that cannot agree.',
  },
  {
    kind: 'para',
    text: 'The third honesty is the bill. It is the same bill twice. Count it once and you have counted it for both. Count what either walk does. It visits each station once — marking at first touch forbids seconds. It scans each station’s list exactly once, during that station’s single visit. The lists hold the handshake’s 22 entries in all — lesson 8.1 pinned the degree census 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11, and lesson 8.2 stored exactly those entries. So the scans total 22 for the queue’s walk, and 22 for the stack’s walk alike. The container changes the order of the work, never the amount of it. Both walks are linear in the network itself. The derivation below turns the count from an observation into a theorem.',
  },
  {
    kind: 'derivation',
    title: 'The linear bill — why both walks cost V + E',
    statement: 'On the adjacency-list map, the queue’s walk and the stack’s walk from any single source each finish in time linear in the network itself.',
    steps: [
      {
        label: 'Count the visits',
        formula: 'V = 8',
        explanation: 'Marking at first touch means a station is recorded once and never touched again. So the walk records exactly V visits — eight on the maintenance map — whichever container serves the frontier.',
      },
      {
        label: 'Count the scans',
        formula: '2E = 22',
        explanation: 'Each visit scans that station’s list once. The lists hold the handshake’s 22 entries in all. So the entire walk reads each of the 22 entries exactly once.',
      },
      {
        label: 'Price a scan',
        explanation: 'One entry scan is one pointer step and one three-state test. That is constant work — the same small price for the ring and the stack alike.',
      },
      {
        label: 'Sum the touches',
        formula: 'V + 2E = 8 + 22 = 30',
        explanation: 'The total work is the eight markings plus the twenty-two scans. Thirty constant-sized touches — the same count for the queue and the stack.',
      },
    ],
    result: 'Both walks are $\\Theta(V + E)$: every station touched once, every track’s two entries scanned once — the disciplines differ in order, never in bill.',
  },
  {
    kind: 'formula',
    name: 'The traversal bill',
    latex: 'T_{\\text{walk}} = \\Theta(V + E)',
    note: 'On the adjacency lists — the house this chapter chose at 8.2 for its 22 entries against the matrix’s 64 cells. A matrix-based walk would scan all 64 cells instead, $\\Theta(V^2)$. On a sparse map that is the difference between 30 touches and 64.',
  },
  {
    kind: 'table',
    caption: 'One reach, two disciplines, one bill — the comparison on a plate (C01, C03, C04).',
    head: ['', 'The queue’s walk (BFS)', 'The stack’s walk (DFS)'],
    rows: [
      ['the service law', 'the oldest waiter first — first in, first out', 'the newest discovery first — last in, first out'],
      ['the container', 'chapter 4’s ring queue', 'chapter 5’s call stack — recursion itself'],
      ['the order from Ambavane', 'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan', 'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane'],
      ['the shape of the walk', 'level by level: 1, then 3, then 4 — the whole map within two hops', 'one eight-station corridor — all eight frames on the stack at visit 8'],
      ['the frontier census', 'levels — the hop-distance table', 'the walk tree — 7 descents, V − 1'],
      ['the bill', '8 visits + 22 scans — Θ(V + E)', '8 visits + 22 scans — Θ(V + E)'],
    ],
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE ORDER HONESTY — same reach, same bill, two orders',
    text: 'Both walks from Ambavane record all eight stations — the reachability is the map’s, not the container’s. Both touch each station once and each of the 22 list entries once: 8 visits + 22 scans, $\\Theta(V + E)$ (C04). What differs is the order — and only the order. The queue prints Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. The stack prints Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. The difference is structural, not cosmetic. The first order is a distance table read aloud — levels 0, 1, 1, 1, 2, 2, 2, 2, each band completed before the next. The second is a call sequence read aloud — one unbroken corridor eight frames deep, with level 1’s Cheladi visited fifth and Fagane last. When an examination asks which walk produced an order, it is really asking which of these two reports the order is.',
  },
  {
    kind: 'para',
    text: 'So the honesty census stands: one reach, two orders, one bill. What remains is to take the census seriously as structure. Ask not merely what the walks cost, or in what order they print. Ask what each one knows when it is done. The answer is the lesson’s title claim. These traversals are not bookkeeping at all. Each is a container computing a census of the map while it walks. And the final section reads the two censuses out loud.',
  },
]

/* Seat 8.3 — “Traversals as Structure Discipline”. Part C: the LAST
   third: THE DISCIPLINE CENSUS (C05 — BFS’s frontier IS the level
   census; DFS’s walk IS the recursion read aloud, the seven descents a
   spanning tree), the door to 8.4’s flood question (D01), Illustration
   3, the GATE S4 lens (C06), the quiz (pinned key [2, 1, 0, 0, 3]) and
   the exercises (6 questions across L1/L2/L3, with the queue-ledger
   and comparison-plate solution figures). */

export const blocks83c: Block[] = [
  { kind: 'heading', text: 'The discipline census — traversals as structure discipline' },

  {
    kind: 'para',
    text: 'What does the parcels desk own when the queue’s walk is over? A record, certainly — the pinned order of eight names. But the record is the least of it. The real prize is quieter. Without one extra step, the walk has also computed a distance table. Every station wears its level. The level is the count of tracks on the shortest ride from Ambavane. The census reads: Ambavane 0; Bhorgiri, Cheladi, Fagane 1; Dhamane, Ekveera, Hadshi, Ghodegoan 2. So a parcel for Ekveera rides two tracks (Ambavane → Cheladi → Ekveera). A parcel for Ghodegoan rides two (Ambavane → Fagane → Ghodegoan). Nothing in the network costs more than two. That is a gift, and it came free. The priority queue of chapter 6 — the one Dijkstra rode at 6.3 — will grow this gift. It will become the weighted shortest-ride engine the Algorithms book owns. The seed is already here, and the seed is free: breadth-first is a distance computation wearing a queue’s clothes.',
  },
  {
    kind: 'para',
    text: 'The stack’s walk hands back a different report. Reading it aloud is the best way to hear what recursion is. The visit order is the call sequence. Visit 5, Cheladi, means the machine stood five frames deep and made a call. The finish order — Fagane, Ghodegoan, Hadshi, Cheladi, Ekveera, Dhamane, Bhorgiri, Ambavane — is the pop sequence, the recursion unwinding in strict reverse. Between the two sequences the walk has built something. Seven descents, each a track from a parent to a first-touched child. A tree spanning all eight stations, with V − 1 = 7 edges — chapter 5’s law alive inside the graph. And the four tracks the walk never rides — Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane — are precisely the map’s freedom over that tree. A connected graph is a spanning tree plus the extra tracks that close cycles. The stack’s walk, run once, separates the two halves and reports the tree.',
  },
  {
    kind: 'para',
    text: 'So the census reading of the two traversals — the reading this lesson’s title claims — is this. Each walk is a container computing a structure report on the map. The queue’s frontier is the level census: the discipline of serving the oldest waiter produces, unasked, the hop-distance table. The stack’s walk is the recursion read aloud: the discipline of taking the newest thread produces, unasked, a spanning tree and its call sequence. Neither walk was designed to produce these reports. No one asked for them. They come anyway. The reports are what the disciplines are. That is what it means for a traversal to be structure discipline rather than bookkeeping. The order is not overhead on the way to the answer. The order is the answer — and the container is the algorithm.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'THE DISCIPLINE CENSUS — what each walk hands back',
    text: 'BFS’s frontier IS the level census. The queue’s leaving order comes banded — 1, then 3, then 4. The bands are hop distances — a distance table the inspector gets for free. DFS’s walk IS the recursion read aloud. The visit order is the call sequence (one push a visit, all eight frames at visit 8). The finish order is the pop sequence. And the seven descents are a spanning tree — V − 1 edges, chapter 5’s tree law resurfacing inside the graph. Neither walk is bookkeeping. Each is a structure report written by a container’s service law. The four tracks the stack scans but never rides are exactly the cycles’ worth of extra track that a tree cannot hold. That is the graph’s freedom over its tree, measured at four tracks on this map.',
  },
  {
    kind: 'example',
    title: 'Illustration 3. The two censuses, read off the two walks',
    steps: [
      'Take the queue’s walk first. Read it as a report, not a record. Every station wears a level — Ambavane 0; Bhorgiri, Cheladi and Fagane 1; Dhamane, Ekveera, Hadshi and Ghodegoan 2. And each level is a hop distance.',
      'So, the report answers ride-count questions outright. A parcel for Ghodegoan rides 2 tracks at the shortest (Ambavane → Fagane → Ghodegoan). A parcel for Ekveera rides 2 (Ambavane → Cheladi → Ekveera). Nothing in the network costs more than 2.',
      'Now, the stack’s walk as a report. Its seven descents — Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane — form a tree on all eight stations, 7 = V − 1 edges. And the four tracks the walk never descends are exactly the cycles’ worth of extra track: Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan, Ekveera–Fagane.',
      'Check the honesty of both reports. The level table does not depend on the lists’ order — shuffle the lists and the levels stand; only the names inside a band shuffle. The walk tree does depend on them. Fagane’s discoverer is Ghodegoan only because Ghodegoan’s frame scans before Ekveera’s list resumes. The reach never changes. The tree can.',
      'Hence the census reading: two walks, two structure reports. The queue hands the map’s distance table. The stack hands a spanning tree. And neither is bookkeeping. Two free gifts from two service laws.',
    ],
    answer: 'BFS reports the hop distances (levels 0, 1, 2 — nothing more than two tracks out); DFS reports the call sequence and a spanning tree of 7 = V − 1 descents, with the four undescended tracks naming the cycles.',
  },
  {
    kind: 'para',
    text: 'The door to lesson 8.4 opens exactly here. The traversals answer the reach question by walking. Run the queue from Ambavane, and the level census says everything rides within two hops. But the monsoon is coming. Every year it comes, and every year it cuts. With it comes the question that walking answers expensively. When the flood severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — is the reach still everything? The walks could answer, by re-running over the surviving 7 tracks and counting what they record. But the after-state question is asked again and again as tracks fail. The chapter’s final discipline answers it without walking: the union-find, whose FIND and UNION keep the component census current track by track. That is the next lesson’s ground. The traversals are its doorstep — the baseline census of what one component means, before the flood asks what remains.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — order censuses, drilled cold',
    text: 'The standing families: given a drawn graph with named adjacency lists, read the BFS or DFS order — deterministic, one answer. Read the level census. And the subtler family — which orders could possibly arise. The drills that pay. First, within-level order follows the lists. On the pinned lists Hadshi is recorded before Ghodegoan (Cheladi’s scan at step 3 precedes Fagane’s at step 4). Alphabetising level 2 is the classic miss. Second, level 1 is exactly the source’s list — Bhorgiri, Cheladi, Fagane, nothing else. Any option that promotes Dhamane or Hadshi to level 1 refuses in one step, since no track reaches them from Ambavane directly. Third, refuse an order in one step. A level-2 station before level 1 is finished is never BFS (Dhamane third is the standing refusal). A visit whose station is not adjacent to the previous frame’s station is never DFS. Fourth, the bill is O(V + E) on the lists — 8 visits + 22 scans here. A matrix-based walk pays the 64-cell census of lesson 8.2 instead. Fifth, both walks share the reach. So which stations are reachable is answered identically — the order is where the disciplines show. These are census questions. Everything is countable from the drawing, and the counting is the exam.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The parcels inspector starts at Ambavane. The desk runs the queue’s walk over the pinned lists. In what order are the eight stations recorded?',
        options: [
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the deepest-first reading, which the ring produces as well',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Ghodegoan, Hadshi — the levels are right, the within-level order alphabetical',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0, then level 1 in list order, then level 2 in first-touch order',
          'Ambavane, Cheladi, Hadshi, Ghodegoan, Fagane, Bhorgiri, Dhamane, Ekveera — the ring of five first, then the three inner stations',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi — seven stations; Ghodegoan is unreachable from Ambavane',
        ],
        answer: 2,
        explain:
          'The ring serves the oldest waiter first, so the bands drain in order. Ambavane’s dequeue seats Bhorgiri, Cheladi and Fagane (level 1, in list order). The level-1 drains then seat Dhamane (from Bhorgiri), Ekveera and Hadshi (from Cheladi), then Ghodegoan (from Fagane). That is the pinned order of option 2. Hadshi is recorded before Ghodegoan because Cheladi’s scan at step 3 precedes Fagane’s at step 4. Option 0 is the stack’s walk — a ring never leaves for Dhamane while Cheladi and Fagane still wait. Option 1 has the right levels but alphabetises level 2: Ghodegoan is discovered from Fagane, one step after Hadshi is discovered from Cheladi. The lists fix the within-level order, and the alphabet has no vote. Option 3 is a cycle reading, not a traversal: the queue must finish level 1 before any level-2 station. And Bhorgiri is one hop out, not fifth. Option 4 drops a plainly reachable station — Ghodegoan rides two tracks, Ambavane → Fagane → Ghodegoan — and the census prints all eight. Read the levels first, then the lists inside them, and the order writes itself.',
      },
      {
        q: 'The frontier census: the desk reads back the levels the queue’s walk assigns. Which is the engine’s level census (C02)?',
        options: [
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Dhamane · level 2 — Ekveera, Fagane, Ghodegoan, Hadshi',
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Fagane · level 2 — Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops',
          'level 0 — Ambavane · level 1 — Bhorgiri, Cheladi, Fagane, Hadshi · level 2 — Dhamane, Ekveera, Ghodegoan',
          'level 0 — Ambavane, Bhorgiri · level 1 — Cheladi, Fagane, Dhamane · level 2 — Ekveera, Hadshi, Ghodegoan',
          'there are no levels — the queue produces one flat order; only the stack’s recursion carves the map into bands',
        ],
        answer: 1,
        explain:
          'Option 1 is the pinned census. The source alone sits at level 0. Its list — Bhorgiri, Cheladi, Fagane — is exactly level 1. And the four stations one more track out — Dhamane, Ekveera, Ghodegoan, Hadshi — fill level 2. So 1 + 3 + 4 = 8, and nothing sits farther than two hops. Option 0 promotes Dhamane to level 1, but there is no Ambavane–Dhamane track. Ambavane’s list runs Bhorgiri, Cheladi, Fagane — and every ride to Dhamane passes through one of them. Option 2 promotes Hadshi, whose only neighbours are Cheladi and Ghodegoan — no track reaches it in one hop from the source. Option 3 seats Bhorgiri beside the source at level 0. But level 0 is the source alone by definition, and Bhorgiri is one track out, first on the pinned list. Option 4 inverts the truth: the level census is precisely BFS’s free gift — the frontier IS the levels. It is the stack’s walk that interleaves the bands instead of completing them. The source, its list, and one more track out — that is the whole census.',
      },
      {
        q: 'Same map, same lists, the stack’s discipline. In what order does the depth-first walk from Ambavane record the stations?',
        options: [
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the queue’s order, which a stack also produces when the lists are followed strictly',
          'Ambavane, Cheladi, Ekveera, Dhamane, Bhorgiri, Fagane, Ghodegoan, Hadshi',
          'Ambavane, Bhorgiri, Dhamane, Ghodegoan, Hadshi, Cheladi, Ekveera, Fagane — always take the neighbour of highest degree first',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Fagane, Cheladi, Hadshi, Ghodegoan — depth first means visiting the stations farthest from Ambavane first',
        ],
        answer: 0,
        explain:
          'Option 0 is the pinned walk. Each visit takes the first fresh entry of the current list and descends at once. The descents: Bhorgiri from Ambavane, Dhamane from Bhorgiri, Ekveera from Dhamane, Cheladi from Ekveera, Hadshi from Cheladi, Ghodegoan from Hadshi, and finally Fagane from Ghodegoan. One unbroken eight-station corridor — the whole network on the stack at visit 8. Option 1 is impossible for a stack: after Bhorgiri (visit 2) the walk is inside Bhorgiri’s frame, whose only fresh neighbour is Dhamane. The third visit can never be Cheladi, whatever the listing. Option 2 misreads the very first step: Cheladi is second on Ambavane’s list, and the discipline takes the first fresh entry, Bhorgiri. Option 3 invents a degree rule no traversal runs. The walk follows the lists, and Dhamane’s first fresh entry is Ekveera, not Ghodegoan — so the corridor bends through Ekveera. Option 4 confuses deepest with farthest: depth-first pursues the newest thread, not the globally farthest station. Cheladi, one hop out, is visit 5 — taken mid-corridor because it is Ekveera’s first fresh entry. Follow the lists one entry at a time and the corridor builds itself.',
      },
      {
        q: 'The order honesty (C04): what do the two walks from Ambavane share?',
        options: [
          'Both visit all eight stations — the same reachability — and both make 8 visits and 22 entry scans: every station and every track touched once, Θ(V + E)',
          'The queue visits more stations, because a wide frontier cannot miss what a narrow corridor can — the stack’s corridor skipped stations on this map',
          'BFS is Θ(V + E) but DFS is Θ(V × E) — the recursion re-scans lists on every return',
          'The two orders must agree up to within-level reordering, since reachability fixes the order',
          'Both cost the same as reading the adjacency matrix — 64 cells walked row by row',
        ],
        answer: 0,
        explain:
          'Option 0 is the honesty census. Reachability is a property of the map — one component, all eight stations reachable — so both walks record all eight, each exactly once. And each walk scans the 22 list entries once each, giving the same linear bill of 8 visits + 22 scans. Option 1 fails on this map’s own census: the stack’s corridor is all eight stations long. Nothing was skipped — a corridor only misses what is unreachable. Option 2 invents a re-scan: a station’s list is opened only by that station’s single visit, so returns add pops, not scans. The finish order costs nothing extra. Option 3 overstates order: reachability fixes the set of visits, never their sequence. The second visit already differs — Cheladi for the queue against Dhamane for the stack — and no within-level reordering reconciles them. Option 4 prices the wrong representation: a matrix-based walk would read all 64 cells. But the chapter’s walks ride the lists — 30 touches against 64. Same map, same lists — only the container changed.',
      },
      {
        q: 'The discipline census (C05): which statement names the traversals as structure discipline, not bookkeeping?',
        options: [
          'The visit orders are implementation noise — the only content in a traversal is the set of stations reached',
          'BFS’s levels are an artifact of the listing order: a different listing would hand back different hop distances',
          'The two walks are one discipline under two names, since both reach every station',
          'BFS’s frontier IS the level census — the queue’s order hands back hop distances; DFS’s walk IS the recursion read aloud — the visit order is the call sequence, and its seven descents form a spanning tree',
          'The walks merely prepare bookkeeping for lesson 8.4’s union-find, which alone sees the network’s structure',
        ],
        answer: 3,
        explain:
          'Option 3 is the census. The queue’s discipline produces the hop-distance table for free — every station’s level is the shortest ride’s track count. And the stack’s discipline produces the call sequence and the V − 1 descents of a spanning tree. Two structure reports, written by containers. Option 0 calls the orders noise, but the level census and the walk tree are exactly the structure the inspector needs. Option 1 confuses the levels with the within-level order: hop distances belong to the map — which stations connect to which — and no listing changes them. A listing only shuffles names inside a band. Option 2 erases a real difference: the walks share the reach but not the order, and each order carries its own structural report. Option 4 hands all the structure to 8.4. Yet the flood’s question — whether the reach is still everything after the cuts — is precisely a level-and-reach question the walks frame. The union-find answers its after-state version, standing on this baseline. The containers write the orders; the map writes the reach.',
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
            q: 'The queue’s walk, cold. (a) Run the breadth-first walk from Ambavane over the pinned lists and write the visit order. (b) Write the three frontier levels. (c) Which station enters the ring at step 4, discovered from which station — and why can it not enter earlier?',
            solution: [
              'Take the source and its list. Ambavane is marked and enqueued first. Its list runs Bhorgiri, then Cheladi, then Fagane — the engine’s pinned order, read left to right.',
              'So, the heartbeat. Dequeue Ambavane (visit 1) and seat all three fresh neighbours — Bhorgiri, Cheladi, Fagane. Dequeue Bhorgiri (visit 2) and seat Dhamane. Dequeue Cheladi (visit 3) and seat Ekveera and Hadshi. Dequeue Fagane (visit 4) and seat Ghodegoan.',
              'Now, the ring drains: Dhamane (visit 5), Ekveera (visit 6), Hadshi (visit 7), Ghodegoan (visit 8). No station enters twice, because each was marked at its first touch.',
              'Check the levels: level 0 holds Ambavane. Level 1 holds the three one-hop stations Bhorgiri, Cheladi, Fagane. Level 2 holds the four two-hop stations Dhamane, Ekveera, Hadshi, Ghodegoan — 1 + 3 + 4 = 8, the whole network within two hops.',
              'Hence (c): Ghodegoan enters at step 4, discovered from Fagane — the only level-1 station with a track to it. It cannot enter earlier, because its other neighbours, Dhamane and Hadshi, are themselves still waiting in the ring at that moment. No station is discovered by a station that has not yet been visited.',
            ],
            answer: 'The order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; the levels: 1 — Ambavane · 3 — Bhorgiri, Cheladi, Fagane · 4 — Dhamane, Ekveera, Hadshi, Ghodegoan; Ghodegoan enters at step 4 from Fagane.',
          },
          {
            q: 'The stack’s walk, cold. (a) Run the depth-first walk from Ambavane over the pinned lists and write the visit order. (b) List the seven descents — the tree edges. (c) A connected network on V stations always yields exactly how many tree edges, and which chapter’s law does that echo?',
            solution: [
              'Take the source under the deepest-first rule. From Ambavane, the first fresh entry in its list is Bhorgiri — visit 1, then visit 2 — and the walk descends at once.',
              'So, the plunge continues. Bhorgiri’s fresh entry is Dhamane (3). Dhamane’s is Ekveera (4). Ekveera’s is Cheladi (5). Cheladi’s is Hadshi (6). Hadshi’s is Ghodegoan (7). Ghodegoan’s list — Dhamane seen, Fagane fresh — gives the last visit, Fagane (8).',
              'Now, count the frames: the eight visits are eight pushes, no pop between them. The stack holds A · B · D · E · C · H · G · F — the whole network in one corridor.',
              'Check the descents: Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane. Seven tree edges.',
              'Hence (c): seven tree edges on eight stations is V − 1 — chapter 5’s tree law resurfacing inside the graph. No station is descended into twice, so the descents form a tree spanning every reachable station.',
            ],
            answer: 'The order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane; the descents: Ambavane→Bhorgiri, Bhorgiri→Dhamane, Dhamane→Ekveera, Ekveera→Cheladi, Cheladi→Hadshi, Hadshi→Ghodegoan, Ghodegoan→Fagane; V − 1 = 7 tree edges — chapter 5’s tree law, alive inside the graph.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The ring’s ledger, walked in full. (a) Write the ring’s contents after each of the eight steps, front to tail. (b) At which steps is the ring widest, and how many stations does it hold? (c) Count the enqueues and the entry scans across the whole walk, and state the bill.',
            solution: [
              'Take the walk step by step, front to tail. After step 1 the ring holds Bhorgiri · Cheladi · Fagane. After step 2: Cheladi · Fagane · Dhamane. After step 3: Fagane · Dhamane · Ekveera · Hadshi.',
              'So, continuing: after step 4 — Dhamane · Ekveera · Hadshi · Ghodegoan; after step 5 — Ekveera · Hadshi · Ghodegoan; after step 6 — Hadshi · Ghodegoan; after step 7 — Ghodegoan alone; step 8 empties the ring.',
              'Now, the widest moments: steps 3 and 4, when the ring holds 4 stations. That is the moment level 1 finishes draining while level 2 piles in behind it.',
              'Check the census: 8 enqueues in all — one a station, never two, because marking happens at the door. And the scans sum to the handshake: 3 + 2 + 3 + 3 + 3 + 3 + 2 + 3 = 22 = 2E list entries read exactly once.',
              'Hence the bill: 8 visits plus 22 scans — 30 constant-sized touches, V + 2E — which is Θ(V + E). Linear in the network itself.',
            ],
            answer: 'Widest at steps 3 and 4 with 4 stations; 8 enqueues and 22 entry scans; the bill is Θ(V + E) — every station once, every track’s two entries once.',
            figures: [
              {
                caption: 'The ring’s trace for this solution: nine rows — the source’s entry, then each of the eight steps — with the dequeued station, its list’s scan and the queue’s contents as level-coloured chips, the new entries ringed in emerald; the census footer names 8 enqueues, 22 scans and the ring never wider than 4.',
                svg: ds83QueueLedgerSvg(),
              },
            ],
          },
          {
            q: 'The stack’s ledger, walked in full. (a) Give the stack after each of the eight visits. (b) How deep does the stack stand at its deepest, and at which visit? (c) Which tracks does the walk scan but never descend — and why is Fagane’s discovery from Ghodegoan the first touch that wins?',
            solution: [
              'Take the visits with the stack underneath. Visit 1 Ambavane — A. Visit 2 Bhorgiri — A · B. Visit 3 Dhamane — A · B · D. Visit 4 Ekveera — A · B · D · E.',
              'So, the corridor continues. Visit 5 Cheladi — A · B · D · E · C. Visit 6 Hadshi — A · B · D · E · C · H. Visit 7 Ghodegoan — A · B · D · E · C · H · G.',
              'Now, visit 8: Ghodegoan’s list runs Dhamane (seen), Fagane (fresh), Hadshi (seen). The walk descends to Fagane, and the stack holds all eight frames — A · B · D · E · C · H · G · F. The deepest moment arrives at the last visit, and no pop happens before it.',
              'Check the four scans that never descend. Ambavane–Cheladi and Ambavane–Fagane are scanned only when the recursion surfaces back at Ambavane’s remaining entries — both long since marked. Dhamane–Ghodegoan is scanned when Dhamane’s list resumes after the Ekveera branch — Ghodegoan was visited inside it. Ekveera–Fagane is scanned when Ekveera’s list resumes — Fagane was visited inside the Cheladi branch.',
              'Hence the first-touch law. Fagane sits in three lists — Ambavane’s, Ekveera’s and Ghodegoan’s — and the walk meets it first inside Ghodegoan’s frame. Marking at the push means the later scans, at Ekveera and at Ambavane, find it seen. The tree changes with the listing; the reach never does.',
            ],
            answer: 'The stack deepens frame by frame to all eight at visit 8 — A · B · D · E · C · H · G · F — with no pop before the last visit; the scanned-never-descended tracks are Ambavane–Cheladi, Ambavane–Fagane, Dhamane–Ghodegoan and Ekveera–Fagane; Fagane is discovered from Ghodegoan because that frame scans first.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The order honesty, on the plate. (a) Verify the census: how many visits and how many entry scans does each of the two walks make? (b) Why is the bill Θ(V + E) and not a product in V and E? (c) The inspector asks how many tracks a parcel must ride from Ambavane to Ghodegoan: which walk answers, and what does it say? (d) Why does the same reach not force the same order?',
            solution: [
              'Take the visits: each walk records each station exactly once — marking at first touch forbids seconds. So both make 8 visits, whatever the container.',
              'So, the scans: each visit reads its own list once. And the degree census 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E means both walks read the same 22 entries exactly once.',
              'Now, the bill: 8 markings plus 22 constant scans is 30 touches — linear in V + E, never a product. Why? No step of either walk re-reads an entry: a station’s list is opened only by that station’s single visit.',
              'Check (c): the level census answers without riding. Ghodegoan sits at level 2, so the shortest ride is 2 tracks, Ambavane → Fagane → Ghodegoan. It is the queue’s walk that hands back this table. The stack’s order says nothing about distance — its visit 4, Ekveera, is level 2, while its visit 5, Cheladi, is level 1. The corridor dips and climbs through the bands.',
              'Hence (d): the reach is the map’s — all eight stations — but the order is the container’s service law. The queue drains level 1 before touching level 2. The stack takes the newest thread. The second visit already differs — Bhorgiri → Cheladi against Bhorgiri → Dhamane — and both are honest.',
            ],
            answer: 'Both walks: 8 visits, 22 scans, Θ(V + E); Ghodegoan is 2 tracks out — level 2, answered by the BFS level census (Ambavane → Fagane → Ghodegoan); the orders differ because the containers’ service laws differ — the reach never ordered anything.',
            figures: [
              {
                caption: 'The comparison plate for this solution: the queue’s lane sweeps the level bands — L0, then L1 L1 L1, then L2 L2 L2 L2 — while the stack’s lane interleaves them — L0, L1, L2, L2, L1, L2, L2, L1 — the same eight stations coloured by the same three levels under two disciplines, at a bill of 8 visits and 22 scans each.',
                svg: ds83CompareSvg(),
              },
            ],
          },
          {
            q: 'An examiner’s census, GATE style. Given the maintenance map with the pinned lists, consider the order Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. (a) Could the queue’s walk have produced it? (b) Could the stack’s? (c) In return — could the stack’s walk ever produce the queue’s order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan? Justify each answer with a one-step refusal or a witness.',
            solution: [
              'Take the offered order’s third station, Dhamane, and read its level. Dhamane is level 2 — its shortest ride from Ambavane runs Ambavane → Bhorgiri → Dhamane, and no track joins Ambavane to Dhamane directly.',
              'So, (a): no queue can produce it. By step 2 the ring holds Bhorgiri, Cheladi and Fagane together, all three seated during Ambavane’s own visit. First in, first out serves all of them before any level-2 station can leave. A level-2 station recorded third, while level 1 is unfinished, refuses the BFS claim in one step.',
              'Now, (b): the stack produces it — this is the pinned depth-first walk. From Bhorgiri the only fresh neighbour is Dhamane. From Dhamane the first fresh is Ekveera. Then Cheladi, Hadshi, Ghodegoan, and Fagane last from Ghodegoan — the eight-station corridor of Illustration 2, witnessed in full.',
              'Check (c): no — after visit 2 the stack stands inside Bhorgiri’s frame, whose list holds only Ambavane (seen) and Dhamane (fresh). The queue’s third station is Cheladi, and there is no Bhorgiri–Cheladi track at all. The third visit of any stack walk from Ambavane is Dhamane, whatever the listing order.',
              'Hence the census rule the examiner is drilling: test an order against the levels before you test it against the lists. A level-2 station before level 1 is finished is never BFS. And a visit not adjacent to the previous frame’s station is never DFS. Refusals that fast are the examiner’s favourite gift.',
            ],
            answer: 'The offered order is the stack’s walk and no queue’s — Dhamane (level 2) at visit 3 refuses BFS in one step; and no stack walk yields the queue’s order, because the third visit after Bhorgiri must be Dhamane — Cheladi is not even adjacent to Bhorgiri.',
          },
        ],
      },
    ],
  },
]


const lesson83: Lesson = {
  id: 'ds-traversals-structure-discipline',
  number: '8.3',
  title: 'Traversals as Structure Discipline',
  concepts: [
          'THE BFS: the queue’s discipline — from Ambavane the pinned order with the frontier levels 1/3/4',
          'THE DFS: the stack’s discipline — from Ambavane the pinned deepest-first order',
          'The order honesty: both walks visit all 8 — the same reachability, two disciplines',
          'Both O(V + E): every station and every track touched once',
          'The traversals as structure discipline: BFS’s frontier IS the level census, DFS’s walk IS the recursion',
  ],
  objectives: [
          'trace the BFS from Ambavane: the queue’s walk, step by step, and the frontier levels',
          'trace the DFS from Ambavane: the deepest-first order, with the dive and the back-outs',
          'compare the two orders on one plate: the same 8 stations, two disciplines',
          'price both walks at O(V + E): every station and every track touched once',
          'read the level census off a BFS trace — the GATE register',
  ],
  prerequisites: ['ds-representations-matrix-list'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks83a,
    ...blocks83b,
    ...blocks83c,
  ],
}
/* Seat 8.4 — “Disjoint Sets: Union-Find”. Part A: the builder
   ds84FloodSvg() (the flood map: the four severed cross-zone tracks
   drawn as broken warning-red lines with break crosses — Bhorgiri–
   Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — the
   ring of five intact in blue, the two survivors off the ring in
   emerald, the station strokes carrying the two-component after-state)
   + the FIRST third of the lesson: the opening (the walks of 8.3
   recited, the flood arriving, the five-stop plan, the standing
   state), THE FLOOD section (the severed register, the after-degree
   census with the handshake re-read at 14 = 2 × 7, Illustration 1, the
   parcels question asked), and the start of THE UNION-FIND (the
   disjoint-set structure defined, the terms, the naive FIND and UNION
   algorithms, the definition callout). */

/* ------------------------------------------------------------------ */
/* THE FLOOD MAP — the maintenance map redrawn after the monsoon. The   */
/* four severed cross-zone tracks (Bhorgiri–Dhamane, Cheladi–Ekveera, */
/* Ekveera–Fagane, Dhamane–Ghodegoan) are drawn as broken warning-red   */
/* lines, each with a break cross at its gap; the ring of five        */
/* survives whole in structure blue; Ambavane–Bhorgiri and Dhamane–    */
/* Ekveera survive in emerald. The crossing convention of 8.1 holds:  */
/* the severed Ekveera–Fagane line passes over Cheladi–Hadshi at the  */
/* marked crossing — a crossing, never a junction. Node strokes       */
/* carry the after-state: the six West+North stations blue, the East */
/* pair amber.                                                        */
/* ------------------------------------------------------------------ */
function ds84FloodSvg(): string {
  const W = 1000
  const H = 700
  const R = 21

  const st = [
    { id: 'A', n: 'Ambavane', x: 500, y: 168, lx: 500, ly: 136, an: 'middle', east: false },
    { id: 'B', n: 'Bhorgiri', x: 255, y: 300, lx: 222, ly: 305, an: 'end', east: false },
    { id: 'C', n: 'Cheladi', x: 500, y: 300, lx: 476, ly: 296, an: 'end', east: false },
    { id: 'D', n: 'Dhamane', x: 245, y: 438, lx: 215, ly: 434, an: 'end', east: true },
    { id: 'E', n: 'Ekveera', x: 395, y: 438, lx: 395, ly: 474, an: 'middle', east: true },
    { id: 'F', n: 'Fagane', x: 745, y: 300, lx: 778, ly: 296, an: 'start', east: false },
    { id: 'G', n: 'Ghodegoan', x: 715, y: 438, lx: 748, ly: 442, an: 'start', east: false },
    { id: 'H', n: 'Hadshi', x: 555, y: 438, lx: 555, ly: 474, an: 'middle', east: false },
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

  /* a severed track: two stubs with a gap at the midpoint, and a break
     cross at the gap — the monsoon’s mark */
  const severed = (a: string, b: string, gm?: { x: number; y: number }): string => {
    const p = by[a]
    const q = by[b]
    const gx = gm ? gm.x : (p.x + q.x) / 2
    const gy = gm ? gm.y : (p.y + q.y) / 2
    const dx = q.x - p.x
    const dy = q.y - p.y
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    const gap = 11
    return (
      '<line x1="' + (p.x + ux * R).toFixed(1) + '" y1="' + (p.y + uy * R).toFixed(1) +
      '" x2="' + (gx - ux * gap).toFixed(1) + '" y2="' + (gy - uy * gap).toFixed(1) +
      '" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
      '<line x1="' + (gx + ux * gap).toFixed(1) + '" y1="' + (gy + uy * gap).toFixed(1) +
      '" x2="' + (q.x - ux * R).toFixed(1) + '" y2="' + (q.y - uy * R).toFixed(1) +
      '" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
      '<line x1="' + (gx - 5).toFixed(1) + '" y1="' + (gy - 5).toFixed(1) + '" x2="' + (gx + 5).toFixed(1) + '" y2="' + (gy + 5).toFixed(1) + '" stroke="#dc2626" stroke-width="1.8"/>' +
      '<line x1="' + (gx + 5).toFixed(1) + '" y1="' + (gy - 5).toFixed(1) + '" x2="' + (gx - 5).toFixed(1) + '" y2="' + (gy + 5).toFixed(1) + '" stroke="#dc2626" stroke-width="1.8"/>'
    )
  }

  /* the severed under-band arc Dhamane–Ghodegoan, split by de
     Casteljau so the break lands at the bottom of the arc; the arc
     starts and ends at the station circles’ edges, dipping beneath
     the bottom band’s labels */
  const severedArc = (() => {
    const p0 = by['D']
    const p1 = by['G']
    const qx = 480
    const qy = 585
    const split = (t: number) => {
      const ax = p0.x + t * (qx - p0.x)
      const ay = p0.y + t * (qy - p0.y)
      const bx = qx + t * (p1.x - qx)
      const byy = qy + t * (p1.y - qy)
      return { ax, ay, bx, by: byy, mx: ax + t * (bx - ax), my: ay + t * (byy - ay) }
    }
    const s1 = split(0.42)
    const s2 = split(0.58)
    return (
      '<path d="M ' + (p0.x + 20.4).toFixed(1) + ' ' + (p0.y + 10.6).toFixed(1) +
      ' Q ' + s1.ax.toFixed(1) + ' ' + s1.ay.toFixed(1) + ' ' + s1.mx.toFixed(1) + ' ' + s1.my.toFixed(1) +
      '" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
      '<path d="M ' + s2.mx.toFixed(1) + ' ' + s2.my.toFixed(1) +
      ' Q ' + s2.bx.toFixed(1) + ' ' + s2.by.toFixed(1) + ' ' + (p1.x - 20.4).toFixed(1) + ' ' + (p1.y + 10.6).toFixed(1) +
      '" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
      '<line x1="475" y1="509" x2="485" y2="519" stroke="#dc2626" stroke-width="1.8"/>' +
      '<line x1="485" y1="509" x2="475" y2="519" stroke="#dc2626" stroke-width="1.8"/>'
    )
  })()

  /* the crossing marker: severed Ekveera–Fagane ink passes over the
     live Cheladi–Hadshi track — a crossing, never a junction */
  const crossMark =
    '<circle cx="533.3" cy="383.5" r="5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/>'

  /* the break cross for Ekveera–Fagane sits at its midpoint, clear of
     the Cheladi–Hadshi track it crosses */
  const edges =
    link('A', 'C', 2, '#2563eb') +
    link('C', 'H', 2, '#2563eb') +
    link('H', 'G', 2, '#2563eb') +
    link('G', 'F', 2, '#2563eb') +
    link('F', 'A', 2, '#2563eb') +
    link('A', 'B', 1.8, '#059669') +
    link('D', 'E', 1.8, '#059669') +
    severed('B', 'D') +
    severed('C', 'E') +
    severed('E', 'F', { x: 570, y: 369 }) +
    severedArc +
    crossMark

  let nodes = ''
  st.forEach((s) => {
    nodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="' + R + '" fill="#e2e8f0" stroke="' +
      (s.east ? '#d97706' : '#2563eb') + '" stroke-width="2"/>' +
      '<text x="' + s.lx + '" y="' + s.ly + '" text-anchor="' + s.an + '" font-size="12.5" font-weight="700" fill="#1e293b">' + s.n + '</text>'
  })

  const legend =
    '<line x1="24" y1="86" x2="60" y2="86" stroke="#2563eb" stroke-width="2"/>' +
    '<text x="66" y="90" font-size="12" fill="#64748b">the ring of five — intact</text>' +
    '<line x1="250" y1="86" x2="286" y2="86" stroke="#059669" stroke-width="1.8"/>' +
    '<text x="292" y="90" font-size="12" fill="#64748b">surviving, off the ring</text>' +
    '<line x1="460" y1="86" x2="496" y2="86" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
    '<text x="502" y="90" font-size="12" fill="#64748b">severed by the flood — four</text>'

  const strip =
    '<rect x="24" y="560" width="952" height="118" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="40" y="586" font-size="13" font-weight="700" fill="#1e293b">THE FLOOD CENSUS — 11 − 4 = 7 survive</text>' +
    '<text x="40" y="610" font-size="12" fill="#334155">surviving: the ring of five — Ambavane–Cheladi · Cheladi–Hadshi · Hadshi–Ghodegoan · Ghodegoan–Fagane · Fagane–Ambavane — plus the two off-ring bonds</text>' +
    '<text x="40" y="632" font-size="12" fill="#334155">severed: Bhorgiri–Dhamane · Cheladi–Ekveera · Ekveera–Fagane · Dhamane–Ghodegoan — four cross-zone tracks, every one touching the East pair</text>' +
    '<rect x="40" y="644" width="11" height="11" rx="2" fill="#d97706"/>' +
    '<text x="57" y="654" font-size="12" fill="#334155">the East pair [Dhamane, Ekveera] stands alone</text>' +
    '<rect x="360" y="644" width="11" height="11" rx="2" fill="#2563eb"/>' +
    '<text x="377" y="654" font-size="12" fill="#334155">the West+North six still one — the after-state this lesson’s census will walk</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The flood map of the Amba Valley network: eight labelled stations — Ambavane at the top, Bhorgiri, Cheladi and Fagane across the middle, Dhamane, Ekveera, Hadshi and Ghodegoan along the bottom — joined by seven surviving tracks and four severed ones. The ring of five survives whole, drawn blue: Ambavane to Cheladi to Hadshi to Ghodegoan to Fagane and back to Ambavane. Two off-ring tracks survive, drawn green: Ambavane to Bhorgiri and Dhamane to Ekveera. Four tracks are severed, drawn as broken red dashed lines each with a break cross at its gap: Bhorgiri to Dhamane, Cheladi to Ekveera, Ekveera to Fagane, and the Dhamane to Ghodegoan arc beneath the band, with the severed Ekveera to Fagane ink passing over the live Cheladi to Hadshi track at a marked crossing. Dhamane and Ekveera are stroked amber; the other six stations are stroked blue. The census strip reads 11 minus 4 is 7 survivors." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The flood map — the monsoon severs four cross-zone tracks</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the register struck through: four tracks gone, seven survive — and the parcels question is now a component question</text>' +
    legend +
    edges +
    nodes +
    strip +
    '</svg>'
  )
}

export const blocks84a: Block[] = [
  {
    kind: 'para',
    text: 'Think back to lesson 8.3. We took two walks, and both of them visited all eight stations. The queue’s breadth-first walk wrote down Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. The stack’s depth-first walk wrote down its own eight too. Same reach under two rules — and the whole network sat within two hops of Ambavane. But notice how both walks answered the question “can I get from here to there?” They travelled. A traversal finds out by actually going, station by station, track by track. Ask again, and it travels again, fresh, from the start. That is honest work. It is also expensive work — and the monsoon does not wait for honest work to finish. This year’s flood arrived in the night. It took four tracks with it. It left the office one question: what is still connected to what? A walk would have to re-travel the whole map to answer. This chapter’s last structure answers without travelling at all. That is the promise of the whole lesson. It is a ledger of **components** — the **union-find**, also called the disjoint-set structure — and it keeps its answer at a near-constant price, updated one track at a time by two of the oldest pieces of pointer craft in the book.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. Stop one, the flood itself. The monsoon severs — cuts clean through — four cross-zone tracks: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan. And 7 of the 11 survive. The question is asked plainly: can the parcels still reach Ambavane? Stop two, the structure. The disjoint set is the partition of the stations into components, and it comes with two verbs. **FIND** names a station’s component. **UNION** merges two components into one. Stop three, the connectivity witness. The seven survivors are walked union by union, in the engine’s pinned order, with every root named. Six of them merge. One is REFUSED: Ambavane–Fagane, the ring’s closing track — its two ends are already connected by the time it arrives. Stop four, the component census. Two components stand after the flood. The East pair [Dhamane, Ekveera] stands alone. The six-station West+North group is still one. And the parcels question is answered station by station. Stop five, the craft. FIND with path compression, and UNION by rank. The near-constant bound gets its honest name, the inverse Ackermann $\\alpha(n)$. And the Kruskal doorstep: the union-find is the engine the Algorithms book’s minimum-spanning-tree ride runs on.',
  },
  {
    kind: 'para',
    text: 'Set the standing state before the flood is read. The world is the Amba Valley Railway’s maintenance map, exactly as lesson 8.1 drew it. Eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — joined by eleven two-way tracks. The ring of five (Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane) is one of them. The degree census still sums to 22 = 2 × 11 — the handshake of lesson 8.1. The storages of 8.2 still hold the register: the 8 × 8 matrix with its 22 non-zero cells, and the lists with their 22 entries. The walks of 8.3 still read those lists in their pinned order. And one more witness stands, from 8.1’s closing ledger. The full register, walked track by track, produced exactly 7 merging unions and 4 refusals. It ended at one component of eight stations. Nothing in this lesson invents a number. The flood removes four pinned tracks — and everything else is counted from what remains. You can check every one of those numbers yourself.',
  },

  { kind: 'heading', text: 'The flood — four tracks severed, one question standing' },

  {
    kind: 'para',
    text: 'The monsoon broke heavier than the gangs planned for, and the water found the cross-zone tracks first. By morning, four of them are gone. Bhorgiri–Dhamane, the link from the west ridge down to the eastern valley. Cheladi–Ekveera, the middle-band drop into that same valley. Ekveera–Fagane, the eastern exit up to the ring’s eastern station. And Dhamane–Ghodegoan, the under-band arc that joined the two ends of the bottom row. Read that list once more — can you see the shape hiding in it? Every severed track touches Dhamane or Ekveera. The two eastern stations together lose every link they had to the rest of the valley. The register falls from 11 tracks to 7. And what survives is worth naming slowly, because the whole lesson stands on it. The ring of five survives intact — none of the five ring tracks is on the severed list. With it live two off-ring bonds: Ambavane–Bhorgiri in the west, and Dhamane–Ekveera in the east.',
  },
  {
    kind: 'figure',
    caption: 'The flood map. The four severed cross-zone tracks are drawn as broken red lines, each with a break cross at its gap: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, and the Dhamane–Ghodegoan under-band arc. The ring of five survives whole, in blue. The two surviving off-ring bonds (Ambavane–Bhorgiri, Dhamane–Ekveera) are green. Look at the station circles — their strokes carry the after-state: the East pair amber, the West+North six blue. And the census strip counts 11 − 4 = 7.',
    svg: ds84FloodSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map the way the desk reads it — by what the ink still promises. Seven solid lines remain. Five of them close the ring: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane. That is the loop lesson 8.1 named as the walk the tree forbids — and the flood could not touch it. The other two survivors run outward from the ring. Ambavane–Bhorgiri ties the western spur to the ring’s top station. Dhamane–Ekveera ties the two eastern stations to each other — and to nothing else. The four broken lines share one fate, and the colours show it: they were the only tracks joining the eastern pair to anyone. One more detail matters. Where the severed Ekveera–Fagane ink crosses the live Cheladi–Hadshi track, the drawing keeps lesson 8.1’s convention — a crossing of ink, never a junction. No station sits there. No parcel changes trains there. That rule keeps the map honest.',
  },
  {
    kind: 'para',
    text: 'The degree census, so useful in 8.1, prices the wound in one step. Remember the handshake: every track is sighted at both its ends. That is why the full census summed to 22 = 2 × 11. Now sever a track. One sighting goes at each of its two ends. Four tracks remove eight sightings. So the wounded register sums to 22 − 8 = 14 = 2 × 7. The handshake survives the flood — as it must, since it counts the register, and the register is the thing that changed. The table below runs the subtraction station by station. Dhamane and Ekveera each lose two of their three tracks. The four ring-side stations each lose one. Ambavane and Hadshi lose none at all.',
  },
  {
    kind: 'table',
    caption: 'The after-flood degree census. The before-counts are 8.1’s pinned census, and each severed track subtracts one sighting at each end. The wounded register sums to 14 = 2 × 7 — the handshake law still holds on the survivors.',
    head: ['Station', 'Degree before', 'Severed at this station', 'Degree after'],
    rows: [
      ['Ambavane', '3', 'none', '3'],
      ['Bhorgiri', '2', 'Bhorgiri–Dhamane', '1'],
      ['Cheladi', '3', 'Cheladi–Ekveera', '2'],
      ['Dhamane', '3', 'Bhorgiri–Dhamane · Dhamane–Ghodegoan', '1'],
      ['Ekveera', '3', 'Cheladi–Ekveera · Ekveera–Fagane', '1'],
      ['Fagane', '3', 'Ekveera–Fagane', '2'],
      ['Ghodegoan', '3', 'Dhamane–Ghodegoan', '2'],
      ['Hadshi', '2', 'none', '2'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 1. The flood’s subtraction, checked against the handshake',
    steps: [
      'Take the before-census from 8.1. The eight degrees are 3, 2, 3, 3, 3, 3, 3, 2 — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — and they sum to 22 = 2 × 11.',
      'So, strike the four severed tracks, each at both its ends. Eight sightings leave the census: 22 − 8 = 14. And since seven tracks remain, the handshake predicts 2 × 7 = 14 exactly.',
      'Now, read the station column. Dhamane falls 3 → 1 (only Ekveera remains to him). Ekveera falls 3 → 1 (only Dhamane). And Bhorgiri falls 2 → 1 (only Ambavane). Three stations now hang by a single track.',
      'Check the survivors’ degrees against the surviving tracks, one by one: Ambavane 3 (Bhorgiri, Cheladi, Fagane), Cheladi 2 (Ambavane, Hadshi), Fagane 2 (Ghodegoan, Ambavane), Ghodegoan 2 (Hadshi, Fagane), Hadshi 2 (Cheladi, Ghodegoan). The sum: 3 + 1 + 2 + 1 + 1 + 2 + 2 + 2 = 14 — every sighting is accounted for.',
      'Hence the arithmetic and the handshake agree on the wounded register: 14 = 2 × 7. Six degrees are even and two are odd — Dhamane and Ekveera at 1 each. An even count of odd degrees, exactly as the lemma demands, even now.',
    ],
    answer: 'The four severings remove 8 sightings: 22 − 8 = 14 = 2 × 7. After-degrees: Ambavane 3, Bhorgiri 1, Cheladi 2, Dhamane 1, Ekveera 1, Fagane 2, Ghodegoan 2, Hadshi 2 — three stations hanging by one track, and the handshake law intact on the survivors.',
  },
  {
    kind: 'para',
    text: 'Now the question, asked the way the railway asks it. The sorting office stands at Ambavane — the station every walk of 8.3 started from. Every evening, the parcels gathered at the seven out-stations must ride in to it. The morning after the flood, the desk holds the wounded register and one question: can the parcels still reach Ambavane? Ask it seven times — once per origin — and it is a reachability question, the kind a traversal answers by travelling. Ask it once, and it becomes something better: which component holds Ambavane, and who else stands in it? That is a census question. A census is a count you keep, not a trip you take. And a census can be kept — updated track by track, as tracks fail and reopen — without ever walking the map. The walks of 8.3 are the right tool for a one-off journey. The structure this lesson builds is the right tool for a network that keeps changing under the question.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The component, not the path, is the survival unit',
    text: 'A path is a fragile thing to ask about. Between Dhamane and Ambavane, the flood destroyed not one path but all of them at once — it cut the two ends’ only bonds outward. What survives a flood — what any failure story should be told in — is the component: the maximal family of stations that can still reach one another. You cannot add one more station to that family; that is what maximal means. Reachability between two named stations shrinks to one small comparison: “are they in the same component?” And a partition of eight stations answers every such question at once — 8 × 7 ordered pairs, one census. The union-find is exactly that census, kept current as tracks arrive. Its whole craft is making the keeping cheap.',
  },

  { kind: 'heading', text: 'The disjoint-set structure — FIND and UNION' },

  {
    kind: 'para',
    text: 'The structure is a **partition**: the eight stations split into disjoint sets — one set per component, every station in exactly one, and no station in two sets. Before any track is read, the partition is eight singleton sets — every station its own component, the island count at 8, exactly where 8.1’s ledger began. The whole machine is one array and one rule. The array is called **parent**, one cell per station. And the rule: parent[x] names the station that holds x’s set-name. Can you guess the simplest case? If parent[x] = x, the station x is a **root** — it holds the name of its own set. If parent[x] = y for some other y, then x belongs to whatever set y belongs to. The way to ask is to follow the pointer. Chapter 3’s pointer craft rides again, in its lightest form. One pointer per station. No keys, no ordering. Nothing but the pointing. Simple, isn’t it? Everything else in this lesson is that one rule, used cleverly.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'disjoint-set structure', def: 'A partition of objects into non-overlapping sets, kept under two verbs — FIND names an object’s set, UNION merges two sets. Also called the union-find. In this lesson: the ledger of components.' },
      { term: 'root', def: 'A station with parent[x] = x — the holder of its component’s name. The root is the set’s label, not its hub. Which station ends up root is an accident of the walk, and the census does not care which one it is.' },
      { term: 'FIND', def: 'The naming verb: follow parent pointers from a station up to its root, and return the root. Two stations are connected exactly when their FINDs return the same root.' },
      { term: 'UNION', def: 'The merging verb: given two stations, FIND both roots. If the roots differ, re-point one root at the other — one write merges two components. If the roots match, the union is refused.' },
      { term: 'refused union', def: 'A union whose two ends already share a root. Both stations are already in one component, so the track between them is redundant connectivity — it closes a cycle. The refusal is how the structure sees a loop without walking one.' },
      { term: 'rank', def: 'A per-root counter — an upper bound on its tree’s height — used by the craft of section five. Rank climbs only when two equal-rank trees merge, so a tree of rank r holds at least $2^{r}$ stations.' },
      { term: 'path compression', def: 'The FIND-side craft: after walking a station’s chain to the root, re-point every station visited on the walk directly at the root. The walked path is flattened, so the next walk is one hop.' },
    ],
  },
  {
    kind: 'algorithm',
    title: 'FIND — the naming verb (first cut)',
    lines: [
      { code: 'FIND(x):', note: 'which component does station x stand in?' },
      { code: '  while parent[x] ≠ x:', note: 'follow the pointer upward until it points home.' },
      { code: '    x ← parent[x]', note: 'one hop closer to the root — the root is the only station that points at itself.' },
      { code: '  return x', note: 'the root: the name of x’s component.' },
    ],
    note: 'The cost is simply the hops walked — the length of the chain from x up to its root. The whole craft of this lesson is about shrinking that chain.',
  },
  {
    kind: 'algorithm',
    title: 'UNION — the merging verb (first cut)',
    lines: [
      { code: 'UNION(u, v):', note: 'a track arrives between u and v — merge their components if they are two.' },
      { code: '  ru ← FIND(u) · rv ← FIND(v)', note: 'name both ends’ components first — two walks to the roots.' },
      { code: '  if ru = rv:', note: 'same root — the ends already stand in one component.' },
      { code: '    return REFUSED', note: 'redundant connectivity: the track closes a cycle, and the census refuses to double-count the merge.' },
      { code: '  parent[rv] ← ru', note: 'the naive re-pointing: the second end’s root rides under the first’s — one write, two components become one.' },
      { code: '  return MERGED', note: 'the island count falls by exactly one.' },
    ],
    note: 'The bill is two FINDs plus one write. The re-pointing shown here is the naive flavor — honest, correct, and shape-blind. Section five names its danger and its two cures.',
  },
  {
    kind: 'para',
    text: 'Two honest notes on these first cuts, before any track is walked. First note. There is an eager cousin that seems simpler: keep every station pointing directly at its component’s root, so FIND is one read. Sounds lovely, doesn’t it? But then every UNION must rewrite the parent of every station on the swallowed side. The census is fast; the merging is a sweep. And on a register where unions dominate — the flood story is exactly such a register — the eager form pays a full sweep per merge. The lazy form above pays on FIND instead, and the craft of section five will shrink that bill until the two crafts together are near-constant on both verbs. Second note. The refusal is not an error, and not an accident of luck. It is a theorem in miniature: a **refused union** is a cycle witnessed from inside the structure, because “both ends share a root” means precisely “some path already joins them”. Lesson 8.1 met this on the full register, where four tracks were refused. The flood will make the refusal rare — and precious. Hold onto that word. The refusal will do real work before the lesson ends.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE DISJOINT-SET STRUCTURE — a partition under two verbs',
    text: 'A disjoint-set structure (the union-find) maintains a partition of n stations into disjoint components under two verbs: FIND(x) returns the root naming x’s component, and UNION(u, v) merges the components of u and v into one — or refuses, when the two already share a root, in which case the pair joining them is redundant connectivity. In five-year-old words: every station lives in exactly one club. FIND asks “which club?” — and the answer is the club’s root. UNION glues two clubs into one — unless they are already the same club, and then it says no. The storage is one parent pointer per station — that is all. The invariant: two stations are in the same component exactly when their FINDs return the same root. Equivalence is the quiet foundation. Connected-to is reflexive (every station reaches itself), symmetric (if x reaches y, then y reaches x) and transitive (if x reaches y and y reaches z, then x reaches z) — so the components are the equivalence classes of the track relation, and the structure is nothing more than those classes kept addressable.',
  },
  {
    kind: 'para',
    text: 'The structure is on the table. The verbs are priced honestly. The wounded register waits. Now for the lesson’s centre. We will walk the seven survivors through the structure, one union at a time, with every root named — and watch the flood’s answer build itself, piece by piece. Six of the seven will merge. One will be refused. And the refusal will be the ring’s own closing track, arriving last.',
  },
]

/* Seat 8.4 — “Disjoint Sets: Union-Find”. Part B: the builder
   ds84UnionFindSvg() (the forest before and after the walk: 8 rooted
   singletons with self-loop pointers against the two-tree after-state —
   Fagane’s six-station tree with Ambavane under her and Bhorgiri and
   Cheladi under Ambavane, Dhamane’s East pair — the refused ring track
   Ambavane–Fagane drawn as a dashed warning arc beside the pointer it
   would have duplicated) + the MIDDLE third: THE CONNECTIVITY WITNESS
   (the survivor ledger table walked union by union with every root
   named, the forest figure, Illustration 2 — why the ring’s closing
   track is the refused one, the refusal-as-cycle insight, the forest
   count derivation) and THE COMPONENT CENSUS (the two-component
   after-state table, Illustration 3 — the parcels answered station by
   station, the before-and-after register contrast, the redundancy
   callout, the repair story). */

/* ------------------------------------------------------------------ */
/* THE UNION-FIND FOREST — before and after the survivor walk. Left:   */
/* the partition before any track is read — eight stations, each its   */
/* own root (parent[x] = x), drawn with self-loop pointers. Right:     */
/* the partition after the seventh verdict — two trees. The six:      */
/* root Fagane with Ghodegoan, Hadshi and Ambavane under her, and     */
/* Bhorgiri and Cheladi under Ambavane (the naive walk’s step 6 put   */
/* Ambavane’s tree under Fagane’s). The pair: root Dhamane with        */
/* Ekveera. The refused union — Ambavane–Fagane, the ring’s closing    */
/* track — is the dashed warning arc: both ends already stand in one   */
/* tree, and the track would have duplicated a pointer that already   */
/* exists.                                                            */
/* ------------------------------------------------------------------ */
function ds84UnionFindSvg(): string {
  const W = 1000
  const H = 600
  const R = 16

  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 6.6 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  /* a child → parent pointer: a line into the parent’s circle with a
     small arrowhead at the target */
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string): string => {
    const dx = x2 - x1
    const dy = y2 - y1
    const L = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / L
    const uy = dy / L
    const sx = x1 + ux * (R + 2)
    const sy = y1 + uy * (R + 2)
    const tx = x2 - ux * (R + 4)
    const ty = y2 - uy * (R + 4)
    const bx = tx - ux * 9
    const by = ty - uy * 9
    const px = -uy
    const py = ux
    return (
      '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + c + '" stroke-width="1.6"/>' +
      '<polygon points="' + tx.toFixed(1) + ',' + ty.toFixed(1) + ' ' + (bx + px * 4.5).toFixed(1) + ',' + (by + py * 4.5).toFixed(1) + ' ' + (bx - px * 4.5).toFixed(1) + ',' + (by - py * 4.5).toFixed(1) + '" fill="' + c + '"/>'
    )
  }

  const node = (x: number, y: number, ch: string, stroke: string): string =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#e2e8f0" stroke="' + stroke + '" stroke-width="2"/>' +
    '<text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + ch + '</text>'

  /* LEFT — the before state: eight roots, each with a self-loop */
  let left = ''
  const before: { x: number; y: number; ch: string }[] = [
    { x: 65, y: 170, ch: 'A' },
    { x: 130, y: 170, ch: 'B' },
    { x: 195, y: 170, ch: 'C' },
    { x: 260, y: 170, ch: 'D' },
    { x: 65, y: 290, ch: 'E' },
    { x: 130, y: 290, ch: 'F' },
    { x: 195, y: 290, ch: 'G' },
    { x: 260, y: 290, ch: 'H' },
  ]
  before.forEach((s) => {
    left +=
      '<path d="M ' + (s.x - 9) + ' ' + (s.y - 15) + ' Q ' + s.x + ' ' + (s.y - 32) + ' ' + (s.x + 9) + ' ' + (s.y - 15) + '" fill="none" stroke="#64748b" stroke-width="1.2"/>' +
      '<polygon points="' + (s.x + 9) + ',' + (s.y - 15) + ' ' + (s.x + 2) + ',' + (s.y - 19) + ' ' + (s.x + 3) + ',' + (s.y - 9) + '" fill="#64748b"/>' +
      node(s.x, s.y, s.ch, '#334155')
  })
  const leftPanel =
    '<rect x="20" y="72" width="280" height="316" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="98" font-size="13" font-weight="700" fill="#1e293b">BEFORE the walk — 8 roots</text>' +
    left +
    '<text x="160" y="345" text-anchor="middle" font-size="12" fill="#64748b">parent[x] = x for every station</text>' +
    '<text x="160" y="366" text-anchor="middle" font-size="12" fill="#64748b">eight singleton sets — the island count at 8</text>'

  /* RIGHT — the after state: two trees, and the refused track */
  const sixC = '#2563eb'
  const pairC = '#d97706'
  const rightPanel =
    '<rect x="320" y="72" width="660" height="316" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="336" y="98" font-size="13" font-weight="700" fill="#1e293b">AFTER the seventh verdict — 2 roots, 2 components</text>' +
    arrow(545, 230, 665, 150, sixC) +
    arrow(645, 230, 665, 150, sixC) +
    arrow(790, 230, 665, 150, sixC) +
    arrow(730, 315, 790, 230, sixC) +
    arrow(865, 315, 790, 230, sixC) +
    arrow(400, 280, 400, 180, pairC) +
    node(665, 150, 'F', sixC) +
    node(545, 230, 'G', sixC) +
    node(645, 230, 'H', sixC) +
    node(790, 230, 'A', sixC) +
    node(730, 315, 'B', sixC) +
    node(865, 315, 'C', sixC) +
    node(400, 180, 'D', pairC) +
    node(400, 280, 'E', pairC) +
    '<text x="665" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">root Fagane — the six</text>' +
    '<text x="400" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">root Dhamane</text>' +
    '<text x="400" y="312" text-anchor="middle" font-size="12" fill="#64748b">the East pair</text>' +
    '<path d="M 690 138 Q 812 148 806 212" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="7 5"/>' +
    '<text x="820" y="170" font-size="12.5" font-weight="700" fill="#dc2626">REFUSED</text>' +
    '<text x="820" y="188" font-size="12" fill="#dc2626">Ambavane–Fagane —</text>' +
    '<text x="820" y="204" font-size="12" fill="#dc2626">the ring’s closing track:</text>' +
    '<text x="820" y="220" font-size="12" fill="#dc2626">FIND(Ambavane) = Fagane</text>' +
    '<text x="820" y="236" font-size="12" fill="#dc2626">= FIND(Fagane): no write</text>'

  const legend =
    '<text x="20" y="545" font-size="12" fill="#64748b">A Ambavane · B Bhorgiri · C Cheladi · D Dhamane · E Ekveera · F Fagane · G Ghodegoan · H Hadshi — the parent array’s index view</text>'

  const note =
    '<text x="20" y="572" font-size="12" fill="#334155">the root of the six is Fagane, not Ambavane — the root is the set’s name, an accident of the walk order, not the component’s hub: any station can hold it</text>'

  let verdict = ''
  let vx = 20
  const vp: { t: string; c: string }[] = [
    { t: '6 merged — the count falls 8 → 2', c: '#059669' },
    { t: '1 refused — Ambavane–Fagane', c: '#dc2626' },
    { t: '2 roots stand: Fagane · Dhamane', c: '#2563eb' },
  ]
  vp.forEach((p) => {
    const s = pill(vx, 476, p.t, p.c)
    verdict += s
    vx += p.t.length * 6.6 + 40
  })

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The union-find forest before and after the survivor walk. Left panel: before the walk, eight stations each drawn as a node with a self-loop pointer — parent of x equals x — eight singleton sets, the island count at eight. Right panel: after the seventh verdict, two trees remain. The six-station component has root Fagane, with Ghodegoan, Hadshi and Ambavane pointing at her and Bhorgiri and Cheladi pointing at Ambavane; the East pair has root Dhamane with Ekveera pointing at him. A dashed red arc labelled REFUSED runs from Fagane to Ambavane — the ring’s closing track Ambavane to Fagane, whose two FINDs both return Fagane, so no write happens. Verdict pills read: six merged, the island count falls from eight to two; one refused, Ambavane to Fagane; two roots stand, Fagane and Dhamane. A note names the root of the six as Fagane — the set’s name, an accident of the walk order, not the component’s hub." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The union-find forest — eight roots in, two roots out</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the parent array’s two snapshots: every station its own root before the register is read — two trees after the seven surviving tracks have voted</text>' +
    leftPanel +
    rightPanel +
    '<text x="20" y="424" font-size="12" fill="#334155">The refusal in one line: FIND(Ambavane) returns Fagane and FIND(Fagane) returns Fagane — the two ends already share a root, the write is skipped,</text>' +
    '<text x="20" y="444" font-size="12" fill="#334155">and the seventh track is recorded as redundant connectivity: the ring of five, closed from inside the ledger.</text>' +
    '<text x="20" y="462" font-size="13" font-weight="700" fill="#1e293b">THE WALK’S VERDICT COLUMN</text>' +
    verdict +
    legend +
    note +
    '</svg>'
  )
}

export const blocks84b: Block[] = [
  { kind: 'heading', text: 'The connectivity witness — six unions and one refusal' },

  {
    kind: 'para',
    text: 'The desk’s rule for the walk is the one 8.1 established: read the register in the engine’s pinned order, every track in its turn. The flood amends the register, not the order. The four severed tracks are struck out. The seven survivors keep their places: Ambavane–Bhorgiri, Ambavane–Cheladi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi, Hadshi–Cheladi, Ambavane–Fagane. Each track is fed to UNION exactly as written. First name both ends’ components with FIND. Then either merge, or refuse. The ledger below is the whole walk — every FIND named, every write named. It is the chapter’s walk law, kept to the letter on the wounded register. Ready? Walk the ledger with the desk.',
  },
  {
    kind: 'table',
    caption: 'The survivor ledger. The 7 surviving tracks, walked in the engine’s pinned order, with every FIND and every root named. Six unions merge, and the island count falls 8 → 2. The seventh track — the ring’s closing track, Ambavane–Fagane — is REFUSED: both ends already share the root Fagane.',
    head: ['Step', 'Track (engine’s order)', 'The two FINDs return', 'Verdict — the write', 'Component after', 'Islands'],
    rows: [
      ['1', 'Ambavane–Bhorgiri', 'Ambavane · Bhorgiri', 'merge — Bhorgiri under Ambavane', '{Ambavane, Bhorgiri}, root Ambavane', '7'],
      ['2', 'Ambavane–Cheladi', 'Ambavane · Cheladi', 'merge — Cheladi under Ambavane', '{Ambavane, Bhorgiri, Cheladi}, root Ambavane', '6'],
      ['3', 'Dhamane–Ekveera', 'Dhamane · Ekveera', 'merge — Ekveera under Dhamane', '{Dhamane, Ekveera}, root Dhamane', '5'],
      ['4', 'Fagane–Ghodegoan', 'Fagane · Ghodegoan', 'merge — Ghodegoan under Fagane', '{Fagane, Ghodegoan}, root Fagane', '4'],
      ['5', 'Ghodegoan–Hadshi', 'Fagane · Hadshi', 'merge — Hadshi under Fagane', '{Fagane, Ghodegoan, Hadshi}, root Fagane', '3'],
      ['6', 'Hadshi–Cheladi', 'Fagane · Ambavane', 'merge — Ambavane under Fagane', 'the six {Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi}, root Fagane', '2'],
      ['7', 'Ambavane–Fagane', 'Fagane · Fagane', 'REFUSED — same root, no write', 'unchanged — two components stand', '2'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the ledger twice — once for its arithmetic, and once for its drama. The arithmetic first. The island count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 across the six merges, then holds at 2 through the refusal. That is exactly the fall the flood made possible — and it stops exactly there, because the seventh track has nothing left to join. Now the drama. It sits in step 6, the one merge whose two FINDs both walk. Hadshi–Cheladi arrives with Hadshi riding under Fagane and Cheladi under Ambavane. The write re-points Ambavane’s whole tree — Bhorgiri and Cheladi still hanging beneath him — under Fagane. From that write on, all six West+North stations share one root. The two ends of the last track are already one component before the track is even read. So step 7 is a verdict looking for a merge that cannot happen. The ledger saw it coming — and now you did too. Ambavane–Fagane is announced. Both FINDs return Fagane. The union is refused.',
  },
  {
    kind: 'figure',
    caption: 'The union-find forest, before and after. On the left, the partition before the walk — eight stations, each its own root, parent[x] = x. On the right, the partition after the seventh verdict — Fagane’s six-station tree (Ghodegoan, Hadshi and Ambavane under her; Bhorgiri and Cheladi under Ambavane) beside Dhamane’s East pair. The dashed red arc is the refused union — Ambavane–Fagane, the ring’s closing track. It would have duplicated a pointer that already exists.',
    svg: ds84UnionFindSvg(),
  },
  {
    kind: 'para',
    text: 'The figure carries one honest surprise, and it is worth slowing down for. The root of the six-station component is Fagane — not Ambavane. Did you expect Ambavane? Nothing in the valley made Fagane a hub. She is not the sorting office. She is not the source of 8.3’s walks. She is not even the first station the ledger touched. She is simply the root that step 6’s write left standing, because the naive rule re-pointed the second end’s root under the first’s, and Hadshi happened to sit on Fagane’s side of the track. The lesson to take is structural. The root is the set’s name, not its master. FIND(Ambavane) returns Fagane, and all that means is “the component whose current label is Fagane”. The label is bookkeeping. A name is a name — the family underneath is what matters. Bookkeeping is allowed to be arbitrary, as long as it stays consistent. The census in the next section will lean on exactly this: no station is privileged, and any station can hold the name.',
  },
  {
    kind: 'example',
    title: 'Illustration 2. Why the ring’s closing track is the refused one',
    steps: [
      'Take the five ring tracks among the survivors. The ring of five survived the flood whole: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane and Fagane–Ambavane — the loop 8.1 named as the walk the tree forbids.',
      'So, watch the four non-closing ones in the walk order. Ambavane–Cheladi merges at step 2 (root Ambavane). Ghodegoan–Fagane merges at step 4 (root Fagane). Hadshi–Ghodegoan merges at step 5 (Hadshi rides under Fagane). And Cheladi–Hadshi merges at step 6, welding Ambavane’s three onto Fagane’s three. The six stand together.',
      'Now, check what that means for the last track. By the end of step 6, the ring path Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane already runs between the two ends of Fagane–Ambavane. Four ring tracks connect what the fifth would join.',
      'Check step 7 against the ledger. Ambavane–Fagane arrives. FIND(Ambavane) = Fagane — one hop, because Ambavane has pointed at Fagane since step 6 — and FIND(Fagane) = Fagane. The same root returns twice. The union is REFUSED.',
      'Hence the refusal identifies the cycle: the fifth track of a ring whose other four already connect its ends. That is 8.1’s ring, witnessed from inside the ledger — the union-find never walked the ring to see it.',
    ],
    answer: 'The four non-closing ring tracks all merge — steps 2, 4, 5 and 6 — so Fagane and Ambavane already share the root Fagane when the closing track arrives at step 7; the refusal is the ring of five, seen from inside the partition.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'A refused union is a cycle, seen from inside',
    text: 'The refusal is not an error state. It is a theorem wearing a return code. Both FINDs returning the same root means exactly this: some path already joins the two ends. Add the track anyway, and you would create a second path between them. And a second path is a closed loop — a cycle. So the union-find refuses exactly the tracks that close cycles. The refusal count is a redundancy census. On the full pre-flood register, 8.1’s ledger refused 4 of 11 tracks — the network’s four independent loops, each one witnessed. On the flood’s survivors, only 1 of 7 is refused. The structure doubles as a cycle detector. That doubling is not a curiosity — it is the exact property the Kruskal doorstep at the lesson’s end will cash in.',
  },
  {
    kind: 'derivation',
    title: 'The forest count — why six merges and one refusal were forced',
    statement: 'The ledger’s verdict column looks like luck. Did the closing track simply happen to arrive last? No — the counts are forced. Whatever order the seven survivors arrive in, the number of merges and refusals is fixed by the components alone.',
    steps: [
      { label: 'Take the island count before', formula: 'k = 8', explanation: 'Every station begins as its own singleton set. Eight components stand before any track is read — exactly where 8.1’s full-register ledger also began.' },
      { label: 'Price the two verdicts', formula: 'k \\to k - 1 \\quad \\text{(merge)}', explanation: 'A merge re-points one root at another, so two components become one. The count falls by exactly 1. A refusal writes nothing; the count holds. No verdict does anything else.' },
      { label: 'Solve for the merges', formula: '8 - m = k', explanation: 'After all seven survivors are read, k islands stand. So exactly m = 8 − k of the tracks merged — the rest were refused.' },
      { label: 'Read the remainder', formula: 'r = 7 - m', explanation: 'The survivors split into merges and refusals. The refusal count is what is left: r = 7 − (8 − k) = k − 1.' },
    ],
    result: 'After the flood k = 2 components stand, so m = 8 − 2 = 6 merges and r = 2 − 1 = 1 refusal — forced, whatever the order. Before the flood k = 1 gave m = 7 and r = 11 − 7 = 4, exactly 8.1’s ledger. And the merges build a spanning tree inside each component — the tree law n − 1 returns, one tree per island. The six spend 6 − 1 = 5 merges; the pair spends 2 − 1 = 1; and 5 + 1 = 6. The graph of the valley contains, after the flood, exactly two of chapter 5’s trees.',
  },
  {
    kind: 'para',
    text: 'One more honest word before the census, because the ledger invites a misread. The refusal is order-fortunate — but its count is not order-dependent. Which track gets refused does depend on the walk. The refused one is whichever redundant track arrives after its ends are already joined. But how many are refused depends only on the components. On the survivors, any ordering of the seven tracks refuses exactly one. In the engine’s pinned order, the one refused happens to be the ring’s closing track Ambavane–Fagane — because every other candidate for redundancy (the tracks 8.1 refused) is either severed, or arrives while its ends are still two. The count is a theorem. The name is a schedule.',
  },

  { kind: 'heading', text: 'The component census — two components, and the parcels answered' },

  {
    kind: 'para',
    text: 'After the seventh verdict, the parent array is the answer, and the census is read straight off it. Two roots stand: Fagane and Dhamane. Follow every station to its root, and the partition prints itself. Under Dhamane: Ekveera, and no one else. That is the East pair — two stations joined by their one surviving bond. Under Fagane: Ambavane, Bhorgiri, Cheladi, Ghodegoan and Hadshi. That is the West+North six — the ring of five plus the western spur, still one component. The flood cut the network into exactly two islands. The table below is the whole after-state — the answer the desk will read every morning, until the gangs rebuild.',
  },
  {
    kind: 'table',
    caption: 'The component census after the flood — the partition the parent array holds once the survivor walk is done. Two components on eight stations: the East pair isolated, the West+North six still one.',
    head: ['Component', 'Stations', 'Size', 'Root', 'Merges spent', 'Tracks inside'],
    rows: [
      ['the East pair — the eastern valley', 'Dhamane, Ekveera', '2', 'Dhamane', '1', '1 — Dhamane–Ekveera'],
      ['the West+North six', 'Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi', '6', 'Fagane', '5', '6'],
      ['the census', '8 stations, 2 components', '8', 'Fagane · Dhamane', '6', '7 tracks = 6 merges + 1 refusal'],
    ],
  },
  {
    kind: 'example',
    title: 'Illustration 3. The parcels answered, station by station',
    steps: [
      'Take the desk’s test in its final form. An origin’s parcels can still reach Ambavane exactly when FIND(origin) = FIND(Ambavane). And after the walk, FIND(Ambavane) = Fagane.',
      'So, the five West+North origins. FIND(Bhorgiri) = Fagane. FIND(Cheladi) = Fagane. FIND(Fagane) = Fagane. FIND(Ghodegoan) = Fagane. FIND(Hadshi) = Fagane. Five of the seven out-stations still ride through — every one by the root they share with the sorting office.',
      'Now, the two eastern origins. FIND(Dhamane) = Dhamane, and FIND(Ekveera) = Dhamane — the pair’s own root. Dhamane is not Fagane, so no path exists. The parcels of the East pair cannot reach Ambavane by rail.',
      'Check the verdict against the map, not just the ledger. Every route out of the eastern valley ran over one of the four severed cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan. The flood took all four at once.',
      'Hence the census answer to the morning’s question. Five origins ride through — Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi. Two are cut off, until a cross-zone track is rebuilt. And the price? Two FIND calls per origin — and not one track walked.',
    ],
    answer: 'FIND(origin) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi — through; FIND = Dhamane for Dhamane and Ekveera — cut off. The parcels still reach Ambavane from five of the seven out-stations; the East pair waits for a repair.',
  },
  {
    kind: 'para',
    text: 'Set the after-state beside the before-state. The contrast teaches more than either census alone. Before the flood, 8.1’s full-register ledger ended at one component of eight stations, having spent 7 merges and refused 4. Then the flood severed four tracks. Look at what they had been. Bhorgiri–Dhamane, Cheladi–Ekveera and Ekveera–Fagane were pre-flood merges — load-bearing. Dhamane–Ghodegoan was a pre-flood refusal, a spare part; losing it alone would have cost the network nothing. Meanwhile, two of the four pre-flood refusals survived the flood, and were re-priced into merges. Dhamane–Ekveera, refused at 8.1’s step 5 as redundant, is now the East pair’s only bond. Cheladi–Hadshi, refused at 8.1’s step 9, is now the sixth merge that welds the West+North six into one. Only Ambavane–Fagane kept its verdict — refused before the flood, refused after it, the ring’s closing track in both registers.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Redundancy is relative to the register — never call a refusal useless',
    text: 'A refusal says “redundant against the tracks already read” — never “useless”. Dhamane–Ekveera was refused in 8.1’s ledger. With Bhorgiri–Dhamane and Cheladi–Ekveera standing, the pair’s bond was a spare. Then the flood removed those two — and the spare became the spine. The same track, unchanged, now carries the East pair’s entire connectivity. The lesson is a design principle. A network’s redundancy census is a property of the whole register, not of any single track. The union-find’s refusal column prices each track only against its current neighbours. When an examination asks “which edges can be removed without disconnecting the graph”, it is really asking for the refusal column of some ordering. And the honest answer always begins: “depends on which other edges remain”.',
  },
  {
    kind: 'para',
    text: 'The last census question is the repair question, and it shows the structure in its natural rhythm: the ledger is arrival-driven — it eats new tracks as they come. Through the autumn, the gangs reopen tracks. Each reopening is one more UNION fed to the structure, and the census updates in one write. No re-walking. No rebuild. The arithmetic of the repairs is remarkable on this register. Any one of the four cross-zone tracks, reopened alone, restores the one-component census. Why? Each of the four has one end in the East pair and one in the West+North six, and the pair has only two stations. So whichever track reopens first, the whole pair rides in with it — and eight stations stand together again. Honesty compels the other half of the story too. The union-find does not un-merge. When the flood struck, the desk did not edit the old ledger. It struck the four severed tracks from the register, and rebuilt the partition from the seven survivors — seven fresh unions, the walk above. Deletion is a harder game than arrival, and this structure plays only the arrival side. That limit is not a defect to hide. It is a boundary to name.',
  },
  {
    kind: 'para',
    text: 'So the witness stands. Six unions and one refusal. Two components. Five origins through, two cut off. Every number counted from the seven survivors; every root named. What remains is the craft. The walk above ran on the naive UNION, and it happened to be cheap — no FIND in it walked more than two hops. But that cheapness was luck, and luck is not a complexity class. The next section builds the two disciplines that turn the luck into a law: path compression on the FIND side, and union by rank on the UNION side. Then it names the near-constant bound, honestly.',
  },
]

/* Seat 8.4 — “Disjoint Sets: Union-Find”. Part C: the two solution
   builders — ds84PathCompressionSvg() (the concrete find: the five-hop
   chain Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane
   walked with numbered hop badges, then the same five stations
   flattened into a star at the root by path compression, the parent
   array printed after) and ds84ComponentCensusSvg() (the 2-component
   after-state as two census cards — the East pair, the West+North six,
   with station counts, roots and merge counts — above the parcels
   ledger that answers the evening question origin by origin) + the LAST
   third: the craft (the four-shape census of the naive union, path
   compression, union by rank, Illustration 4, the honest α(n) bound,
   the Kruskal doorstep), the GATE lens, the quiz (pinned key
   [3, 0, 2, 0, 4]) and the exercises (6 questions across L1/L2/L3). */

/* ------------------------------------------------------------------ */
/* THE PATH-COMPRESSION PLATE — one concrete find, before and after.    */
/* Above: the chain the counter-discipline builds — five pointer hops  */
/* from Ambavane up to the root Fagane, the walk’s cost carried by     */
/* numbered hop badges. Below: the same five stations after           */
/* FIND(Ambavane) runs with path compression — every station on the    */
/* walked path re-pointed directly at the root, a star of one-hop     */
/* finds. The parent array prints the flatten, and the verdicts never  */
/* moved: six merges, Ambavane–Fagane refused, in either shape.        */
/* ------------------------------------------------------------------ */
function ds84PathCompressionSvg(): string {
  const W = 980
  const H = 560

  const row = [
    { ch: 'A', n: 'Ambavane', x: 120 },
    { ch: 'B', n: 'Bhorgiri', x: 268 },
    { ch: 'C', n: 'Cheladi', x: 416 },
    { ch: 'H', n: 'Hadshi', x: 564 },
    { ch: 'G', n: 'Ghodegoan', x: 712 },
    { ch: 'F', n: 'Fagane', x: 860 },
  ]
  const R = 16

  const head = (y: number): string => {
    let s = ''
    for (let i = 0; i < 5; i++) {
      const p = row[i]
      const q = row[i + 1]
      const mx = (p.x + q.x) / 2
      s +=
        '<line x1="' + (p.x + R + 2) + '" y1="' + y + '" x2="' + (q.x - R - 10) + '" y2="' + y + '" stroke="#2563eb" stroke-width="1.6"/>' +
        '<polygon points="' + (q.x - R - 2) + ',' + y + ' ' + (q.x - R - 10) + ',' + (y - 4.5) + ' ' + (q.x - R - 10) + ',' + (y + 4.5) + '" fill="#2563eb"/>' +
        '<circle cx="' + mx + '" cy="' + (y - 28) + '" r="11.5" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>' +
        '<text x="' + mx + '" y="' + (y - 23.8) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'
    }
    row.forEach((s2) => {
      s +=
        '<circle cx="' + s2.x + '" cy="' + y + '" r="' + R + '" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="' + s2.x + '" y="' + (y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s2.ch + '</text>'
    })
    row.forEach((s2, i) => {
      if (i < 5) {
        s += '<text x="' + s2.x + '" y="' + (y + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s2.n + '</text>'
      } else {
        s += '<text x="' + s2.x + '" y="' + (y + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s2.n + '</text>'
      }
    })
    return s
  }

  const topPanel =
    '<rect x="20" y="66" width="940" height="190" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="92" font-size="13" font-weight="700" fill="#1e293b">BEFORE — the chain the counter-discipline builds</text>' +
    '<text x="940" y="92" text-anchor="end" font-size="12" fill="#64748b">the FIND(Ambavane) walk: five numbered hops to the root</text>' +
    head(160) +
    '<text x="860" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the root</text>'

  /* the flattened star: every one of the five walked stations re-pointed
     directly at Fagane, drawn as fan-in arcs below the row */
  const fan = (() => {
    let s = ''
    const fy = 352
    const ex = 849
    const ey = 363
    const dips = [104, 94, 84, 68, 42]
    for (let i = 0; i < 5; i++) {
      const p = row[i]
      const cx = (p.x + ex) / 2
      const cy = fy + dips[i]
      const dx = ex - cx
      const dy = ey - cy
      const L = Math.sqrt(dx * dx + dy * dy)
      const ux = dx / L
      const uy = dy / L
      const bx = ex - ux * 9
      const by = ey - uy * 9
      const px = -uy
      const py = ux
      s +=
        '<path d="M ' + p.x + ' ' + (fy + R + 2) + ' Q ' + cx.toFixed(1) + ' ' + cy + ' ' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" fill="none" stroke="#059669" stroke-width="1.6"/>' +
        '<polygon points="' + ex + ',' + ey + ' ' + (bx + px * 4.5).toFixed(1) + ',' + (by + py * 4.5).toFixed(1) + ' ' + (bx - px * 4.5).toFixed(1) + ',' + (by - py * 4.5).toFixed(1) + '" fill="#059669"/>'
    }
    return s
  })()

  const bottomRow = (() => {
    let s = ''
    row.forEach((p) => {
      s +=
        '<circle cx="' + p.x + '" cy="352" r="' + R + '" fill="#e2e8f0" stroke="' + (p.ch === 'F' ? '#059669' : '#2563eb') + '" stroke-width="2"/>' +
        '<text x="' + p.x + '" y="' + (352 + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + p.ch + '</text>'
    })
    row.forEach((p) => {
      s += '<text x="' + p.x + '" y="' + (352 + 34) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + p.n + '</text>'
    })
    return s
  })()

  const bottomPanel =
    '<rect x="20" y="268" width="940" height="280" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="294" font-size="13" font-weight="700" fill="#1e293b">AFTER — path compression re-points the walked path at the root</text>' +
    '<text x="940" y="294" text-anchor="end" font-size="12" fill="#64748b">the next FIND on any of the five costs one hop</text>' +
    fan +
    bottomRow +
    '<text x="860" y="326" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">the root, unmoved by the find</text>' +
    '<text x="36" y="474" font-size="12" fill="#334155">the parent array after the compressed find: parent[Ambavane] = Fagane · parent[Bhorgiri] = Fagane · parent[Cheladi] = Fagane ·</text>' +
    '<text x="36" y="494" font-size="12" fill="#334155">parent[Hadshi] = Fagane · parent[Ghodegoan] = Fagane — and parent[Fagane] = Fagane, the root, unchanged</text>' +
    '<text x="36" y="524" font-size="12" fill="#334155">the shape changed, the verdicts did not — the craft prices the finds, never the census</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Path compression walked on one concrete find. Above: the chain the counter-discipline builds — six stations in a row, Ambavane pointing at Bhorgiri, who points at Cheladi, who points at Hadshi, who points at Ghodegoan, who points at Fagane, the root; the find of Ambavane walks five numbered hops to reach Fagane. Below: after the same find runs with path compression, every station on the walked path — Ambavane, Bhorgiri, Cheladi, Hadshi and Ghodegoan — is re-pointed directly at Fagane, drawn as five green arcs fanning into her, so the next find on any of them costs one hop; Fagane remains the root. The parent array after reads Fagane for all five, and the verdicts never changed." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">Path compression — the walked path re-pointed at the root</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the same find, paid once: five hops up the chain, then the chain flattened into a star</text>' +
    topPanel +
    bottomPanel +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COMPONENT-CENSUS PLATE — the after-state as two census cards     */
/* above the parcels ledger. Card 1: the East pair — Dhamane the      */
/* root, Ekveera under him, their single surviving bond drawn, the     */
/* counts pillared (2 stations · root Dhamane · 1 merge). Card 2: the  */
/* West+North six — the stations listed, root Fagane, 5 merges over    */
/* 6 tracks. The ledger below answers the evening question origin by  */
/* origin: five ride through, the East pair is cut off.                */
/* ------------------------------------------------------------------ */
function ds84ComponentCensusSvg(): string {
  const W = 980
  const H = 580

  const pill = (x: number, y: number, label: string, color: string): string => {
    const w = label.length * 6.6 + 22
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w.toFixed(1) + '" height="28" rx="14" fill="' + color + '"/>' +
      '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y + 18.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  const leftCard =
    '<rect x="20" y="72" width="460" height="250" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>' +
    '<text x="36" y="98" font-size="13" font-weight="700" fill="#1e293b">Component 1 — the East pair, isolated</text>' +
    '<line x1="156" y1="190" x2="304" y2="190" stroke="#059669" stroke-width="1.8"/>' +
    '<path d="M 309 178 Q 226 150 163 176" fill="none" stroke="#d97706" stroke-width="1.6"/>' +
    '<polygon points="154,177 164,171 165,182" fill="#d97706"/>' +
    '<circle cx="140" cy="190" r="16" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="140" y="194.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">D</text>' +
    '<text x="140" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Dhamane</text>' +
    '<text x="140" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">the root</text>' +
    '<circle cx="320" cy="190" r="16" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="320" y="194.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">E</text>' +
    '<text x="320" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Ekveera</text>' +
    '<text x="230" y="244" text-anchor="middle" font-size="12" fill="#64748b">their one bond: Dhamane–Ekveera, drawn green</text>' +
    '<text x="230" y="262" text-anchor="middle" font-size="12" fill="#64748b">the parent pointer: Ekveera → Dhamane</text>' +
    pill(36, 288, '2 stations', '#d97706') +
    pill(136, 288, 'root: Dhamane', '#d97706') +
    pill(248, 288, '1 merge — 1 track', '#059669')

  const six = [
    { ch: 'A', n: 'Ambavane', x: 560, y: 170 },
    { ch: 'B', n: 'Bhorgiri', x: 660, y: 170 },
    { ch: 'C', n: 'Cheladi', x: 760, y: 170 },
    { ch: 'F', n: 'Fagane', x: 610, y: 240 },
    { ch: 'G', n: 'Ghodegoan', x: 710, y: 240 },
    { ch: 'H', n: 'Hadshi', x: 810, y: 240 },
  ]
  let rightCardNodes = ''
  six.forEach((s) => {
    rightCardNodes +=
      '<circle cx="' + s.x + '" cy="' + s.y + '" r="14" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/>' +
      '<text x="' + s.x + '" y="' + (s.y + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + s.ch + '</text>' +
      '<text x="' + s.x + '" y="' + (s.y + 32) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + s.n + '</text>'
  })
  const rightCard =
    '<rect x="500" y="72" width="460" height="250" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>' +
    '<text x="516" y="98" font-size="13" font-weight="700" fill="#1e293b">Component 2 — the West+North six, still one</text>' +
    '<text x="610" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">root: Fagane</text>' +
    rightCardNodes +
    pill(516, 288, '6 stations', '#2563eb') +
    pill(605, 288, 'root: Fagane', '#2563eb') +
    pill(720, 288, '5 merges · 6 tracks', '#059669')

  /* the parcels ledger — the evening question, origin by origin */
  const origins: { n: string; f: string; v: string; ok: boolean }[] = [
    { n: 'Bhorgiri', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Cheladi', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Fagane', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Ghodegoan', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Hadshi', f: 'Fagane', v: 'rides through', ok: true },
    { n: 'Dhamane', f: 'Dhamane', v: 'cut off — Dhamane ≠ Fagane, no rail route', ok: false },
    { n: 'Ekveera', f: 'Dhamane', v: 'cut off — rides under the pair’s root only', ok: false },
  ]
  let ledger = ''
  origins.forEach((o, i) => {
    const y = 408 + i * 19
    ledger +=
      '<text x="40" y="' + y + '" font-size="12" fill="#1e293b">' + o.n + '</text>' +
      '<text x="240" y="' + y + '" font-size="12" fill="#334155">' + o.f + '</text>' +
      '<text x="400" y="' + y + '" font-size="12" font-weight="700" fill="' + (o.ok ? '#059669' : '#dc2626') + '">' + o.v + '</text>'
  })

  const bottomPanel =
    '<rect x="20" y="340" width="940" height="190" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="366" font-size="13" font-weight="700" fill="#1e293b">THE PARCELS LEDGER — the evening question, origin by origin</text>' +
    '<text x="40" y="392" font-size="12" font-weight="700" fill="#64748b">origin · FIND(origin) · the verdict — against FIND(Ambavane) = Fagane on every row</text>' +
    ledger

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The component census after the flood, drawn as two census cards above a parcels ledger. Card one: the East pair — Dhamane as root with Ekveera pointing at him, their single surviving bond Dhamane to Ekveera drawn green, with pills reading two stations, root Dhamane, one merge. Card two: the West+North six — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi, root Fagane, six stations over six tracks, five merges. The parcels ledger lists the seven origins: Bhorgiri, Cheladi, Fagane, Ghodegoan and Hadshi all return the root Fagane and ride through; Dhamane and Ekveera return the root Dhamane, which is not Fagane, and are cut off — five of the seven out-stations still reach the sorting office." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="20" y="30" font-size="14" font-weight="700" fill="#1e293b">The component census — two components after the flood</text>' +
    '<text x="20" y="52" font-size="12" fill="#64748b">the parent array read as a partition: the East pair alone, the West+North six together — and the parcels answered per origin</text>' +
    leftCard +
    rightCard +
    bottomPanel +
    '<text x="20" y="556" font-size="12" fill="#334155">the census: 5 of 7 origins ride through · 2 cut off · 2 components on 8 stations · 6 merges + 1 refusal over 7 tracks</text>' +
    '</svg>'
  )
}

export const blocks84c: Block[] = [
  { kind: 'heading', text: 'The craft — path compression, union by rank, and the honest bound' },

  {
    kind: 'para',
    text: 'The survivor ledger ran on the naive UNION, and it was cheap. But read the ledger again, and ask why. The deepest FIND any call ever paid was two hops — Bhorgiri’s and Cheladi’s after step 6, up to Ambavane and on to Fagane. That shallowness was not the rule’s doing. It was the register’s luck. The naive rule re-points one root at another without a thought for the shape it leaves behind. And the shape it leaves depends on two accidents the rule does not control: which flavor of re-pointing the implementer picked, and which order the tracks happened to arrive in. Luck is not a complexity class. Before building the two cures, price the luck honestly. Walk the same seven survivors under both flavors and both orders. Watch the verdict column stay frozen while the bill swings.',
  },
  {
    kind: 'table',
    caption: 'Four shapes for the same seven verdicts. The naive UNION is walked under both re-pointing flavors (the ledger’s “second root under the first” against “first root under the second”) and both arrival orders (the engine’s pinned order against the ring’s own order — the closing track is read last in both). The verdicts never move. The deepest FIND swings from one hop to five.',
    head: ['Re-pointing rule', 'Arrival order', 'Root of the six', 'Deepest FIND paid in the walk', 'Verdicts'],
    rows: [
      ['second root under the first', 'the engine’s order', 'Fagane', '2 hops — Bhorgiri and Cheladi at step 7', '6 merges · Ambavane–Fagane refused'],
      ['second root under the first', 'the ring’s order', 'Ambavane', '1 hop — a flat star forms by accident', '6 merges · Ambavane–Fagane refused'],
      ['first root under the second', 'the engine’s order', 'Cheladi', '3 hops — Fagane’s walk at the refusal', '6 merges · Ambavane–Fagane refused'],
      ['first root under the second', 'the ring’s order', 'Fagane', '5 hops — Ambavane’s walk at the refusal', '6 merges · Ambavane–Fagane refused'],
    ],
  },
  {
    kind: 'para',
    text: 'Walk the worst row once, slowly — it is the row that motivates everything below. The rule is “first root under the second”. The order is the ring’s own: Ambavane–Bhorgiri first, then the ring from Ambavane outward, the closing track last. Ambavane–Bhorgiri writes parent[Ambavane] = Bhorgiri — root Bhorgiri. Ambavane–Cheladi: FIND(Ambavane) = Bhorgiri and FIND(Cheladi) = Cheladi, so parent[Bhorgiri] = Cheladi — root Cheladi. Ambavane now rides two hops down a growing chain. Cheladi–Hadshi: parent[Cheladi] = Hadshi — root Hadshi. Hadshi–Ghodegoan: parent[Hadshi] = Ghodegoan — root Ghodegoan. Ghodegoan–Fagane: parent[Ghodegoan] = Fagane — root Fagane. The chain now runs Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane, five hops from the first station to the last. Then the closing track arrives. FIND(Ambavane) climbs all five hops to reach Fagane. FIND(Fagane) returns Fagane. The refusal is announced — but only after the longest walk the register can force. Nothing in the naive rule prevented this. Nothing but the luck of naming.',
  },
  {
    kind: 'para',
    text: 'The first cure works on the FIND side. It turns every expensive walk into the last expensive walk. Here is the trick first, then its name. After FIND walks a chain up to the root, re-point every station it visited directly at that root — the walked path, flattened. That trick is **path compression**. On the chain above, FIND(Ambavane) walks A → B → C → H → G → F, five hops. Compression then writes parent[Ambavane] = Fagane, parent[Bhorgiri] = Fagane, parent[Cheladi] = Fagane, parent[Hadshi] = Fagane and parent[Ghodegoan] = Fagane. The chain is now a star. Was the long walk wasted? No. It is paid once — and the paying is the flattening. Every station on the path, not just the one asked about, comes out one hop from the root. The next FIND on any of the five costs one hop. So does every find after that. The census never changed — six merges, the refusal at the closing track, two components. Only the price of asking changed. That is the whole trick. Really.',
  },
  {
    kind: 'algorithm',
    title: 'FIND with path compression — the walked path re-pointed at the root',
    lines: [
      { code: 'FIND(x):', note: 'name x’s component — and flatten the road you took.' },
      { code: '  if parent[x] = x: return x', note: 'the root: the base case, pointing at itself.' },
      { code: '  parent[x] ← FIND(parent[x])', note: 'recurse upward; the returning call carries the root down, and every station on the way up is re-pointed at it.' },
      { code: '  return parent[x]', note: 'the root found — now also x’s direct parent.' },
    ],
    note: 'One line of craft inside the recursion does the whole trick. The assignment happens after the inner call returns, so the re-pointing ripples down the walked path, rootward to stationward. An iterative version walks to the root first, then re-walks the path once, re-pointing — two passes, the same star.',
  },
  {
    kind: 'para',
    text: 'The second cure works on the UNION side. It stops the chain from forming in the first place. The idea first, then its name. Keep a small counter at each root — an upper bound on its tree’s height, a number that never understates how tall the tree is. When two roots meet, re-point the shorter tree’s root at the taller one. That craft is **union by rank**, and the counter is the **rank**. The name sounds grand; the idea is one small comparison. Equal ranks: either root may win, and the winner’s rank climbs by one. Unequal ranks: the shorter rides under the taller, and neither rank changes — the merged tree is no taller than the taller one was. Why is the counter honest arithmetic? Rank climbs only when two equal-rank trees merge, and such a merge at least doubles the station count a rank-r root commands. So a tree of rank r holds at least $2^{r}$ stations. On 8 stations, rank can never exceed 3, because $2^{3} = 8$ is the whole register and $2^{4} = 16$ is beyond it. The rank is a log ceiling in disguise. FIND, without any compression at all, walks at most the height — and the height is held at $\\log_2 n$.',
  },
  {
    kind: 'algorithm',
    title: 'UNION by rank — the shorter tree under the taller',
    lines: [
      { code: 'UNION(u, v):', note: 'a track arrives; merge by shape, not by luck of naming.' },
      { code: '  ru ← FIND(u) · rv ← FIND(v)', note: 'name both ends’ components — the compression above rides inside these calls.' },
      { code: '  if ru = rv: return REFUSED', note: 'same root — redundant connectivity; the cycle is seen and no write happens.' },
      { code: '  if rank[ru] < rank[rv]: swap(ru, rv)', note: 'the shorter tree’s root becomes the one re-pointed.' },
      { code: '  parent[rv] ← ru', note: 'the shorter rides under the taller — the merged height is the taller height.' },
      { code: '  if rank[ru] = rank[rv]: rank[ru] ← rank[ru] + 1', note: 'equal ranks only: the winner’s rank climbs — the one way a tree grows in height.' },
      { code: '  return MERGED', note: 'the island count falls by one, and the shape barely changed.' },
    ],
    note: 'A tie between equal ranks is broken either way. The ledger below breaks it toward the first end’s root — and the six still end under Fagane, exactly as the naive walk left them. On this register the two disciplines agree; on the four-shape census above they need not. Rank is the one that comes with a law attached.',
  },
  {
    kind: 'example',
    title: 'Illustration 4. The rank discipline on the survivor walk',
    steps: [
      'Take the six merging unions of the survivor ledger, with every rank starting at 0. Union by rank changes only which root is re-pointed, and when a counter climbs. The verdict column is untouched — FIND still names both ends first.',
      'So, the singleton meetings — steps 1, 3 and 4. Ambavane–Bhorgiri, Dhamane–Ekveera and Fagane–Ghodegoan each join two rank-0 roots. The first end’s root wins each tie and climbs: rank[Ambavane] = 1, rank[Dhamane] = 1, rank[Fagane] = 1.',
      'Now, the one-sided meetings — steps 2 and 5. Ambavane–Cheladi seats rank-0 Cheladi under rank-1 Ambavane: no climb. Ghodegoan–Hadshi seats rank-0 Hadshi under rank-1 Fagane: no climb.',
      'Check the decisive meeting — step 6, Hadshi–Cheladi. FIND(Hadshi) = Fagane (rank 1) meets FIND(Cheladi) = Ambavane (rank 1) — the walk’s only meeting of two rank-1 trees. The tie breaks toward the first end’s root: parent[Ambavane] = Fagane. And rank[Fagane] climbs to 2.',
      'Hence the final forest under rank. Root Fagane, rank 2, the six beneath her at height 2 — Bhorgiri and Cheladi two hops down. Beside her, root Dhamane, rank 1, with Ekveera. The witnessed ceiling is 2. The register’s ceiling is 3, since a rank-3 tree needs at least $2^{3} = 8$ stations, and no two rank-2 trees ever meet on the survivors.',
    ],
    answer: 'Ranks after the walk: Fagane 2 (the six, height 2), Dhamane 1 (the pair); the three singleton ties climb to 1, step 6’s rank-1 tie climbs to 2, and no rank reaches the register’s ceiling of 3.',
  },
  {
    kind: 'para',
    text: 'Both crafts on, the bound deserves its exact name — it is one of the strangest honest numbers in this book. A run of $m$ FIND and UNION operations over $n$ stations costs $\\Theta(m \\cdot \\alpha(n))$ in total, amortized. Amortized means: price each operation by dividing the whole run’s bill by the run’s length — like one big dinner shared fairly among many friends. The function $\\alpha$ is the **inverse Ackermann** — a growth rate turned upside down and slowed to a crawl. Do not let the long name scare you; the idea is just “almost never grows”. It grows more slowly than $\\log_2 n$. More slowly than $\\log_2 \\log_2 n$. More slowly than any fixed tower of iterated logs. Its honest reading: $\\alpha(n)$ is at most 4 for every $n$ up to $2^{65536}$ — a number whose own exponent runs to five digits, already beyond any memory a machine can address. So for any register an addressable machine can hold, $\\alpha(n) \\le 4$: effectively constant, and the whole run effectively linear. Two honesties fence the claim in. First, it is not constant. A classical lower bound rules out any union-find that promises amortized $O(1)$ per operation — $\\alpha(n)$ is as close as the mathematics allows, and it is not 1. Second, the proof is not ours to give. The amortized argument is one of the Algorithms shelf’s classic analyses; this book names its result and sends the reader across the shelf for the proof. One caution of notation, in passing: the Greek alpha also priced chapter 7’s load factor. Same letter, different function — both are the standard letters of their crafts. The table’s density and the union-find’s growth rate have nothing to do with each other.',
  },
  {
    kind: 'formula',
    name: 'The amortized union-find bound',
    latex: 'T(m, n) = \\Theta(m \\cdot \\alpha(n))',
    note: '$m$ FIND and UNION operations over $n$ stations, with both crafts on. $\\alpha$ is the inverse Ackermann function — at most 4 for every $n$ up to $2^{65536}$, beyond addressable memory. So the run is effectively linear in $m$ — and honestly never $O(1)$.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE HONEST BOUND — near-constant, named exactly',
    text: 'With path compression and union by rank together, no sequence of operations can keep a deep tree standing. Every long walk flattens its own path. Every merge respects the rank ceiling. So the total cost of $m$ operations is $\\Theta(m \\cdot \\alpha(n))$ amortized — the inverse Ackermann $\\alpha(n)$, at most 4 for any addressable $n$. Read the two honesties together. Never $O(1)$: a classical lower bound forbids amortized-constant union-find. And never lazy: the naive structure can be forced to walk $n$ hops a call — and this register itself produced a five-hop walk from eight stations. The crafts sit between those poles, at the exact point the mathematics allows. The proof is a deep amortized analysis the Algorithms shelf owns. The book’s standing rule applies: cross-referenced, never duplicated.',
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'Where the structure came from — names, equivalence, and the compilers',
    text: 'The union-find’s oldest recorded job is a compiler’s problem. Early FORTRAN environments let a program declare two variable names equivalent — two spellings for one storage. The compiler had to keep the equivalence classes current as declarations arrived, pair by pair. And it had to answer “are these two names the same storage?” without re-scanning everything. That is a partition under arrivals — exactly this lesson’s ledger, with stations for names and tracks for declarations. It is one of the classic early motivations for the whole algorithm family. Since then, the structure has become the standard engine wherever connectivity accumulates: networks, circuits, the percolation question of whether a fluid crosses a lattice. Its near-constant bound stands among the classic results of amortized analysis. The railway version is younger, and no less real. A flood, a register, and a parcels desk that wants its answer in two FIND calls.',
  },
  {
    kind: 'para',
    text: 'And then the doorstep — this book opens the door, and does not walk through. The Algorithms book’s minimum-spanning-tree ride is Kruskal’s algorithm. It is the survivor ledger with weights on the tracks. Sort the tracks by cost, cheapest first, and feed them one by one to a union-find. Every merging union joins the growing tree. Every refusal is a cycle dodged — the algorithm never closes a loop, because the loop is exactly what a refused union detected. The walk this lesson ran over the flood’s survivors is, stone for stone, the inner loop of that ride. The analysis — why the greedy order is safe, why the merges build a minimum tree — belongs to the Algorithms shelf. This book cross-references it and stops at the threshold. The pattern is the shelf’s own rhythm. Dijkstra rode chapter 6’s priority queue. Kruskal rides this lesson’s union-find. The structures book builds the engine; the algorithms book drives the train.',
  },
  {
    kind: 'para',
    text: 'The unit closes where it opened: with a network and a question. Lesson 8.1 made the drawing the data — eight stations, eleven tracks, one component, and the words vertices and edges earned on the valley’s own map. Lesson 8.2 stored the map twice and priced the storages — the matrix’s 64 cells against the lists’ 22 entries, the queries costed, the choice made arithmetic. Lesson 8.3 walked the map under two disciplines — the queue’s breadth and the stack’s depth, the same reach in two orders, both $\\Theta(V + E)$. And this lesson kept the answer without walking at all. A partition under two verbs, walked union by union. Six merges and one refusal. Two components standing after the flood. The parcels answered from two FIND calls. And the whole ledger held near-constant by two pieces of pointer craft, with the most honest bound in the book. The review lesson that follows re-runs every witness on one plate. The synthesis chapter waits beyond it, with the structure map and the costs. The flood will be repaired; the union-find will not notice. One write per reopened track — and the census climbs back to one.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'THE GATE S4 LENS — after-state unions and the refused-union identification',
    text: 'Two standing families join the chapter’s register. Family one, the after-state census. Given a sequence of unions over named stations, print the components, the roots and the station counts. The survivor ledger of this lesson is the template. Its traps: the root is not the hub (Fagane holds the six, not Ambavane — the root is a bookkeeping accident); the island count falls exactly one per merge; and the count after the walk is forced by the forest count: merges = n − components, refusals = tracks − merges. On the survivors: 8 − 2 = 6 merges, 7 − 6 = 1 refusal. Family two, the refused-union identification. The refused track is the one whose two ends already share a root — on a ring, whichever ring track is read last; in the engine’s pinned order, Ambavane–Fagane. Its traps: “the last track” is not always the refused one. A track is refused only if its ends are already joined when it is read. The count of refusals is a theorem, while the name is a schedule. And the before-and-after re-pricing is examinable in reverse: Dhamane–Ekveera was refused on the full pre-flood register, and is a merge on the survivors — because redundancy is relative to the register that remains.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The monsoon severs the four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan. What survives, and what does the connectivity census print?',
        options: [
          'All 11 tracks survive — the monsoon closes tracks for maintenance only, and the census still prints one component of eight stations',
          '7 tracks survive, and the census still prints one component — the ring of five alone carries all eight stations',
          '7 tracks survive, and the census prints three components — the ring of five, Bhorgiri with Ambavane, and the East pair',
          '7 tracks survive — the ring of five whole, plus Ambavane–Bhorgiri and Dhamane–Ekveera — and the census prints two components: the East pair [Dhamane, Ekveera] and the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi]',
          '4 tracks survive — the four cross-zone tracks are the passable ones, and the census prints two components',
        ],
        answer: 3,
        explain:
          'The register falls 11 − 4 = 7. Every severed track touches the East pair. The ring of five survives whole. Ambavane–Bhorgiri ties Bhorgiri to a ring station. Dhamane–Ekveera bonds the pair to nothing else. So exactly two components stand — and the survivor walk confirms it with 6 merges and 1 refusal. Option 3. Option 0 denies the flood outright: the four named tracks are gone, and the census is read from the 7 that remain. Option 1 overrates the ring. Its five stations do not include Dhamane or Ekveera, and no surviving track leaves the East — the ring alone carries five, not eight. Option 2 invents a third island. Bhorgiri’s only surviving track runs to Ambavane, who stands on the ring, so Bhorgiri belongs to the six — the census prints two components, not three. Option 4 inverts the list: the four named tracks are the severed ones; the survivors are the seven the register kept.',
      },
      {
        q: 'The desk walks the union-find over the seven surviving tracks in the engine’s pinned order. Which track is refused, and why?',
        options: [
          'Ambavane–Fagane, the ring’s closing track — by the time it is read, the ring’s other four tracks have already connected Fagane to Ambavane, so both FINDs return the same root',
          'Cheladi–Hadshi — a ring track, and ring tracks are always refused, since a ring is redundancy',
          'Dhamane–Ekveera — the East pair’s only surviving bond is redundant, both stations already sharing a component',
          'Ambavane–Bhorgiri — Bhorgiri ends the flood at degree 1, and a leaf station’s single track never merges',
          'Ghodegoan–Fagane — the last ring track processed before the closing track, and late tracks are always refused',
        ],
        answer: 0,
        explain:
          'In the engine’s pinned order the closing track is read last. By step 6, Ambavane–Cheladi (step 2), Ghodegoan–Fagane (step 4), Hadshi–Ghodegoan (step 5) and Cheladi–Hadshi (step 6) have all merged. The six stand under one root. Step 7’s two FINDs both return Fagane — the union is refused, the ring witnessed from inside the ledger. Option 0. Option 1 is half a truth turned into a falsehood. All four non-closing ring tracks merge in this very walk — a ring is redundant only track by track, against its neighbours, never as a whole. Option 2 misreads the register. Dhamane–Ekveera merges at step 3 as the pair’s only bond; it was refused in 8.1’s full pre-flood ledger, but the flood removed the tracks that had made it redundant. Option 3 invents a degree rule — the verdict comes from comparing roots, never from degrees, and Bhorgiri’s track is the walk’s first merge. Option 4 confuses lateness with refusal. Ghodegoan–Fagane merges at step 4 because Fagane was still her own root; only same-root is refused.',
      },
      {
        q: 'The counter-discipline walk — the five merging tracks of the six, re-pointed first-root-under-second in the ring’s own order — builds the chain Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane, with Fagane the root. FIND(Ambavane) now runs with path compression. What does the parent array look like after?',
        options: [
          'Unchanged — path compression only reads the pointers; changing them would corrupt the census',
          'Every station re-pointed at Bhorgiri, the first station the walk visits after Ambavane',
          'Ambavane, Bhorgiri, Cheladi, Hadshi and Ghodegoan each re-pointed directly at Fagane — the walked path flattened into a star, and the next FIND on any of the five costs one hop',
          'Only Ambavane re-pointed, and at Ghodegoan — compression moves the walker halfway to the root',
          'The chain reversed — Fagane re-pointed at Ambavane, so the root travels to the station the walk started from',
        ],
        answer: 2,
        explain:
          'Compression re-points every station on the walked path at the root the walk found. FIND(Ambavane) climbs A → B → C → H → G → F, and on the way back every visited station — Ambavane, Bhorgiri, Cheladi, Hadshi, Ghodegoan — is written directly under Fagane. The five-hop chain becomes a one-hop star, and the census never moved. Option 2. Option 0 has the craft pointed backwards. The writing is the whole point; a read-only FIND would leave the five-hop bill standing. Option 1 aims at the wrong target. The re-pointing goes to the root found (Fagane), never to the first hop on the road — compression flattens toward the root, not toward the middle. Option 3 undercounts and misaims: every visited node is re-pointed, always at the root, never at a halfway station. Option 4 invents a re-rooting. FIND never moves a root; it reads the set’s name and flattens the road to it, and Fagane stays the root of the six.',
      },
      {
        q: 'Union by rank is run over the seven surviving tracks in the engine’s pinned order. Which statement is honest?',
        options: [
          'Every merge puts the shorter tree under the taller; the walk’s only meeting of two rank-1 trees is Hadshi–Cheladi — Fagane’s tree absorbs Ambavane’s and Fagane’s rank climbs to 2 — and on 8 stations no rank can ever exceed 3',
          'Rank is the exact height of the tree — Fagane ends at rank 5, one per merge the walk performed',
          'Rank counts the component’s size — the six-station tree ends at rank 6, one per station beneath the root',
          'Union by rank is what refuses Ambavane–Fagane — the rank comparison is the redundancy test that identifies the refused track',
          'Union by rank compresses the paths as it merges — one craft alone buys the near-constant amortized bound',
        ],
        answer: 0,
        explain:
          'Rank is an upper bound on height, and it climbs only when two equal-rank trees merge. Such a merge at least doubles a root’s station count — a rank-r tree holds at least $2^{r}$ stations, so on 8 stations rank cannot exceed 3 ($2^{3} = 8$; $2^{4} = 16$ is beyond the register). The survivor walk’s only rank-1 meeting is step 6, Hadshi–Cheladi: Fagane absorbs Ambavane’s tree and climbs to rank 2, the witnessed ceiling — option 0. Option 1 mistakes the counter for the height. The six’s tree performed five merges but stands at height 2, and rank counts climbs, not merges. Option 2 confuses rank with the size-weighting cousin — attaching by station count is a different craft; rank is a height bound. Option 3 assigns the refusal to the wrong verb. The redundancy test is two FINDs returning the same root; rank only decides which root wins a genuine merge. Option 4 merges the two crafts into one. Rank shapes the merges; compression flattens the walks; the near-constant bound needs both.',
      },
      {
        q: 'A long evening of m FIND and UNION calls runs over the flood’s survivors, both crafts on. What is the honest total cost?',
        options: [
          '$\\Theta(m \\log n)$ — path compression never changes the total; only the rank rule matters, and rank caps each walk at $\\log_2 n$ hops',
          '$\\Theta(m \\cdot n)$ — a chain can rebuild itself between compressions, so the worst evening pays a full walk per call',
          '$\\Theta(n \\log n)$ — the calls sort the stations into components before any merging can happen',
          '$\\Theta(m)$ — after the first compression every FIND is one hop, so the whole evening is constant per call, amortized or not',
          '$\\Theta(m \\cdot \\alpha(n))$ amortized — the inverse Ackermann $\\alpha(n)$ is at most 4 for any station count an addressable machine can hold, effectively constant; the proof is not this book’s to give',
        ],
        answer: 4,
        explain:
          'With both crafts on, no sequence can keep a deep tree standing. Every long walk flattens its own path, and every merge respects the rank ceiling. So the amortized total is $\\Theta(m \\cdot \\alpha(n))$ — the inverse Ackermann, at most 4 for every $n$ up to $2^{65536}$, beyond any addressable memory. The evening costs effectively $m$ times a small constant. Option 4. Option 0 is the rank-only bill. It is a true bound for a weaker craft, but compression buys below $\\log n$ — and the option denies exactly that. Option 1 prices the naive structure, the very thing the crafts exist to cure. This register’s own five-hop chain shows the danger is real; with both crafts on, no evening can rebuild it call after call. Option 2 invents a sorting step — nothing in either verb sorts anything. Option 3 overclaims the honesty away. Amortized constant per operation is ruled out by a classical lower bound, and $\\alpha(n)$ — barely growing, but growing — is the exact shape of what the mathematics allows.',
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
            q: 'The flood arithmetic, cold. (a) Name the four severed tracks and the seven survivors. (b) Compute the after-flood degree census and check the handshake. (c) Which three stations end the flood at degree 1, and why those three?',
            solution: [
              'Take the wounded register from the pins. Severed: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan. Surviving: the ring of five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane) plus Ambavane–Bhorgiri and Dhamane–Ekveera.',
              'So, strike eight sightings from the before-census. Each severed track leaves a sighting at each end; four tracks, 22 − 8 = 14. And the handshake on the survivors reads 2 × 7 = 14 exactly.',
              'Now, the station column. Ambavane 3 (untouched), Bhorgiri 1, Cheladi 2, Dhamane 1, Ekveera 1, Fagane 2, Ghodegoan 2, Hadshi 2. Dhamane and Ekveera each lose two of three; Bhorgiri, Cheladi, Fagane and Ghodegoan each lose one; Ambavane and Hadshi lose none.',
              'Check the degree-1 trio: Bhorgiri, Dhamane and Ekveera. Bhorgiri keeps only Ambavane–Bhorgiri. The East pair keeps only Dhamane–Ekveera — each other, and no one else.',
              'Hence the shape the census will walk is already visible in the degrees. The East pair hangs by its single internal bond. The six stations that keep Ambavane’s company all still hold the ring.',
            ],
            answer: 'Survivors: the ring of five + Ambavane–Bhorgiri + Dhamane–Ekveera; after-degrees 3, 1, 2, 1, 1, 2, 2, 2 summing to 14 = 2 × 7; the degree-1 stations are Bhorgiri, Dhamane and Ekveera.',
          },
          {
            q: 'The parcels, answered. The sorting office stands at Ambavane; parcels ride in from the seven out-stations. (a) What single comparison does the desk run for each origin? (b) Which origins still get through, and which are cut off? (c) What is the smallest repair that restores the one-component census, and why does it work?',
            solution: [
              'Take the desk’s test in its final form. Connected exactly when FIND(origin) = FIND(Ambavane). After the survivor walk, FIND(Ambavane) = Fagane — the root the six stand under.',
              'So, run it on the five West+North origins: FIND(Bhorgiri) = Fagane, FIND(Cheladi) = Fagane, FIND(Fagane) = Fagane, FIND(Ghodegoan) = Fagane, FIND(Hadshi) = Fagane. Five of seven ride through.',
              'Now, the East. FIND(Dhamane) = Dhamane and FIND(Ekveera) = Dhamane — the pair’s own root. Dhamane ≠ Fagane, so no rail route exists from either eastern station to the sorting office.',
              'Check the repair arithmetic. Each of the four severed cross-zone tracks has one end in the pair and one in the six, and the pair holds only two stations. So any single reopened cross-zone track — say Bhorgiri–Dhamane — arrives as UNION with roots Dhamane and Fagane, merges all eight at once, and the census climbs 2 → 1.',
              'Hence the answer. Five origins through; two cut off. And one reopened cross-zone track — any of the four — is the smallest repair that restores the one-component network.',
            ],
            answer: 'FIND(origin) = FIND(Ambavane) = Fagane for Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — through; Dhamane and Ekveera return Dhamane — cut off; one reopened cross-zone track of the four restores the single component.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The survivor ledger, walked with roots named. Run the naive union (the second root re-pointed at the first) over the seven survivors in the engine’s pinned order. (a) Give each step’s two FIND results and the verdict. (b) Name the two final roots and the stations under each. (c) What is the deepest FIND the walk ever pays, and on which call?',
            solution: [
              'Take the order: Ambavane–Bhorgiri, Ambavane–Cheladi, Dhamane–Ekveera, Fagane–Ghodegoan, Ghodegoan–Hadshi, Hadshi–Cheladi, Ambavane–Fagane. That is 8.1’s register with the four severed struck out.',
              'So, the writes in order. Bhorgiri under Ambavane. Cheladi under Ambavane. Ekveera under Dhamane. Ghodegoan under Fagane. Hadshi under Fagane (FIND(Ghodegoan) = Fagane). And at Hadshi–Cheladi, FIND(Hadshi) = Fagane meets FIND(Cheladi) = Ambavane — Ambavane’s whole tree rides under Fagane.',
              'Now, the seventh track. FIND(Ambavane) = Fagane — one hop, since Ambavane has pointed at Fagane since step 6 — and FIND(Fagane) = Fagane. The same root returns twice, and the union is REFUSED.',
              'Check the final partition. Root Fagane, with Ghodegoan, Hadshi and Ambavane under her and Bhorgiri and Cheladi under Ambavane — the six. Root Dhamane, with Ekveera — the pair.',
              'Hence the deepest call in the whole walk is two hops, paid by FIND(Bhorgiri) and FIND(Cheladi) after step 6 — up to Ambavane, on to Fagane. The next section prices that shallowness as luck, not law.',
            ],
            answer: 'Six merges and one refusal; roots Fagane (the six, with Ambavane’s subtree beneath her) and Dhamane (the pair); the deepest FIND is two hops — Bhorgiri’s and Cheladi’s after step 6.',
          },
          {
            q: 'The chain, and the compression that flattens it. (a) Walk the five merging tracks of the six-station component — Ambavane–Bhorgiri first, then the ring in order: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane — with the first root re-pointed at the second; name each new root. (b) How many hops does FIND(Ambavane) pay at the refusal, and why is the refused track still Ambavane–Fagane? (c) Run FIND(Ambavane) with path compression and give the parent array after. (d) What does the second call cost?',
            solution: [
              'Take the first write. Ambavane–Bhorgiri re-points the first root at the second: parent[Ambavane] = Bhorgiri, root Bhorgiri.',
              'So, the ring follows. Ambavane–Cheladi puts Bhorgiri under Cheladi (root Cheladi). Cheladi–Hadshi puts Cheladi under Hadshi (root Hadshi). Hadshi–Ghodegoan puts Hadshi under Ghodegoan (root Ghodegoan). Ghodegoan–Fagane puts Ghodegoan under Fagane — root Fagane. The chain now runs Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane.',
              'Now, the refusal. FIND(Ambavane) climbs all five hops to Fagane, while FIND(Fagane) returns Fagane — same root, refused. The closing track is still the refused one because it is read last, after the other four ring tracks have already connected its two ends.',
              'Check the compression. The walked path is re-pointed at the root: parent[Ambavane] = parent[Bhorgiri] = parent[Cheladi] = parent[Hadshi] = parent[Ghodegoan] = Fagane, and parent[Fagane] = Fagane still.',
              'Hence the second call. FIND(Ambavane) walks one hop — the chain paid five once, and the payment itself flattened it into a star.',
            ],
            answer: 'Roots in order: Bhorgiri, Cheladi, Hadshi, Ghodegoan, Fagane — a five-hop chain; the refusal pays FIND(Ambavane) at five hops; compression re-points all five visited stations at Fagane, and the second find costs one hop.',
            figures: [
              {
                caption:
                  'Path compression on one concrete find. Above: the chain the counter-discipline builds — Ambavane → Bhorgiri → Cheladi → Hadshi → Ghodegoan → Fagane — with the FIND(Ambavane) walk numbered hop by hop, five to the root. Below: the same five stations after the compressed find. Every one is re-pointed directly at Fagane. The next find costs one hop. The root is unmoved, and the verdicts are unchanged.',
                svg: ds84PathCompressionSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The before-and-after registers, re-walked. Lesson 8.1’s ledger walked all eleven tracks in the engine’s pinned order: 7 merges, 4 refusals, one component. (a) Name 8.1’s four refused tracks. (b) Which of them does the flood sever, and which two become load-bearing merges in the survivor walk? (c) Verify the forest count on both sides. (d) Why is redundancy relative to the register?',
            solution: [
              'Take 8.1’s refused column as pinned: Dhamane–Ekveera (step 5), Hadshi–Cheladi (step 9), Ambavane–Fagane (step 10) and Dhamane–Ghodegoan (step 11). Four refusals on the full register.',
              'So, set the flood beside it. The severed four are Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan. Of the refusals, only Dhamane–Ghodegoan is severed — a spare part, whose loss alone cost nothing. Dhamane–Ekveera and Cheladi–Hadshi survive and MERGE in the survivor walk. Ambavane–Fagane survives and stays refused.',
              'Now, the forest counts. Before the flood, 8 stations end at 1 component: merges = 8 − 1 = 7, refusals = 11 − 7 = 4 — exactly 8.1’s ledger. After the flood, 8 stations end at 2 components: merges = 8 − 2 = 6, refusals = 7 − 6 = 1 — exactly the survivor ledger.',
              'Check the tree law per component. The six spend 6 − 1 = 5 merges; the pair spends 2 − 1 = 1; and 5 + 1 = 6. Each component’s merge-set is a spanning tree inside it — chapter 5’s law returning, one island at a time.',
              'Hence the relativity. A refusal prices a track only against its current neighbours. Dhamane–Ekveera was a spare while Bhorgiri–Dhamane and Cheladi–Ekveera stood — and the flood’s removal re-priced it from spare to spine.',
            ],
            answer: '8.1’s refusals: Dhamane–Ekveera, Cheladi–Hadshi, Ambavane–Fagane, Dhamane–Ghodegoan; the flood severs Dhamane–Ghodegoan among them, re-prices Dhamane–Ekveera and Cheladi–Hadshi into merges, and keeps Ambavane–Fagane refused; 7 + 4 before, 6 + 1 after — the forest count holds on both sides.',
            figures: [
              {
                caption:
                  'The component census after the flood. The East pair card: Dhamane the root, Ekveera under him, their single surviving bond — 2 stations over 1 merge. Beside it, the West+North six card: root Fagane, 6 stations over 6 tracks, 5 merges. And the parcels ledger beneath: five origins ride through; Dhamane and Ekveera are cut off.',
                svg: ds84ComponentCensusSvg(),
              },
            ],
          },
          {
            q: 'The rank discipline and the honest bound. (a) Run union by rank over the survivor walk and give the rank ledger. (b) Why can rank never exceed 3 on this network, and why does this walk stop at 2? (c) State the total cost of m operations with both crafts on, name the function honestly, and say why the proof is not ours to give. (d) What does the Kruskal doorstep cross-reference, and what part of it is this lesson’s own walk?',
            solution: [
              'Take the six merges with every rank at 0. Steps 1, 3 and 4 (Ambavane–Bhorgiri, Dhamane–Ekveera, Fagane–Ghodegoan) each join two rank-0 roots. Ties break toward the first end’s root, and each winner climbs to rank 1.',
              'So, the one-sided steps. Ambavane–Cheladi seats rank-0 Cheladi under rank-1 Ambavane; Ghodegoan–Hadshi seats rank-0 Hadshi under rank-1 Fagane — no climbs. Then Hadshi–Cheladi, the walk’s only meeting of two rank-1 trees: Fagane absorbs Ambavane and climbs to rank 2.',
              'Now, the ceiling. Rank climbs only on equal-rank merges, which at least double the winner’s station count — a rank-r tree holds at least $2^{r}$ stations. So on 8 stations rank cannot exceed 3 ($2^{3} = 8$; $2^{4} = 16$ is beyond the register). This walk stops at 2 because only one rank-2 tree ever forms, and the pair’s rank-1 tree never meets it: no surviving track joins them.',
              'Check the bound statement. m FIND and UNION operations over n stations cost $\\Theta(m \\cdot \\alpha(n))$ amortized, with $\\alpha$ the inverse Ackermann function — at most 4 for every n up to $2^{65536}$, beyond addressable memory: effectively constant, and honestly never $O(1)$. The proof is a deep amortized analysis the Algorithms shelf owns; this book cross-references it rather than duplicating it.',
              'Hence the doorstep. Kruskal’s minimum-spanning-tree ride sorts the tracks by weight and feeds them to a union-find. The merging unions build the tree; every refusal dodges a cycle. This lesson’s survivor walk is exactly that inner loop — run on the flood’s register, with the weights left unnamed.',
            ],
            answer: 'Rank ledger: three climbs to 1 at steps 1, 3 and 4, one climb to 2 at step 6 — final ranks Fagane 2 and Dhamane 1; ceiling 3 because a rank-r tree holds at least $2^{r}$ stations and $2^{3} = 8$; total cost $\\Theta(m \\cdot \\alpha(n))$ amortized, $\\alpha$ at most 4 for any addressable n; Kruskal cross-referenced — our walk is its inner loop.',
          },
        ],
      },
    ],
  },
]


const lesson84: Lesson = {
  id: 'ds-disjoint-sets-union-find',
  number: '8.4',
  title: 'Disjoint Sets: Union-Find',
  concepts: [
          'THE FLOOD: 4 cross-zone tracks severed, 7 survive — the connectivity question named',
          'THE UNION-FIND: FIND and UNION — each station starts its own component',
          'THE CONNECTIVITY WITNESS: 6 merging unions and 1 REFUSED — the ring’s closing track',
          'THE COMPONENT CENSUS: the East pair isolated, the six-station West+North one',
          'The craft: path compression and union by rank — the inverse-Ackermann bound named honestly; the Kruskal doorstep',
  ],
  objectives: [
          'Name the flood’s four severed tracks and the seven survivors',
          'Walk the union ledger: six merges and one refusal named',
          'Read the after-state: two components, the East pair isolated',
          'Walk a FIND with path compression on a concrete chain',
          'Name the Kruskal doorstep: the union-find is the MST engine — cross-referenced',
  ],
  prerequisites: ['ds-traversals-structure-discipline'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks84a,
    ...blocks84b,
    ...blocks84c,
  ],
}
/* Seat 8.R — “Unit 8 Completion Review”. Part A: the FOUR builders this
   review owns — ds8RConceptMapSvg() (the four stations and the three named
   edges, drawn as the valley’s own four-station line: the idea → the
   representation → the walk → the connectivity question, with chapter 5’s
   search tree standing at the door as the inherited law that the graph
   drops, and one exit arrow to chapter 9’s synthesis), ds8RCostTableSvg()
   (the eleven-structure cost table — every structure the book has priced,
   from chapter 2’s array to this unit’s graph, called by part C),
   ds8RWalkDrillSvg() and ds8RUnionDrillSvg() (the two fresh drill plates,
   called by part C’s exercises; the word-check and the book assembly
   concatenate the three parts into one lesson, so the hoisted builders are
   in scope there) — plus the FIRST third of the lesson: the unit recited
   (4 + 1 = 5 — the connectivity unit; the world: the maintenance map and
   the flood; the census table; the glossary) and THE CONCEPT MAP (the
   figure, the three edges read one by one, the ride across them). */

/* ------------------------------------------------------------------ */
/* THE CONCEPT MAP — chapter 5’s search tree stands at the door as the   */
/* inherited law (the entry edge: the tree law n − 1 — 11 edges on 12   */
/* nodes — dropped, cycles allowed, 11 edges on 8 stations). Inside the  */
/* dashed unit boundary, FOUR stations read down the line like a valley  */
/* railway: the idea (8.1’s network — the map IS the drawing, the       */
/* handshake 22 = 2 × 11, the ring of five), the representation (8.2’s  */
/* matrix against list — 64 cells, 22 non-zero, 42 zero, the list’s 22  */
/* entries), the walk (8.3’s BFS queue against DFS stack — the          */
/* frontier levels 1 / 3 / 4, both O(V + E)) and the connectivity       */
/* question (8.4’s union-find — 6 merging unions, 1 refused, 2           */
/* components, the craft α(n)). Three named edges join them: the map    */
/* stored, the map walked, the component answered. One exit arrow       */
/* leaves for chapter 9 — the synthesis.                                */
/* ------------------------------------------------------------------ */
function ds8RConceptMapSvg(): string {
  const W = 860
  const H = 848

  const head = (x2: number, y2: number, dx: number, dy: number, col: string): string => {
    const len = Math.sqrt(dx * dx + dy * dy)
    const ux = dx / len
    const uy = dy / len
    const bx = x2 - ux * 10
    const by = y2 - uy * 10
    const w = 4
    return (
      '<polygon points="' + x2 + ',' + y2 + ' ' + (bx - uy * w).toFixed(1) + ',' + (by + ux * w).toFixed(1) + ' ' + (bx + uy * w).toFixed(1) + ',' + (by - ux * w).toFixed(1) + '" fill="' + col + '"/>'
    )
  }
  const arrow = (x1: number, y1: number, x2: number, y2: number, col: string, wd: number): string =>
    '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + wd + '"/>' + head(x2, y2, x2 - x1, y2 - y1, col)

  const station = (top: number, col: string, line1: string, line2: string, line3: string, line4: string): string =>
    '<rect x="140" y="' + top + '" width="320" height="78" rx="9" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.6"/>' +
    '<text x="300" y="' + (top + 19) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + col + '">' + line1 + '</text>' +
    '<text x="300" y="' + (top + 38) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + line2 + '</text>' +
    '<text x="300" y="' + (top + 56) + '" text-anchor="middle" font-size="12" fill="#334155">' + line3 + '</text>' +
    '<text x="300" y="' + (top + 72) + '" text-anchor="middle" font-size="12" fill="#64748b">' + line4 + '</text>'

  const stations =
    station(170, '#2563eb', '8.1 — the idea', 'the network: the map IS the drawing', '8 stations · 11 tracks · 22 = 2 × 11', 'the ring of five — the cycle the tree forbids') +
    station(330, '#7c3aed', '8.2 — the representation', 'the matrix against the list', '64 cells · 22 non-zero · 42 zero', 'the list’s 22 entries riding the tracks') +
    station(490, '#d97706', '8.3 — the walk', 'BFS’s queue against DFS’s stack', 'the frontier levels 1 / 3 / 4', 'both O(V + E) — every station, every track, once') +
    station(650, '#059669', '8.4 — the connectivity question', 'the union-find: FIND and UNION', 'the flood: 6 merging unions · 1 refused', 'the after-state: 2 components · the craft α(n)')

  const edges =
    arrow(300, 252, 300, 326, '#7c3aed', 1.6) +
    arrow(300, 412, 300, 486, '#d97706', 1.6) +
    arrow(300, 572, 300, 646, '#059669', 1.6)

  const labels =
    '<text x="316" y="272" font-size="12" font-weight="700" fill="#7c3aed">the map stored</text>' +
    '<text x="316" y="290" font-size="12" fill="#64748b">the drawing becomes data — 64 cells against 22 entries</text>' +
    '<text x="316" y="432" font-size="12" font-weight="700" fill="#d97706">the map walked</text>' +
    '<text x="316" y="450" font-size="12" fill="#64748b">the queue’s levels against the stack’s depth — O(V + E)</text>' +
    '<text x="316" y="592" font-size="12" font-weight="700" fill="#059669">the component answered</text>' +
    '<text x="316" y="610" font-size="12" fill="#64748b">the flood answered without a walk — 6 merges, 1 refusal</text>'

  const entry =
    '<rect x="220" y="56" width="420" height="68" rx="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/>' +
    '<text x="430" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">chapter 5 — the search tree (the inherited law)</text>' +
    '<text x="430" y="97" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">the tree law n − 1: 11 edges on 12 nodes, one parent each</text>' +
    '<text x="430" y="115" text-anchor="middle" font-size="12" fill="#334155">the first branching structure — order without cycles</text>'

  const entryArrow = arrow(430, 126, 350, 166, '#334155', 1.6)

  const entryLabel =
    '<text x="470" y="140" font-size="12" font-weight="700" fill="#334155">the law dropped</text>' +
    '<text x="470" y="158" font-size="12" fill="#64748b">cycles allowed — 11 edges on 8 stations</text>'

  const boundary =
    '<rect x="90" y="146" width="680" height="596" rx="12" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="7 5"/>' +
    '<text x="100" y="730" font-size="12" font-weight="700" fill="#64748b">UNIT 8 — GRAPHS AND SETS</text>'

  const exit =
    arrow(300, 730, 300, 756, '#1e293b', 1.5) +
    '<text x="316" y="752" font-size="12" fill="#64748b">the next doorstep — the synthesis folds the whole book</text>' +
    '<rect x="100" y="760" width="460" height="62" rx="9" fill="#1e293b" stroke="#1e293b" stroke-width="1.6"/>' +
    '<text x="330" y="782" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">chapter 9 — the synthesis</text>' +
    '<text x="330" y="800" text-anchor="middle" font-size="12" fill="#ffffff">every structure on one plate · the craft census at book scale</text>' +
    '<text x="330" y="816" text-anchor="middle" font-size="12" fill="#ffffff">the doorstep to Algorithms — the families that ride these structures</text>'

  const title =
    '<text x="16" y="22" font-size="14" font-weight="700" fill="#1e293b">The unit’s concept map — four stations, three named edges</text>' +
    '<text x="16" y="42" font-size="12" fill="#64748b">One network in four moves — an idea, a storage, a walk, an answer: the line the unit rides.</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The unit 8 concept map drawn as a four-station railway line: chapter 5’s search tree stands at the door as the inherited law — the tree law n minus 1, 11 edges on 12 nodes, every node one parent — feeding the first station through the entry edge labelled the law dropped, cycles allowed, 11 edges on 8 stations. Inside the dashed unit boundary four stations read down the line: the idea, the network with the map as the drawing, 8 stations, 11 tracks, the handshake 22 which is 2 times 11, and the ring of five, the cycle the tree forbids; the representation, the matrix against the list, 64 cells, 22 non-zero, 42 zero, the list’s 22 entries riding the tracks; the walk, BFS’s queue against DFS’s stack, the frontier levels 1, 3 and 4, both walks O of V plus E, every station and every track touched once; and the connectivity question, the union-find with FIND and UNION, the flood’s 6 merging unions and 1 refused, the after-state 2 components, the craft α of n. Three named edges join the stations: the map stored, the drawing becomes data, 64 cells against 22 entries; the map walked, the queue’s levels against the stack’s depth at O of V plus E; and the component answered, the flood answered without a walk, 6 merges and 1 refusal. One exit arrow leaves the line for chapter 9, the synthesis, where every structure sits on one plate, the craft census runs at book scale, and the doorstep to Algorithms waits." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    title +
    entry +
    entryArrow +
    entryLabel +
    boundary +
    edges +
    labels +
    stations +
    exit +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE COST TABLE — the structure map with costs: ELEVEN rows, every    */
/* structure the book has priced, from chapter 2’s array to this       */
/* unit’s graph. Columns: the structure (with its home), its            */
/* find-or-peek price, its insert-or-build price, and the one-line      */
/* law behind the prices. A coloured tab marks the family: blue for    */
/* the linear chapters, emerald for the stack-and-queue family and     */
/* the heap that pays its debt, violet for the tree seats of unit 5,   */
/* amber for the disk family. The graph row is stroked in emerald —    */
/* the unit’s own row, the network priced on adjacency.                */
/* ------------------------------------------------------------------ */
function ds8RCostTableSvg(): string {
  const W = 1000
  const H = 780

  const rows: { name: string; tag: string; col: string; find1: string; find2: string; ins: string; law1: string; law2: string }[] = [
    { name: 'the array', tag: 'chapter 2’s coach', col: '#2563eb', find1: 'search O(log n) sorted —', find2: '4 probes at 15', ins: 'O(n) — the mid-coach ripple', law1: 'the computed address: contiguity', law2: 'is the gift and the price' },
    { name: 'the linked list', tag: 'chapter 3’s rake', col: '#2563eb', find1: 'search O(n) — walk', find2: 'the couplings', ins: 'O(1) at a known node — 2 writes', law1: 'the insert the array cannot', law2: 'afford; the walk it cannot dodge' },
    { name: 'the stack', tag: 'chapter 4 · one open end', col: '#059669', find1: 'peek O(1) at the one end —', find2: 'not a searching structure', ins: 'push O(1)', law1: 'one open end: the discipline is', law2: 'the speed — and DFS rides it' },
    { name: 'the queue ring', tag: 'chapter 4 · two doors', col: '#059669', find1: 'dequeue O(1) — and 4.2’s waitlist', find2: 'served by the O(n) scan — paid', ins: 'enqueue O(1)', law1: 'two doors and a ring of reused', law2: 'cells — BFS’s frontier rides it' },
    { name: 'the BST', tag: 'lesson 5.3’s desk', col: '#7c3aed', find1: 'search O(h) — 4 balanced,', find2: '11 on the spine', ins: 'O(h) — a failed search, 1 write', law1: 'the order law; the arrival order', law2: 'sets the height' },
    { name: 'the AVL', tag: 'lesson 5.4’s register', col: '#7c3aed', find1: 'search O(log n) — at most', find2: '5 hops at 15', ins: 'O(log n), plus O(1) repairs', law1: 'the balance band keeps the', law2: 'logarithm guaranteed' },
    { name: 'the threaded tree', tag: 'lesson 5.5’s threads', col: '#7c3aed', find1: 'the successor in one hop;', find2: 'inorder O(n), no stack', ins: 'the BST’s, threads re-aimed', law1: 'the 16 nulls become threads —', law2: 'the waste recycled into hops' },
    { name: 'the B-family', tag: 'lesson 5.6’s archive', col: '#d97706', find1: 'search: 3 node reads', find2: 'at 1,000,000 bookings', ins: 'one node read per level', law1: 'the fan-out flattens the tree —', law2: '100³ = 1,000,000 bookings' },
    { name: 'the heap', tag: 'unit 6 — the debt paid', col: '#059669', find1: 'peek O(1) — the root in one read;', find2: 'extract-max O(log n) — 2 swaps', ins: 'O(log n); build O(n) — 7 against 8', law1: 'the debt paid — the scan of 10', law2: 'against the heap’s 2 swaps' },
    { name: 'the hash', tag: 'unit 7 — the roster in one probe', col: '#2563eb', find1: 'find O(1) — one probe at α = 0.48,', find2: 'the bound 1/(1−α) ≈ 1.94 above it', ins: 'O(1) amortized — 15 re-seats, once', law1: 'no order, no extremes —', law2: 'membership is the whole promise' },
    { name: 'the graph — this unit', tag: 'the network: 8 stations · 11 tracks', col: '#059669', find1: 'edge test O(1) on the matrix —', find2: 'O(deg) on the list: 3 for Ambavane', ins: 'traversal O(V + E) on the list', law1: 'adjacency, not order — components', law2: 'answered by FIND in α(n)' },
  ]

  let body = ''
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i]
    const y = 102 + i * 60
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    const rowStroke = i === rows.length - 1 ? '#059669' : '#94a3b8'
    const rowWd = i === rows.length - 1 ? 1.6 : 1
    body +=
      '<rect x="20" y="' + y + '" width="960" height="52" rx="8" fill="' + fill + '" stroke="' + rowStroke + '" stroke-width="' + rowWd + '"/>' +
      '<rect x="20" y="' + y + '" width="7" height="52" rx="3" fill="' + r.col + '"/>' +
      '<text x="38" y="' + (y + 22) + '" font-size="13" font-weight="700" fill="#1e293b">' + r.name + '</text>' +
      '<text x="38" y="' + (y + 41) + '" font-size="12" fill="#64748b">' + r.tag + '</text>' +
      '<text x="262" y="' + (y + 22) + '" font-size="12" fill="#1e293b">' + r.find1 + '</text>' +
      '<text x="262" y="' + (y + 41) + '" font-size="12" fill="#1e293b">' + r.find2 + '</text>' +
      '<text x="520" y="' + (y + 31) + '" font-size="12" fill="#1e293b">' + r.ins + '</text>' +
      '<text x="744" y="' + (y + 22) + '" font-size="12" font-weight="700" fill="#334155">' + r.law1 + '</text>' +
      '<text x="744" y="' + (y + 41) + '" font-size="12" fill="#334155">' + r.law2 + '</text>'
  }

  const headers =
    '<text x="38" y="88" font-size="12.5" font-weight="700" fill="#334155">STRUCTURE</text>' +
    '<text x="262" y="88" font-size="12.5" font-weight="700" fill="#334155">FIND · PEEK</text>' +
    '<text x="520" y="88" font-size="12.5" font-weight="700" fill="#334155">INSERT · BUILD</text>' +
    '<text x="744" y="88" font-size="12.5" font-weight="700" fill="#334155">THE HONEST LAW</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The cost table: eleven structure rows priced on find or peek, insert or build, and the law behind each price. The array: search O of log n on the sorted roster, 4 probes at 15, insert O of n, the mid-coach ripple. The linked list: search O of n walking the couplings, insert O of 1 at a known node, 2 writes. The stack: peek O of 1 at the one open end — and DFS’s depth rides it. The queue ring: dequeue O of 1, and 4.2’s waitlist served by the O of n scan, its debt paid — and BFS’s frontier rides it. The BST: search O of h, 4 balanced and 11 on the spine. The AVL: search O of log n, at most 5 hops at 15. The threaded tree: the successor in one hop, inorder O of n with no stack. The B-family: 3 node reads at 1,000,000 bookings, the fan-out flattening the tree. The heap: peek O of 1, the root in one read; extract-max O of log n, 2 swaps; insert O of log n; build O of n, 7 swaps against the naive 8. The hash: find O of 1, one probe at α 0.48 with the bound 1.94 above it; insert O of 1 amortized, 15 re-seats once; no order and no extremes — membership is the whole promise. And the graph, this unit’s row, stroked in emerald: the edge test O of 1 on the matrix against O of degree on the list, 3 entries for Ambavane; traversal O of V plus E on the list; adjacency, not order — components answered by FIND in α of n." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The cost table — every structure the book has priced</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Eleven rows, one honest ledger — and at the foot, in emerald, the unit’s own row: the network, adjacency-priced.</text>' +
    headers +
    body +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH WALK DRILL PLATE (solution figure) — the maintenance       */
/* map’s two traversal orders ledgered for recital. Above: the BFS      */
/* walk, the queue’s discipline from Ambavane — eight cells in visit    */
/* order (Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera,        */
/* Hadshi, Ghodegoan), each with its blue visit badge and its amber     */
/* level chip: level 0 for Ambavane, level 1 for Bhorgiri, Cheladi      */
/* and Fagane, level 2 for the other four. Below: the DFS walk, the     */
/* stack’s discipline — Ambavane, Bhorgiri, Dhamane, Ekveera,           */
/* Cheladi, Hadshi, Ghodegoan, Fagane, each with its violet badge      */
/* and its recursion-depth chip (depth 1 through depth 8: one dive,     */
/* then seven back-outs). The level census strip recites the           */
/* frontier 1 / 3 / 4; the drill strip states the register’s form.     */
/* ------------------------------------------------------------------ */
function ds8RWalkDrillSvg(): string {
  const W = 1000
  const H = 480

  const bfs: string[] = ['Ambavane', 'Bhorgiri', 'Cheladi', 'Fagane', 'Dhamane', 'Ekveera', 'Hadshi', 'Ghodegoan']
  const lvls: string[] = ['level 0', 'level 1', 'level 1', 'level 1', 'level 2', 'level 2', 'level 2', 'level 2']
  const dfs: string[] = ['Ambavane', 'Bhorgiri', 'Dhamane', 'Ekveera', 'Cheladi', 'Hadshi', 'Ghodegoan', 'Fagane']
  const depth: string[] = ['depth 1', 'depth 2', 'depth 3', 'depth 4', 'depth 5', 'depth 6', 'depth 7', 'depth 8']

  const badge = (cx: number, cy: number, n: number, col: string): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="' + col + '" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  const cell = (x: number, y: number, name: string): string =>
    '<rect x="' + x + '" y="' + y + '" width="108" height="44" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="' + (x + 54) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">' + name + '</text>'

  const chip = (x: number, y: number, label: string, col: string): string => {
    const w = 16 + label.length * 6.2
    return (
      '<rect x="' + (x + 54 - w / 2).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="18" rx="9" fill="' + col + '"/>' +
      '<text x="' + (x + 54) + '" y="' + (y + 13) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">' + label + '</text>'
    )
  }

  let bfsRow = ''
  for (let i = 0; i < 8; i++) {
    const x = 26 + i * 120
    bfsRow += badge(x + 54, 108, i + 1, '#2563eb') + cell(x, 122, bfs[i]) + chip(x, 172, lvls[i], '#d97706')
  }

  let dfsRow = ''
  for (let i = 0; i < 8; i++) {
    const x = 26 + i * 120
    dfsRow += badge(x + 54, 248, i + 1, '#7c3aed') + cell(x, 262, dfs[i]) + chip(x, 312, depth[i], '#7c3aed')
  }

  const levelStrip =
    '<rect x="20" y="344" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="366" font-size="12.5" font-weight="700" fill="#1e293b">THE LEVEL CENSUS — level 0: Ambavane · level 1: Bhorgiri, Cheladi, Fagane · level 2: Dhamane, Ekveera, Ghodegoan, Hadshi</text>' +
    '<text x="36" y="386" font-size="12" fill="#334155">the frontier census 1 / 3 / 4 — the whole network within two hops of Ambavane; the queue’s order IS the level census</text>'

  const drillStrip =
    '<rect x="20" y="412" width="960" height="52" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="434" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover a row, recite the order from Ambavane, then check</text>' +
    '<text x="36" y="452" font-size="12" fill="#334155">both walks visit all 8 stations — the same reachability, two disciplines, both O(V + E)</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh walk drill plate: the maintenance map’s two traversal orders ledgered for recital. Above, the BFS walk, the queue’s discipline from Ambavane: eight cells in visit order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi and Ghodegoan, each with its visit badge one to eight and its level chip — level zero for Ambavane, level one for Bhorgiri, Cheladi and Fagane, level two for Dhamane, Ekveera, Hadshi and Ghodegoan. Below, the DFS walk, the stack’s discipline from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan and Fagane, each with its visit badge and its recursion-depth chip from depth one to depth eight — one dive through all eight stations, then seven back-outs. The level census strip: level zero Ambavane, level one Bhorgiri, Cheladi and Fagane, level two Dhamane, Ekveera, Ghodegoan and Hadshi — the frontier census one, three and four, the whole network within two hops. The drill strip: cover a row, recite the order from Ambavane, then check — both walks visit all eight stations, both O of V plus E." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh walk drill — both orders badged, the strips covered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover either row, recite the order and the census from the start station, then check — the register’s standing form.</text>' +
    '<text x="26" y="86" font-size="12.5" font-weight="700" fill="#1e293b">THE BFS WALK — the queue’s discipline, from Ambavane</text>' +
    bfsRow +
    '<text x="26" y="226" font-size="12.5" font-weight="700" fill="#1e293b">THE DFS WALK — the stack’s discipline, from Ambavane</text>' +
    dfsRow +
    levelStrip +
    drillStrip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE FRESH UNION DRILL PLATE (solution figure) — the flood’s seven   */
/* surviving tracks walked as a union-find ledger, ring-first. Seven    */
/* rows: the track, the FIND reading (two roots or one), the verdict    */
/* chip — MERGE with the component count falling, in emerald, or       */
/* REFUSED in red — and the set each merge builds. The ring’s four      */
/* tracks merge first (8 → 4, the ring’s five one set);                 */
/* Ambavane–Bhorgiri merges the west spur (4 → 3); Dhamane–Ekveera      */
/* merges the East pair (3 → 2); and Fagane–Ambavane, the ring’s       */
/* closing track, is REFUSED — one root, both ends already connected.   */
/* The after-state strip names the two components; the drill strip     */
/* states the register’s form.                                         */
/* ------------------------------------------------------------------ */
function ds8RUnionDrillSvg(): string {
  const W = 1000
  const H = 640

  const steps: { track: string; note: string; find: string; result: string; verdict: string; refused: boolean }[] = [
    { track: 'Ambavane – Cheladi', note: 'the ring’s first track', find: 'FIND(Ambavane) ≠ FIND(Cheladi)', result: '→ {Ambavane, Cheladi}', verdict: 'MERGE · 8 → 7', refused: false },
    { track: 'Cheladi – Hadshi', note: 'the ring’s second track', find: 'FIND(Cheladi) ≠ FIND(Hadshi)', result: '→ {Ambavane, Cheladi, Hadshi}', verdict: 'MERGE · 7 → 6', refused: false },
    { track: 'Hadshi – Ghodegoan', note: 'the ring’s third track', find: 'FIND(Hadshi) ≠ FIND(Ghodegoan)', result: '→ {Ambavane, Cheladi, Hadshi, Ghodegoan}', verdict: 'MERGE · 6 → 5', refused: false },
    { track: 'Ghodegoan – Fagane', note: 'the ring’s fourth track', find: 'FIND(Ghodegoan) ≠ FIND(Fagane)', result: '→ the ring’s five as one set', verdict: 'MERGE · 5 → 4', refused: false },
    { track: 'Ambavane – Bhorgiri', note: 'the west spur joins', find: 'FIND(Ambavane) ≠ FIND(Bhorgiri)', result: '→ the six-station West+North', verdict: 'MERGE · 4 → 3', refused: false },
    { track: 'Dhamane – Ekveera', note: 'the East pair joins', find: 'FIND(Dhamane) ≠ FIND(Ekveera)', result: '→ the East pair {Dhamane, Ekveera}', verdict: 'MERGE · 3 → 2', refused: false },
    { track: 'Fagane – Ambavane', note: 'the ring’s closing track', find: 'FIND(Fagane) = FIND(Ambavane)', result: '→ one root — the cycle’s redundancy', verdict: 'REFUSED · holds at 2', refused: true },
  ]

  const badge = (cx: number, cy: number, n: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + n + '</text>'

  let body = ''
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]
    const y = 90 + i * 54
    const fill = i % 2 === 0 ? 'none' : '#e2e8f0'
    const vcol = s.refused ? '#dc2626' : '#059669'
    const vw = Math.round(14 + s.verdict.length * 6.6)
    body +=
      '<rect x="20" y="' + y + '" width="960" height="46" rx="8" fill="' + fill + '" stroke="' + (s.refused ? '#dc2626' : '#94a3b8') + '" stroke-width="' + (s.refused ? 1.6 : 1) + '"/>' +
      badge(58, y + 23, i + 1) +
      '<text x="88" y="' + (y + 20) + '" font-size="12.5" font-weight="700" fill="#1e293b">' + s.track + '</text>' +
      '<text x="88" y="' + (y + 38) + '" font-size="12" fill="#64748b">' + s.note + '</text>' +
      '<text x="400" y="' + (y + 20) + '" font-size="12" fill="#334155">' + s.find + '</text>' +
      '<text x="400" y="' + (y + 38) + '" font-size="12" fill="#64748b">' + s.result + '</text>' +
      '<rect x="650" y="' + (y + 11) + '" width="' + vw + '" height="24" rx="12" fill="' + vcol + '"/>' +
      '<text x="' + (650 + Math.round(vw / 2)) + '" y="' + (y + 27) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + s.verdict + '</text>'
  }

  const headers =
    '<text x="88" y="78" font-size="12.5" font-weight="700" fill="#334155">THE SURVIVING TRACK</text>' +
    '<text x="400" y="78" font-size="12.5" font-weight="700" fill="#334155">THE FIND READING</text>' +
    '<text x="650" y="78" font-size="12.5" font-weight="700" fill="#334155">THE VERDICT</text>'

  const afterStrip =
    '<rect x="20" y="478" width="960" height="76" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="36" y="500" font-size="12.5" font-weight="700" fill="#1e293b">THE AFTER-STATE — two components</text>' +
    '<text x="36" y="520" font-size="12" fill="#334155">the East pair [Dhamane, Ekveera] isolated — every cross-zone track severed; only Dhamane–Ekveera survives inside the zone</text>' +
    '<text x="36" y="540" font-size="12" fill="#334155">the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — the parcels reach Ambavane</text>'

  const drillStrip =
    '<rect x="20" y="566" width="960" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>' +
    '<text x="36" y="588" font-size="12.5" font-weight="700" fill="#1e293b">THE REGISTER’S FORM — cover the verdict column, walk the ledger union by union, then check the count</text>' +
    '<text x="36" y="608" font-size="12" fill="#334155">the refused union is the refused cycle: the ring’s closing track finds both ends already connected</text>'

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The fresh union drill plate: the flood’s seven surviving tracks walked as a union-find ledger, ring-first. Step one, Ambavane to Cheladi, the ring’s first track: FIND reads two roots, MERGE, the component count falls from 8 to 7, the set Ambavane and Cheladi. Step two, Cheladi to Hadshi: MERGE, 7 to 6. Step three, Hadshi to Ghodegoan: MERGE, 6 to 5. Step four, Ghodegoan to Fagane: MERGE, 5 to 4 — the ring’s five stations now one set. Step five, Ambavane to Bhorgiri, the west spur: MERGE, 4 to 3 — the six-station West plus North. Step six, Dhamane to Ekveera: MERGE, 3 to 2 — the East pair. Step seven, Fagane to Ambavane, the ring’s closing track: FIND reads one root, both ends already connected — REFUSED, the count holds at 2, the cycle’s redundancy. The after-state strip: two components — the East pair Dhamane and Ekveera isolated, the six-station West plus North still one, the parcels reach Ambavane. The drill strip: cover the verdict column, walk the ledger union by union, then check the count." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The fresh union drill — the flood’s seven survivors, ledgered</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Cover the verdict column, walk the union-find union by union, then check — the refused ring track is the register’s trap.</text>' +
    headers +
    body +
    afterStrip +
    drillStrip +
    '</svg>'
  )
}

export const blocks8Ra: Block[] = [
  { kind: 'heading', text: 'The unit recited — the connectivity unit' },

  {
    kind: 'para',
    text: 'Unit 7’s completion review stood at a signed door. The sign read: chapter 8 will drop the tree’s law and keep the branches. This unit is the other side of that door. And it opens the book’s third act. Count the lessons with me. Four content seats plus this review make five. Lesson 8.1 gave the graph its idea and its vocabulary. Lesson 8.2 gave the map its two storages. Lesson 8.3 gave the network its two walks. Lesson 8.4 gave the flood its near-constant answer. And lesson 8.R — this review — makes you recite all four, until the witnesses answer before you think. Chapter 5 refined one structure six times. Chapter 7 compressed the array’s address into one probe. Chapter 8 is different. It builds the book’s first structure that is not a container at all: a set of stations joined by tracks. No key to hash. No order to keep. It is the connectivity unit — the connection unit — because connection is the only question this structure owns. And each seat exists for one reason: the seat before it left a connection question the drawing could not answer. Say the four seat numbers out loud — 8.1, 8.2, 8.3, 8.4 — before you read on.',
  },

  {
    kind: 'para',
    text: 'The world is the Amba Valley Railway’s monsoon maintenance map. One short paragraph can name its two events. Event one is the map. Eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi — joined by eleven tracks. Among them rides the ring of five, closing Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane. That ring is a cycle — the walk the tree forbids. Event two is the flood. The monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan. Seven tracks survive. And one question is left, a question the drawing cannot answer at a glance: can the parcels still reach Ambavane? Every witness this review re-runs rides one of those two events. And no number below is borrowed from any textbook. The valley computed them first. Keep the map and the flood in your pocket; every drill below rides one of them.',
  },

  {
    kind: 'para',
    text: 'Now recite the unit’s four receipts, and recite them exactly. A review that cannot name what it owes is only a summary. 8.1’s receipt is the census and the handshake. The degree census — Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sums to 22 = 2 × 11. Every track counted at both its ends. 8.2’s receipt is the storage arithmetic. The matrix’s 64 cells carry 22 non-zero and 42 zero, with the diagonal empty — against the list’s 22 entries riding the tracks. 8.3’s receipt is the two orders. Breadth-first from Ambavane visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops. Depth-first visits Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the same eight stations under the other discipline. Both walks O(V + E). 8.4’s receipt is the flood’s verdict. Over the seven surviving tracks, the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track. Two components are left: the East pair [Dhamane, Ekveera] and the six-station West+North. Four receipts, four seats, one network.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'graph', def: 'a set V of vertices joined by a set E of edges — stations joined by tracks. The maintenance map itself: 8 stations, 11 tracks, neither a key nor an order inside. Adjacency — who shares a track with whom — is the whole content' },
      { term: 'vertex', def: 'one station of the network — one of the map’s eight, from Ambavane to Hadshi' },
      { term: 'edge', def: 'a track joining two stations — undirected on this railway: the track is the same in both directions, so each of the eleven is counted at both its ends' },
      { term: 'degree', def: 'how many track-ends sit at one station — the census 3, 2, 3, 3, 3, 3, 3, 2 over the eight stations, summing to 22' },
      { term: 'adjacency', def: 'the direct neighbourhood — which stations share a track with which. It is the relation the whole chapter stores, walks and merges' },
      { term: 'path', def: 'a chain of tracks leading from one station to another — the parcels’ route is a path' },
      { term: 'cycle', def: 'a path that closes on itself, repeating no track — the ring Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, the walk the tree forbids' },
      { term: 'connected', def: 'every station can reach every other over the tracks — the map before the flood is one connected whole' },
      { term: 'component', def: 'a biggest-possible set of stations that can still reach each other — after the flood there are exactly two: the East pair and the six-station West+North' },
      { term: 'adjacency matrix', def: 'the V × V storage grid — one cell for every possible track. 64 cells on the map, 22 non-zero (the 2 × 11 symmetric pairs), 42 zero, the diagonal empty because no self-tracks exist. The edge test is one cell read' },
      { term: 'adjacency list', def: 'the per-station neighbourhood chain — one little chain of neighbours per station. 22 entries in all (2E), Ambavane’s [Bhorgiri, Cheladi, Fagane] first; the degree is the list’s length' },
      { term: 'breadth-first search', def: 'the queue’s walk — visit the near neighbours first, then the next ring outward, level by level. From Ambavane the frontier census is 1 / 3 / 4, the whole network within two hops' },
      { term: 'depth-first search', def: 'the stack’s walk — take the deepest unvisited offer first, and back out only when the track ends. Ch.5’s recursion at work on the graph' },
      { term: 'disjoint set (union-find)', def: 'the structure that answers “same component?” without walking. FIND names the component; UNION merges two. The flood’s verdict in six merges and one refusal' },
      { term: 'path compression', def: 'FIND’s craft — after the walk, every station on the path is re-pointed at the root, so the next FIND along the same lane rides one hop' },
      { term: 'union by rank', def: 'UNION’s craft — the shorter tree is hung under the taller’s root, so the forest stays shallow' },
      { term: 'inverse Ackermann α(n)', def: 'the amortized bound on FIND and UNION with both crafts — a function that grows so slowly it stays under 5 for any addressable n. Effectively constant; the proof is not needed here' },
      { term: 'handshake law', def: 'the degree census’s engine: Σ deg(v) = 2E — every track contributes two stubs, so the degrees must sum to twice the edge count. 22 = 2 × 11 on the map' },
    ],
  },

  {
    kind: 'table',
    caption: 'The unit census — four content seats and the review, each with its flagship witnesses and its one-line law. Every number comes back in this review’s witness section, re-walked hop by hop.',
    head: ['Seat', 'The seat’s name', 'Its flagship witnesses', 'Its one-line law'],
    rows: [
      ['8.1', 'The Graph Idea and Its Vocabulary', 'the 8-station/11-track census; the degree census summing 22 = 2 × 11; the ring of five; the tree law n − 1 against the graph’s 11 edges on 8 stations; the one-component verdict — 7 merging unions, 4 refused', 'the map IS the drawing, and the handshake Σ deg = 2E counts every track at both its ends'],
      ['8.2', 'Representations: Matrix versus List', 'the matrix census — 64 cells, 22 non-zero, 42 zero, the diagonal empty; the list’s 22 entries, Ambavane’s [Bhorgiri, Cheladi, Fagane] first; the space price 22 against 64; the two queries priced', 'the matrix buys the O(1) edge test with V² fixed cells; the list pays 2E and wins the sparse census'],
      ['8.3', 'Traversals as Structure Discipline', 'the BFS order with the frontier census 1 / 3 / 4; the DFS order — one dive, seven back-outs; the order honesty: both visit all 8, both O(V + E)', 'the queue’s frontier IS the level census; the stack’s walk IS the recursion — discipline, not bookkeeping'],
      ['8.4', 'Disjoint Sets: Union-Find', 'the flood’s 4 severed cross-zone tracks, 7 survivors; 6 merging unions and 1 refused — Ambavane–Fagane, the ring’s closing track; the 2-component after-state; the craft — path compression, union by rank, α(n)', 'FIND and UNION answer the connectivity question without a walk — near-constant, amortized'],
      ['8.R', 'Unit 8 Completion Review', 'every witness above, re-run as drills — plus the eleven-structure cost table and the chapter 9 doorstep', 'recite the numbers until they answer before you think; then stand on the synthesis doorstep'],
    ],
  },

  {
    kind: 'para',
    text: 'Read the table the way an auditor would. Go column by column. The seat names are the unit’s table of contents, word for word. The witnesses are concrete. Not “a graph of n vertices” — eight named stations, eleven named tracks, a degree census that sums to 22, a matrix whose 42 zeros are the honest price of 64 fixed cells, a walk ledger that names every dequeue, a flood that names every severed track. And every count was computed, not asserted, by the seat that owns it. Now read the law column as the unit’s spine, in five sentences. The map is the drawing, and the handshake counts every track twice. The matrix buys the one-read edge test with V² cells, while the list pays only for tracks that exist. The queue’s frontier is the level census, and the stack’s walk is the recursion. The union-find answers the component question without a walk. And this review exists for one job: to make the whole recitation answer before you think. Which row is yours to recite tonight? The one you got wrong.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why this unit opens the book’s third act',
    text: 'Count the acts first — the count is a clue. The book’s first act — chapters 1 through 4 — built the foundations: the complexity contract, the array, the linked list, the two disciplined ends. The second act — chapters 5 through 7 — gave the array’s successors three laws. Chapter 5 gave the search trees order. Chapter 6 gave the heap priority. Chapter 7 gave the hash address — the named key found in one probe. The third act opens here. Its structures are not containers at all. The graph keeps no key, no order and no cell array. It keeps a relation — adjacency, who-touches-whom — and every question it owns is a connection question. And who owns what? The Mathematics shelf’s Discrete Mathematics owns the graph theory — isomorphism, the theorems — cross-referenced, never duplicated. This book owns the engineering: the representations, the walks, the union-find’s craft. The Algorithms book owns the families that ride these structures — Kruskal’s spanning tree rides the union-find, Dijkstra’s shortest path rides the priority queue — named at the doorstep, never duplicated here. And the GATE CSE Section 4 register carries this unit’s four craft families as standing questions: the handshake arithmetic, the representation census, the order and level censuses, the after-state unions.',
  },

  {
    kind: 'example',
    title: 'Illustration 1. The unit census, read aloud',
    steps: [
      'Take 8.1 first: the network census — 8 stations, 11 tracks, the map IS the drawing. Then the handshake: the degree census Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 sums to $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 \\times 11$ — every track counted at both its ends. The ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — is the cycle the tree law n − 1 forbids. And the engine’s union-find over all 11 tracks confirms one component: 7 merging unions, 4 refused as redundant.',
      'So, 8.2 stores the map twice. The matrix: 64 cells, 22 non-zero (2 × 11 symmetric pairs), 42 zero, the diagonal empty — no self-tracks. The list: 22 entries in 8 chains, Ambavane’s [Bhorgiri, Cheladi, Fagane] first, riding ch.3’s pointer craft. And the space census: the list’s 22 entries against the matrix’s 64 cells on this sparse map.',
      'Now, 8.3 walks the stored map both ways. The queue’s discipline from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the frontier census 1 / 3 / 4, the whole network within two hops. The stack’s discipline: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive and seven back-outs. Both walks visit all 8. Both O(V + E).',
      'Check 8.4’s flood. The monsoon severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — 7 survivors. The union-find answers over them: 6 merging unions, the component count 8 → 2, and 1 REFUSED — Ambavane–Fagane, the ring’s closing track, both ends already connected.',
      'Hence the after-state and the answer in one breath. Two components: the East pair [Dhamane, Ekveera] isolated; the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one. The parcels reach Ambavane from every western station, but from neither eastern one. And the verdict is priced at the near-constant α(n).',
    ],
    answer: 'The unit’s receipts: the census 8 / 11 with the handshake 22 = 2 × 11 and the ring of five; the matrix 64 / 22 / 42 against the list’s 22 entries; the BFS order with levels 1 / 3 / 4 and the DFS order, both O(V + E); the flood’s 7 survivors, 6 merging unions and 1 refused ring track; the 2-component after-state — the East pair isolated, the West+North one.',
  },

  { kind: 'heading', text: 'The concept map — four stations, three named edges' },

  {
    kind: 'para',
    text: 'An honest review map is not a decoration. It is a check of which idea needs which. So fix the grammar before the drawing. A station is a concept. It is in the map for one reason: the station before it left a door open. An edge is that door. It is the precise, nameable reason the next concept had to exist — the question the previous structure could receive, but could not answer. This unit owns four stations — the idea (the network), the representation (the matrix against the list), the walk (BFS against DFS), the connectivity question (the union-find) — joined by three named edges. And no unit starts from nothing. So the map has an inherited door at its entry: chapter 5’s search tree, the tree law n − 1, feeds the first station through the door the graph opens by dropping that law. One exit arrow leaves the far end, for chapter 9’s synthesis. Learn the three named edges, and you can rebuild the whole chapter’s plot from an empty page. Now count with me: four stations inside, one door in, one arrow out.',
  },

  {
    kind: 'para',
    text: 'Name the three edges now, before any drawing. Each name is a sentence of chapter history. **The map stored** runs from the idea to the representation. The map exists as a drawing, but a program cannot walk ink. The network must become data. And the census that follows is the matrix’s 64 cells against the list’s 22 entries. **The map walked** runs from the representation to the traversal. Stored data answers no reachability question by just sitting there. The parcels inspector needs an order to visit. And the queue’s breadth and the stack’s depth are the two disciplines, both priced O(V + E) on the list. **The component answered** runs from the traversal to the union-find. Both walks prove reachability by walking. That is honest, but it pays the whole walk every time the monsoon changes the map. The flood’s question — “still connected?” — wants an answer that does not re-walk. And the union-find gives it: six merging unions, one refused, the verdict in near-constant craft. Three edges, three sentences, and the unit in one line: a network, stored, walked, answered. Say the three names once more: the map stored, the map walked, the component answered.',
  },

  {
    kind: 'figure',
    caption: 'The unit’s concept map, drawn as the valley’s own four-station line. Chapter 5’s search tree stands at the door as the inherited law — the tree law n − 1, 11 edges on 12 nodes, one parent each — feeding the idea station through the entry edge labelled the law dropped: cycles allowed, 11 edges on 8 stations. Inside the dashed unit boundary, four stations read down the line. The idea: the network — the map IS the drawing, 8 stations, 11 tracks, 22 = 2 × 11, the ring of five. The representation: the matrix against the list — 64 cells, 22 non-zero, 42 zero, the list’s 22 entries riding the tracks. The walk: BFS’s queue against DFS’s stack — the frontier levels 1 / 3 / 4, both O(V + E), every station every track once. And the connectivity question: the union-find — the flood’s 6 merging unions and 1 refused, the after-state 2 components, the craft α(n). Three named edges join the stations: the map stored (64 cells against 22 entries), the map walked (the queue’s levels against the stack’s depth, O(V + E)), and the component answered (the flood answered without a walk — 6 merges, 1 refusal). One exit arrow leaves for chapter 9, the synthesis: every structure on one plate, the craft census at book scale, the doorstep to Algorithms.',
    svg: ds8RConceptMapSvg(),
  },

  {
    kind: 'para',
    text: 'Now read the drawing edge by edge, with the numbers riding each one. The entry door is visible in the first station’s wording. The tree law n − 1 — 11 edges on 12 nodes, every node one parent — is the law the graph drops. And what the drop buys is visible in the same station: 11 edges on 8 stations, cycles allowed, the ring of five standing as the witness. The map stored is visible in the second station’s two readings: 64 cells with 22 non-zero and 42 zero, or 22 entries riding the tracks — the sparse census the list wins. The map walked is visible in the third station’s two disciplines: the frontier census 1 / 3 / 4 with the whole network within two hops, and the stack’s dive — both touching every station and every track once. The component answered is visible in the fourth station’s ledger: 6 merging unions, 1 refused — the ring’s closing track — and the after-state of 2 components, each query priced at α(n). And the exit is visible in the question the union-find leaves open: which structure answers which question, at what price, across the whole book? That is chapter 9’s synthesis, and its far door, the Algorithms families. One drawing, three edges — and every number on it true.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Do not read the unit as four unrelated tricks',
    text: 'The standing misreading of a four-seat unit is to file its seats as four separable tricks — “the vocabulary, the two adjacency storages, the two searches, the merge structure” — and then to reach for the right file by memory. The map refuses the filing cabinet. This is one network under four questions, and each station is meaningless without the one before it. A matrix you cannot trace to the map’s census is just a grid of cells. The 22 non-zero exist only because eleven tracks each write a symmetric pair. A walk order you cannot trace to the stored lists is just a list of names. The BFS order comes from processing the lists in queue order. The DFS order comes from following them recursively, in exactly the stored order. And a union-find you cannot trace to the flood is just a party trick. The six merges and the one refusal are the seven surviving tracks’ connectivity, nothing else. The register’s questions are built the other way round: given the drawing, produce the census, the order, the after-state — each answer traces back to the map. Drop a rung, and the ladder above it is decoration. One network, four questions: say it until it sounds true.',
  },

  {
    kind: 'table',
    caption: 'The edges of the concept map — the inherited entry, the unit’s own three named edges, and the exit. Each row carries the exact hand-off, and the number that rides it.',
    head: ['The edge', 'Runs', 'The exact hand-off', 'The number that rides it'],
    rows: [
      ['the law dropped — entry', 'ch.5 → the idea', 'the tree law n − 1 set aside: one parent replaced by any adjacency, cycles allowed', '11 edges on 8 stations against 7 allowed — the ring of five the standing witness'],
      ['the map stored', 'the idea → the representation', 'the drawing must become data: a cell for every possible track, or an entry for every existing one', 'the matrix 64 cells / 22 non-zero / 42 zero against the list’s 22 entries'],
      ['the map walked', 'the representation → the walk', 'which stations can the parcels reach, and in what order: the queue’s frontier against the stack’s dive', 'the frontier census 1 / 3 / 4 · both walks O(V + E)'],
      ['the component answered', 'the walk → the connectivity question', 'reachability proved by walking is re-paid every flood; the union-find answers “same component?” without one', '6 merging unions · 1 refused (Ambavane–Fagane, the ring’s closing track) · α(n)'],
      ['the exit — forward', 'the connectivity question → ch.9', 'every structure on one plate with its prices; the families that ride them named at the Algorithms door', 'the graph’s V + E against the earlier structures’ n — the fold the synthesis opens'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Ride the map — the hand-offs in numbers',
    steps: [
      'Take the entry first. The tree law n − 1 — a tree on 8 nodes carries exactly 7 edges, and 11 edges on 12 nodes in the seat’s own contrasting picture — is the law the graph drops. The drop buys 11 edges on 8 stations, cycles allowed. And the ring of five is the bought freedom, standing visible.',
      'So, cross the map stored. The drawing must become data, and the census prices both storages. The matrix reserves V² = 64 cells and fills 22 — the 2 × 11 symmetric pairs, 42 zero, the diagonal empty. The list pays 2E = 22 entries in 8 chains and wins the sparse census. And the queries split: the edge test is one cell read on the matrix; the degree is one list-length on the list.',
      'Now, cross the map walked. The stored lists are the walks’ fuel. The queue processes them FIFO, and the frontier census 1 / 3 / 4 falls out — level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 the other four. The stack follows them deepest-first, and the dive Ambavane → Bhorgiri → Dhamane → Ekveera → Cheladi → Hadshi → Ghodegoan → Fagane falls out. Both O(V + E): every station and every track once.',
      'Check the component answered. The flood severs the four cross-zone tracks. Over the 7 survivors the union-find runs 6 merging unions with 1 refusal — Ambavane–Fagane, the ring’s closing track, refused because both ends already sit in the West+North set. The answer is priced at α(n). No walk required.',
      'Hence the exit. The union-find’s refusal is the cycle met again — the freedom 8.1 bought, priced by 8.4. The question left at the door is the fold: which structure answers which question, at what price, across the whole book? Chapter 9’s synthesis, with the Algorithms families waiting past it.',
    ],
    answer: 'The ride in one line: the law dropped (11 edges on 8 stations, the ring) → the map stored (64 / 22 / 42 against 22 entries, the queries split) → the map walked (levels 1 / 3 / 4; the dive; O(V + E)) → the component answered (6 merges, 1 refused, 2 components, α(n)) → the exit (chapter 9’s synthesis, the Algorithms doorstep).',
  },
]

/* Seat 8.R — “Unit 8 Completion Review”. Part B: the MIDDLE third —
   THE WITNESSES RE-RUN, every content pin re-walked as a review drill:
   the 8-station/11-track census with the degree census and the handshake
   22 = 2E (the degree table, the formula, Illustration 3); the cycle
   ring of five against the tree law n − 1 (Illustration 4); the matrix
   64/22/42 with the empty diagonal (Illustration 5); the list’s 22
   entries, all eight chains recited (the list table, Illustration 6); the
   space price and the two queries priced (the choice table, the dense
   honesty callout); the BFS order from Ambavane with the frontier levels
   1/3/4 (the queue ledger, the BFS algorithm, Illustration 7); the DFS
   order — one dive, seven back-outs (the DFS algorithm, Illustration 8,
   the order honesty); the flood’s four severed cross-zone tracks and
   seven survivors (the flood census table); the union ledger — 6 merging
   unions and 1 REFUSED ring track (Illustration 9); and the 2-component
   after-state with the craft recited (Illustration 10, the Kruskal
   doorstep callout). */

export const blocks8Rb: Block[] = [
  { kind: 'heading', text: 'The witnesses re-run — every receipt walked again' },

  {
    kind: 'para',
    text: 'A review that merely lists its numbers would be a table of contents wearing a hat. So this section re-runs the unit’s witnesses the way the seats first ran them: hop by hop, union by union, census by census. Treat each witness as a drill. Cover the paragraph beneath its name with your hand. Recite what you believe the numbers were. Then check. The recital you get wrong is the seat to reopen tonight. The recital you get right costs thirty seconds. Every number below was first computed in a content seat of this chapter. Nothing new is derived here except by one honest step. And nothing is asserted that the seats did not walk. Ready? Cover the first witness with your hand.',
  },

  {
    kind: 'para',
    text: 'The witnesses are the unit’s receipts, in the accountant’s sense: proof that the connectivity answers were not merely stated, but executed against the railway’s own data. The census and the handshake prove the counting laws. The ring proves the freedom the graph bought over the tree. The matrix and the list prove the storage arithmetic, and the two queries prove its consequences. The two walk ledgers prove the disciplines. And the flood’s ledger proves the union-find’s verdict — six merges, one refusal, two components. Nine receipts, and the review walks them in dependency order. The census comes first, because every witness below counts what the census counted. Nine receipts — count them as they pass.',
  },

  {
    kind: 'para',
    text: '**Witness one — the census and the handshake.** The founding witness is the map itself, treated as data: eight vertices, eleven edges. The maintenance map IS the drawing — and the first seat’s move was to stop apologising for that. Count the track-ends at each station, and the degree census falls out: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2. Six stations of degree 3. Two of degree 2. And the two degree-2 stations make a neat contrast. Hadshi rides the ring yet keeps degree 2, because the ring merely passes through her. Bhorgiri hangs off the network’s west, a spur with exactly two tracks. The census is not decoration. It is the input to the handshake law — the chapter’s first formula and the register’s first family. Now cover the census and say it before you read the table.',
  },

  {
    kind: 'table',
    caption: 'The degree census, re-run — every station’s tracks named, every track-end counted once. The bottom line is the handshake: 22 = 2 × 11. Say each row before you check it.',
    head: ['Station', 'The tracks at its door', 'Degree'],
    rows: [
      ['Ambavane', 'to Bhorgiri, to Cheladi, to Fagane', '3'],
      ['Bhorgiri', 'to Ambavane, to Dhamane', '2'],
      ['Cheladi', 'to Ambavane, to Ekveera, to Hadshi', '3'],
      ['Dhamane', 'to Bhorgiri, to Ekveera, to Ghodegoan', '3'],
      ['Ekveera', 'to Cheladi, to Dhamane, to Fagane', '3'],
      ['Fagane', 'to Ambavane, to Ekveera, to Ghodegoan', '3'],
      ['Ghodegoan', 'to Dhamane, to Fagane, to Hadshi', '3'],
      ['Hadshi', 'to Cheladi, to Ghodegoan', '2'],
      ['the census', '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11', '22'],
    ],
  },

  {
    kind: 'formula',
    name: 'The handshake law',
    latex: '\\sum_{v \\in V} \\deg(v) = 2|E|',
    note: 'Every track has two ends, and the degree census counts each end once. So the degrees must sum to twice the edge count. On the map: 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11. And the corollary the register loves: the number of odd-degree stations is always even — here six, at degree 3.',
  },

  {
    kind: 'example',
    title: 'Illustration 3. The handshake, walked to the stub',
    steps: [
      'Take the census in order: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
      'So, sum it: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$ — no station skipped, no track-end dropped.',
      'Now, read the law’s right side: $2E = 2 \\times 11 = 22$ — and the two sides agree. Why? Every track contributes exactly two stubs, one at each end, and the census counts stubs.',
      'Check the corollary: the degree sum is even, and the number of odd-degree stations is even — here six at degree 3. So any census an examiner hands you with an odd sum is refusing itself.',
      'Hence the register’s fastest self-check: count the edges, double, compare — 11 tracks, 22 stubs, 22 degrees — and the handshake has audited the whole map in one line.',
    ],
    answer: '3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11 — the handshake, every track counted at both its ends; six odd-degree stations, an even count as the law demands.',
  },

  {
    kind: 'para',
    text: '**Witness two — the ring of five, and the dropped law.** The second witness is the cycle. Walk the ring with me: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane. Five tracks closing a loop, every station on the loop entered once and left once. Chapter 5’s tree could not contain this walk. The tree law n − 1 says a tree on 8 nodes carries exactly 7 edges. The moment an eighth edge arrives, a cycle closes. The map carries 11 edges — four beyond the law. And the graph’s whole freedom over the tree is those four cycles made visible. The ring of five is the one the chapter names. The same freedom returns at the unit’s far end as a refusal. A cycle means two paths between the same stations, and the union-find will refuse the second path as redundant. And the theory this witness touches — isomorphism, the cycle theorems — belongs to the Mathematics shelf’s Discrete Mathematics, cross-referenced there, never duplicated here. Five tracks, one loop — say the walk out loud once.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. The ring walked hop by hop',
    steps: [
      'Take the ring’s stations in walked order: Ambavane, Cheladi, Hadshi, Ghodegoan, Fagane — five stations, and the walk promises to return.',
      'So, walk the hops: Ambavane–Cheladi (hop 1), Cheladi–Hadshi (hop 2), Hadshi–Ghodegoan (hop 3), Ghodegoan–Fagane (hop 4), Fagane–Ambavane (hop 5 — the closing hop).',
      'Now, read what the walk proves: five distinct tracks, five distinct stations, every station entered exactly once and left exactly once — a closed walk with no repetition, which is the definition of a cycle.',
      'Check it against the tree law: a tree on 8 nodes carries n − 1 = 7 edges and forbids exactly this. The map carries 11, four beyond the law. Each edge beyond the tree’s 7 closes some cycle — and the ring of five is the one the chapter names.',
      'Hence the vocabulary the ring forces — path (the five hops), cycle (the closed five) — and the graph’s freedom over ch.5: one parent replaced by any adjacency; the same ring will be refused as redundant by 8.4’s union-find, the freedom meeting its price.',
    ],
    answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop, every station entered and left once. Against the tree law n − 1 = 7, the map’s 11 edges are four beyond — the ring the standing witness of the freedom.',
  },

  {
    kind: 'para',
    text: '**Witness three — the matrix census.** The third witness stores the map in its first storage: the 8 × 8 adjacency matrix. One cell for every ordered pair of stations — 64 cells in all. The census: 22 non-zero and 42 zero. The 22 is the handshake in storage. Each of the 11 tracks writes two cells, (u, v) and (v, u) — the symmetric pair — because the track belongs to both orderings. The 42 is the remainder: 64 − 22. And the 8 diagonal cells are empty by law, not by accident. No track joins a station to itself. No self-tracks on this railway. The fixed 64 is the price the matrix pays whatever the map holds — the space census the second seat ran, and the register’s standing arithmetic. Cover the census and recite: 64 cells, 22 non-zero, 42 zero.',
  },

  {
    kind: 'example',
    title: 'Illustration 5. The 22 non-zero cells, written twice each',
    steps: [
      'Take the grid: 8 stations index the rows and the columns — $8 \\times 8 = 64$ cells, each cell (u, v) asking “is there a track from u to v?”',
      'So, write one track: the Ambavane–Cheladi track sets cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — one track, two cells, the symmetric pair; the undirected map writes every track twice.',
      'Now, count the census: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero — the trackless cells the sparse map cannot avoid.',
      'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) sit empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
      'Hence the fixed bill: the matrix pays V² = 64 cells whatever the tracks hold — 42 of them trackless zeros here — which is the space price the list refuses to pay, and the register’s standing census: 64 cells, 22 non-zero, 42 zero.',
    ],
    answer: '64 cells; 22 non-zero — the 2 × 11 symmetric pairs; 42 zero; the diagonal empty. The matrix’s bill is fixed at V² = 64 whatever the tracks — the space price the sparse census names.',
  },

  {
    kind: 'para',
    text: '**Witness four — the list census.** The fourth witness is the second storage: the adjacency list. One chain of neighbours per station, riding chapter 3’s pointer craft — every entry a node, every head a station. The census is eight lists totalling 22 entries. And the total is the handshake a third time: every track appears in exactly two lists, once at each end. Read the lists in census order — Ambavane’s [Bhorgiri, Cheladi, Fagane], Bhorgiri’s [Ambavane, Dhamane], Cheladi’s [Ambavane, Ekveera, Hadshi], and the rest below. And notice what each list IS. The degree is the length. The neighbours are the entries. And the walk disciplines of 8.3 will process exactly these lists, in exactly this stored order. The storage is not neutral bookkeeping. The order inside each list decides the order inside each walk. Say the first three lists from memory before the table checks you.',
  },

  {
    kind: 'table',
    caption: 'The adjacency lists, re-run — the eight chains in census order. The bottom line is the handshake in storage: 22 entries = 2E. Read them down, then cover the column.',
    head: ['Station', 'Its adjacency list', 'Entries'],
    rows: [
      ['Ambavane', '[Bhorgiri, Cheladi, Fagane]', '3'],
      ['Bhorgiri', '[Ambavane, Dhamane]', '2'],
      ['Cheladi', '[Ambavane, Ekveera, Hadshi]', '3'],
      ['Dhamane', '[Bhorgiri, Ekveera, Ghodegoan]', '3'],
      ['Ekveera', '[Cheladi, Dhamane, Fagane]', '3'],
      ['Fagane', '[Ambavane, Ekveera, Ghodegoan]', '3'],
      ['Ghodegoan', '[Dhamane, Fagane, Hadshi]', '3'],
      ['Hadshi', '[Cheladi, Ghodegoan]', '2'],
      ['the total', '22 entries = 2E — every track in exactly two lists', '22'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 6. The list census, recited chain by chain',
    steps: [
      'Take the lists in census order: Ambavane’s [Bhorgiri, Cheladi, Fagane] — three entries; Bhorgiri’s [Ambavane, Dhamane] — two; Cheladi’s [Ambavane, Ekveera, Hadshi] — three.',
      'So, continue through the east and the south: Dhamane’s [Bhorgiri, Ekveera, Ghodegoan], Ekveera’s [Cheladi, Dhamane, Fagane], Fagane’s [Ambavane, Ekveera, Ghodegoan] — three each; Ghodegoan’s [Dhamane, Fagane, Hadshi] — three; Hadshi’s [Cheladi, Ghodegoan] — two.',
      'Now, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake a third time, now in storage: every track appears in exactly two lists, once at each end.',
      'Check what each list IS: the length is the degree — Ambavane’s 3 entries, degree 3, the O(1) degree query — and the entries are the neighbours the walks will process in exactly this stored order.',
      'Hence the storage’s honesty: the list pays only for tracks that exist — 22 entries plus 8 heads, V + 2E — and on this sparse map that beats the matrix’s fixed 64; the walk orders of 8.3 were already sleeping inside these lists.',
    ],
    answer: 'Eight lists totalling 22 entries = 2E — every track in exactly two lists. The length is the degree, the entries are the walks’ fuel; the space is V + 2E, the sparse winner.',
  },

  {
    kind: 'para',
    text: '**Witness five — the price and the two queries.** The fifth witness is the arithmetic the two storages force. First the space price. The matrix pays V² = 64 cells whatever the tracks — on this sparse map, 42 of them trackless zeros. The list pays V + 2E = 8 heads + 22 entries = 30 units, riding only the tracks that exist. So the list wins the sparse census: 22 entries against 64 cells. Now the two queries. The edge query — “is there a track Ambavane–Fagane?” — is one cell read on the matrix, O(1), but a walk down Ambavane’s three entries on the list, O(deg). The degree query is the mirror. The matrix must walk Ambavane’s whole row — 8 cells scanned for 3 hits, O(V) — while the list answers with its length the moment the head is in hand, O(1). The choice table is the honest summary: neither storage wins outright. The workload’s own questions pick the winner. Which query does your own work ask more often? That one picks your storage.',
  },

  {
    kind: 'table',
    caption: 'The choice table, re-run — the two storages priced on space, on the edge test, on the degree query. The workload’s questions pick the winner. Say the winner of each row before you check.',
    head: ['The question', 'The matrix', 'The list'],
    rows: [
      ['the space', 'V² = 64 cells — fixed, whatever the tracks', 'V + 2E = 8 heads + 22 entries = 30 units'],
      ['the edge test — is there a track Ambavane–Fagane?', 'one cell read — O(1)', 'walks the 3 entries — O(deg)'],
      ['the degree query — Ambavane’s degree?', 'a row walk: 8 cells scanned, 3 hits — O(V)', 'the length IS the degree — O(1)'],
      ['the sparse census', '42 trackless zeros of 64 — the waste', '22 entries riding the tracks — the list wins'],
      ['the dense counter-case', 'every pair tracked: 56 of 64 cells honest', '2E = 56 entries — the lead gone'],
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The dense honesty — the list’s win is a fact about this map, not a law about graphs',
    text: 'Play a what-if with me. Suppose every pair of the eight stations were tracked — 28 tracks, the dense network. Then the matrix’s 64 cells would carry 56 non-zero, with only the 8 diagonal cells idle. That is honest structure, not waste, because the reserved cell is the stored edge. The list on the same dense network would carry 2E = 56 entries plus its 8 heads, and it would lose the lead it owns here. So the rule the register quotes: sparse networks ride the list; dense networks can afford the matrix. And the maintenance map — 11 tracks on 28 possible pairs — is sparse. The list is its storage, and the traversals’ O(V + E) economy rides it. The two queries keep their split either way. The edge test stays one cell read on the matrix. The degree stays the list’s length. The choice table’s columns are about the workload, and only its space row is about the density.',
  },

  {
    kind: 'para',
    text: '**Witness six — the BFS ledger.** The sixth witness is the first walk: breadth-first search from Ambavane, the queue’s discipline — chapter 4’s ring at work on the graph. The visit order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. Now the frontier census. Level 0 holds Ambavane alone. Level 1 holds Bhorgiri, Cheladi and Fagane — the three entries of Ambavane’s list. Level 2 holds Dhamane, Ekveera, Ghodegoan and Hadshi. The whole network within two hops of Ambavane — the census 1 / 3 / 4. The ledger below re-walks the queue step by step. And the law it demonstrates is the deepest one in the seat: the FIFO queue does not merely record the walk. The frontier IS the level census — each level discovered exactly one hop beyond the last. Recite the census before the ledger walks it: 1, then 3, then 4.',
  },

  {
    kind: 'table',
    caption: 'The BFS queue ledger, re-run — every dequeue named, every discovery credited to the list that offered it. The visit order is the dequeue order. Cover the discoveries and re-walk the queue.',
    head: ['Step', 'The dequeue', 'The discoveries (from the list)', 'The level'],
    rows: [
      ['start', '—', 'Ambavane enqueued', 'level 0'],
      ['1', 'Ambavane', 'Bhorgiri, Cheladi, Fagane', 'level 1'],
      ['2', 'Bhorgiri', 'Dhamane', 'level 2'],
      ['3', 'Cheladi', 'Ekveera, Hadshi', 'level 2'],
      ['4', 'Fagane', 'Ghodegoan', 'level 2'],
      ['5', 'Dhamane', 'none left to find', '—'],
      ['6', 'Ekveera', 'none left to find', '—'],
      ['7', 'Hadshi', 'none left to find', '—'],
      ['8', 'Ghodegoan', 'none left to find', '—'],
    ],
  },

  {
    kind: 'algorithm',
    title: 'BFS — the queue’s discipline, from Ambavane',
    lines: [
      { code: 'BFS(G, s)                      — s = Ambavane, level 0', note: 'the frontier seed' },
      { code: '  mark s discovered; level[s] ← 0', note: 'the only level-0 station' },
      { code: '  ENQUEUE(Q, s)', note: 'ch.4’s ring begins its work' },
      { code: '  while Q is not empty:', note: 'the frontier drains, level by level' },
      { code: '    u ← DEQUEUE(Q)', note: 'the earliest discovered leaves first — FIFO' },
      { code: '    for each v in Adj[u]:', note: 'the adjacency list at work, in stored order' },
      { code: '      if v not discovered:', note: 'the census guards the double-visit' },
      { code: '        mark v discovered; level[v] ← level[u] + 1', note: 'the frontier IS the level census' },
      { code: '        ENQUEUE(Q, v)', note: 'the next level queues behind this one' },
    ],
    note: 'On the maintenance map from Ambavane, the ledger visits Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the frontier census 1 / 3 / 4, the whole network within two hops — at O(V + E): every station dequeued once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 7. The BFS walk, hop by hop',
    steps: [
      'Take the start: Ambavane is discovered and enqueued at level 0 — the queue holds [Ambavane], and the frontier census begins 1.',
      'So, dequeue Ambavane: her list [Bhorgiri, Cheladi, Fagane] offers three undiscovered stations — all three enqueue at level 1, the census reads 1 / 3, and the queue holds [Bhorgiri, Cheladi, Fagane].',
      'Now, dequeue the level-1 stations in order: Bhorgiri’s [Ambavane, Dhamane] finds Dhamane new — level 2. Cheladi’s [Ambavane, Ekveera, Hadshi] finds Ekveera and Hadshi new — level 2. Fagane’s [Ambavane, Ekveera, Ghodegoan] finds Ghodegoan new — level 2. And the census closes at 1 / 3 / 4.',
      'Check the draining dequeues: Dhamane, Ekveera, Hadshi and Ghodegoan each dequeue in FIFO order and find nothing new — every neighbour already discovered. So the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan.',
      'Hence the reading the register wants: the order is the queue’s discipline — ch.4’s ring at work — and the frontier IS the level census: level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops, at O(V + E).',
    ],
    answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — levels 0 / 1 / 2 with the frontier census 1 / 3 / 4, the whole network within two hops, at O(V + E).',
  },

  {
    kind: 'para',
    text: '**Witness seven — the DFS walk.** The seventh witness is the second walk: depth-first search from Ambavane, the stack’s discipline — ch.5’s recursion at work on the graph. The deepest unvisited offer is taken first. The back-out comes only when the track ends. The visit order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Read the order as one dive and seven back-outs. The dive follows the first unvisited offer at every station. Ambavane’s list offers Bhorgiri. Bhorgiri’s offers Dhamane. Dhamane’s offers Ekveera. Ekveera’s offers Cheladi. Cheladi’s offers Hadshi. Hadshi’s offers Ghodegoan. Ghodegoan’s offers Fagane. Eight stations deep before the first return. And the back-outs then run Fagane → Ghodegoan → Hadshi → Cheladi → Ekveera → Dhamane → Bhorgiri → Ambavane, with every remaining offer already visited. One network, one start, two disciplines: the queue rippled level by level; the stack dived. One dive, seven back-outs — count them with me.',
  },

  {
    kind: 'algorithm',
    title: 'DFS — the stack’s discipline, from Ambavane',
    lines: [
      { code: 'DFS(G, u)                      — from u = Ambavane', note: 'the recursive go' },
      { code: '  mark u visited', note: 'the census guards the loop' },
      { code: '  for each v in Adj[u]:', note: 'the stored order of the list rules' },
      { code: '    if v not visited:', note: 'the deepest unvisited offer first' },
      { code: '      DFS(G, v)', note: 'dive — return only when v’s whole reach is visited' },
      { code: '  return                        — the back-out', note: 'the stack unwinds one frame' },
    ],
    note: 'On the map from Ambavane: one dive through all eight stations — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — then seven back-outs. O(V + E): every station visited once, every track touched once.',
  },

  {
    kind: 'example',
    title: 'Illustration 8. The DFS walk, vertex by vertex',
    steps: [
      'Take the start: Ambavane visited; her list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
      'So, follow the dive: Bhorgiri visited; his [Ambavane, Dhamane] offers Dhamane — dive. Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera — dive. Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi — dive. Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi — dive. Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan — dive. Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — dive. Fagane visited.',
      'Now, count the dive: eight stations in one straight chain — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the recursion reaching depth 8 before its first return.',
      'Check the back-outs: Fagane’s remaining offers are visited, so return. Ghodegoan’s are visited, return. And so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers (Cheladi, Fagane) are visited too and the walk closes.',
      'Hence the discipline named: the stack’s — ch.5’s recursive go at work on the graph, the deepest unvisited offer first, the back-out only when the track ends — the same eight stations the queue found, found again in the other order, at the same O(V + E).',
    ],
    answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive to depth 8, then seven back-outs; the stack’s discipline, O(V + E).',
  },

  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The order honesty — two disciplines, one reachability',
    text: 'Set the two orders side by side. The honesty is structural, not coincidental. Both walks visit exactly the eight stations of Ambavane’s component — the same reachability — because both walks follow the same tracks and guard against the same double-visits. The difference is discipline, not coverage. BFS’s frontier IS the level census — the queue holds one level while it discovers the next. DFS’s walk IS the recursion — one deep chain with back-outs, and no level census at all. And the cost agrees: every station is visited once and every track is touched once on the list representation. So both walks are O(V + E) — 8 + 11 on this map. The register’s standing question exploits exactly this: given a drawn graph and a start, produce either order. And the producer must be the discipline, never memory.',
  },

  {
    kind: 'para',
    text: '**Witness eight — the flood and the unions.** The eighth witness is the event. The monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan. Seven tracks survive: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane), the west spur Ambavane–Bhorgiri, and the East’s own Dhamane–Ekveera. Over the seven survivors, the union-find answers the flood’s question. The ledger: six merging unions — the component count falls 8 → 7 → 6 → 5 → 4 → 3 → 2 — and one REFUSED: Ambavane–Fagane, the ring’s closing track. Its FIND reads the same root at both ends: both stations are already connected by the ring’s other four tracks. The refusal is the cycle refusing itself — the redundancy the graph’s freedom bought in 8.1, met by the structure that answers connectivity without walking. Six yeses and one no — that is the whole ledger.',
  },

  {
    kind: 'table',
    caption: 'The flood census, re-run — all eleven tracks named with their fate. Seven survive, four are severed, and every severed track is cross-zone. Say each fate before you check it.',
    head: ['The track', 'After the monsoon', 'The zone it served'],
    rows: [
      ['Ambavane–Bhorgiri', 'survives', 'inside the West+North'],
      ['Ambavane–Cheladi', 'survives — the ring', 'inside the West+North'],
      ['Ambavane–Fagane', 'survives — the ring’s closing track', 'inside the West+North'],
      ['Bhorgiri–Dhamane', 'SEVERED', 'cross-zone — the west spur east'],
      ['Cheladi–Ekveera', 'SEVERED', 'cross-zone'],
      ['Cheladi–Hadshi', 'survives — the ring', 'inside the West+North'],
      ['Dhamane–Ekveera', 'survives', 'inside the East'],
      ['Dhamane–Ghodegoan', 'SEVERED', 'cross-zone'],
      ['Ekveera–Fagane', 'SEVERED', 'cross-zone'],
      ['Ghodegoan–Fagane', 'survives — the ring', 'inside the West+North'],
      ['Ghodegoan–Hadshi', 'survives — the ring', 'inside the West+North'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 9. The union ledger, walked union by union',
    steps: [
      'Take the survivors in the ledger’s order: the ring’s four tracks first, then the west spur, then the East’s own track, then the ring’s closing track.',
      'So, walk the ring’s four: Ambavane–Cheladi merges (8 → 7, the set {Ambavane, Cheladi}); Cheladi–Hadshi merges (7 → 6); Hadshi–Ghodegoan merges (6 → 5); Ghodegoan–Fagane merges (5 → 4) — and after four merges the ring’s five stations sit in one set built from four tracks.',
      'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set (4 → 3) — the six-station West+North; Dhamane–Ekveera merges the East pair (3 → 2) — the count’s last fall.',
      'Check the refused offer: Fagane–Ambavane, the ring’s closing track. FIND(Fagane) and FIND(Ambavane) return the same root — both ends already connected by the ring’s other four tracks. So the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as redundant.',
      'Hence the ledger’s summary: 7 offers, 6 merging unions, 1 refused, the component count 8 → 2. And every FIND rode the compressed paths and every UNION hung the shorter tree under the taller — the craft that prices the whole ledger at α(n).',
    ],
    answer: 'The ledger: 8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — one root, the ring’s closing track. Six merges, one refusal, two components.',
  },

  {
    kind: 'para',
    text: '**Witness nine — the after-state.** The last witness is the answer. After the six merging unions, the map holds exactly two components. One is the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi. The other is the East pair: Dhamane with Ekveera. The West+North’s wholeness is arithmetic. Six stations held together by six surviving tracks — the ring’s five plus the spur. That is one more than a spanning tree’s 5. And the one more is the ring: the redundancy the union-find refused. The East’s isolation is arithmetic too. Every track that left the East zone is on the severed list. The zone’s only survivor, Dhamane–Ekveera, stays inside. So the parcels’ question — can they still reach Ambavane? — has a two-part answer, the one the drawing could not give at a glance. From every West+North station: yes. From Dhamane or Ekveera: no. And the answer cost no walk at all — six unions and one refusal, each priced in the near-constant craft. Two islands — say which one carries the parcels.',
  },

  {
    kind: 'example',
    title: 'Illustration 10. The after-state census, verified both ways',
    steps: [
      'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
      'So, verify the West+North from inside: six surviving tracks hold the six stations — the ring’s five plus Ambavane–Bhorgiri. And 6 tracks on 6 stations is one beyond the spanning tree’s 5: exactly one cycle, the ring; exactly one redundant track, the refused Fagane–Ambavane.',
      'Now, verify the East’s isolation from outside: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside. The East pair is an island.',
      'Check the parcels’ question against the two sets: from any West+North station the parcels still reach Ambavane — over the ring, over the spur. From Dhamane or Ekveera they do not. That is the answer the drawing could not give at a glance, given by FIND in α(n).',
      'Hence the census: 8 stations, 2 components, 6 + 2 — and the component count is the union ledger’s last line, 8 → 2, the flood’s whole story in one number.',
    ],
    answer: 'Two components: the six-station West+North (six tracks survive inside — the ring’s five plus the spur) and the East pair [Dhamane, Ekveera] (one track inside, all four exits severed). The parcels reach Ambavane from the West+North only.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The craft, recited — and the Kruskal doorstep',
    text: 'The near-constant claim has a name and two moves. First the moves. FIND with path compression: every walked path is re-pointed at the root, so the next FIND along the same lane rides one hop. UNION by rank: the shorter tree is hung under the taller’s root, so the forest stays shallow. Now the name. The amortized bound is the inverse Ackermann α(n), a function that grows so slowly it stays under 5 for any addressable n. “Effectively constant” means exactly that. The proof is not needed here; the bound is named and used. And the doorstep this craft opens: the Algorithms book’s minimum-spanning-tree ride — Kruskal’s algorithm — is this engine at scale. It sorts the edges and refuses exactly the tracks whose ends are already connected — the refused ring track its standing picture. That family belongs to the Algorithms book — cross-referenced here, never duplicated.',
  },
]

/* Seat 8.R — “Unit 8 Completion Review”. Part C: the LAST third —
   THE CRAFT CENSUS (the GATE S4 register’s four standing families; the
   eleven-structure cost table figure ds8RCostTableSvg(); the fold — the
   graph’s V + E against the earlier structures’ n; the week plan),
   THE CH.9 DOORSTEP (the synthesis — the structure map with costs read
   as one plate, the craft census at book scale, and the doorstep to
   Algorithms: the sorting families, Dijkstra, Kruskal, the red-black
   tree; Illustration 11), the quiz (pinned key [4, 3, 0, 1, 0]) and the
   exercise census (13 questions across L1/L2/L3 spanning all four
   content seats — at least three drills per seat, every solution a
   worked chain of 4+ connective-led steps) — the solution builders
   ds8RWalkDrillSvg() and ds8RUnionDrillSvg() are defined in part A and
   called here. */

export const blocks8Rc: Block[] = [
  { kind: 'heading', text: 'The craft census — the register and the eleven-structure cost table' },

  {
    kind: 'para',
    text: 'The GATE CSE Section 4 register does not examine this unit as history. It examines it as craft. And the graph’s craft arrives in four standing families. Every one of them is answered by a witness this review has just re-run. That is the point of re-running them: the register’s questions are the witnesses with the names changed. So learn the family. Recognise the question. Reach for the matching drill. The four families, with the drill that owns each, are the census below. Which family owns Illustration 3? The handshake — go back and check.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Degree and edge-count arithmetic — the handshake. Given a degree census, the edge count; given the edges, the sum. One line of arithmetic, Σ deg = 2E — the 22 = 2 × 11 drill this review walked as Illustration 3, with the even-sum corollary as the trap-checker.',
      'Representation arithmetic — cells, entries, zeros. The 64 / 22 / 42 census, the 22-entry list, the space price V² against V + 2E. And which representation wins which query: the edge test one cell read against the three-entry walk; the degree the list’s length against the row walk.',
      'BFS/DFS order and level censuses — on a drawn graph, the visit order and the frontier levels from a named start. The order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan with the census 1 / 3 / 4, and the other discipline’s dive — produced from the disciplines, never from memory.',
      'After-state censuses and the refused union — the components after named unions. The flood’s six merges falling 8 → 2, and the identification of the refusal — Ambavane–Fagane, the track whose ends are already connected, the cycle made visible in the union-find’s own arithmetic.',
    ],
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The register’s favourites, named',
    text: 'Four forms dominate the graph questions the register asks. And all four are censuses. The handshake appears as “the sum of the degrees of a graph with 11 edges” — answered by 2E = 22, without listing a single vertex. The representation census appears as “the adjacency matrix of an 8-vertex graph with 11 edges holds how many non-zero cells” — answered by the symmetric pair, 2 × 11 = 22, with the 42 zeros and the empty diagonal as the follow-up. The levels appear as “the BFS level of a named vertex” — answered by the frontier census: Dhamane sits at level 2, one hop past Bhorgiri, because the queue discovers him when Bhorgiri dequeues. And the after-state appears as “how many components after these unions — and which offered edge changes nothing” — answered by the count line and the refused cycle: two components, and the ring’s closing track, refused. Practise the censuses. The laws will keep themselves.',
  },

  {
    kind: 'para',
    text: 'The second half of the craft census is the book’s one-page ledger of prices, updated for this unit. Eleven structures now — everything the book has shipped — each priced on find-or-peek, on insert-or-build, and named with the law behind the price. Read it the way an engineer reads a catalogue. Not as a ranking: as a menu whose columns are questions. The structure you want is the one whose cheap column is the verb you actually perform. And the graph’s row is printed at the foot for exactly one reason. It is the row that prices connection — the question every structure above it could receive, but none could answer.',
  },

  {
    kind: 'figure',
    caption: 'The cost table — every structure the book has priced, row by row. The array: search O(log n) sorted, 4 probes at 15; insert O(n), the ripple. The linked list: search O(n) walking the couplings; the two-write insert. The stack: peek O(1) at the one open end — and DFS’s depth rides it. The queue ring: dequeue O(1) — and BFS’s frontier rides it. The BST: O(h) — 4 balanced, 11 on the spine. The AVL: O(log n) guaranteed — at most 5 hops at 15. The threaded tree: the successor in one hop; inorder O(n), no stack. The B-family: 3 node reads at 1,000,000 — the fan-out flattened. The heap: peek O(1); extract-max O(log n) — 2 swaps; build O(n) — 7 against 8. The hash: find O(1) — one probe at α = 0.48, the bound 1.94 above it; insert O(1) amortized — 15 re-seats once. And the graph, this unit’s row in emerald: the edge test O(1) on the matrix against O(deg) on the list — 3 entries for Ambavane; traversal O(V + E) on the list — adjacency, not order, components answered by FIND in α(n).',
    svg: ds8RCostTableSvg(),
  },

  {
    kind: 'para',
    text: 'Read the table row by row. Each row is a chapter’s honest confession, and the two oldest rows carry the graph’s own ancestry. The array confesses that computed addresses and the ripple are one contract. The linked list confesses the mirror — and the adjacency list is that confession re-hired: 22 entries of pointer craft riding the tracks. The stack and the ring confess nothing. Their disciplines are their speeds. And 8.3 re-hired both: DFS’s depth rides the stack; BFS’s frontier rides the ring. The BST confesses that order without shape is arrival-order roulette. The AVL confesses the price of the guarantee. The threaded tree confesses the waste it recycled. The B-family confesses the medium it serves. The heap confesses that its find is not a search at all. The hash confesses the narrowest promise of all — membership, one probe, no order, no extremes. And the graph’s row — the newest — confesses the widest content and the loosest prices: adjacency, not order; the edge test one cell read on the matrix or a degree-walk on the list; the traversals O(V + E); and the union-find standing beside it, answering components in α(n). No other row keeps a relation. That is the row’s whole point. Which row is newest? The graph’s — read it twice.',
  },

  {
    kind: 'para',
    text: 'One fold before the doorstep, because the graph changes the book’s arithmetic in a way the cost table’s rows only hint at. Every earlier structure priced its work in one dial, n. The array’s log n. The list’s n. The trees’ log n. The heap’s log n. The hash’s 1. The graph carries two dials: V and E. And it prices its walks at O(V + E) — 8 + 11 on the maintenance map — because its work is two-knit: every station visited once, every track touched once. The two dials are not independent. On a sparse network, E rides near V, and the graph behaves like the linear structures. On a dense network, E rides near V², and even the traversal inherits the matrix’s fixed bill. That is why the representation choice stands at the door of every graph algorithm. The list’s economy is the O(V + E) family’s ticket to ride. And the sparse maintenance map — 11 tracks on 28 possible pairs — is exactly the network that ticket was printed for.',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Today, warm: take the five-item quiz below. Then re-run the degree census and the two walk orders from memory — cover the ledger tables, recite all three, and only then check a single line.',
      'In three days, cold: work the exercise census below as a self-test. Write every order, every count and every verdict down before reading any solution. Tag each miss with the seat that owns it — a seat missed twice is a seat to reopen.',
      'In a week, re-drill only the procedures: a fresh BFS ledger from Ambavane and a fresh union walk over the flood’s survivors. The register takes exactly these two first, and the drill plates hang beneath R11 and R8 below.',
    ],
  },

  { kind: 'heading', text: 'The doorstep to chapter 9 — the synthesis' },

  {
    kind: 'para',
    text: 'Stand on the doorstep, and look back at the whole book. Chapter 9 is the fold, and the fold needs every plank. The foundations: the complexity contract of chapter 1, the array’s contiguity, the linked list’s pointers, the two disciplined ends of chapter 4. The refined structures: the search trees’ order — from the BST’s arrival-order roulette to the AVL’s guaranteed logarithm, the threaded tree’s recycled nulls and the B-family’s disk-shaped fan-out. The two specialisms: the heap’s priority — the extreme in one read — and the hash’s address — the named key in one probe, honestly priced in α. And now the connectivity pair: the graph’s adjacency and the union-find’s components. Eight planks, one book. And each plank exists because the plank before it could not answer a question. That is the same dependency audit the concept map ran on this unit alone — now run on the whole shelf. Say the planks in order once: foundations, refinements, specialisms, connection.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s first plate is this review’s cost table, read as one map. And the reading is a set of questions, not a ranking. Where is the named key found in one step? The hash, at α = 0.48 — or the direct address the hash inherited. Where is the extreme found in one read? The heap’s root. Where is the successor found in one hop? The threaded tree. Where is the ordered walk found? The trees, at log n a hop. Where is the connection found? The graph’s two representations and its two walks, O(V + E), with the union-find answering the component question in α(n). And where is the answer to “which structure should I reach for?” Nowhere in the table — because the table prices and the workload chooses: the verb you perform is the row you hire. That reading — every structure on one plate, every price named, every question owned — is the synthesis the next chapter opens with. Say the questions once: key, extreme, successor, order, connection.',
  },

  {
    kind: 'para',
    text: 'The synthesis chapter’s second plate is the craft census at book scale. It is this unit’s register, run over nine chapters of witnesses. The order censuses: the array’s probe counts, the trees’ inorder walks, now the graph’s BFS and DFS orders. The representation arithmetic: the array’s cell counts, the trees’ node counts, now the matrix’s 64 / 22 / 42 against the list’s 22. The after-state censuses: the heap’s array after the sifts, the hash’s table after the rehash, now the union-find’s components after the flood. The families repeat across the structures because the register’s questions repeat: count the cells, walk the order, name the after-state, price the query. And a reader who can run this unit’s four families can run the book’s. The traces are the same craft with the names changed — and the gate-exam register knows it, even when the syllabus labels hide it. Count the families on your fingers: order, representation, after-state, price.',
  },

  {
    kind: 'para',
    text: 'And the far door — the one past chapter 9 — is the Algorithms book. The families waiting there are the structures’ passengers, named forward and never duplicated here. The sorting families ride the array and the heap — the heapsort is the heap’s own sift re-hired as a sort. Dijkstra’s shortest path rides the priority queue — the lesson the heap taught at 6.3, now pointed at a graph’s weights. Kruskal’s minimum spanning tree rides this unit’s union-find — the refused ring track its standing picture, every refused union a cycle the spanning tree declines to buy. The red-black tree stands past the AVL as the balanced family’s industrial name. And the graph traversals this unit walked — BFS and DFS at O(V + E) — are the engine under the reachability questions those families begin with. The structures are the track. The algorithms are the trains. The synthesis chapter is the platform where the timetable is printed. Keep that picture; chapter 9 will use it.',
  },

  {
    kind: 'example',
    title: 'Illustration 11. The doorstep — the synthesis in numbers',
    steps: [
      'Take the graph’s own census one last time: 8 stations, 11 tracks, the handshake 22 = 2 × 11, the ring of five, one component before the flood.',
      'So, set the two dials against the book’s one: the earlier structures priced their work in n — log n walks, one-probe finds — while the graph prices its walks at V + E = 8 + 11 = 19. Two dials, because the work is two-knit: every station once, every track once.',
      'Now, read the plate: eleven structures priced — the array, the list, the stack, the queue ring, the BST, the AVL, the threaded tree, the B-family, the heap, the hash, the graph — with the union-find’s α(n) standing beside the graph’s row as the connectivity craft.',
      'Check the craft census at book scale: order censuses (the walks), representation arithmetic (the cells), after-state censuses (the components after the unions). The same families the register has drilled since chapter 2, now run on the network.',
      'Hence the doorstep in one line: every structure on one plate, every price named, every family forward — the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL. And chapter 9 folds the book the way this review folded the unit.',
    ],
    answer: 'The synthesis in one line: eleven structures priced, the graph’s V + E (19 on the map) against the earlier structures’ n — two dials against one — and the families forward: sorting on the array, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
  },

  {
    kind: 'para',
    text: 'That is the unit, complete. A network that dropped the tree’s law. Stored twice, and priced honestly. Walked by a queue and a stack at O(V + E). And answered in its flood’s hour by six merges and one refusal — the cycle refusing itself at the moment the monsoon needed the truth. The Mathematics shelf owns the theory. The Algorithms book owns the families. The register owns the censuses. And you own the recitals — the degree census, the two orders, the union ledger, the after-state — until they answer before you think. Take one of them cold right now, before the quiz. The review’s last act is below: five questions to check yourself against, and thirteen drills — the census — to take cold. The valley’s network is connected. Go prove it.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The engine audits the maintenance map before the monsoon. Recite the degree census, station by station, and the handshake sum it must reach.',
        options: [
          'Ambavane 3, Bhorgiri 3, Cheladi 2, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 2, Hadshi 3 — the sum 23, an odd total the handshake itself forbids.',
          'Six stations of degree 3 and two of degree 2, and the sum is 20 = 2 × 10, so the map carries ten tracks.',
          'Every station has degree 3 except Hadshi alone — the sum 25 = 2 × 12 plus one open end left over.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 24 = 2 × 12: twelve tracks on eight stations.',
          'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — the sum 22 = 2 × 11, every track counted at both its ends.',
        ],
        answer: 4,
        explain:
          'The census is pinned: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — and 3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2 × 11, the handshake, every track contributing one stub at each of its two ends — option 4. Now walk the wrong options, one by one. Option 0 swaps the two degree-2 stations (Bhorgiri and Hadshi are the 2s) and then reports an odd sum. The handshake law Σ deg = 2E makes every degree sum even, so 23 is impossible on any graph. Option 1 starts honestly (six 3s and two 2s) but then sums wrong: 6 × 3 + 2 × 2 = 22, not 20 — and the map carries 11 tracks, not 10. Option 2 misplaces the exceptions. Two stations have degree 2 — Bhorgiri and Hadshi, not one. And “25 = 2 × 12 plus one open end” is not arithmetic the handshake permits: no open ends exist in a degree census, because every track-end is someone’s degree. Option 3 recites the census correctly and then sums it wrong: the eight degrees total 22 = 2 × 11, so eleven tracks, never twelve.',
      },
      {
        q: 'The map goes into an 8 × 8 adjacency matrix. Recite the cell census — cells, non-zero, zero, diagonal — and name the one query the matrix wins.',
        options: [
          '64 cells, 22 non-zero, 42 zero — and the diagonal carries the eight self-tracks, one per station.',
          '64 cells, 11 non-zero, 53 zero — one cell per track, the honest one-track-one-cell storage.',
          '56 cells in all — 22 non-zero and 34 zero — the diagonal trimmed away to save space.',
          '64 cells, 22 non-zero (2 × 11, the symmetric pairs), 42 zero, the diagonal empty — no self-tracks; and the edge test is one cell read, O(1).',
          '64 cells, 22 non-zero, 42 zero — and the matrix wins the degree query too, answering Ambavane’s degree in one read.',
        ],
        answer: 3,
        explain:
          'The census first: 8 × 8 = 64 cells. Each of the 11 tracks writes two cells — (u, v) and (v, u), the symmetric pair, because an undirected track belongs to both orderings. So 22 non-zero. And 64 − 22 = 42 zero. The 8 diagonal cells sit empty, because no track joins a station to itself. The query the matrix wins is the edge test: “is there a track Ambavane–Fagane?” is answered by reading the one cell (Ambavane, Fagane), O(1) — option 3. Now the wrong options. Option 0 keeps the counts and then contradicts them: the diagonal is empty by law, no self-tracks exist, and 22 non-zero cells leave no room for eight diagonal self-tracks anyway. Option 1 forgets the symmetry — one track writes both cells of its pair, so the non-zero count is 2 × 11 = 22, never 11. Option 2 invents a trimmed matrix: the storage is the full V² = 64 cells, and that fixed bill is exactly the space price the seat priced. Option 4 hands the matrix the degree query it loses: the degree is a row walk — 8 cells scanned for 3 hits, O(V) — while the list answers with its length in O(1). The matrix wins membership, not the census.',
      },
      {
        q: 'The parcels inspector walks breadth-first from Ambavane. Recite the visit order, and the frontier levels with it.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0: Ambavane; level 1: Bhorgiri, Cheladi, Fagane; level 2: Dhamane, Ekveera, Ghodegoan, Hadshi — the whole network within two hops.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the deepest first, with level 1 holding four stations.',
          'Ambavane, Cheladi, Fagane, Bhorgiri, Dhamane, Ekveera, Hadshi, Ghodegoan — the neighbours taken alphabetically inside each level.',
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — but level 1 holds four stations and level 2 holds three.',
          'Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — the stations in map order, one new level per station.',
        ],
        answer: 0,
        explain:
          'The queue’s discipline, step by step. Ambavane starts at level 0. Her adjacency list [Bhorgiri, Cheladi, Fagane] fills level 1 in stored order. The level-2 discoveries are Dhamane (from Bhorgiri), Ekveera and Hadshi (from Cheladi), Ghodegoan (from Fagane). So the visit order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, with the frontier census 1 / 3 / 4 — the whole network within two hops — option 0. Now the wrong options. Option 1 recites the DFS order — the stack’s dive, the deepest first — and then miscounts its own levels: level 1 holds exactly three stations, and a four-station level 1 would make the census 1 / 4 / 3, which the queue never produced here. Option 2 keeps the level memberships but scrambles the order inside them: the queue visits in the adjacency lists’ stored order — Bhorgiri, Cheladi, Fagane from Ambavane’s list — not alphabetically. Option 3 gets the order right and then breaks the census arithmetic: 1 + 4 + 3 = 8, but the frontier census is 1 / 3 / 4 — level 1 holds exactly Bhorgiri, Cheladi and Fagane, and Dhamane waits at level 2. Option 4 invents a map-order walk with eight levels. BFS visits by the queue’s discipline, never by the drawing’s layout — and eight levels would mean a path, not a network carrying a ring.',
      },
      {
        q: 'The inspector then walks depth-first from Ambavane. Recite the visit order, and name the discipline behind it.',
        options: [
          'Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — the queue’s frontier discipline, the levels rippling outward.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — the stack’s discipline: the deepest unvisited offer first, one dive then seven back-outs, ch.5’s recursion at work on the graph.',
          'Ambavane, Bhorgiri, Dhamane, Ghodegoan, Hadshi, Cheladi, Ekveera, Fagane — the stack’s discipline, with the back-out taken before the dive continues.',
          'Ambavane, Cheladi, Ekveera, Fagane, Ghodegoan, Hadshi, Bhorgiri, Dhamane — the deepest first, walking the ring around to the spurs.',
          'Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — but the discipline is the queue’s, the frontier rippling level by level.',
        ],
        answer: 1,
        explain:
          'The depth-first walk follows the first unvisited offer at every station. Ambavane’s list offers Bhorgiri. Bhorgiri’s offers Dhamane. Dhamane’s offers Ekveera. Ekveera’s offers Cheladi. Cheladi’s offers Hadshi. Hadshi’s offers Ghodegoan. Ghodegoan’s offers Fagane. One straight dive — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — then seven back-outs. The stack’s discipline, ch.5’s recursive go at work on the graph — option 1. Now the wrong options. Option 0 hands back the BFS order under the DFS name. The two disciplines produce different orders on this network, which is the whole point of the comparison. Option 2 dives correctly through Dhamane and then re-orders his neighbourhood: Dhamane’s stored list offers Ekveera before Ghodegoan, so the dive goes A → B → D → E, and depth-first does not leave a station’s neighbourhood until everything reachable through it is visited — the back-outs come after the dive, not between its hops. Option 3 starts along the ring, but Ambavane’s list offers Bhorgiri first, not Cheladi — and a walk that names its own discipline “around the ring” is reciting the cycle witness, not the traversal. Option 4 recites the correct order and then names the wrong discipline: the queue’s ripple produces the level census 1 / 3 / 4 and the other order. This order’s one deep chain with back-outs is the stack’s signature.',
      },
      {
        q: 'The monsoon severs four cross-zone tracks. Name the survivors’ census, the union-find’s verdict over them, and the after-state it leaves.',
        options: [
          'Seven tracks survive; the union-find runs six merging unions and refuses one — Ambavane–Fagane, the ring’s closing track, both ends already connected; the after-state is two components: the East pair [Dhamane, Ekveera] and the six-station West+North.',
          'Seven tracks survive; the union-find runs seven merging unions — no refusals — and the network stays one component.',
          'Seven tracks survive; the union-find refuses two — Ambavane–Fagane and Cheladi–Hadshi, both ring tracks — leaving three components.',
          'Six tracks survive; six merging unions leave two components — the East pair and a five-station West.',
          'Seven tracks survive; the refused union is Dhamane–Ekveera — the East pair’s own track — so the after-state is one component.',
        ],
        answer: 0,
        explain:
          'The flood severs Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan, leaving seven survivors. Over them the union-find merges six times — the component count falls 8 → 2 — and refuses the seventh offer, Fagane–Ambavane. Why? After the ring’s four other tracks and the west spur have merged, both of its ends already sit in the six-station West+North set. The after-state is two components — the East pair [Dhamane, Ekveera] isolated, the six-station West+North [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] still one — option 0. Now the wrong options. Option 1 forgets the refusal: Ambavane–Fagane is offered to a union-find whose two ends are already connected — the cycle’s redundancy — and seven merging unions would land the count at 1, contradicting the East pair’s isolation. Option 2 refuses a load-bearing track: Cheladi–Hadshi is one of the ring’s four merging tracks, and refusing it would split the West+North further — a three-component census the ledger never showed. Only the closing track is refused, because only its ends are already connected. Option 3 miscounts the survivors — seven, not six: the ring’s five plus Ambavane–Bhorgiri and Dhamane–Ekveera — and then understates the West, which holds six stations, not five. Option 4 refuses the very track that builds the East pair: Dhamane–Ekveera is a merging union — the only survivor inside the East zone — and refusing it would leave two East singletons and a three-component after-state, not one.',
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
            q: 'R1 (8.1). The census, cold. Cover the map. Recite the degree census of the maintenance map, compute its sum, and state the law the sum obeys. Then name the two stations whose degree is 2, and the tracks that give them it.',
            solution: [
              'Take the map’s eight stations in census order: Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi.',
              'So, recite the degrees: Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — six stations of degree 3, two of degree 2.',
              'Now, sum them: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22$, and the handshake says the sum is $2E = 2 \\times 11 = 22$ — every track counted at both its ends.',
              'Check the two degree-2 stations. Bhorgiri hangs off the west with Ambavane–Bhorgiri and Bhorgiri–Dhamane. Hadshi rides the ring with Cheladi–Hadshi and Hadshi–Ghodegoan — the ring passes through her without adding a third track.',
              'Hence the corollary: the number of odd-degree stations is even — six, at degree 3 — and any degree census an examiner hands you must sum to an even number: the fastest self-check in the register.',
            ],
            answer: 'Ambavane 3, Bhorgiri 2, Cheladi 3, Dhamane 3, Ekveera 3, Fagane 3, Ghodegoan 3, Hadshi 2 — sum 22 = 2 × 11. The degree-2 stations: Bhorgiri (to Ambavane and Dhamane) and Hadshi (to Cheladi and Ghodegoan). Six odd-degree stations — an even count, as the handshake demands.',
          },
          {
            q: 'R2 (8.2). The matrix, cold. The maintenance map is stored in an 8 × 8 adjacency matrix. Recite the cell census — cells, non-zero, zero — state the law of the diagonal, and explain why the non-zero count is 22 and not 11.',
            solution: [
              'Take the shape: 8 stations index the rows and the columns, so the grid is $8 \\times 8 = 64$ cells.',
              'So, write one track: Ambavane–Cheladi fills cell (Ambavane, Cheladi) and cell (Cheladi, Ambavane) — the undirected track writes its symmetric pair.',
              'Now, count: 11 tracks × 2 symmetric cells = 22 non-zero, and $64 - 22 = 42$ zero.',
              'Check the diagonal: the 8 cells (Ambavane, Ambavane) through (Hadshi, Hadshi) are empty — no self-tracks on this railway — so the diagonal is zero by law, not by weather.',
              'Hence the census: 64 cells, 22 non-zero, 42 zero, the diagonal empty. And the bill is fixed at V² = 64 whatever the tracks — the space price the list refuses to pay.',
            ],
            answer: '64 cells; 22 non-zero (2 × 11 symmetric pairs); 42 zero; the diagonal empty — no self-tracks. The non-zero count doubles the tracks because an undirected edge writes both (u, v) and (v, u).',
          },
          {
            q: 'R3 (8.3). The BFS walk, cold. From Ambavane, recite the breadth-first visit order and the frontier levels. Then state each station’s level, and the census of the frontier.',
            solution: [
              'Take the start: Ambavane, level 0, the queue’s only resident.',
              'So, fill level 1 from Ambavane’s adjacency list [Bhorgiri, Cheladi, Fagane] — the queue now holds the three of them in stored order.',
              'Now, fill level 2 as the level-1 stations dequeue: Bhorgiri’s list finds Dhamane; Cheladi’s finds Ekveera and Hadshi; Fagane’s finds Ghodegoan — four stations, all within two hops.',
              'Check the visit order: the discovery order is Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — and the FIFO queue preserves it as the visit order, every station dequeued once.',
              'Hence the frontier census: level 0 holds 1, level 1 holds 3, level 2 holds 4 — the census 1 / 3 / 4. And 1 + 3 + 4 = 8: every station reached, the whole network within two hops of Ambavane.',
            ],
            answer: 'BFS from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan. Levels: 0 — Ambavane; 1 — Bhorgiri, Cheladi, Fagane; 2 — Dhamane, Ekveera, Ghodegoan, Hadshi. The frontier census 1 / 3 / 4; the whole network within two hops.',
          },
          {
            q: 'R4 (8.4). The flood, cold. Name the four cross-zone tracks the monsoon severs, count the survivors, and list the seven surviving tracks. Then state the question the flood forces.',
            solution: [
              'Take the map’s eleven tracks and read the flood’s list: the four severed cross-zone tracks are Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane and Dhamane–Ghodegoan — every one of them joining the East zone to the West+North.',
              'So, count the survivors: $11 - 4 = 7$ — and name them: the ring’s five (Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane) plus Ambavane–Bhorgiri and Dhamane–Ekveera.',
              'Now, sort the survivors by zone: six live inside the West+North (the ring’s five plus the spur Ambavane–Bhorgiri); exactly one — Dhamane–Ekveera — lives inside the East.',
              'Check the arithmetic of the cut: every track leaving the East is gone. So the East pair hangs on its one inside track — and the West+North keeps the ring plus its spur.',
              'Hence the forced question: can the parcels still reach Ambavane? That is a connectivity question the drawing cannot answer at a glance — and it is the union-find’s to answer: are Dhamane and Ambavane in the same component?',
            ],
            answer: 'Severed: Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — all four cross-zone. Survivors: 7 — the ring’s five tracks plus Ambavane–Bhorgiri (West+North) and Dhamane–Ekveera (East). The forced question: is Dhamane still connected to Ambavane?',
          },
          {
            q: 'R5 (8.1). The cycle witness, cold. Walk the ring of five hop by hop. Then set the graph’s 11 edges on 8 stations against the tree law n − 1 — and say what the four extra edges buy.',
            solution: [
              'Take the ring in its walked order: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → back to Ambavane.',
              'So, walk the hops: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane — five tracks, every station entered once and left once, the loop closed.',
              'Now, the tree law: a tree on 8 nodes carries exactly $n - 1 = 7$ edges — the graph carries 11, four beyond the law.',
              'Check what the extras buy. With 7 edges on 8 stations the map would be a spanning tree — every station reachable, exactly one path between any two. The four extra edges close cycles, and the ring of five is the standing witness: the second path from Ambavane to Cheladi, the long way around.',
              'Hence the honesty: ch.5’s tree was the first branching structure under the law n − 1. The graph drops the law — one parent replaced by any adjacency. And the dropped law is exactly why the union-find will later refuse a track as redundant.',
            ],
            answer: 'The ring: Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane — five tracks closing the loop. The tree law would allow n − 1 = 7 edges on 8 stations; the map carries 11 — four extra, closing cycles: the ring of five is the standing witness of the freedom.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'R6 (8.2). The list, cold. Recite the eight adjacency lists, total their entries, and set the space price against the matrix. Then state the dense counter-case honestly.',
            solution: [
              'Take the lists in census order: Ambavane [Bhorgiri, Cheladi, Fagane]; Bhorgiri [Ambavane, Dhamane]; Cheladi [Ambavane, Ekveera, Hadshi]; Dhamane [Bhorgiri, Ekveera, Ghodegoan]; Ekveera [Cheladi, Dhamane, Fagane]; Fagane [Ambavane, Ekveera, Ghodegoan]; Ghodegoan [Dhamane, Fagane, Hadshi]; Hadshi [Cheladi, Ghodegoan].',
              'So, total the entries: $3 + 2 + 3 + 3 + 3 + 3 + 3 + 2 = 22 = 2E$ — the handshake again, in storage: every track appears in exactly two lists, once at each end.',
              'Now, price the space: the list pays V + 2E = 8 heads + 22 entries = 30 units against the matrix’s fixed V² = 64 cells — the sparse census 22 entries against 64, and the list wins it.',
              'Check the dense counter-case: if every pair were tracked — 28 tracks on 8 stations — the matrix’s 64 cells would carry 56 non-zero with only the 8 diagonal idle. Honest structure rather than waste. The list would carry 2E = 56 entries plus its heads, and it would lose the lead.',
              'Hence the rule the register quotes: sparse networks ride the list; dense networks can afford the matrix. And the maintenance map — 11 tracks on 28 possible pairs — is sparse. The list is its storage.',
            ],
            answer: 'The lists total 22 entries = 2E. Space: the list V + 2E = 8 + 22 = 30 against the matrix’s 64 — the list wins the sparse census. Dense case: 28 tracks would fill 56 of 64 cells honestly and the list’s 56 entries would close the gap. The map is sparse: the list.',
          },
          {
            q: 'R7 (8.3). The DFS walk, cold. From Ambavane, recite the depth-first visit order vertex by vertex — name the one long dive and the back-outs. Then state the discipline and the cost.',
            solution: [
              'Take the start: Ambavane’s list [Bhorgiri, Cheladi, Fagane] offers Bhorgiri first — the walk dives without a glance at the other two.',
              'So, follow the dive: Bhorgiri’s [Ambavane, Dhamane] offers Dhamane; Dhamane’s [Bhorgiri, Ekveera, Ghodegoan] offers Ekveera; Ekveera’s [Cheladi, Dhamane, Fagane] offers Cheladi; Cheladi’s [Ambavane, Ekveera, Hadshi] offers Hadshi; Hadshi’s [Cheladi, Ghodegoan] offers Ghodegoan; Ghodegoan’s [Dhamane, Fagane, Hadshi] offers Fagane — the dive closes at Fagane.',
              'Now, the back-outs. Fagane’s list is exhausted, so return. Ghodegoan’s remaining offers are visited, return. And so on back through Hadshi, Cheladi, Ekveera, Dhamane and Bhorgiri — seven returns, each frame finding nothing new, until Ambavane’s own remaining offers are visited and the walk closes.',
              'Check the order: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — all 8 stations, one dive through all of them to recursion depth 8, then seven back-outs.',
              'Hence the discipline and the cost. The stack’s — ch.5’s recursion at work on the graph, the deepest unvisited offer first. And the cost O(V + E): every station visited once, every track touched once on the list.',
            ],
            answer: 'DFS from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane — one dive through all eight stations to depth 8, then seven back-outs. The stack’s discipline, ch.5’s recursion; the cost O(V + E).',
          },
          {
            q: 'R8 (8.4). The union ledger, cold. Over the flood’s seven surviving tracks, walk the union-find union by union — the ring’s four first, then Ambavane–Bhorgiri, then Dhamane–Ekveera, then the ring’s closing track — and give the component count after each verdict.',
            solution: [
              'Take the survivors in the offered order: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane (the ring’s four), then Ambavane–Bhorgiri, then Dhamane–Ekveera, then Fagane–Ambavane (the ring’s closing track).',
              'So, walk the ring’s four: each FIND reads two different roots and each UNION merges — the component count falls 8 → 7 → 6 → 5 → 4, and after the fourth merge the ring’s five stations sit in one set built from four tracks.',
              'Now, the two zone-merges: Ambavane–Bhorgiri merges the west spur into the ring set — 4 → 3, the six-station West+North — and Dhamane–Ekveera merges the East pair — 3 → 2.',
              'Check the refused union: Fagane–Ambavane — FIND(Fagane) and FIND(Ambavane) return the same root, both ends already connected by the ring’s other four tracks — so the union is REFUSED and the count holds at 2: the cycle from 8.1 refusing itself as the union-find meets it.',
              'Hence the ledger’s last line: six merging unions, one refused, two components — and the craft that keeps every FIND near-constant: path compression with union by rank, the amortized bound α(n).',
            ],
            answer: '8 → 7 → 6 → 5 → 4 over the ring’s four tracks; 4 → 3 at Ambavane–Bhorgiri; 3 → 2 at Dhamane–Ekveera; Fagane–Ambavane REFUSED — same root, the ring’s closing track redundant. Six merges, one refusal, two components.',
            figures: [
              {
                caption: 'The fresh union drill plate for this solution: the flood’s seven surviving tracks walked as a union-find ledger. The ring’s four tracks merge first — the component count falls 8 → 7 → 6 → 5 → 4, the ring’s five stations one set after four merges; Ambavane–Bhorgiri merges the west spur — 4 → 3; Dhamane–Ekveera merges the East pair — 3 → 2; and Fagane–Ambavane, the ring’s closing track, is REFUSED — FIND reads one root, both ends already connected, the count holds at 2. The after-state strip names the two components: the East pair [Dhamane, Ekveera] isolated, the six-station West+North still one.',
                svg: ds8RUnionDrillSvg(),
              },
            ],
          },
          {
            q: 'R9 (8.2). The queries, cold. Price the edge query “is there a track Ambavane–Fagane?” and the degree query “what is Ambavane’s degree?” on both representations. Then state which representation wins which.',
            solution: [
              'Take the edge query on the matrix: read the one cell (Ambavane, Fagane) — it is occupied. One cell read, O(1).',
              'So, the same query on the list: walk Ambavane’s list [Bhorgiri, Cheladi, Fagane] — three entries read before the answer. O(deg), and deg is 3 for Ambavane.',
              'Now, the degree query on the matrix: there is no shortcut — the matrix must walk Ambavane’s whole row, 8 cells scanned for 3 hits, O(V).',
              'Check the degree query on the list: the length IS the degree — once the head is in hand, the count is 3 in O(1).',
              'Hence the split verdict the choice table records. The matrix wins the edge test (one cell read against the three-entry walk). The list wins the degree query (the length against the row walk). And the register’s standing question is which query your workload actually performs.',
            ],
            answer: 'Edge test: matrix O(1) — one cell read; list O(deg) — 3 entries for Ambavane. Degree: matrix O(V) — the 8-cell row walk with 3 hits; list O(1) — the length. The matrix wins membership; the list wins the census.',
          },
          {
            q: 'R10 (8.1). The one-component census, cold. Before the flood, run the union-find over all eleven tracks: how many unions merge, how many are refused, and why does the count land at exactly one component?',
            solution: [
              'Take the arithmetic first: 8 stations begin as 8 singleton components. Every merging union reduces the count by exactly 1, and the count lands at 1 — so the merging unions number exactly 7.',
              'So, account for the tracks: 11 tracks offered, 7 merged — the count 8 → 1 — which leaves $11 - 7 = 4$ refused.',
              'Now, name the refused kind: each refusal is a track whose two ends are already connected — a cycle closing. And the map’s four edges beyond the tree law’s 7 built exactly those cycles.',
              'Check against the tree law: 7 merging unions join 8 stations — a spanning tree in the making — and the other 4 tracks are the cycles’ redundancy, refused as already-connected.',
              'Hence the census: one component, 7 merging unions, 4 refused. The whole network is connected — and the four refusals are the graph’s freedom over n − 1 = 7, made visible in the union-find’s own arithmetic.',
            ],
            answer: '7 merging unions (8 → 1) and 4 refused — every refusal a cycle closing. The count lands at one component: the whole network is connected, and the 4 refusals are the graph’s freedom over the tree law n − 1 = 7.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'R11 (8.3). The two orders side by side, cold. Cover the plate, recite both orders from Ambavane. Then explain — from the disciplines, not from memory — why BFS visits Ekveera sixth while DFS visits her fourth, and why both walks reach all eight stations.',
            solution: [
              'Take the plate covered and recite: BFS — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan; DFS — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane.',
              'So, place Ekveera in BFS: she is discovered when Cheladi — a level-1 station — dequeues. And the queue already holds Dhamane ahead of her, discovered when Bhorgiri dequeued. So she is visited sixth, after Dhamane, exactly as the FIFO discipline orders the discoveries.',
              'Now, place Ekveera in DFS: she is visited fourth. The dive goes Ambavane → Bhorgiri → Dhamane → Ekveera, because depth-first follows the first unvisited offer immediately: Bhorgiri’s list offers Dhamane, Dhamane’s offers Ekveera — three hops deep before any backtrack.',
              'Check the reachability honesty: both orders list exactly the eight stations of Ambavane’s component — the two walks are two disciplines over one reachability — and on this map the whole network is that one component, so both visits close at 8.',
              'Hence the costs agree too: every station dequeued or dived once, every track touched once — both walks O(V + E). And the register’s standing form is exactly this: given the drawing, produce the two orders and the levels, from the disciplines.',
            ],
            answer: 'BFS: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan (Ekveera sixth — she enqueues when Cheladi dequeues, behind Dhamane). DFS: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane (Ekveera fourth — the dive follows the first offer: Bhorgiri, then Dhamane, then Ekveera). Both reach all 8 — one component, two disciplines, both O(V + E).',
            figures: [
              {
                caption: 'The fresh walk drill plate for this solution: the two traversal orders ledgered. Above, the BFS walk — eight cells in visit order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, each with its visit badge and its level chip: level 0 for Ambavane, level 1 for Bhorgiri, Cheladi and Fagane, level 2 for the other four — the frontier census 1 / 3 / 4. Below, the DFS walk — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane, each with its visit badge and its recursion-depth chip, depth 1 through depth 8: one dive through all eight stations, then seven back-outs.',
                svg: ds8RWalkDrillSvg(),
              },
            ],
          },
          {
            q: 'R12 (8.4). The after-state and the craft, cold. After the flood’s six merging unions: name the two components and their members, answer the parcels’ question, and state the craft that prices every FIND and UNION — including the bound and what “effectively constant” honestly means.',
            solution: [
              'Take the two sets the six merges built: the six-station West+North — Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi — and the East pair — Dhamane, Ekveera.',
              'So, verify the East’s isolation: all four tracks leaving the East zone are on the severed list — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and the zone’s only survivor, Dhamane–Ekveera, stays inside. The East pair is an island.',
              'Now, answer the parcels’ question: from any West+North station the parcels still reach Ambavane; from Dhamane or Ekveera they do not — and the answer came from FIND, not from a walk.',
              'Check the craft: FIND with path compression — the walked path re-pointed at the root, so the next FIND along the same lane rides one hop — and UNION by rank — the shorter tree hung under the taller’s root — price every operation at the amortized bound α(n), the inverse Ackermann.',
              'Hence the honesty: α(n) is not a constant. It is a function that grows so slowly it stays under 5 for any addressable n, and “effectively constant” means exactly that. The proof is not needed here, and the register accepts the bound as named.',
            ],
            answer: 'Two components: the West+North six [Ambavane, Bhorgiri, Cheladi, Fagane, Ghodegoan, Hadshi] and the East pair [Dhamane, Ekveera]. Parcels reach Ambavane from the West+North, not from the East. The craft: path compression with union by rank, the amortized bound α(n) — effectively constant for any addressable n.',
          },
          {
            q: 'R13 (the doorstep). The synthesis, named forward. Set the graph’s V + E against the earlier structures’ n, place all eleven structures on one plate with their prices, and name the families that ride them into the Algorithms book.',
            solution: [
              'Take the graph’s arithmetic: its work is priced in V + E — 8 + 11 = 19 units of traversal on the maintenance map — because the work is two-knit: every station visited once, every track touched once.',
              'So, set it against the book’s earlier prices: the array’s log n, the list’s n, the trees’ log n, the heap’s log n, the hash’s 1 — all functions of one size dial. The graph carries two. On a sparse map E rides near V; on a dense map E rides near V² — the representation choice follows.',
              'Now, read the plate: the array (O(log n) sorted search, O(n) insert), the list (the O(n) walk, the two-write insert), the stack and the queue (O(1) at their ends), the BST (O(h)), the AVL (log n guaranteed), the threaded tree (the successor one hop), the B-family (3 reads at a million), the heap (peek O(1), extract O(log n)), the hash (one probe at α = 0.48), the graph (edge test O(1) on the matrix, traversal O(V + E) on the list) — with the union-find standing beside the graph’s row at α(n).',
              'Check the families waiting over the doorstep: the sorting families ride the array and the heap; Dijkstra rides the priority queue the heap gave — the lesson met at 6.3; Kruskal’s minimum spanning tree rides this unit’s union-find, the refused ring track its standing picture; the red-black tree stands past the AVL as the balanced family’s next name.',
              'Hence the fold: every structure on one plate, every price named, every family forward. And chapter 9’s synthesis is exactly this plate, read as one map.',
            ],
            answer: 'The graph: V + E (19 on the map) against the earlier structures’ n — two dials against one. Eleven structures priced: array, list, stack, queue, BST, AVL, threaded, B-family, heap, hash, graph — with the union-find at α(n). Forward: the sorting families, Dijkstra on the priority queue, Kruskal on the union-find, the red-black tree past the AVL.',
          },
        ],
      },
    ],
  },
]


const lesson8R: Lesson = {
  id: 'ds-unit-8-completion-review',
  number: '8.R',
  title: 'Unit 8 Completion Review',
  concepts: [
          'The unit recited: 4 content seats + the review — the connectivity unit',
          'The concept map: the idea → the representation → the walk → the connectivity question',
          'The witnesses re-run: every engine-pinned number walked again',
          'The craft census: order censuses, representation arithmetic, after-state unions',
          'The cost table updated: eleven structures priced, array through graph',
  ],
  objectives: [
          'You can re-run the handshake census and the cycle rank',
          'You can re-run the matrix and list censuses with the queries priced',
          'You can re-run both walks: the BFS levels and the DFS order',
          'You can re-run the flood: the union ledger and the after-state',
          'You can name the ch.9 doorstep: the synthesis — the structure map with costs, the Algorithms families',
  ],
  prerequisites: ['ds-graph-idea-vocabulary', 'ds-representations-matrix-list', 'ds-traversals-structure-discipline', 'ds-disjoint-sets-union-find'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks8Ra,
    ...blocks8Rb,
    ...blocks8Rc,
  ],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'graphs-and-sets',
  title: 'Graphs and Sets',
  summary: 'A graph is dots joined by lines. Stations and tracks. The chapter learns its words: vertex, edge, degree, path, cycle. Then two homes for a graph: a big square matrix, or a short list of neighbours. Each has a price. Then two ways to walk it: breadth-first with a queue, depth-first with a stack. Last comes union-find. It answers one question fast: are these two dots already connected?',
  status: 'complete',
  lessons: [
  lesson81,
  lesson82,
  lesson83,
  lesson84,
  lesson8R
  ],
  plannedLessons: [],
}
