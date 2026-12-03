import type { Block } from '../../../src/data/library/types'

// part-dld31-c.ts — CS RUN 21, seat 3.1 'The Map Method: Two and Three
// Variables', chunk c: the cyclic flagship F and its two tied minimum
// covers, the essential-pair flagship G, the close and bridge, the quiz
// (V-DLD31, key [3,0,2,4,1]) and the exercises. Self-contained SVG
// builders for body figures 1 and 3 and the two solution figures live
// here, house palette, dark-mode safe. Every printed reading is
// engine-pinned in pins-dld3.txt; the pair census, both cyclic covers and
// both G covers are pinned verbatim, and G's quad completion z + xy'
// is the union of two pinned covers (verified independently on all 8 rows).

/**
 * Body figure 1 — the cyclic map of F = Σ(0,1,2,5,6,7): the 2×4 grid with
 * Gray column labels, the wraparound arrow joining yz = 00 to yz = 10, the
 * six 1s, and all six prime-implicant pairs drawn as colored outline
 * overlays (the wraparound pair in two dashed stubs), with the census
 * legend beneath.
 */
function dld31CyclicMapSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb'
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const x0 = 118, y0 = 110, cw = 120, ch = 100
  const colX = (c: number) => x0 + c * cw
  const colCx = (c: number) => x0 + c * cw + cw / 2
  // column order 00 01 11 10 → row-0 cells m0 m1 m3 m2, row-1 cells m4 m5 m7 m6
  const cells: { m: string; c: number; r: number; v: number }[] = [
    { m: 'm0', c: 0, r: 0, v: 1 }, { m: 'm1', c: 1, r: 0, v: 1 }, { m: 'm3', c: 2, r: 0, v: 0 }, { m: 'm2', c: 3, r: 0, v: 1 },
    { m: 'm4', c: 0, r: 1, v: 0 }, { m: 'm5', c: 1, r: 1, v: 1 }, { m: 'm7', c: 2, r: 1, v: 1 }, { m: 'm6', c: 3, r: 1, v: 1 },
  ]
  let g = ''
  for (const cell of cells) {
    const cx = colX(cell.c), cy = y0 + cell.r * ch
    if (cell.v === 1) g += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.12"/>`
    g += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 7}" text-anchor="middle" font-size="21" font-weight="600" fill="${cell.v === 1 ? ink : muted}" ${font} ${halo}>${cell.v}</text>`
    g += `<text x="${cx + 8}" y="${cy + ch - 8}" font-size="10" fill="${muted}" ${font}>${cell.m}</text>`
  }
  const pair = (x: number, y: number, w: number, h: number, color: string, dash: string, sw: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${color}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
  const tag = (x: number, y: number, s: string, color: string, size = 11.5) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${color}" ${font} ${halo}>${s}</text>`
  const overlays =
    pair(121, 113, 2 * cw - 6, ch - 6, accent, '', 1.8) + tag(238, 132, "x'y'", accent) +
    pair(127, 124, 38, ch - 24, '#7c3aed', '5 3', 1.6) + pair(553, 124, 38, ch - 24, '#7c3aed', '5 3', 1.6) + tag(146, 148, "x'z'", '#7c3aed', 11) +
    pair(251, 113, cw - 36, 2 * ch - 6, '#059669', '', 1.8) + tag(298, 234, "y'z", '#059669') +
    pair(487, 113, cw - 44, 2 * ch - 6, '#d97706', '', 1.8) + tag(524, 234, "yz'", '#d97706') +
    pair(256, 213, 2 * cw - 36, ch - 6, '#dc2626', '', 1.8) + tag(430, 298, 'xz', '#dc2626') +
    pair(371, 222, 2 * cw - 26, ch - 24, '#64748b', '6 3', 1.8) + tag(500, 240, 'xy', '#64748b')
  const legend =
    `<text x="16" y="336" font-size="12.5" font-weight="600" fill="${ink}" ${font}>The six prime implicants — all pairs; the engine finds no quad:</text>` +
    `<text x="30" y="360" font-size="12" font-weight="600" fill="${accent}" ${font}>x'y' = {0, 1}</text>` +
    `<text x="250" y="360" font-size="12" font-weight="600" fill="#7c3aed" ${font}>x'z' = {0, 2} — wraps</text>` +
    `<text x="470" y="360" font-size="12" font-weight="600" fill="#059669" ${font}>y'z = {1, 5}</text>` +
    `<text x="30" y="382" font-size="12" font-weight="600" fill="#d97706" ${font}>yz' = {2, 6}</text>` +
    `<text x="250" y="382" font-size="12" font-weight="600" fill="#dc2626" ${font}>xz = {5, 7}</text>` +
    `<text x="470" y="382" font-size="12" font-weight="600" fill="#64748b" ${font}>xy = {6, 7}</text>` +
    `<text x="16" y="412" font-size="12" fill="${ink}" ${font}>Census — pairs reaching each 1: m0: 2 · m1: 2 · m2: 2 · m5: 2 · m6: 2 · m7: 2.</text>` +
    `<text x="16" y="430" font-size="12" fill="${muted}" ${font}>No 1 has a single owner → no essential prime implicant → the minimum is a tie.</text>`
  return `<svg viewBox="0 0 700 446" role="img" aria-label="The cyclic three-variable map of F equals Sigma of 0,1,2,5,6,7: Gray column labels 00 01 11 10, a wraparound arrow joining the yz = 00 and yz = 10 columns, ones at m0 m1 m2 m5 m6 m7, and the six prime-implicant pairs drawn as colored overlays — every 1 lies in exactly two of them" ${font}>
  <defs>
    <marker id="dld31cyc-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${muted}"/></marker>
  </defs>
  <text x="16" y="22" font-size="13" font-weight="600" fill="${ink}" ${font}>The cyclic map of F = Σ(0,1,2,5,6,7)</text>
  <text x="358" y="42" text-anchor="middle" font-size="12" fill="${muted}" ${font}>wraparound: the yz = 00 and yz = 10 columns are adjacent — both hold z = 0</text>
  <path d="M 178 90 Q 358 50 538 90" fill="none" stroke="${muted}" stroke-width="1.5" marker-start="url(#dld31cyc-arr)" marker-end="url(#dld31cyc-arr)"/>
  <text x="100" y="104" text-anchor="end" font-size="12" fill="${muted}" ${font}>yz</text>
  <text x="178" y="104" text-anchor="middle" font-size="12" fill="${muted}" ${font}>00</text>
  <text x="298" y="104" text-anchor="middle" font-size="12" fill="${muted}" ${font}>01</text>
  <text x="418" y="104" text-anchor="middle" font-size="12" fill="${muted}" ${font}>11</text>
  <text x="538" y="104" text-anchor="middle" font-size="12" fill="${muted}" ${font}>10</text>
  <text x="100" y="165" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 0</text>
  <text x="100" y="265" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 1</text>
  <rect x="${x0}" y="${y0}" width="${4 * cw}" height="${2 * ch}" fill="none" stroke="${ink}" stroke-width="1.5"/>
  <line x1="${colX(1)}" y1="${y0}" x2="${colX(1)}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${colX(2)}" y1="${y0}" x2="${colX(2)}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${colX(3)}" y1="${y0}" x2="${colX(3)}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${x0}" y1="${y0 + ch}" x2="${x0 + 4 * cw}" y2="${y0 + ch}" stroke="${ink}" stroke-width="1"/>
  ${g}
  ${overlays}
  ${legend}
</svg>`
}

/**
 * Body figure 3 — the two tied minimum covers of the cyclic F on twin
 * mini-maps: cover A groups {0,1}, {2,6}, {5,7} (left) against cover B
 * groups {0,2}, {1,5}, {6,7} (right), identical ones, identical 6-literal
 * cost. Group colors match the cyclic-map figure's coding.
 */
function dld31TwinCoversSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb'
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const cw = 82, ch = 84, y0 = 88
  const map = (x0: number) => {
    const colCx = (c: number) => x0 + c * cw + cw / 2
    const cells: { m: string; c: number; r: number; v: number }[] = [
      { m: 'm0', c: 0, r: 0, v: 1 }, { m: 'm1', c: 1, r: 0, v: 1 }, { m: 'm3', c: 2, r: 0, v: 0 }, { m: 'm2', c: 3, r: 0, v: 1 },
      { m: 'm4', c: 0, r: 1, v: 0 }, { m: 'm5', c: 1, r: 1, v: 1 }, { m: 'm7', c: 2, r: 1, v: 1 }, { m: 'm6', c: 3, r: 1, v: 1 },
    ]
    let g = ''
    for (const cell of cells) {
      const cx = x0 + cell.c * cw, cy = y0 + cell.r * ch
      if (cell.v === 1) g += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.12"/>`
      g += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 6}" text-anchor="middle" font-size="17" font-weight="600" fill="${cell.v === 1 ? ink : muted}" ${font} ${halo}>${cell.v}</text>`
      g += `<text x="${cx + 5}" y="${cy + 13}" font-size="9.5" fill="${muted}" ${font}>${cell.m}</text>`
    }
    let lines = ''
    for (let c = 1; c < 4; c++) lines += `<line x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>`
    lines += `<line x1="${x0}" y1="${y0 + ch}" x2="${x0 + 4 * cw}" y2="${y0 + ch}" stroke="${ink}" stroke-width="1"/>`
    let head = `<text x="${x0 - 8}" y="80" text-anchor="end" font-size="11" fill="${muted}" ${font}>yz</text>`
    for (let c = 0; c < 4; c++) head += `<text x="${colCx(c)}" y="80" text-anchor="middle" font-size="11" fill="${muted}" ${font}>${['00', '01', '11', '10'][c]}</text>`
    head += `<text x="${x0 - 8}" y="130" text-anchor="end" font-size="11" fill="${muted}" ${font}>x = 0</text>`
    head += `<text x="${x0 - 8}" y="214" text-anchor="end" font-size="11" fill="${muted}" ${font}>x = 1</text>`
    const box = `<rect x="${x0}" y="${y0}" width="${4 * cw}" height="${2 * ch}" fill="none" stroke="${ink}" stroke-width="1.5"/>`
    return head + box + lines + g
  }
  const pair = (x: number, y: number, w: number, h: number, color: string, dash: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="none" stroke="${color}" stroke-width="1.8"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
  const tag = (x: number, y: number, s: string, color: string) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" font-weight="600" fill="${color}" ${font} ${halo}>${s}</text>`
  const groupsA =
    pair(47, 91, 2 * 82 - 6, 84 - 6, '#2563eb', '') + tag(126, 165, "x'y'", '#2563eb') +
    pair(303, 91, 56, 168 - 6, '#d97706', '') + tag(331, 244, "yz'", '#d97706') +
    pair(142, 175, 2 * 82 - 32, 84 - 9, '#dc2626', '') + tag(180, 244, 'xz', '#dc2626')
  const groupsB =
    pair(403, 96, 34, 70, '#7c3aed', '5 3') + pair(691, 96, 34, 70, '#7c3aed', '5 3') + tag(417, 130, "x'z'", '#7c3aed') +
    pair(495, 91, 56, 168 - 6, '#059669', '') + tag(523, 242, "y'z", '#059669') +
    pair(577, 175, 2 * 82 - 26, 84 - 9, '#64748b', '6 3') + tag(646, 244, 'xy', '#64748b')
  return `<svg viewBox="0 0 740 322" role="img" aria-label="Twin three-variable maps of the cyclic F equals Sigma of 0,1,2,5,6,7: cover A on the left groups the pairs 0-1, 2-6 and 5-7 reading x-prime-y-prime plus y-z-prime plus x-z; cover B on the right groups 0-2, 1-5 and 6-7 reading x-prime-z-prime plus y-prime-z plus x-y; both covers cost 6 literals" ${font}>
  <text x="208" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${font}>Cover A — x'y' + yz' + xz</text>
  <text x="208" y="48" text-anchor="middle" font-size="11.5" fill="${muted}" ${font}>pairs {0,1}, {2,6}, {5,7} · 6 literals</text>
  <text x="564" y="30" text-anchor="middle" font-size="13.5" font-weight="700" fill="${ink}" ${font}>Cover B — x'z' + y'z + xy</text>
  <text x="564" y="48" text-anchor="middle" font-size="11.5" fill="${muted}" ${font}>pairs {0,2}, {1,5}, {6,7} · 6 literals</text>
  ${map(44)}
  ${map(400)}
  ${groupsA}
  ${groupsB}
  <text x="370" y="288" text-anchor="middle" font-size="12.5" font-weight="600" fill="${ink}" ${font}>Both covers cost 6 literals, and both are engine-verified equal to F = Σ(0,1,2,5,6,7) on all 8 rows.</text>
  <text x="370" y="308" text-anchor="middle" font-size="12" fill="${muted}" ${font}>Each cover takes alternate edges of the ring m0–m1–m5–m7–m6–m2–m0 — the minimum is not unique.</text>
</svg>`
}

/**
 * Solution figure — the two-variable map walk for Σ(2, 3): 1s at m2 and
 * m3 fill the x = 1 row, one legal pair outlined, reading x.
 */
function dld31Map2WalkSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb'
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const x0 = 100, y0 = 80, cw = 140, ch = 90
  return `<svg viewBox="0 0 440 312" role="img" aria-label="The two-variable map of F equals Sigma of 2, 3: ones at m2 and m3 fill the bottom row, the x equals 1 row, and the outlined pair reads x" ${font}>
  <text x="16" y="22" font-size="13" font-weight="600" fill="${ink}" ${font}>The two-variable map of F = Σ(2, 3)</text>
  <text x="88" y="66" text-anchor="end" font-size="12" fill="${muted}" ${font}>y</text>
  <text x="170" y="66" text-anchor="middle" font-size="12" fill="${muted}" ${font}>y = 0</text>
  <text x="310" y="66" text-anchor="middle" font-size="12" fill="${muted}" ${font}>y = 1</text>
  <text x="88" y="130" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 0</text>
  <text x="88" y="220" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 1</text>
  <rect x="${x0}" y="${y0 + ch}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.12"/>
  <rect x="${x0 + cw}" y="${y0 + ch}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.12"/>
  <rect x="${x0}" y="${y0}" width="${2 * cw}" height="${2 * ch}" fill="none" stroke="${ink}" stroke-width="1.5"/>
  <line x1="${x0 + cw}" y1="${y0}" x2="${x0 + cw}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${x0}" y1="${y0 + ch}" x2="${x0 + 2 * cw}" y2="${y0 + ch}" stroke="${ink}" stroke-width="1"/>
  <text x="170" y="132" text-anchor="middle" font-size="20" font-weight="600" fill="${muted}" ${font} ${halo}>0</text>
  <text x="310" y="132" text-anchor="middle" font-size="20" font-weight="600" fill="${muted}" ${font} ${halo}>0</text>
  <text x="170" y="222" text-anchor="middle" font-size="20" font-weight="600" fill="${ink}" ${font} ${halo}>1</text>
  <text x="310" y="222" text-anchor="middle" font-size="20" font-weight="600" fill="${ink}" ${font} ${halo}>1</text>
  <text x="108" y="160" font-size="10" fill="${muted}" ${font}>m0</text>
  <text x="248" y="160" font-size="10" fill="${muted}" ${font}>m1</text>
  <text x="108" y="250" font-size="10" fill="${muted}" ${font}>m2</text>
  <text x="248" y="250" font-size="10" fill="${muted}" ${font}>m3</text>
  <rect x="${x0 + 4}" y="${y0 + ch + 4}" width="${2 * cw - 8}" height="${ch - 8}" rx="6" fill="none" stroke="${accent}" stroke-width="2"/>
  <text x="240" y="282" text-anchor="middle" font-size="12" fill="${muted}" ${font}>the x = 1 row — both cells agree on x = 1, and y dies</text>
  <text x="240" y="302" text-anchor="middle" font-size="15" font-weight="700" fill="${accent}" ${font} ${halo}>F = x</text>
</svg>`
}

/**
 * Solution figure — the essential-pair drama on G = Σ(1,3,4,5,7): m4
 * highlighted (its only 1-neighbour is m5, so the pair {4,5} = xy' is
 * essential) and the quad z = Σ(1,3,5,7) outlined dashed, giving
 * G = z + xy' at 3 literals.
 */
function dld31EssentialGSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb'
  const font = `font-family="ui-sans-serif, system-ui, sans-serif"`
  const halo = `paint-order="stroke" stroke="#ffffff" stroke-width="3"`
  const x0 = 100, y0 = 90, cw = 120, ch = 88
  const cells: { m: string; c: number; r: number; v: number }[] = [
    { m: 'm0', c: 0, r: 0, v: 0 }, { m: 'm1', c: 1, r: 0, v: 1 }, { m: 'm3', c: 2, r: 0, v: 1 }, { m: 'm2', c: 3, r: 0, v: 0 },
    { m: 'm4', c: 0, r: 1, v: 1 }, { m: 'm5', c: 1, r: 1, v: 1 }, { m: 'm7', c: 2, r: 1, v: 1 }, { m: 'm6', c: 3, r: 1, v: 0 },
  ]
  let g = ''
  for (const cell of cells) {
    const cx = x0 + cell.c * cw, cy = y0 + cell.r * ch
    if (cell.v === 1) g += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="${accent}" fill-opacity="0.12"/>`
    g += `<text x="${cx + cw / 2}" y="${cy + ch / 2 + 7}" text-anchor="middle" font-size="20" font-weight="600" fill="${cell.v === 1 ? ink : muted}" ${font} ${halo}>${cell.v}</text>`
  }
  const mLabels = cells.map(cell =>
    `<text x="${x0 + cell.c * cw + 8}" y="${y0 + cell.r * ch + ch - 8}" font-size="10" fill="${cell.m === 'm4' ? '#dc2626' : muted}" ${font}${cell.m === 'm4' ? ' font-weight="700"' : ''}>${cell.m}</text>`
  ).join('')
  return `<svg viewBox="0 0 640 352" role="img" aria-label="The map of G equals Sigma of 1,3,4,5,7 with cell m4 highlighted: its only 1-neighbour is m5, so the pair 4-5 reading x-y-prime is the essential prime implicant; the dashed quad over the two middle columns reads z, so G equals z plus x-y-prime at 3 literals" ${font}>
  <text x="16" y="22" font-size="13" font-weight="600" fill="${ink}" ${font}>G = Σ(1,3,4,5,7) — m4 has exactly one 1-neighbour</text>
  <text x="88" y="82" text-anchor="end" font-size="12" fill="${muted}" ${font}>yz</text>
  <text x="160" y="82" text-anchor="middle" font-size="12" fill="${muted}" ${font}>00</text>
  <text x="280" y="82" text-anchor="middle" font-size="12" fill="${muted}" ${font}>01</text>
  <text x="400" y="82" text-anchor="middle" font-size="12" fill="${muted}" ${font}>11</text>
  <text x="520" y="82" text-anchor="middle" font-size="12" fill="${muted}" ${font}>10</text>
  <text x="88" y="138" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 0</text>
  <text x="88" y="226" text-anchor="end" font-size="12" fill="${muted}" ${font}>x = 1</text>
  <rect x="${x0}" y="${y0}" width="${4 * cw}" height="${2 * ch}" fill="none" stroke="${ink}" stroke-width="1.5"/>
  <line x1="${x0 + cw}" y1="${y0}" x2="${x0 + cw}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${x0 + 2 * cw}" y1="${y0}" x2="${x0 + 2 * cw}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${x0 + 3 * cw}" y1="${y0}" x2="${x0 + 3 * cw}" y2="${y0 + 2 * ch}" stroke="${ink}" stroke-width="1"/>
  <line x1="${x0}" y1="${y0 + ch}" x2="${x0 + 4 * cw}" y2="${y0 + ch}" stroke="${ink}" stroke-width="1"/>
  ${g}
  ${mLabels}
  <rect x="${x0 + 4}" y="${y0 + ch + 4}" width="${cw - 8}" height="${ch - 8}" rx="4" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="${x0 + 6}" y="${y0 + ch + 6}" width="${2 * cw - 12}" height="${ch - 12}" rx="6" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="214" y="200" text-anchor="middle" font-size="12" font-weight="600" fill="#2563eb" ${font} ${halo}>xy'</text>
  <rect x="${x0 + cw + 6}" y="${y0 + 6}" width="${2 * cw - 12}" height="${2 * ch - 12}" rx="6" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="330" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed" ${font} ${halo}>z</text>
  <text x="16" y="296" font-size="12.5" fill="${ink}" ${font}>m4's neighbours: m0 = 0, m6 = 0 (seam), m5 = 1 — so {4,5} is its only pair: xy'.</text>
  <text x="16" y="316" font-size="12.5" fill="${ink}" ${font}>The quad z = Σ(1,3,5,7) — the two middle columns, all 1s — contains those four pairs.</text>
  <text x="16" y="336" font-size="12.5" font-weight="600" fill="#059669" ${font}>G = z + xy' — 3 literals, where the pair-chasers' covers cost 6.</text>
</svg>`
}

export const blocks31c: Block[] = [
  { kind: 'heading', text: 'The Cyclic Map: When the Minimum Is Not Unique' },

  { kind: 'para', text: "Here is the function this section was built around: $F = \\Sigma(0, 1, 2, 5, 6, 7)$ — six 1s and two 0s on the three-variable map. Light it: the top row carries $m_0, m_1, m_2$ with $m_3$ dark, and the bottom row carries $m_5, m_6, m_7$ with $m_4$ dark. The two dark cells are as far apart as two cells can be on this map — $m_3$ is 011 and $m_4$ is 100, complements, differing in all three bits — so they block every quad from forming: each candidate quad, row-shaped, block-shaped or seam-shaped, needs at least one of them. The engine's three-word verdict on quads inside this $F$ is simply NONE, and that structural fact is what makes the map cyclic." },

  { kind: 'example', title: "Illustration 2. Walk $F = \\Sigma(0,1,2,5,6,7)$ all the way: truth table to map to the complete prime-implicant list to a minimum cover.", steps: [
    "Take the Σ-list onto the grid: 1s at $m_0, m_1, m_2$ across the top and $m_5, m_6, m_7$ across the bottom; 0s at $m_3$ and $m_4$.",
    "So, hunt big first: every candidate quad — the two rows, the three column blocks, the seam pair of columns — touches a 0, and the engine's verdict is NONE; no octet exists either, so the prime implicants can only be pairs.",
    "Now, list the pairs: in the top row, $\\{0,1\\} = x'y'$ and, across the seam, $\\{0,2\\} = x'z'$; down the columns, $\\{1,5\\} = y'z$ and $\\{2,6\\} = yz'$; in the bottom row, $\\{5,7\\} = xz$ and $\\{6,7\\} = xy$. Six pairs, all prime — the engine lists exactly these six.",
    "Check the census, cell by cell: $m_0$ sits in 2 of them, $m_1$ in 2, $m_2$ in 2, $m_5$ in 2, $m_6$ in 2, $m_7$ in 2 — perfectly uniform, so no cell has a single owner and no prime implicant is essential.",
    "Now, cover cheapest: each pair spans two 1s, so three pairs at the very least; one tiling of the six 1s is the pair set $\\{0,1\\}, \\{2,6\\}, \\{5,7\\}$, which reads $x'y' + yz' + xz$.",
    "Hence cover A — the engine verifies it equals $F$ on all 8 rows at a cost of 6 literals — and the walk is complete: table, map, primes, census, cover.",
  ], answer: "cover A: $F = x'y' + yz' + xz$ — 6 literals, engine-verified on all 8 rows." },

  { kind: 'figure', caption: 'The cyclic map of F = Σ(0,1,2,5,6,7): Gray column labels, the wraparound arrow joining yz = 00 to yz = 10, and all six prime-implicant pairs drawn as colored overlays — {0,1}, {0,2}, {1,5}, {2,6}, {5,7}, {6,7}. Every 1 lies in exactly two of the outlines, so no group is forced and no essential prime implicant exists.', svg: dld31CyclicMapSvg() },

  { kind: 'table', caption: 'The cyclic census, engine-pinned: pairs-per-minterm is 2 across the board — the signature of a map with no essential prime implicant.', head: ['1-cell', 'prime implicants reaching it', 'count', 'single owner?'], rows: [
    ['$m_0$', "$x'y'$, $x'z'$", '2', 'no'],
    ['$m_1$', "$x'y'$, $y'z$", '2', 'no'],
    ['$m_2$', "$x'z'$, $yz'$", '2', 'no'],
    ['$m_5$', "$y'z$, $xz$", '2', 'no'],
    ['$m_6$', "$yz'$, $xy$", '2', 'no'],
    ['$m_7$', "$xz$, $xy$", '2', 'no'],
  ] },

  { kind: 'para', text: "Look at the six pairs as a structure and the tie stops being mysterious. Each pair overlaps exactly two others — $\\{0,1\\}$ shares $m_1$ with $\\{1,5\\}$ and $m_0$ with $\\{0,2\\}$, and so on around — and following the overlaps traces a closed ring: $m_0 - m_1 - m_5 - m_7 - m_6 - m_2 -$ back to $m_0$, six 1-cells on a cycle with the six pairs as its edges. A cover needs pairs that touch every cell, and on a ring of six the only ways to tile all six cells with three edges are the two alternating-edge selections. One takes the edges $\\{0,1\\}, \\{5,7\\}, \\{2,6\\}$ — cover A; the other takes $\\{0,2\\}, \\{1,5\\}, \\{6,7\\}$ — cover B, reading $x'z' + y'z + xy$. The engine checked every subset of the six pairs: exactly these two covers are minimal, both at 6 literals, both equal to $F$ on all 8 rows. The minimum is not unique — and that is a fact about the function, not a failure of the method." },

  { kind: 'equation', latex: "F = x'y' + yz' + xz", note: "Cover A — the pairs {0,1}, {2,6}, {5,7}: engine-verified equal to $\\Sigma(0,1,2,5,6,7)$ on all 8 rows; cost 6 literals." },

  { kind: 'equation', latex: "F = x'z' + y'z + xy", note: "Cover B — the pairs {0,2}, {1,5}, {6,7}: also verified, also 6 literals. Two distinct minimum covers exist; either ships." },

  { kind: 'figure', caption: 'The two tied minimum covers of the cyclic F on twin maps: cover A groups {0,1}, {2,6}, {5,7} (left) and cover B groups {0,2}, {1,5}, {6,7} (right). Same six 1s, same six-literal cost, different pairs — either answer ships, and saying so is part of the complete answer.', svg: dld31TwinCoversSvg() },

  { kind: 'para', text: "On an examination, the correct response to a cyclic map is composure. State the census — uniformly two — conclude that no essential prime implicant exists, produce either tiling, state its cost, and, if asked, note that exactly two minimum covers exist. The mistakes to avoid are subtler than panic: hunting for a uniqueness the function does not possess, or trying to simplify one cover into the other. They are distinct sums of distinct pairs, equal only as functions — $x'y' + yz' + xz$ does not rewrite into $x'z' + y'z + xy$ by any theorem of chapter 2, because no rewrite can change which minterms each product covers. The engine's tie list for this $F$ holds exactly the two covers at 6 literals each, and 6 is the floor; a student who ships either one with the census shown has answered completely." },

  { kind: 'callout', tone: 'exam', title: 'GATE radar: the cyclic configuration', text: "Minimization is the most heavily tested skill in the GATE Digital Logic section, and cyclic maps are its favourite trap. Typical stems: how many essential prime implicants does $\\Sigma(0,1,2,5,6,7)$ have — answer 0, because the census is uniformly 2; how many distinct minimum sum-of-products covers exist — answer 2; what is the minimum literal cost — answer 6. Train the reflex, not the function: uniform census → no essentials → enumerate the tilings → count literals. The examination will hand you a different Σ-list, and the census move is what transfers." },

  { kind: 'para', text: "A sibling function supplies the last twist of the lesson. Let $G = \\Sigma(1, 3, 4, 5, 7)$: 1s at $m_1, m_3$ across the top middle, $m_5, m_7$ directly below them, and a lone-looking $m_4$ at the bottom left. This map is not cyclic — one cell is about to turn out to have a single owner — so an essential prime implicant exists, gets forced into the answer, and the interesting question becomes what happens after it. The walkthrough below follows the professional order exactly, then commits the classic mistake on purpose, so that you can watch the procedure's own rules catch it." },

  { kind: 'example', title: "Illustration 3. $G = \\Sigma(1,3,4,5,7)$: take the essential pair first — then look up before you ship.", steps: [
    "Take the ones onto the map: $m_1$ and $m_3$ in the top row (columns $01$ and $11$), $m_5$ and $m_7$ directly below them, and $m_4$ alone in the bottom-left column.",
    "So, hunt $m_4$'s pairs: its neighbours are $m_0$ (a 0), $m_6$ (a 0, across the seam) and $m_5$ (a 1) — exactly one legal pair, $\\{4,5\\}$, which holds $x = 1, y = 0$ while $z$ swings: it reads $xy'$.",
    "Now, lock it in: no other group of any size can cover $m_4$, so $xy'$ is an essential prime implicant — every minimum of $G$ ships it.",
    "Check the pair census for the rest: the pairs $\\{1,3\\} = x'z$, $\\{1,5\\} = y'z$, $\\{3,7\\} = yz$ and $\\{5,7\\} = xz$, with $m_1$ in 2 pairs, $m_3$ in 2, $m_5$ in 3 and $m_7$ in 2. At pair level the remainder finishes two equal ways: $xy' + x'z + yz$ (cover P) or $xy' + y'z + yz$ (cover Q) — both engine-verified covers of $G$, both 6 literals.",
    "Now, before shipping, obey line 2 of the procedure — hunt big first, in the remainder too: the two middle columns are solid 1s top to bottom, and they are adjacent; that is the quad $\\Sigma(1,3,5,7) = z$, pinned earlier in this lesson, and it contains all four remaining pairs whole.",
    "Hence $G = z + xy'$ — the quad plus the essential pair, 3 literals against the pair-chasers' 6 — and the tie between P and Q evaporates: it was an artifact of censusing at pair level before sweeping for quads.",
  ], answer: "$G = z + xy'$ — 3 literals; the essential pair $xy'$ survives, and the quad $z$ finishes the job." },

  { kind: 'para', text: "The moral deserves its own paragraph, because it is the most transferable lesson in the seat. Essential-first is the right second rule, and it did its job perfectly — $xy'$ is in the final answer, exactly as forced. But biggest-first is the first rule, and the census of step 4 was taken on an incomplete group list: of the five pairs the census counted, four were not prime implicants at all, because the quad $z$ contained them. A census is only as honest as the list it runs on. When two candidate answers tie, re-run the sweep for bigger groups before believing the tie — here the tie between P and Q dissolved into a unique 3-literal minimum the moment the quad was drawn, and the same discipline will save you on the four-variable maps of seat 3.2, where missed corner quads are the standard error." },

  { kind: 'callout', tone: 'insight', title: 'A tie is a fact about your group list, not about the function', text: "Cover P and cover Q genuinely both equal $G$ on all 8 rows — the engine verifies each — and they genuinely cost the same 6 literals. What they are not is minimal: both were built from a list that was not prime. The cyclic $F$ of this section is a real tie — its prime-implicant list is complete, six pairs and no quads, and the two 6-literal covers truly are co-optima. The $G$ tie was a mirage: the complete prime-implicant list has just two members, $z$ and $xy'$, both essential, and one answer. Before accepting two equally cheap answers, audit the list they came from." },

  { kind: 'para', text: "So what has the map bought, and what does it cost? The purchase: literal count is the honest currency of two-level logic — every literal is a gate input, every term a gate — and the map turns minimization into a visual search a human can actually perform. This lesson's flagships price the spread. The cyclic $F$, written as its six minterms of three literals each, would cost 18 input pins; cover A delivers the same function for 6. The function $G$, written as five minterms, would cost 15; the map finds 3. The cost: the eyeball does not scale. Past five variables or so, groups hide in layers and corners faster than any eye can census them — which is why seat 3.2 extends the method carefully to four variables and then stops, and seat 3.4 replaces the eye with the tabulation method, an algorithm that recovers this seat's six pairs for the cyclic $F$ without drawing anything at all. From there the chapter turns minimized expressions into hardware — seat 3.3 wires a cover exactly like cover A into a NAND-only network — and chapter 4 assembles such blocks into adders, decoders and the combinational organs of every computer organization course. The map is the last tool in this book that asks you to look; what comes after it asks you to compute." },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'The columns of a three-variable Karnaugh map are labeled yz in the order 00, 01, 11, 10. Which column is adjacent to the yz = 00 column through the wraparound — the seam where the map’s edges touch?',
      options: [
        'yz = 01, its immediate neighbour to the right',
        'yz = 11, the middle of the map',
        'none — a map’s edge column has no partner',
        'yz = 10 — the two edge columns differ in exactly one bit, y',
        'yz = 10, but only along the bottom row where x = 1',
      ],
      answer: 3,
      explain: "The Gray sequence 00, 01, 11, 10 is cyclic: its last and first entries differ in one bit, so the right edge (yz = 10) touches the left edge (yz = 00) as if the map were rolled into a cylinder — and the four cells $m_0, m_2, m_4, m_6$ then form one legal quad reading $z'$. Option 0 confuses the seam with ordinary adjacency: yz = 01 is 00's in-grid neighbour (they differ in z), not its wraparound partner. Option 1 is wrong twice over, since 11 differs from 00 in two bits, y and z, which is no adjacency at all. Option 2 denies the seam that the Gray construction exists to create. Option 4 adds a false restriction — the seam joins the columns for both rows at once, which is exactly why the pairs $m_0$–$m_2$ and $m_4$–$m_6$ merge into one quad." },
    { q: 'A designer groups the cells m0, m2, m4 and m6 on the three-variable map. What does the group read?',
      options: [
        "z' — both edge columns hold z = 0, while x and y swing",
        "y' — the left column of the pair holds y = 0",
        "x' — the group hugs the left half of the map",
        "x'z' — a four-cell group spanning two columns keeps two literals",
        "y'z' — the cells agree on both y and z being 0",
      ],
      answer: 0,
      explain: "The four cells are exactly the two seam columns, yz = 00 and yz = 10; both hold $z = 0$, while $x$ varies down the rows and $y$ varies across the seam — so the single surviving literal is $z'$, engine-pinned as $\\Sigma(0,2,4,6) = z'$ on all 8 rows. Option 1 forgets that the yz = 10 column holds $y = 1$: $y'$ would leave $m_2$ and $m_6$ uncovered. Option 2 forgets $m_4$ and $m_6$, which have $x = 1$. Option 3 misprices the ladder — a quad drops two literals from three, leaving one, not two. Option 4 names only the vertical pair $\\{m_0, m_4\\}$; $y'z'$ leaves $m_2$ and $m_6$ uncovered, because those cells carry $y = 1$." },
    { q: 'On the three-variable map, the vertical pair of cells m3 and m7 — the two cells of the yz = 11 column — reads which product term?',
      options: [
        "x'z, because m3 carries x = 0",
        "xz, the pair one column to the right",
        "yz — both cells hold y = 1 and z = 1 while x swings",
        "y — the variable the column pair shares",
        "z' — the column sits at the map's right edge",
      ],
      answer: 2,
      explain: "$m_3 = x'yz$ and $m_7 = xyz$ agree on $y = 1$ and $z = 1$ and differ only in $x$, so the pair keeps $yz$ — the engine pins $\\Sigma(3,7) = yz$ on all 8 rows. Option 0 is the single-cell error: $x'z$ describes $m_3$ (with $m_1$), importing the very literal the pair exists to kill. Option 1 names the pair $\\{5,7\\}$ one column over — $m_7$'s other pairing. Option 3 undercounts: $y$ alone would be the quad $\\Sigma(1,3,5,7)$, which needs four cells, not two — a pair keeps two literals, not one. Option 4 picks the wrong variable with the wrong value: this column is $yz = 11$, so $z = 1$ here, and $z'$ belongs to the seam quad $\\Sigma(0,2,4,6)$." },
    { q: 'For the cyclic function F = Σ(0,1,2,5,6,7), the engine census reports that every one of the six 1-cells lies in exactly 2 prime implicants. How many essential prime implicants does F have?',
      options: [
        '6 — every prime implicant is essential',
        '3 — a cover needs three pairs, so three must be essential',
        '2 — one per tied minimum cover',
        '1 — every function has at least one essential prime implicant',
        '0 — no cell has a single owner, so nothing is forced',
      ],
      answer: 4,
      explain: "Essential means covering at least one 1 that no other prime implicant covers. The census is uniform — each of $m_0, m_1, m_2, m_5, m_6, m_7$ is reached by exactly 2 of the six pairs — so no pair is forced, no essential exists, and the two minimum covers ($x'y' + yz' + xz$ and $x'z' + y'z + xy$, both 6 literals, both engine-verified) are genuine alternatives. Option 0 conflates existence with force — the pairs exist, but none is indispensable. Option 1 confuses how many groups a cover uses with how many are unavoidable: three pairs are used, none is forced. Option 2 mistakes covers for implicants — a cover is a sum of pairs, not itself a prime implicant. Option 3 states a folklore claim that is simply false; the cyclic map is the standard counterexample an examiner reaches for." },
    { q: 'In G = Σ(1,3,4,5,7), the cell m4 has exactly one legal pair on the map. Which prime implicant does that pair read — the one every minimum of G must include?',
      options: [
        "x'z — the pair {1, 3}",
        "xy' — the pair {4, 5}: m4's other neighbours m0 and m6 are 0s",
        "yz — the pair {3, 7}",
        "y'z — the pair {1, 5}",
        "xz — the pair {5, 7}",
      ],
      answer: 1,
      explain: "$m_4$'s neighbours are $m_0$ (above it, a 0), $m_6$ (across the seam, a 0) and $m_5$ (to its right, a 1), so $\\{4,5\\}$ is its only pair; both cells hold $x = 1$ and $y = 0$ while $z$ swings, and it reads $xy'$. Since no group of any size besides $xy'$ covers $m_4$, it is essential and appears in every minimum — and the engine's complete analysis adds that the quad $z = \\Sigma(1,3,5,7)$ is essential too, giving $G = z + xy'$ at 3 literals. Options 0, 2, 3 and 4 are genuine pairs of $G$ — the engine lists all of them — but none touches $m_4$, so none is forced by it." },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'Draw the two-variable map (rows x, columns y) of $F = \\Sigma(2, 3)$, mark the 1s, and read the simplified function.',
        solution: [
          'Take the four cells — $m_0$ top-left, $m_1$ top-right, $m_2$ bottom-left, $m_3$ bottom-right — and light $m_2$ and $m_3$.',
          'So, the two 1s fill the bottom row: the row whose label is $x = 1$, with $y = 0$ in $m_2$ and $y = 1$ in $m_3$.',
          'Now, apply the reading rule: the cells agree on $x = 1$ and differ in $y$, so $y$ dies and $x$ survives.',
          'Check the pin: the engine verifies $\\Sigma(2,3) = x$ on all 4 rows.',
          'Hence $F = x$ — one literal replacing two minterms of two literals apiece.',
        ],
        answer: '$F = \\Sigma(2,3) = x$',
        figures: [{ caption: 'The two-variable map of Σ(2, 3): the 1s at m2 and m3 fill the bottom row — the x = 1 row — and the outlined pair reads x, the single variable both cells agree on.', svg: dld31Map2WalkSvg() }] },
      { q: 'A teammate claims the cells $m_0, m_2, m_4, m_6$ “cannot form one group, because the map draws them in two separated columns.” Repair the claim and read the group.',
        solution: [
          'Take the geometry: $m_0$ and $m_4$ fill the $yz = 00$ column, and $m_2$ and $m_6$ fill the $yz = 10$ column — the left and right edges of the map.',
          'So, compare the column labels bit by bit: 00 versus 10 differ in $y$ alone, and the map’s columns close into a ring — the seam makes the two edges adjacent.',
          'Now, the four cells form one legal $2 \\times 2$ quad in the cylinder’s geometry; both columns hold $z = 0$, with $x$ swinging down the rows and $y$ across the seam.',
          "Check the pin: the engine verifies $\\Sigma(0,2,4,6) = z'$ on all 8 rows — one literal, where a pair-of-pairs reading would spend four and the raw minterms twelve.",
          "Hence the claim was half right — the columns are indeed drawn apart — and wholly wrong: drawn apart is not separated, and the group is legal and reads $z'$.",
        ],
        answer: "the quad is legal through the wraparound and reads $z'$" },
    ] },
    { level: 'L2', questions: [
      { q: 'Read the quad $\\Sigma(1, 3, 5, 7)$ and explain why its two columns count as adjacent.',
        solution: [
          'Take the cells: $m_1$ and $m_3$ in the top row, $m_5$ and $m_7$ directly below — the two middle columns, $yz = 01$ and $yz = 11$, solid from top to bottom.',
          'So, check the labels: 01 and 11 are consecutive in the Gray order and differ in $y$ alone, with $z = 1$ fixed in both — the columns share a drawn edge, no seam required.',
          'Now, run the reading rule: all four cells agree on $z = 1$ while $x$ and $y$ swing, so the quad keeps a single literal.',
          'Check the pin: the engine verifies $\\Sigma(1,3,5,7) = z$ on all 8 rows.',
          'Hence the middle $2 \\times 2$ block reads $z$ — the same term that later swallows four pairs whole in this lesson’s flagship $G$.',
        ],
        answer: '$\\Sigma(1,3,5,7) = z$' },
      { q: 'Read the two pairs $\\Sigma(6, 7)$ and $\\Sigma(3, 7)$, and explain how the same cell $m_7$ can legally serve in two different groups.',
        solution: [
          'Take $\\{6,7\\}$: the bottom row, columns $yz = 11$ and $10$ — adjacent columns, both cells holding $x = 1$ and $y = 1$ while $z$ swings, so the pair reads $xy$.',
          'So, take $\\{3,7\\}$: the vertical pair down the $yz = 11$ column, both cells holding $y = 1$ and $z = 1$ while $x$ swings, so it reads $yz$.',
          'Now, the shared cell: $m_7$ belongs to both pairs, and nothing forbids that — a group is a rectangle of 1-cells, and rectangles may overlap; the cover obligation is that every 1 is covered at least once, never exactly once.',
          'Check the pins: the engine verifies $\\Sigma(6,7) = xy$ and $\\Sigma(3,7) = yz$, each on all 8 rows.',
          'Hence both readings stand, and a function whose 1s were $\\{3, 6, 7\\}$ could ship both pairs with $m_7$ double-covered — the OR gate simply sees that row twice.',
        ],
        answer: '$\\Sigma(6,7) = xy$ and $\\Sigma(3,7) = yz$; overlapping groups are legal — coverage must be complete, not exclusive' },
    ] },
    { level: 'L3', questions: [
      { q: "The cyclic $F = \\Sigma(0,1,2,5,6,7)$ was covered in this lesson by cover A $= x'y' + yz' + xz$. Construct the other minimum cover, show that it tiles the same six 1s, and verify its cost.",
        solution: [
          "Take the engine's complete prime-implicant list — six pairs: $\\{0,1\\} = x'y'$, $\\{0,2\\} = x'z'$, $\\{1,5\\} = y'z$, $\\{2,6\\} = yz'$, $\\{5,7\\} = xz$, $\\{6,7\\} = xy$; no quads exist.",
          'So, note what cover A used: the three pairs $\\{0,1\\}, \\{2,6\\}, \\{5,7\\}$ — every other edge of the ring $m_0 - m_1 - m_5 - m_7 - m_6 - m_2 - m_0$.',
          'Now, take the remaining three edges: $\\{0,2\\} \\cup \\{1,5\\} \\cup \\{6,7\\} = \\{0,1,2,5,6,7\\}$ — the same six 1s, tiled disjointly, which is why three pairs suffice and a fourth would be waste.',
          "Check the reading and the engine: $\\{0,2\\} = x'z'$, $\\{1,5\\} = y'z$ and $\\{6,7\\} = xy$, so cover B $= x'z' + y'z + xy$, and the engine verifies it equals $F$ on all 8 rows at 6 literals — the same cost as A.",
          "Hence the engine's tie list holds exactly two minimum covers, A and B; either ships, and stating that the optimum is not unique is part of the complete answer.",
        ],
        answer: "cover B $= x'z' + y'z + xy$ — 6 literals, tied with cover A; exactly two minimum covers exist" },
      { q: "For $G = \\Sigma(1,3,4,5,7)$: (a) show that $m_4$ lies in exactly one pair and name the essential prime implicant it forces; (b) audit the two 6-literal covers P $= xy' + x'z + yz$ and Q $= xy' + y'z + yz$, both engine-verified covers of $G$; (c) find the group both missed and write the true minimum.",
        solution: [
          "Take $m_4$'s neighbours on the map: $m_0$ above it (a 0), $m_6$ across the seam (a 0), and $m_5$ to its right (a 1) — exactly one legal pair, $\\{4,5\\}$, holding $x = 1$ and $y = 0$ while $z$ swings.",
          "So, $\\{4,5\\}$ reads $xy'$, and since no other group of any size reaches $m_4$, $xy'$ is an essential prime implicant: every minimum of $G$ ships it.",
          "Now, audit the classmates: P uses the pairs $\\{1,3\\}$ and $\\{3,7\\}$ beside $xy'$, while Q uses $\\{1,5\\}$ and $\\{3,7\\}$; both sums equal $G$ on all 8 rows — the engine verifies each — and both cost 6 literals, a genuine tie if pairs are all you have.",
          "Check line 2 of the procedure — hunt big first: the two middle columns, $yz = 01$ and $yz = 11$, are solid 1s top to bottom and adjacent; that quad is $\\Sigma(1,3,5,7) = z$, it contains all four pairs the covers used, and it leaves $z$ and $xy'$ as the only prime implicants of $G$.",
          "Hence $G = z + xy'$ — 3 literals against 6, a unique minimum with both members essential, and the tie between P and Q was a mirage caused by censusing before sweeping.",
        ],
        answer: "(a) $xy'$ is essential; (c) $G = z + xy'$, 3 literals — the quad $z$ plus the essential pair",
        figures: [{ caption: "The essential-pair drama on G = Σ(1,3,4,5,7): m4 highlighted — its only 1-neighbour is m5, so the pair {4,5} = xy' is essential — and the dashed quad z = Σ(1,3,5,7) contains the other four pairs, giving G = z + xy' at 3 literals.", svg: dld31EssentialGSvg() }] },
    ] },
  ] },
]
