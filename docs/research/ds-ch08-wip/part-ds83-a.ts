import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 8.2 ended with the maintenance map stored twice — the 8 × 8 adjacency matrix with its 22 non-zero cells, and the adjacency lists with their 22 entries riding the tracks — and both storages were priced and queried. But a map is not a journey. The parcels inspector stands at Ambavane of a morning with a manifest that names no route, only a question: from here, which stations can I reach, and in what order shall I visit them? The first half of that question — reach — is the connectivity question this chapter has been circling since its opening census named 8 stations joined by 11 tracks as one component. The second half — order — is new, and it is this lesson’s whole subject. A reach is a set, but an inspector rides a sequence, and the sequence must come from somewhere. It comes from a discipline, and the disciplines are old friends: chapter 4’s ring queue and chapter 5’s recursion stack, both returning now to walk a graph instead of serving a line or a tree.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. First the walk question itself: what it means to visit every reachable station exactly once, and why an undisciplined attempt drowns in revisits — the ring of five alone would loop a careless rider forever. Second the queue’s discipline, breadth-first search: the ring of chapter 4 holds the frontier, the oldest waiter is served first, and the walk from Ambavane is pinned by the engine — Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — spreading through three frontier levels that hold 1, 3 and 4 stations: the whole network within two hops. Third the stack’s discipline, depth-first search: chapter 5’s recursion at work on the graph, the deepest fresh turn always taken first, and the walk from Ambavane pinned in its turn — Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane. Fourth the order honesty: both walks visit all 8 stations — the same reachability, two disciplines — and both pay the same linear bill, every station and every track touched once, $\\Theta(V + E)$. Fifth the discipline census: what the two walks hand back — the queue’s frontier is the level census itself, the stack’s walk is the recursion read aloud — and the door they open on lesson 8.4’s flood question.',
  },
  {
    kind: 'para',
    text: 'Set the standing state before the first step is walked. The network is the monsoon maintenance map of lesson 8.1: the eight stations Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan and Hadshi, joined by eleven tracks, the whole map one component. The storage is the adjacency-list form of lesson 8.2 — 22 entries in all, the handshake’s 2 × 11 — and the lists stand pinned: Ambavane’s list runs Bhorgiri, then Cheladi, then Fagane; Bhorgiri’s runs Ambavane, then Dhamane; Cheladi’s runs Ambavane, then Ekveera, then Hadshi; and so on through the map, every list in the order the engine fixed. The inspector rides from Ambavane, and every order this lesson prints is the engine’s own walk over those lists. Nothing here is invented, and nothing depends on a choice we did not pin: given the same lists, every run of either discipline produces the same order. That determinism is not a small point — it is what makes the traversals censuses, answers you can check, rather than moods.',
  },

  { kind: 'heading', text: 'The walk question — reach, and in what order' },

  {
    kind: 'para',
    text: 'Read the question twice, because its two halves want different answers. The reach half — which stations — is a question about a set: the stations connected to Ambavane by some chain of tracks, which lesson 8.1’s census already answers on this map, where the 8 stations and 11 tracks close into one component and every station is reachable from every other. The order half — in what order — is a question about a sequence, and a set does not wear a sequence. Nothing in the map itself says whether the inspector should ride to Bhorgiri before Cheladi, or plunge through Bhorgiri straight to Dhamane before ever looking east; the tracks are undirected, and the lists are ordered only because chapter 3’s pointer craft threads each neighbour chain in a fixed order. So the order must be supplied by a rule that is not in the map. The rule is a discipline, and a discipline is exactly what this book’s structure zoo has been training since chapter 2: a container with a service law. Serve the oldest waiting station first and you get one order; serve the newest discovery first and you get another.',
  },
  {
    kind: 'para',
    text: 'The danger the discipline wards off deserves naming before either walk is run. Suppose the inspector simply rides: from Ambavane take the first track on the list, and at each station take the first track not just ridden. On the ring of five — Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane, the cycle lesson 8.1 drew as the walk the tree forbids — a rider with no memory arrives back at Ambavane with the manifest unwritten and no obvious next move: every track out of here has been ridden, yet Ekveera, two hops away, has never been visited. The cure is marking, the oldest trick in the walker’s book. A station is stamped the moment it is first touched, and a stamped station is never touched again. The book’s own ancestors make the point compactly: chapter 4’s ticket line needed no marking, because a customer leaves the counter once and is done; chapter 5’s recursion needed marking — the visited array — because a tree’s branches would otherwise call each other back forever. A graph has the line’s cycles and the tree’s branches both, so the marking is not optional. With it, every station is visited exactly once and every list is scanned at most once; without it, neither promise holds.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE TRAVERSAL — a walk under a discipline',
    text: 'A traversal of a graph from a source station is a walk that records every station reachable from the source exactly once, in an order fixed by the service law of a frontier container. Three laws make it a traversal. Marking: a station is stamped at first touch and never touched again, so each of the V stations is recorded exactly once — eight records on the maintenance map. Scanning: the visit to a station walks its adjacency list once, so each of the 2E list entries is read exactly once — twenty-two scans here. Discipline: the order in which marked-but-unvisited stations are served comes from the container — first in, first out gives breadth-first search; last in, first out, the call stack, gives depth-first search.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'traversal', def: 'a walk over a graph under a discipline: every station reachable from the source is recorded exactly once, every list entry is scanned exactly once, and the visit order is fixed by the service law of the frontier container — the queue’s or the stack’s.' },
      { term: 'breadth-first search (BFS)', def: 'the traversal whose frontier is a queue: the oldest waiting station is served first, so the walk spreads outward level by level — from Ambavane: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan.' },
      { term: 'depth-first search (DFS)', def: 'the traversal whose frontier is a stack: the newest discovery is pursued first, so the walk runs as deep as a fresh neighbour allows before it turns back — from Ambavane: Ambavane, Bhorgiri, Dhamane, Ekveera, Cheladi, Hadshi, Ghodegoan, Fagane.' },
      { term: 'frontier', def: 'the container holding the discovered-but-not-yet-visited stations — the ring queue in BFS, the call stack in DFS; the discipline that serves this container is the traversal’s order.' },
      { term: 'visit order', def: 'the sequence in which stations are recorded: for the queue, the order stations leave the ring; for the stack, the order frames are pushed — both pinned by the engine on the maintenance map’s lists.' },
      { term: 'level', def: 'the hop distance from the source — the census BFS hands back for free: level 0 Ambavane; level 1 Bhorgiri, Cheladi, Fagane; level 2 Dhamane, Ekveera, Hadshi, Ghodegoan — 1 + 3 + 4 = 8 stations, nothing farther than two tracks out.' },
      { term: 'marking', def: 'the stamp that keeps a traversal finite: a station is marked at first touch — on entering the ring for BFS, at the push for DFS — and a marked station is never enqueued or descended into again; without it, the ring of five walks a rider in circles.' },
      { term: 'tree edge', def: 'a track the walk rides down — from a visited station to a fresh neighbour: seven on the maintenance map, V − 1, chapter 5’s tree law resurfacing inside the graph; the other four tracks are scanned, never descended.' },
    ],
  },

  { kind: 'heading', text: 'Breadth-first — the queue’s discipline' },

  {
    kind: 'para',
    text: 'Chapter 4 built the ring queue for exactly this temperament: the station that enters first is served first, and the ring’s fairness is total — no waiter jumps the line. Breadth-first search is what happens when the frontier of a graph walk is that ring. The source station is marked and enqueued; then a heartbeat repeats until the ring is empty: the oldest waiter leaves — that departure is the visit — and its adjacency list is scanned once, left to right; every neighbour the scan finds unmarked is marked and enters at the tail. Nothing else happens, ever. The marking at the door is the detail that keeps the walk finite, and the ring’s fairness is the detail that keeps it level: because stations enter in the order they are discovered and leave in the order they entered, the walk cannot leapfrog a nearby station for a farther one — it finishes each ring of neighbours before it touches the next ring out.',
  },
  {
    kind: 'para',
    text: 'The heartbeat deserves its ledger, because every claim this lesson makes about the queue’s walk is read straight off it. The engine has run the walk over the pinned lists from Ambavane, and the table below is the trace, step by step: which station leaves the ring, what its list offered, and what the ring held afterwards. Two reading rules unlock the ledger. First, the visit order is the leaving order — Ambavane is visit 1 because it leaves first, and Ghodegoan is visit 8 because it leaves last. Second, a station can appear in the ring at most once, because it was marked at the door when it entered — so the ring’s contents are always a set of stations waiting for their first and only visit.',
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
    text: 'Read the ledger column by column and the structure falls out. The visit column prints the pinned order: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — level 0, then the three stations of level 1 in Ambavane’s list order, then the four stations of level 2 in the order they were first touched: Dhamane from Bhorgiri, Ekveera and Hadshi from Cheladi, Ghodegoan from Fagane. The ring column prints the frontier’s width: it grows to four stations after step 3 — Fagane, Dhamane, Ekveera, Hadshi — and stands at four again after step 4, and never more; the queue never needs to hold more than the two levels it straddles. And the scan column prints the discipline’s economy: steps 5 through 8 scan their lists and enqueue nothing, because by the time level 2’s stations leave the ring, every neighbour they could offer is already marked.',
  },
  {
    kind: 'figure',
    caption: 'The BFS frontier from Ambavane, banded: level 0 holds Ambavane alone; level 1 holds Bhorgiri, Cheladi and Fagane — exactly Ambavane’s list; level 2 holds Dhamane, Ekveera, Hadshi and Ghodegoan, with the enqueue numbers 1 through 8 stamped on the stations. The seven blue descents carry the frontier down a band; the four dashed tracks — Dhamane–Ekveera, Dhamane–Ghodegoan, Ghodegoan–Hadshi and Ekveera–Fagane — are walked, never descended through; the census strip sums 1 + 3 + 4 = 8: the whole network within two hops.',
    svg: ds83BfsWalkSvg(),
  },
  {
    kind: 'para',
    text: 'The bands are not a drawing convenience; they are a theorem wearing a picture. Every track on the map joins either two stations of one level or stations of adjacent levels — never a jump of two or more — because if a level-k station had a track to a station two levels deeper, the walk would have discovered the deeper one only one level below k through that very track, a contradiction. So the level of a station is exactly the number of tracks on the shortest ride from the source: the walk discovers nothing later than it must, and nothing earlier than it can. On this map the consequence is compact — the level census reads 1, 3, 4, and the deepest band is two hops out: the whole network lies within two rides of Ambavane. When the parcels desk asks how many tracks a parcel must ride to Ghodegoan, the walk has already answered: two — Ambavane → Fagane → Ghodegoan; and for Ekveera: two — Ambavane → Cheladi → Ekveera.',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'THE FRONTIER LEVELS — the queue’s walk is the level census',
    text: 'Run BFS from a source and every station v is assigned level(v) = level(its discoverer) + 1, with the source at level 0. On the maintenance map the census prints: level 0 — Ambavane; level 1 — Bhorgiri, Cheladi, Fagane; level 2 — Dhamane, Ekveera, Hadshi, Ghodegoan; sizes 1 + 3 + 4 = 8 (C02). Two facts make this a theorem and not a coincidence. The level of v is exactly the hop distance — the number of tracks on the shortest ride from the source — since every edge joins stations whose levels differ by at most one, no ride can reach v in fewer tracks, and the walk’s own discovery exhibits a ride in exactly that many. And the visit order completes each level before the next begins, so the leaving order reads the bands off aloud: 0, then 1, 1, 1, then 2, 2, 2, 2.',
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
      'Take the source and its pinned list: Ambavane is marked at the door and enqueued — the ring holds one station — and its list runs Bhorgiri, then Cheladi, then Fagane.',
      'So, step 1: Ambavane leaves (visit 1) and its scan finds all three neighbours fresh — Bhorgiri, Cheladi and Fagane enter in list order, filling level 1’s waiting places at a stroke.',
      'Now, steps 2 through 8 — the ring drains in strict entry order: Bhorgiri (visit 2) seats Dhamane; Cheladi (visit 3) seats Ekveera and Hadshi; Fagane (visit 4) seats Ghodegoan, its scan passing Ekveera by as already waiting; then Dhamane, Ekveera, Hadshi and Ghodegoan leave as visits 5 through 8, each scan finding every neighbour already marked — four visits, zero enqueues, the ring runs dry.',
      'Check the census: eight visits, twenty-two entry scans, the ring never wider than four — and the order Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan wearing levels 0, 1, 1, 1, 2, 2, 2, 2.',
      'Hence the reach: all eight stations — the whole network within two hops — and the inspector’s round is level-headed by construction: nearest band first, always.',
    ],
    answer: 'The queue’s walk: Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan — levels 1 · 3 · 4, the whole network within two hops of the source, at a bill of 8 visits and 22 scans.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why first in, first out IS breadth — the ring’s arithmetic',
    text: 'The queue does not try to be level-headed; it simply serves the oldest waiter, and the levels fall out. Watch the arithmetic. When Ambavane is dequeued, its three fresh neighbours enter behind one another; when Bhorgiri leaves next — it entered first — its fresh finds are two tracks out, but they enter behind Cheladi and Fagane, which entered earlier and are therefore served earlier. By induction on the leaving order, every station served before a level-2 station is level 0 or level 1 — the ring cannot serve a deeper station while a shallower one waits, because the shallower one entered earlier and the ring is fair. That is the whole proof: breadth is not a policy, it is what first in, first out computes. Chapter 4’s counter-discipline — serve the newest arrival first — would have produced the stack’s corridor instead, and that is exactly this lesson’s second half.',
  },
  {
    kind: 'para',
    text: 'The queue’s walk is now fully on the table: its order, its ledger, its levels, its bill of eight visits and twenty-two scans — and its one visible limitation, which is also its character. It is level-headed to a fault: it will not look past the nearest unvisited station while any nearer station waits, and its order reads like a well-organised round, nearest deliveries first. That is one temperament. The map has room for exactly one other — the temperament that takes the first fresh turn and follows it as far as it goes — and it belongs to a different container, one the book met in chapter 5: the stack.',
  },
]
