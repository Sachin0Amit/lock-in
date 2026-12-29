import type { Lesson } from '../../src/data/library/types'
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


export const lesson83: Lesson = {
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
