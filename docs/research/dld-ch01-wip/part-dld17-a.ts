import type { Block } from '../../../src/data/library/types'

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
  s.push(`<text x="423" y="383" font-size="12" fill="${muted}">input HIGH zone</text>`)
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
  s.push(`<text x="628" y="254" font-size="12.5" fill="${accent2}" text-anchor="end" font-weight="bold">96 ns after 12 gates</text>`)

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
    { v: 32768, t: '32,768 = 2^15' },
    { v: 49152, t: '49,152' },
    { v: 65536, t: '65,536 = 2^16' },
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
  p.push('<text x="46" y="248" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="' + success + '">the same 2^16 census seat 1.1 priced as 65,536 &#8212; now wearing a clock</text>')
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
  { kind: 'para', text: 'Seat 1.1 made a promise and priced it. Hold information in two voltage levels instead of ten, it said, and noise stops being a threat: on a 5 V swing the two levels sit 2.500 V apart where ten levels would sit 0.500 V apart — a 5:1 margin ratio — and with noise of roughly 0.3 V the chance of misreading a level falls to about $3.091 \\times 10^{-5}$ per boundary, against about $4.047 \\times 10^{-1}$ for the crowded ten-level scheme: roughly 13,092 times safer at every boundary. But a promise priced on paper is not yet a machine. Something has to actually produce those two voltages, hold them under load, and guarantee them across temperature, manufacturing variation, and a noisy afternoon. This lesson opens the case and shows the machinery: the transistor that draws the two levels, the datasheet that guarantees them, the gates that combine them, and the clock that paces them.' },
  { kind: 'para', text: 'The producer of the two levels is the **transistor** — a three-terminal device in which a small control signal at one terminal (the *gate* of a field-effect transistor, the *base* of a bipolar one — regrettably, a different "gate" from the logic gates arriving in the next section) governs whether current can flow between the other two. Used flat-out, it is not an amplifier but a **switch**: one state conducts, the other blocks. Wire the switch against a resistor across the supply, and the two states become two voltages. Arrange the transistor between the output node and the +5 V rail, with a resistor pulling the node toward ground: switch OFF, and the node rests near 0 V; switch ON, and the node is pulled up toward 5 V. Two levels, delivered — not the ideal 0 and 5 of seat 1.1\'s arithmetic, but voltages close enough to the rails that the *distance from the extremes* can be budgeted, guaranteed, and trusted.' },
  { kind: 'para', text: 'That recipe — which transistor technology, which circuit arrangement, which supply voltage — is a design decision, and whole industries have standardized around the main choices. A **logic family** is a named recipe: a transistor technology, a supply voltage, and a set of guaranteed voltage bands shared by every chip built to that recipe, so that any two chips of the family can be wired together without surprises. The two families this lesson follows are **TTL** (Transistor-Transistor Logic), built from bipolar transistors and sold as the 74xx series, and **CMOS** (Complementary Metal-Oxide-Semiconductor), built from field-effect transistors in complementary pairs and sold as the CD4000 series and its faster descendants. Both speak the same two-level language of seat 1.1; they differ in where exactly they draw the lines — and the lines are written down in a document every engineer must learn to read: the datasheet.' },
  { kind: 'callout', tone: 'definition', title: 'Logic family', text: 'A **logic family** is a standardized recipe for building digital circuits — a transistor technology, a supply voltage, and a published set of guaranteed input and output voltage bands. Chips of one family interconnect cleanly because they made the same promises; mixing families requires checking the promises of one against the other, which is exactly the business of the datasheet numbers below.' },

  /* ---------------- 2. The Logic Family Datasheet ---------------- */
  { kind: 'heading', text: 'The Logic Family Datasheet' },
  { kind: 'para', text: 'A **datasheet** is the manufacturer\'s contract. For connecting gates, the whole contract compresses to four numbers, two per side. On the input side: $\\text{VIL}_{\\max}$, the largest input voltage the gate is still guaranteed to read as LOW — anything at or below it is a legal 0 — and $\\text{VIH}_{\\min}$, the smallest input voltage the gate is still guaranteed to read as HIGH — anything at or above it is a legal 1. Between the two sits an **indeterminate band** the gate refuses to interpret, precisely the region a legal signal must never enter. On the output side: $\\text{VOL}_{\\max}$, the highest voltage the gate can produce while carrying a 0, and $\\text{VOH}_{\\min}$, the lowest voltage it can produce while carrying a 1. All four are worst-case guarantees — promised across the family\'s rated supply and temperature range, not merely in a friendly lab.' },
  { kind: 'para', text: 'The guarantees become a safety budget by subtraction. The driver\'s worst output for a level minus the receiver\'s strictest requirement for that same level is the **noise margin**: the voltage an unwanted disturbance can add to a wire before a legal level could possibly be misread. There is one margin per level, and both are pinned for TTL\'s 5 V datasheet-typical case. Low side: the receiver accepts anything up to $\\text{VIL}_{\\max} = 0.8$ V and the driver\'s worst low is $\\text{VOL}_{\\max} = 0.4$ V, so $\\text{NM}_L = 0.8 - 0.4 = 0.4$ V. High side: the driver guarantees at least $\\text{VOH}_{\\min} = 2.4$ V while the receiver demands $\\text{VIH}_{\\min} = 2.0$ V, so $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V. Both subtractions are decimal-clean on paper; computed on binary floating-point hardware they can leave a speck of residue in the sixteenth decimal place — seat 1.4\'s shadow reaching into electronics — and the printed datasheet answer sweeps it to 0.4 V.' },
  { kind: 'equation', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max} \\qquad\\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'Per level: the gap between what the driver\'s worst case delivers and what the receiver\'s worst case demands. Both margins must be positive for two chips to talk.' },
  { kind: 'para', text: 'CMOS plays the same game with different numbers. For the CD4000 family at a 5 V supply — the datasheet\'s *10%-rails* specification — the output guarantees are $\\text{VOL}_{\\max} = 0.05$ V and $\\text{VOH}_{\\min} = 4.95$ V: within a twentieth of a volt of perfect 0 and perfect 5. The input thresholds sit at 30% and 70% of the supply: $\\text{VIL}_{\\max} = 1.5$ V and $\\text{VIH}_{\\min} = 3.5$ V. Subtracting in exactly the same way gives $\\text{NM}_L = 1.5 - 0.05 = 1.45$ V and $\\text{NM}_H = 4.95 - 3.5 = 1.45$ V — roughly 3.6 times TTL\'s 0.4 V on both levels. Notice why: CMOS\'s output guarantee nearly touches the rails while its input thresholds are pushed far apart, so the forbidden band is flanked by wide, well-defended territories on both sides. And because those thresholds are *fractions of the supply*, they slide proportionally when the rail changes — a flexibility TTL\'s fixed bipolar thresholds do not have.' },
  { kind: 'figure', caption: 'The voltage landscape: both families on one 0–5 V axis. For each family, solid lines mark the output guarantees ($\\text{VOL}_{\\max}$, $\\text{VOH}_{\\min}$) and dashed lines the input requirements ($\\text{VIL}_{\\max}$, $\\text{VIH}_{\\min}$); the accent arrow between a guarantee and its requirement is the noise margin — 0.4 V at both levels for TTL, 1.45 V for CMOS.', svg: cf17VoltageLandscapeSvg() },
  { kind: 'table', caption: 'The datasheet contract at a 5 V supply, datasheet-typical. Each margin is the pinned subtraction of the two rows above it.', head: ['guarantee', 'TTL 74xx', 'CMOS CD4000'], rows: [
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
    { term: 'Indeterminate band', def: 'The voltage interval between $\\text{VIL}_{\\max}$ and $\\text{VIH}_{\\min}$ where a gate\'s reading is not guaranteed; legal signals must never rest there.' },
  ] },
  { kind: 'example', title: 'Illustration 1. Price the high-level noise margin of a TTL-to-TTL link.', steps: [
    'Take the two HIGH-level entries of the TTL contract: the driver guarantees $\\text{VOH}_{\\min} = 2.4$ V, and the receiver requires $\\text{VIH}_{\\min} = 2.0$ V.',
    'So, the high-level noise margin is the driver\'s worst output minus the receiver\'s strictest input: $\\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}$.',
    'Now, substitute the pinned values: $\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.',
    'Check the direction of the subtraction: the guarantee (2.4 V) exceeds the requirement (2.0 V), so the margin is positive — a legal TTL HIGH can wander 0.4 V off its nominal value and still be read as HIGH.',
    'Hence the link tolerates up to 0.4 V of noise riding on a HIGH level; any larger disturbance can push the wire into the indeterminate band below 2.0 V, where the receiver\'s answer stops being guaranteed.',
  ], answer: '$\\text{NM}_H = 2.4 - 2.0 = 0.4$ V.' },
  { kind: 'formula', name: 'Noise margins — recall cold', latex: '\\text{NM}_L = \\text{VIL}_{\\max} - \\text{VOL}_{\\max}, \\qquad \\text{NM}_H = \\text{VOH}_{\\min} - \\text{VIH}_{\\min}', note: 'TTL 5 V: 0.4 V and 0.4 V. CMOS CD4000 at 5 V: 1.45 V and 1.45 V.' },
  { kind: 'callout', tone: 'insight', title: 'A margin is a budget, not a decoration', text: '0.4 V sounds small until you remember what it buys: every TTL wire on a board may carry up to 0.4 V of induced noise — crosstalk from a switching neighbor, ground shimmer, supply ripple — and still deliver its bit. CMOS\'s 1.45 V budget is why CMOS boards shrug off environments that would corrupt TTL logic. But a margin spent is gone: later in this lesson we meet a link whose driver guarantee simply fails to clear the receiver\'s requirement, and no amount of good intentions repairs it — only a resistor can. Keep the four datasheet numbers handy; they are about to earn their keep.' },
  { kind: 'para', text: 'Two sections in, seat 1.1\'s promise is now a manufactured, documented, guaranteed fact: transistors draw the two levels, and the datasheet prices the slack around them. What remains is to make the levels *mean* something. A wire carrying a legal voltage is just a wire; connected to a gate, it becomes an argument. The next section feeds these guaranteed levels into the six small switch networks — AND, OR, NAND, NOR, XOR, XNOR — whose truth tables run every machine on your desk, and whose pinned output rows are worth knowing the way you know your own phone number.' },
]
