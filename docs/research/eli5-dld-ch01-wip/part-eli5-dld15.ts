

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
  p.push('<text x="40" y="36" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">syndrome pool 2ᵖ versus demand n+1</text>')
  p.push('<text x="40" y="58" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + accent + '">blue = pool of distinct syndromes</text>')
  p.push('<text x="40" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">green = no-error class + n one-bit classes</text>')
  p.push('<text x="40" y="316" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">the bars meet exactly at n = 7 and n = 15 &#8212; the perfect Hamming lengths; every other</text>')
  p.push('<text x="40" y="336" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + warn + '">padded row carries idle syndromes (3, 7, 3) &#8212; the sphere-packing tax</text>')
  return '<svg viewBox="0 0 540 360" role="img" aria-label="Bar chart comparing the syndrome pool two to the p with demand n plus one for n equals 4 7 8 12 and 15, meeting exactly at 7 and 15">' + p.join('') + '</svg>'
}

export const blocks15a: Block[] = [
  /* ---------------- 1. The Unreliable Wire ---------------- */
  { kind: 'heading', text: 'Wires Make Mistakes' },
  {
    kind: 'para',
    text: "Seat 1.1 ended with a promise that looked absolute: give each bit lots of room, and mix-ups become vanishingly rare. Play the whisper game and you already know the danger: a word can arrive wrong and still look perfectly normal. For a bit the odds were tiny. Two levels over a 5 V swing space themselves $2.500$ V apart, and with noise of standard deviation $0.3$ V around each level the probability of misreading one boundary came out near $3.091 \\times 10^{-5}$ — about three chances in a hundred thousand per bit. That is a superb guarantee. But read the fine print: it is a *per-bit* guarantee. One bit, one promise. A computer never ships one bit; it ships words. Seat 1.1's counting pin said it plainly — 8 wires carrying 2 states each present $8 \\times 2 = 256$ combinations — so a byte is not one wager on the wire but eight wagers, one per wire. If each wire fails with probability near $3.091 \\times 10^{-5}$, the byte fails at roughly eight times that rate, near $2.5 \\times 10^{-4}$, because two simultaneous flips are vastly rarer still. Multiply by the millions of bytes a machine moves per second and \"vanishingly rare\" starts to look busy.",
  },
  {
    kind: 'para',
    text: "Time to name the villain. An **error** is a bit arriving as the complement of the bit that was sent — a 0 flips to 1, or a 1 flips to 0, somewhere between the transmitter's register and the receiver's. Nothing about the received pattern announces the flip. A corrupted byte is a perfectly legal byte, merely the wrong one. It walks in wearing the right uniform. The receiver has exactly one remedy, and it is the organizing idea of this whole lesson: **redundancy**, the deliberate spending of extra bits that carry no new information but constrain what the transmitter is allowed to send. The sender no longer transmits any pattern it likes. It transmits only specially constructed words, called **codewords**, whose structure the receiver can audit. If the audit can only say \"this arrival is not a legal codeword — something flipped,\" the scheme performs **error detection**, and the remedy is a retry: ask for the word again. If the audit can go further and name the flipped positions, the receiver performs **error correction** and rebuilds the word with no retransmission at all. Detection is a smoke alarm; correction is a sprinkler system.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — error detection vs. error correction',
    text: "**Error detection** means the received word is tested against the code's structure well enough that any error pattern the code promises to catch is recognized — the receiver learns *that* the word is damaged, though not necessarily where. **Error correction** means the receiver can identify *which* positions flipped and restore the original codeword on its own, with no retransmission and no sender cooperation. In five-year-old words: detection tells you THAT the note got bumped on the way. Correction tells you WHERE it got bumped and fixes it by itself. Detection is the cheaper guard; correction is the smarter one. Both are bought with **redundancy**: of the $2^{n}$ possible $n$-bit patterns, only a sparse set are legal codewords, and every capability claim in this lesson is a statement about how much elbow room the legal set keeps between its members. The cheapest possible redundancy — one appended bit, this section's parity — detects one flip per word and can never correct. Later in this lesson a family of codes due to Richard Hamming turns the same idea into correction; down the shelf, Computer Organization grows it into memory ECC, and Networks swaps in the CRC trailer that guards every Ethernet frame.",
  },
  {
    kind: 'para',
    text: "How much can a code catch? Not luck — a number you can measure. Meet the measuring stick now, in a tiny paper game, so the later sections can lean on it. Lay two codewords side by side, square by square, like two rows of a checkerboard. Count the squares where they disagree. Try it: 1100 against 0110 disagree in two squares, so the distance is 2. That count is the **Hamming distance** between them, and the smallest distance between any two codewords of a code — its *minimum distance* — is the code's capability certificate in miniature. Now watch the danger. If the two closest legal words differ in only one position, one single flip can quietly turn one into the other. No alarm can ever sound, because the corrupted arrival is itself perfectly legal. Every detection and correction claim this lesson makes reduces to that one geometric picture: an error can only be noticed when flipping the bits that failed cannot quietly land the word on another legal codeword. Section 4 makes the geometry exact with two short laws. The rest of this section builds the simplest possible code and watches what it can — and cannot — do.",
  },

  /* ---------------- 2. Parity: the One-Bit Sentinel ---------------- */
  { kind: 'heading', text: 'Parity: One Extra Bit on Guard' },
  {
    kind: 'para',
    text: "Pack your toy box with one silly rule: the lid clicks shut only when an even number of toys is inside. Lose one toy, and the lid tells on you — no peeking needed. Computers play the same game, and the game is called **parity**. To the data bits the transmitter appends one **parity bit** $p$, chosen so that the complete word — data plus $p$ — satisfies a counting rule agreed in advance. Under **even parity** the rule is that the total number of 1s in the whole word, data bits and parity bit together, must be even; under **odd parity** the total must be odd. The sender computes $p$ from the data before transmission. The receiver recomputes the count over everything that arrives and sounds the alarm when the agreed rule is violated. The two conventions are twins, not strangers: for the same data, the odd-parity bit is always the complement of the even-parity bit, since flipping one appended bit turns an even total odd and an odd total even. Every byte below therefore has exactly one even-parity bit and one odd-parity bit, and the table lists both.",
  },
  {
    kind: 'para',
    text: "Counting 1s by eye is a people trick. Hardware needs a gate-sized recipe, and the recipe is **XOR**. Play it once with your hands: two cards go in — 0 and 1 — and one answer comes out. The answer is 1 when the cards differ, 0 when they match. **XOR** (exclusive OR) is that two-input rule, and it stretches to any width: the XOR of a pile of bits is 1 exactly when an odd number of them are 1. A parity finder in a single gate! So the parity bit is computed by *folding* the byte through a chain of XORs: combine the first two bits, XOR the result with the third, and so on, until one bit remains. That final bit is 1 precisely when the byte held an odd number of 1s — which is exactly the even-parity bit the rule demands. Folding 8 bits takes $8 - 1 = 7$ two-input XOR operations, and wiring them as a balanced tree gives depth $\\log_2 8 = 3$ gate delays; odd parity is the same tree followed by one inverter. XOR is thus the parity computer, in silicon as on paper — and the same fold, run over the arrived word, is the check.",
  },
  {
    kind: 'equation',
    latex: 'p_{\\text{even}} \\;=\\; b_7 \\oplus b_6 \\oplus b_5 \\oplus b_4 \\oplus b_3 \\oplus b_2 \\oplus b_1 \\oplus b_0, \\qquad p_{\\text{odd}} \\;=\\; 1 \\oplus p_{\\text{even}}',
    note: 'Fold the byte through seven two-input XORs and the answer is 1 exactly when the pile held an odd number of 1s — that bit restores evenness; odd parity is its complement — flip the even result and the total turns odd.',
  },
  {
    kind: 'table',
    caption: 'Five example bytes and their parity bits — the even bit makes the total even, the odd bit makes it odd.',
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
    text: "Walk the table slowly — it rewards you. Byte 0x08 has a single 1. The only way to make a total of 1 even is to add another 1, so the even-parity bit is 1. The odd-parity bit can then stay 0, leaving the total odd at 1. Byte 0xff is the mirror case: eight 1s are already even, so even parity appends 0 and odd parity must append 1, lifting the total to 9. Now look at 0xa3 and 0x35, the two bytes with four 1s each. Their 1s sit in different places, yet the two bytes carry identical parity bits. Why? Parity hears only the *count*, never the positions. Two different drawings, the same head-count. That deafness to position is this one-bit guard's defining limitation, and it earns its own section: parity can swear that something flipped, but it can never say what or where. What it *can* do, it does cheaply, instantly, and in hardware small enough to sprinkle everywhere.",
  },
  {
    kind: 'figure',
    caption:
      'Figure 1. Parity made and checked on byte 0x4f = 01001111: the sender folds the eight data bits through XOR, finds five 1s — odd — and appends even-parity bit 1; the 9-bit word 1 01001111 carries six 1s. The receiver folds all nine arrived bits once more: check = 0 means clean, check = 1 means one flip anywhere in the word.',
    svg: cf15ParityWalkSvg(),
  },
  {
    kind: 'para',
    text: "Figure 1 also shows the check. The check is the generation run once more, with one extra input: the receiver folds all nine arrived bits — parity bit included — through the same XOR chain. Nothing flipped? Then the total of 1s is even, the fold returns 0, and the word passes. Exactly one bit flipped anywhere in the word, data or parity alike? Then the total turns odd, the fold returns 1, and the alarm fires. Now notice the economy. Generation and check are the same seven-gate tree (eight gates when the receiver folds the ninth input), and the whole apparatus costs one redundant bit per eight data bits — a 1-in-9 overhead on the wire. Odd parity earns its keep in one specific situation: under the odd rule the all-zeros word can never be a legal codeword, since its total of 1s is 0, not odd. So a data line dead-stuck at 0, which would stream silent all-zero words past an even-parity checker, is caught by an odd-parity checker on the very first word.",
  },
  {
    kind: 'example',
    title: 'Illustration 1. Compute the even- and odd-parity bits of five bytes with the XOR fold',
    steps: [
      'Take the bytes one at a time, folding each through XOR two bits at a time. Watch $\\mathtt{0x4f} = 01001111$: $0 \\oplus 1 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$, $1 \\oplus 1 = 0$, $0 \\oplus 1 = 1$ — seven XORs, final value 1, just right for the odd count of five 1s.',
      'So, read the bits straight off the fold: the even-parity bit equals it — $p_{\\text{even}} = 1$ (total 6, even); the odd-parity bit is its complement — $p_{\\text{odd}} = 0$ (total 5, odd).',
      'Now, the one-lone-1 byte $\\mathtt{0x08} = 00001000$: one 1 and seven 0s fold to 1, so even-parity bit 1 (total 2) and odd-parity bit 0 (total 1).',
      'Now, the all-ones byte $\\mathtt{0xff} = 11111111$: $1 \\oplus 1 = 0$, and folding on through the byte visits 1, 0, 1, 0, 1 and lands at 0 for eight ones, so even-parity bit 0 (total 8) and odd-parity bit 1 (total 9).',
      'Now, the two four-one bytes: $\\mathtt{0xa3} = 10100011$ folds $1 \\oplus 0 = 1$, $1 \\oplus 1 = 0$, then runs on through 00011 to end at 0; $\\mathtt{0x35} = 00110101$ folds to 0 the same way — an even count of 1s always folds to 0 — so both take even-parity bit 0 (total 4) and odd-parity bit 1 (total 5).',
      'Check each row of the table against the fold: 0xa3 → 0/1, 0x4f → 1/0, 0x08 → 1/0, 0xff → 0/1, 0x35 → 0/1, written even/odd — every entry matches the table, digit for digit.',
      'Hence one rule covers all five bytes: the even-parity bit *is* the XOR fold of the byte, the odd-parity bit is its complement, and \"count the ones\" and \"fold with XOR\" are the same computation said two ways.',
    ],
    answer:
      'even-parity bits 0, 1, 1, 0, 0 and odd-parity bits 1, 0, 0, 1, 1 for 0xa3, 0x4f, 0x08, 0xff, 0x35, in that order.',
  },
]


// part-dld15-b.ts — CS RUN 17 swarm, seat 1.5 chunk-b (agent DLD15).
// Sections 3-5 of lesson 1.5 'Error Detection and Correction: Parity, Hamming'.
// Figure builders cf15CapabilityLadderSvg and cf15HammingMapSvg are defined in
// part-dld15-a.ts and referenced here by name only — do NOT redefine them.

export const blocks15b: Block[] = [
  { kind: 'heading', text: 'What the Guard Catches - and What Slips Past' },
  { kind: 'para', text: 'Here comes the receiving half of the guard from the last section. It is called the **parity check** - a fresh re-count of the ones that just arrived. The receiver folds all nine transmitted bits through XOR: the eight data bits plus the appended parity bit. If the count of ones comes out odd, the alarm sounds. Why does any wire need a guard? Seat 1.1 tells you. The 2.500 V spacing keeps misreads rare - about 3.091e-05 per boundary in that seat\u2019s noise model. But rare is not never. Now watch the trick work. One flip anywhere in the nine bits moves the count of ones by exactly one. An even total turns odd. The check disagrees with the stored bit, and the error is flagged. It does not matter *which* bit flipped - data or parity, first or last. Catching every single flip is parity\u2019s whole promise.' },
  { kind: 'para', text: 'Now the bad news. It hides in one small word: *single*. Parity is a count taken modulo 2, so the check measures the *oddness* of the flip count, never the count itself. Play it out with your fingers. Two flips shift the number of ones by two, or by zero (one 0-to-1 and one 1-to-0), or by minus two. Always an even shift. And an even shift leaves the parity test exactly as satisfied as before. So every even number of flips - 2, 4, 6 - walks through unchallenged. That is no rare accident: half of all flip counts are even. The cleanest witness needs only the pinned byte 0xa3 = 10100011 and its one-bit neighbor 00100011.' },
  { kind: 'callout', tone: 'warn', title: 'Two flips cancel, silently', text: 'Watch two flips sneak past the guard. Send the even-parity word 0|10100011 for byte 0xa3: 4 data ones, so the parity bit is 0. Now let noise flip two bits - the leftmost data bit (1 to 0) and the parity bit itself (0 to 1). The receiver reads 1|00100011 and recounts: 3 data ones plus the parity bit gives 4, even - check passes, no alarm. The machine now believes the byte was 00100011: wrong data, delivered clean. Here is the witness: $d(10100011,\\ 00100011) = 1$. The data bytes differ in one bit, their parity bits compensate by one more, so the 9-bit codewords sit at distance 2 - exactly the gap a double flip crosses. So parity detects odd flip counts and only odd flip counts.' },
  { kind: 'para', text: 'Every guard has a price, so count it honestly before you trust it. Each 8-bit byte now rides on nine wire-slots - eight carrying data, one carrying the sentinel. So **one of every nine transmitted bits is overhead**: the useful fraction is $8/9 \\approx 0.889$ of the bandwidth, an 11.1% toll for single-flip insurance. And the insurance buys less than it promises. It covers odd flip counts only - a double flip is paid for and still uninsured. Worse, the check never says *where* the damage is. Asking to send the word again is the only recovery parity knows. Better geometry - not more parity bits - closes those gaps. That geometry is Richard Hamming\u2019s distance idea, and it walks in next.' },

  { kind: 'heading', text: 'Hamming Distance: How Far Apart Two Words Sit' },
  { kind: 'para', text: 'Remember the paper game from the first section? Lay two words in two rows, square by square, and count the squares that disagree. That count now gets its official name: the **Hamming distance** between two equal-length bit strings is the number of positions at which they differ. Try the two pinned measurements. $d(10100011,\\ 00100011) = 1$, because only the leftmost column disagrees. And $d(1100,\\ 0110) = 2$, because the first and third columns disagree while the second and fourth agree. Here is the child-simple reading: the distance is exactly the number of single-bit flips that turn one string into the other. It is a *walking* distance through the space of words.' },
  { kind: 'para', text: 'Now meet the **code** - the set of words a sender is permitted to transmit. Those allowed words are the **codewords**. Everything the receiver believes about errors follows from how far apart the legal words sit. One number tells you the whole story: the **minimum distance**, the smallest Hamming distance between any two distinct codewords. Geometry now replaces voltage. Seat 1.1 bought safety by holding the two logic levels 2.500 V apart. This seat buys safety by holding codewords a chosen number of flips apart - a margin in bits instead of volts. Two short laws turn that margin into hard promises.' },
  { kind: 'equation', latex: 'd \\ge t + 1', note: 'The detection law, said plainly: to flag up to $t$ flipped bits, the minimum distance must be at least $t + 1$.' },
  { kind: 'para', text: 'The detection law\u2019s proof is one line long. Suppose every pair of codewords sits $t + 1$ or more apart. Start at a codeword and take $t$ or fewer flip-steps. You can never land on another codeword - no legal word lives that close. So any received word that *is* a legal codeword must be the untouched original. And any word that is *not* a legal codeword certifies that something flipped. The receiver cannot say where the damage is. But it can always say *that* there is damage.' },
  { kind: 'equation', latex: 'd \\ge 2t + 1', note: 'The correction law: to *fix* up to $t$ flipped bits, the spheres of radius $t$ around the codewords must not overlap. Two such spheres first touch when their centers sit $2t + 1$ apart.' },
  { kind: 'para', text: 'Correction asks for more room, so picture soap bubbles. The radius-$t$ **sphere** around a codeword is every word reachable from it by $t$ or fewer flips. In a 7-bit code that bubble holds the codeword itself plus its seven single-flip neighbors. Now the fixing rule. Every damaged word must sit inside exactly one bubble, so the receiver knows which codeword to rebuild. The moment a word sits inside two bubbles at once, the verdict is a tie - and a tie cannot be fixed. So the spheres must be pairwise disjoint. When do two radius-$t$ bubbles stay separate? Exactly when their centers are $2t + 1$ or more apart. At distance $2t$ or less, some word lies within $t$ flips of both. Hence the second law: correction is detection with room to spare on both sides.' },
  { kind: 'para', text: 'Two rungs of this ladder earn their own names. **SEC-DED** - *single error correction, double error detection* - is the $d = 4$ grade. A single flip lies inside exactly one radius-1 sphere and is corrected. A double flip lands outside every sphere - at $d = 4$ the spheres touch without overlapping - so it is flagged for a re-send instead of being "corrected" into the wrong word. Memory systems in the Computer Organization book standardize on this grade, and Section 8 prices it. One caveat keeps you honest: a $d = 3$ code cannot correct 1 and detect 2 on the same reception. A double flip can masquerade as a single flip of some *other* codeword.' },
  { kind: 'table', caption: 'The capability ladder, read straight off the two laws: detection reaches $t = d - 1$, correction reaches $t = \\lfloor (d-1)/2 \\rfloor$.', head: ['minimum distance d', 'detects up to', 'corrects up to', 'grade'], rows: [
    ['2', '1', '0', 'parity grade - the ceiling of one parity bit'],
    ['3', '2', '1', 'SEC (single error correction) - Hamming(7,4) lives here'],
    ['4', '2', '1', 'SEC-DED - corrects singles and still flags doubles'],
    ['5', '4', '2', 'double-error correction'],
  ] },
  { kind: 'figure', caption: 'The capability ladder, climbed rung by rung: at minimum distance 2, 3, 4, 5 a code detects 1; corrects 1 and detects 2; corrects 1 while flagging doubles (SEC-DED); corrects 2. Every rung costs parity bits - the price list waits in Section 7.', svg: cf15CapabilityLadderSvg() },

  { kind: 'heading', text: 'Hamming(7,4): Building the Code' },
  { kind: 'para', text: 'Time to build. We want the cheapest code that reaches the $d = 3$ rung for four data bits. It is **Hamming(7,4)**, published by Richard Hamming of Bell Labs in 1950. The word has seven positions, numbered 1 through 7. The powers of two - positions 1, 2, and 4, with binary weights 1, 2, and 4 - hold the three parity bits. Positions 3, 5, 6, 7 hold the four data bits, in order. The data sits in plain sight inside the codeword, so the code is **systematic**: you can read the nibble straight out of positions 3, 5, 6, 7 without decoding. Each parity bit plays one small voting game. It makes the count of ones even over its own **cover group** - the positions whose binary index shares a 1 with the parity position\u2019s index. Each vote is one XOR chain, the same card-game rule from Section 2, and the same exclusive-OR discipline seat 1.3 leaned on when complements turned subtraction into addition.' },
  { kind: 'table', caption: 'The Hamming(7,4) layout. Each parity bit watches exactly the positions whose index shares a 1 with its own: $p_1$ (index 001) covers 1, 3, 5, 7; $p_2$ (010) covers 2, 3, 6, 7; $p_4$ (100) covers 4, 5, 6, 7.', head: ['position', 'index in binary', 'role', 'cover group (even over)'], rows: [
    ['1', '001', 'parity $p_1$, weight 1', '1, 3, 5, 7'],
    ['2', '010', 'parity $p_2$, weight 2', '2, 3, 6, 7'],
    ['3', '011', 'data $d_3$', '-'],
    ['4', '100', 'parity $p_4$, weight 4', '4, 5, 6, 7'],
    ['5', '101', 'data $d_5$', '-'],
    ['6', '110', 'data $d_6$', '-'],
    ['7', '111', 'data $d_7$', '-'],
  ] },
  { kind: 'derivation', title: 'Why 0001 lands at 1101001', statement: 'Encode the data nibble 0001 in Hamming(7,4). Place it at positions 3, 5, 6, 7. Then choose the parity bits at positions 1, 2, 4 so that every cover group holds an even number of ones.', steps: [
    { label: 'Place the data', formula: 'd_3 = 0,\\; d_5 = 0,\\; d_6 = 0,\\; d_7 = 1', explanation: 'the nibble 0001 fills positions 3, 5, 6, 7 in order. The lone 1 lands at position 7, so the skeleton reads p1, p2, 0, p4, 0, 0, 1.' },
    { label: 'Even up cover 1', formula: 'p_1 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 1, 3, 5, 7 hold p1, 0, 0, 1 - one set bit already. One is odd, so p1 = 1 makes the group even.' },
    { label: 'Even up cover 2', formula: 'p_2 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 2, 3, 6, 7 hold p2, 0, 0, 1 - one set bit again. One is odd again, so p2 = 1.' },
    { label: 'Even up cover 4', formula: 'p_4 + 0 + 0 + 1 \\equiv 0 \\pmod{2}', explanation: 'positions 4, 5, 6, 7 hold p4, 0, 0, 1 - one set bit once more. So p4 = 1.' },
    { label: 'Read positions 1 through 7', formula: 'p_1\\,p_2\\,d_3\\,p_4\\,d_5\\,d_6\\,d_7 = 1101001', explanation: 'all three covers are even with p1 = p2 = p4 = 1. The data bits sit untouched at 3, 5, 6, 7.' },
  ], result: 'data 0001 encodes as $1101001$ (= 105). The parity bits come out $p_1 p_2 p_4 = 111$, because the lone data 1 at position 7 lies under all three covers.' },
  { kind: 'para', text: 'The same three-vote arithmetic encodes every nibble. The remaining pinned codewords fall out at once. Data 0000 has no set bits anywhere, so all three covers are already even and the codeword is 0000000. Data 1111 puts a 1 under every cover, forcing $p_1 = p_2 = p_4 = 1$ and the all-ones codeword 1111111. Data 1011 places ones at positions 3, 6, and 7. Covers 1 and 4 hold two ones each and stay even with $p_1 = p_4 = 0$. Cover 2 holds three ones and forces $p_2 = 1$. The result is 0110011 (= 51) - and the table below gathers all four pinned results.' },
  { kind: 'table', caption: 'The four pinned Hamming(7,4) codewords. The parity triple is the codeword\u2019s own bits at positions 1, 2, 4.', head: ['data nibble', 'codeword (positions 1 to 7)', 'decimal', 'parity bits p1 p2 p4'], rows: [
    ['0000', '0000000', '0', '000'],
    ['0001', '1101001', '105', '111'],
    ['1011', '0110011', '51', '010'],
    ['1111', '1111111', '127', '111'],
  ] },
  { kind: 'para', text: 'How many codewords exist? One per 4-bit nibble: $2^4 = 16$. They float in a space of $2^7 = 128$ possible seven-bit words. A census over all $16 \\times 15 / 2 = 120$ pairs confirms the design goal: every distinct pair differs in at least 3 positions. So the minimum distance is 3, and the code sits on the SEC rung of the ladder just built. The pinned codewords already show the census locally. 0000000 against 1111111 sits at distance 7. The closest pinned pair, 1101001 against 1111111, disagrees at exactly positions 3, 5, and 6 - distance 3, and no pair in the full census does better.' },
  { kind: 'para', text: 'The census hides a small miracle. Draw the radius-1 sphere around each of the 16 codewords. Each holds $1 + 7 = 8$ words: the codeword plus its seven single-flip neighbors. Distinct codewords sit 3 or more apart, so no two spheres share a word - a word within 1 of both centers would force the centers to distance 2 or less. Now add the spheres up. The 16 spheres hold $16 \\times 8 = 128$ words. That is every one of the 128 possible seven-bit words, counted exactly once. No gaps. No overlaps. Every illegal received word sits one flip from exactly one legal codeword. Hamming(7,4) is a **perfect** code - like 16 blankets covering every bed in the house, with none left over. It is the equality case of the sphere-packing bound that Section 7 turns into a price list, and the reason n = 15 turns out legal while n = 8 and n = 12 need padding.' },
  { kind: 'figure', caption: 'The Hamming(7,4) bit-position map: parity sits at the powers of two (positions 1, 2, 4), data at 3, 5, 6, 7, and the three cover groups - (1,3,5,7), (2,3,6,7), (4,5,6,7) - each of which must hold an even number of ones.', svg: cf15HammingMapSvg() },
  { kind: 'para', text: 'Notice what the cover arithmetic bought twice over. The same three groups that *built* the codewords can *question* a received word. Recompute each cover\u2019s parity, and the three yes-no answers assemble into a three-bit number that names the flipped position. That is the syndrome decoding walk of Section 6. The width is friendly too. Seven bits is exactly the width of the ASCII codes seat 1.6 catalogues, so a character and its parity fit one 8-bit byte. And the geometry scales: distance is money, covers are bookkeeping, and the memories and links ahead spend both.' },
]


// part-dld15-c.ts — CS RUN 17 swarm, seat 1.5, chunk-c: sections 6-8 (The
// Syndrome / Sphere-Packing / Reliability Math and the Doorstep) plus the
// quiz and exercises of lesson 1.5 'Error Detection and Correction: Parity,
// Hamming'. Solution-figure builders cf15SyndromeSvg, cf15CodewordGridSvg
// and cf15SpherePackSvg are defined in part-dld15-a.ts and referenced by name.

export const blocks15c: Block[] = [
  { kind: 'heading', text: 'The Syndrome: Finding the Wrong Bit' },
  { kind: 'para', text: 'Section 5 built the code. This section makes it *usable*. A receiver never compares the arrived word against all sixteen codewords - that would be slow. It plays the three voting games again: circle 1 over positions 1, 3, 5, 7; circle 2 over positions 2, 3, 6, 7; circle 4 over positions 4, 5, 6, 7. Each game answers yes or no. Stack the three answers and you hold one 3-bit number, the **syndrome** - a tiny address label. If every circle sums even, the syndrome is 0. Each broken circle sets one bit. And here is the payoff for seating parity at positions 1, 2, 4 - the powers of two: this number is the *address of the wrong bit*.' },
  { kind: 'para', text: 'Here is the law behind the walk: **an error at position $i$ gives syndrome exactly $i$**. Why? Each position\u2019s circle memberships spell out its own binary name. Position 6 is $110_2$ - inside circles 2 and 4, outside circle 1 - so a flip there breaks exactly those two checks. The pinned witnesses confirm the law end to end.' },
  { kind: 'list', items: [
    'flip at position 1 - syndrome $001_2 = 1$ (only circle 1 breaks)',
    'flip at position 3 - syndrome $011_2 = 3$ (circles 1 and 2 break)',
    'flip at position 6 - syndrome $110_2 = 6$ (circles 2 and 4 break)',
  ] },
  { kind: 'equation', latex: 's_1 = b_1 \\oplus b_3 \\oplus b_5 \\oplus b_7, \\qquad s_2 = b_2 \\oplus b_3 \\oplus b_6 \\oplus b_7, \\qquad s_4 = b_4 \\oplus b_5 \\oplus b_6 \\oplus b_7', note: 'the syndrome read-off is $4 s_4 + 2 s_2 + s_1$ - an address, not an alarm' },
  { kind: 'example', title: 'Illustration 2. Walk a corrupted word back to its data.', steps: [
    'Take the received word $1101011$ - one single flip happened in flight to the pinned codeword $1101001$ (data $0001$, $=105$).',
    'So, recompute the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 1 = 0$; $s_2 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$; $s_4 = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the syndrome is $4 s_4 + 2 s_2 + s_1 = 110_2 = 6$. It names position 6, exactly the pinned law.',
    'Check the address: flipping position 6 back returns $1101001$ - the pinned codeword, all circles even again.',
    'Hence the corrected word is $1101001$ and the delivered data, read at positions 3, 5, 6, 7, is $0001$ - three XORs and one flip.',
  ], answer: 'syndrome $110_2 = 6$; corrected $1101001$; data $0001$' },
  { kind: 'para', text: 'One caveat keeps the walk honest. Syndrome 0 certifies the word only against *single* flips. Two flips give the syndrome $i \\oplus j$ - a third position\u2019s address - and the walk will confidently "repair" the wrong bit. Three flips can even read clean. The escape is a fourth check bit - SEC-DED at $d = 4$ - and that is where the doorstep lands.' },

  { kind: 'heading', text: 'Sphere-Packing: the Price List' },
  { kind: 'para', text: 'Correction is not free. Every parity bit is a bit that does not carry data. Here is the shopping problem. A received word has $n + 1$ states that matter: clean, or wrong at any one of $n$ positions. The decoder must tell them all apart. With $p$ parity bits there are $2^p$ syndromes - that is the size of your address book. So single-error correction demands $2^p \\ge n + 1$. It is the same claim as packing the codewords\u2019 radius-1 spheres ($1 + n$ words each) disjointly into the $2^n$-word space.' },
  { kind: 'equation', latex: '2^p \\ge n + 1 \\quad\\Longleftrightarrow\\quad k \\le n - \\log_2(n+1)', note: '$p$ parity bits, $k$ data bits, $n = k + p$: the price list\'s law' },
  { kind: 'table', caption: 'The sphere-packing price list (pinned): parity p is the smallest count with 2ᵖ at least n + 1; k = n - p rides as data.', head: ['word width n', 'parity bits p', 'data bits k', 'reading'], rows: [
    ['4', '3', '1', 'Hamming(4,1) padded'],
    ['7', '3', '4', 'Hamming(7,4) legal'],
    ['8', '4', '4', 'Hamming(8,4) padded'],
    ['12', '4', '8', 'Hamming(12,8) padded'],
    ['15', '4', '11', 'Hamming(15,11) legal'],
  ] },
  { kind: 'para', text: 'Read the table as two kinds of rows. When $n + 1$ is exactly a power of two - $8 = 2^3$ at $n = 7$, $16 = 2^4$ at $n = 15$ - every syndrome gets spent and nothing is wasted. The code is *perfect*: the legal Hamming rows. Otherwise $p$ rounds *up*. Look at the padded rows: $n = 4$ ($5$ between $2^2$ and $2^3$), $n = 8$ ($9$ just misses $8$) and $n = 12$ ($13$ needs 4 bits). They ride padded, carrying syndromes no single error ever produces.' },
  { kind: 'para', text: 'The $n = 7$ row answers the design question directly. Why is 3 the minimum for 4 data bits? Try $p = 2$: then $n = 6$, and $2^2 = 4 \\ge 7$ is false - four syndromes for seven outcomes. Some flip would go unnamed. Try $p = 3$: then $n = 7$ and $2^3 = 8 \\ge 8$ - met exactly, nothing left over. So Section 5\u2019s code sits precisely on the bound: sixteen spheres of $1 + 7 = 8$ words tile all $16 \\times 8 = 128$ words of the space.' },

  { kind: 'heading', text: 'Reliability Math and the Doorstep' },
  { kind: 'para', text: 'Structure guards a physical channel, so the final bill is paid in probability. The **bit error rate** (BER) $p$ is the chance that any one bit flips in flight. Seat 1.1 priced that risk per bit. But a *word* fails if any of its bits does - one bad apple spoils the bag. At $p = 10^{-3}$, the raw 7-bit word error is $0.006979$ - about one word in 143.' },
  { kind: 'derivation', title: 'From per-bit risk to word risk', statement: 'Let $p = 10^{-3}$ per bit, with flips independent. Ask what the code changes at the word level.', steps: [
    { label: 'The safe class', formula: '(1-p)^7 + 7p(1-p)^6', explanation: 'no bit wrong, or exactly one wrong - the two classes Hamming(7,4) repairs' },
    { label: 'Evaluate it', formula: 'P(\\le 1\\ \\text{wrong}) = 0.999979', explanation: 'the safe class covers all but a whisker of the words' },
    { label: 'The residual', formula: 'P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}', explanation: 'the complement - the small class the code cannot rescue' },
    { label: 'The raw baseline', formula: 'P(\\text{word wrong}) = 0.006979', explanation: 'without the code, any single flip fails the whole word' },
  ], result: 'The code buys roughly $333\\times$: raw $0.006979$ falls to corrected residual $2.093 \\times 10^{-5}$.' },
  { kind: 'formula', name: 'Word reliability under single-error correction', latex: 'P(\\le 1\\ \\text{wrong}) = (1-p)^n + n\\,p\\,(1-p)^{n-1}', note: 'at $p = 10^{-3}$, $n = 7$: safe $0.999979$, residual $2.093 \\times 10^{-5}$, raw $0.006979$ - roughly $333\\times$ bought' },
  { kind: 'para', text: 'The doorstep belongs to two shelves. **Computer Organization and Architecture** grows this idea onto memory. Real ECC DIMMs guard 64-bit words with SEC-DED check bits - the distance-4 capability of section 4. A stray flip is repaired invisibly, and a double is flagged. **Computer Networks** swaps the goal. A CRC detects with overwhelming probability at a fraction of the overhead, because a link can afford to retransmit rather than repair. Both inherit the honesty above: a priced residual, never a promise of zero.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, named', text: 'GATE\u2019s error-correction questions come in three shapes. Decode by the syndrome. Size parity with $2^p \\ge n + 1$. Or price a code with the BER arithmetic. All three are answerable from this lesson\u2019s pinned tables in under a minute.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    { q: 'A single flip hits a Hamming(7,4) word at position 6. What does the receiver read, and what does it do?', options: ['syndrome $001_2 = 1$: flip position 1', 'syndrome $011_2 = 3$: flip position 3', 'syndrome $100_2 = 4$: flip position 4', 'syndrome $101_2 = 5$: flip position 5', 'syndrome $110_2 = 6$: flip position 6'], answer: 4, explain: 'Position 6 is $110_2$ - inside circles 2 and 4, outside circle 1. Exactly those checks break, and the read-off is $110_2 = 6$: the pinned witness. Options (a)-(d) are the position-1, 3, 4 and 5 patterns. Each names a different address. Only the pattern that actually broke points at the right bit.' },
    { q: 'All three parity circles of a received 7-bit word check even. What follows, under the single-flip model?', options: ['the syndrome is 0 and the word is a legal codeword - accept it', 'at least two flips must have occurred', 'all 128 seven-bit words pass, so the check says nothing', 'the receiver must still flip one bit to be safe', 'the data bits broke but the parity bits survived'], answer: 0, explain: 'Zero flips leaves every circle even - and with only 16 of 128 words legal, passing all three circles is a real certificate. Option (b) is backwards: two distinct flips break at least one circle ($i \\oplus j \\ne 0$). Option (c) is the census confusion - 112 words fail. Option (d) would corrupt a good word. Option (e) confuses roles - the circles read all seven positions alike.' },
    { q: 'Why does an 8-bit word need 4 parity bits when a 7-bit word needs only 3?', options: ['because powers of two demand even parity counts', 'because 8 data bits would need 8 checks', 'because 9 outcomes - clean plus 8 error positions - exceed the 8 syndromes 3 bits provide', 'because Hamming codes only exist for widths 7 and 15', 'because one bit must be an overall parity'], answer: 2, explain: 'The bound is $2^p \\ge n + 1$. At $n = 8$ there are 9 outcomes, and $2^3 = 8$ syndromes fall one short, so $p = 4$. Option (a) is numerology - the count decides, not the width\u2019s squareness. Option (b) miscounts - checks are indexed by syndrome bits, not per data bit. Option (d) is falsified by the padded rows themselves. Option (e) misreads the design - the fourth bit is a real circle covering position 8.' },
    { q: 'In the price list, the $n = 15$ row is legal and the $n = 12$ row padded. What distinguishes them?', options: ['padded rows cannot correct single errors', 'at $n = 15$, $n + 1 = 16 = 2^4$ exactly - all 16 syndromes spent; at $n = 12$, 3 of 16 idle', 'legality is granted by the designer, not arithmetic', '15 being odd spares a parity bit', 'the padded row spends idle syndromes on double-error detection'], answer: 1, explain: 'Perfect fit is the distinction: $16 = 2^4$ covers 15 error positions plus clean, with none idle, while $n = 12$ needs only 13 of its 16. Option (a) is false - padded codes still correct every single error. Option (c) is false - legality is pure arithmetic. Option (d) is false - both widths need $p = 4$. Option (e) is false - idle syndromes are simply never produced by a single flip; double detection is the separate $d = 4$ upgrade.' },
    { q: 'At BER $p = 10^{-3}$, what does Hamming(7,4) change for a 7-bit word?', options: ['it drives the word error probability to zero', 'it improves the word error from 0.999979 to 2.093e-05', 'it leaves 0.006979 untouched but flags every bad word', 'it cuts raw 0.006979 to a residual 2.093e-05 - roughly 333x fewer wrong words', 'it improves each bit from $10^{-3}$ to $10^{-9}$'], answer: 3, explain: 'Raw $0.006979$ becomes residual $2.093 \\times 10^{-5}$, because the $\\le 1$-wrong class ($0.999979$) is repaired - a ratio of roughly 333. Option (a) overclaims: doubles still slip, and three flips can read clean. Option (b) quotes the good probability as an error rate. Option (c) describes detection, the CRC\u2019s job. Option (e) invents a per-bit improvement - the wire\u2019s $p$ never changes.' },
  ] },
  { kind: 'exercises', title: 'Exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A Hamming(7,4) word arrives as $1000000$. Run the syndrome walk: locate the flip, restore the codeword, name the data.', solution: [
        'Take the layout: parity at 1, 2, 4; data at 3, 5, 6, 7; received $1000000$.',
        'So, the circles: $s_1 = 1 \\oplus 0 \\oplus 0 \\oplus 0 = 1$; $s_2 = 0$; $s_4 = 0$ (covers 1,3,5,7 / 2,3,6,7 / 4,5,6,7).',
        'Now, the syndrome is $001_2 = 1$ - the pinned position-1 witness.',
        'Check: flipping position 1 returns $0000000$, the pinned codeword for data $0000$.',
        'Hence corrected $0000000$, data $0000$ - one broken circle was the whole diagnosis.',
      ], answer: 'syndrome $1$; corrected $0000000$; data $0000$', figures: [{ caption: 'Syndrome walk on 1000000: only circle 1 breaks; the read-off 001 = 1 flips position 1 back to 0000000.', svg: cf15SyndromeSvg() }] },
    ] },
    { level: 'L2', questions: [
      { q: 'Here are the four pinned codewords $0000000$, $1101001$, $0110011$, $1111111$. Confirm the minimum distance is 3, and state the capability it certifies.', solution: [
        'Take the weights: 0; 4 (ones at 1, 2, 4, 7); 4 (at 2, 3, 6, 7); 7.',
        'Now, the pairs: $d(0000000, 1101001) = 4$; $d(0000000, 0110011) = 4$; $d(0000000, 1111111) = 7$; $d(1101001, 0110011) = 4$; $d(1101001, 1111111) = 3$; $d(0110011, 1111111) = 3$.',
        'So, the census minimum is 3, as pinned - the close pairs differ at data 3, 5, 6 (circles cancel pairwise), or at parity 1, 4 plus data 5.',
        'Check the law: $d = 3 \\ge 2(1) + 1$ corrects 1; $d = 3 \\ge 2 + 1$ detects 2.',
        'Hence Hamming(7,4) is single-error-correcting, double-error-detecting - the $d = 3$ rung.',
      ], answer: 'minimum distance 3: corrects 1, detects 2', figures: [{ caption: 'The four pinned codewords: weights 0, 4, 4, 7; the closest pairs sit at distance 3 - the census minimum.', svg: cf15CodewordGridSvg() }] },
      { q: 'Show the counting that forbids guarding 4 data bits with 2 parity bits. Then give the minimum that works.', solution: [
        'Take the outcome count: $p = 2$ makes $n = 6$, so $6 + 1 = 7$ outcomes must be distinguishable.',
        'Now, spend the syndromes: $2^2 = 4$ - three outcomes go unnamed, so some single flip is unidentifiable.',
        'So, raise to $p = 3$: $n = 7$ and $2^3 = 8 \\ge 8$ - every outcome named, none idle.',
        'Check the price list: the $n = 7$ row reads exactly 3 parity, 4 data.',
        'Hence 3 is the minimum, and section 5\'s code sits exactly on the bound.',
      ], answer: '$p = 3$ minimum; $2^2 = 4 < 7$ forbids 2' },
    ] },
    { level: 'L3', questions: [
      { q: 'For each price-list row ($n = 4, 7, 8, 12, 15$), compute the wasted syndromes $2^p - (n+1)$, and identify the perfect rows.', solution: [
        'Take each row\'s pool minus demand: $n = 4$: $8 - 5 = 3$; $n = 7$: $8 - 8 = 0$; $n = 8$: $16 - 9 = 7$; $n = 12$: $16 - 13 = 3$; $n = 15$: $16 - 16 = 0$.',
        'So, zero waste happens exactly when $n + 1 = 2^p$: $n = 7$ and $n = 15$.',
        'Now, padding\'s cost: $n = 4$ and $n = 8$ pay an extra parity bit ($9$ just misses $8$); $n = 12$ rides 4 bits with 3 idle.',
        'Check the pattern: perfect rows satisfy $n = 2^p - 1$.',
        'Hence wasted 3, 0, 7, 3, 0 - only Hamming(7,4) and Hamming(15,11) tile their outcome space exactly.',
      ], answer: 'wasted 3, 0, 7, 3, 0; perfect at $n = 7$ and $n = 15$', figures: [{ caption: 'Syndrome pool versus demand: the bars meet exactly at n = 7 and n = 15; the padded rows carry idle syndromes.', svg: cf15SpherePackSvg() }] },
      { q: 'Price a 7-bit word at BER $p = 10^{-3}$, with and without Hamming(7,4). Then state honestly what the code buys.', solution: [
        'Take the raw word: $P(\\text{word wrong}) = 0.006979$ - about one in 143.',
        'Now, code it: every single flip is repaired, so $P(\\le 1\\ \\text{wrong}) = 0.999979$.',
        'So, the residual is the complement: $P(2+\\ \\text{wrong}) = 2.093 \\times 10^{-5}$.',
        'Check the buy: $0.006979 / 2.093 \\times 10^{-5} \\approx 333$ - roughly 333x fewer wrong words.',
        'Hence the failure class moves from any flip to two-plus flips - the doorstep is memory ECC (Computer Organization) and CRC detection (Networks).',
      ], answer: 'raw $0.006979$ falls to $2.093 \\times 10^{-5}$ - roughly $333\\times$' },
    ] },
  ] },

  // -------------------------------------------------------------------------
  // House-bar top-up (task 2-b2): enrichment appended after the quiz and
  // exercises blocks, per the part-dld11-c.ts canonical precedent. Pure
  // append - no existing block touched. PIN LAW: every number below is in
  // pins-dld1.txt (SEAT 1.5 block; SEAT 1.6 only for the ASCII tie) or a
  // one-step derivation stated in prose. No figure blocks, no SVG builders,
  // no quiz/exercise items touched.
  // -------------------------------------------------------------------------
  { kind: 'heading', text: 'The XOR Identity: One Fold, Three Jobs' },
  { kind: 'para', text: 'The whole parity apparatus of Section 2 squeezes into one trick. Chain every bit of a word through exclusive-OR - the **XOR fold**, as it deserves to be called. The result is $1$ exactly when the word holds an odd number of ones, and $0$ when it holds an even number. So generating even parity is a single fold: the parity bit *is* the XOR of the data bits. Read the pinned table through that lens. Every entry repeats one computation: $10100011$ folds to $0$ (four ones, even-parity bit $0$), $01001111$ folds to $1$ (five ones, parity bit $1$), $00001000$ folds to $1$ (one one, parity bit $1$), $11111111$ folds to $0$ (eight ones, parity bit $0$), and $00110101$ folds to $0$ (four ones, parity bit $0$). Five pinned rows, one operation.' },
  { kind: 'para', text: 'The check half is the identical fold. That is why parity costs almost nothing in hardware. If the sender appends the even-parity bit $p$ equal to the data fold, the nine-bit word folds to $p \\oplus p = 0$ by construction. A single flip anywhere toggles exactly one input of the chain, and the result turns to $1$: alarm. Odd parity is the same story with the endpoint moved. The sender appends the complement, the clean word folds to $1$, and anything else sounds off. Generate and check are one circuit seen from two sides. The receiver never builds anything the sender did not already use.' },
  { kind: 'para', text: 'The ruler of Section 4 is the same operation, pointed across two words instead of down one. The **weight** of a bit string is simply its count of ones. And the identity $d(x,\\ y) = \\text{weight}(x \\oplus y)$ reads the Hamming distance between two words as the weight of their bitwise XOR. Why? Ones appear in exactly the columns where the words disagree. The pinned measurements confirm it in one step: $10100011 \\oplus 00100011 = 10000000$, whose weight is the pinned $d = 1$, and $1100 \\oplus 0110 = 1010$, whose weight is the pinned $d = 2$. Sentinel and ruler are one circuit. Fold one word and you hold its parity. Fold two and you hold their distance.' },
  { kind: 'para', text: 'Read the two distance laws through that identity, and they become counting rules. Detection ($d \\ge t + 1$) says no codeword-to-codeword XOR carries $t$ or fewer ones. Correction ($d \\ge 2t + 1$) says the halfway point of every such XOR is still guarded ground. The pinned capability ladder is then just the identity counted. At $d = 1$ - exactly the situation of the pinned pair $10100011$, $00100011$ - one flip turns a legal word into another legal word, and nothing can be flagged. At $d = 2$ one flip is caught while two cancel. At $d = 3$ one flip is correctable and two detectable. At $d = 4$ the SEC-DED grade corrects singles and still flags doubles. At $d = 5$ two flips come correctable. One fold, and the ladder it climbs.' },

  { kind: 'heading', text: 'The Bill Settled: Overhead, Repair, and the Next Rung' },
  { kind: 'para', text: 'Section 7\u2019s price list rewards a second reading, row by row. The bound $k \\le n - \\log_2(n+1)$ charges $\\log_2(n+1)$, rounded up, for parity and lets the remainder ride as data. So the **data fraction** is the honest price tag. The pinned $n = 7$ row carries $4$ data bits of $7$, a data fraction of $4/7 \\approx 0.571$. The pinned $n = 15$ row carries $11$ of $15$, or $11/15 \\approx 0.733$. Width buys efficiency. From $n = 7$ to $n = 15$, the check bill grows from three bits to four, while the payload grows from $4$ bits to $11$ - nearly three times ($11/4 = 2.75$). The padded rows price the rounding. $n = 8$ spends half its word on checks ($4$ parity for $4$ data). $n = 12$ spends $4$ for $8$. And $n = 4$ is the list\u2019s worst bargain: three check bits guarding one data bit.' },
  { kind: 'para', text: 'Section 8\u2019s reliability arithmetic is the same ledger, written in probability. It is worth restating as what each check bit buys. At BER $p = 10^{-3}$, an unguarded 7-bit word fails with probability $0.006979$ - about one word in 143. Under Hamming(7,4), the safe class $P(\\le 1\\ \\text{wrong}) = 0.999979$ is repaired outright. Only the residual $2.093 \\times 10^{-5}$ slips through. That is roughly $333\\times$ fewer wrong words, bought with three check bits per seven. That exchange rate - structure traded against failure probability at a computable price - is the idea\u2019s passport. The fold is cheap. The geometry is principled. And the bill can be calculated before the first bit is sent.' },
  { kind: 'para', text: 'One more decoding pass earns its space. It exercises a flip class Illustration 2 never touched: a position watched by all three circles at once. Position 7 sits under covers 1, 2, and 4 - its index $111_2$ shares a 1 with every parity position. So a flip there breaks every check at the same moment, and the syndrome should come out all ones. The walkthrough below flips the last bit of the pinned codeword for data $1011$, and lets the law name the damage.' },
  { kind: 'example', title: 'Illustration 3. Walk a second pinned codeword through the syndrome with every circle broken.', steps: [
    'Take the pinned codeword $0110011$ (data $1011$, $= 51$). Let noise flip position 7, the bit under all three covers. The received word reads $0110010$.',
    'So, recompute the circles: $s_1 = 0 \\oplus 1 \\oplus 0 \\oplus 0 = 1$; $s_2 = 1 \\oplus 1 \\oplus 1 \\oplus 0 = 1$; $s_4 = 0 \\oplus 0 \\oplus 1 \\oplus 0 = 1$ (covers 1,3,5,7; 2,3,6,7; 4,5,6,7).',
    'Now, the read-off is $4s_4 + 2s_2 + s_1 = 111_2 = 7$. Every circle broke at once, yet the syndrome still names the one flipped position, as the law promises.',
    'Check the address: flipping position 7 restores $0110011$, the pinned codeword, all three circles even again.',
    'Hence the delivered data, read at positions 3, 5, 6, 7, is $1011$ - three XORs and one flip, no matter how many circles an error breaks.',
  ], answer: 'syndrome $111_2 = 7$; corrected $0110011$; data $1011$ ($= 51$)' },
  { kind: 'para', text: 'From here the idea leaves the chapter on two shelves, each keeping the ledger habits above. The **storage** shelf - Computer Organization - upgrades the guard to SEC-DED. Real ECC memory protects wide words with distance-4 check bits: single flips are repaired invisibly and doubles are flagged, exactly the $d = 4$ grade the ladder named. Plain parity stays the cheapest guard underneath - the one-fold check of this seat, applied to the character codes seat 1.6 catalogues: $\u2019C\u2019 = 1000011$ holds three ones, so its even-parity eighth bit is $1$. The **networks** shelf changes the trade instead. A link can afford to retransmit, so detection beats correction on overhead. The scheme of choice is the **CRC** (Cyclic Redundancy Check) - the next rung past parity on the detection ladder, the same job done with a stronger fold. Its arithmetic belongs to the Networks book. What this seat supplies is the vocabulary it will spend: codewords, minimum distance, and a priced residual.' },
]
export const lesson15: Lesson = {
  id: 'dld-error-detection-and-correction',
  number: '1.5',
  title: 'Error Detection and Correction: Parity, Hamming',
  concepts: ['parity even and odd', 'XOR as the parity computer', 'Hamming distance', 'the d >= t+1 and d >= 2t+1 laws', 'Hamming(7,4) construction', 'syndrome decoding', 'sphere-packing bound', 'reliability arithmetic'],
  objectives: ['compute even and odd parity for any byte', 'state and apply the two distance laws', 'build and decode Hamming(7,4) by the syndrome', 'price a code with the sphere-packing table'],
  prerequisites: ['dld-why-two-levels', 'dld-complements-and-signed-representation'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-csapp-ch2', 'cs-dld-gate-s2'],
  blocks: [...blocks15a, ...blocks15b, ...blocks15c],
}
