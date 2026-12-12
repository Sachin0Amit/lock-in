import type { Block } from '../../../src/data/library/types'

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
    text: 'Lesson 8.3 closed with the two walks, and both of them visited all eight stations: the queue’s breadth-first frontier recorded Ambavane, Bhorgiri, Cheladi, Fagane, Dhamane, Ekveera, Hadshi, Ghodegoan, and the stack’s depth-first corridor recorded its own eight — the same reachability under two disciplines, the whole network within two hops of Ambavane. But notice what both walks did to answer the reach question: they travelled. A traversal answers “can I get from here to there?” by actually going, station by station, track by track, and it answers it fresh every time it is asked. That is honest work, and it is expensive work — and the monsoon does not wait for honest work to finish. This year’s flood arrives in the night, takes four tracks with it, and leaves the office a question the walks would have to re-travel from scratch: what is still connected to what? The chapter’s last structure answers without travelling at all. It is a ledger of components — the **union-find**, the disjoint-set structure — and it keeps its answer near-constant, updated one track at a time by two of the oldest pieces of pointer craft in the book.',
  },
  {
    kind: 'para',
    text: 'The plan runs in five stops. First the flood itself: the monsoon severs four cross-zone tracks — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, Dhamane–Ghodegoan — and 7 of the 11 survive; the question is asked plainly: can the parcels still reach Ambavane? Second the structure: the disjoint set, the partition of the stations into components, with its two verbs — FIND, which names a station’s component, and UNION, which merges two components into one. Third the connectivity witness: the seven survivors walked union by union in the engine’s pinned order, every root named — six merges, and one REFUSED: Ambavane–Fagane, the ring’s closing track, whose two ends are already connected by the time it arrives. Fourth the component census: two components stand after the flood — the East pair [Dhamane, Ekveera] alone, and the six-station West+North still one — and the parcels question is answered station by station. Fifth the craft: FIND with path compression and UNION by rank, the near-constant bound named honestly as the inverse Ackermann $\\alpha(n)$, and the Kruskal doorstep — the union-find is the engine the Algorithms book’s minimum-spanning-tree ride runs on.',
  },
  {
    kind: 'para',
    text: 'Set the standing state before the flood is read. The world is the Amba Valley Railway’s maintenance map, exactly as lesson 8.1 drew it: eight stations — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — joined by eleven two-way tracks, the ring of five (Ambavane → Cheladi → Hadshi → Ghodegoan → Fagane → Ambavane) among them. The degree census still sums to 22 = 2 × 11, the handshake of lesson 8.1; the storages of 8.2 still hold the register — the 8 × 8 matrix with its 22 non-zero cells, the lists with their 22 entries; the walks of 8.3 still read those lists in their pinned order. And one more witness stands, from 8.1’s closing ledger: the full register walked track by track produced exactly 7 merging unions and 4 refusals, leaving one component of eight stations. Nothing in this lesson invents a number — the flood removes four pinned tracks, and everything else is counted from what remains.',
  },

  { kind: 'heading', text: 'The flood — four tracks severed, one question standing' },

  {
    kind: 'para',
    text: 'The monsoon broke heavier than the gangs planned for, and the water found the cross-zone tracks first. Four of them are gone by morning: Bhorgiri–Dhamane, the link from the west ridge down to the eastern valley; Cheladi–Ekveera, the middle-band drop into the same valley; Ekveera–Fagane, the eastern exit up to the ring’s eastern station; and Dhamane–Ghodegoan, the under-band arc that joined the two ends of the bottom row. Read that list once more and a shape appears: every severed track touches Dhamane or Ekveera — the two eastern stations together lose every link they had to the rest of the valley. The register falls from 11 tracks to 7, and what survives is worth naming slowly, because the whole lesson stands on it: the ring of five survives intact — none of the five ring tracks is on the severed list — and with it two off-ring bonds, Ambavane–Bhorgiri in the west and Dhamane–Ekveera in the east.',
  },
  {
    kind: 'figure',
    caption: 'The flood map: the four severed cross-zone tracks drawn as broken red lines, each with a break cross at its gap — Bhorgiri–Dhamane, Cheladi–Ekveera, Ekveera–Fagane, and the Dhamane–Ghodegoan under-band arc. The ring of five survives whole in blue; the two surviving off-ring bonds (Ambavane–Bhorgiri, Dhamane–Ekveera) are green. The station strokes carry the after-state — the East pair amber, the West+North six blue — and the census strip counts 11 − 4 = 7.',
    svg: ds84FloodSvg(),
  },
  {
    kind: 'para',
    text: 'Read the map the way the desk reads it — by what the ink still promises. Seven solid lines remain. Five of them close the ring: Ambavane–Cheladi, Cheladi–Hadshi, Hadshi–Ghodegoan, Ghodegoan–Fagane, Fagane–Ambavane — the loop lesson 8.1 named as the walk the tree forbids, and the flood could not touch it. The other two survivors run outward from the ring: Ambavane–Bhorgiri ties the western spur to the ring’s top station, and Dhamane–Ekveera ties the two eastern stations to each other and to nothing else. The four broken lines share the fate the colours show: they were the only tracks joining the eastern pair to anyone. Where the severed Ekveera–Fagane ink crosses the live Cheladi–Hadshi track, the drawing keeps lesson 8.1’s convention — a crossing of ink, never a junction; no station sits there, and no parcel changes trains there.',
  },
  {
    kind: 'para',
    text: 'The degree census, so useful in 8.1, prices the wound in one step. The handshake said every track is sighted at both its ends, so the full census summed to 22 = 2 × 11; severing a track removes one sighting at each of its two ends, four tracks remove eight sightings, and the wounded register sums to 22 − 8 = 14 = 2 × 7. The handshake survives the flood — as it must, since it counts the register, and the register is what changed. Station by station the subtraction runs in the table below: Dhamane and Ekveera each lose two of their three tracks, the four ring-side stations each lose one, and Ambavane and Hadshi lose none at all.',
  },
  {
    kind: 'table',
    caption: 'The after-flood degree census — the before-counts are 8.1’s pinned census; each severed track subtracts one sighting at each end. The wounded register sums to 14 = 2 × 7, and the handshake law holds on the survivors.',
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
    title: 'Illustration 1. The severance arithmetic, checked against the handshake',
    steps: [
      'Take the before-census from 8.1: the eight degrees are 3, 2, 3, 3, 3, 3, 3, 2 — Ambavane, Bhorgiri, Cheladi, Dhamane, Ekveera, Fagane, Ghodegoan, Hadshi — and they sum to 22 = 2 × 11.',
      'So, strike the four severed tracks, each at both ends: eight sightings leave the census — 22 − 8 = 14 — and since seven tracks remain, the handshake predicts 2 × 7 = 14 exactly.',
      'Now, read the station column: Dhamane falls 3 → 1 (only Ekveera remains to him), Ekveera falls 3 → 1 (only Dhamane), and Bhorgiri falls 2 → 1 (only Ambavane) — three stations now hang by a single track.',
      'Check the survivors’ degrees against the surviving tracks directly: Ambavane 3 (Bhorgiri, Cheladi, Fagane), Cheladi 2 (Ambavane, Hadshi), Fagane 2 (Ghodegoan, Ambavane), Ghodegoan 2 (Hadshi, Fagane), Hadshi 2 (Cheladi, Ghodegoan) — 3 + 1 + 2 + 1 + 1 + 2 + 2 + 2 = 14, and every sighting is accounted for.',
      'Hence the arithmetic and the handshake agree on the wounded register: 14 = 2 × 7, six even degrees and two odd — Dhamane and Ekveera at 1 each, an even count of odd degrees, as the lemma demands even now.',
    ],
    answer: 'The four severings remove 8 sightings: 22 − 8 = 14 = 2 × 7. After-degrees: Ambavane 3, Bhorgiri 1, Cheladi 2, Dhamane 1, Ekveera 1, Fagane 2, Ghodegoan 2, Hadshi 2 — three stations hanging by one track, and the handshake law intact on the survivors.',
  },
  {
    kind: 'para',
    text: 'Now the question, asked the way the railway asks it. The sorting office stands at Ambavane — the station every walk of 8.3 started from — and every evening the parcels gathered at the seven out-stations must ride in to it. The morning after the flood, the desk holds the wounded register and one question: can the parcels still reach Ambavane? Ask it seven times — once per origin — and it is a reachability question, the kind a traversal answers by travelling. Ask it once, and it is something better: which component holds Ambavane, and who else stands in it? That is a census question, and a census can be kept — updated track by track as tracks fail and reopen — without ever walking the map. The walks of 8.3 are the right tool for a one-off journey; the structure this lesson builds is the right tool for a network that keeps changing under the question.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The component, not the path, is the survival unit',
    text: 'A path is a fragile thing to ask about: between Dhamane and Ambavane the flood destroyed not one path but all of them at once, because it cut the two ends’ only bonds outward. What survives a flood — what any failure story should be told in — is the component: the maximal family of stations that can still reach one another. Reachability between two named stations reduces to one comparison, “are they in the same component?”, and a partition of eight stations answers every such question at once: 8 × 7 ordered pairs, one census. The union-find is exactly that census, kept current under arrival — and its whole craft is making the keeping cheap.',
  },

  { kind: 'heading', text: 'The disjoint-set structure — FIND and UNION' },

  {
    kind: 'para',
    text: 'The structure is a partition: the eight stations split into disjoint sets, one set per component, every station in exactly one. Before any track is read, the partition is eight singleton sets — every station its own component, the island count at 8, exactly where 8.1’s ledger began. The representation is one array and one discipline. The array is `parent`, one cell per station; the discipline is: **parent[x] tells x’s set-name-holder**. If parent[x] = x, the station x is a root — it holds the name of its own set. If parent[x] = y for some other y, then x belongs to whatever set y belongs to, and the way to ask is to follow the pointer. Chapter 3’s pointer craft rides again, in its lightest form: one pointer per station, no keys, no ordering, nothing but the pointing.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'disjoint-set structure', def: 'A partition of objects into non-overlapping sets, kept under two verbs — FIND names an object’s set, UNION merges two sets. Also called the union-find; this lesson’s ledger of components.' },
      { term: 'root', def: 'A station with parent[x] = x — the holder of its component’s name. The root is the set’s label, not its hub: which station ends up root is an accident of the walk, and the census does not care which one it is.' },
      { term: 'FIND', def: 'The naming verb: follow parent pointers from a station to its root and return the root. Two stations are connected exactly when their FINDs return the same root.' },
      { term: 'UNION', def: 'The merging verb: given two stations, FIND both roots; if the roots differ, re-point one root at the other — one write merges two components; if the roots match, the union is refused.' },
      { term: 'refused union', def: 'A union whose two ends already share a root — both stations already in one component, so the track between them is redundant connectivity: it closes a cycle. The refusal is how the structure sees a loop without walking one.' },
      { term: 'rank', def: 'A per-root counter, an upper bound on its tree’s height, used by the craft of section five: rank climbs only when two equal-rank trees merge, so a tree of rank r holds at least $2^{r}$ stations.' },
      { term: 'path compression', def: 'The FIND-side craft: after walking a station’s chain to the root, re-point every station visited on the walk directly at the root — the walked path flattened, so the next walk is one hop.' },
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
    note: 'The cost is the number of hops walked — the length of the chain from x to its root. The whole craft of this lesson is about shrinking that chain.',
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
    note: 'The bill is two FINDs plus one write. The re-pointing shown is the naive flavor — honest, correct, and shape-blind; section five names its danger and its two cures.',
  },
  {
    kind: 'para',
    text: 'Two honest notes on the first cuts, before any track is walked. First, there is an eager cousin that seems simpler: keep every station pointing directly at its component’s root, so FIND is one read. But then every UNION must rewrite the parent of every station on the absorbed side — the census is fast and the merging is a sweep, and on a register where unions dominate (the flood story is exactly such a register), the eager form pays a full sweep per merge. The lazy form above pays instead on FIND, and the craft of section five will shrink that bill until the two crafts together are near-constant on both verbs. Second, the refusal is not an error and not an accident of luck: it is a theorem in miniature — a refused union is a cycle witnessed from inside the structure, because “both ends share a root” is precisely “some path already joins them”. Lesson 8.1 met this on the full register, where four tracks were refused; the flood will make the refusal rare, and precious.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'THE DISJOINT-SET STRUCTURE — a partition under two verbs',
    text: 'A disjoint-set structure (the union-find) maintains a partition of n stations into disjoint components under two verbs: FIND(x) returns the root naming x’s component, and UNION(u, v) merges the components of u and v into one — or refuses, when the two already share a root, in which case the pair joining them is redundant connectivity. The storage is one parent pointer per station. The invariant: two stations are in the same component exactly when their FINDs return the same root. Equivalence is the quiet foundation — connected-to is reflexive, symmetric and transitive, so the components are the equivalence classes of the track relation, and the structure is nothing more than those classes kept addressable.',
  },
  {
    kind: 'para',
    text: 'The structure is on the table, the verbs are priced honestly, and the wounded register waits. What remains is the lesson’s centre: walk the seven survivors through the structure, one union at a time, every root named — and watch the flood’s answer assemble itself. Six of the seven will merge. One will be refused, and the refusal will be the ring’s own closing track, arriving last.',
  },
]
