import type { Block } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* Body figure 3 — THE TRAVERSAL PAIR: the same trips grid walked      */
/* row-major (left, blue) and column-major (right, violet); visit      */
/* badges 1…6, step arrows between neighbours, elbow arcs for wraps.   */
/* ------------------------------------------------------------------ */

function jav24TraverseSvg(): string {
  const parts: string[] = []
  const gridVals = [
    [7, 5],
    [2, 4],
    [2, 3],
  ]
  parts.push(`<svg viewBox="0 0 800 352" role="img" aria-label="The traversal pair over the same trips grid. Left, row-major: badges number the visits 1 to 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major: the same six cells visited column by column, printing 7 2 2 5 4 3. Elbow arcs mark the wrap from the end of one row down to the next row, and the jump from the bottom of one column up to the top of the next. Either order sums to the same grand 23 — the visits change, the grid does not.">`)
  parts.push(`<defs><marker id="j24tBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker><marker id="j24tViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="168" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">row-major — rows outer</text>`)
  parts.push(`<text x="564" y="30" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">column-major — columns outer</text>`)
  const leftBadges = [
    [1, 2],
    [3, 4],
    [5, 6],
  ]
  const rightBadges = [
    [1, 4],
    [2, 5],
    [3, 6],
  ]
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const lx = 64 + c * 104
      const ly = 76 + r * 56
      parts.push(`<rect x="${lx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${lx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${lx + 16}" cy="${ly + 16}" r="11" fill="#2563eb"/>`)
      parts.push(`<text x="${lx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${leftBadges[r][c]}</text>`)
      const rx = 460 + c * 104
      parts.push(`<rect x="${rx}" y="${ly}" width="104" height="56" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
      parts.push(`<text x="${rx + 52}" y="${ly + 42}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" font-weight="600" fill="#1e293b">${gridVals[r][c]}</text>`)
      parts.push(`<circle cx="${rx + 16}" cy="${ly + 16}" r="11" fill="#7c3aed"/>`)
      parts.push(`<text x="${rx + 16}" y="${ly + 20}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${rightBadges[r][c]}</text>`)
    }
  }
  parts.push(`<line x1="93" y1="92" x2="169" y2="92" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="148" x2="169" y2="148" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="93" y1="204" x2="169" y2="204" stroke="#2563eb" stroke-width="1.5" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,92 L 288,92 L 288,58 L 148,58 L 148,130" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<path d="M 198,150 L 288,150 L 288,254 L 100,254 L 100,245" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tBlue)"/>`)
  parts.push(`<line x1="476" y1="105" x2="476" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="476" y1="161" x2="476" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="105" x2="580" y2="135" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<line x1="580" y1="161" x2="580" y2="191" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<path d="M 476,219 L 476,254 L 688,254 L 688,58 L 584,58 L 584,78" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#j24tViolet)"/>`)
  parts.push(`<text x="168" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 5 2 4 2 3</text>`)
  parts.push(`<text x="168" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">rows outer — finish a row, then step down</text>`)
  parts.push(`<text x="564" y="288" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">prints: 7 2 2 5 4 3</text>`)
  parts.push(`<text x="564" y="306" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">columns outer — finish a column, then step right</text>`)
  parts.push(`<circle cx="400" cy="160" r="16" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="165" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">vs</text>`)
  parts.push(`<text x="400" y="330" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#334155">the same six cells · the same six values · the same grand 23 — only the order of the visits changes</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE FOR-EACH vs INDEXED LOOP PLATE: the index hand */
/* (position held, value fetched) above the value hand (value held,    */
/* no index row at all).                                              */
/* ------------------------------------------------------------------ */

function jav24ForeachSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 378" role="img" aria-label="The for-each versus indexed loop plate. Top plate, the indexed for loop — the index hand: five cells with values 412, 265, 388, 154, 301 and an index row 0 to 4 beneath them; an arrow points up at index 2, labelled the index hand i = 2, with km of i fetching 388. Bottom plate, the for-each loop — the value hand: the same five cells with no index row at all; a chip labelled k = 388 sits on the third cell, holding the value itself. The indexed loop owns positions; the for-each never creates one.">`)
  parts.push(`<defs><marker id="j24fBlue" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/></marker></defs>`)
  parts.push(`<text x="400" y="26" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the indexed for — the index hand</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    parts.push(`<rect x="${cx}" y="52" width="88" height="48" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 44}" y="82" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
    parts.push(`<text x="${cx + 44}" y="118" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${i}</text>`)
  }
  parts.push(`<line x1="400" y1="152" x2="400" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#j24fBlue)"/>`)
  parts.push(`<text x="400" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">the index hand: i = 2 — the position is yours</text>`)
  parts.push(`<text x="400" y="192" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">km[i] fetches the value: 388</text>`)
  parts.push(`<line x1="40" y1="214" x2="760" y2="214" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<text x="400" y="240" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the for-each — the value hand</text>`)
  parts.push(`<rect x="366" y="250" width="68" height="22" rx="11" fill="#7c3aed"/>`)
  parts.push(`<text x="400" y="265" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">k = 388</text>`)
  for (let i = 0; i < 5; i++) {
    const cx = 180 + i * 88
    const hot = i === 2
    parts.push(`<rect x="${cx}" y="280" width="88" height="48" fill="#7c3aed" fill-opacity="${hot ? 0.12 : 0}" stroke="${hot ? '#7c3aed' : '#64748b'}" stroke-width="${hot ? 2 : 1.5}"/>`)
    parts.push(`<text x="${cx + 44}" y="310" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="${hot ? '#7c3aed' : '#1e293b'}">${values[i]}</text>`)
  }
  parts.push(`<text x="400" y="348" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">the value hand: k = 388 — the index never exists</text>`)
  parts.push(`<text x="400" y="366" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">no position to print · no backwards walk · no early stop</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE TWO WORLDS INSIDE THE BRACKETS: an int[]      */
/* whose slots hold the numbers, against a String[] whose slots hold   */
/* arrows to objects — one slot still null and priced.                 */
/* ------------------------------------------------------------------ */

function jav24RefSvg(): string {
  const values = [412, 265, 388, 154, 301]
  const parts: string[] = []
  parts.push(`<svg viewBox="0 0 800 296" role="img" aria-label="The two worlds inside the brackets. Left, int[] km — the value world: five slots holding 412, 265, 388, 154 and 301, each slot holding the number itself; reading km of 0 copies the 412 out. Right, String[] trails — the reference world: three slots each holding an arrow aimed at a String object — Kalsubai and Rajgad exist, the third slot was never assigned and holds null, its object slot empty. The strip below prices the null slot: a method call through it throws NullPointerException; the fix is assignment first.">`)
  parts.push(`<defs><marker id="j24rViolet" viewBox="0 0 8 8" refX="6.5" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 Z" fill="#7c3aed"/></marker></defs>`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the two worlds inside the brackets — values in the slots, or arrows</text>`)
  parts.push(`<text x="194" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#2563eb">int[] km — the value world</text>`)
  parts.push(`<rect x="24" y="68" width="340" height="116" rx="8" fill="#2563eb" fill-opacity="0.06" stroke="#2563eb" stroke-width="1.5"/>`)
  for (let i = 0; i < 5; i++) {
    const cx = 29 + i * 66
    parts.push(`<rect x="${cx}" y="84" width="62" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 31}" y="116" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">${values[i]}</text>`)
  }
  parts.push(`<text x="194" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds the number itself</text>`)
  parts.push(`<text x="194" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">reading the first slot copies the 412 out</text>`)
  parts.push(`<text x="606" y="56" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#7c3aed">String[] trails — the reference world</text>`)
  parts.push(`<rect x="436" y="68" width="340" height="116" rx="8" fill="#7c3aed" fill-opacity="0.06" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<rect x="452" y="76" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="93" x2="570" y2="93" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="76" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="97" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Kalsubai</text>`)
  parts.push(`<rect x="452" y="114" width="100" height="34" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>`)
  parts.push(`<line x1="466" y1="131" x2="570" y2="131" stroke="#7c3aed" stroke-width="2" marker-end="url(#j24rViolet)"/>`)
  parts.push(`<rect x="576" y="114" width="120" height="34" rx="6" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/>`)
  parts.push(`<text x="636" y="135" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#1e293b">Rajgad</text>`)
  parts.push(`<rect x="452" y="152" width="100" height="34" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="502" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#dc2626">null</text>`)
  parts.push(`<rect x="576" y="152" width="120" height="34" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>`)
  parts.push(`<text x="636" y="173" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#dc2626">no object</text>`)
  parts.push(`<text x="606" y="200" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">each slot holds an arrow — a reference</text>`)
  parts.push(`<text x="606" y="218" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the third slot was never assigned: null</text>`)
  parts.push(`<line x1="400" y1="60" x2="400" y2="226" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4"/>`)
  parts.push(`<rect x="40" y="232" width="720" height="52" rx="8" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="254" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#dc2626">the null slot is priced: a method call through it throws NullPointerException</text>`)
  parts.push(`<text x="400" y="274" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">the fix is assignment first — aim the arrow at a real string — then call through it</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* Solution figure — THE SCANNER NEWLINE TRAP: the buffer drawn as     */
/* character cells; three calls consume exactly their shares.          */
/* ------------------------------------------------------------------ */

function jav24ScanSvg(): string {
  const parts: string[] = []
  const chars: [string, boolean][] = [
    ['3', false],
    ['4', false],
    ['nl', true],
    ['P', false],
    ['u', false],
    ['n', false],
    ['e', false],
    ['nl', true],
  ]
  parts.push(`<svg viewBox="0 0 800 272" role="img" aria-label="The Scanner newline trap, drawn on the input buffer. The buffer holds the characters 3, 4, newline, P, u, n, e, newline — the member typed 34, pressed Enter, typed Pune, pressed Enter. Three bars under the cells show what each call consumes: in.nextInt consumes the 3 and the 4 and stops before the newline, returning 34; the very next in.nextLine consumes only the leftover newline and returns the empty string; a further in.nextLine finally returns Pune. The strip below gives the idiom: after a number, spend one nextLine to clear the newline, then read the real line.">`)
  parts.push(`<text x="400" y="24" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="#64748b">the newline trap — what each call consumes from the buffer</text>`)
  parts.push(`<text x="184" y="64" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">the input buffer, as typed</text>`)
  for (let i = 0; i < 8; i++) {
    const cx = 40 + i * 36
    const nl = chars[i][1]
    parts.push(`<rect x="${cx}" y="76" width="36" height="44" fill="${nl ? '#d97706' : '#e2e8f0'}" fill-opacity="${nl ? 0.15 : 1}" stroke="${nl ? '#d97706' : '#64748b'}" stroke-width="1.5"/>`)
    parts.push(`<text x="${cx + 18}" y="103" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="${nl ? 12 : 13}" font-weight="600" fill="${nl ? '#d97706' : '#1e293b'}">${chars[i][0]}</text>`)
  }
  parts.push(`<rect x="40" y="128" width="72" height="8" fill="#2563eb"/>`)
  parts.push(`<rect x="112" y="128" width="36" height="8" fill="#d97706"/>`)
  parts.push(`<rect x="148" y="128" width="180" height="8" fill="#059669"/>`)
  parts.push(`<text x="184" y="156" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">nl = the newline character</text>`)
  parts.push(`<text x="184" y="174" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#64748b">typed when the member presses Enter</text>`)
  const rows: [string, string, string][] = [
    ['in.nextInt()', 'returns 34 — digits, then it stops', '#2563eb'],
    ['in.nextLine()', 'the empty string — just the newline', '#d97706'],
    ['in.nextLine()', 'Pune — the real line, at last', '#059669'],
  ]
  for (let i = 0; i < 3; i++) {
    const cy = 70 + i * 40
    parts.push(`<rect x="368" y="${cy}" width="150" height="32" rx="6" fill="${rows[i][2]}"/>`)
    parts.push(`<text x="443" y="${cy + 21}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#ffffff">${rows[i][0]}</text>`)
    parts.push(`<text x="530" y="${cy + 21}" text-anchor="start" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">${rows[i][1]}</text>`)
  }
  parts.push(`<rect x="40" y="196" width="720" height="64" rx="8" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-width="1.5"/>`)
  parts.push(`<text x="400" y="220" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="600" fill="#059669">the idiom: after a number, spend one nextLine to clear the newline — then read the real line</text>`)
  parts.push(`<text x="400" y="244" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#334155">without it, the first line read returns the empty string and the roster silently loses its line</text>`)
  parts.push(`</svg>`)
  return parts.join('')
}

export const blocks24c: Block[] = [
  {
    kind: 'heading',
    text: 'Two orders, one grid: the craft of traversal',
  },
  {
    kind: 'para',
    text: 'A traversal is a deliberate order of visits to every element of a structure — the word earns its keep because a grid supports more than one honest order. The row-major walk makes rows the outer loop: it finishes row 0’s two values, steps down to row 1, then row 2 — visiting 7, 5, 2, 4, 2, 3 in that order. The column-major walk makes columns the outer loop: it finishes the whole 2025 column top to bottom, then the 2026 column — visiting 7, 2, 2, 5, 4, 3. The same six cells, the same six values, the same grand 23 — only the order of the visits changes. And the order is not decoration: a row-sum census reads naturally in row-major, because one sweep of the inner loop is one row; a column census reads naturally in column-major, for the mirrored reason.',
  },
  {
    kind: 'algorithm',
    title: 'the row-major walk — rows outer',
    lines: [
      { code: 'for (int r = 0; r < trips.length; r++) {', note: 'r visits the rows: 0, 1, 2 — the outer loop owns the trail' },
      { code: '    for (int c = 0; c < trips[r].length; c++) {', note: 'for EACH row, c sweeps that row’s columns — the inner loop finishes a whole row before r steps down' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 5 2 4 2 3 — six values, three rows of two' },
      { code: '    }', note: 'the inner loop closes — one row is done' },
      { code: '    System.out.println();', note: 'one line per row — the grid prints the way it is stored' },
      { code: '}', note: 'the outer loop closes — all six cells visited exactly once' },
    ],
    note: 'output: 7 5 / 2 4 / 2 3 — and the row census reads off each line: 7 + 5 = 12, 2 + 4 = 6, 2 + 3 = 5',
  },
  {
    kind: 'algorithm',
    title: 'the column-major walk — columns outer',
    lines: [
      { code: 'for (int c = 0; c < trips[0].length; c++) {', note: 'c visits the columns: 0 (2025), 1 (2026) — the outer loop owns the year' },
      { code: '    for (int r = 0; r < trips.length; r++) {', note: 'for EACH column, r sweeps its rows top to bottom' },
      { code: '        System.out.print(trips[r][c] + " ");', note: 'the visit order: 7 2 2 5 4 3 — the same six cells, a different order' },
      { code: '    }', note: 'the inner loop closes — one column is done' },
      { code: '    System.out.println();', note: 'one line per column — 2025’s census line, then 2026’s' },
      { code: '}', note: 'the outer loop closes — every cell again, exactly once' },
    ],
    note: 'output: 7 2 2 / 5 4 3 — and the column census reads off each line: 7 + 2 + 2 = 11, then 5 + 4 + 3 = 12',
  },
  {
    kind: 'figure',
    caption: 'The traversal pair over the same trips grid. Left, row-major — blue badges number the visits 1 → 6 as the walk finishes a row before stepping down, printing 7 5 2 4 2 3. Right, column-major — violet badges number the same six cells visited column by column, printing 7 2 2 5 4 3. The dashed elbows mark the wraps: from a row’s end down to the next row’s start, and from a column’s bottom up to the next column’s top. Either order visits six cells once and sums to the same grand 23.',
    svg: jav24TraverseSvg(),
  },
  {
    kind: 'para',
    text: 'Two craft rules keep the walk honest on any grid, rectangular or not. First, the bounds have two floors: the outer loop tests r against trips.length — the number of rows — while the inner loop tests c against trips[r].length — the length of THIS row. Second, the inner test must be re-asked for every row: hard-coding row 0’s length inside the inner condition is the rectangular habit, correct only while every row matches row 0, and silently wrong on the first jagged grid it meets. The row-length form trips[r].length never lies, because it asks each row for its own length on every single sweep — the extra comparison is cheap and the honesty is not.',
  },
  {
    kind: 'para',
    text: 'The jagged legality follows straight from the arrays-of-arrays truth: each row is a separately created array, so nothing in the language forces equal lengths. Suppose the club had logged a third year for Kalsubai only — that one row could hold three values while its siblings held two, and the array would be perfectly legal. Every walk of such a grid must ask each row its own length; every sum must accumulate row by row, never by an assumed rectangle. The examination craft loves the jagged grid for exactly this reason: the rectangular assumption compiles happily and lies quietly, while the row-length honesty costs one clause and never lies.',
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'The AP craft — units 6 and 7 own this seat',
    text: 'The AP Computer Science A units 6 and 7 examine exactly this lesson: array creation and traversal, the enhanced for, the 2D grid, the row sum, the column sum, and the out-of-bounds trap. The standing question shapes: a nested pair whose bounds must be verified floor by floor; a row-sum accumulator that must be reset OUTSIDE the inner loop; a column-sum walk with the two loops swapped; and the index-swap trap — writing the column index where the row index belongs — which on a square grid compiles and quietly reads the transpose. Predict-the-output is the signature form: walk the loops by hand, one visit at a time, exactly as the badges in the figure number them. The OCA and OCP registers add their own staple: arrays expose length as a field, String answers length(), and the exams love setting the three spellings against one another.',
  },
  {
    kind: 'heading',
    text: 'The IO census: the roster at the keyboard',
  },
  {
    kind: 'para',
    text: 'Every array so far was born as a literal inside the source — honest, but not how clubs actually run. The roster arrives at a keyboard, one line at a time, and Java’s console reader is the Scanner class: constructed attached to the standard input stream — the keyboard — it consumes typed text token by token. The class lives in java.util, so the file’s first lines pay the import toll. The method census is short and worth memorising as a census: next() reads one whitespace-delimited word; nextInt() reads a number’s digits and converts them to an int; nextDouble() does the same for the double world; nextLine() reads everything up to the end of the line, spaces included. There are also the lookahead questions — hasNext and hasNextInt — that ask without consuming; they join the story when the club starts reading input it cannot fully trust.',
  },
  {
    kind: 'algorithm',
    title: 'the keyboard census — one member, honestly read',
    lines: [
      { code: 'import java.util.*;', note: 'Scanner lives in java.util — the import toll, paid once at the top' },
      { code: 'Scanner in = new Scanner(System.in);', note: 'attach the reader to the standard input stream — the keyboard' },
      { code: 'System.out.print("Name: "); String name = in.next();', note: 'one word, whitespace-delimited: Asha' },
      { code: 'System.out.print("Age: "); int age = in.nextInt();', note: 'digits read and converted: 34 — and the newline after them is left unconsumed' },
      { code: 'in.nextLine();', note: 'the clearing call: spend the leftover newline before it betrays the next read' },
      { code: 'System.out.print("City: "); String city = in.nextLine();', note: 'the whole line, spaces included: Pune' },
      { code: 'System.out.printf("Roster: %s · %d · mean %.2f", name, age, 304.0);', note: 'the three codes: %s the string, %d the integer, %.2f the two-decimal mean' },
    ],
    note: 'one report line: Roster: Asha · 34 · mean 304.00',
  },
  {
    kind: 'table',
    caption: 'the console session — prompts, typed answers, and the call that consumes each',
    head: ['The console shows', 'The member types', 'The call that consumes it'],
    rows: [
      ['Name: ', 'Asha', 'in.next() — one whitespace-delimited word'],
      ['Age: ', '34', 'in.nextInt() — digits, converted, newline left behind'],
      ['City: ', 'Pune', 'in.nextLine() — after the clearing call, the line is real'],
      ['Roster: Asha · 34 · mean 304.00', '—', 'printf with %s · %d · %.2f'],
    ],
  },
  {
    kind: 'para',
    text: 'The clearing call in the algorithm is this lesson’s famous trap, paid in advance. nextInt() stops at the first character that cannot belong to a number — so the newline the member typed after 34 is left sitting in the buffer, unconsumed. If the very next call is nextLine(), that call does exactly what it promises — reads to the end of the current line — but the current line is already over: all that remains of it is the leftover newline. The call consumes that newline and returns the empty string, and the member’s city has vanished into a character nobody wanted. Nothing throws; the roster just loses a line, which is worse, because it fails quietly. Two cures are idiomatic. Spend one extra nextLine() after the number, deliberately, commented as the clearing call — the algorithm’s fifth line. Or read whole lines only and convert on the string side, the lesson 2.3 walk: hand the line to Integer.parseInt, whose NumberFormatException risk that lesson already named for text that is not a number.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The newline trap — numbers stop before the line ends',
    text: 'The rule in one line: number-reading methods stop before the newline; nextLine() consumes it. Mix them in the wrong order — a number read followed by a line read — and the line you wanted comes back as the empty string. The bug is silent: nothing throws, the roster simply loses a line, and the loss surfaces far from its cause. The fix is one deliberate nextLine() after any number that is followed by a line read — and the exercise set draws the buffer itself, cell by cell, so you can watch each call consume exactly its share.',
  },
  {
    kind: 'para',
    text: 'The output side has two speeds, and the club has used the slow one since chapter 1: println prints its text and ends the line. The fast one is printf, which prints WITHOUT ending the line and formats while it goes. The first argument is the format string: literal text plus conversion codes that each begin with a percent sign, and every further argument replaces one code, in order. Three codes carry this club’s reports. %d carries a decimal integer — a single fetch of 412. %s carries a string — a name, a city. %.2f carries a floating-point value forced to two decimal places: the mean that printed as 304.0 in the plain world prints as 304.00 under the code — the census line the ledger always wanted. Widths and flags sit on the same bench: a width pads the field, and the comma flag groups thousands, turning the season sum into 1,520.00. And String.format is the same engine returning the string instead of printing it — the format walk lesson 2.3 already met.',
  },
  {
    kind: 'table',
    caption: 'the printf census — three codes carry the report',
    head: ['Code', 'Carries', 'The call', 'Prints'],
    rows: [
      ['%d', 'a decimal integer', 'printf("%d", 412)', '412'],
      ['%s', 'a string', 'printf("%s", "Asha")', 'Asha'],
      ['%.2f', 'a float, two decimals', 'printf("%.2f", 304.0)', '304.00'],
      ['%,.2f', 'grouped, two decimals', 'printf("%,.2f", 1520.0)', '1,520.00'],
    ],
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'An heirloom from C',
    text: 'The f in printf is older than Java: the method follows the formatting conventions of the C standard library, a lineage the ground itself calls venerable. Java inherited the little language deliberately — the codes, the flags, the field widths — in exchange for never writing a formatting loop by hand. Scanner is the younger partner, arriving with Java 5 to give the console a token reader. When you meet percent codes in C, or in another language’s standard library, you are not learning a second dialect: you are meeting a family heirloom that Java decided was too good to reinvent.',
  },
  {
    kind: 'heading',
    text: 'The fixed-size home',
  },
  {
    kind: 'para',
    text: 'Look back at what the club now owns. One variable names five kilometres; one grid names six numbers of history; one reader accepts the roster at the keyboard; one formatter prints the mean as 304.00. This is the chapter’s promise kept — the fundamental structures are fundamental because everything later stands on them. And the home has a law stamped in its foundation: the length is fixed at creation. That honesty is about to be tested rather than abandoned. Chapter 5’s exceptions will formalize what you already met at the fence — ArrayIndexOutOfBoundsException is an exception, and the machinery behind it is a chapter of its own. Chapter 6’s collections will offer the growing list — an array wearing a growth mechanism — and the choice between fixed and growing becomes an engineering decision the club will make with open eyes.',
  },
  {
    kind: 'para',
    text: 'The next lesson gives this data its algorithmic spine. The linear search walks the km array probe by probe until it finds Chetan’s 388; the binary search halves the sorted ledger; the sorts re-seat it pass by pass; the recursion sums it in five calls. Every one of those algorithms is a loop you already own, aimed at an array you already know — which is why this seat came first and the spine comes second. The data home is built. The spine moves in next.',
  },
  {
    kind: 'quiz',
    title: 'Check yourself',
    items: [
      {
        q: 'The club’s ledger lives as int[] km = {412, 265, 388, 154, 301};. Which statement is true?',
        options: [
          'km[1] holds 412, because the first element sits at index 1.',
          'The array can grow to six slots for next season by assigning a new length to km.length.',
          'km[5] throws ArrayIndexOutOfBoundsException, because the valid indices are 0 through 4.',
          'km[4] holds 412 — Asha’s count — at the array’s last slot.',
          'The length is read by calling km.length(), just as a String answers length().',
        ],
        answer: 2,
        explain: 'Option 2 is the fence law: the array has length 5, so the valid indices run 0 … 4, and asking for slot 5 throws ArrayIndexOutOfBoundsException at run time — the fence, not a guess. Option 0 miscounts: the first element sits at index 0, and km[1] holds Bala’s 265. Option 1 violates the honest size law: the length is fixed at creation, no assignment can change it, and growth means a new array or chapter 6’s collections. Option 3 swaps the ends: km[4] holds Esha’s 301; Asha’s 412 lives at km[0]. Option 4 confuses the spellings: arrays expose length as a field — km.length, no parentheses — while length() is the method String answers.',
      },
      {
        q: 'The season matrix is declared as three trail rows — Kalsubai, Rajgad, Harishchandragad — crossing two year columns, 2025 and 2026, holding {7, 5}, {2, 4}, {2, 3}. What is trips[0][1]?',
        options: [
          '5 — Kalsubai’s trip count for 2026.',
          '7 — Kalsubai’s trip count for 2025.',
          '4 — Rajgad’s trip count for 2026.',
          '12 — the whole 2026 column, returned as one value.',
          'The expression fails to compile, because a 2D array is indexed with one bracket pair, not two.',
        ],
        answer: 0,
        explain: 'Option 0 is right: the first index names the row — 0 is Kalsubai — and the second names the column — 1 is 2026 — and that cell holds 5. Option 1 is off by a column: index 1 is the second column, 2026; the 7 for 2025 sits at trips[0][0]. Option 2 is off by a row: Rajgad is row 1, and its 2026 count is trips[1][1] = 4. Option 3 expects an aggregate, but two indexes select exactly one cell — the column total 12 is a loop’s work (5 + 4 + 3), never a single fetch. Option 4 invents a syntax error: two bracket pairs is precisely the 2D indexing form, and both indexes are required.',
      },
      {
        q: 'The same matrix holds the club’s honest history. What is the 2025 column census — the sum of the first column?',
        options: [
          '12 — the two years share the same total.',
          '23 — the grand total across both years.',
          '6 — Rajgad’s row sum can stand in for the column.',
          '11 — the honest year before: 7 + 2 + 2.',
          '10 — the number of trips the ledger lost.',
        ],
        answer: 3,
        explain: 'Option 3 is the pinned census: the 2025 column holds Kalsubai’s 7, Rajgad’s 2 and Harishchandragad’s 2, and 7 + 2 + 2 = 11 trips. Option 0 names the wrong year: 12 is the 2026 column (5 + 4 + 3) — the ch.1 pin of 12 trips held for 2026, not 2025. Option 1 jumps to the whole story: 23 is the grand total, 11 + 12 across both columns. Option 2 reads sideways: 6 is Rajgad’s row sum (2 + 4), a row, not a column. Option 4 counts nothing in the ledger — no trips were lost, and the honest arithmetic gives 11.',
      },
      {
        q: 'A roster program runs a Scanner on System.in, reads a member’s age with nextInt(), and then immediately reads a city with nextLine(). The member types 34, presses Enter, then types Pune and presses Enter again. What does the nextLine() call return?',
        options: [
          'Pune — the scanner skips empty leftovers and finds the next real line.',
          '34 — the line reader re-reads the number still sitting in the buffer.',
          'An exception — leftover input cannot be consumed twice.',
          'The empty string — nextInt() consumed 34 and stopped before the newline, so nextLine() meets only that newline and returns what remains of the line: nothing.',
          'null — no text object was typed after the number.',
        ],
        answer: 3,
        explain: 'Option 3 traces the buffer honestly: nextInt() stops at the first character that cannot belong to a number, leaving the newline unconsumed; the next nextLine() then reads to the end of the current line, and the current line is already over — it returns the empty string. Option 0 invents a skip the class never promised: the scanner does not look ahead past the newline on its own. Option 1 double-counts: the digits are gone once nextInt() consumed them. Option 2 overstates the damage: nothing throws — the failure is silent, which is what makes the trap famous. Option 4 mistakes an empty string for no object: nextLine() returns a real, empty String, not null. The cure is the clearing call — one deliberate nextLine() after the number — or reading whole lines and converting with the string side’s parse walk.',
      },
      {
        q: 'The season report wants the mean in fixed decimal form. What does System.out.printf with the format text "Mean km: %.2f" and the value 304.0 print?',
        options: [
          'Mean km: 304.0 — one decimal, the plain print form.',
          'Mean km: 304 — the fraction is dropped, as with the integer code.',
          'Mean km: 304.00 — two decimals, exactly as the code asks.',
          'Mean km: 3.04e+02 — the float code switches to scientific form.',
          'Mean km: 304,00 — the group separator replaces the decimal point.',
        ],
        answer: 2,
        explain: 'Option 2 is the pinned verdict: %.2f forces two decimal places, so 304.0 prints as 304.00 — the census line the ledger wanted. Option 0 describes plain printing, which keeps the shortest form — 304.0. Option 1 describes truncation, but the integer code %d would not even accept the double; the two-decimal code rounds the display, it never drops the fraction. Option 3 invents a switch the code does not make: scientific form needs a different conversion character, and %.2f is fixed-point by definition. Option 4 confuses the comma flag with the decimal separator: the flag groups thousands — 1,520.00 — and the decimal point stays a point.',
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
            q: 'The ledger array is int[] km = {412, 265, 388, 154, 301};. Without running anything, state (a) the array’s length, (b) km[0] and its owner, (c) km[4] and its owner, (d) what km[5] does, and (e) the sum, mean, maximum and minimum of the five values.',
            solution: [
              'Take the declaration as the club keeps it: five literals in roster order — Asha 412, Bala 265, Chetan 388, Divya 154, Esha 301 — so the length is counted and fixed at 5.',
              'So, the ends of the fence: km[0] holds 412, Asha’s count, and km[4] holds 301, Esha’s count — the first index is 0 and the last is length − 1 = 4.',
              'Now, the fence itself: km[5] names no slot — the valid indices are 0 through 4 — so the runtime throws ArrayIndexOutOfBoundsException rather than guessing.',
              'Check the aggregate census: the running sum builds 412, 677, 1,065, 1,219 and lands at 1,520; divided by 5 that is the mean 304.0, computed in the double world.',
              'Hence the full read: length 5 · km[0] = 412 (Asha) · km[4] = 301 (Esha) · km[5] throws · sum 1,520, mean 304.0, max 412 (Asha), min 154 (Divya).',
            ],
            answer: 'Length 5; km[0] = 412 (Asha); km[4] = 301 (Esha); km[5] throws ArrayIndexOutOfBoundsException; sum 1,520 · mean 304.0 · max 412 · min 154.',
          },
          {
            q: 'A club report can print the ledger two ways: the indexed for, which owns a position, and the enhanced for — for each int k in km — which owns only a value. (a) List, in order, the five values the enhanced for visits. (b) Name two tasks the indexed loop can do that the for-each cannot.',
            solution: [
              'Take the walker’s one promise: the for-each visits the slots in slot order, holding each VALUE in turn and never creating an index.',
              'So, the visit order is the ledger’s own order: 412, then 265, then 388, then 154, then 301 — five visits, and the walk ends when the slots do.',
              'Now, the indexed loop’s extra powers: it holds i, so it can print the position beside the value — 0 with 412, 1 with 265, and so on — a task the value hand cannot do at all.',
              'Check a second power: the index can be steered — walk backwards from 4 to 0, stop after the third visit, or touch every other slot — none of which a walker without an index can manage.',
              'Hence: the for-each prints 412 265 388 154 301 in that fixed order; the indexed loop alone can report positions and steer the walk — backwards, early-stopped, or by steps.',
            ],
            answer: 'The for-each visits 412, 265, 388, 154, 301 in slot order; the indexed loop alone can print each position and steer the walk — backwards, partial, or by steps.',
            figures: [
              {
                caption: 'The for-each versus indexed loop plate. Above, the index hand: the index row 0 … 4 beneath the cells, with i = 2 pointing up and km[i] fetching 388. Below, the value hand: a chip holding k = 388 rests on the third cell, and there is no index row at all.',
                svg: jav24ForeachSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The bench is called: the sort from the utility class runs on the ledger {412, 265, 388, 154, 301}. (a) What does the one-call dump print afterwards? (b) Whose counts sit at index 0 and index 4 after the sort? (c) Does the sort change the season total?',
            solution: [
              'Take the pinned re-seating: the sort orders the five values ascending — 154, 265, 301, 388, 412 — the same five values, new seats.',
              'So, the one-call dump wraps them in brackets and commas: [154, 265, 301, 388, 412] — a string, produced without writing a loop.',
              'Now, the ends: index 0 holds 154, Divya’s count, and index 4 holds 412, Asha’s — the minimum and maximum have swapped ends with nobody in between moved out of order.',
              'Check the total: sorting re-seats values, it never changes them, so the sum stays 1,520 and the mean stays 304.0 — order is free, values are not.',
              'Hence: [154, 265, 301, 388, 412]; Divya at index 0, Asha at index 4; and the season total is untouched at 1,520.',
            ],
            answer: '[154, 265, 301, 388, 412] — Divya’s 154 at index 0, Asha’s 412 at index 4; the sum stays 1,520, because sorting re-seats values without changing them.',
          },
          {
            q: 'Write the season matrix — three trail rows (Kalsubai, Rajgad, Harishchandragad) crossing two year columns (2025, 2026) with the values {7, 5}, {2, 4}, {2, 3} — and compute (a) trips[0][1] and what it names, (b) the 2026 column census, (c) the 2025 column census, (d) the three row sums, and (e) the grand total, verified both ways.',
            solution: [
              'Take the grid as stored: row 0 is Kalsubai {7, 5}, row 1 is Rajgad {2, 4}, row 2 is Harishchandragad {2, 3} — row index first, column index second, both from zero.',
              'So, the single fetch: trips[0][1] is row 0 (Kalsubai), column 1 (2026): the value 5.',
              'Now, the columns: 2026 gathers 5 + 4 + 3 = 12 trips — the ch.1 pin of 12 trips held — while 2025 gathers 7 + 2 + 2 = 11, the quieter year before.',
              'Check the rows: Kalsubai 7 + 5 = 12, Rajgad 2 + 4 = 6, Harishchandragad 2 + 3 = 5 — three row sums along the right rail.',
              'Hence the grand total both ways: 12 + 6 + 5 = 23 across the rows, and 11 + 12 = 23 down the columns — the double entry agrees, as a census must.',
            ],
            answer: 'trips[0][1] = 5 (Kalsubai, 2026) · 2026 column 12 (the ch.1 pin held) · 2025 column 11 · row sums 12, 6, 5 · grand 23 — and 12 + 6 + 5 = 23 = 11 + 12.',
          },
          {
            q: 'The club drafts two arrays: the ledger int[] km with the five counts, and a trail-name array of three slots with the first two assigned — Kalsubai at slot 0, Rajgad at slot 1 — and the third left as created. (a) What do the slots of each array hold? (b) What exactly happens on a method call through the third name slot? (c) Why can the ledger’s world never fail that way?',
            solution: [
              'Take the element types as the law: an int array holds values, so the ledger’s five slots hold the numbers 412, 265, 388, 154, 301 themselves; a String array holds references, so the name array’s slots hold arrows.',
              'So, the name array’s census: slot 0 aims at the Kalsubai string, slot 1 aims at the Rajgad string — and slot 3? no: slot 2 was never assigned, so it holds the default null: an arrow aimed at nothing.',
              'Now, the price: a method call through the unassigned slot — asking it for its length — follows an arrow that does not exist, and the runtime answers NullPointerException.',
              'Check the fix: assignment first — aim slot 2 at a real string — after which every call through the slot has an object to land on.',
              'Hence the divide: the ledger’s slots hold plain values, and reading one is plain arithmetic — there is no arrow to follow, so there is no arrow to be missing; the null price belongs to the reference world alone.',
            ],
            answer: 'The ledger’s slots hold the values themselves; the name array’s slots hold references — two aimed at String objects, the third still null, so a call through it throws NullPointerException; an int array has no references to dereference, so it cannot fail that way.',
            figures: [
              {
                caption: 'The two worlds inside the brackets. Left, the value world: five slots holding 412 through 301, the number in the slot itself. Right, the reference world: three slots holding arrows — two aimed at the Kalsubai and Rajgad strings, the third dashed and null with an empty object slot beside it.',
                svg: jav24RefSvg(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The season grid is walked twice with nested loops: rows outer, then columns outer. (a) Write the exact sequence of the six values each walk prints. (b) Show that both walks reach the same total. (c) Why does the row-sum census read naturally in the first order but awkwardly in the second?',
            solution: [
              'Take the row-major walk: finish row 0 before stepping down — 7, 5, then 2, 4, then 2, 3 — six visits, one row at a time.',
              'So, the print sequence is 7 5 2 4 2 3; the column-major walk instead finishes each column top to bottom — 7, 2, 2, then 5, 4, 3 — printing 7 2 2 5 4 3.',
              'Now, the totals: the first order adds 7 + 5 + 2 + 4 + 2 + 3 = 23; the second adds 7 + 2 + 2 + 5 + 4 + 3 = 23 — addition does not care about the itinerary, only about the passengers.',
              'Check the census shapes: in row-major, one sweep of the inner loop IS one row, so the row sums 12, 6, 5 fall out of three inner sweeps; in column-major, a row’s pieces are scattered across passes — Kalsubai’s 7 arrives on the first column sweep and its 5 only on the second — so a row sum must be gathered across two different passes.',
              'Hence: row-major prints 7 5 2 4 2 3, column-major prints 7 2 2 5 4 3, both total 23 — and the row census is natural in the first because the inner loop’s sweep is exactly a row, while in the second a row’s pieces are scattered across passes.',
            ],
            answer: 'Row-major prints 7 5 2 4 2 3; column-major prints 7 2 2 5 4 3; both sum to 23. The row sums (12, 6, 5) fall out of row-major inner sweeps; in column-major a row’s values are scattered across different passes.',
          },
          {
            q: 'A keyboard census reads one member: a Scanner on System.in, an age read with the number-reading call, then an immediate city read with the line-reading call. The member types 34, presses Enter, types Pune, presses Enter. (a) What does the city read return, and why — trace the buffer. (b) Give the one-line fix. (c) After the fix, the report prints with %s for the name Asha, %d for the 34, and the two-decimal code for the mean 304.0 — write the exact report line.',
            solution: [
              'Take the buffer as it stands after the typing: the characters 3, 4, newline, P, u, n, e, newline — two lines of input, one number and one city.',
              'So, the number call consumes the digits 3 and 4 and stops at the first character that cannot belong to a number: the newline is left behind, unconsumed.',
              'Now, the line call: it reads to the end of the current line — and the current line is already over, its only remainder being that leftover newline — so it returns the empty string, and Pune waits one call away.',
              'Check the fix: spend one deliberate line call right after the number — the clearing call — so the next line call meets the real line and returns Pune; the string-side alternative reads whole lines and converts with the parse walk, at the price of the format-exception risk.',
              'Hence the report line: the codes fill in order — the string Asha, the integer 34, and the mean forced to two decimals — printing Roster: Asha · 34 · mean 304.00.',
            ],
            answer: 'The empty string — the number call stopped before the newline, and the first line call consumed only that leftover; the fix is one clearing line call after the number; the report prints Roster: Asha · 34 · mean 304.00.',
            figures: [
              {
                caption: 'The newline trap drawn on the buffer: cells for 3, 4, newline, P, u, n, e, newline; the number call consumes 34 and stops, the next line call consumes only the newline and returns the empty string, and only a further line call returns Pune.',
                svg: jav24ScanSvg(),
              },
            ],
          },
        ],
      },
    ],
  },
]
