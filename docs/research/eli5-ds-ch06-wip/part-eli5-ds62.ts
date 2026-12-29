import type { Lesson } from '../../src/data/library/types'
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
  { kind: 'heading', text: 'The repair pair — one seat breaks, one small walk heals it' },

  {
    kind: 'para',
    text: 'Lesson 6.1 left us with a structure and a suspicion. First, the structure. The Amba Valley Railway’s monsoon waitlist sits in an array. The array looks like a complete binary tree. Every parent holds a priority score at least as high as both children. That rule is the **max-heap property**. So the most urgent passenger of the morning sits at index 1. One read finds her. That is the whole prize of the heap shape. Now the suspicion. A waiting list is a living thing, not a museum exhibit. Passengers arrive without warning. The desk must serve the front of the queue over and over. And every arrival, and every serve, is a small act of vandalism against the heap property. This lesson is the repair manual. It names the two walks that restore the property after each operation. One walk goes up. One walk goes down. Then it asks the deeper question the desk really faces each morning: how do you build a heap from a scrambled arrival list in the first place?',
  },

  {
    kind: 'para',
    text: 'The two repairs are mirror images of each other. Each one is a walk along a single path. Picture a fresh passenger joining the end of the array. She takes cell n + 1, the next free berth. Now the property can break in exactly one place. The new leaf may outrank her parent at ⌊i/2⌋. The **sift up** is the repair for that. Here is the whole trick. Compare the fresh leaf with her parent. While the child outranks the parent, swap the pair. Then step up one level. Compare, swap, step up. That is the whole dance. The walk ends at the first parent that holds. Or it ends at the root.',
  },

  {
    kind: 'para',
    text: 'The mirror repair works the other way: downward. A serve empties the root. The last leaf is promoted into the vacant seat. Now the property can break in exactly one place again. The promoted passenger may be outranked by a child. The **sift down** is the repair for that. Compare the walker with the larger of its two children at 2i and 2i + 1. While a child outranks the walker, swap the pair and step down one level. Both walks touch one root-to-leaf path, and nothing else. Both are capped by the height law of lesson 5.2. A walk is at most ⌊log₂ n⌋ levels long. On the ten-passenger list, that is 3. Three levels, so at most three swaps. The tree is short, so every repair is short.',
  },

  {
    kind: 'terms',
    items: [
      { term: 'sift up', def: 'The insert’s repair. A fresh leaf at index i is compared with its parent at ⌊i/2⌋. While it outranks that parent, it is swapped upward. One comparison per level, and at most one swap per level.' },
      { term: 'sift down', def: 'The extract’s repair. A walker at index i is compared with the larger of its children at 2i and 2i + 1. While that child outranks it, the walker is swapped downward. The walk ends at a seat no child disputes.' },
      { term: 'the chosen child', def: 'The larger of the walker’s two children. Only this child’s promotion keeps the sibling edge lawful, as well as the parent edge. In this lesson’s walk, that is Kiran first, then Bhaskar.' },
      { term: 'the promotion', def: 'The extract’s first move. The array’s last passenger moves into the vacated root seat. One write — and the complete shape stays gap-free.' },
      { term: 'extract-max', def: 'The serve. Read the root, remove it, promote the last leaf into the root, then sift down. The most urgent passenger comes back at logarithmic cost.' },
      { term: 'build-heap', def: 'The morning repair. Heapify a scrambled array by sifting each internal node down. The loop walks i from ⌊n/2⌋ to 1. Linear time — this lesson’s last section proves it.' },
      { term: 'heapify', def: 'The register’s name for a sift-down pass over one node — “heapify the subtree at i”. It is also used loosely for the whole build.' },
      { term: 'swap ledger', def: 'This lesson’s bookkeeping. One table row per hop, naming the two passengers swapped, the index arithmetic and the verdict. The walk, made auditable.' },
    ],
  },

  {
    kind: 'callout',
    tone: 'definition',
    title: 'The sift discipline — repair along one path',
    text: 'An operation on a heap may break the heap property at exactly one seat: the insert at the fresh leaf, the extract at the promoted root. The repair is therefore local — a sequence of swaps along the single path from the broken seat toward the root (sift up) or toward the leaves (sift down). Nothing outside that path is read, and nothing outside it changes. In five-year-old words: the heap broke in one spot, so you fix it along one path. You never read anything else. You never move anything else. The heap breaks small, so the repair stays small. This locality is the heap’s whole economy. A structure that can break at one seat is repaired along one path of length at most ⌊log₂ n⌋. That is why every verb the desk performs on a heap prices at O(log n).',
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
    text: 'The world gives the walks their passengers. The monsoon morning list holds ten waitlisted passengers. Each one carries a priority score. The higher the score, the more urgent the passenger. The scores are small numbers, but they decide everything at this desk. The desk’s heap stands as the bottom-up build of section four left it, engine-verified as a max-heap: [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. How was that heap built from the scrambled arrival list? Why does the build cost what it costs? That is this lesson’s third act. For now, it is simply the desk’s morning state. Into that state walks an emergency. Kiran, score 91, is a medical case. The valley doctor has flagged her for the 11:40 service. Her booking’s urgency outranks almost the whole list at once. The desk appends her. The heap must absorb her. The sift-up witness is the story of that absorption.',
  },

  { kind: 'heading', text: 'The sift-up witness — Kiran books the 11:40' },

  {
    kind: 'para',
    text: 'The append is deliberately dull. Its dullness is the point. The heap holds ten passengers in cells 1 through 10. So the next free berth is cell 11. The array grows by one write at its tail. That is the one place an array accepts a new element without moving anything else. The complete shape survives by construction. Cell 11 is the right child of cell 5. It is the last berth of the bottom level, filled strictly left to right — exactly as the complete-tree law of chapter 5 demands. The leaf band widens with it. Lesson 6.1’s law put the leaves at ⌊n/2⌋ + 1 … n. With n = 11, that is 6…11. Kiran enters as a leaf — the freshest of six. Her parent computes in one step: ⌊11/2⌋ = 5. That seat holds Jayant 26. A 91 sitting under a 26. You can already feel the swap coming. The heap property is now broken in exactly one place — if it is broken at all. And the walk to repair it begins before the clerk’s hand leaves the keyboard.',
  },

  {
    kind: 'para',
    text: 'The walk is two comparisons long. Each one is a parent against a child. First: Kiran 91 against Jayant 26 at index 5. The child outranks the parent — 91 > 26 — so the pair swaps. Kiran rises to index 5. Jayant falls to index 11, taking the fresh leaf’s own berth. Second: her new parent computes as ⌊5/2⌋ = 2. That seat holds Bhaskar 87. Again the child outranks the parent — 91 > 87 — so the pair swaps. Kiran rises to index 2, beside Gauri 74 at index 3. Bhaskar falls to index 5. Third: the parent of 2 is ⌊2/2⌋ = 1 — the root, where Indrayani 96 sits. And 91 < 96. The comparison fails. The walk stops. Kiran settles one seat under the root. Two swaps, three comparisons — and the heap of eleven reads [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Every seat now passes the parent test.',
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
      'Take the built heap as the morning left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Now take the medical call too: Kiran, score 91, booked for the 11:40.',
      'So, the append. The heap holds ten. Kiran takes cell 11, the next free berth. n becomes 11. The leaf band widens to 6…11. And her parent computes as ⌊11/2⌋ = 5 — the seat Jayant 26 holds. A big score under a small one — the walk will fix that.',
      'Now, the first comparison. 91 > 26, so the pair swaps. Kiran rises to index 5. Jayant falls to index 11 — the fresh leaf’s own berth.',
      'Check the second. The parent of 5 is ⌊5/2⌋ = 2 — the seat Bhaskar 87 holds. And 91 > 87, so swap again. Kiran rises to index 2. Bhaskar falls to index 5. Then the parent of 2 is ⌊2/2⌋ = 1, the root Indrayani 96. And 91 < 96: the walk stops.',
      'Hence the landing: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26] — two swaps of a possible ⌊log₂ 11⌋ = 3. And the property holds at every seat touched. Kiran 91 sits above Divya 65 and Bhaskar 87. Bhaskar 87 sits above Esha 8 and Jayant 26. Indrayani 96 sits above Kiran 91 and Gauri 74.',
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
    text: 'Read the two panels against each other. They hold one event in two notations. Every node of the tree carries its array index on a small disc. Kiran enters at 11. Nothing else in the tree moves. The amber path is the index arithmetic made visible. 11 to 5 is “parent of 11”. 5 to 2 is “parent of 5”. And the blue note at the root marks the comparison the root won. The strip below reads the same heap in array notation. Kiran 91 at index 2. Bhaskar 87 displaced to index 5. Jayant 26 fallen to index 11. The tree and the array are one structure wearing two coats. A swap in one is a swap in the other. Every register trace will demand this discipline. The examiner may hand you either coat, and ask you to read the other.',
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
    text: 'The cost accounting is short, because the path is short. Kiran’s walk made two swaps and three comparisons. That is one comparison per level met, including the one that refused. And the height law caps the whole bill. A complete tree of eleven passengers stands ⌊log₂ 11⌋ = 3 levels tall. So no sift-up on this heap can exceed three swaps. Kiran paid two of the three. The worst case is the fresh maximum. Suppose the morning’s emergency had scored above Indrayani’s 96. The same walk would have continued past the root comparison. The newcomer would sit at index 1 after three swaps. In general, the insert costs at most ⌊log₂ n⌋ swaps — O(log n). And that is the whole reason the heap can absorb a booking without re-sorting anything. The repair is priced by the height. And the height is priced by the logarithm.',
  },

  {
    kind: 'formula',
    name: 'The insert’s price',
    latex: '\\text{sift-up swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'One parent comparison per level. At most one swap per level. Kiran’s insert paid 2 swaps of a possible ⌊log₂ 11⌋ = 3. And a fresh maximum would have paid all 3, riding to the root.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'No sibling is ever compared',
    text: 'Kiran’s walk never once looked at Gauri 74. Yet the two end the morning side by side, at indices 2 and 3. This is not an omission. It is the law. The heap property is vertical — parent against child. Two siblings impose no obligation on each other whatsoever. A trace that “fixes” a sibling pair has misunderstood the structure. And a candidate who compares Kiran with Gauri, before comparing her with Bhaskar, has invented a horizontal heap property. That property does not exist. The register’s heapify traces test exactly this. Every comparison in a lawful sift is between a seat and its parent. Or it is between two children, for the purpose of choosing the larger. Never a sibling pair compared to repair each other.',
  },

  {
    kind: 'para',
    text: 'So the insert is priced, witnessed and closed. One append. Two swaps. Three comparisons. And the property holds everywhere. Read the touched chain, and it says 96 over 91, 91 over 87 and 65, 87 over 8 and 26. But the desk’s day runs in both directions. The more surprising walk is the other one. Ready? Let us serve the root. Serving the root removes the most urgent passenger. That is the heap’s entire purpose. And the repair that follows promotes the least prepared passenger in the structure into its most demanding seat. The next section watches that promotion. And it watches the two swaps that tame it.',
  },
]

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part B: the MIDDLE third —
   the extract-max witness (pin B04/B04a: Indrayani 96 served, Jayant 26
   promoted 11 → 1, sifted down with Kiran 91 (1 → 2) then Bhaskar 87
   (2 → 5), landing the pre-insert shape with Kiran at the root) and the
   build-heap witness (pin B01/B02: the scrambled arrival order heapified
   i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, per-pass costs 1, 1, 1, 1
   and 3, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]) — the extract
   ledger and build ledger as tables, the SIFT-DOWN and BUILD-HEAP
   pseudocode, and the build-ledger body figure. */

export const blocks62b: Block[] = [
  { kind: 'heading', text: 'The extract-max witness — the root is served, the last leaf is promoted' },

  {
    kind: 'para',
    text: 'The serve is the point of the whole structure. Think back to chapter 4. That reservation desk kept a priority waitlist. To serve it, the clerk scanned all ten candidates for the highest score. That is an O(n) walk per serve. This chapter explicitly promised to retire it. The next lesson collects that debt in full. The heap replaces the scan with a single read. The most urgent passenger is always at index 1. Why? The heap property forces the maximum to the root. The root always holds the winner. That is the desk’s dream come true. But a serve is not only a read. It empties the root seat. And an empty cell in the middle of the array is a wound. Every kinship computation — parent ⌊i/2⌋, children 2i and 2i + 1 — presumes the tree occupies cells 1 through n with no gaps. That is the doorstep law lesson 5.2 laid down, and lesson 6.1 kept. So the extract-max repairs in two moves. First, read the root, Indrayani 96, and hand her the 11:40. Then close the wound with one write.',
  },

  {
    kind: 'para',
    text: 'The passenger moved by that write is Jayant 26 — the last leaf, at index 11. The choice is forced by the shape, not by his score. Promote anyone else, and the array gaps somewhere in its middle. That breaks the address arithmetic. Promote the last leaf, and the array simply shrinks by one. Cells 1 through 10 stay occupied — complete and gap-free, with n = 10 and the height still ⌊log₂ 10⌋ = 3. But the write is a demotion in disguise. Jayant held the newest leaf of the eleven-passenger heap. That was the quietest seat in the structure — a child of index 5, with nothing below him. Now he wakes up in the root seat. That is the most demanding chair the railway owns. The whole list sits beneath him. And he has a score of 26 to defend it. The heap property is now broken in exactly one place. Everyone can see where: at the root. The quietest passenger now sits in the loudest chair. What follows is the walk that repairs it.',
  },

  {
    kind: 'para',
    text: 'The sift down chooses its swaps by a stricter rule than the sift up. The rule has a name: the **chosen child**. At each seat, the walker meets his children at 2i and 2i + 1. The question is not merely “does a child outrank me?” The question is “which child outranks me most?” Only the larger of the two children may be swapped in. The reason is the sibling edge. Promoting the larger child settles the parent edge and the sibling edge in one move. The promoted child outranks its sibling, as well as the walker. Promoting the smaller child can leave the sibling above the new parent. That would be a violation planted by the repair itself.',
  },

  {
    kind: 'para',
    text: 'So Jayant walks. At index 1, the children are Kiran 91 at 2 and Gauri 74 at 3. The chosen child is Kiran 91. She outranks 26, and the pair swaps. Kiran takes the root. Jayant falls to index 2. At index 2, the children are Divya 65 at 4 and Bhaskar 87 at 5. The chosen child is Bhaskar 87. He outranks 26, and the pair swaps. Bhaskar rises to index 2. Jayant falls to index 5. At index 5, the only child is Esha 8 at index 10. The right-hand berth 11 no longer exists, because n = 10. And 26 > 8. No child outranks the walker. The walk stops. His fall is over. Two swaps — and Jayant rests at index 5, a parent at last.',
  },

  {
    kind: 'table',
    caption: 'The extract ledger — Jayant 26’s walk, hop by hop. Each row names the children the walker met, the chosen child that outranked him, and the swap that followed; the walk ends at the first seat no child disputes.',
    head: ['Hop', 'Jayant at', 'The children present', 'The chosen child', 'The swap', 'Jayant after'],
    rows: [
      ['the serve', 'the root — index 1', '—', '—', 'Indrayani 96 leaves, one read', 'the seat empties'],
      ['the promotion', 'index 11 — the last leaf', '—', '—', 'Jayant 26 moves 11 → 1, one write', 'the root, pending his sift'],
      ['1', 'index 1', 'Kiran 91 at 2 · Gauri 74 at 3', 'Kiran 91 — the larger child', 'Jayant 26 ↔ Kiran 91', 'index 2 · Kiran takes the root'],
      ['2', 'index 2', 'Divya 65 at 4 · Bhaskar 87 at 5', 'Bhaskar 87 — the larger child', 'Jayant 26 ↔ Bhaskar 87', 'index 5 · Bhaskar rises to 2'],
      ['the stop', 'index 5', 'Esha 8 at 10 — the only child', 'none needed — 26 > 8', 'no swap — the walk ends', 'index 5, beside Farid 53 at 6'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 2. Jayant’s promotion and two falls',
    steps: [
      'Take the heap of eleven as the insert left it — [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Now serve the root. Indrayani 96 leaves in one read. The seat at index 1 stands empty.',
      'So, the promotion. The last leaf, Jayant 26 at index 11, moves into the root seat — one write. The array reads [26, 91, 74, 65, 87, 53, 19, 31, 42, 8] with n = 10. Complete. Gap-free. And unlawful at exactly one seat — the root.',
      'Now, hop 1. The children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74. The chosen child is Kiran 91, since 91 outranks both 26 and 74. The swap seats Kiran at the root. With Indrayani gone, 91 is now the top score present. Jayant falls to index 2.',
      'Check hop 2. The children at 2 · 2 = 4 and 2 · 2 + 1 = 5 are Divya 65 and Bhaskar 87. The chosen child is Bhaskar 87. The swap seats Bhaskar at index 2. Jayant falls to index 5.',
      'Hence the stop and the landing. At index 5 the only child is Esha 8 at 2 · 5 = 10. The seat 11 is gone with n = 10. And 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'One read, one promotion, two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: the pre-insert shape with Kiran at the root where Indrayani stood.',
  },

  {
    kind: 'algorithm',
    title: 'SIFT-DOWN — the promoted passenger against the larger child',
    lines: [
      { code: 'SIFT-DOWN(A, i, n)', note: 'the walker sits at index i of an n-passenger heap' },
      { code: '  loop', note: 'each round repairs one seat' },
      { code: '    L ← 2i · R ← 2i + 1 · largest ← i', note: 'the children’s cells — parent ⌊i/2⌋, children 2i and 2i + 1' },
      { code: '    if L ≤ n and A[L].score > A[largest].score then largest ← L', note: 'the left child, if present, outbids the seat' },
      { code: '    if R ≤ n and A[R].score > A[largest].score then largest ← R', note: 'the right child outbids the winner so far — the chosen child is the larger' },
      { code: '    if largest = i then return', note: 'both children sit under the walker — the heap is repaired' },
      { code: '    swap A[i] ↔ A[largest]', note: 'the chosen child rises one level' },
      { code: '    i ← largest', note: 'the walker follows the falling passenger down' },
    ],
    note: 'Jayant 26’s walk: at index 1 the children Kiran 91 and Gauri 74 choose Kiran — swap; at index 2 the children Divya 65 and Bhaskar 87 choose Bhaskar — swap; at index 5 the only child Esha 8 sits under 26, and the loop returns after 2 swaps of a possible ⌊log₂ 10⌋ = 3.',
  },

  {
    kind: 'callout',
    tone: 'warn',
    title: 'Why the larger child — the trap the rule exists to close',
    text: 'Suppose hop 1 had promoted the smaller child instead. Gauri 74 rises to the root. Kiran 91 stays at index 2. Now the parent edge the swap meant to repair — root against index 2 — reads 74 against 91. A parent smaller than its child. The repair itself planted the violation it was called out to fix. Promoting the larger child is not a preference. It is a necessity. Half a fix is not a fix here. The chosen child must dominate both the walker and its sibling. Otherwise the sibling edge breaks the moment the swap lands. The register’s standing trap is exactly this. One option swaps with “either child”. Another swaps with the left child by habit. Only the larger child’s promotion keeps every touched edge lawful.',
  },

  {
    kind: 'para',
    text: 'Now read the landing array slowly. It is quietly perfect: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Set it beside the heap as the morning build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. The two agree, seat for seat, except at the root. Kiran 91 stands exactly where Indrayani 96 stood. The extract has returned the pre-insert shape. That is a lovely surprise, and it is not an accident. The round trip makes sense as bookkeeping. The serve removed Indrayani. And the two sift-down swaps re-seated precisely the passengers the two sift-up swaps had moved. Kiran, from index 2 to the root. Bhaskar, from 5 back to 2. Jayant, from 11 back to 5. An insert followed by a serve is a net change of one passenger. It is paid for in four swaps — two up, two down. And the structure ends where it began: minus the passenger served, plus the passenger booked.',
  },

  {
    kind: 'formula',
    name: 'The extract’s price',
    latex: '\\text{sift-down swaps} \\le \\lfloor \\log_2 n \\rfloor = O(\\log n)',
    note: 'Two comparisons per level — child against child, then winner against the walker. At most one swap per level. Jayant’s walk paid 2 swaps of a possible ⌊log₂ 10⌋ = 3, stopping one level early above Esha 8.',
  },

  { kind: 'heading', text: 'The build-heap witness — the scrambled morning repaired bottom-up' },

  {
    kind: 'para',
    text: 'The morning did not start with a heap. The waitlist printed the ten passengers in arrival order — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. That sequence has no heap discipline in it at all. Seat the list in the array, and the implied tree already breaks the property at its very first comparison. Anaya’s 42 sits at the root, with Bhaskar’s 87 below her. Two builds suggest themselves. The naive one inserts the passengers one by one. Each one sifts up as it lands. That is the discipline of this lesson’s first section, applied ten times. On this list it costs 8 sift-up swaps. The bottom-up one — the one this section walks — starts from a different observation. The array already is a complete tree. And most of it is already lawful. Most of the morning’s work is already done for free.',
  },

  {
    kind: 'para',
    text: 'The observation is lesson 6.1’s leaf band. The leaves sit at indices ⌊n/2⌋ + 1 through n. On the ten-list, that is 6…10. And a leaf cannot violate the heap property. Why? It has no children to wrong. Every leaf is already a perfect one-passenger heap. One passenger alone cannot break any promise. So the repair only needs to visit the internal nodes. Those are indices 1 through ⌊n/2⌋ = 5. And the order that makes the repair work is bottom-up: i runs from 5 down to 1.',
  },

  {
    kind: 'para',
    text: 'The reason for that order is the loop’s invariant. An invariant is a promise that stays true while the loop runs. Here is this one. When the walk reaches node i, both of its subtrees have already been heapified. The nodes below were repaired on earlier passes. So the sift-down at i meets exactly the situation it was built for: two lawful heaps under one possibly-unlawful root. Now run the loop the other way, from the top down. The invariant dies. A sift at the root descends into still-scrambled subtrees. It repairs nothing the later passes will not break again. The build walks i = 5, 4, 3, 2, 1. And the whole repair costs seven swaps.',
  },

  {
    kind: 'table',
    caption: 'The build ledger — the five passes of BUILD-HEAP on the scrambled morning list, each with the children met, the larger child chosen and the array after the pass. Four passes cost one swap; the root’s pass cost three; the census is 7.',
    head: ['The pass', 'The node sifted', 'The walk down', 'Swaps', 'The array after'],
    rows: [
      ['i = 5', 'Esha 8', 'only child Jayant 26 at 10 outranks the seat → swap · at 10, a leaf', '1', '42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8'],
      ['i = 4', 'Divya 65', 'children Harsh 31 at 8, Indrayani 96 at 9 — the larger wins → swap · at 9, a leaf', '1', '42 · 87 · 19 · 96 · 26 · 53 · 74 · 31 · 65 · 8'],
      ['i = 3', 'Chinmay 19', 'children Farid 53 at 6, Gauri 74 at 7 — the larger wins → swap · at 7, a leaf', '1', '42 · 87 · 74 · 96 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 2', 'Bhaskar 87', 'children Indrayani 96 at 4, Jayant 26 at 5 — the larger wins → swap · at 4, the children 31 and 65 sit under 87 → stop', '1', '42 · 96 · 74 · 87 · 26 · 53 · 19 · 31 · 65 · 8'],
      ['i = 1', 'Anaya 42', '96 at 2 → swap · 87 at 4 over 26 at 5 → swap · 65 at 9 over 31 at 8 → swap · at 9, a leaf', '3', '96 · 87 · 74 · 65 · 26 · 53 · 19 · 31 · 42 · 8'],
      ['the census', '—', '—', '7', 'the heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]'],
    ],
  },

  {
    kind: 'example',
    title: 'Illustration 3. The scrambled morning, repaired in five passes',
    steps: [
      'Take the arrival array as printed — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Start the loop at the last internal node, i = ⌊10/2⌋ = 5. That is Esha 8’s seat. Its only child is Jayant 26 at index 10.',
      'So, i = 5 — Esha 8. The child Jayant 26 outranks the seat. One swap. Esha falls 5 → 10 to rest as a leaf. The array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
      'Now, i = 4 — Divya 65. The children are Harsh 31 at 8 and Indrayani 96 at 9. The chosen child is Indrayani 96. One swap. Divya falls 4 → 9. Then i = 3 — Chinmay 19. The children are Farid 53 at 6 and Gauri 74 at 7. The chosen child is Gauri 74. One swap. Chinmay falls 3 → 7.',
      'Check i = 2 — Bhaskar 87. The children are Indrayani 96 at 4 and Jayant 26 at 5. The chosen child is 96. One swap. Bhaskar falls 2 → 4. There the children Harsh 31 and Divya 65 both sit under him, so his walk stops one level short.',
      'Hence the last pass, i = 1 — Anaya 42. The chosen child 96 at index 2 swaps her down to 2. The chosen child 87 at index 4 swaps her down to 4. The chosen child 65 at index 9 swaps her down to 9, a leaf. That is three swaps — the longest walk of the morning. And the build closes at exactly 7, landing [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8].',
    ],
    answer: 'Five passes — 1, 1, 1, 1 and 3 swaps, seven in all: Esha, Divya, Chinmay and Bhaskar fall one level each, Anaya falls three, and the scrambled morning lands the heap with Indrayani 96 at the root.',
  },

  {
    kind: 'figure',
    caption: 'The build-heap ledger: the scrambled arrival list at the top, then the five bottom-up passes i = 5 through i = 1 — each naming the children met, the larger child chosen, the falling passenger’s path and the array after the pass. The amber chips count 1, 1, 1, 1 and 3 swaps, and the census panel sums them to exactly 7, landing the heap with Indrayani 96 at the root.',
    svg: ds62BuildLedgerSvg(),
  },

  {
    kind: 'para',
    text: 'The ledger rewards a second reading. Its shape is the whole point of the section after this one. Four of the five passes cost one swap and stopped. Bhaskar’s pass at i = 2 even stopped a level early. Both of his new children sat under him once Indrayani rose. Only the root’s pass paid in full. Anaya fell all three levels of the height law, 1 → 2 → 4 → 9 — the longest walk the tree can offer. The cheap passes outnumber the expensive one four to one. And that is not luck on this list. It is the shape of every heap. Most nodes stand low, where walks are short. The build is kind to the many and strict with the few. And the build visits each node exactly once. Hold that fact against the naive insert path, which paid 8 swaps for the same morning. The next section’s question is already on the table. Why does the bottom-up build stay linear, while the insert path cannot?',
  },

  {
    kind: 'algorithm',
    title: 'BUILD-HEAP — the scrambled array repaired bottom-up',
    lines: [
      { code: 'BUILD-HEAP(A, n)', note: 'A holds the scrambled arrival list in cells 1…n' },
      { code: '  for i ← ⌊n/2⌋ down to 1', note: 'the internal nodes, last to first — the leaf band ⌊n/2⌋ + 1 … n is skipped' },
      { code: '    SIFT-DOWN(A, i, n)', note: 'both subtrees below i are already heaps — the loop’s invariant' },
    ],
    note: 'On the ten-list the loop runs i = 5, 4, 3, 2, 1 — Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven swaps in all, and the array lands [96, 87, 74, 65, 26, 53, 19, 31, 42, 8], engine-verified as a max-heap.',
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'The invariant — lawful subtrees below, one doubtful seat above',
    text: 'The build loop’s correctness is an induction in plain clothes. An induction is a ladder of promises: the first step is true, and each step makes the next one true. Base: the leaf band is a row of one-passenger heaps. The loop starts with its work already half done. Step: when the loop reaches seat i, every seat below it has been repaired — the passes ran from ⌊n/2⌋ downward. So the sift-down at i merges two lawful heaps under one possibly-unlawful root. That is precisely the situation SIFT-DOWN was built for. When the loop ends at i = 1, the root’s own pass has run. The whole array is a heap — engine-verified on the ten-list, every parent at least as urgent as both children. Break the order — sift the root before its subtrees are heaps — and the induction’s premise fails. The walk still terminates. But it does not build.',
  },
]

/* Seat 6.2 — “Sift Up, Sift Down, Build-Heap”. Part C: the LAST third —
   the honest O(n) (pin B05/B05a: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n), the height
   census 5 · 3 · 1 · 1 with the budget 8, the naive path’s 8 swaps against
   the bottom-up 7, the gap that grows with n), the heapsort hand-off
   (pin B06 — the sorting families are the Algorithms book’s, cross-
   referenced, never duplicated), the GATE S4 lens (pin B07: heapify
   traces as standing families) — plus the quiz (pinned key
   [1, 0, 0, 2, 3]) and the exercises (7 questions across L1/L2/L3) with
   the two SOLUTION builders from part A: ds62ExtractSvg() (the extract
   walk) and ds62NaiveVsBottomSvg() (the naive 8 against the bottom-up 7). */

export const blocks62c: Block[] = [
  { kind: 'heading', text: 'The honest O(n) — the bottom-up build against the naive insert' },

  {
    kind: 'para',
    text: 'Price the naive build first. The comparison is this section’s engine. Insert the ten passengers in arrival order. Each one sifts up as it lands. Ten tiny repairs, one per arrival. Anaya 42 roots the empty heap for free. Bhaskar 87 beats Anaya and rises 2 → 1. Chinmay 19 sits under Bhaskar at once. Divya 65 beats only Anaya, rising 4 → 2. Esha 8 sits under Divya at once. Farid 53 beats Chinmay, 6 → 3. Gauri 74 beats Farid, 7 → 3. Harsh 31 sits under Divya at once. Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1. Three swaps in a single insert. And Jayant 26 beats Esha, 10 → 5. Now the census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps. That stands against the bottom-up build’s 7 on the same list. One swap of difference on ten passengers. Honest — and almost misleadingly small.',
  },

  {
    kind: 'table',
    caption: 'The naive ledger — the ten arrivals inserted one by one, each sift-up walked. Four arrivals needed no swap at all; Indrayani’s insert alone paid three; the census is 8 sift-up swaps against the build’s 7.',
    head: ['Arrival', 'The sift-up walk', 'Swaps'],
    rows: [
      ['1 · Anaya 42', 'the heap is empty — she roots it', '0'],
      ['2 · Bhaskar 87', 'beats Anaya 42 · 2 → 1', '1'],
      ['3 · Chinmay 19', 'sits under Bhaskar 87 at once', '0'],
      ['4 · Divya 65', 'beats Anaya 42 · 4 → 2', '1'],
      ['5 · Esha 8', 'sits under Divya 65 at once', '0'],
      ['6 · Farid 53', 'beats Chinmay 19 · 6 → 3', '1'],
      ['7 · Gauri 74', 'beats Farid 53 · 7 → 3', '1'],
      ['8 · Harsh 31', 'sits under Divya 65 at once', '0'],
      ['9 · Indrayani 96', 'beats Anaya, Divya, Bhaskar · 9 → 4 → 2 → 1', '3'],
      ['10 · Jayant 26', 'beats Esha 8 · 10 → 5', '1'],
    ],
  },

  {
    kind: 'para',
    text: 'The near-tie is the small end of a growing gap. The complexity classes say so. Every insert can be asked to pay the full height of the heap it meets. A fresh maximum rides from the newest leaf all the way to the root. That is ⌊log₂ n⌋ swaps. So n one-by-one inserts bill O(n log n) in the worst case. The bottom-up build pays differently. It visits each of the ⌊n/2⌋ internal nodes exactly once. And the node at seat i pays only its own height — the length of the walk from that seat down to its deepest leaf. Most seats are low. That single sentence is the whole proof in miniature. Half the array is leaves that never enter the loop at all. A quarter stands one level above them. And each doubling of height halves the population that can pay it. The bottom-up census is a budget of small numbers. And the sum of it all is linear — O(n). The derivation below states that honestly, rather than just asserting it.',
  },

  {
    kind: 'derivation',
    title: 'Why the bottom-up build is O(n) — the height census',
    statement: 'The build loop sifts only the internal nodes, and each sift’s cost is capped by the node’s height. Why does the total stay proportional to n, while n separate inserts cannot?',
    steps: [
      {
        label: 'The census by height',
        explanation: 'Count the ten-list by seat. Five nodes stand at height 0 — the leaf band 6…10. Three stand at height 1 — indices 3, 4 and 5. One stands at height 2 — index 2. And the root stands at height 3. That is 5 + 3 + 1 + 1 = 10, every node accounted for. Nothing is counted twice, and nothing is missed. The pattern is general. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k. Why? Each level up halves the seats available.',
      },
      {
        label: 'The per-node cost',
        formula: '\\text{sift at height } k \\le k \\text{ swaps}',
        explanation: 'A sift-down can descend at most its own height. The ten-list’s walk agreed. Bhaskar’s pass at the height-2 seat stopped after 1 swap. Anaya’s pass at the height-3 root spent all 3.',
      },
      {
        label: 'The sum, honestly',
        formula: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O\\!\\left(n \\sum_{k \\ge 1} \\frac{k}{2^{k}}\\right) = O(n)',
        explanation: 'Pull the n out, and the remaining series is a constant. Each doubling of k halves the population that can pay k. And Σ k/2ᵏ settles to 2. The series algebra belongs to the Mathematics shelf. But the shape is visible even at n = 10. There the budget already reads 8, against a census of 10 seats.',
      },
      {
        label: 'The audit on the ten-list',
        explanation: 'Here is the budget. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8. The actual walk spent 7 — one under budget — because Bhaskar’s pass stopped early. The naive insert path spent all 8. The bound is honest on both sides of the spend.',
      },
    ],
    result: 'The bottom-up build’s cost is Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n) — most nodes stand low and sift short — against the naive insert path’s O(n log n), where every arrival can be billed the full height.',
  },

  {
    kind: 'equation',
    latex: '\\sum_{k=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{k+1}} \\right\\rceil \\cdot O(k) = O(n)',
    note: 'The build’s honest price. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k, each costing at most O(k) swaps. On the ten-list the budget is 8 and the walk spent 7 — against the naive path’s 8.',
  },

  {
    kind: 'example',
    title: 'Illustration 4. Audit the build’s budget on the ten-list',
    steps: [
      'Take the complete tree of ten seats by index, not by passenger. The leaves sit at 6…10 — five nodes at height 0. Indices 3, 4 and 5 each rule only leaves — three nodes at height 1. Index 2 rules the height-1 pair at 4 and 5 — one node at height 2. The root rules all — height 3.',
      'So, check each count against its ceiling. ⌈10/2⌉ = 5 at height 0 — exact. ⌈10/4⌉ = 3 at height 1 — exact. ⌈10/8⌉ = 2 at height 2 — one seat spare. ⌈10/16⌉ = 1 at height 3 — exact. And 5 + 3 + 1 + 1 = 10 accounts for every node.',
      'Now, the budget. The loop sifts only the internal seats. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst. Worst means worst. The morning itself was kinder.',
      'Check the spend. The build bought the heap for 7. Bhaskar’s pass at the height-2 seat stopped one swap short, both children sitting under him. And the naive insert path spent all 8 on the same passengers.',
      'Hence the two censuses on one list: 7 against 8, with the budget 8 named. And the classes — O(n) against O(n log n) — are the honest gap that keeps growing as the lists grow.',
    ],
    answer: 'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7, the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
  },

  {
    kind: 'table',
    caption: 'The census, side by side — the same ten passengers, two builds. The counts nearly tie at n = 10; the classes do not.',
    head: ['The build', 'The passes', 'Swaps on the ten-list', 'The class'],
    rows: [
      ['the naive insert path', 'n inserts, each sifting up through the heap-so-far', '8', 'O(n log n) — every arrival can be billed the full height'],
      ['the bottom-up build', '⌊n/2⌋ passes — i = 5 … 1 — each sifting down', '7', 'O(n) — each seat pays only its own height'],
    ],
  },

  {
    kind: 'callout',
    tone: 'insight',
    title: 'Half the tree is free',
    text: 'The build’s linearity begins with an exclusion. The leaf band ⌊n/2⌋ + 1 … n never enters the loop. Why? A leaf cannot violate a property it has no children to wrong. On the ten-list that is five seats — half the structure — repaired by being ignored. The naive path cannot ignore them. Every arrival must be appended and walked, even when the walk stops at once. And every insert into the growing heap stands on a structure whose height keeps rising. By the end, Indrayani’s insert paid three swaps for a seat nine indices of travel away from where she landed. The build’s economy is structural. It repairs where violations can live. And violations can only live above the leaf band.',
  },

  { kind: 'heading', text: 'The heapsort hand-off and the register’s lens' },

  {
    kind: 'para',
    text: 'There is a fourth witness hiding inside the extract. Naming it is this book’s duty. Lay the heap sideways, step by step. Build it. Serve the root. Swap the last leaf into the root. Sift down. Serve again. Each serve works on a shrinking prefix of the array. The serves pop the passengers out in descending score order. The array sorts itself. That is **heapsort**. And the two walks of this lesson are its entire engine. BUILD-HEAP turns the scrambled list into a heap. Then repeated extract-max serves the root again and again, with each served passenger parked at the array’s tail. The sorting families live in the Algorithms book — the analysis, the comparisons against this shelf’s other sorts, the in-place discipline. The no-duplication contract of this shelf sends you there for them. This book’s business is the structure: the heap that makes the engine turn, and the two repairs that keep it lawful at every step of the turning.',
  },

  {
    kind: 'para',
    text: 'The register’s lens on this lesson is the heapify trace. That means the swap walk after one insert or one extract, asked as a standing family. The examiner hands you a drawn array. Say, the heap of eleven as Kiran’s insert left it. Then she asks for the array after one extract-max. Or she hands you the scrambled morning list, and asks for the build’s swap count. Or she names a seat, and asks which children it outranks. The traces this lesson has walked are exactly the wanted answers. The insert’s 2 swaps, over Jayant and Bhaskar. The extract’s 2 swaps, with the chosen children Kiran and Bhaskar named. The build’s 7 across the five passes, with the per-pass costs 1, 1, 1, 1 and 3. Learn the walks as ledgers. Every hop named. Every index computed. Then the family holds no surprises.',
  },

  {
    kind: 'callout',
    tone: 'exam',
    title: 'The GATE S4 register on this lesson',
    text: 'Four drills cover the standing families. One: the after-state census. What does the array read after one insert or one extract? This lesson’s landing arrays are the model answers. Two: the chosen-child rule. The larger child is the only lawful promotion. The wrong-child option is the planted trap. Three: the build’s loop bounds — i from ⌊n/2⌋ down to 1, with the leaf band skipped — and the swap census, 7 on the ten-list against the naive 8. Four: the price classes. Insert and extract sit at O(log n). The bottom-up build sits at O(n), against the naive path’s O(n log n). Each drill is a walk you have already taken in this lesson. The register only changes the passengers.',
  },

  {
    kind: 'para',
    text: 'The debt is now structurally paid. Its full collection belongs to the next lesson. Chapter 4’s desk scanned ten candidates per serve. The heap of this chapter reads the root in one probe. And it repairs in two swaps. The morning heap exists at all only because the bottom-up build can heapify a scrambled list in linear time. What remains is the practice. The priority queue as an abstract data type, with its full census of verbs. The change-priority walk. The two dialects — max and min. And the scheduler and shortest-path structures that ride them. Lesson 6.3 collects all of it, with Kiran’s insert and Indrayani’s serve as its opening witnesses. The sift discipline is in hand. You built it, you repaired it, you priced it. The structure can now be used.',
  },

  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'Kiran 91 joins the desk’s heap — the built ten, with Indrayani 96 at the root — as the morning’s eleventh booking. What does the sift-up cost? And where does Kiran land?',
        options: [
          'One swap — over Jayant 26 only — and Kiran rests at index 5, still under Bhaskar 87.',
          'Two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2) — landing at index 2, beside Gauri 74, under the root Indrayani 96.',
          'Three swaps — 91 rides all the way to the root, displacing Indrayani 96 from index 1.',
          'Zero swaps — 91 is not the list’s maximum, so the fresh leaf stays put at index 11.',
          'Two swaps — over Jayant 26 and over Gauri 74 — landing Kiran at index 3.',
        ],
        answer: 1,
        explain:
          'The walk compares the fresh leaf with its parent only. ⌊11/2⌋ = 5 holds Jayant 26, and 91 > 26 swaps Kiran to index 5, with Jayant falling to 11. ⌊5/2⌋ = 2 holds Bhaskar 87, and 91 > 87 swaps Kiran to index 2, with Bhaskar falling to 5. ⌊2/2⌋ = 1 holds Indrayani 96, and 91 < 96 stops the walk. Two swaps, index 2, under the root (option 1). Option 0 stops a level early. 91 also outranks Bhaskar 87, so the walk must continue past index 5. Option 2 overcharges. 91 < 96 means the root holds, and a sift-up stops at the first parent it cannot beat. Option 3 confuses the stop rule. The walk halts at a smaller key, not at the list’s maximum. Kiran beats Jayant and Bhaskar without being the top score. Option 4 invents a sibling comparison. Gauri 74 at index 3 is never read. The heap property is vertical, and no lawful sift ever looks sideways.',
      },
      {
        q: 'The desk serves the root — extract-max on the eleven-passenger heap. What is the machine’s first repair move? And why that one?',
        options: [
          'Promote the last leaf — Jayant 26 moves from index 11 into the vacated index 1 — then sift him down; the complete shape never gaps.',
          'Shift every passenger below the root up one berth — the array ripples, as the sorted array’s insert did in chapter 2.',
          'Promote the larger root child, Kiran 91, and leave the last berth empty for the next arrival to fill.',
          'Swap the root with the smallest leaf, Esha 8, before serving, so the sift-down that follows is short.',
          'Rebuild the whole heap from the arrival list — the serve costs the build’s seven swaps all over again.',
        ],
        answer: 0,
        explain:
          'The serve reads the root and empties index 1. The one-write repair moves the array’s last passenger — Jayant 26 at index 11 — into the root seat. So the tree stays complete: cells 1 through 10 occupied, no gaps, the doorstep arithmetic intact. Then the sift-down repairs the property along one path (option 0). Option 1 imports chapter 2’s ripple. The heap never shifts a block of passengers. And that Θ(n) slide is exactly the debt this structure exists to retire. Option 2 leaves the array gapped at its tail. The child arithmetic 2i and 2i + 1 would point past the count. And it moves two passengers where one move suffices. Option 3 wastes a swap serving nobody. The root is already the maximum. Sinking it first only adds work. Option 4 pays seven swaps for a two-swap job. The heap below the root is still lawful. Only the promoted leaf’s path needs repair.',
      },
      {
        q: 'During that same extract, Jayant 26 sifts down from the root. How is the child chosen at each hop? Watch the two hops closely.',
        options: [
          'The larger of the two children — at index 1 Kiran 91 is chosen over Gauri 74, and at index 2 Bhaskar 87 over Divya 65.',
          'The smaller of the two children — the walk stays gentle and the heap settles sooner.',
          'The left child always — cell 2i comes first in the array, so it wins the comparison.',
          'Whichever child stands nearer the leaf band — short walks keep the tree low.',
          'Either child — both choices keep the heap property, so the trace may pick freely.',
        ],
        answer: 0,
        explain:
          'The chosen child must outrank both the walker and its sibling. Otherwise the sibling edge breaks the moment the swap lands. At index 1 the children are Kiran 91 and Gauri 74. So Kiran rises, and she dominates Gauri by the same comparison. At index 2 the children are Divya 65 and Bhaskar 87. So Bhaskar rises (option 0). Option 1 plants the violation it is repairing. Swapping Jayant with Gauri 74 would leave the root at 74 under Kiran 91 — a parent smaller than its child. Option 2 is arithmetic without law. The left child wins only when it is the larger. And at index 2 the larger child, Bhaskar 87, sits on the right. Option 3 confuses the heap with a balancing tree. The walk follows urgency, never depth. Option 4 is the classic trap. Only the larger child’s promotion keeps every touched edge lawful.',
      },
      {
        q: 'BUILD-HEAP meets the scrambled morning list — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Which loop repairs it? And at what swap cost?',
        options: [
          'Walk i = 1 up to ⌊10/2⌋ = 5 — the same seats in the opposite order — and the build still costs seven swaps.',
          'Walk i = 1 to 10, sifting every node down — the leaves need repair too — for ten swaps.',
          'Walk i = ⌊10/2⌋ = 5 down to 1, sifting each node down — exactly seven swaps, landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          'Walk i = ⌊10/2⌋ = 5 down to 1 — exactly eight swaps, tying the naive insert path on this list.',
          'Insert the passengers one by one in arrival order — the eight-sift-up path is the cheaper build here.',
        ],
        answer: 2,
        explain:
          'The bottom-up loop starts at the last internal node — ⌊10/2⌋ = 5, Esha 8’s seat — and sifts down through i = 1. Why start there? The leaf band 6…10 is already a row of one-passenger heaps. The five passes cost 1, 1, 1, 1 and 3 swaps — seven in all — landing the pinned heap (option 2). Option 0 reverses the loop, and with it the invariant. A sift at the root descends into still-scrambled subtrees. So the passes repair nothing that lasts. The ascending order does not build a heap at all. Option 1 charges ten passes. A leaf cannot violate the property — it has no children — so the leaf passes are pure waste. Option 3 miscounts the census. The build spends seven, one fewer than the naive eight. Option 4 names the honest runner-up but the wrong winner. The insert path costs eight on this list. And its O(n log n) class only widens the gap as the list grows.',
      },
      {
        q: 'On the ten-passenger list, the bottom-up build spent 7 swaps. The one-by-one insert path spent 8. Why does the register call the bottom-up build O(n), while the insert path is O(n log n)?',
        options: [
          'Because the bottom-up build’s comparisons are cheaper — a parent read against a child costs less than a child read against a parent.',
          'Because ten is small — with the gap at a single swap, the two builds are equivalent in the limit.',
          'Because the leaves are processed first — their zero-cost passes pull the average down for every passenger after them.',
          'Because most nodes stand low: at most ⌈n/2ᵏ⁺¹⌉ nodes rise to height k, each costing O(k), and Σ ⌈n/2ᵏ⁺¹⌉ · O(k) sums to O(n) — while every insert pays up to the full height ⌊log₂ n⌋, so n inserts bill O(n log n).',
          'Both are O(n log n) — the 7-against-8 census is measurement noise at n = 10.',
        ],
        answer: 3,
        explain:
          'The census that matters is vertical. Half the nodes are leaves at height 0, and they never enter the loop. A quarter stand at height 1. And each doubling of height halves the population. At most ⌈n/2ᵏ⁺¹⌉ nodes stand at height k, each costing O(k) swaps. And the sum Σ ⌈n/2ᵏ⁺¹⌉ · O(k) collapses to O(n), because Σ k/2ᵏ converges (option 3). Option 0 invents a hardware story. A comparison is a comparison. The savings lie in how many are made. Option 1 reads the ten-list as the whole world. One swap of difference at n = 10 is precisely how an O(n)-against-O(n log n) gap begins. And the classes, not the counts, are the register’s answer. Option 2 has the order backwards. The leaves are never processed at all. Their zero cost is a skipped pass, not a subsidy to later ones. Option 4 denies the arithmetic. The near-tie is the small end of a growing gap. The insert path pays the height at every arrival. The build pays each seat only its own small height.',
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
            q: 'The insert ledger, read aloud. The desk’s heap stands as the build left it — [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — and Kiran 91, the medical emergency booked for the 11:40, joins the list. Give the append’s index. Give each hop’s parent arithmetic. Name the two swapped pairs. And give the landing array.',
            solution: [
              'Take the append first. The heap holds ten passengers. So Kiran takes the next free cell, index 11. The complete shape is kept by construction. And n becomes 11.',
              'So, the first parent. ⌊11/2⌋ = 5, the seat Jayant 26 holds. The comparison 91 > 26 says swap. Kiran rises to index 5, while Jayant falls to index 11 — the fresh leaf’s own berth.',
              'Now, the second parent. ⌊5/2⌋ = 2, the seat Bhaskar 87 holds. And 91 > 87 says swap again. The pattern repeats, one level higher. Kiran rises to index 2, while Bhaskar falls to index 5.',
              'Check the stop. ⌊2/2⌋ = 1 holds the root Indrayani 96, and 91 < 96. The parent holds. The walk ends. And Kiran settles at index 2, beside Gauri 74 at index 3.',
              'Hence the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Two swaps. One comparison per level. And the property intact at every seat touched.',
            ],
            answer:
              'Kiran appends at index 11, swaps over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2), and stops under Indrayani 96 — the heap of eleven reads [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26].',
          },
          {
            q: 'The fall’s arithmetic. After Kiran’s insert, where do Jayant 26 and Bhaskar 87 sit? And why is the heap property still true at every seat the walk touched? Check the three seats, one by one.',
            solution: [
              'Take the landing array: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26]. Kiran 91 sits at index 2. Bhaskar 87 sits at index 5. Jayant 26 sits at index 11.',
              'So, check Kiran’s seat. Index 2’s children sit at 2 · 2 = 4 and 2 · 2 + 1 = 5 — Divya 65 and Bhaskar 87. And 91 holds over both.',
              'Now, check Bhaskar’s new seat. Index 5’s children sit at 10 and 11 — Esha 8 and Jayant 26. And 87 holds over both. No sibling comparison is ever needed. The parent test does all the work.',
              'Check the vertical chain above. Kiran 91 sits under Indrayani 96 at the root — 96 ≥ 91. And the two edges the swaps rebuilt are lawful by construction. Each swap traded a larger child into a smaller parent’s seat.',
              'Hence the walk’s honesty. A sift-up touches only one root-to-leaf path — the seats 11, 5 and 2. And every seat it left behind passes the parent test.',
            ],
            answer:
              'Jayant 26 falls to index 11, Bhaskar 87 to index 5, Kiran 91 rests at index 2 — and the touched seats all pass: 96 over 91; 91 over 65 and 87; 87 over 8 and 26.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The serve, traced for the register. With Kiran’s booking in place, the desk serves the root. Give the promotion. Give each hop’s chosen child. Name the two swapped pairs and the stop. Give the landing heap. And say in one sentence why the landing is the pre-insert shape with Kiran at the root.',
            solution: [
              'Take the eleven-passenger heap [96, 91, 74, 65, 87, 53, 19, 31, 42, 8, 26]. The serve reads the root Indrayani 96 — the most urgent passenger, in one read. And the seat at index 1 empties.',
              'So, the promotion. The last leaf, Jayant 26 at index 11, moves into the root seat — one write. And n falls to 10, with the complete shape gap-free.',
              'Now, hop 1. The children at 2 · 1 = 2 and 2 · 1 + 1 = 3 are Kiran 91 and Gauri 74. The chosen child is Kiran 91 — she outranks 26. The pair swaps. Jayant falls to index 2. Kiran takes the root seat.',
              'Check hop 2. The children at 4 and 5 are Divya 65 and Bhaskar 87. The chosen child is Bhaskar 87 — he outranks 26. The pair swaps. Bhaskar rises to index 2. Jayant falls to index 5.',
              'Hence the stop and the landing. At index 5 the only child is Esha 8 at index 10 — the right-hand berth 11 no longer exists with n = 10. And 26 > 8 ends the walk. The heap reads [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. That is the pre-insert heap, with Kiran at the root exactly where Indrayani stood. Why? The serve removed Indrayani, and the two walks re-seated every passenger the insert had moved.',
            ],
            answer:
              'One read, one promotion (Jayant 11 → 1), two swaps — with Kiran 91 (1 → 2), then with Bhaskar 87 (2 → 5) — and Jayant rests at index 5: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8], the pre-insert shape with Kiran at the root.',
            figures: [
              {
                caption:
                  'The extract walk for this solution: Indrayani 96 served from the root, Jayant 26 promoted from index 11 into the root seat, and the two sift-down hops drawn on the tree — Kiran 91 chosen over Gauri 74 at index 1, Bhaskar 87 over Divya 65 at index 2 — before the stop above Esha 8; the strip below reads the landing heap, the pre-insert shape with Kiran at the root.',
                svg: ds62ExtractSvg(),
              },
            ],
          },
          {
            q: 'The build, pass by pass. The morning list arrives scrambled — [Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26]. Give the loop’s bounds. Give the sift at each pass, with its swap count. Give the landing heap. Then say why the leaves are never visited.',
            solution: [
              'Take the bounds first. The internal nodes run 1…⌊10/2⌋ = 5. So the loop walks i = 5 down to 1. And the leaf band ⌊10/2⌋ + 1 … 10 = 6…10 is skipped. Why? A leaf has no children, so it cannot violate the property.',
              'So, i = 5 — Esha 8. The only child, Jayant 26 at index 10, outranks the seat. One swap. Esha falls 5 → 10. And the array reads 42 · 87 · 19 · 65 · 26 · 53 · 74 · 31 · 96 · 8.',
              'Now, i = 4 — Divya 65. The children are Harsh 31 at 8 and Indrayani 96 at 9. The larger child wins. One swap. Divya falls 4 → 9. Then i = 3 — Chinmay 19. The children are Farid 53 at 6 and Gauri 74 at 7. One swap. Chinmay falls 3 → 7.',
              'Check i = 2 — Bhaskar 87. The children are Indrayani 96 at 4 and Jayant 26 at 5. The larger wins. One swap. Bhaskar falls 2 → 4, and stops over Harsh 31 and Divya 65. Then i = 1 — Anaya 42. The chosen children 96, 87 and 65 swap her down 1 → 2 → 4 → 9. Three swaps.',
              'Hence the census — 1 + 1 + 1 + 1 + 3 = 7 swaps. And the landing heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8], engine-verified as a max-heap.',
            ],
            answer:
              'i = ⌊10/2⌋ = 5 down to 1: Esha, Divya, Chinmay and Bhaskar at one swap each, Anaya at three — seven in all — landing [96, 87, 74, 65, 26, 53, 19, 31, 42, 8]; the leaves 6…10 are skipped: no children, no possible violation.',
          },
          {
            q: 'Two builds, one census. Build the same scrambled list the naive way — insert one by one, sifting up. Give each arrival’s sift-up cost. Give the total. Set it against the bottom-up seven. Then say why the gap grows with n.',
            solution: [
              'Take the arrivals in order. Anaya 42 roots the empty heap (0 swaps). Bhaskar 87 beats Anaya and rises 2 → 1 (1). Chinmay 19 sits under Bhaskar at once (0). Divya 65 beats only Anaya, 4 → 2 (1). Esha 8 sits under Divya at once (0).',
              'So, the second half. Farid 53 beats Chinmay, 6 → 3 (1). Gauri 74 beats Farid, 7 → 3 (1). Harsh 31 sits under Divya at once (0). Indrayani 96 beats Anaya, then Divya, then Bhaskar — 9 → 4 → 2 → 1 (3). Jayant 26 beats Esha, 10 → 5 (1).',
              'Now, the census: 0 + 1 + 0 + 1 + 0 + 1 + 1 + 0 + 3 + 1 = 8 sift-up swaps. That stands against the bottom-up build’s 7 on the same list.',
              'Check the shape of the two bills. Every insert pays up to the height of the heap it meets — ⌊log₂ n⌋ hops at the worst. So n inserts bill O(n log n). The build pays each seat only its own height. And most seats stand low.',
              'Hence the growing gap. On ten passengers it is one swap. The classes — O(n log n) against O(n) — say it widens without bound. Why? The insert path’s per-arrival cost keeps rising, while the build’s per-seat cost stays small.',
            ],
            answer:
              '0, 1, 0, 1, 0, 1, 1, 0, 3, 1 — eight sift-up swaps against the build’s seven; the naive path pays the height at every arrival (O(n log n)), the build pays each seat only its own height (O(n)).',
            figures: [
              {
                caption:
                  'The two builds of the same morning for this solution: on the left, the naive one-by-one insert path with each arrival’s sift-up cost — 0, 1, 0, 1, 0, 1, 1, 0, 3 and 1, eight swaps in all; on the right, the bottom-up build’s five passes — 1, 1, 1, 1 and 3, seven swaps — with the height census showing why the loop stays linear: half the tree is leaves and never enters it.',
                svg: ds62NaiveVsBottomSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The height-census audit. For the ten-node heap — counted by seat, not by passenger — give the nodes at each height. Check each count against its ceiling ⌈n/2ᵏ⁺¹⌉. Compute the build’s swap budget. And compare it with what the walk actually spent.',
            solution: [
              'Take the complete tree of ten seats by index. The leaves sit at 6…10 — five nodes at height 0. Indices 3, 4 and 5 each rule only leaves — three nodes at height 1. Index 2 rules the height-1 pair at 4 and 5 — one node at height 2. The root rules all — height 3.',
              'So, the ceilings. ⌈10/2⌉ = 5 at height 0 — exact. ⌈10/4⌉ = 3 at height 1 — exact. ⌈10/8⌉ = 2 at height 2 — one seat spare. ⌈10/16⌉ = 1 at height 3 — exact. And 5 + 3 + 1 + 1 = 10 accounts for every seat.',
              'Now, the budget. The loop sifts only the internal seats. The three height-1 seats cost one swap each. The height-2 seat costs two. The root costs three. That is 3 · 1 + 1 · 2 + 1 · 3 = 8 swaps at the worst.',
              'Check the spend. The build bought the heap for 7. Bhaskar’s pass at the height-2 seat stopped one swap short, with both of his children sitting under him. And the naive insert path spent all 8 on the same passengers.',
              'Hence the honest bound: Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n). The budget averages a constant per node, because each doubling of height halves the population that can pay it. The ten-list’s 8-against-7 is the small end of that arithmetic.',
            ],
            answer:
              'Heights 5 · 3 · 1 · 1 against ceilings 5 · 3 · 2 · 1; the budget 3·1 + 1·2 + 1·3 = 8 swaps; the build spent 7 and the naive path 8 — the general bill Σ ⌈n/2ᵏ⁺¹⌉ · O(k) = O(n).',
          },
          {
            q: 'The day’s round trip. Kiran 91 inserts — two swaps. Then the desk serves the root — one read, one promotion, two swaps. Give the total bill. Show the landing heap. And explain why it is the pre-insert shape, with Kiran at the root where Indrayani stood.',
            solution: [
              'Take the round trip’s first leg. The append at index 11. Then two swaps — over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2). The landing: [Indrayani 96, Kiran 91, Gauri 74, Divya 65, Bhaskar 87, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8, Jayant 26].',
              'So, the second leg. The serve reads Indrayani 96. It promotes Jayant 26 from index 11 to the root. Then it sifts him down — with the chosen child Kiran 91 (1 → 2), then with the chosen child Bhaskar 87 (2 → 5) — before the stop above Esha 8 at index 10.',
              'Now, read the landing: [Kiran 91, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8]. Index for index, that is the pre-insert heap [Indrayani 96, Bhaskar 87, Gauri 74, Divya 65, Jayant 26, Farid 53, Chinmay 19, Harsh 31, Anaya 42, Esha 8] — with Kiran 91 at the root where Indrayani 96 stood.',
              'Check why. The multiset is preserved — the serve removed Indrayani alone. And the extract’s two swaps re-seated exactly the passengers the insert’s two swaps had moved. Kiran, from 2 to the root. Bhaskar, from 5 back to 2. Jayant, from 11 back to 5.',
              'Hence the bill. One append write. 2 sift-up swaps. One read. One promotion write. 2 sift-down swaps. Four swaps in all — O(log n) per leg. And the structure ends where the morning began: minus the passenger served, plus the passenger booked.',
            ],
            answer:
              'Four swaps in all — two up, two down — plus one read and two single writes; the landing heap is the pre-insert shape with Kiran 91 at the root where Indrayani 96 stood: [91, 87, 74, 65, 26, 53, 19, 31, 42, 8].',
          },
        ],
      },
    ],
  },
]


export const lesson62: Lesson = {
  id: 'ds-sift-up-down-build-heap',
  number: '6.2',
  title: 'Sift Up, Sift Down, Build-Heap',
  concepts: [
          'THE SIFT-UP WITNESS: Kiran 91 rides 2 swaps up — over Jayant 26, then over Bhaskar 87 — stopping under Indrayani 96',
          'THE EXTRACT-MAX WITNESS: serving Indrayani 96 moves Jayant 26 to the root and sifts 2 swaps — Kiran landing at the root',
          'THE BUILD-HEAP WITNESS: the scrambled arrival heapified bottom-up costs exactly 7 swaps',
          'The honest O(n) build bound against the naive insert’s 8',
          'The heapsort hand-off: the sorting families live in the Algorithms book',
  ],
  objectives: [
          'Trace Kiran 91’s insert: 2 swaps, over Jayant 26 (11 → 5), then over Bhaskar 87 (5 → 2)',
          'Trace Indrayani 96’s serve: Jayant 26 to the root, sifts with Kiran 91 then Bhaskar 87',
          'Run the bottom-up build: i = ⌊10/2⌋ = 5 down to 1, exactly 7 swaps, landing the pinned array',
          'Price the honest build: Σ ⌈n/2^(k+1)⌉ · O(k) = O(n) against the naive 8',
          'Read a heapify trace after one operation — the GATE register',
  ],
  prerequisites: ['ds-heap-property-array-encoding'],
  sources: ['cs-ds-clrs3e', 'cs-ds-gate-s4'],
  blocks: [
    ...blocks62a,
    ...blocks62b,
    ...blocks62c,
  ],
}
