import type { Block } from '../../../src/data/library/types'

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part A: the four builders —
   ds62SiftUpSvg() (Kiran 91’s two hops drawn on the tree, the swapped pairs
   named, the after-array below), ds62BuildLedgerSvg() (the i = 5…1 bottom-up
   plate with the swap count per pass and the 7-swap census),
   ds62ExtractSvg() (the extract walk — Jayant 26 promoted to the root, the
   two sift-down swaps with the chosen children named) and
   ds62NaiveVsBottomSvg() (the naive one-by-one 8 against the bottom-up 7,
   with the height census) — plus the FIRST third of the lesson: the sift
   discipline defined and the sift-up witness walked (pins B03/B03a: Kiran 91
   over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2), stopping under
   Indrayani 96; the insert ledger; the SIFT-UP pseudocode). */

/* ------------------------------------------------------------------ */
/* THE SIFT-UP WITNESS — the eleven-node tree: the built heap of ten    */
/* plus Kiran 91 fresh at index 11. The amber path overdraws her ride   */
/* 11 → 5 → 2 with hop badges, the root note marks the refused         */
/* comparison (91 < 96), the right panel is the walk ledger with the   */
/* parent arithmetic, and the strip below reads the heap after.        */
/* ------------------------------------------------------------------ */
function ds62SiftUpSvg(): string {
  const W = 1000
  const H = 560
  const nodeW = 84
  const nodeH = 26

  const px = [315, 205, 425, 150, 260, 370, 480, 95, 205, 315, 425]
  const py = [128, 206, 206, 284, 284, 284, 284, 362, 362, 362, 362]
  const names = [
    'Indrayani 96', 'Bhaskar 87', 'Gauri 74', 'Divya 65', 'Jayant 26',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8', 'Kiran 91',
  ]

  const edge = (a: number, b: number, color: string, wdt: number, dash: string): string =>
    '<line x1="' + px[a] + '" y1="' + py[a] + '" x2="' + px[b] + '" y2="' + py[b] +
    '" stroke="' + color + '" stroke-width="' + wdt + '"' +
    (dash === '' ? '' : ' stroke-dasharray="' + dash + '"') + '/>'

  const node = (i: number, fill: string, stroke: string, txt: string, bold: boolean, swdt: number): string =>
    '<rect x="' + (px[i] - nodeW / 2) + '" y="' + (py[i] - nodeH / 2) + '" width="' + nodeW + '" height="' + nodeH +
    '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + swdt + '"/>' +
    '<text x="' + px[i] + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="' +
    (bold ? '700' : '400') + '" fill="' + txt + '">' + names[i] + '</text>'

  const idx = (i: number): string =>
    '<circle cx="' + (px[i] - 54) + '" cy="' + py[i] + '" r="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="' + (px[i] - 54) + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'

  const badge = (cx: number, cy: number, num: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'

  const pairs = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10],
  ]
  let edges = ''
  for (const p of pairs) edges += edge(p[0], p[1], '#64748b', 1.2, '')
  const walk = edge(4, 10, '#d97706', 2, '') + edge(1, 4, '#d97706', 2, '')

  let nodes = ''
  for (let i = 0; i < 11; i++) {
    if (i === 10) nodes += node(i, '#059669', '#059669', '#ffffff', true, 1.6)
    else if (i === 4) nodes += node(i, '#e2e8f0', '#d97706', '#1e293b', true, 2)
    else if (i === 1) nodes += node(i, '#e2e8f0', '#7c3aed', '#1e293b', true, 2)
    else if (i === 0) nodes += node(i, '#e2e8f0', '#2563eb', '#1e293b', true, 1.6)
    else nodes += node(i, '#e2e8f0', '#64748b', '#334155', false, 1.2)
  }
  let idxs = ''
  for (let i = 0; i < 11; i++) idxs += idx(i)

  /* the heap after the sift, in index order 1…11 */
  const afterNames = [
    'Indrayani 96', 'Kiran 91', 'Gauri 74', 'Divya 65', 'Bhaskar 87',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8', 'Jayant 26',
  ]
  const afterRoles = [
    'plain', 'kiran', 'plain', 'plain', 'bhaskar', 'plain', 'plain', 'plain', 'plain', 'plain', 'jayant',
  ]
  let strip = ''
  for (let k = 0; k < 11; k++) {
    const x = 28 + k * 84
    const role = afterRoles[k]
    const fill = role === 'kiran' ? '#059669' : '#e2e8f0'
    const stroke = role === 'kiran' ? '#059669' : role === 'bhaskar' ? '#7c3aed' : role === 'jayant' ? '#d97706' : '#94a3b8'
    const txt = role === 'kiran' ? '#ffffff' : '#1e293b'
    const bold = role !== 'plain'
    strip +=
      '<rect x="' + x + '" y="492" width="84" height="30" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (bold ? 2 : 1) + '"/>' +
      '<text x="' + (x + 42) + '" y="511.5" text-anchor="middle" font-size="12" font-weight="' + (bold ? '700' : '400') + '" fill="' + txt + '">' + afterNames[k] + '</text>' +
      '<text x="' + (x + 42) + '" y="546" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The sift-up witness: the eleven-passenger heap drawn as a tree with Kiran 91 freshly appended at index 11 under Jayant 26 at index 5; the amber path shows Kiran riding two hops — first swapping with Jayant 26 from index 11 to 5, then with Bhaskar 87 from index 5 to 2 — before the root comparison 91 under 96 stops her under Indrayani, with the walk ledger and the after-array of eleven cells beside the tree." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The sift-up witness — Kiran 91 books the 11:40 and rides two hops</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The morning heap of ten gains its eleventh passenger at index 11; the emergency rides 11 → 5 → 2 and stops under the root Indrayani 96.</text>' +
    '<text x="16" y="78" font-size="13" font-weight="700" fill="#1e293b">THE TREE AT THE ARRIVAL — n = 11 · height ⌊log₂ 11⌋ = 3</text>' +
    edges +
    walk +
    nodes +
    idxs +
    badge(362, 310, 1) +
    badge(204, 245, 2) +
    '<text x="368" y="124" font-size="12" font-weight="700" fill="#2563eb">the stop — 91 &lt; 96</text>' +
    '<text x="16" y="404" font-size="12.5" font-weight="700" fill="#d97706">hop 1 — Kiran 91 ↔ Jayant 26 · the fresh leaf beats her parent at ⌊11/2⌋ = 5</text>' +
    '<text x="16" y="424" font-size="12.5" font-weight="700" fill="#d97706">hop 2 — Kiran 91 ↔ Bhaskar 87 · the parent at ⌊5/2⌋ = 2 gives way</text>' +
    '<text x="16" y="444" font-size="12.5" font-weight="700" fill="#2563eb">the stop — Indrayani 96 at ⌊2/2⌋ = 1 holds · Kiran settles at index 2</text>' +
    '<rect x="580" y="66" width="404" height="286" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="92" font-size="13" font-weight="700" fill="#1e293b">THE WALK — 2 SWAPS, 1 STOP</text>' +
    '<circle cx="612" cy="126" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>' +
    '<text x="632" y="130" font-size="12.5" font-weight="700" fill="#1e293b">Kiran 91 ↔ Jayant 26</text>' +
    '<text x="632" y="148" font-size="12" fill="#334155">⌊11/2⌋ = 5 · 91 &gt; 26 → swap · Jayant falls to 11</text>' +
    '<circle cx="612" cy="174" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2</text>' +
    '<text x="632" y="178" font-size="12.5" font-weight="700" fill="#1e293b">Kiran 91 ↔ Bhaskar 87</text>' +
    '<text x="632" y="196" font-size="12" fill="#334155">⌊5/2⌋ = 2 · 91 &gt; 87 → swap · Bhaskar falls to 5</text>' +
    '<circle cx="612" cy="222" r="10.5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="612" y="226.5" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">✓</text>' +
    '<text x="632" y="226" font-size="12.5" font-weight="700" fill="#1e293b">the stop — Indrayani 96 holds the root</text>' +
    '<text x="632" y="244" font-size="12" fill="#334155">⌊2/2⌋ = 1 · 91 &lt; 96 → no swap · Kiran stays at 2</text>' +
    '<line x1="596" y1="262" x2="968" y2="262" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="284" font-size="12.5" font-weight="700" fill="#1e293b">The insert’s bill: 2 swaps — of at most ⌊log₂ 11⌋ = 3 hops.</text>' +
    '<text x="596" y="304" font-size="12" fill="#334155">One parent comparison per level; no sibling is ever read.</text>' +
    '<text x="596" y="324" font-size="12" fill="#334155">Jayant 26 settles at index 11 · Bhaskar 87 at index 5.</text>' +
    '<text x="16" y="480" font-size="13" font-weight="700" fill="#1e293b">THE ARRAY AFTER THE SIFT — the heap of eleven, engine-verified:</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE BUILD-HEAP LEDGER PLATE — the scrambled arrival strip, the      */
/* five passes i = 5 … 1 with the children met, the larger child       */
/* chosen, the falling passenger’s path and the array after each       */
/* pass; amber chips count 1, 1, 1, 1 and 3 swaps, and the census       */
/* panel sums the 7-swap landing with the root read.                   */
/* ------------------------------------------------------------------ */
function ds62BuildLedgerSvg(): string {
  const W = 1000
  const H = 730

  const pill = (x: number, y: number, label: string, fill: string, txt: string, stroke: string): string => {
    const w = label.length * 6.4 + 18
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="20" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + txt + '">' + label + '</text>'
  }

  const start = [
    'Anaya 42', 'Bhaskar 87', 'Chinmay 19', 'Divya 65', 'Esha 8',
    'Farid 53', 'Gauri 74', 'Harsh 31', 'Indrayani 96', 'Jayant 26',
  ]
  let startStrip = ''
  for (let k = 0; k < 10; k++) {
    const x = 28 + k * 92
    startStrip +=
      '<rect x="' + x + '" y="88" width="92" height="30" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
      '<text x="' + (x + 46) + '" y="107.5" text-anchor="middle" font-size="12" fill="#1e293b">' + start[k] + '</text>' +
      '<text x="' + (x + 46) + '" y="134" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  const rows = [
    {
      i: 'i = 5', who: 'Esha 8',
      line: 'the only child, Jayant 26 at index 10, outranks the seat — swap · Esha falls 5 → 10 and rests, a leaf',
      after: 'after · 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8', chip: '1 swap',
    },
    {
      i: 'i = 4', who: 'Divya 65',
      line: 'children Harsh 31 at 8 and Indrayani 96 at 9 — the larger child wins · Divya falls 4 → 9, a leaf',
      after: 'after · 42 · 87 · 19 · 96 · 26 · 53 · 74 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 3', who: 'Chinmay 19',
      line: 'children Farid 53 at 6 and Gauri 74 at 7 — the larger child wins · Chinmay falls 3 → 7, a leaf',
      after: 'after · 42 · 87 · 74 · 96 · 26 · 53 · 19 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 2', who: 'Bhaskar 87',
      line: 'children Indrayani 96 at 4 and Jayant 26 at 5 — the larger wins · at 4 the children 31 and 65 sit under 87 · stop',
      after: 'after · 42 · 96 · 74 · 87 · 26 · 53 · 19 · 31 · 65 · 8', chip: '1 swap',
    },
    {
      i: 'i = 1', who: 'Anaya 42',
      line: 'children 96 at 2 and 74 at 3 → swap · 87 at 4 over 26 at 5 → swap · 65 at 9 over 31 at 8 → swap · Anaya falls 1 → 2 → 4 → 9',
      after: 'after · 96 · 87 · 74 · 65 · 26 · 53 · 19 · 31 · 42 · 8', chip: '3 swaps',
    },
  ]

  let ledger = ''
  for (let k = 0; k < 5; k++) {
    const y0 = 162 + k * 84
    const r = rows[k]
    const chipW = r.chip.length * 6.4 + 18
    const iw = r.i.length * 6.4 + 18
    ledger += pill(28, y0, r.i, '#2563eb', '#ffffff', '#2563eb')
    ledger += pill(28 + iw + 10, y0, r.who, '#e2e8f0', '#1e293b', '#64748b')
    ledger += '<text x="28" y="' + (y0 + 46) + '" font-size="12.5" fill="#1e293b">' + r.line + '</text>'
    ledger += '<text x="28" y="' + (y0 + 66) + '" font-size="12" fill="#64748b">' + r.after + '</text>'
    ledger +=
      '<rect x="' + (964 - chipW) + '" y="' + (y0 + 30) + '" width="' + chipW + '" height="20" rx="10" fill="#d97706"/>' +
      '<text x="' + (964 - chipW / 2) + '" y="' + (y0 + 44) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + r.chip + '</text>'
    if (k < 4) ledger += '<line x1="16" y1="' + (y0 + 76) + '" x2="984" y2="' + (y0 + 76) + '" stroke="#94a3b8" stroke-width="1"/>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The build-heap ledger: the scrambled ten-passenger arrival order repaired bottom-up, the loop walking the internal nodes from i = 5 down to i = 1 — Esha, Divya, Chinmay and Bhaskar each costing one swap and Anaya costing three — for a census of exactly seven swaps, with the landing heap named in the census panel." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The build-heap ledger — the scrambled morning repaired bottom-up</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The loop walks the internal nodes i = ⌊10/2⌋ = 5 down to 1; the leaf band 6…10 is skipped — every leaf is already a one-passenger heap.</text>' +
    '<text x="16" y="76" font-size="13" font-weight="700" fill="#1e293b">THE SCRAMBLED ARRIVAL — the morning list as the waitlist printed it</text>' +
    startStrip +
    ledger +
    '<rect x="16" y="596" width="968" height="112" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="622" font-size="13" font-weight="700" fill="#1e293b">THE CENSUS — 1 + 1 + 1 + 1 + 3 = 7 SWAPS · ⌊10/2⌋ = 5 PASSES · THE LEAF BAND 6…10 SKIPPED</text>' +
    '<text x="32" y="646" font-size="12" fill="#334155">each leaf is already a one-passenger heap — five passes the loop never pays</text>' +
    '<text x="32" y="668" font-size="12" fill="#334155">the landing heap — Indrayani 96 · Bhaskar 87 · Gauri 74 · Divya 65 · Jayant 26 · Farid 53 · Chinmay 19 · Harsh 31 · Anaya 42 · Esha 8</text>' +
    '<text x="32" y="690" font-size="12" font-weight="700" fill="#059669">the root reads in one probe — the morning’s most urgent passenger at index 1</text>' +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE EXTRACT WALK (solution figure) — the tree after the serve:      */
/* Jayant 26 promoted to the root, the amber sift-down path            */
/* 1 → 2 → 5 with hop badges, the stop above Esha 8, the vacated       */
/* berth 11 drawn dashed, the walk ledger with the chosen children     */
/* named, and the landing array below.                                  */
/* ------------------------------------------------------------------ */
function ds62ExtractSvg(): string {
  const W = 1000
  const H = 500
  const nodeW = 84
  const nodeH = 26

  const px = [315, 205, 425, 150, 260, 370, 480, 95, 205, 315]
  const py = [128, 206, 206, 284, 284, 284, 284, 362, 362, 362]
  const names = [
    'Jayant 26', 'Kiran 91', 'Gauri 74', 'Divya 65', 'Bhaskar 87',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8',
  ]

  const edge = (a: number, b: number, color: string, wdt: number, dash: string): string =>
    '<line x1="' + px[a] + '" y1="' + py[a] + '" x2="' + px[b] + '" y2="' + py[b] +
    '" stroke="' + color + '" stroke-width="' + wdt + '"' +
    (dash === '' ? '' : ' stroke-dasharray="' + dash + '"') + '/>'

  const node = (i: number, fill: string, stroke: string, txt: string, bold: boolean, swdt: number): string =>
    '<rect x="' + (px[i] - nodeW / 2) + '" y="' + (py[i] - nodeH / 2) + '" width="' + nodeW + '" height="' + nodeH +
    '" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + swdt + '"/>' +
    '<text x="' + px[i] + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="' +
    (bold ? '700' : '400') + '" fill="' + txt + '">' + names[i] + '</text>'

  const idx = (i: number): string =>
    '<circle cx="' + (px[i] - 54) + '" cy="' + py[i] + '" r="10.5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="' + (px[i] - 54) + '" y="' + (py[i] + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + (i + 1) + '</text>'

  const badge = (cx: number, cy: number, num: number): string =>
    '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">' + num + '</text>'

  const pill = (x: number, y: number, label: string, fill: string): string => {
    const w = label.length * 6.4 + 18
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="20" rx="10" fill="' + fill + '"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">' + label + '</text>'
  }

  const pairs = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9],
  ]
  let edges = ''
  for (const p of pairs) edges += edge(p[0], p[1], '#64748b', 1.2, '')
  const walk = edge(0, 1, '#d97706', 2, '') + edge(1, 4, '#d97706', 2, '')

  let nodes = ''
  for (let i = 0; i < 10; i++) {
    if (i === 0) nodes += node(i, '#d97706', '#d97706', '#ffffff', true, 1.6)
    else if (i === 1) nodes += node(i, '#059669', '#059669', '#ffffff', true, 1.6)
    else if (i === 4) nodes += node(i, '#e2e8f0', '#7c3aed', '#1e293b', true, 2)
    else if (i === 9) nodes += node(i, '#e2e8f0', '#2563eb', '#1e293b', true, 1.6)
    else nodes += node(i, '#e2e8f0', '#64748b', '#334155', false, 1.2)
  }
  let idxs = ''
  for (let i = 0; i < 10; i++) idxs += idx(i)

  const afterNames = [
    'Kiran 91', 'Bhaskar 87', 'Gauri 74', 'Divya 65', 'Jayant 26',
    'Farid 53', 'Chinmay 19', 'Harsh 31', 'Anaya 42', 'Esha 8',
  ]
  let strip = ''
  for (let k = 0; k < 10; k++) {
    const x = 28 + k * 92
    const role = k === 0 ? 'kiran' : k === 4 ? 'jayant' : k === 1 ? 'bhaskar' : 'plain'
    const fill = role === 'kiran' ? '#059669' : '#e2e8f0'
    const stroke = role === 'kiran' ? '#059669' : role === 'jayant' ? '#d97706' : role === 'bhaskar' ? '#7c3aed' : '#94a3b8'
    const txt = role === 'kiran' ? '#ffffff' : '#1e293b'
    const bold = role !== 'plain'
    strip +=
      '<rect x="' + x + '" y="426" width="92" height="30" rx="5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (bold ? 2 : 1) + '"/>' +
      '<text x="' + (x + 46) + '" y="445.5" text-anchor="middle" font-size="12" font-weight="' + (bold ? '700' : '400') + '" fill="' + txt + '">' + afterNames[k] + '</text>' +
      '<text x="' + (x + 46) + '" y="480" text-anchor="middle" font-size="12" fill="#64748b">' + (k + 1) + '</text>'
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="The extract-max walk: Indrayani 96 is served from the root, the last leaf Jayant 26 is promoted from index 11 into the root seat, and the sift-down takes two hops — Jayant swaps with the larger child Kiran 91 from index 1 to 2, then with the larger child Bhaskar 87 from index 2 to 5 — before stopping above his only child Esha 8, landing the heap with Kiran 91 at the root where Indrayani stood." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">The extract walk — the root served, the last leaf promoted</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">Serving Indrayani 96 empties the root; Jayant 26 rides 11 → 1 and sifts down exactly two hops before resting at index 5.</text>' +
    '<text x="16" y="78" font-size="13" font-weight="700" fill="#1e293b">THE TREE AFTER THE PROMOTION — n = 10 · Jayant 26 at the root, pending his sift</text>' +
    edges +
    walk +
    nodes +
    idxs +
    badge(234, 158, 1) +
    badge(204, 245, 2) +
    '<rect x="383" y="349" width="84" height="26" rx="5" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5 3"/>' +
    '<text x="425" y="366.5" text-anchor="middle" font-size="12" fill="#94a3b8">11 — empty</text>' +
    '<text x="315" y="396" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">the stop — only child Esha 8 · 26 &gt; 8</text>' +
    '<rect x="580" y="66" width="404" height="304" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="92" font-size="13" font-weight="700" fill="#1e293b">THE WALK — THE SERVE, TWO HOPS, THE STOP</text>' +
    pill(596, 106, 'serve', '#2563eb') +
    '<text x="656" y="120" font-size="12.5" font-weight="700" fill="#1e293b">Indrayani 96 leaves the root — one read</text>' +
    '<text x="656" y="138" font-size="12" fill="#334155">the desk’s whole point: the most urgent first</text>' +
    pill(596, 152, 'promote', '#7c3aed') +
    '<text x="669" y="166" font-size="12.5" font-weight="700" fill="#1e293b">Jayant 26 rides 11 → 1</text>' +
    '<text x="669" y="184" font-size="12" fill="#334155">one write — the complete shape stays gap-free</text>' +
    '<circle cx="612" cy="208" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">1</text>' +
    '<text x="632" y="212" font-size="12.5" font-weight="700" fill="#1e293b">hop 1 — Jayant 26 ↔ Kiran 91</text>' +
    '<text x="632" y="230" font-size="12" fill="#334155">children 91 and 74 — the larger wins · 1 → 2</text>' +
    '<circle cx="612" cy="252" r="10.5" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/>' +
    '<text x="612" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">2</text>' +
    '<text x="632" y="256" font-size="12.5" font-weight="700" fill="#1e293b">hop 2 — Jayant 26 ↔ Bhaskar 87</text>' +
    '<text x="632" y="274" font-size="12" fill="#334155">children 65 and 87 — the larger wins · 2 → 5</text>' +
    '<circle cx="612" cy="296" r="10.5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>' +
    '<text x="612" y="300.5" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">✓</text>' +
    '<text x="632" y="300" font-size="12.5" font-weight="700" fill="#1e293b">the stop — only child Esha 8 at 10</text>' +
    '<text x="632" y="318" font-size="12" fill="#334155">26 &gt; 8 → Jayant rests at index 5</text>' +
    '<line x1="596" y1="332" x2="968" y2="332" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="596" y="354" font-size="12.5" font-weight="700" fill="#1e293b">The bill: one read, 2 swaps — of at most ⌊log₂ 10⌋ = 3.</text>' +
    '<text x="16" y="414" font-size="13" font-weight="700" fill="#1e293b">THE HEAP AFTER THE EXTRACT — the pre-insert shape, Kiran at the root where Indrayani stood:</text>' +
    strip +
    '</svg>'
  )
}

/* ------------------------------------------------------------------ */
/* THE NAIVE-VS-BOTTOM PLATE (solution figure) — the same ten          */
/* arrivals two ways: LEFT the naive one-by-one insert path with       */
/* each arrival’s sift-up cost (0, 1, 0, 1, 0, 1, 1, 0, 3, 1 = 8);    */
/* RIGHT the bottom-up build’s five passes (1, 1, 1, 1, 3 = 7) with    */
/* the height census and the honest linear bound; the verdict strip    */
/* states the classes.                                                 */
/* ------------------------------------------------------------------ */
function ds62NaiveVsBottomSvg(): string {
  const W = 1000
  const H = 640

  const chip = (right: number, baseline: number, label: string): string => {
    const w = label.length * 6.4 + 14
    const hot = label !== '0'
    return '<rect x="' + (right - w) + '" y="' + (baseline - 13) + '" width="' + w + '" height="18" rx="9" fill="' +
      (hot ? '#d97706' : '#e2e8f0') + '" stroke="' + (hot ? '#d97706' : '#94a3b8') + '" stroke-width="1"/>' +
      '<text x="' + (right - w / 2) + '" y="' + (baseline + 1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' +
      (hot ? '#ffffff' : '#334155') + '">' + label + '</text>'
  }

  const naive = [
    ['1 · Anaya 42 — roots the empty heap', '0'],
    ['2 · Bhaskar 87 — over Anaya 42 · 2 → 1', '1'],
    ['3 · Chinmay 19 — under Bhaskar 87 at once', '0'],
    ['4 · Divya 65 — over Anaya 42 · 4 → 2', '1'],
    ['5 · Esha 8 — under Divya 65 at once', '0'],
    ['6 · Farid 53 — over Chinmay 19 · 6 → 3', '1'],
    ['7 · Gauri 74 — over Farid 53 · 7 → 3', '1'],
    ['8 · Harsh 31 — under Divya 65 at once', '0'],
    ['9 · Indrayani 96 — over Anaya, Divya, Bhaskar · 9 → 4 → 2 → 1', '3'],
    ['10 · Jayant 26 — over Esha 8 · 10 → 5', '1'],
  ]
  let left = ''
  for (let k = 0; k < 10; k++) {
    const y = 134 + k * 32
    left += '<text x="32" y="' + y + '" font-size="12" fill="#1e293b">' + naive[k][0] + '</text>' + chip(452, y, naive[k][1])
  }

  const passes = [
    ['i = 5 · Esha 8 falls 5 → 10', '1'],
    ['i = 4 · Divya 65 falls 4 → 9', '1'],
    ['i = 3 · Chinmay 19 falls 3 → 7', '1'],
    ['i = 2 · Bhaskar 87 falls 2 → 4', '1'],
    ['i = 1 · Anaya 42 falls 1 → 2 → 4 → 9', '3'],
  ]
  let right = ''
  for (let k = 0; k < 5; k++) {
    const y = 134 + k * 40
    right += '<text x="532" y="' + y + '" font-size="12" fill="#1e293b">' + passes[k][0] + '</text>' + chip(952, y, passes[k][1])
  }

  return (
    '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Two builds of the same ten-passenger list: on the left the naive one-by-one insert path with each arrival’s sift-up cost — zero, one, zero, one, zero, one, one, zero, three and one, eight swaps in all; on the right the bottom-up build’s five passes — one, one, one, one and three swaps, seven in all — with the height census showing why the build stays linear: half the tree is leaves and never enters the loop." xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, sans-serif">' +
    '<text x="16" y="26" font-size="14" font-weight="700" fill="#1e293b">Two builds of one morning — the naive insert path against the bottom-up repair</text>' +
    '<text x="16" y="46" font-size="12" fill="#64748b">The same ten arrivals, two disciplines: the one-by-one path spends 8 swaps; the bottom-up loop spends 7 — and the classes part wider than the counts.</text>' +
    '<rect x="16" y="66" width="468" height="444" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="32" y="92" font-size="13" font-weight="700" fill="#1e293b">THE NAIVE PATH — INSERT ONE BY ONE</text>' +
    '<text x="32" y="110" font-size="12" fill="#64748b">each arrival sifts up through the heap-so-far · 8 swaps in all</text>' +
    left +
    '<text x="32" y="466" font-size="12.5" font-weight="700" fill="#1e293b">the census — 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 swaps</text>' +
    '<text x="32" y="486" font-size="12" fill="#64748b">every arrival pays the height it meets — O(n log n) worst case</text>' +
    '<rect x="516" y="66" width="468" height="444" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
    '<text x="532" y="92" font-size="13" font-weight="700" fill="#1e293b">THE BOTTOM-UP REPAIR — i = 5 … 1</text>' +
    '<text x="532" y="110" font-size="12" fill="#64748b">the leaf band 6…10 never enters the loop · 7 swaps in all</text>' +
    right +
    '<rect x="532" y="320" width="436" height="152" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="548" y="344" font-size="12.5" font-weight="700" fill="#1e293b">THE HEIGHT CENSUS — why the loop is cheap</text>' +
    '<text x="548" y="366" font-size="12" fill="#334155">height 0: the five leaves, indices 6…10 — never processed</text>' +
    '<text x="548" y="388" font-size="12" fill="#334155">height 1: indices 3, 4, 5 · height 2: index 2 · height 3: the root</text>' +
    '<text x="548" y="410" font-size="12" fill="#334155">the budget: 3 · 1 + 1 · 2 + 1 · 3 = 8 — the walk spent 7</text>' +
    '<text x="548" y="432" font-size="12" fill="#334155">at most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k — half the tree is leaves</text>' +
    '<text x="548" y="458" font-size="12" font-weight="700" fill="#2563eb">Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — the honest linear bound</text>' +
    '<rect x="16" y="530" width="968" height="84" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>' +
    '<text x="32" y="554" font-size="13" font-weight="700" fill="#1e293b">THE VERDICT — ON TEN PASSENGERS: 8 AGAINST 7 · AND THE GAP GROWS WITH n</text>' +
    '<text x="32" y="578" font-size="12" fill="#334155">the naive path bills every arrival the height it meets; the build bills each node only its own height</text>' +
    '<text x="32" y="600" font-size="12" fill="#334155">most nodes stand low, so most sifts are short — O(n) against O(n log n), the gap the census widens</text>' +
    '</svg>'
  )
}

export const blocks62a: Block[] = [
  { kind: 'heading', text: 'The repair pair — one seat breaks, one walk heals' },

  {
    kind: 'para',
    text: 'Lesson 6.1 ended with a structure and a suspicion. The structure: the Amba Valley Railway’s monsoon waitlist, seated in an array as a complete binary tree, with every parent holding a priority score at least as high as both children — the max-heap property — so that the most urgent passenger of the morning sits at index 1, found in a single read. The suspicion: a waiting list is a living thing, not a museum exhibit. Passengers arrive without warning, the desk must serve the front of the queue over and over, and every arrival and every serve is a small act of vandalism committed against the heap property. This lesson is the repair manual. It names the two walks — one upward, one downward — that restore the property after each operation, and then it asks the deeper question the desk actually faces each morning: how do you build a heap from a scrambled arrival list in the first place?',
  },

  {
    kind: 'para',
    text: 'The two repairs are mirror images, and each is a walk along a single path. When a fresh passenger appends at the end of the array — cell n + 1, the next free berth — the property can break in exactly one place: the new leaf may outrank its parent at ⌊i/2⌋. The **sift up** repairs that. Compare the fresh leaf with its parent, and while the child outranks the parent, swap the pair and step up one level; the walk ends at the first parent that holds, or at the root.',
  },

  {
    kind: 'para',
    text: 'The mirror repair works downward. When a serve empties the root and the last leaf is promoted into the vacant seat, the property can likewise break in exactly one place: the promoted passenger may be outranked by a child. The **sift down** repairs that. Compare the walker with the larger of its two children at 2i and 2i + 1, and while a child outranks the walker, swap the pair and step down one level. Both walks touch one root-to-leaf path and nothing else, and both are capped by the height law of lesson 5.2 — at most ⌊log₂ n⌋ levels, which is 3 on the ten-passenger list.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'sift up', def: 'The insert’s repair: a fresh leaf at index i is compared with its parent at ⌊i/2⌋ and swapped upward while it outranks that parent — one comparison, at most one swap, per level.' },
      { term: 'sift down', def: 'The extract’s repair: a walker at index i is compared with the larger of its children at 2i and 2i + 1 and swapped downward while that child outranks it — the walk ends at a seat no child disputes.' },
      { term: 'the chosen child', def: 'The larger of the walker’s two children — the only child whose promotion keeps the sibling edge lawful as well as the parent edge.' },
      { term: 'the promotion', def: 'The extract’s first move: the array’s last passenger moves into the vacated root seat — one write that keeps the complete shape gap-free.' },
      { term: 'extract-max', def: 'The serve: read the root, remove it, promote the last leaf into the root, sift down — the most urgent passenger returned at logarithmic cost.' },
      { term: 'build-heap', def: 'The morning repair: heapify a scrambled array by sifting each internal node down, walking i from ⌊n/2⌋ to 1 — linear time, as this lesson’s last section proves.' },
      { term: 'heapify', def: 'The register’s name for a sift-down pass over one node — “heapify the subtree at i” — used loosely for the whole build as well.' },
      { term: 'swap ledger', def: 'This lesson’s bookkeeping: a table row per hop naming the two passengers swapped, the index arithmetic and the verdict — the walk made auditable.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sift discipline — repair along one path',
    text: 'An operation on a heap may break the heap property at exactly one seat: the insert at the fresh leaf, the extract at the promoted root. The repair is therefore local — a sequence of swaps along the single path from the broken seat toward the root (sift up) or toward the leaves (sift down). Nothing outside that path is read, and nothing outside it changes. This locality is the heap’s whole economy: a structure that can be broken at one seat is repaired along one path of length at most ⌊log₂ n⌋, which is why every verb the desk performs on a heap will price at O(log n).',
  },

  {
    kind: 'list',
    marker: 'disc',
    items: [
      'Sift up — direction: toward the root. Comparison: the fresh leaf against its parent at ⌊i/2⌋. Swap condition: the child outranks the parent. Stop: the first parent that holds, or the root itself.',
      'Sift down — direction: toward the leaves. Comparison: the walker against the larger of its children at 2i and 2i + 1. Swap condition: the chosen child outranks the walker. Stop: a seat no child outranks, or a seat with no children at all.',
      'The shared cap — both walks stay on one root-to-leaf path, and a complete tree of n nodes is only ⌊log₂ n⌋ levels tall: 3 on the ten-passenger list, so no sift of this lesson can run longer than three swaps.',
      'The shared price — one comparison per level met (two for the sift down, which must first rank the children against each other), at most one swap per level: O(log n) either way.',
    ],
  },

  {
    kind: 'para',
    text: 'The world gives the walks their passengers. The monsoon morning list holds ten waitlisted passengers, each with a priority score — the higher, the more urgent — and the desk’s heap stands as the bottom-up build of section four left it, engine-verified as a max-heap: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. How that heap came to be built from the scrambled arrival list, and why the build costs what it costs, is this lesson’s third act; for now it is simply the desk’s morning state. Into that state walks an emergency. Kiran, score 91, is a medical case the valley doctor has flagged for the 11:40 service — a booking whose urgency outranks almost the whole list at once. The desk appends her; the heap must absorb her; the sift-up witness is the story of that absorption.',
  },

  { kind: 'heading', text: 'The sift-up witness — Kiran books the 11:40' },

  {
    kind: 'para',
    text: 'The append is deliberately dull, and its dullness is the point. The heap holds ten passengers in cells 1 through 10, so the next free berth is cell 11, and the array grows by one write at its tail — the one place an array accepts a new element without moving anything else. The complete shape survives by construction: cell 11 is the right child of cell 5, the last berth of the bottom level, filled strictly left to right exactly as the complete-tree law of chapter 5 demands. The leaf band widens with it: lesson 6.1’s law put the leaves at ⌊n/2⌋ + 1 … n, and with n = 11 that is 6…11 — Kiran enters as a leaf, the freshest of six. Her parent computes in one step, ⌊11/2⌋ = 5, and that seat holds Jayant 26. The heap property is now broken in exactly one place — if it is broken at all — and the walk to repair it has begun before the clerk’s hand leaves the keyboard.',
  },

  {
    kind: 'para',
    text: 'The walk is two comparisons long, and each is a parent against a child. First: Kiran 91 against Jayant 26 at index 5. The child outranks the parent, 91 > 26, so the pair swaps — Kiran rises to index 5, and Jayant falls to index 11, taking the fresh leaf’s own berth. Second: her new parent computes as ⌊5/2⌋ = 2, the seat Bhaskar 87 holds, and again the child outranks the parent, 91 > 87, so the pair swaps — Kiran rises to index 2, beside Gauri 74 at index 3, and Bhaskar falls to index 5. Third: the parent of 2 is ⌊2/2⌋ = 1, the root, where Indrayani 96 sits — and 91 < 96. The comparison fails, the walk stops, and Kiran settles one seat under the root: two swaps, three comparisons, and the heap of eleven reads [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26].',
  },

  {
    kind: 'table',
    caption: 'The insert ledger — Kiran 91’s sift up, hop by hop. Every row names the parent seat, the comparison that decided it, and the swap that followed; the walk ends at the first parent the emergency could not outrank.',
    head: ['Hop', 'The parent at ⌊i/2⌋', 'The comparison', 'The swap', 'Kiran after'],
    rows: [
      ['the append', 'index 11 — the fresh berth', '91 seated under Jayant 26 at 5', 'none yet — the append itself', 'a leaf at index 11'],
      ['1', 'Jayant 26 at ⌊11/2⌋ = 5', '91 > 26 — the child outranks', 'Kiran 91 ↔ Jayant 26', 'index 5 · Jayant falls to 11'],
      ['2', 'Bhaskar 87 at ⌊5/2⌋ = 2', '91 > 87 — still outranks', 'Kiran 91 ↔ Bhaskar 87', 'index 2 · Bhaskar falls to 5'],
      ['the stop', 'Indrayani 96 at ⌊2/2⌋ = 1', '91 < 96 — the parent holds', 'none — the walk ends', 'index 2, beside Gauri 74 at 3, under the root'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 1. Kiran’s emergency rides two hops',
    steps: [
      'Take the built heap as the morning left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and the medical call: Kiran, score 91, booked for the 11:40.',
      'So, the append: the heap holds ten, so Kiran takes cell 11, the next free berth — n becomes 11, the leaf band widens to 6…11, and her parent computes as ⌊11/2⌋ = 5, the seat Jayant 26 holds.',
      'Now, the first comparison: 91 > 26, so the pair swaps — Kiran rises to index 5, and Jayant falls to index 11, the fresh leaf’s own berth.',
      'Check the second: the parent of 5 is ⌊5/2⌋ = 2, the seat Bhaskar 87 holds, and 91 > 87 — swap again: Kiran rises to index 2, Bhaskar falls to index 5. Then the parent of 2 is ⌊2/2⌋ = 1, the root Indrayani 96, and 91 < 96: the walk stops.',
      'Hence the landing: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — two swaps of a possible ⌊log₂ 11⌋ = 3, and the property holds at every seat touched: Kiran 91 above Divya 65 and Bhaskar 87; Bhaskar 87 above Esha 8 and Jayant 26; Indrayani 96 above Kiran 91 and Gauri 74.',
    ],
    answer: 'Two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — and the stop under Indrayani 96 at the root: the heap of eleven reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
  },

  {
    kind: 'figure',
    caption: 'Kiran 91’s insert witnessed on the tree: the emergency appends at index 11 under Jayant 26, and the amber path walks her two hops — hop 1 swapping Kiran 91 with Jayant 26 from index 11 to 5, hop 2 swapping Kiran 91 with Bhaskar 87 from index 5 to 2 — before the refused third comparison, 91 < 96, settles her at index 2 under the root Indrayani 96. The ledger names each swapped pair with its parent arithmetic, and the strip below reads the heap of eleven after the sift.',
    svg: ds62SiftUpSvg(),
  },

  {
    kind: 'para',
    text: 'Read the two panels against each other, because they hold one event in two notations. Every node of the tree carries its array index on a small disc — Kiran enters at 11 — and the amber path is exactly the index arithmetic made visible: 11 to 5 is “parent of 11”, 5 to 2 is “parent of 5”, and the blue note at the root marks the comparison the root won. The strip below reads the same heap in array notation: Kiran 91 at index 2, Bhaskar 87 displaced to index 5, Jayant 26 fallen to index 11. The tree and the array are one structure wearing two coats, and a swap in one is a swap in the other — a discipline every register trace will demand, since the examiner may hand you either coat and ask you to read the other.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-UP — the fresh leaf against its parent',
    lines: [
      { code: 'SIFT-UP(A, i)', note: 'the fresh passenger sits at index i — usually n, the cell just appended' },
      { code: '  while i > 1 and A[i].score > A[⌊i/2⌋].score', note: 'a parent exists, and the child outranks it' },
      { code: '    swap A[i] ↔ A[⌊i/2⌋]', note: 'the emergency rises one level — one swap' },
      { code: '    i ← ⌊i/2⌋', note: 'the walker follows the passenger upward' },
    ],
    note: 'Kiran 91’s insert: 91 > 26 swaps her over Jayant (11 → 5), 91 > 87 over Bhaskar (5 → 2), and 91 < 96 at the root ends the walk — 2 swaps, of at most ⌊log₂ 11⌋ = 3.',
  },

  {
    kind: 'para',
    text: 'The cost accounting is short because the path is short. Kiran’s walk made two swaps and three comparisons — one comparison per level met, including the one that refused — and the height law caps the whole bill: a complete tree of eleven passengers stands ⌊log₂ 11⌋ = 3 levels tall, so no sift-up on this heap can exceed three swaps. The worst case is the fresh maximum: had the morning’s emergency scored above Indrayani’s 96, the same walk would have continued past the root comparison and seated the newcomer at index 1 after three swaps. In general the insert costs at most ⌊log₂ n⌋ swaps — O(log n) — and that is the whole reason the heap can absorb a booking without re-sorting anything: the repair is priced by the height, and the height is priced by the logarithm.',
  },

  {
    kind: 'formula',
    name: 'The insert’s price',
    latex: '\\text{sift-up swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'One parent comparison per level, at most one swap per level: Kiran’s insert paid 2 swaps of a possible ⌊log₂ 11⌋ = 3 — and a fresh maximum would have paid all 3, riding to the root.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'No sibling is ever compared',
    text: 'Kiran’s walk never once looked at Gauri 74, though the two end the morning side by side at indices 2 and 3. This is not an omission but the law: the heap property is vertical — parent against child — and two siblings impose no obligation on each other whatsoever. A trace that “fixes” a sibling pair has misunderstood the structure; a candidate who compares Kiran with Gauri before comparing her with Bhaskar has invented a horizontal heap property that does not exist. The register’s heapify traces test exactly this: every comparison in a lawful sift is between a seat and its parent, or between two children for the purpose of choosing the larger — never a sibling pair compared to repair each other.',
  },

  {
    kind: 'para',
    text: 'So the insert is priced, witnessed and closed: one append, two swaps, three comparisons, and the property holds everywhere — read the touched chain and it says 96 over 91, 91 over 87 and 65, 87 over 8 and 26. But the desk’s day runs in both directions, and the more surprising walk is the other one. Serving the root removes the most urgent passenger — the heap’s entire purpose — and the repair that follows promotes the least prepared passenger in the structure into its most demanding seat. The next section watches that promotion and the two swaps that tame it.',
  },
]
