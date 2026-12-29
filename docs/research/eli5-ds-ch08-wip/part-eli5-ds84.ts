import type { Lesson } from '../../src/data/library/types'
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


export const lesson84: Lesson = {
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
