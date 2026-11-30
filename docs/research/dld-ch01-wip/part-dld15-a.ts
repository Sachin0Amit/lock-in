import type { Block } from '../../../src/data/library/types'

// ------------------------------------------------------------------
// Seat 1.5 — part a: SVG builders + FIRST THIRD of the lesson blocks
// (sections 1–2: The Unreliable Wire · Parity: the One-Bit Sentinel)
// ------------------------------------------------------------------

/**
 * Figure 1 — parity generation + check on the pinned byte 0x4f = 01001111:
 * the sender folds the 8 data bits through XOR (five 1s, odd) and appends
 * even-parity bit 1; the receiver re-folds all 9 arrived bits and reads
 * check = 0 (clean) or check = 1 (one flip anywhere).
 */
function cf15ParityWalkSvg(): string {
  const dataBits = '01001111' // b7..b0 of 0x4f
  const received = '1' + dataBits // p first, then b7..b0
  const x0 = 60
  const cw = 44
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 330" role="img" aria-label="Parity generate and check on byte 0x4f = 01001111: five ones, odd, so the even-parity bit is 1; the nine-bit word 1 01001111 carries six ones; the receiver XOR-folds all nine bits and gets 0 when the word is clean, 1 when one bit flipped anywhere">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Parity on byte 0x4f = 01001111 — generate, then check</text>'
  )
  // ---- GENERATE panel ----
  parts.push(
    '<text x="60" y="46" font-size="12" font-weight="bold" fill="#2563eb">GENERATE — the sender folds the byte</text>'
  )
  const genRoles = ['p', 'b7', 'b6', 'b5', 'b4', 'b3', 'b2', 'b1', 'b0']
  for (let i = 0; i < 9; i++) {
    const x = x0 + i * cw
    if (i === 0) {
      parts.push(
        `<rect x="${x}" y="56" width="${cw}" height="36" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.7" stroke-dasharray="4 3"/>`
      )
      parts.push(`<text x="${x + 22}" y="79" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563eb">?</text>`)
    } else {
      const b = dataBits[i - 1]
      const one = b === '1'
      parts.push(
        `<rect x="${x}" y="56" width="${cw}" height="36" fill="#2563eb" fill-opacity="${one ? 0.18 : 0}" stroke="#1e293b" stroke-opacity="0.35"/>`
      )
      parts.push(`<text x="${x + 22}" y="79" text-anchor="middle" font-size="13" fill="#1e293b">${b}</text>`)
    }
    parts.push(`<text x="${x + 22}" y="112" text-anchor="middle" font-size="10" fill="#64748b">${genRoles[i]}</text>`)
  }
  parts.push(
    '<text x="60" y="136" font-size="12" fill="#64748b">count the ones: 5 — odd → the XOR fold returns 1</text>'
  )
  parts.push(
    '<rect x="500" y="56" width="180" height="30" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="590" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">even parity → p = 1</text>'
  )
  parts.push(
    '<rect x="500" y="96" width="180" height="30" rx="6" fill="#1e293b" fill-opacity="0.06" stroke="#1e293b" stroke-opacity="0.4"/>'
  )
  parts.push(
    '<text x="590" y="115" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">word sent: 1 01001111</text>'
  )
  // ---- CHECK panel ----
  parts.push(
    '<text x="60" y="170" font-size="12" font-weight="bold" fill="#7c3aed">CHECK — the receiver folds all 9 arrived bits</text>'
  )
  for (let i = 0; i < 9; i++) {
    const x = x0 + i * cw
    const b = received[i]
    const one = b === '1'
    parts.push(
      `<rect x="${x}" y="180" width="${cw}" height="36" fill="#2563eb" fill-opacity="${one ? 0.18 : 0}" stroke="#1e293b" stroke-opacity="0.35"/>`
    )
    parts.push(`<text x="${x + 22}" y="203" text-anchor="middle" font-size="13" fill="#1e293b">${b}</text>`)
    parts.push(`<text x="${x + 22}" y="234" text-anchor="middle" font-size="10" fill="#64748b">${genRoles[i]}</text>`)
  }
  // running XOR fold under each received bit: 1,1,0,0,0,1,0,1,0
  const fold = [1, 1, 0, 0, 0, 1, 0, 1, 0]
  for (let i = 0; i < 9; i++) {
    const cx = x0 + i * cw + 22
    const last = i === 8
    parts.push(
      `<text x="${cx}" y="${last ? 258 : 254}" text-anchor="middle" font-size="${last ? 14 : 12}" ${
        last ? 'font-weight="bold" fill="#059669"' : 'fill="#64748b"'
      }>${fold[i]}</text>`
    )
  }
  parts.push(
    '<circle cx="434" cy="253" r="11" fill="none" stroke="#059669" stroke-opacity="0.7"/>'
  )
  parts.push(
    '<text x="350" y="280" text-anchor="middle" font-size="12" fill="#64748b">final fold = 0 — the agreed rule holds; one flip anywhere would turn it to 1</text>'
  )
  parts.push(
    '<rect x="60" y="292" width="280" height="30" rx="6" fill="#059669" fill-opacity="0.08" stroke="#059669" stroke-opacity="0.55"/>'
  )
  parts.push(
    '<text x="200" y="311" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">check = 0 → clean, accept the word</text>'
  )
  parts.push(
    '<rect x="360" y="292" width="290" height="30" rx="6" fill="#dc2626" fill-opacity="0.08" stroke="#dc2626" stroke-opacity="0.55"/>'
  )
  parts.push(
    '<text x="505" y="311" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">check = 1 → alarm: one flip somewhere</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 2 — the capability ladder: what a minimum Hamming distance
 * d = 2, 3, 4, 5 buys (pinned rows), under the two pinned laws
 * d >= t+1 (detect t) and d >= 2t+1 (correct t).
 */
function cf15CapabilityLadderSvg(): string {
  const rows = [
    { d: 2, chips: [{ t: 'detects 1 flip', x: 144, w: 160, c: '#d97706' }] },
    {
      d: 3,
      chips: [
        { t: 'corrects 1 flip', x: 144, w: 170, c: '#059669' },
        { t: 'detects 2 flips', x: 324, w: 170, c: '#d97706' },
      ],
    },
    {
      d: 4,
      chips: [
        { t: 'corrects 1 flip', x: 144, w: 170, c: '#059669' },
        { t: 'detects 2 flips', x: 324, w: 170, c: '#d97706' },
        { t: 'SEC-DED', x: 504, w: 140, c: '#2563eb' },
      ],
    },
    { d: 5, chips: [{ t: 'corrects 2 flips', x: 144, w: 190, c: '#059669' }] },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 318" role="img" aria-label="Capability ladder by minimum Hamming distance: d = 2 detects one flip; d = 3 corrects one flip and detects two; d = 4 is SEC-DED, correcting one and detecting two; d = 5 corrects two; governed by the laws detect t errors needs d at least t+1 and correct t errors needs d at least 2t+1">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">What a minimum distance d buys — the capability ladder</text>'
  )
  parts.push(
    '<rect x="60" y="34" width="290" height="26" rx="6" fill="#2563eb" fill-opacity="0.08" stroke="#2563eb" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="205" y="51" text-anchor="middle" font-size="12" fill="#2563eb">detect t errors needs d ≥ t + 1</text>'
  )
  parts.push(
    '<rect x="370" y="34" width="270" height="26" rx="6" fill="#7c3aed" fill-opacity="0.08" stroke="#7c3aed" stroke-opacity="0.5"/>'
  )
  parts.push(
    '<text x="505" y="51" text-anchor="middle" font-size="12" fill="#7c3aed">correct t errors needs d ≥ 2t + 1</text>'
  )
  for (let i = 0; i < rows.length; i++) {
    const rowY = 78 + i * 54
    const r = rows[i]
    parts.push(
      `<rect x="60" y="${rowY}" width="64" height="36" rx="8" fill="#7c3aed" fill-opacity="0.10" stroke="#7c3aed" stroke-opacity="0.6"/>`
    )
    parts.push(
      `<text x="92" y="${rowY + 23}" text-anchor="middle" font-size="14" font-weight="bold" fill="#7c3aed">d = ${r.d}</text>`
    )
    parts.push(
      `<line x1="124" y1="${rowY + 18}" x2="138" y2="${rowY + 18}" stroke="#64748b" stroke-width="1.5"/>`
    )
    for (const chip of r.chips) {
      parts.push(
        `<rect x="${chip.x}" y="${rowY + 3}" width="${chip.w}" height="30" rx="6" fill="${chip.c}" fill-opacity="0.10" stroke="${chip.c}" stroke-opacity="0.55"/>`
      )
      parts.push(
        `<text x="${chip.x + chip.w / 2}" y="${rowY + 22}" text-anchor="middle" font-size="12" font-weight="bold" fill="${chip.c}">${chip.t}</text>`
      )
    }
  }
  parts.push(
    '<text x="350" y="300" text-anchor="middle" font-size="12" fill="#64748b">SEC-DED = single error correction, double error detection — the pinned job of d = 4</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

/**
 * Figure 3 — the Hamming(7,4) bit-position map: parity bits at positions
 * 1, 2, 4 (weights 1, 2, 4), data bits at 3, 5, 6, 7; each position named
 * in binary 001..111; coverage rows show which positions each parity bit
 * watches, so each parity bit is the XOR of the data bits in its cover set.
 */
function cf15HammingMapSvg(): string {
  const cells = [
    { n: 1, role: 'P1', type: 'p' },
    { n: 2, role: 'P2', type: 'p' },
    { n: 3, role: 'd1', type: 'd' },
    { n: 4, role: 'P4', type: 'p' },
    { n: 5, role: 'd2', type: 'd' },
    { n: 6, role: 'd3', type: 'd' },
    { n: 7, role: 'd4', type: 'd' },
  ]
  const covers = [
    { label: 'P1 covers', name: 'P1', idx: [0, 2, 4, 6] },
    { label: 'P2 covers', name: 'P2', idx: [1, 2, 5, 6] },
    { label: 'P4 covers', name: 'P4', idx: [3, 4, 5, 6] },
  ]
  const parts: string[] = []
  parts.push(
    '<svg viewBox="0 0 700 318" role="img" aria-label="Hamming 7,4 bit-position map: parity bits at positions 1, 2 and 4, data bits at positions 3, 5, 6 and 7; each position carries its binary name from 001 to 111; coverage rows show P1 covering positions 1, 3, 5, 7, P2 covering 2, 3, 6, 7 and P4 covering 4, 5, 6, 7, so each parity bit is the XOR of the data bits in its cover set">'
  )
  parts.push(
    '<text x="350" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Hamming(7,4) bit-position map — parity at 1, 2, 4; data at 3, 5, 6, 7</text>'
  )
  // legend
  parts.push(
    '<rect x="620" y="36" width="12" height="12" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-opacity="0.6"/>'
  )
  parts.push('<text x="638" y="46" font-size="11" fill="#64748b">parity</text>')
  parts.push(
    '<rect x="620" y="56" width="12" height="12" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-opacity="0.6"/>'
  )
  parts.push('<text x="638" y="66" font-size="11" fill="#64748b">data</text>')
  // position cells
  for (let i = 0; i < 7; i++) {
    const x = 100 + i * 72
    const c = cells[i]
    const color = c.type === 'p' ? '#2563eb' : '#059669'
    parts.push(
      `<rect x="${x}" y="48" width="64" height="48" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-opacity="0.55"/>`
    )
    parts.push(
      `<text x="${x + 32}" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">${c.n}</text>`
    )
    parts.push(
      `<text x="${x + 32}" y="87" text-anchor="middle" font-size="11" font-weight="bold" fill="${color}">${c.role}</text>`
    )
    const bin = c.n.toString(2).padStart(3, '0')
    parts.push(
      `<text x="${x + 32}" y="116" text-anchor="middle" font-size="11" fill="#64748b">${bin}</text>`
    )
  }
  parts.push(
    '<text x="350" y="134" text-anchor="middle" font-size="12" fill="#64748b">each position carries its own binary name (position 5 is 101) — the receiver will read a flip\u2019s location directly from that name</text>'
  )
  // coverage matrix
  for (let r = 0; r < covers.length; r++) {
    const rowY = 166 + r * 40
    const cov = covers[r]
    parts.push(
      `<text x="30" y="${rowY + 16}" font-size="12" font-weight="bold" fill="#2563eb">${cov.label}</text>`
    )
    for (let i = 0; i < 7; i++) {
      const sqX = 100 + i * 72 + 18
      const covered = cov.idx.includes(i)
      parts.push(
        covered
          ? `<rect x="${sqX}" y="${rowY}" width="28" height="24" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-opacity="0.6"/>`
          : `<rect x="${sqX}" y="${rowY}" width="28" height="24" fill="none" stroke="#64748b" stroke-opacity="0.3"/>`
      )
    }
  }
  parts.push(
    '<text x="350" y="296" text-anchor="middle" font-size="13" fill="#1e293b">P1 = d1 ⊕ d2 ⊕ d4&#160;&#160;&#160;&#160;P2 = d1 ⊕ d3 ⊕ d4&#160;&#160;&#160;&#160;P4 = d2 ⊕ d3 ⊕ d4</text>'
  )
  parts.push('</svg>')
  return parts.join('')
}

function cf15SyndromeSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  const word = ['1', '0', '0', '0', '0', '0', '0']
  const roles = ['p1', 'p2', 'd3', 'p4', 'd5', 'd6', 'd7']
  for (let i = 0; i < 7; i++) {
    const x = 36 + i * 54
    const isGuilty = i === 0
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="' + (isGuilty ? danger : accent) + '" opacity="' + (isGuilty ? 0.16 : 0.10) + '"/>')
    p.push('<rect x="' + x + '" y="52" width="44" height="44" rx="5" fill="none" stroke="' + (isGuilty ? danger : accent) + '" stroke-width="' + (isGuilty ? 1.8 : 1.2) + '"/>')
    p.push('<text x="' + (x + 22) + '" y="80" font-family="ui-sans-serif, system-ui, sans-serif" font-size="15" fill="' + ink + '" text-anchor="middle">' + word[i] + '</text>')
    p.push('<text x="' + (x + 22) + '" y="44" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '" text-anchor="middle">' + (i + 1) + ' &#183; ' + roles[i] + '</text>')
  }
  p.push('<text x="20" y="128" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">Received 1000000 &#8212; three parity votes over the cover sets:</text>')
  const votes = [
    { y: 156, s: 's1 = xor of positions 1, 3, 5, 7 = 1, 0, 0, 0', v: '1' },
    { y: 182, s: 's2 = xor of positions 2, 3, 6, 7 = 0, 0, 0, 0', v: '0' },
    { y: 208, s: 's4 = xor of positions 4, 5, 6, 7 = 0, 0, 0, 0', v: '0' },
  ]
  for (const vote of votes) {
    p.push('<text x="36" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">' + vote.s + '</text>')
    p.push('<text x="470" y="' + (vote.y + 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + accent + '" text-anchor="end" font-weight="600">' + vote.v + '</text>')
  }
  p.push('<line x1="20" y1="230" x2="480" y2="230" stroke="' + muted + '" stroke-width="0.6"/>')
  p.push('<text x="20" y="254" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">syndrome = s4 s2 s1 = 001 = 1 &#8212; only circle 1 broke, and 001 is exactly position 1</text>')
  p.push('<text x="20" y="280" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + danger + '">flip position 1: 1000000 &#8594; 0000000</text>')
  p.push('<text x="20" y="304" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">corrected 0000000 &#8212; data positions 3, 5, 6, 7 read 0000</text>')
  return '<svg viewBox="0 0 500 326" role="img" aria-label="A syndrome walk on received word 1000000: the parity votes read 1 0 0, the syndrome is position 1, flipping it restores codeword 0000000 with data 0000">' + p.join('') + '</svg>'
}

function cf15CodewordGridSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const words = [
    { bits: '0000000', w: 0 },
    { bits: '1101001', w: 105 },
    { bits: '0110011', w: 51 },
    { bits: '1111111', w: 127 },
  ]
  const p: string[] = []
  for (let r = 0; r < 4; r++) {
    const y = 48 + r * 52
    for (let i = 0; i < 7; i++) {
      const x = 96 + i * 46
      const one = words[r].bits[i] === '1'
      p.push('<rect x="' + x + '" y="' + y + '" width="40" height="36" rx="4" fill="' + (one ? accent : muted) + '" opacity="' + (one ? 0.16 : 0.07) + '"/>')
      p.push('<rect x="' + x + '" y="' + y + '" width="40" height="36" rx="4" fill="none" stroke="' + (one ? accent : muted) + '" stroke-width="1"/>')
      p.push('<text x="' + (x + 20) + '" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="14" fill="' + ink + '" text-anchor="middle">' + words[r].bits[i] + '</text>')
    }
    p.push('<text x="20" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">data ' + ['0000', '0001', '1011', '1111'][r] + '</text>')
    p.push('<text x="450" y="' + (y + 24) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="end">= ' + words[r].w + '</text>')
  }
  p.push('<text x="20" y="270" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">pairwise distances: 0000000 to 1101001 = 4, to 0110011 = 4, to 1111111 = 7</text>')
  p.push('<text x="20" y="292" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '">1101001 to 0110011 = 3, 1101001 to 1111111 = 3, 0110011 to 1111111 = 3</text>')
  p.push('<text x="20" y="316" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '" font-weight="600">the closest pairs sit at distance 3 &#8212; the census minimum, exactly as pinned</text>')
  return '<svg viewBox="0 0 496 336" role="img" aria-label="The four pinned Hamming 7-4 codewords drawn as bit grids with weights 0, 105, 51 and 127, and all six pairwise distances showing the minimum distance three">' + p.join('') + '</svg>'
}

function cf15SpherePackSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669', warn = '#d97706'
  const rows = [
    { n: '4', p: 3, pool: 8, demand: 5 },
    { n: '7', p: 3, pool: 8, demand: 8 },
    { n: '8', p: 4, pool: 16, demand: 9 },
    { n: '12', p: 4, pool: 16, demand: 13 },
    { n: '15', p: 4, pool: 16, demand: 16 },
  ]
  const p: string[] = []
  const base = 268, hscale = 200 / 16
  for (let i = 0; i < 5; i++) {
    const r = rows[i]
    const gx = 60 + i * 88
    const ph = r.pool * hscale, dh = r.demand * hscale
    p.push('<rect x="' + gx + '" y="' + (base - ph) + '" width="26" height="' + ph + '" rx="3" fill="' + accent + '" opacity="0.16"/>')
    p.push('<rect x="' + gx + '" y="' + (base - ph) + '" width="26" height="' + ph + '" rx="3" fill="none" stroke="' + accent + '" stroke-width="1.2"/>')
    p.push('<rect x="' + (gx + 32) + '" y="' + (base - dh) + '" width="26" height="' + dh + '" rx="3" fill="' + success + '" opacity="0.16"/>')
    p.push('<rect x="' + (gx + 32) + '" y="' + (base - dh) + '" width="26" height="' + dh + '" rx="3" fill="none" stroke="' + success + '" stroke-width="1.2"/>')
    p.push('<text x="' + (gx + 13) + '" y="' + (base - ph - 8) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + accent + '" text-anchor="middle">' + r.pool + '</text>')
    p.push('<text x="' + (gx + 45) + '" y="' + (base - dh - 8) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" text-anchor="middle">' + r.demand + '</text>')
    p.push('<text x="' + (gx + 29) + '" y="' + (base + 20) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">n=' + r.n + '</text>')
    const wasted = r.pool - r.demand
    const wcolor = wasted === 0 ? success : warn
    p.push('<text x="' + (gx + 29) + '" y="' + (base + 38) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + wcolor + '" text-anchor="middle">idle ' + wasted + '</text>')
  }
  p.push('<line x1="40" y1="' + base + '" x2="500" y2="' + base + '" stroke="' + muted + '" stroke-width="1"/>')
  p.push('<text x="40" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">syndrome pool 2^p versus demand n+1</text>')
  p.push('<text x="40" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + accent + '">blue = pool of distinct syndromes</text>')
  p.push('<text x="40" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">green = no-error class + n one-bit classes</text>')
  p.push('<text x="40" y="316" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">the bars meet exactly at n = 7 and n = 15 &#8212; the perfect Hamming lengths; every other</text>')
  p.push('<text x="40" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + warn + '">padded row carries idle syndromes (3, 7, 3) &#8212; the sphere-packing tax</text>')
  return '<svg viewBox="0 0 540 360" role="img" aria-label="Bar chart comparing the syndrome pool two to the p with demand n plus one for n equals 4 7 8 12 and 15, meeting exactly at 7 and 15">' + p.join('') + '</svg>'
}

export const blocks15a: Block[] = [
  /* ---------------- 1. The Unreliable Wire ---------------- */
  { kind: 'heading', text: 'The Unreliable Wire' },
  {
    kind: 'para',
    text: "Seat 1.1 ended with a promise that looked absolute: give each bit a wide noise margin and misreads become vanishingly rare. The arithmetic there was concrete. Two levels over a 5 V swing space themselves $2.500$ V apart, and with noise of standard deviation $0.3$ V around each level the probability of misreading one boundary came out near $3.091 \\times 10^{-5}$ — about three chances in a hundred thousand per bit. That is a superb guarantee, and this lesson begins by insisting on its fine print: it is a *per-bit* guarantee. A computer never ships one bit; it ships words. Seat 1.1's counting pin said it plainly — 8 wires carrying 2 states each present $8 \\times 2 = 256$ combinations — so a byte is not one wager on the wire but eight wagers, one per wire. If each wire fails with probability near $3.091 \\times 10^{-5}$, the byte fails at roughly eight times that rate, near $2.5 \\times 10^{-4}$, because two simultaneous flips are vastly rarer still. Multiply by the millions of bytes a machine moves per second and \"vanishingly rare\" starts to look busy.",
  },
  {
    kind: 'para',
    text: "An **error** is now easy to name precisely: a bit arrives as the complement of the bit that was sent — a 0 flips to 1, or a 1 flips to 0, somewhere between the transmitter's register and the receiver's. Nothing about the received pattern announces the flip; a corrupted byte is a perfectly legal byte, merely the wrong one. The receiver has exactly one remedy, and it is the organizing idea of this whole lesson: **redundancy**, the deliberate spending of extra bits that carry no new information but constrain what the transmitter is allowed to send. The sender no longer transmits any pattern it likes; it transmits only specially constructed words, called **codewords**, whose structure the receiver can audit. If the audit can only say \"this arrival is not a legal codeword — something flipped,\" the scheme performs **error detection**, and the remedy is a retry: ask for the word again. If the audit can go further and name the flipped positions, the receiver performs **error correction** and rebuilds the word with no retransmission at all. Detection is a smoke alarm; correction is a sprinkler system.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — error detection vs. error correction',
    text: "**Error detection** means the received word is tested against the code's structure well enough that any error pattern the code promises to catch is recognized — the receiver learns *that* the word is damaged, though not necessarily where. **Error correction** means the receiver can identify *which* positions flipped and restore the original codeword on its own, with no retransmission and no sender cooperation. Both are bought with **redundancy**: of the $2^{n}$ possible $n$-bit patterns, only a sparse set are legal codewords, and every capability claim in this lesson is a statement about how much elbow room the legal set keeps between its members. The cheapest possible redundancy — one appended bit, this section's parity — detects one flip per word and can never correct. Later in this lesson a family of codes due to Richard Hamming turns the same idea into correction; down the shelf, Computer Organization grows it into memory ECC, and Networks swaps in the CRC trailer that guards every Ethernet frame.",
  },
  {
    kind: 'para',
    text: "How much a code can catch is not a matter of luck; it is measurable, and the measuring stick is worth meeting informally now so the later sections can lean on it. Compare two codewords position by position and count the places where they differ: that count is the **Hamming distance** between them, and the smallest distance between any two codewords of a code — its *minimum distance* — is the code's capability certificate in miniature. If the two closest legal words differ in only one position, then a single flip can turn one into the other, and no alarm can ever sound, because the corrupted arrival is itself perfectly legal. Every detection and correction claim this lesson makes reduces to that one geometric picture: an error can only be noticed when flipping the bits that failed cannot quietly land the word on another legal codeword. Section 4 makes the geometry exact with two short laws; the rest of this section builds the simplest possible code and watches what it can — and cannot — do.",
  },

  /* ---------------- 2. Parity: the One-Bit Sentinel ---------------- */
  { kind: 'heading', text: 'Parity: the One-Bit Sentinel' },
  {
    kind: 'para',
    text: "The cheapest redundancy that can be bought is one bit, and the scheme that spends it is **parity**. To the data bits the transmitter appends one **parity bit** $p$, chosen so that the complete word — data plus $p$ — satisfies a counting rule agreed in advance. Under **even parity** the rule is that the total number of 1s in the whole word, data bits and parity bit together, must be even; under **odd parity** the total must be odd. The sender computes $p$ from the data before transmission; the receiver recomputes the count over everything that arrives and sounds the alarm when the agreed rule is violated. The two conventions are not independent options computed separately: for the same data, the odd-parity bit is always the complement of the even-parity bit, since flipping one appended bit turns an even total odd and an odd total even. Every byte below therefore has exactly one even-parity bit and one odd-parity bit, and the table lists both.",
  },
  {
    kind: 'para',
    text: "Counting 1s by eye is a human trick; hardware needs a gate-sized recipe, and the recipe is the XOR operation. **XOR** (exclusive OR) is the two-input function that outputs 1 when its inputs differ — and the property extends to any width: the XOR of a pile of bits is 1 exactly when an odd number of them are 1. So the parity bit is computed by *folding* the byte through a chain of XORs: combine the first two bits, XOR the result with the third, and so on, until one bit remains. That final bit is 1 precisely when the byte held an odd number of 1s — which is exactly the even-parity bit the rule demands. Folding 8 bits takes $8 - 1 = 7$ two-input XOR operations, and wiring them as a balanced tree gives depth $\\log_2 8 = 3$ gate delays; odd parity is the same tree followed by one inverter. XOR is thus the parity computer, in silicon as on paper — and the same fold, run over the arrived word, is the check.",
  },
  {
    kind: 'equation',
    latex: 'p_{\\text{even}} \\;=\\; b_7 \\oplus b_6 \\oplus b_5 \\oplus b_4 \\oplus b_3 \\oplus b_2 \\oplus b_1 \\oplus b_0, \\qquad p_{\\text{odd}} \\;=\\; 1 \\oplus p_{\\text{even}}',
    note: 'The XOR of a pile of bits is 1 exactly when an odd number of them are 1, so folding the byte through seven two-input XORs yields the bit that restores evenness; odd parity is its complement — flip the even result and the total turns odd.',
  },
  {
    kind: 'table',
    caption: 'The five pinned bytes and their parity bits — even bit makes the total even, odd bit makes it odd.',
    head: ['Byte', 'Bits', 'Ones', 'Even-parity bit', 'Even total', 'Odd-parity bit', 'Odd total'],
    rows: [
      ['0xa3', '10100011', '4', '0', '4', '1', '5'],
      ['0x4f', '01001111', '5', '1', '6', '0', '5'],
      ['0x08', '00001000', '1', '1', '2', '0', '1'],
      ['0xff', '11111111', '8', '0', '8', '1', '9'],
      ['0x35', '00110101', '4', '0', '4', '1', '5'],
    ],
  },
  {
    kind: 'para',
    text: "The table rewards a slow read. A byte with a single 1 — witness 0x08 — forces the even-parity bit to 1, because the only way to make a total of 1 even is to add another 1; the odd-parity bit can then stay 0, leaving the total odd at 1. The all-ones byte 0xff is the mirror case: eight 1s are already even, so even parity appends 0 and odd parity must append 1, lifting the total to 9. The two four-one bytes 0xa3 and 0x35, for all that their 1s sit in different places, carry identical parity bits — parity hears only the *count*, never the positions. That deafness to position is the sentinel's defining limitation, and it earns its own section: parity can swear that something flipped, but it can never say what or where. What it *can* do, it does cheaply, instantly, and in hardware small enough to sprinkle everywhere.",
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. Parity generation and check on byte 0x4f = 01001111: the sender folds the eight data bits through XOR, finds five 1s — odd — and appends even-parity bit 1; the 9-bit word 1 01001111 carries six 1s. The receiver re-folds all nine arrived bits: check = 0 means clean, check = 1 means one flip anywhere in the word.',
    svg: cf15ParityWalkSvg(),
  },
  {
    kind: 'para',
    text: "Figure 1 also shows the check, and the check is the generation run once more with one extra input: the receiver folds all nine arrived bits — parity bit included — through the same XOR chain. If nothing flipped, the total of 1s is even, the fold returns 0, and the word passes; if exactly one bit flipped anywhere in the word, data or parity alike, the total turns odd, the fold returns 1, and the alarm fires. Note the economy: generation and check are the same seven-gate tree (eight gates when the receiver folds the ninth input), and the whole apparatus costs one redundant bit per eight data bits — a 1-in-9 overhead on the wire. Odd parity earns its keep in one specific situation: under the odd rule the all-zeros word can never be a legal codeword, since its total of 1s is 0, not odd. A data line dead-stuck at 0, which would stream silent all-zero words past an even-parity checker, is caught by an odd-parity checker on the very first word.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Compute even- and odd-parity bits for the five pinned bytes by the XOR fold',
    steps: [
      'Take the bytes one at a time and fold each through XOR, two bits at a time. For $\\mathtt{0x4f} = 01001111$: $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$ — seven XORs, final value 1, matching the odd count of five 1s.',
      'So, read off the bits: the even-parity bit equals the fold — $p_{\\text{even}} = 1$ (total 6, even); the odd-parity bit is its complement — $p_{\\text{odd}} = 0$ (total 5, odd).',
      'Now, the single-one byte $\\mathtt{0x08} = 00001000$: the fold of one lone 1 and seven 0s is 1, so even-parity bit 1 (total 2) and odd-parity bit 0 (total 1).',
      'Now, the all-ones byte $\\mathtt{0xff} = 11111111$: $1 \\oplus 1 = 0$, and folding on through the byte visits 1, 0, 1, 0, 1 and ends at 0 for eight ones, so even-parity bit 0 (total 8) and odd-parity bit 1 (total 9).',
      'Now, the two four-one bytes: $\\mathtt{0xa3} = 10100011$ folds $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, then runs on through 00011 to end at 0; $\\mathtt{0x35} = 00110101$ likewise folds to 0 — an even count of 1s always folds to 0 — so both take even-parity bit 0 (total 4) and odd-parity bit 1 (total 5).',
      'Check each row of the table against the fold: 0xa3 → 0/1, 0x4f → 1/0, 0x08 → 1/0, 0xff → 0/1, 0x35 → 0/1, written even/odd — every entry matches the pin table, digit for digit.',
      'Hence one rule covers all five witnesses: the even-parity bit *is* the XOR fold of the byte, the odd-parity bit is its complement, and \"count the ones\" and \"fold with XOR\" are the same computation said two ways.',
    ],
    answer:
      'even-parity bits 0, 1, 1, 0, 0 and odd-parity bits 1, 0, 0, 1, 1 for 0xa3, 0x4f, 0x08, 0xff, 0x35, in that order.',
  },
]
