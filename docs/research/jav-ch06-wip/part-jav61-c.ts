import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE COST TABLE as a drawn board: the four container  */
/* groups and their O(1) / O(log n) / O(n) cells — the price list the  */
/* exam asks cold.                                                     */
/* ------------------------------------------------------------------ */

function jav61CostSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 466" role="img" aria-label="The cost board — the O-table census. Four lanes, one per container group. Lane one, ArrayList, the grown-at-the-end array: indexed get at O(1), middle insert at O(n) — the slide; the roster’s door. Lane two, LinkedList, the doubly linked chain: the ends at O(1), indexed get at O(n) — the walk; the waiting list’s door. Lane three, HashSet and LinkedHashSet, the hash-table doors: contains at O(1), order either hash or the linked strip; the catalog’s door. Lane four, TreeSet and TreeMap, the sorted doors: every operation at O(log n), keys and elements kept sorted; the altitude ledger’s door. The legend prices the three tags: O(1) constant, O(log n) logarithmic, O(n) linear. The strip states the discipline: first the family, then the door, then the price.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the cost board — the O-table census the exam asks cold</text>`)
  // the legend
  parts.push(`<rect x="110" y="36" width="56" height="22" rx="6" fill="#059669"/>`)
  parts.push(`<text x="138" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(1)</text>`)
  parts.push(`<text x="176" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">constant</text>`)
  parts.push(`<rect x="290" y="36" width="80" height="22" rx="6" fill="#7c3aed"/>`)
  parts.push(`<text x="330" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(log n)</text>`)
  parts.push(`<text x="378" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">logarithmic</text>`)
  parts.push(`<rect x="540" y="36" width="56" height="22" rx="6" fill="#d97706"/>`)
  parts.push(`<text x="568" y="51" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#ffffff">O(n)</text>`)
  parts.push(`<text x="604" y="51" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">linear</text>`)
  // the four lanes
  const lanes: { y: number; name: string; sub: string; chips: { label: string; tone: string }[]; trade: string[] }[] = [
    {
      y: 70,
      name: 'ArrayList',
      sub: 'the grown-at-the-end array',
      chips: [
        { label: 'indexed get — O(1)', tone: '#059669' },
        { label: 'middle insert — O(n)', tone: '#d97706' },
      ],
      trade: ['the slide — insert at a slot and every', 'later element moves one step', 'the roster’s door: order kept, get O(1)'],
    },
    {
      y: 156,
      name: 'LinkedList',
      sub: 'the doubly linked chain',
      chips: [
        { label: 'the ends — O(1)', tone: '#059669' },
        { label: 'indexed get — O(n)', tone: '#d97706' },
      ],
      trade: ['the walk — an index is not an address;', 'the chain is walked from an end', 'the waiting list’s door: ends O(1)'],
    },
    {
      y: 242,
      name: 'HashSet · LinkedHashSet',
      sub: 'the hash-table doors',
      chips: [
        { label: 'contains — O(1)', tone: '#059669' },
        { label: 'order: hash / insertion', tone: '#64748b' },
      ],
      trade: ['the hash picks the bucket, equals', 'confirms — the 3.2 contract rides', 'the catalog’s door: contains O(1)'],
    },
    {
      y: 328,
      name: 'TreeSet · TreeMap',
      sub: 'the sorted doors — the tree',
      chips: [
        { label: 'every operation — O(log n)', tone: '#7c3aed' },
        { label: 'keys and elements sorted', tone: '#64748b' },
      ],
      trade: ['the tree climbs logarithmic steps and', 'answers firstKey and lastKey', 'the altitude ledger’s door: sorted'],
    },
  ]
  for (const lane of lanes) {
    parts.push(`<rect x="24" y="${lane.y}" width="192" height="76" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="120" y="${lane.y + 26}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${lane.name}</text>`)
    parts.push(`<text x="120" y="${lane.y + 46}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${lane.sub}</text>`)
    parts.push(`<rect x="232" y="${lane.y + 8}" width="176" height="28" rx="6" fill="#e2e8f0" stroke="${lane.chips[0].tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="320" y="${lane.y + 27}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.chips[0].label}</text>`)
    parts.push(`<rect x="232" y="${lane.y + 42}" width="176" height="28" rx="6" fill="#e2e8f0" stroke="${lane.chips[1].tone}" stroke-width="1.5"/>`)
    parts.push(`<text x="320" y="${lane.y + 61}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${lane.chips[1].label}</text>`)
    parts.push(`<text x="440" y="${lane.y + 26}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.trade[0]}</text>`)
    parts.push(`<text x="440" y="${lane.y + 44}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${lane.trade[1]}</text>`)
    parts.push(`<text x="440" y="${lane.y + 62}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${lane.trade[2]}</text>`)
  }
  // the law strip
  parts.push(`<rect x="20" y="416" width="760" height="42" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="442" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">first the family, then the door, then the price — the recognition the exam asks cold</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FAIL-FAST TIMELINE: the for-each remove        */
/* refused at the next hidden-iterator step, the Iterator’s own         */
/* remove accepted.                                                    */
/* ------------------------------------------------------------------ */

function jav61FailFastSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 338" role="img" aria-label="The fail-fast timeline — one walk, two endings. Top lane, the trap: the for-each begins and the hidden iterator reads the change count; the body removes the match through the plan itself, so the container bumps its count; the next iterator step compares the counts and they disagree; the walk dies with ConcurrentModificationException. Bottom lane, the legal door: the Iterator walk with hasNext and next; the match is removed through the iterator’s own remove, so both counts bump together; the walk continues with the counts in agreement; the plan completes with Rajgad gone and no exception. The strip states the rule: one writer or all readers — never a structural change through the container mid-walk.">`)
  parts.push(`<defs><marker id="jav61cArrow" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the fail-fast timeline — one walk, two endings</text>`)
  // lane A — the trap
  parts.push(`<text x="400" y="58" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">THE TRAP — remove through the container</text>`)
  const trapBoxes: { x: number; w: number; lines: string[] }[] = [
    { x: 24, w: 160, lines: ['the for-each begins', 'the hidden iterator', 'reads the change count'] },
    { x: 208, w: 160, lines: ['the body removes it', 'through the plan itself', '— the count bumps'] },
    { x: 392, w: 160, lines: ['the next iterator step', 'compares the counts', '— they disagree'] },
    { x: 576, w: 204, lines: ['Concurrent', 'ModificationException', '— the walk dies here'] },
  ]
  for (let i = 0; i < trapBoxes.length; i++) {
    const b = trapBoxes[i]
    const stroke = i === 3 ? '#dc2626' : '#94a3b8'
    parts.push(`<rect x="${b.x}" y="70" width="${b.w}" height="64" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="96" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b.lines[0]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="114" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.lines[1]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="128" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${i === 3 ? '#dc2626' : '#64748b'}">${b.lines[2]}</text>`)
  }
  parts.push(`<line x1="186" y1="102" x2="204" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="370" y1="102" x2="388" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="554" y1="102" x2="572" y2="102" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  // lane B — the legal door
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">THE LEGAL DOOR — the Iterator’s own remove</text>`)
  const legalBoxes: { x: number; w: number; lines: string[] }[] = [
    { x: 24, w: 160, lines: ['the Iterator walk', 'hasNext, then next', '— the same loop, shown'] },
    { x: 208, w: 160, lines: ['a match is found', 'it.remove is called', '— the iterator’s door'] },
    { x: 392, w: 160, lines: ['both counts bump', 'together — they agree', 'the walk continues'] },
    { x: 576, w: 204, lines: ['the plan completes', 'Rajgad gone, the walk', 'finished — no exception'] },
  ]
  for (let i = 0; i < legalBoxes.length; i++) {
    const b = legalBoxes[i]
    const stroke = i === 3 ? '#059669' : '#94a3b8'
    parts.push(`<rect x="${b.x}" y="186" width="${b.w}" height="64" rx="8" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5"/>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="212" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">${b.lines[0]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="230" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${b.lines[1]}</text>`)
    parts.push(`<text x="${b.x + b.w / 2}" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="${i === 3 ? '#059669' : '#64748b'}">${b.lines[2]}</text>`)
  }
  parts.push(`<line x1="186" y1="218" x2="204" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="370" y1="218" x2="388" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  parts.push(`<line x1="554" y1="218" x2="572" y2="218" stroke="#64748b" stroke-width="1.5" marker-end="url(#jav61cArrow)"/>`)
  // the law strip
  parts.push(`<rect x="20" y="268" width="760" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="292" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">fail-fast: one writer or all readers — never a structural change through the container mid-walk</text>`)
  parts.push(`<text x="400" y="314" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the for-each remove is refused; the Iterator’s own remove is the legal door</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE BUCKET BOARD CASH: the 3.2 proof reborn as     */
/* the sets’ key discipline — with the override both Kalsubai copies   */
/* land in one bucket (1 entry); without it, two buckets (the bug).     */
/* ------------------------------------------------------------------ */

function jav61BucketSvg(): string {
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 376" role="img" aria-label="The bucket board — the 3.2 proof as the sets’ key discipline. Left panel, with the override: two chips k1 and k2, both Kalsubai at 1,646 metres, send arrows into the SAME bucket of an eight-cell board; the bucket holds both, equals confirms the match, and the note reads: the hash lands both in one bucket; equals confirms; add returns false; size 1 — the honest set. Right panel, without the override: the identity hash codes differ, so k1 lands in one bucket and k2 in another; equals is never asked; the note reads: the identity codes differ — two buckets, equals never asked; size 2 — contains will lie. The strip states the law: the hash picks the bucket, equals confirms inside it; override equals and hashCode together, from the same fields — records generate the pair free.">`)
  parts.push(`<text x="400" y="22" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the bucket board — the 3.2 proof as the sets’ key discipline</text>`)
  // left panel — with the override
  parts.push(`<rect x="24" y="40" width="366" height="254" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>`)
  parts.push(`<text x="207" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">WITH the override — the honest set</text>`)
  parts.push(`<rect x="60" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="130" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k1 Kalsubai 1,646</text>`)
  parts.push(`<rect x="210" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="280" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k2 Kalsubai 1,646</text>`)
  parts.push(`<line x1="130" y1="94" x2="210" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="280" y1="94" x2="232" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  for (let i = 0; i < 8; i++) {
    const x = 34 + i * 42
    const stroke = i === 4 ? '#059669' : '#94a3b8'
    parts.push(`<rect x="${x}" y="116" width="38" height="80" rx="4" fill="#e2e8f0" stroke="${stroke}" stroke-width="${i === 4 ? 2.0 : 1.0}"/>`)
    parts.push(`<text x="${x + 19}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="221" y="134" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k1</text>`)
  parts.push(`<text x="221" y="152" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">k2</text>`)
  parts.push(`<text x="221" y="169" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#059669">equals true</text>`)
  parts.push(`<text x="207" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the hash lands both in ONE bucket; equals confirms</text>`)
  parts.push(`<text x="207" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">add returns false — size 1, the honest set</text>`)
  parts.push(`<text x="207" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the record generates the pair — this cannot forget</text>`)
  // right panel — without the override
  parts.push(`<rect x="410" y="40" width="366" height="254" rx="10" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="593" y="62" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">WITHOUT — the silent bug</text>`)
  parts.push(`<rect x="446" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="516" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k1 Kalsubai 1,646</text>`)
  parts.push(`<rect x="596" y="74" width="140" height="20" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.0"/>`)
  parts.push(`<text x="666" y="88" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#1e293b">k2 Kalsubai 1,646</text>`)
  parts.push(`<line x1="516" y1="94" x2="526" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  parts.push(`<line x1="666" y1="94" x2="700" y2="114" stroke="#334155" stroke-width="1.5"/>`)
  for (let i = 0; i < 8; i++) {
    const x = 436 + i * 42
    const stroke = i === 2 || i === 6 ? '#dc2626' : '#94a3b8'
    parts.push(`<rect x="${x}" y="116" width="38" height="80" rx="4" fill="#e2e8f0" stroke="${stroke}" stroke-width="${i === 2 || i === 6 ? 2.0 : 1.0}"/>`)
    parts.push(`<text x="${x + 19}" y="186" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">${i}</text>`)
  }
  parts.push(`<text x="535" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k1</text>`)
  parts.push(`<text x="707" y="158" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">k2</text>`)
  parts.push(`<text x="593" y="222" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the codes differ — TWO buckets, equals never asked</text>`)
  parts.push(`<text x="593" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#1e293b">size 2 — and contains will lie later</text>`)
  parts.push(`<text x="593" y="268" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the hand-written class that forgot hashCode</text>`)
  // the law strip
  parts.push(`<rect x="20" y="308" width="760" height="56" rx="8" fill="#1e293b"/>`)
  parts.push(`<text x="400" y="332" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">the hash picks the bucket — equals confirms inside it: both questions must agree</text>`)
  parts.push(`<text x="400" y="354" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#ffffff">override equals and hashCode together, from the same fields — records generate the pair free</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks61c: Block[] = [
  {
    kind: 'heading',
    text: 'The cost board and the discipline close',
  },
  {
    kind: 'para',
    text: 'Every price this lesson has quoted traces to one fact: the shape of the container’s innards. The ArrayList answers an indexed get at O(1) because an array turns a position into an address by arithmetic; it pays O(n) for a middle insert because a gap in an array can only be opened by sliding everything after it. The LinkedList inverts the trade because a chain opens a gap by re-pointing two links, but has no arithmetic inside, so an index means a walk at O(n). The hash doors answer contains at O(1) because the hash code does the finding and one bucket holds the candidates. The tree doors charge O(log n) because a balanced tree halves its remaining territory at every step, and they hand back sorted walks for free. None of this is theory to memorise — it is the shape made audible, and the board below is the whole census on one plate.',
  },
  {
    kind: 'figure',
    caption: 'The cost board. Four lanes: ArrayList with indexed get O(1) and middle insert O(n) — the slide; LinkedList with the ends O(1) and indexed get O(n) — the walk; the hash doors with contains O(1) and their two order laws; the sorted doors with every operation O(log n) and the keys kept sorted. The legend prices the three tags — constant, logarithmic, linear — and the strip states the recognition discipline the exam asks cold.',
    svg: jav61CostSvg(),
  },
  {
    kind: 'table',
    caption: 'The O-table census — the cost table to carry into the exam room, priced on the club’s own four jobs.',
    head: ['Container', 'The cheap operation', 'Price', 'The trade it pays'],
    rows: [
      ['ArrayList', 'indexed get — the position is arithmetic', 'O(1)', 'middle insert or remove O(n) — the slide'],
      ['LinkedList', 'insert and remove at the ends', 'O(1)', 'indexed get O(n) — the walk'],
      ['HashSet · LinkedHashSet', 'contains — the hash picks the bucket', 'O(1)', 'hash order, or the linked strip for insertion order'],
      ['TreeSet · TreeMap', 'contains · get and put — the tree climb', 'O(log n)', 'kept sorted, on every single operation'],
    ],
  },
  {
    kind: 'para',
    text: 'Read the board the way the exam reads it — given a job, name the family; given the family, name the door; given the door, quote the cell — and the club’s four jobs all pass the test. The roster is an ArrayList of 5 — order kept, the third joiner Chetan at O(1), a mid-season insert priced at the slide. The catalog is a HashSet — the two Kalsubai copies collapsed to 1 entry, contains at O(1), no order promised. The trails by altitude are a TreeMap — the sorted walk Rajgad 1,318 to Kalsubai 1,646, each put at O(log n), firstKey and lastKey answering the extremes. The waiting list is a Queue face — LinkedList’s second face or the ArrayDeque door — serving first-in-first-out with both ends at O(1). Four jobs, four doors, and every price on the board.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The OCA/OCP recognition — three standing shapes',
    text: 'The which-collection-for-this-job question hands you a scenario and asks for the door: a unique-ID lookup is a Map; a keep-the-order sequence is a List; a duplicate rejection is a Set. The O-table question quotes a cell cold: indexed get on an ArrayList, contains on a HashSet, anything on a TreeSet — and the wrong options swap rows. The order-law question asks which container keeps insertion order (List, LinkedHashSet, LinkedHashMap), which keeps sorted order (TreeSet, TreeMap), and which promises nothing (the plain hash doors). All three shapes are predictable, trainable, and worth every drill — they are the fastest points on the paper.',
  },
  {
    kind: 'para',
    text: 'Now the trap — the one every Java program meets in its first year. The committee wants every reference to Rajgad struck from the weekend plan, and the natural draft is a for-each loop with a remove inside it: walk the plan, and on a match, call remove on the plan. The draft compiles without a whisper — that is what makes the trap famous. It dies at run time, at the very next step of the walk, with ConcurrentModificationException: a thirty-one character name that boils down to one sentence — the walk and the container disagreed about what changed. The for-each body is welcome to read; it is not welcome to restructure the thing it is walking.',
  },
  {
    kind: 'algorithm',
    title: 'The trap — a remove through the container, mid-walk',
    lines: [
      { code: 'List<String> plan = new ArrayList<>();', note: 'the weekend plan from the List census' },
      { code: 'plan.add("Kalsubai");', note: 'the walk order as planned' },
      { code: 'plan.add("Rajgad");', note: 'the trail to be struck' },
      { code: 'plan.add("Harishchandragad");', note: 'three entries' },
      { code: 'for (String trail : plan) {', note: 'ch. 2’s for-each — an iterator in disguise' },
      { code: '  if (trail.equals("Rajgad")) {', note: 'the match is found on the second visit' },
      { code: '    plan.remove(trail);', note: 'compiles clean — and the container bumps its count' },
      { code: '  }', note: '' },
      { code: '}', note: 'the NEXT hidden-iterator step refuses the walk' },
    ],
    note: 'The exception name is worth reading slowly: ConcurrentModificationException — 31 characters, and "concurrent" here does not mean threads. It means concurrent in the plain English sense: a change happening alongside the walk, behind the iterator’s back. One thread is entirely enough to trigger it.',
  },
  {
    kind: 'para',
    text: 'The mechanism is a counting discipline, and it is beautifully simple. Every collection keeps a count of its structural changes — each add and remove that alters its shape. Every iterator, at birth, remembers the count of the collection it is walking. At every step, the iterator checks whether its remembered count still matches the collection’s count; the moment they disagree, it throws rather than continue over a floor that moved. The design verdict is called fail-fast: refuse loudly and immediately, rather than limp on with a corrupted walk — skipping an element here, repeating one there, and handing back a quietly wrong census. A crash you can trace beats a wrong answer you trusted.',
  },
  {
    kind: 'para',
    text: 'The legal door was in the room all along. The Iterator interface — the thing the for-each hides — carries its own remove method, and that remove is the one the counting discipline trusts: it restructures the collection and updates the counts together, so the walk and the container never disagree. The pattern is explicit where the for-each was implicit: ask the iterator for the next element, decide, and if the element must go, tell the ITERATOR, not the container. The modern shortcut is removeIf — a one-line door that takes exactly the kind of lambda 4.2’s functional census introduced, applies the test per element, and performs every removal behind the counting discipline’s back never once.',
  },
  {
    kind: 'algorithm',
    title: 'The legal doors — the Iterator’s remove, and removeIf',
    lines: [
      { code: 'Iterator<String> it = plan.iterator();', note: 'the hidden iterator, made visible' },
      { code: 'while (it.hasNext()) {', note: 'the for-each’s machinery, spelled out' },
      { code: '  if (it.next().equals("Rajgad")) {', note: 'next() first — remove must follow a visit' },
      { code: '    it.remove();', note: 'THE legal door — both counts bump together' },
      { code: '  }', note: '' },
      { code: '}', note: 'the walk completes: Kalsubai, Harishchandragad remain' },
      { code: 'plan.removeIf(trail -> trail.equals("Rajgad"));', note: 'the modern one-liner — 4.2’s lambda, cashed' },
    ],
    note: 'The it.remove call must follow a next — calling it before any visit, or twice in a row, is refused with IllegalStateException. The removeIf version is the 21st-century spelling: one line, no visible iterator, and the counting discipline is honoured by the library itself.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The fail-fast law — one writer or all readers',
    text: 'You may attach as many iterators to a collection as you like, provided all of them only read. Or you may attach one iterator and let it write — through the iterator’s own remove, the one door that keeps the counts in step. What you may never do is restructure the container through its own methods while any walk is in flight — the exception is the design working, not a bug in your loop. The same law guards the map views: remove through a keySet view reaches the map, and the map’s own clear mid-walk is the same refusal.',
  },
  {
    kind: 'para',
    text: 'And with the iterator standing visible at last, the lesson’s quiet reveal can be made explicit. The for-each loop of ch. 2 — the one that walked the roster, the km array, the fees, every flat census of this book — was an iterator in disguise all along. For any Collection, the compiler translates the for-each into the exact while loop of the legal door: ask hasNext, fetch next, run the body, repeat. The interface that makes this possible is Iterable — one abstract method, iterator — and every Collection extends it, which is why the for-each opens on every list, set and queue in the library. Ch. 2’s arrays are the one exception that proves the boundary: an array is not a Collection and not Iterable, and the compiler translates their for-each into a plain indexed loop instead. Two translations, one syntax — the loop never showed its machinery, and now the census has.',
  },
  {
    kind: 'terms',
    items: [
      {
        term: 'Iterator',
        def: 'The between-elements cursor of a walk: hasNext asks, next visits and advances, remove deletes the last visited element — the one removal door the counting discipline trusts.',
      },
      {
        term: 'Iterable',
        def: 'The one-method interface (iterator) that makes a type eligible for the for-each loop. Every Collection extends it; an array does not, and its for-each compiles to an indexed loop instead.',
      },
      {
        term: 'Fail-fast',
        def: 'The design verdict of the collections: an iterator that detects a structural change it did not make throws ConcurrentModificationException immediately, rather than continue a silently corrupted walk.',
      },
      {
        term: 'ConcurrentModificationException',
        def: 'The 31-character refusal thrown when a container is restructured through its own methods while an iterator walks it. "Concurrent" means alongside the walk — one thread is enough.',
      },
      {
        term: 'Legacy collections',
        def: 'The 1995 doors — Vector, Stack and Hashtable — kept for compatibility with old code and never chosen for new code. Their modern replacements are ArrayList, the ArrayDeque door and HashMap.',
      },
    ],
  },
  {
    kind: 'para',
    text: 'One census remains: the three doors from 1995. The first release of Java shipped a small set of container classes — Vector, Stack, Hashtable — and when the full collections framework arrived with Java 1.2, those doors were kept so that existing code would keep compiling. Kept is the operative word: the framework’s own advice is to leave them in the museum. Every Vector method is synchronized, which sounds careful and is really a tax — the single-threaded club pays for thread-safety it never asked to use, and the ArrayList does the same job without the toll. Hashtable carries the same tax on the map side, where the HashMap works untaxed. Stack is the saddest of the three: it extends Vector, of all parents, so the push-and-pop discipline is welded onto a class that still permits inserts and removes anywhere — a stack that can be un-stacked from the middle is not a stack, and the ArrayDeque door serves the discipline honestly.',
  },
  {
    kind: 'table',
    caption: 'The legacy census — the 1995 doors, their modern successors, and the one-sentence refusal.',
    head: ['The 1995 door', 'The modern door', 'Why never chosen new'],
    rows: [
      ['Vector', 'ArrayList', 'every method synchronized — a tax the single-threaded program pays for nothing'],
      ['Stack', 'the ArrayDeque door', 'it extends Vector — insert-anywhere operations leak into a push-and-pop discipline'],
      ['Hashtable', 'HashMap', 'the same synchronized tax on the map side, with the same cure'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The 1995 doors — compatibility is a promise, not a recommendation',
    text: 'The collections framework did not arrive in Java’s first release; it arrived with Java 1.2, and the older classes were already load-bearing in the world’s running code. Deleting them was never an option — Java’s compatibility promise is close to absolute — so Vector, Stack and Hashtable stay in the library, working exactly as they did. The honesty the library adds is in the naming: nothing new needs them, and the census this lesson built is the replacement plan. Learn their names for the exam question that asks "which class should new code avoid", and for reading the older codebases every working programmer eventually inherits.',
  },
  {
    kind: 'para',
    text: 'The census closes where the chapter opens out. This lesson owned the containers themselves — the two families, the three censuses with their orders and their prices, the fail-fast discipline, and the iterator that was under every loop the club ever wrote. Lesson 6.2 turns the census into a pipeline: the streams, where the same roster is filtered, mapped and collected without a single visible loop — the two guides Asha and Esha priced at 4,800 in fees, the whole-roster terminals counting 5 and summing 10,400 with the honest mean 2,080, and ch. 5.2’s Files.lines revealed as a stream source that was hiding in plain sight. Lesson 6.3 prices the absence honestly with the Optional box. And the doorstep beyond the chapter is ch. 7’s concurrency, where this entire census is made thread-safe at last — the concurrent collections, waiting one chapter out. The Data Structures volume on this shelf owns the theory of every structure this census named; this book owns the Java of them, and the Java of them is now on the board.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'What to carry out of the census',
    text: 'Three sentences survive the quiz and serve the career. First: choose by family — sequence, membership, pairing or service — because no door inside a family can answer another family’s question. Second: price the door before you commit — the O-table is short, and the wrong door is the bug that ships. Third: respect the walk — the for-each is an iterator, the iterator counts, and the only removal it trusts is its own. Everything else in this lesson — the views, the firstKey and lastKey ends, the legacy museum — hangs off those three hooks.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The two-family split — which statement is the true one?',
        options: [
          'A Map is not a Collection: it pairs keys with values, and its keys reach the for-each world only through the keySet, values and entrySet views',
          'Every container in the library descends from Collection, Map included — a Map is just a Collection of pairs',
          'A Map is a Collection of values, and its keys are only indexes, discarded once the pairs are filed',
          'List, Set and Map are all subinterfaces of Collection; only Queue stands outside the family',
          'A Map implements Iterable directly, which is why the for-each loop can walk its entries',
        ],
        answer: 0,
        explain: 'Right: the framework has two fundamental roots, Collection and Map, and they are separate — a Collection receives elements one at a time through add, while a Map receives pairs through put and answers lookups through get; the only bridge is the views, three live windows that behave like collections. The first distractor is the classic lie the exam trades on: the pair shape is precisely why a Map stands outside, and the entrySet view is how its pairs reach the Collection world. The second discards the one half the map is disciplined about — the keys are the lookup identity, hashed or compared and never thrown away, while the values are the half the map never compares. The third invents a hierarchy the framework does not have: Map implements no Collection interface at all. The last distractor names the wrong interface: a Map is not Iterable, and the for-each opens on its keySet view, never on the map itself.',
      },
      {
        q: 'The season desk reads the third joiner from the roster container every single day. Which container-and-price pair is the honest one?',
        options: [
          'LinkedList — indexed get at O(1), because the links answer by position',
          'ArrayList — indexed get at O(log n), because the search halves each step',
          'HashSet — contains at O(1), and it keeps the joining order',
          'ArrayList — indexed get at O(1), with the joining order kept forever',
          'TreeSet — indexed get at O(1), with the members held sorted',
        ],
        answer: 3,
        explain: 'Right: the roster is a List job — an ArrayList of 5 keeps the joining order Asha, Bala, Chetan, Divya, Esha forever, and get(2) answers Chetan by arithmetic on the underlying array at O(1). The first option pairs the wrong door with a price it never offers — a chain has no arithmetic, so an index means the O(n) walk. The second quotes the tree’s price for the array’s operation — the array does not halve anything; it computes the address. The third is the wrong family twice over: a set has no positions and therefore no third joiner at all, and a HashSet promises no order, so the joining sequence would be gone. The fifth fails the same way plus one — a TreeSet has no indexed get, and the sorted walk it offers is by the members’ comparison, not their joining order.',
      },
      {
        q: 'A for-each walk over the weekend plan calls plan remove on the match, mid-walk. What happens?',
        options: [
          'The match is removed and the walk continues cleanly to the end',
          'It compiles, and the next hidden-iterator step throws ConcurrentModificationException — the legal door is the Iterator’s own remove',
          'It does not compile: the compiler forbids calling remove on a container inside its own for-each loop',
          'It throws IllegalStateException at once, because remove is simply not allowed on a List',
          'The match is removed and the walk silently skips one later element, finishing one element short',
        ],
        answer: 1,
        explain: 'Right: the body is welcome to call anything, so the draft compiles — and the moment the container’s own remove bumps the structural count, the hidden iterator finds its remembered count out of step and throws ConcurrentModificationException at its very next question, a 31-character refusal; the Iterator’s own remove (or the removeIf one-liner) is the door that keeps the counts together. The first option describes exactly the crash it denies — this is the trap, not the behaviour. The compile-error option gets the stage wrong, and that is the trap’s whole fame: the compiler is silent, and the surprise is at run time. The IllegalStateException option names a real exception but the wrong occasion — that exception is the iterator’s complaint about remove called before any next, not the mid-walk restructuring. The last option is the design’s rejected alternative: the library chooses a loud crash over a quiet skip precisely so that no census ever finishes one element short without anyone noticing.',
      },
      {
        q: 'The trails live in a TreeMap keyed on altitude. What does a walk over the keys visit, and what do firstKey and lastKey answer?',
        options: [
          'Insertion order — Kalsubai 1,646 first if it was put first; firstKey 1,646, lastKey 1,318',
          'Ascending key order — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646; firstKey 1,318, lastKey 1,646',
          'Descending key order — Kalsubai 1,646 down to Rajgad 1,318; firstKey 1,646, lastKey 1,318',
          'Hash order — no promise at all; and firstKey and lastKey refuse to answer on a map',
          'Alphabetical order by trail name — Harishchandragad, Kalsubai, Rajgad; firstKey Harishchandragad',
        ],
        answer: 1,
        explain: 'Right: the TreeMap keeps its keys in the keys’ own order, so keyed on altitude the walk visits Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — the 4,386-metre census in one ascending walk — with firstKey answering 1,318 (Rajgad) and lastKey 1,646 (Kalsubai). The first option is the LinkedHashMap’s law wearing a TreeMap’s name, and it even misprices the ends: insertion order on the club’s ledger arrived scrambled, and firstKey always answers the lowest key, not the first put. The third inverts the direction — the sorted doors walk ascending by default; the figure’s arrows climb. The fourth hands the tree the hash door’s non-promise and takes away the tree’s bonus: the whole point of the sorted family is that it promises the exact order the hash family refuses, and firstKey and lastKey are its two reliable extremes. The fifth sorts the wrong field — the map is keyed on altitude, so trail names never enter the walk at all.',
      },
      {
        q: 'A HashSet of Trail holds two constructions of the same Kalsubai — same name, same altitude, same fee — with equals and hashCode both generated by the record. What does the set hold?',
        options: [
          '2 entries — objects are objects, and a set compares identity, never content',
          '2 entries — a HashSet never consults hashCode, only the arrival order of the adds',
          'An exception is thrown — the duplicate add is refused loudly',
          '1 entry — because the default hashCode from Object was used, and it agrees on both copies',
          '1 entry — both copies hash to the same bucket, equals confirms the match inside it, and the second add returns false',
        ],
        answer: 4,
        explain: 'Right: the record generates equals and hashCode from the same components, so both constructions compute the same code, land in the same bucket, compare equal inside it, and the second add is refused with a false return — the set holds 1 entry, the 3.2 proof cashed. The first option describes the world the record overrode: identity equality is Object’s default, and the club left it behind in ch. 3. The second inverts the machinery — the hash is consulted FIRST, because it picks the bucket before equals is ever asked; that order is the whole proof. The third names the wrong refusal channel: sets decline duplicates silently, with a boolean return — a set’s add never throws on a duplicate. The fourth credits the wrong hashCode: Object’s default computes from identity, so the two constructions would carry different codes, land in different buckets, and leave the set holding 2 entries with a contains that lies — the silent bug, not the honest collapse.',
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
            q: 'The committee writes down four jobs for the 2027 season. Place each on its family and door, and quote the order law and the headline price: (a) the roster, which must keep joining order and answer "who joined third?"; (b) the permit catalog, which must hold one entry per real trail however often the day-log repeats one; (c) the fee desk, which must answer a trail’s permit fee from its name; (d) the cancellation waiting list, which serves first-come-first-served.',
            solution: [
              'Take the census discipline in order — family first, door second, price third — and read each job for the shape of its question.',
              'So, (a) is a sequence question: the List family, ArrayList door — the insertion order law keeps Asha, Bala, Chetan, Divya, Esha on every walk, get(2) answers Chetan at O(1), and a mid-list insert pays the O(n) slide.',
              'Now, (b) is a uniqueness question: the Set family, HashSet door — the add consults the hash first, and with the Trail record’s generated contract the two Kalsubai copies collapse to 1 entry, contains answering at O(1) with no order promised.',
              'Check, (c) is a pairing question: the Map family, which is not a Collection at all — a HashMap keyed on the trail name answers Rajgad with 400 at O(1); keyed on altitude instead, a TreeMap walks sorted at O(log n) per put.',
              'Hence, (d) is a service question: the Queue shape — the LinkedList’s Queue face or the ArrayDeque door — adding at the tail and serving at the head, both ends at O(1), the first-in-first-out law kept by the shape itself.',
            ],
            answer: '(a) ArrayList — order kept, indexed get O(1). (b) HashSet — duplicates collapse to 1, contains O(1). (c) HashMap (or TreeMap for the sorted keys) — get by key O(1), the sorted door O(log n). (d) A Queue door — both ends O(1), first in first out.',
          },
          {
            q: 'Three map doors receive the same three puts in the same scrambled order: Kalsubai at altitude 1,646 first, then Rajgad at 1,318, then Harishchandragad at 1,422. Predict the walk of (a) a HashMap keyed on altitude, (b) a LinkedHashMap keyed on altitude, (c) a TreeMap keyed on altitude — and state firstKey and lastKey for the TreeMap, with the census the three keys total together.',
            solution: [
              'Take the arrival order as the ground truth: Kalsubai 1,646 was put first, Rajgad 1,318 second, Harishchandragad 1,422 third — deliberately scrambled.',
              'So, (a) the HashMap makes no promise at all: its keys sit wherever their codes filed them, the walk visits in the table’s own arrangement, and no prediction is honest — the non-promise is the answer.',
              'Now, (b) the LinkedHashMap keeps insertion order: the walk visits Kalsubai 1,646, then Rajgad 1,318, then Harishchandragad 1,422 — the arrival order preserved by the linked strip while lookups stay O(1).',
              'Check, (c) the TreeMap keeps key order: the walk visits ascending — Rajgad 1,318, then Harishchandragad 1,422, then Kalsubai 1,646 — with firstKey answering 1,318 (Rajgad) and lastKey answering 1,646 (Kalsubai), the two ends read straight off the tree.',
              'Hence the census: the three altitudes together total $1{,}318 + 1{,}422 + 1{,}646 = 4{,}386$ metres — the sorted walk gathers the whole ledger in one pass, whatever order the puts arrived in.',
            ],
            answer: '(a) Hash order — no promise. (b) Kalsubai 1,646, Rajgad 1,318, Harishchandragad 1,422 — insertion order. (c) Rajgad 1,318, Harishchandragad 1,422, Kalsubai 1,646 — ascending; firstKey 1,318, lastKey 1,646; the census totals 4,386 metres.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Bala leaves the club mid-season. A draft walks the roster with ch. 2’s for-each loop and calls the roster’s own remove on the match. (a) What exactly does the walk do, and why? (b) Explain the counting mechanism behind the refusal. (c) Give the two legal doors for the removal. (d) What does the roster hold after the legal removal, and what does the fee ledger read?',
            solution: [
              'Take the draft at face value first: it compiles cleanly, because the for-each body may call any method — the trap is a run-time ambush, never a compile error, which is exactly why it is exam-famous.',
              'So, (a) the walk begins with the hidden iterator reading the roster’s structural count; the match finds Bala; the roster’s own remove restructures the list and bumps the count; the very next iterator step compares its remembered count with the roster’s, finds them out of step, and throws ConcurrentModificationException — the 31-character refusal.',
              'Now, (b) the mechanism: every collection counts its structural changes, and every iterator is born remembering the count of the collection it walks; disagreement means someone restructured the container behind the iterator’s back, and the fail-fast design throws immediately rather than continue a silently corrupted walk.',
              'Check, (c) the two legal doors: the Iterator’s own remove — visible iterator, hasNext then next, then it.remove, both counts bumped together — and the one-line removeIf, the 4.2 lambda cashed, which the library performs inside the discipline.',
              'Hence, (d) after the legal removal the roster of 4 walks Asha, Chetan, Divya, Esha — the insertion order law holds for everyone who remains — and the fee ledger reads $10{,}400 - 1{,}800 = 8{,}600$ rupees, Bala’s 1,800 struck from the 2026 census.',
            ],
            answer: 'The draft compiles and dies mid-walk with ConcurrentModificationException — the iterator’s count and the roster’s count disagree after the container’s own remove. The legal doors are the Iterator’s own remove and removeIf. After the legal removal: Asha, Chetan, Divya, Esha — 4 members, fees 8,600 rupees.',
            figures: [
              {
                caption: 'The fail-fast timeline. Top lane: the for-each begins, the hidden iterator reads the change count, the body removes through the container, the counts disagree at the next step, and the walk dies with ConcurrentModificationException. Bottom lane: the Iterator walk removes through the iterator’s own remove, both counts bump together, and the plan completes with no exception. The strip states the law: one writer or all readers.',
                svg: jav61FailFastSvg(),
              },
            ],
          },
          {
            q: 'Build the permit catalog as a HashSet of Trail: add the three real trails — Kalsubai 1,646 at fee 500, Rajgad 1,318 at 400, Harishchandragad 1,422 at 450 — and then a second construction of Kalsubai with the same three components. (a) What does each add return, and what does size read? (b) Walk the mechanism. (c) The ghost question: a hand-written class that overrides equals but forgets hashCode — what changes? (d) Which set door keeps the day register in arrival order, and what does a TreeSet of the three trail names walk?',
            solution: [
              'Take the adds in order: the first Kalsubai returns true, Rajgad true, Harishchandragad true, and the second Kalsubai construction returns false — refused as a duplicate, silently, with a boolean and never an exception.',
              'So, (a) size reads 3: the two constructions of the real Kalsubai collapsed to 1 entry, one per real trail, which is the catalog’s entire job.',
              'Now, (b) the mechanism: the record generates equals and hashCode from the same components, so both Kalsubai constructions compute the same code and land in the same bucket; there, equals is asked and confirms the match; the add is refused. The hash picks the bucket — equals confirms inside it — and both questions must agree.',
              'Check, (c) the ghost: without the hashCode override, Object’s identity code makes the two constructions differ, so they land in different buckets, equals is never consulted at all, and the catalog holds 4 entries — the silent bug, with a contains that will lie about a visibly present trail, exactly the 3.2 proof.',
              'Hence, (d) the day register is the LinkedHashSet’s job — insertion order kept on every walk — and a TreeSet of the three names walks alphabetical, String’s natural order: Harishchandragad, then Kalsubai, then Rajgad.',
            ],
            answer: 'The adds return true, true, true, false; size reads 3 — the two Kalsubais collapsed in one bucket with equals confirming. Without the hashCode override the set holds 4 and contains lies. The day register keeps arrival order on a LinkedHashSet; a TreeSet of the names walks Harishchandragad, Kalsubai, Rajgad.',
            figures: [
              {
                caption: 'The bucket board. Left: with the override, both Kalsubai constructions land in the same bucket, equals confirms the match inside it, and the set holds 1 entry — size 1, the honest set. Right: without the override, the identity codes differ, the copies land in two buckets, equals is never asked, and the set holds both — size 2, with a contains that will lie. The strip states the law the sets and maps ride.',
                svg: jav61BucketSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Price the season desk’s three standing jobs and choose the doors. (a) Daily: print the third joiner from the roster of 5. (b) Weekly: slot a new walk into position 2 of the weekend plan. (c) Constantly: the cancellation waiting list — join at the back, serve at the front. Then (d): the desk also wants the fee ladder — 2,400, 1,800, 2,000, 1,800, 2,400 — kept as one container of numbers; name the element type, explain why, and give the ladder’s total and honest mean.',
            solution: [
              'Take each job by its dominant operation, because the door is priced for the operation the job performs constantly, not the ones it performs rarely.',
              'So, (a) the third joiner is an indexed read — the ArrayList answers Chetan at O(1), the position pure arithmetic; the LinkedList would charge the O(n) walk, because an index is not an address in a chain.',
              'Now, (b) the position-2 insert prices the ArrayList at O(n) — the slide, every later plan entry moving one slot — and the LinkedList is no rescue here: its advertised O(1) is for work at a position already held, which in practice means the ends, so an index-based insert still walks.',
              'Check, (c) the waiting list is a Queue job — the LinkedList’s Queue face or the ArrayDeque door — join at the tail and serve at the head, both ends O(1), the first-in-first-out law kept by the shape itself.',
              'Hence, (d) the ladder is a List of Integer — five boxes on the shelf — because a List of int does not exist: a type parameter is a reference type, 4.3’s two worlds standing, with the int 2,400 boxed on the way in and unboxed on the way out. The five fees total 10,400 rupees with the honest mean 2,080 — the census rides the boxes unchanged.',
            ],
            answer: '(a) ArrayList — indexed get O(1). (b) ArrayList at O(n) for the slide, and the LinkedList’s O(1) only at held positions — the ends. (c) A Queue door — both ends O(1). (d) A List of Integer, never a List of int — five boxes totalling 10,400, mean 2,080.',
          },
          {
            q: 'The dues desk builds a Map of String to Integer for the five members: Asha 2,400, Bala 1,800, Chetan 2,000, Divya 1,800, Esha 2,400. (a) Is a Map a Collection? (b) How does the for-each loop open on this desk at all? (c) What does get answer for a key that was never put? (d) The club’s archive code from the 1990s used Vector, Stack and Hashtable — name each one’s modern door and give the one-sentence refusal. (e) What do the three views hand back?',
            solution: [
              'Take the build first: five puts file the five fees — 2,400, 1,800, 2,000, 1,800, 2,400 — and the ledger the desk holds totals 10,400 rupees, the 2026 fee census.',
              'So, (a) no — a Map is not a Collection: it lives in the separate family, receiving pairs through put and answering lookups through get, never add or an iterator of its own.',
              'Now, (b) the for-each opens on a VIEW: the keySet view hands the five member names to the loop as a Set, or the entrySet view hands the pairs — the map itself is never the thing walked.',
              'Check, (c) get on an absent key answers null — the return-value honesty problem the club priced in ch. 3 and that lesson 6.3’s Optional box will carry properly; every caller must remember the check.',
              'Hence, (d) the legacy refusal: Vector gives way to ArrayList — every Vector method is synchronized, a tax a single-threaded program pays for nothing; Stack gives way to the ArrayDeque door — Stack extends Vector, so insert-anywhere operations leak into a push-and-pop discipline; Hashtable gives way to HashMap — the same tax on the map side. All three are kept for compatibility since the framework arrived, and never chosen new.',
              'Check, (e) the three views: keySet hands back the keys as a Set — unique, because keys are; values hands back the values as a plain Collection, where duplicates are welcome — two 1,800s and two 2,400s live here honestly; entrySet hands back the pairs themselves, each answering getKey and getValue.',
            ],
            answer: '(a) A Map is not a Collection. (b) Through a view — keySet or entrySet. (c) null — the problem 6.3’s Optional carries. (d) Vector → ArrayList, Stack → the ArrayDeque door, Hashtable → HashMap — synchronized taxes and the wrong bloodline, kept but never chosen. (e) keySet a Set of keys, values a Collection with duplicates welcome, entrySet the pairs.',
          },
        ],
      },
    ],
  },
]
