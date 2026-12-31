

// part-dld17-a.ts — CS RUN 17 swarm, seat 1.7 chunk-a (agent DLD17).
// Sections 1-2 of lesson 1.7 'Digital Electronics: Analog and Digital Circuits':
// 'From Bits to Voltages' and 'The Logic Family Datasheet' (first third).
// Also holds the three BODY figure builders of the lesson, self-contained:
//   cf17VoltageLandscapeSvg() — used in THIS stretch (section 2);
//   cf17TruthTableSvg() and cf17ClockChainSvg() — referenced BY NAME in
//   part-dld17-b.ts (sections 3-4); deliberately not redefined there.
// Every number is pinned in pins-dld1.txt (SEAT 1.7) or one honest step from it.
// NM_H for TTL prints as 0.4 V: the engine's 16th-decimal residue on 2.4 - 2.0
// is floating-point dust (seat 1.4) and is never printed in prose.

/* ================================================================ */
/* FIGURE 1 — the voltage landscape: TTL and CMOS guaranteed bands  */
/* on one 0-5 V axis. TTL: VIL 0.8, VIH 2.0, VOL 0.4, VOH 2.4.      */
/* CMOS CD4000 (10%-rails): VIL 1.5, VIH 3.5, VOL 0.05, VOH 4.95.   */
/* Noise margins drawn as the vertical gap guarantee-to-requirement. */
/* ================================================================ */
function cf17VoltageLandscapeSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const ok = '#059669'
  const bad = '#dc2626'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const Y0 = 356          // y of 0 V
  const PXV = 62          // pixels per volt
  const y = (v: number) => Y0 - PXV * v
  const TW = 150          // track width
  const s: string[] = []
  s.push(`<svg viewBox="0 0 660 400" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="The voltage landscape: TTL and CMOS guaranteed voltage bands on one 0 to 5 volt axis. TTL 74xx: input reads LOW at or below 0.8 volts, HIGH at or above 2.0 volts; output LOW never exceeds 0.4 volts, output HIGH never falls below 2.4 volts; noise margins 0.4 volts low and 0.4 volts high. CMOS CD4000: input LOW at or below 1.5 volts, HIGH at or above 3.5 volts; output LOW never exceeds 0.05 volts, output HIGH never falls below 4.95 volts; noise margins 1.45 volts low and 1.45 volts high. Solid lines are output guarantees, dashed lines are input requirements, and the accent arrows mark each noise margin.">`)

  /* light horizontal gridlines at each volt, behind the tracks */
  for (let v = 0; v <= 5; v++) {
    s.push(`<line x1="90" y1="${y(v)}" x2="630" y2="${y(v)}" stroke="${muted}" stroke-opacity="0.12" stroke-width="1"/>`)
  }

  /* shared vertical 0-5 V axis */
  s.push(`<line x1="90" y1="${y(5)}" x2="90" y2="${y(0)}" stroke="${muted}" stroke-width="1.5"/>`)
  for (let v = 0; v <= 5; v++) {
    s.push(`<line x1="84" y1="${y(v)}" x2="90" y2="${y(v)}" stroke="${muted}" stroke-width="1"/>`)
    s.push(`<text x="80" y="${y(v) + 4}" font-size="12" fill="${muted}" text-anchor="end">${v}</text>`)
  }
  s.push(`<text x="85" y="374" font-size="12" fill="${muted}" text-anchor="middle">volts (V)</text>`)

  /* title + track titles */
  s.push(`<text x="330" y="20" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">The voltage landscape: both families on one 0&#8211;5 V axis</text>`)
  s.push(`<text x="195" y="38" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">TTL 74xx</text>`)
  s.push(`<text x="475" y="38" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">CMOS CD4000</text>`)

  /* one track per family: zones, boundary lines, labels, NM arrows */
  const track = (
    tx: number,
    vil: number, vih: number, vol: number, voh: number,
    nmLoLabel: string, nmHiLabel: string,
    hiZone: string, loZone: string
  ) => {
    s.push(`<rect x="${tx}" y="${y(vih)}" width="${TW}" height="${y(vil) - y(vih)}" fill="${muted}" fill-opacity="0.10"/>`)
    s.push(`<rect x="${tx}" y="${y(5)}" width="${TW}" height="${y(vih) - y(5)}" fill="${ok}" fill-opacity="0.12"/>`)
    s.push(`<rect x="${tx}" y="${y(vil)}" width="${TW}" height="${y(0) - y(vil)}" fill="${bad}" fill-opacity="0.12"/>`)
    s.push(`<rect x="${tx}" y="${y(5)}" width="${TW}" height="${y(0) - y(5)}" fill="none" stroke="${ink}" stroke-opacity="0.15"/>`)
    /* dashed input requirements, solid output guarantees */
    s.push(`<line x1="${tx}" y1="${y(vil)}" x2="${tx + TW}" y2="${y(vil)}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 3"/>`)
    s.push(`<line x1="${tx}" y1="${y(vih)}" x2="${tx + TW}" y2="${y(vih)}" stroke="${muted}" stroke-width="1.2" stroke-dasharray="5 3"/>`)
    s.push(`<line x1="${tx}" y1="${y(vol)}" x2="${tx + TW}" y2="${y(vol)}" stroke="${bad}" stroke-width="2"/>`)
    s.push(`<line x1="${tx}" y1="${y(voh)}" x2="${tx + TW}" y2="${y(voh)}" stroke="${ok}" stroke-width="2"/>`)
    /* in-zone captions */
    s.push(`<text x="${tx + TW / 2}" y="${(y(vih) + y(5)) / 2 + 24}" font-size="12" fill="${muted}" text-anchor="middle">${hiZone}</text>`)
    s.push(`<text x="${tx + TW / 2}" y="${y(0) - 9}" font-size="12" fill="${muted}" text-anchor="middle">${loZone}</text>`)
    s.push(`<text x="${tx + TW / 2}" y="${(y(vil) + y(vih)) / 2 + 4}" font-size="12" fill="${muted}" text-anchor="middle">no guarantee</text>`)
    /* noise-margin double arrows between guarantee and requirement */
    const vArrow = (ax: number, yTop: number, yBot: number) => {
      s.push(`<line x1="${ax}" y1="${yTop + 3}" x2="${ax}" y2="${yBot - 3}" stroke="${accent}" stroke-width="1.5"/>`)
      s.push(`<polygon points="${ax},${yTop} ${ax - 3.5},${yTop + 5} ${ax + 3.5},${yTop + 5}" fill="${accent}"/>`)
      s.push(`<polygon points="${ax},${yBot} ${ax - 3.5},${yBot - 5} ${ax + 3.5},${yBot - 5}" fill="${accent}"/>`)
    }
    vArrow(tx + 8, y(voh) + 3, y(vih) - 3)
    s.push(`<text x="${tx + 16}" y="${(y(voh) + y(vih)) / 2 + 4}" font-size="12" fill="${accent}">${nmHiLabel}</text>`)
    vArrow(tx + 8, y(vil) + 3, y(vol) - 3)
    s.push(`<text x="${tx + 16}" y="${(y(vil) + y(vol)) / 2 + 4}" font-size="12" fill="${accent}">${nmLoLabel}</text>`)
  }

  track(120, 0.8, 2.0, 0.4, 2.4, 'NM_L 0.4 V', 'NM_H 0.4 V', 'input HIGH: 2.0–5 V', 'input LOW: 0–0.8 V')
  track(400, 1.5, 3.5, 0.05, 4.95, 'NM_L 1.45 V', 'NM_H 1.45 V', 'input HIGH: 3.5–5 V', 'input LOW: 0–1.5 V')

  /* right-hand value labels for TTL */
  s.push(`<text x="276" y="${y(2.4) + 4}" font-size="12" fill="${ok}">VOH 2.4 V</text>`)
  s.push(`<text x="276" y="${y(2.0) + 4}" font-size="12" fill="${muted}">VIH 2.0 V</text>`)
  s.push(`<text x="276" y="${y(0.8) + 4}" font-size="12" fill="${muted}">VIL 0.8 V</text>`)
  s.push(`<text x="276" y="${y(0.4) + 4}" font-size="12" fill="${bad}">VOL 0.4 V</text>`)
  /* right-hand value labels for CMOS */
  s.push(`<text x="556" y="${y(4.95) + 4}" font-size="12" fill="${ok}">VOH 4.95 V</text>`)
  s.push(`<text x="556" y="${y(3.5) + 4}" font-size="12" fill="${muted}">VIH 3.5 V</text>`)
  s.push(`<text x="556" y="${y(1.5) + 4}" font-size="12" fill="${muted}">VIL 1.5 V</text>`)
  s.push(`<text x="556" y="${y(0.05) + 4}" font-size="12" fill="${bad}">VOL 0.05 V</text>`)

  /* legend */
  s.push(`<rect x="130" y="373" width="12" height="12" fill="${bad}" fill-opacity="0.12" stroke="${bad}" stroke-opacity="0.5"/>`)
  s.push(`<text x="148" y="383" font-size="12" fill="${muted}">input LOW zone</text>`)
  s.push(`<rect x="255" y="373" width="12" height="12" fill="${muted}" fill-opacity="0.10" stroke="${muted}" stroke-opacity="0.5"/>`)
  s.push(`<text x="273" y="383" font-size="12" fill="${muted}">indeterminate zone</text>`)
  s.push(`<rect x="405" y="373" width="12" height="12" fill="${ok}" fill-opacity="0.12" stroke="${ok}" stroke-opacity="0.5"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="423" y="383" font-size="12" fill="${muted}">input HIGH zone</text>`)
  s.push(`<line x1="520" y1="379" x2="540" y2="379" stroke="${ok}" stroke-width="2"/>`)
  s.push(`<text x="546" y="383" font-size="12" fill="${muted}">output guarantee</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* FIGURE 2 — six gate symbols with their pinned truth-table rows   */
/* (AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001)    */
/* plus the NOT strip (1 -> 0, 0 -> 1). Inputs run 00, 01, 10, 11.  */
/* ================================================================ */
function cf17TruthTableSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 672 436" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Six two-input gates, each drawn with its symbol beside a four-row truth table, plus a NOT strip. Inputs run in the standard order 00, 01, 10, 11. AND outputs 0001; OR outputs 0111; NAND outputs 1110; NOR outputs 1000; XOR outputs 0110; XNOR outputs 1001. The NOT strip maps its single input 1 to 0 and 0 to 1.">`)
  s.push(`<text x="336" y="26" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">Six gates and a NOT &#8212; symbols with their pinned output rows</text>`)

  const gates = [
    { name: 'AND', type: 'and', bubble: false, row: '0001' },
    { name: 'OR', type: 'or', bubble: false, row: '0111' },
    { name: 'NAND', type: 'and', bubble: true, row: '1110' },
    { name: 'NOR', type: 'or', bubble: true, row: '1000' },
    { name: 'XOR', type: 'xor', bubble: false, row: '0110' },
    { name: 'XNOR', type: 'xor', bubble: true, row: '1001' },
  ]
  const cols = [16, 240, 464]
  const rows = [50, 224]

  gates.forEach((g, i) => {
    const px = cols[i % 3]
    const py = rows[Math.floor(i / 3)]
    const ym = py + 76
    const y1 = py + 54
    const y2 = py + 98
    const sy1 = ym - 11
    const sy2 = ym + 11
    /* panel card */
    s.push(`<rect x="${px}" y="${py}" width="200" height="158" rx="8" fill="none" stroke="${ink}" stroke-opacity="0.12"/>`)
    s.push(`<text x="${px + 100}" y="${py + 16}" font-size="13" fill="${ink}" text-anchor="middle" font-weight="bold">${g.name}</text>`)
    /* gate body */
    if (g.type === 'and') {
      s.push(`<path d="M ${px + 24} ${y1} L ${px + 50} ${y1} A 22 22 0 0 1 ${px + 50} ${y2} L ${px + 24} ${y2} Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
    } else {
      if (g.type === 'xor') {
        s.push(`<path d="M ${px + 18} ${y1} Q ${px + 38} ${ym} ${px + 18} ${y2}" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
      }
      s.push(`<path d="M ${px + 28} ${y1} Q ${px + 48} ${ym} ${px + 28} ${y2} Q ${px + 54} ${y2} ${px + 72} ${ym} Q ${px + 54} ${y1} ${px + 28} ${y1} Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
    }
    /* input wires + labels */
    const stubEnd = g.type === 'and' ? px + 24 : g.type === 'or' ? px + 36 : px + 26
    s.push(`<line x1="${px + 16}" y1="${sy1}" x2="${stubEnd}" y2="${sy1}" stroke="${ink}" stroke-width="1.5"/>`)
    s.push(`<line x1="${px + 16}" y1="${sy2}" x2="${stubEnd}" y2="${sy2}" stroke="${ink}" stroke-width="1.5"/>`)
    s.push(`<text x="${px + 12}" y="${sy1 + 4}" font-size="12" fill="${ink}" text-anchor="end">A</text>`)
    s.push(`<text x="${px + 12}" y="${sy2 + 4}" font-size="12" fill="${ink}" text-anchor="end">B</text>`)
    /* output wire, optional bubble, Y label */
    if (g.bubble) {
      s.push(`<circle cx="${px + 77}" cy="${ym}" r="5" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
      s.push(`<line x1="${px + 82}" y1="${ym}" x2="${px + 94}" y2="${ym}" stroke="${ink}" stroke-width="1.5"/>`)
      s.push(`<text x="${px + 100}" y="${ym + 4}" font-size="12" fill="${ink}">Y</text>`)
    } else {
      s.push(`<line x1="${px + 72}" y1="${ym}" x2="${px + 86}" y2="${ym}" stroke="${ink}" stroke-width="1.5"/>`)
      s.push(`<text x="${px + 92}" y="${ym + 4}" font-size="12" fill="${ink}">Y</text>`)
    }
    /* mini truth table: inputs 00, 01, 10, 11 -> pinned output digit */
    const tx = px + 112
    s.push(`<text x="${tx + 6}" y="${py + 42}" font-size="12" fill="${muted}" text-anchor="middle">A</text>`)
    s.push(`<text x="${tx + 26}" y="${py + 42}" font-size="12" fill="${muted}" text-anchor="middle">B</text>`)
    s.push(`<text x="${tx + 56}" y="${py + 42}" font-size="12" fill="${accent}" text-anchor="middle" font-weight="bold">Y</text>`)
    s.push(`<line x1="${tx}" y1="${py + 50}" x2="${tx + 66}" y2="${py + 50}" stroke="${muted}" stroke-opacity="0.5" stroke-width="1"/>`)
    s.push(`<line x1="${tx + 42}" y1="${py + 34}" x2="${tx + 42}" y2="${py + 130}" stroke="${muted}" stroke-opacity="0.5" stroke-width="1"/>`)
    for (let k = 0; k < 4; k++) {
      const ry = py + 66 + 18 * k
      const av = (k >> 1) & 1
      const bv = k & 1
      s.push(`<text x="${tx + 6}" y="${ry}" font-size="12" fill="${ink}" text-anchor="middle">${av}</text>`)
      s.push(`<text x="${tx + 26}" y="${ry}" font-size="12" fill="${ink}" text-anchor="middle">${bv}</text>`)
      s.push(`<text x="${tx + 56}" y="${ry}" font-size="12.5" fill="${accent}" text-anchor="middle" font-weight="bold">${g.row[k]}</text>`)
    }
    s.push(`<text x="${px + 100}" y="${py + 146}" font-size="12" text-anchor="middle"><tspan fill="${muted}">output row </tspan><tspan fill="${accent}" font-weight="bold">${g.row}</tspan></text>`)
  })

  /* NOT strip */
  s.push(`<rect x="16" y="398" width="648" height="30" rx="8" fill="${accent}" fill-opacity="0.05" stroke="${ink}" stroke-opacity="0.12"/>`)
  s.push(`<text x="26" y="418" font-size="13" fill="${ink}" font-weight="bold">NOT</text>`)
  s.push(`<text x="66" y="417" font-size="12" fill="${ink}" text-anchor="middle">A</text>`)
  s.push(`<line x1="72" y1="413" x2="88" y2="413" stroke="${ink}" stroke-width="1.5"/>`)
  s.push(`<path d="M 88 403 L 88 423 L 110 413 Z" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<circle cx="115" cy="413" r="4.5" fill="none" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<line x1="119.5" y1="413" x2="132" y2="413" stroke="${ink}" stroke-width="1.5"/>`)
  s.push(`<text x="136" y="417" font-size="12" fill="${ink}">Y</text>`)
  s.push(`<text x="156" y="417" font-size="12.5" fill="${ink}">1 &#8594; 0, 0 &#8594; 1</text>`)
  s.push(`<text x="652" y="417" font-size="12" fill="${muted}" text-anchor="end">the third elementary operation &#8212; one input, one output</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* FIGURE 3 — timing: a 1 MHz clock (period 1 us = 1000 ns) on top, */
/* and a 12-gate chain at 8 ns/gate below, its cumulative-delay     */
/* staircase ending at 96 ns.                                       */
/* ================================================================ */
function cf17ClockChainSvg(): string {
  const ink = '#1e293b'
  const muted = '#64748b'
  const accent = '#2563eb'
  const accent2 = '#7c3aed'
  const F = 'ui-sans-serif, system-ui, sans-serif'
  const s: string[] = []
  s.push(`<svg viewBox="0 0 660 420" xmlns="http://www.w3.org/2000/svg" font-family="${F}" role="img" aria-label="Top: a 1 MHz clock waveform, high and low levels alternating with period T of 1 microsecond, that is 1000 nanoseconds. Bottom: a chain of 12 gates, each adding 8 nanoseconds of propagation delay, with a cumulative-delay staircase rising one 8-nanosecond step per gate to 96 nanoseconds after the twelfth gate. One 1 microsecond period budgets 1000 divided by 8, which is 125 gate delays; the 12-gate path spends 96 nanoseconds of that budget.">`)

  /* title */
  s.push(`<text x="330" y="22" font-size="14" fill="${ink}" text-anchor="middle" font-weight="bold">One clock, one chain: 1 MHz sets the beat; 12 gates &#215; 8 ns = 96 ns</text>`)

  /* --- top panel: the 1 MHz clock --- */
  s.push(`<text x="80" y="56" font-size="12.5" fill="${ink}" font-weight="bold">clock waveform @ 1 MHz</text>`)
  for (const gx of [217.5, 355, 492.5]) {
    s.push(`<line x1="${gx}" y1="64" x2="${gx}" y2="108" stroke="${muted}" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 3"/>`)
  }
  s.push(`<path d="M 80 72 H 217.5 V 102 H 355 V 72 H 492.5 V 102 H 630" fill="none" stroke="${accent}" stroke-width="2"/>`)
  s.push(`<text x="76" y="76" font-size="12" fill="${muted}" text-anchor="end">HIGH</text>`)
  s.push(`<text x="76" y="106" font-size="12" fill="${muted}" text-anchor="end">LOW</text>`)
  /* period brace with double arrowheads */
  s.push(`<line x1="80" y1="116" x2="355" y2="116" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="80,116 85,112.5 85,119.5" fill="${accent}"/>`)
  s.push(`<polygon points="355,116 350,112.5 350,119.5" fill="${accent}"/>`)
  s.push(`<text x="217.5" y="132" font-size="12.5" fill="${accent}" text-anchor="middle">T = 1 &#181;s = 1000 ns</text>`)
  s.push(`<text x="80" y="150" font-size="12" fill="${muted}" text-anchor="middle">0 ns</text>`)
  s.push(`<text x="355" y="150" font-size="12" fill="${muted}" text-anchor="middle">1000 ns</text>`)
  s.push(`<text x="630" y="150" font-size="12" fill="${muted}" text-anchor="middle">2000 ns</text>`)

  /* --- bottom panel: the 12-gate chain --- */
  s.push(`<text x="80" y="176" font-size="12.5" fill="${ink}" font-weight="bold">a 12-gate chain &#8212; each gate adds 8 ns of propagation delay</text>`)
  for (let i = 0; i < 12; i++) {
    const bx = 80 + 41 * i
    s.push(`<rect x="${bx}" y="184" width="30" height="30" rx="3" fill="${accent}" fill-opacity="0.10" stroke="${accent}" stroke-width="1.2"/>`)
    if (i < 11) s.push(`<line x1="${bx + 30}" y1="199" x2="${bx + 41}" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  }
  s.push(`<line x1="64" y1="199" x2="80" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="80,199 75,196.5 75,201.5" fill="${accent}"/>`)
  s.push(`<text x="60" y="203" font-size="12" fill="${muted}" text-anchor="end">in</text>`)
  s.push(`<line x1="561" y1="199" x2="575" y2="199" stroke="${accent}" stroke-width="1.5"/>`)
  s.push(`<polygon points="575,199 570,196.5 570,201.5" fill="${accent}"/>`)
  s.push(`<text x="579" y="203" font-size="12" fill="${muted}">out</text>`)

  /* cumulative-delay staircase: 12 steps of 8 ns, x = 80 + 5.125*t, y = 330 - 0.7292*d */
  let d = `M 80 330`
  for (let i = 1; i <= 12; i++) {
    const xs = 80 + 41 * i
    const ys = 330 - (8 * i / 96) * 70
    d += ` H ${xs} V ${ys.toFixed(2)}`
  }
  s.push(`<path d="${d}" fill="none" stroke="${accent2}" stroke-width="2"/>`)
  s.push(`<circle cx="572" cy="260" r="3" fill="${accent2}"/>`)
  s.push(`<line x1="572" y1="260" x2="628" y2="260" stroke="${accent2}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 3"/>`)
  s.push(`<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="628" y="254" font-size="12.5" fill="${accent2}" text-anchor="end" font-weight="bold">96 ns after 12 gates</text>`)

  /* delay axis */
  s.push(`<line x1="80" y1="330" x2="630" y2="330" stroke="${muted}" stroke-width="1.5"/>`)
  for (const t of [0, 24, 48, 72, 96]) {
    const ax = 80 + (t / 96) * 492
    s.push(`<line x1="${ax}" y1="330" x2="${ax}" y2="335" stroke="${muted}" stroke-width="1"/>`)
    s.push(`<text x="${ax}" y="349" font-size="12" fill="${muted}" text-anchor="middle">${t === 96 ? '96 ns' : t}</text>`)
  }
  s.push(`<text x="355" y="367" font-size="12" fill="${muted}" text-anchor="middle">cumulative delay along the chain (ns)</text>`)
  s.push(`<text x="330" y="400" font-size="12" fill="${muted}" text-anchor="middle">One 1 &#181;s period budgets 1000 ns &#247; 8 ns = 125 gate delays; the 12-gate path spends 96 ns of them.</text>`)
  s.push('</svg>')
  return s.join('')
}

/* ================================================================ */
/* BLOCKS — spec sections 1-2 (first third of the lesson)           */
/* ================================================================ */
function cf17NoiseMarginSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const p: string[] = []
  const panels = [
    { x: 30, name: 'TTL 74xx', voh: 2.4, vih: 2.0, vil: 0.8, vol: 0.4, nmh: '0.4 V', nml: '0.4 V' },
    { x: 292, name: 'CMOS CD4000', voh: 4.95, vih: 3.5, vil: 1.5, vol: 0.05, nmh: '1.45 V', nml: '1.45 V' },
  ]
  const yv = (v: number) => 56 + (5 - v) * 30
  for (const pan of panels) {
    p.push('<text x="' + (pan.x + 100) + '" y="40" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" text-anchor="middle" font-weight="600">' + pan.name + '</text>')
    p.push('<line x1="' + pan.x + '" y1="' + yv(5) + '" x2="' + (pan.x + 200) + '" y2="' + yv(5) + '" stroke="' + muted + '" stroke-width="0.8"/>')
    p.push('<line x1="' + pan.x + '" y1="' + yv(0) + '" x2="' + (pan.x + 200) + '" y2="' + yv(0) + '" stroke="' + muted + '" stroke-width="1"/>')
    p.push('<text x="' + (pan.x + 206) + '" y="' + (yv(5) + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '">5 V</text>')
    p.push('<text x="' + (pan.x + 206) + '" y="' + (yv(0) + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" fill="' + muted + '">0</text>')
    const lv = [
      { v: pan.voh, c: accent, t: 'VOHmin ' + pan.voh },
      { v: pan.vih, c: ink, t: 'VIHmin ' + pan.vih },
      { v: pan.vil, c: ink, t: 'VILmax ' + pan.vil },
      { v: pan.vol, c: accent, t: 'VOLmax ' + pan.vol },
    ]
    for (const l of lv) {
      p.push('<line x1="' + pan.x + '" y1="' + yv(l.v) + '" x2="' + (pan.x + 200) + '" y2="' + yv(l.v) + '" stroke="' + l.c + '" stroke-width="1.4"/>')
      const rightSide = l.c === ink
      p.push('<text x="' + (rightSide ? pan.x + 200 : pan.x) + '" y="' + (yv(l.v) - 5) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '"' + (rightSide ? ' text-anchor="end"' : '') + '>' + l.t + '</text>')
    }
    p.push('<line x1="' + (pan.x + 212) + '" y1="' + yv(pan.voh) + '" x2="' + (pan.x + 212) + '" y2="' + yv(pan.vih) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.voh) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.voh) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vih) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vih) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<text x="' + (pan.x + 224) + '" y="' + ((yv(pan.voh) + yv(pan.vih)) / 2 + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" font-weight="600">' + pan.nmh + '</text>')
    p.push('<line x1="' + (pan.x + 212) + '" y1="' + yv(pan.vil) + '" x2="' + (pan.x + 212) + '" y2="' + yv(pan.vol) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vil) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vil) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<line x1="' + (pan.x + 207) + '" y1="' + yv(pan.vol) + '" x2="' + (pan.x + 217) + '" y2="' + yv(pan.vol) + '" stroke="' + success + '" stroke-width="1.6"/>')
    p.push('<text x="' + (pan.x + 224) + '" y="' + ((yv(pan.vil) + yv(pan.vol)) / 2 + 4) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" font-weight="600">' + pan.nml + '</text>')
  }
  p.push('<text x="30" y="238" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">each margin: a driver&#39;s guaranteed output minus the load&#39;s required input,</text>')
  p.push('<text x="30" y="258" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '">NM_H = VOHmin - VIHmin and NM_L = VILmax - VOLmax, priced on the same 0-5 V scale</text>')
  return '<svg viewBox="0 0 600 280" role="img" aria-label="Two noise-margin panels: TTL at 2.4 2.0 0.8 and 0.4 volts giving 0.4 volt margins, CMOS at 4.95 3.5 1.5 and 0.05 volts giving 1.45 volt margins">' + p.join('') + '</svg>'
}

function cf17CounterWrapSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', success = '#059669'
  const p: string[] = []
  const x0 = 46, x1 = 490, y = 96
  p.push('<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + muted + '" stroke-width="1.4"/>')
  const ticks = [
    { v: 0, t: '0' },
    { v: 16384, t: '16,384' },
    { v: 32768, t: '32,768 = 2¹⁵' },
    { v: 49152, t: '49,152' },
    { v: 65536, t: '65,536 = 2¹⁶' },
  ]
  for (const tick of ticks) {
    const x = x0 + (tick.v / 65536) * (x1 - x0)
    p.push('<line x1="' + x + '" y1="' + (y - 7) + '" x2="' + x + '" y2="' + (y + 7) + '" stroke="' + ink + '" stroke-width="1.3"/>')
    p.push('<text x="' + x + '" y="' + (y - 14) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + ink + '" text-anchor="middle">' + tick.t + '</text>')
  }
  p.push('<path d="M ' + (x1 - 4) + ' ' + (y + 16) + ' C ' + (x1 - 60) + ' ' + (y + 52) + ', ' + (x0 + 60) + ' ' + (y + 52) + ', ' + (x0 + 4) + ' ' + (y + 16) + '" fill="none" stroke="' + accent + '" stroke-width="1.4"/>')
  p.push('<path d="M ' + (x0 + 4) + ' ' + (y + 16) + ' l 10 2 l -6 8 z" fill="' + accent + '"/>')
  p.push('<text x="' + ((x0 + x1) / 2) + '" y="' + (y + 72) + '" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + accent + '" text-anchor="middle">on the 65,536th tick the count rolls back to 0 &#8212; the wrap</text>')
  p.push('<text x="46" y="200" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '">fed at 1 MHz, one tick costs 1 us:</text>')
  p.push('<text x="46" y="222" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" fill="' + ink + '" font-weight="600">65,536 counts x 1 us = 65,536 us = 0.065536 s = 65.536 ms per sweep</text>')
  p.push('<text x="46" y="248" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">the same 2¹⁶ census seat 1.1 priced as 65,536 &#8212; now wearing a clock</text>')
  return '<svg viewBox="0 0 540 270" role="img" aria-label="The 2 to the 16 counter wrap timeline: 65536 counts of one microsecond each sweep 65.536 milliseconds before rolling over to zero">' + p.join('') + '</svg>'
}

function cf17InterfaceSvg(): string {
  const ink = '#1e293b', muted = '#64748b', accent = '#2563eb', danger = '#dc2626', success = '#059669'
  const p: string[] = []
  p.push('<rect x="24" y="40" width="150" height="66" rx="6" fill="' + accent + '" opacity="0.10"/>')
  p.push('<text x="99" y="66" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">TTL driver</text>')
  p.push('<text x="99" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">VOL 0.4 / VOH 2.4</text>')
  p.push('<rect x="360" y="40" width="150" height="66" rx="6" fill="' + accent + '" opacity="0.10"/>')
  p.push('<text x="435" y="66" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">CMOS load</text>')
  p.push('<text x="435" y="86" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">VIL 1.5 / VIH 3.5</text>')
  p.push('<line x1="174" y1="62" x2="360" y2="62" stroke="' + success + '" stroke-width="1.6"/>')
  p.push('<text x="267" y="52" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '" text-anchor="middle" font-weight="600">LOW: 0.4 &lt; 1.5 &#8212; passes</text>')
  p.push('<text x="267" y="76" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10.5" fill="' + muted + '" text-anchor="middle">margin 1.5 - 0.4 = 1.1 V</text>')
  p.push('<line x1="174" y1="94" x2="360" y2="94" stroke="' + danger + '" stroke-width="1.6" stroke-dasharray="6 4"/>')
  p.push('<text x="267" y="106" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + danger + '" text-anchor="middle" font-weight="600">HIGH: 2.4 &lt; 3.5 &#8212; fails by 1.1 V</text>')
  p.push('<rect x="30" y="140" width="140" height="58" rx="6" fill="' + success + '" opacity="0.10"/>')
  p.push('<text x="100" y="163" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + ink + '" text-anchor="middle">the fix: pull-up</text>')
  p.push('<text x="100" y="182" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + muted + '" text-anchor="middle">resistor to +5 V</text>')
  p.push('<line x1="170" y1="169" x2="240" y2="169" stroke="' + accent + '" stroke-width="1.6"/>')
  p.push('<rect x="240" y="160" width="14" height="18" fill="none" stroke="' + ink + '" stroke-width="1.6"/>')
  p.push('<line x1="254" y1="169" x2="286" y2="169" stroke="' + accent + '" stroke-width="1.6"/>')
  p.push('<line x1="286" y1="169" x2="286" y2="128" stroke="' + ink + '" stroke-width="1.6"/>')
  p.push('<text x="292" y="124" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + ink + '">+5 V</text>')
  p.push('<text x="330" y="173" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">the resistor lifts the high level toward 5 V</text>')
  p.push('<text x="330" y="191" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="' + success + '">clearing the 3.5 V threshold</text>')
  p.push('<text x="24" y="232" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">the reverse trip (CMOS driving TTL) passes on margins but pays in sourcing current,</text>')
  p.push('<text x="24" y="252" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + muted + '">which caps the fan-out below the datasheet&#39;s 50 &#8212; mixed-family design is priced design</text>')
  return '<svg viewBox="0 0 540 270" role="img" aria-label="TTL to CMOS interfacing: the low level passes with a 1.1 volt margin, the high level fails by 1.1 volts, and a pull-up resistor to plus 5 volts repairs it">' + p.join('') + '</svg>'
}

export const blocks17a: Block[] = [
  /* ---------------- 1. From Bits to Voltages ---------------- */
  { kind: 'heading', text: 'From Bits to Voltages' },
  { kind: 'para', text: 'Lesson 1.1 made a promise, and it priced the promise too. Use only two levels instead of ten, it said, and noise stops being scary. Here is the picture. A lamp that is either fully on or fully off is easy to read. A dimmer lamp with ten shades is easy to misread. On a 5 V swing the two levels sit 2.500 V apart; ten crowded levels would sit only 0.500 V apart — a 5:1 margin ratio. With noise of roughly 0.3 V, a boundary is misread about $3.091 \\times 10^{-5}$ of the time. The crowded ten-level scheme misreads about $4.047 \\times 10^{-1}$ of the time. That makes two levels roughly 13,092 times safer at every boundary. But a promise priced on paper is not yet a machine. Something has to make those two voltages, hold them under load, and keep them safe through a hot, noisy afternoon. This lesson opens the case and shows the machinery: the transistor that draws the two levels, the datasheet that guarantees them, the gates that combine them, and the clock that paces them.' },
  { kind: 'para', text: 'The maker of the two levels is the **transistor** — a tiny part with three legs, in which a small signal on one leg decides whether electricity can flow between the other two. Think of a faucet: your small hand on the handle decides whether a lot of water flows or not. The small handle is the *gate* of a field-effect transistor, or the *base* of a bipolar one — regrettably, a different "gate" from the logic gates arriving in the next section. Used flat-out, the transistor is not an amplifier but a **switch**: one state conducts, the other blocks. Now wire the switch against a resistor across the supply, and the two states become two voltages. Put the transistor between the output node and the +5 V rail, with a resistor pulling the node toward ground. Switch OFF, and the node rests near 0 V. Switch ON, and the node is pulled up toward 5 V. Two levels, delivered — not the ideal 0 and 5 of lesson 1.1\u2019s arithmetic, but voltages close enough to the rails that the *distance from the extremes* can be budgeted, guaranteed, and trusted.' },
  { kind: 'para', text: 'That recipe — which transistor technology, which circuit arrangement, which supply voltage — is a design decision, and whole industries have standardized around the main choices, like clubs that share one rulebook. A **logic family** is a named recipe: a transistor technology, a supply voltage, and a set of guaranteed voltage bands shared by every chip built to that recipe. Chips of one family can be wired together without surprises, because they made the same promises. The two families this lesson follows are **TTL** (Transistor-Transistor Logic), built from bipolar transistors and sold as the 74xx series, and **CMOS** (Complementary Metal-Oxide-Semiconductor), built from field-effect transistors in complementary pairs and sold as the CD4000 series and its faster descendants. Both speak the same two-level language of lesson 1.1. They differ only in where exactly they draw the lines. And the lines are written down in a document every engineer must learn to read: the datasheet.' },
  { kind: 'callout', tone: 'definition', title: 'Logic family', text: 'A **logic family** is a standardized recipe for building digital circuits — a transistor technology, a supply voltage, and a published set of guaranteed input and output voltage bands. In five-year-old words: a logic family is a club with one rulebook. Every chip in the club keeps the same promises, so club members play nicely together — chips of one family interconnect cleanly because they made the same promises. Mixing families is allowed, but it requires checking the promises of one club against the other, which is exactly the business of the datasheet numbers below.' },

  /* ---------------- 2. The Logic Family Datasheet ---------------- */
  { kind: 'heading', text: 'The Logic Family Datasheet' },
  { kind: 'para', text: 'A **datasheet** is the manufacturer\u2019s contract — a promise page written for the worst day, not the best day. For connecting gates, the whole contract compresses to four numbers, two per side. On the input side: $\\text{VIL}_{\\max}$, the largest input voltage the gate is still guaranteed to read as LOW — anything at or below it is a legal 0. And $\\text{VIH}_{\\min}$, the smallest input voltage the gate is still guaranteed to read as HIGH — anything at or above it is a legal 1. Between the two sits an **indeterminate band** the gate refuses to interpret. It is precisely the region a legal signal must never enter. On the output side: $\\text{VOL}_{\\max}$, the highest voltage the gate can produce while carrying a 0. And $\\text{VOH}_{\\min}$, the lowest voltage it can produce while carrying a 1. All four are worst-case guarantees — promised across the family\u2019s rated supply and temperature range, not merely in a friendly lab.' },
  { kind: 'para', text: 'The guarantees become a safety cushion by subtraction. The driver\u2019s worst output for a level, minus the receiver\u2019s strictest requirement for that same level, is the **noise margin**: the extra voltage an unwanted push can add to a wire before a legal level could be misread. Think of parking your bike with room to spare: even if a friend bumps it, it stays standing. There is one margin per level, and both are pinned for TTL\u2019s 5 V datasheet-typical case. Low side: the receiver accepts anything up to $\\text{VIL}_{\\max} = 0.8$ V and the driver\u2019s worst low is $\\text{VOL}_{\\max} = 0.4$ V, so $\\text{NM}_L = 0.8 - 0.4 = 0.4$ V. High side: the driver guarantees at least $\\text{VOH}_{\\min} = 2.4$ V while the receiver demands $\\text{VIH}_{\\min} = 2.0$ V, so $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V. Both subtractions are decimal-clean on paper; computed on binary floating-point hardware they can leave a speck of residue in the sixteenth decimal place — lesson 1.4\u2019s shadow reaching into electronics — and the printed datasheet answer sweeps it to 0.4 V.' },
  { kind: 'equation', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max} \\qquad\\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'Per level: the gap between the driver\u2019s worst delivery and the receiver\u2019s strictest demand. Both margins must be positive, or two chips cannot talk.' },
  { kind: 'para', text: 'CMOS plays the same game with different numbers. For the CD4000 family at a 5 V supply — the datasheet\u2019s *10%-rails* specification — the output guarantees are $\\text{VOL}_{\\max} = 0.05$ V and $\\text{VOH}_{\\min} = 4.95$ V. That is within a twentieth of a volt of perfect 0 and perfect 5. The input thresholds sit at 30% and 70% of the supply: $\\text{VIL}_{\\max} = 1.5$ V and $\\text{VIH}_{\\min} = 3.5$ V. Subtract in exactly the same way, and you get $\\text{NM}_L = 1.5 - 0.05 = 1.45$ V and $\\text{NM}_H = 4.95 - 3.5 = 1.45$ V — roughly 3.6 times TTL\u2019s 0.4 V on both levels. Notice why. CMOS\u2019s output guarantee nearly touches the rails, and its input thresholds are pushed far apart. So the forbidden band is flanked by wide, well-defended territories on both sides. And because those thresholds are *fractions of the supply*, they slide proportionally when the rail changes — a flexibility TTL\u2019s fixed bipolar thresholds do not have.' },
  { kind: 'figure', caption: 'The voltage landscape: both families on one 0–5 V axis. For each family, solid lines mark the output guarantees ($\\text{VOL}_{\\max}$, $\\text{VOH}_{\\min}$) and dashed lines the input requirements ($\\text{VIL}_{\\max}$, $\\text{VIH}_{\\min}$). The accent arrow between a guarantee and its requirement is the noise margin — 0.4 V at both levels for TTL, 1.45 V for CMOS. Look how much wider CMOS\u2019s two arrows are.', svg: cf17VoltageLandscapeSvg() },
  { kind: 'table', caption: 'The datasheet contract at a 5 V supply, datasheet-typical. Each margin row is the plain subtraction of the two rows above it.', head: ['guarantee', 'TTL 74xx', 'CMOS CD4000'], rows: [
    ['$\\text{VIL}_{\\max}$ — input reads LOW at or below', '0.8 V', '1.5 V'],
    ['$\\text{VIH}_{\\min}$ — input reads HIGH at or above', '2.0 V', '3.5 V'],
    ['$\\text{VOL}_{\\max}$ — worst output LOW', '0.4 V', '0.05 V'],
    ['$\\text{VOH}_{\\min}$ — worst output HIGH', '2.4 V', '4.95 V'],
    ['$\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}$', '0.4 V', '1.45 V'],
    ['$\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$', '0.4 V', '1.45 V'],
  ] },
  { kind: 'terms', items: [
    { term: 'VIL(max)', def: 'The largest input voltage a gate is guaranteed to read as LOW. TTL: 0.8 V; CD4000: 1.5 V.' },
    { term: 'VIH(min)', def: 'The smallest input voltage a gate is guaranteed to read as HIGH. TTL: 2.0 V; CD4000: 3.5 V.' },
    { term: 'VOL(max)', def: 'The highest voltage a driver can produce while carrying a legal LOW. TTL: 0.4 V; CD4000: 0.05 V.' },
    { term: 'VOH(min)', def: 'The lowest voltage a driver can produce while carrying a legal HIGH. TTL: 2.4 V; CD4000: 4.95 V.' },
    { term: 'Noise margin (NM_L, NM_H)', def: 'The slack between a driver\'s worst-case output and the receiver\'s strictest requirement for that level: $\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}$ and $\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$. TTL: 0.4 V each; CD4000: 1.45 V each.' },
    { term: 'Indeterminate band', def: 'The gap between $\\text{VIL}_{\\max}$ and $\\text{VIH}_{\\min}$ where a gate\u2019s answer is not guaranteed; legal signals must never rest there.' },
  ] },
  { kind: 'example', title: 'Illustration 1. Price the high-level noise margin of a TTL-to-TTL link.', steps: [
    'Take the two HIGH-level promises of the TTL contract: the driver guarantees $\\text{VOH}_{\\min} = 2.4$ V, and the receiver requires $\\text{VIH}_{\\min} = 2.0$ V.',
    'So, the high-level noise margin is the driver\u2019s worst output minus the receiver\u2019s strictest input: $\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$.',
    'Now, substitute the exact values: $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.',
    'Check the direction of the subtraction: the guarantee (2.4 V) beats the requirement (2.0 V), so the margin is positive. A legal TTL HIGH can wander 0.4 V off its usual value and still be read as HIGH.',
    'Hence the link tolerates up to 0.4 V of noise riding on a HIGH level. Any bigger push can shove the wire into the indeterminate band below 2.0 V, where the receiver\u2019s answer stops being guaranteed.',
  ], answer: '$\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.' },
  { kind: 'formula', name: 'Noise margins — recall cold', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}, \\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'TTL 5 V: 0.4 V and 0.4 V. CMOS CD4000 at 5 V: 1.45 V and 1.45 V.' },
  { kind: 'callout', tone: 'insight', title: 'A margin is a budget, not a decoration', text: '0.4 V sounds small until you see what it buys. Every TTL wire on a board may carry up to 0.4 V of induced noise — crosstalk from a switching neighbor, ground shimmer, supply ripple — and still deliver its bit. CMOS\u2019s 1.45 V budget is why CMOS boards shrug off places that would confuse TTL logic. But a margin spent is gone. Later in this lesson we meet a link whose driver guarantee simply fails to clear the receiver\u2019s requirement. No amount of good wishes repairs it — only a resistor can. Keep the four datasheet numbers handy. They are about to earn their keep.' },
  { kind: 'para', text: 'Two sections in, lesson 1.1\u2019s promise is now a manufactured, documented, guaranteed fact: transistors draw the two levels, and the datasheet prices the slack around them. What remains is to make the levels *mean* something. A wire carrying a legal voltage is just a wire. Connected to a gate, it becomes an argument. The next section feeds these guaranteed levels into the six small switch networks — AND, OR, NAND, NOR, XOR, XNOR — whose truth tables run every machine on your desk. Their exact output rows are worth knowing the way you know your own phone number.' },
]


// part-dld17-b.ts — CS RUN 17 swarm, seat 1.7 chunk-b (agent DLD17).
// Sections 3-5 of lesson 1.7 'Digital Electronics: Analog and Digital Circuits':
// 'Gates: the Truth Tables That Run the World', 'Timing: the Clock and
// Propagation Delay', 'Fan-Out and Power'.
// The figures cf17TruthTableSvg() and cf17ClockChainSvg() are ALREADY DEFINED
// in part-dld17-a.ts and are referenced here BY NAME only — the orchestrator
// concatenates the section files; they are deliberately NOT redefined here.

export const blocks17b: Block[] = [
  // ---------- Section 3: Gates: the Truth Tables That Run the World ----------
  { kind: 'heading', text: 'Gates: the Truth Tables That Run the World' },
  { kind: 'para', text: 'Lesson 1.1 ended with a promise: hold signals near two clean levels, and a circuit can read them back with almost no mistakes. A **gate** is where that promise is cashed. A gate is a small transistor network — a tiny doorman. One or two input wires, each resting at a legal low or high from the last section, drive one output wire to a legal low or high. That output encodes a single bit of an answer. So a gate is a switch network that computes one entry of a table on live voltages. Every circuit this shelf will ever build — the adders, registers, and ALUs waiting in the Computer Organization book — is this same small network, copied by the million. Chapter 2 makes the algebra official. Here we take the hardware\u2019s side of the contract.' },
  { kind: 'para', text: 'The **truth table** is the gate\u2019s complete recipe card. With two inputs $A$ and $B$ there are $2^2 = 4$ input combinations — lesson 1.1\u2019s census habit, now at gate size. Written in the standard order $00, 01, 10, 11$, the four output cells form a four-character row. And that row *is* the gate: two gates with the same row are the same gate, whatever their transistor insides look like. The voltage margins of the last section decide whether the machine can *read* the row reliably. The row decides what the gate *means*. So a real part is one half analog discipline and one half logic — and it needs both.' },
  { kind: 'figure', caption: 'Six gates and their exact output rows. Inputs $(A, B)$ run 00, 01, 10, 11, and each four-character string is the output row in that same order: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001. The NOT strip flips its single input: 1 -> 0, 0 -> 1. Six little rows, worth memorizing like a song.', svg: cf17TruthTableSvg() },
  { kind: 'table', caption: 'The six famous two-input gates. Columns run over inputs $AB$ in the standard order 00, 01, 10, 11; the "row" column is the output string read in that same order.', head: ['gate', '00', '01', '10', '11', 'row', 'reads as'], rows: [
    ['AND', '0', '0', '0', '1', '0001', '1 only when both inputs are 1'],
    ['OR', '0', '1', '1', '1', '0111', '1 when at least one input is 1'],
    ['NAND', '1', '1', '1', '0', '1110', 'the AND row inverted'],
    ['NOR', '1', '0', '0', '0', '1000', 'the OR row inverted'],
    ['XOR', '0', '1', '1', '0', '0110', '1 when the inputs differ'],
    ['XNOR', '1', '0', '0', '1', '1001', '1 when the inputs agree'],
  ] },
  { kind: 'para', text: 'Read the six rows as one family. AND and NAND are opposites — one outputs $0001$, the other $1110$. Likewise OR against NOR ($0111$ vs $1000$), and XOR against XNOR ($0110$ vs $1001$). Flipping every answer is the cheapest trick in hardware, so three functions plus a NOT generate all six. The NOT itself is the third elementary operation: one input, with the mapping $1 \\to 0$, $0 \\to 1$. NAND or NOR is just AND or OR followed by it. XOR — 1 exactly when its inputs *differ* — and XNOR — 1 exactly when they *agree* — are the difference and equality detectors. XOR is the natural home for the parity bit lesson 1.5 computed by hand.' },
  { kind: 'para', text: 'Why these six and not others? A two-input gate has four output cells, each freely 0 or 1, so $2^4 = 16$ two-input truth tables exist in principle. Engineers named the six above because they express the comparisons designers reach for constantly, and the other ten are quietly buildable from them. One property deserves a name now: **NAND and NOR are universal**. Any Boolean function at all — so any circuit in this book — can be built from NANDs alone, or from NORs alone. A factory that masters one inverting cell can build everything from it. One part, one spare-part bin, one process to tune. Chapter 2 shows the algebraic constructions; for now, receive it as a manufacturing promise.' },
  { kind: 'callout', tone: 'insight', title: 'Sixteen tables, six names', text: 'A two-input gate\u2019s table has $2^4 = 16$ possible output rows. Only six earned names and symbols. The rest are trivial (constants, pass-through wires), redundant (a negated input), or contrived — combinations engineers never reach for. Naming is compression: six symbols cover the comparisons that matter, and chapter 2 rebuilds the rest.' },

  // ---------- Section 4: Timing: the Clock and Propagation Delay ----------
  { kind: 'heading', text: 'Timing: the Clock and Propagation Delay' },
  { kind: 'para', text: 'A circuit built only of gates is *combinational*: its outputs are a function of its present inputs, settling a few gate delays after they change. To compute anything with state — to *remember* — the circuit needs a heartbeat: the **clock**, a signal swinging low and high at a fixed frequency $f$. Think of a drummer keeping the beat, so every dancer moves together. Frequency and period are reciprocals, $T = 1/f$, and two exact conversions anchor the discussion: a $1\\,\\text{kHz}$ clock has a period of $1\\,\\text{ms}$, and a $1\\,\\text{MHz}$ clock a period of $1\\,\\mu\\text{s}$. At every tick, registers — lesson 1.6\u2019s storage cells, now made of real transistors — snapshot the settled answer, and the machine advances one beat. Fog between ticks. Crispness at the tick.' },
  { kind: 'para', text: 'Gates, however, are not instant. Change a gate\u2019s input, and its output begins to move only after the **propagation delay** $t_{pd}$ — for the TTL-class gates this lesson prices, a datasheet-typical $8\\,\\text{ns}$. It is like passing a whisper down a line of friends: each friend needs a moment before passing it on. In a chain the delays simply add. Each gate\u2019s output is the next gate\u2019s input, and every stage holds the edge back by its own $8\\,\\text{ns}$. The longest input-to-output path is the **critical path**, and it sets the speed limit: the clock period must beat the critical path\u2019s total delay, or registers snapshot an unsettled answer. Pricing chains is not fussiness. It is how clock speeds get chosen.' },
  { kind: 'derivation', title: 'Pricing a twelve-gate chain', statement: 'A signal must cross 12 gates in a row. Each gate adds a datasheet-typical $8\\,\\text{ns}$ of propagation delay. How long does the output take to settle — and what does that allow a clock?', steps: [
    { label: 'Delays add in a chain', formula: 't_{\\text{chain}} = 12 \\times 8\\,\\text{ns}', explanation: 'Each gate\u2019s output is the next gate\u2019s input. So every stage holds the edge back by its own 8 ns.' },
    { label: 'Multiply', formula: 't_{\\text{chain}} = 96\\,\\text{ns}', explanation: 'Twelve gates at eight nanoseconds apiece. The output settles 96 ns after the input edge.' },
    { label: 'Reciprocal sanity check', formula: '10 \\times 96\\,\\text{ns} = 960\\,\\text{ns} < 1\\,\\mu\\text{s}', explanation: 'Ten settling windows just fit inside the 1 us of a 1 MHz clock. About ten settles per microsecond — and hardly faster.' },
  ], result: 'The chain costs $96\\,\\text{ns}$ per event. Any clock driving it needs a period of at least $96\\,\\text{ns}$, and ten such windows use $960\\,\\text{ns}$ of the $1\\,\\mu\\text{s}$ a $1\\,\\text{MHz}$ clock allots.' },
  { kind: 'para', text: 'Processors state their heartbeat as a frequency and let the period fall out. A machine whose basic internal beat — the **micro-cycle** — runs at $2\\,\\text{MHz}$ has, by $T = 1/f$, a micro-cycle of $500\\,\\text{ns}$. That is the time budget in which one register transfer must finish. Our twelve-gate chain costs $96\\,\\text{ns}$, so it settles comfortably inside one $500\\,\\text{ns}$ beat. A longer chain, or slower gates, would not fit. This is precisely the accounting the Computer Organization book performs for every datapath action — add, shift, move a word — with these gates as the priced parts.' },
  { kind: 'figure', caption: 'Top: the clock waveform with its period $T$ — $1\\,\\text{ms}$ at $1\\,\\text{kHz}$, $1\\,\\mu\\text{s}$ at $1\\,\\text{MHz}$. Bottom: a 12-gate chain at $8\\,\\text{ns}$ per gate. The output settles $96\\,\\text{ns}$ after the input edge — the delay budget any clock period must clear.', svg: cf17ClockChainSvg() },
  { kind: 'para', text: 'Counting beats turns digital hardware into a clockmaker. A **counter** is a register — lesson 1.6\u2019s storage idea built from these very gates — whose value advances by one on each tick. It wraps from its maximum back to zero, like a car\u2019s odometer rolling over. A $2^{16}$ counter runs $0, 1, 2, \\ldots, 65{,}535$ and then wraps to $0$: the 16-bit census lesson 1.3 pinned, $65{,}536$ states in all. Feed it pulses of known period and it becomes a stopwatch. The wrap time is the count times the period. The next Illustration runs the exact numbers.' },
  { kind: 'example', title: 'Illustration 2. Wrap time of a $2^{16}$ counter fed at 1 MHz.', steps: [
    'Take the census: $2^{16} = 65{,}536$ states — the counter holds $0$ through $65{,}535$ and returns to $0$ on the next pulse (lesson 1.3\u2019s exact 16-bit count).',
    'So, one wrap consumes $65{,}536$ input pulses, one count per clock edge.',
    'Now, price each pulse: at $f = 1\\,\\text{MHz}$ the period is $1\\,\\mu\\text{s}$ (the exact conversion), so the counter advances once per microsecond.',
    'So, the wrap time is $65{,}536 \\times 1\\,\\mu\\text{s} = 65{,}536\\,\\mu\\text{s}$.',
    'Check the unit ladder: $65{,}536\\,\\mu\\text{s} = 0.065536\\,\\text{s} = 65.536\\,\\text{ms}$ — the exact value, roughly a sixteenth of a second.',
    'Hence a $2^{16}$ counter fed at 1 MHz wraps every $0.065536\\,\\text{s} = 65.536\\,\\text{ms}$ — about fifteen wraps per second. A stopwatch built from nothing but counting.',
  ] },
  { kind: 'para', text: 'Read the result honestly. $65.536\\,\\text{ms}$ is time measured with no analog reference at all — just an exact period and integer counting, the digital idea of lesson 1.1 perfected. Every wall-clock chip, baud generator, and watchdog timer in the Computer Organization book is this block with different constants. Run the same arithmetic forward. A $2^{20}$ counter (lesson 1.1 pins $2^{20} = 1{,}048{,}576$) fed at $1\\,\\text{MHz}$ wraps every $1.048576\\,\\text{s}$ — near a second but not exactly one. Whether that near-miss matters is the kind of question this book teaches you to ask.' },

  // ---------- Section 5: Fan-Out and Power ----------
  { kind: 'heading', text: 'Fan-Out and Power' },
  { kind: 'para', text: 'The datasheet\u2019s third practical question is about load: how many other gates can one output drive? **Fan-out** is the number of same-family inputs one output can drive while still honoring its $\\text{VOL}_{\\max}$ and $\\text{VOH}_{\\min}$ guarantees. Think of one strong friend pulling wagons: there is a limit to how many fit on the rope. Datasheet-typical: a TTL 74xx output drives 10 same-family inputs; a 74HC output drives 50. The reason is current. A TTL input draws genuine bias current through its input network, so an output must feed that current for every load. Ten loads is what its output stage sustains. A CMOS input instead sits on a transistor gate, electrically a tiny capacitor that draws essentially no current once charged. So one output can recharge fifty neighbors without strain.' },
  { kind: 'table', caption: 'The family trade, datasheet-typical at 5 V. CMOS levels are the CD4000 10%-rails figures used in the noise-margin section; the fan-out figure is 74HC; both noise margins print as their exact prose values.', head: ['property', 'TTL 74xx', 'CMOS (5 V)'], rows: [
    ['$\\text{VIL}_{\\max}$', '0.8 V', '1.5 V'],
    ['$\\text{VIH}_{\\min}$', '2.0 V', '3.5 V'],
    ['$\\text{VOL}_{\\max}$', '0.4 V', '0.05 V'],
    ['$\\text{VOH}_{\\min}$', '2.4 V', '4.95 V'],
    ['noise margin low $\\text{NM}_L$', '0.4 V', '1.45 V'],
    ['noise margin high $\\text{NM}_H$', '0.4 V', '1.45 V'],
    ['fan-out, same family', '10', '50'],
    ['static power per gate', '~10 mW', '~10 nW'],
  ] },
  { kind: 'para', text: 'Read the trade table column by column. On margins, CMOS wins everywhere: noise margins of $1.45\\,\\text{V}$ against TTL\u2019s $0.4\\,\\text{V}$, and outputs that nearly touch the rails ($0.05\\,\\text{V}$ low, $4.95\\,\\text{V}$ high) against TTL\u2019s $0.4$ and $2.4$. On fan-out, 50 against 10. On static power, a factor of $10\\,\\text{mW} / 10\\,\\text{nW} = 10^6$ — one million to one, the most lopsided number in this chapter. TTL\u2019s historical virtues were speed and stiff drive current, and they were real. 74xx ruled the boards of its era while CMOS was still the slow, static-sensitive upstart. But the table shows what CMOS offered in exchange — and the next paragraph multiplies it out.' },
  { kind: 'para', text: 'The million-to-one decides everything once you multiply by gate count. Let a chip integrate a million gates — $2^{20} = 1{,}048{,}576$ is the exact nearest power of two. At TTL-style static power that is $10^6 \\times 10\\,\\text{mW} = 10{,}000\\,\\text{W}$: a space heater per chip. No package, board, or budget survives that. At CMOS-style static power the same chip idles at $10^6 \\times 10\\,\\text{nW} = 0.01\\,\\text{W} = 10\\,\\text{mW}$: warm-pocket territory. One honest footnote: switching recharges those gate capacitors every tick, so dynamic power grows with frequency — which is why gigahertz CMOS does warm up. But idle CMOS sips, and idle is where most of a system spends its life.' },
  { kind: 'para', text: 'Put the pieces together, and the family war\u2019s ending looks unavoidable. CMOS noise margins scale with the supply instead of fighting it. Its fan-out grows because its inputs draw no standing current. Its static power shrinks with every process generation, letting density climb until the old speed advantage stopped mattering. And battery devices, from watches to phones, chose the family that idles at nanowatts. Today even the "TTL-compatible" pins on a modern part are CMOS transistors wearing 1970s voltage levels as a costume. One inheritance still demands care: mixing families. A TTL high of $2.4\\,\\text{V}$ cannot legally satisfy CMOS\u2019s $\\text{VIH}_{\\min} = 3.5\\,\\text{V}$ — and that interfacing arithmetic is where the next section picks up.' },
  { kind: 'callout', tone: 'historical', title: 'The quietest million-to-one', text: 'The $10\\,\\text{mW}$-versus-$10\\,\\text{nW}$ ratio may be the most consequential number in this chapter. It — not transistor count alone — chose the technology of the decades since. The same two-level idea lesson 1.1 defended now lives in CMOS everywhere, wristwatches to datacenters, because only CMOS could afford billions of gates switched on at once. Every density victory since is downstream of that quiet division.' },
]


// part-dld17-c — seat 1.7 'Digital Electronics: Analog and Digital Circuits', LAST THIRD:
// 'Interfacing Families' + 'The Analog Shadow' + 'The Doorstep', then quiz + exercises.
// The solution-figure builders cf17NoiseMarginSvg(), cf17CounterWrapSvg() and
// cf17InterfaceSvg() are defined in part-dld17-a.ts and referenced here by name.

export const blocks17c: Block[] = [
  { kind: 'heading', text: 'Interfacing Families' },
  { kind: 'para', text: 'Real boards are rarely one-family. An older TTL board may feed a newer CMOS device; a low-power CMOS gate may drive a TTL peripheral. Interfacing families means checking, at *both* levels, whether the driver\u2019s guaranteed output satisfies the load\u2019s required input — $V_{OL(max)}$ below the load\u2019s $V_{IL(max)}$, $V_{OH(min)}$ above its $V_{IH(min)}$. Voltage is half the audit. Current is the other half.' },
  { kind: 'para', text: 'TTL driving CMOS at 5 V is the classic one-sided failure. The low side is comfortable: TTL guarantees $V_{OL(max)} = 0.4$ V and the CMOS input (CD4000 datasheet, 10% rails) accepts anything below $V_{IL(max)} = 1.5$ V — a margin of $1.5 - 0.4 = 1.1$ V. The high side collapses. TTL\u2019s $V_{OH(min)} = 2.4$ V must clear the CMOS $V_{IH(min)} = 3.5$ V, and it falls 1.1 V short, landing in the indeterminate band between 1.5 V and 3.5 V. The repair is a **pull-up resistor** to +5 V — a helper that lifts the line. When the TTL output lets go of the line, the resistor lifts the node toward 5 V. The low level is untouched: the TTL output actively pulls down, and it wins.' },
  { kind: 'callout', tone: 'warn', title: 'The 1.1 V that breaks TTL → CMOS', text: 'Keep the direction of failure straight. TTL to CMOS at 5 V: low fine — $V_{OL(max)}$ 0.4 V vs $V_{IL(max)}$ 1.5 V, a 1.1 V margin. High broken — $V_{OH(min)}$ 2.4 V vs $V_{IH(min)}$ 3.5 V, a 1.1 V deficit. Without a pull-up resistor the CMOS input judges an illegal 2.4 V. A board that "works in the morning and glitches after lunch" is often this very interface, drifting with temperature.' },
  { kind: 'para', text: 'The reverse direction, CMOS driving TTL, fails in the opposite currency. The voltage margins are magnificent. CMOS $V_{OL(max)} = 0.05$ V clears TTL\u2019s $V_{IL(max)} = 0.8$ V by 0.75 V. CMOS $V_{OH(min)} = 4.95$ V clears TTL\u2019s $V_{IH(min)} = 2.0$ V by 2.95 V. But TTL inputs draw real current, and a CMOS output is a small transistor pair with finite *sourcing* ability. Hang enough TTL inputs on one output, and the current budget runs out before any voltage margin does. Each direction fails exactly where the other passed — voltage one way, current the other.' },
  { kind: 'example', title: 'Illustration 3. Diagnose a TTL-to-CMOS interface and repair it with one resistor.', steps: [
    'Take the datasheet sides: TTL output $V_{OL(max)} = 0.4$ V, $V_{OH(min)} = 2.4$ V; CMOS input $V_{IL(max)} = 1.5$ V, $V_{IH(min)} = 3.5$ V.',
    'So, the low level passes: 0.4 V ≤ 1.5 V, with a margin of $1.5 - 0.4 = 1.1$ V.',
    'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the CMOS indeterminate band.',
    'Check the repair: a pull-up to +5 V lifts the released node toward 5 V, above 3.5 V, while the TTL output still pulls low to 0.4 V — the low margin survives.',
    'Hence, one resistor fixes the only failing level: the interface now clears both CMOS thresholds.',
  ], answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.' },

  { kind: 'heading', text: 'The Analog Shadow' },
  { kind: 'para', text: 'Lesson 1.1 promised two clean levels; the noise margins are the contract that keeps the promise — but it is signed over analog reality. Start with the quantization tie-back: a voltage is not born digital. An 8-bit ADC over a 5 V swing divides it into $2^8 = 256$ levels, so the smallest change it notices is $5/256$ V = **19.531 mV** — lesson 1.1\u2019s ladder steps 312.500 mV at 16 levels and 1.221 mV at 4,096. Everything between the steps — sensor drift, thermal noise — stays analog.' },
  { kind: 'para', text: 'Two more intrusions ride along. **Rise time**: a real edge does not leap from 0.4 V to 2.4 V instantly. It climbs through the indeterminate region, and a gate sampling mid-climb sees ambiguity — like snapping a photo of a door while it is still swinging. Fast clocks sample too early. **Ground bounce**: when many outputs switch at once, their return currents lift the shared, non-ideal ground. A quiet gate sees its thresholds shift — like a floor shaking when too many friends jump at once. Neither appears in a truth table. Both are the daily weather of real hardware.' },
  { kind: 'para', text: 'The deepest leak is **metastability: the flip-flop\u2019s forbidden window**. A flip-flop requires its input stable for a setup time before the clock edge and a hold time after. Change the input *inside* that window, and the internal cross-coupled structure can land balanced between 0 and 1 — like a coin settling on its edge. The output hovers, then resolves unpredictably. Lesson 1.1 priced misreads of clean levels at about $3.091 \\times 10^{-5}$ per boundary; metastability is different — the signal arrived at the decision edge itself, and no margin can exclude the outcome, only lengthen the odds. That is the honest boundary. Digital works because margins (0.4 V per level for TTL, 1.45 V for CMOS) and timing windows were engineered *around* the physics. Push past them, and the physics resumes the conversation.' },
  { kind: 'terms', items: [
    { term: 'Pull-up resistor', def: 'A resistor from a node to the +5 V rail that lifts a released node toward the rail, raising a TTL high above the CMOS $V_{IH(min)}$ of 3.5 V.' },
    { term: 'Rise time', def: 'The time an edge takes to climb through the receiver\'s indeterminate band.' },
    { term: 'Ground bounce', def: 'A momentary lift of the local ground reference, caused by many outputs switching at once through shared, non-ideal ground.' },
    { term: 'Metastability', def: 'A flip-flop trapped between 0 and 1 by an input change inside the setup/hold window; the output hovers, then resolves unpredictably.' },
  ] },

  { kind: 'heading', text: 'The Doorstep' },
  { kind: 'para', text: 'Everything this lesson built is the raw stock of the computer. Computer Organization assembles the datapath from exactly these parts: adders from the XOR (0110) and AND (0001) gates, registers from the flip-flops whose forbidden window we just met, ALUs that select between them. And you can now price it all: 12 gates × 8 ns = 96 ns inside the 500 ns micro-cycle of a 2 MHz clock, and a 16-bit counter at 1 MHz ticking out 65.536 ms timebases for timers and baud-rate dividers.' },
  { kind: 'para', text: 'Chapter 2, **"Boolean Algebra and Logic Gates"**, makes the algebra official. The six truth tables — AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001 — become axioms. Identities, De Morgan\u2019s laws, and the universality of NAND and NOR become theorems you can prove and exploit.' },
  { kind: 'para', text: 'You can now read a logic-family datasheet and compute its noise margins, price a gate-chain delay and a counter wrap, weigh TTL against CMOS on fan-out and static power, and say where the analog world still leaks in. The quiz checks the numbers. The exercises put them to work.' },

  { kind: 'quiz', title: 'Check yourself', items: [
    {
      q: 'A TTL 74xx output drives a CD4000-series CMOS input, both at 5 V. Which statement is correct?',
      options: [
        'Both levels pass: VOH 2.4 V clears VIH 3.5 V.',
        'The low level fails: VOL 0.4 V exceeds VIL 1.5 V.',
        'A pull-up is needed because VOL 0.4 V sits too far below VIL 1.5 V.',
        'CMOS driving TTL fails identically, so the interface is hopeless either way.',
        'Low passes (VOL 0.4 V vs VIL 1.5 V) but high fails (VOH 2.4 V vs VIH 3.5 V) until a pull-up lifts it toward 5 V.',
      ],
      answer: 4,
      explain: 'The low level passes: 0.4 V is below 1.5 V, with 1.1 V to spare. The high level fails: 2.4 V is 1.1 V short of 3.5 V, in the indeterminate band. A pull-up to +5 V repairs it. Option 0: 2.4 V does not clear 3.5 V. Option 1: 0.4 V is below, not above, 1.5 V. Option 2: wrong failing level — the pull-up fixes the high side. Option 3: the reverse direction passes on voltage (0.75 V, 2.95 V) and loses only on current.',
    },
    {
      q: 'A 74HC CMOS output drives TTL 74xx inputs; the voltage margins are generous. What limits the fan-out?',
      options: [
        'Voltage: VOHmin 4.95 V is below the TTL VIHmin 2.0 V.',
        'Voltage: VOLmax 0.05 V is above the TTL VILmax 0.8 V.',
        'Current: margins pass (0.75 V low, 2.95 V high), but the CMOS output\'s limited sourcing current runs out over many TTL inputs.',
        'Power: each TTL input burns about 10 mW static, overheating the driver.',
        'Timing: the 8 ns per-gate delay accumulates past 12 loads.',
      ],
      answer: 2,
      explain: 'The voltage audit passes both ways — 0.8 − 0.05 = 0.75 V, 4.95 − 2.0 = 2.95 V. So the cap is current: TTL inputs draw current the small CMOS output stage cannot supply forever. Option 0: 4.95 V clears 2.0 V by 2.95 V. Option 1: 0.05 V is far below 0.8 V. Option 3: the ~10 mW is a TTL gate\u2019s own dissipation, not a load. Option 4: chain delay (12 × 8 ns = 96 ns) is not fan-out.',
    },
    {
      q: 'An 8-bit ADC spans a 5 V swing. What is its quantization step in lesson 1.1\u2019s resolution ladder?',
      options: [
        '19.531 mV — 5 V divided by 2⁸ = 256 levels.',
        '312.500 mV — the step of an 8-bit converter.',
        '1.221 mV — the smallest step an 8-bit ADC can reach.',
        '0.500 V — the universal step of any 5 V converter.',
        '2.500 V — the step between the two logic levels.',
      ],
      answer: 0,
      explain: 'An 8-bit converter divides 5 V into 256 levels: 5/256 V = 19.531 mV. Option 1: 312.500 mV is the 4-bit step (16 levels). Option 2: 1.221 mV is the 12-bit step (4,096 levels). Option 3: the step depends on resolution — 0.500 V belongs to 10 levels. Option 4: 2.500 V is lesson 1.1\u2019s two-level logic spacing, not an ADC step.',
    },
    {
      q: 'A flip-flop\'s data input changes inside the setup/hold window around the clock edge. What can happen?',
      options: [
        'Nothing: it holds its old value forever.',
        'Nothing: it cleanly captures the new value, slightly late.',
        'The gate burns about 10 mW of extra static power while deciding.',
        'The output may hover at an intermediate voltage for an unpredictable time before resolving to 0 or 1 — metastability, the forbidden window.',
        'The counter fed by it wraps every 65.536 ms.',
      ],
      answer: 3,
      explain: 'Inside the window the cross-coupled structure can land balanced between levels. The output hovers, then resolves unpredictably — metastability, tamed but never excluded. Option 0: it does resolve, just unpredictably. Option 1: clean capture is guaranteed only outside the window. Option 2: the ~10 mW is TTL static dissipation, unrelated. Option 4: the 65.536 ms wrap is the 2¹⁶ counter\u2019s period at 1 MHz — a timing fact, not this failure.',
    },
    {
      q: 'From the TTL datasheet-typical levels VOHmin 2.4 V and VIHmin 2.0 V, what is the high-level noise margin NM_H?',
      options: [
        '1.45 V',
        '0.4 V',
        '0.8 V',
        '2.4 V',
        '2.95 V',
      ],
      answer: 1,
      explain: 'NM_H = VOHmin − VIHmin = 2.4 − 2.0 = 0.4 V, the same margin TTL guarantees low-side (NM_L = 0.8 − 0.4). Option 0: 1.45 V is the CMOS margin (4.95 − 3.5). Option 2: 0.8 V is TTL\'s VILmax, a threshold. Option 3: 2.4 V is VOHmin itself. Option 4: 2.95 V is the CMOS-driving-TTL high margin (4.95 − 2.0).',
    },
  ] },

  { kind: 'exercises', title: 'Exercises', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'From the TTL 5 V datasheet-typical levels — VILmax 0.8 V, VIHmin 2.0 V, VOLmax 0.4 V, VOHmin 2.4 V — compute both noise margins. Then compare them with the CD4000 CMOS set (VILmax 1.5 V, VIHmin 3.5 V, VOLmax 0.05 V, VOHmin 4.95 V).',
          solution: [
            'Take the gap definitions: $NM_L = V_{IL(max)} - V_{OL(max)}$ and $NM_H = V_{OH(min)} - V_{IH(min)}$.',
            'So, TTL: $NM_L = 0.8 - 0.4 = 0.4$ V and $NM_H = 2.4 - 2.0 = 0.4$ V.',
            'Now, CMOS: $NM_L = 1.5 - 0.05 = 1.45$ V and $NM_H = 4.95 - 3.5 = 1.45$ V.',
            'Check: both families pass at both levels, but 1.45 V is about 3.6× TTL\'s 0.4 V — the thresholds sit symmetrically on CMOS\'s rail-hugging levels.',
            'Hence, TTL guards each level with 0.4 V; CMOS carries 1.45 V per level, the reserve that let it take over TTL\'s markets.',
          ],
          answer: 'TTL: NM_L = NM_H = 0.4 V; CMOS: NM_L = NM_H = 1.45 V.',
          figures: [
            { caption: 'Noise-margin panels for TTL and CMOS: each margin is the gap between a driver\'s guaranteed output and the load\'s required input.', svg: cf17NoiseMarginSvg() },
          ],
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'A 2¹⁶ counter is fed by a 1 MHz clock. How often does it wrap? And why is that interval useful?',
          solution: [
            'Take the two facts: $2^{16} = 65{,}536$ counts, and a 1 MHz clock has a period of 1 µs.',
            'So, one full sweep costs 65,536 × 1 µs = 65,536 µs.',
            'Now, convert: 65,536 µs = 0.065536 s = 65.536 ms.',
            'Check: one count per clock period gives 65,536 × 1 µs = 65.536 ms — the pinned wrap of 0.065536 s.',
            'Hence, a free 65.536 ms timebase — how counters become timers and baud-rate dividers.',
          ],
          answer: 'It wraps every 65.536 ms (0.065536 s).',
          figures: [
            { caption: 'The 2¹⁶ counter wrap timeline: 65,536 counts of 1 µs each, one full sweep every 65.536 ms.', svg: cf17CounterWrapSvg() },
          ],
        },
        {
          q: 'A TTL 74xx output drives a CD4000 CMOS input at 5 V. Which level passes, and which fails? What single component repairs the failure?',
          solution: [
            'Take the two datasheet sides: TTL out — 0.4 V low, 2.4 V high; CMOS in — 1.5 V low, 3.5 V high.',
            'So, the low level passes: 0.4 V ≤ 1.5 V, margin $1.5 - 0.4 = 1.1$ V.',
            'Now, the high level fails: 2.4 V < 3.5 V — $3.5 - 2.4 = 1.1$ V short, inside the indeterminate band.',
            'Check the repair: a pull-up to +5 V lifts the released node above 3.5 V; the TTL output still pulls low to 0.4 V, so the low margin survives.',
            'Hence, one pull-up resistor fixes the failing high level; the interface then clears both CMOS thresholds.',
          ],
          answer: 'Low passes (margin 1.1 V); high fails by 1.1 V; a pull-up resistor to +5 V repairs it.',
          figures: [
            { caption: 'TTL to CMOS: the high level fails at 2.4 V vs 3.5 V until the pull-up resistor lifts it toward 5 V.', svg: cf17InterfaceSvg() },
          ],
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'A board is built from 10,000 gates. Compare total static power in TTL (~10 mW per gate) versus CMOS (~10 nW per gate). Then state the same-family fan-outs (TTL 74xx: 10 inputs; 74HC: 50 inputs).',
          solution: [
            'Take the per-gate static powers and the gate count of 10,000.',
            'So, the TTL board idles at 10,000 × 10 mW = 100,000 mW = 100 W.',
            'Now, the CMOS board idles at 10,000 × 10 nW = 100,000 nW = 0.1 mW = 100 µW.',
            'Check: 10 mW / 10 nW = $10^6$ — a million-to-one — and 100 W vs 100 µW preserves it; fan-outs are 10 and 50.',
            'Hence, CMOS wins static power by a million-to-one and fan-out by 50 to 10 — why CMOS took the world.',
          ],
          answer: 'TTL ≈ 100 W vs CMOS ≈ 100 µW static (million-to-one); fan-out 10 vs 50.',
        },
        {
          q: 'CMOS drives TTL. Compute both voltage margins (CMOS VOLmax 0.05 V, VOHmin 4.95 V; TTL VILmax 0.8 V, VIHmin 2.0 V). Then explain why the fan-out is nonetheless limited.',
          solution: [
            'Take the driver\'s output levels and the load\'s input thresholds for CMOS to TTL.',
            'So, $NM_L = 0.8 - 0.05 = 0.75$ V and $NM_H = 4.95 - 2.0 = 2.95$ V — both generous.',
            'Now, the catch: TTL inputs draw current, and the CMOS output\'s sourcing capability is finite — enough loads exhaust the current budget before any voltage margin.',
            'Check the symmetry: TTL to CMOS failed on voltage (2.4 V vs 3.5 V) and passed on current; CMOS to TTL passes on voltage and fails on current.',
            'Hence, 0.75 V and 2.95 V do not by themselves license a large fan-out; the sourcing current decides it.',
          ],
          answer: 'NM_L = 0.75 V and NM_H = 2.95 V; fan-out is capped by the CMOS output\'s current sourcing, not by voltage.',
        },
      ],
    },
  ] },

  // --- Top-up enrichment (retry pass): appended after quiz/exercises per the
  // part-dld11-c / part-dld12-c precedent. Pure addition; no existing block touched.

  { kind: 'heading', text: 'The Unit Retold: Subtraction, Rows, and Nanoseconds' },
  { kind: 'para', text: 'Run the unit\u2019s central computation once more, this time aloud, because the skill is a subtraction you can say in one breath. Read the TTL rows: a receiver reads LOW up to $\\text{VIL}_{\\max} = 0.8$ V and the driver\u2019s worst LOW is $\\text{VOL}_{\\max} = 0.4$ V, so $\\text{NM}_L = 0.8 - 0.4 = 0.4$ V. The driver guarantees $\\text{VOH}_{\\min} = 2.4$ V and the receiver demands $\\text{VIH}_{\\min} = 2.0$ V, so $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V. Now the CMOS rows, same sentence: $1.5 - 0.05 = 1.45$ V low and $4.95 - 3.5 = 1.45$ V high. Four numbers per family, two subtractions, one verdict. And the verdict is comparative, since $1.45$ V is roughly $3.6 \\times$ TTL\u2019s $0.4$ V. Every margin question on every datasheet this shelf will ever show you is that sentence with different fill-ins.' },
  { kind: 'para', text: 'The six output rows are the unit\u2019s vocabulary, and they repay being said as words, not just drawn. AND is $0001$ — one only when both inputs are one. OR is $0111$ — one when at least one speaks. NAND $1110$ and NOR $1000$ are those answers with every cell flipped, which is what makes each of them universal, able to build any circuit from copies of itself. XOR $0110$ says "different" and XNOR $1001$ says "equal" — the detectors behind lesson 1.5\u2019s parity bit and every comparison the Computer Organization book will run. Sixteen two-input tables exist in principle ($2^4$ output cells, each freely 0 or 1). These six earned names because they are the comparisons designers actually say aloud, and the inventory below is the whole stock.' },
  { kind: 'list', items: [
    'AND — 0001: one only when both inputs are one',
    'OR — 0111: one when at least one input is one',
    'NAND — 1110: the AND row inverted; universal on its own',
    'NOR — 1000: the OR row inverted; universal on its own',
    'XOR — 0110: one when the inputs differ',
    'XNOR — 1001: one when the inputs agree',
    'NOT — $1 \\to 0$, $0 \\to 1$: the one-input flip every inverting gate contains',
  ] },
  { kind: 'para', text: 'Timing prices the same way — by saying the arithmetic out loud. A chain of 12 gates at $8\\,\\text{ns}$ apiece holds a signal back $12 \\times 8\\,\\text{ns} = 96\\,\\text{ns}$: twelve little waits, one budget, and the clock period must clear it. The $2\\,\\text{MHz}$ micro-cycle allots $500\\,\\text{ns}$ per beat, so the chain settles inside one beat with room to spare. And a $2^{16}$ counter fed from a $1\\,\\text{MHz}$ clock advances once per $1\\,\\mu\\text{s}$, sweeping its $65{,}536$ states in $65.536\\,\\text{ms}$. Three computations, three sentences. The timing chapters of the Computer Organization shelf are foreshadowed exactly: every datapath action will be priced like the chain, and every timer built like the counter.' },
  { kind: 'example', title: 'Illustration 4. Say the margins aloud, then spend them on the family comparison.', steps: [
    'Take the TTL rows: $\\text{VIL}_{\\max} = 0.8$ V, $\\text{VOL}_{\\max} = 0.4$ V, $\\text{VOH}_{\\min} = 2.4$ V, $\\text{VIH}_{\\min} = 2.0$ V.',
    'So, aloud: the low margin is $0.8 - 0.4 = 0.4$ V and the high margin is $2.4 - 2.0 = 0.4$ V — the driver\'s worst minus the receiver\'s strictest, on both levels.',
    'Now, the CMOS rows in the same breath: $1.5 - 0.05 = 1.45$ V and $4.95 - 3.5 = 1.45$ V.',
    'Check the spend: $1.45 / 0.4 \\approx 3.6$ on margins, fan-out $50$ against $10$, static power $10\\,\\text{nW}$ against $10\\,\\text{mW}$ — a million-to-one.',
    'Hence four datasheet numbers per family price both safety (margins) and capacity (fan-out, power): the whole family trade in one spoken breath.',
  ], answer: 'TTL margins 0.4 V on both levels; CMOS 1.45 V on both; CMOS wins margins about 3.6x, fan-out 50 vs 10, static power a million-to-one.' },

  { kind: 'heading', text: 'Interfacing Again, the Shadow Again, the Shelf Ahead' },
  { kind: 'para', text: 'The interfacing audit compresses to the same spoken arithmetic, taken in two directions. TTL driving CMOS: the low level passes, $0.4$ V against a $1.5$ V ceiling with $1.5 - 0.4 = 1.1$ V to spare. The high level fails, $2.4$ V against a $3.5$ V demand — $1.1$ V short, inside the indeterminate band — and one pull-up resistor to $+5$ V repairs exactly the failing level. CMOS driving TTL: both voltage margins pass wide, $0.8 - 0.05 = 0.75$ V low and $4.95 - 2.0 = 2.95$ V high, and the limit is current, since TTL inputs draw what a small CMOS output stage cannot source forever. Each direction fails exactly where the other passed — voltage one way, current the other. A designer who can say those two sentences aloud has already audited the interface.' },
  { kind: 'para', text: 'The honest boundary stays honest under repetition. The 8-bit converter of lesson 1.1 still resolves a 5 V swing in $2^8 = 256$ steps of $19.531$ mV, so quantization keeps an analog residue at the digital world\u2019s own front door, whatever the datasheet promises. Rise time still climbs real edges through the indeterminate band. Ground bounce still lifts shared grounds while many outputs switch at once. Metastability still waits in the flip-flop\u2019s setup/hold window — the one failure no margin excludes, only renders unlikely. The unit\u2019s entire method — $0.4$ V or $1.45$ V of margin, clock periods that clear the critical path — is engineering *around* the physics, never the physics repealed. Naming the shadow each time a margin is priced is what keeps the pricing honest.' },
  { kind: 'para', text: 'What carries forward is a habit: price time in periods and capacity in states. $T = 1/f$ turned $1\\,\\text{kHz}$ into $1\\,\\text{ms}$ and $1\\,\\text{MHz}$ into $1\\,\\mu\\text{s}$. The same reciprocal turns any Computer Organization clock into a beat budget, and the $65.536\\,\\text{ms}$ sweep of the $2^{16}$ counter at $1\\,\\text{MHz}$ is the seed of every timer, watchdog, and baud-rate divider that shelf builds. Lesson 1.6\u2019s register transfers ride exactly these ticks. Chapter 2 turns the six rows into axioms and proves NAND and NOR universal. The datapath assembles from there. The vocabulary inventory, the spoken subtractions, and the priced chains are the kit you carry through the door.' },
  { kind: 'callout', tone: 'exam', title: 'The exam pattern, spoken', text: 'Four sentences answer most of what this unit asks. The margin is the driver\u2019s worst minus the receiver\u2019s strictest: $0.4$ V and $0.4$ V for TTL, $1.45$ V and $1.45$ V for CMOS. The chain costs its stages added: $12 \\times 8\\,\\text{ns} = 96\\,\\text{ns}$, cleared by the $500\\,\\text{ns}$ beat of a $2\\,\\text{MHz}$ clock. The family trade is read by ratio: fan-out $50$ against $10$, static power $10\\,\\text{nW}$ against $10\\,\\text{mW}$. The interface fails where the subtraction says it fails: TTL\u2019s $2.4$ V falls $1.1$ V short of CMOS\u2019s $3.5$ V, until a pull-up lifts it. Say the four sentences in order, then move on.' },
]
export const lesson17: Lesson = {
  id: 'dld-digital-electronics-analog-digital-circuits',
  number: '1.7',
  title: 'Digital Electronics: Analog and Digital Circuits',
  concepts: ['transistors as switches', 'logic families TTL and CMOS', 'datasheet voltage levels', 'noise margins NM_L and NM_H', 'the six gate truth tables', 'clock period and propagation delay', 'fan-out and static power', 'family interfacing', 'the analog shadow'],
  objectives: ['read a logic-family datasheet and compute its noise margins', 'reproduce the six truth tables from memory', 'price a gate-chain delay and a counter wrap', 'compare TTL and CMOS on fan-out and static power'],
  prerequisites: ['dld-why-two-levels', 'dld-number-base-conversions'],
  sources: ['cs-dld-mano-ch1', 'cs-dld-gate-s2', 'cs-dld-csapp-ch2'],
  blocks: [...blocks17a, ...blocks17b, ...blocks17c],
}
